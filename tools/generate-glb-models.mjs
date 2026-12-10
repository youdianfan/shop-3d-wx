/**
 * 批量生成高精细度 PBR 3D 商品模型与 LED 暖木货柜 (.glb, glTF 2.0 Binary)
 * 输出目录：cocos-project/assets/resources/models/
 * 可直接在 Cocos Creator 3.8 资源管理器中预览、编辑材质或替换为美术手雕 .glb
 */
import fs from 'node:fs';
import path from 'node:path';
import * as THREE from 'three';

const OUT_DIR = path.resolve('cocos-project/assets/resources/models');
fs.mkdirSync(OUT_DIR, { recursive: true });

function hexToLinearRgb(hex) {
  const c = new THREE.Color(hex);
  return [c.r, c.g, c.b];
}

function makeMat(hex, metallic = 0.05, roughness = 0.35, alpha = 1.0, emissiveHex = null) {
  const [r, g, b] = hexToLinearRgb(hex);
  const mat = {
    pbrMetallicRoughness: {
      baseColorFactor: [r, g, b, alpha],
      metallicFactor: metallic,
      roughnessFactor: roughness,
    },
    doubleSided: false,
  };
  if (alpha < 0.99) {
    mat.alphaMode = 'BLEND';
  }
  if (emissiveHex) {
    mat.emissiveFactor = hexToLinearRgb(emissiveHex);
  }
  return mat;
}

/** 将多个 { geometry, matrix, material } 子网格打包为标准 glTF 2.0 .glb Buffer */
function exportPartsToGlb(parts) {
  const bufferChunks = [];
  let byteOffset = 0;
  const bufferViews = [];
  const accessors = [];
  const materials = [];
  const primitives = [];

  const align4 = (n) => (n + 3) & ~3;

  function appendData(typedArray, target) {
    const raw = Buffer.from(typedArray.buffer, typedArray.byteOffset, typedArray.byteLength);
    const paddedLen = align4(raw.length);
    const chunk = paddedLen === raw.length ? raw : Buffer.concat([raw, Buffer.alloc(paddedLen - raw.length)]);
    const viewIndex = bufferViews.length;
    bufferViews.push({
      buffer: 0,
      byteOffset,
      byteLength: raw.length,
      ...(target ? { target } : {}),
    });
    bufferChunks.push(chunk);
    byteOffset += paddedLen;
    return viewIndex;
  }

  for (const part of parts) {
    const geom = part.geometry.clone();
    if (part.matrix) {
      geom.applyMatrix4(part.matrix);
    }
    geom.computeVertexNormals();

    const posAttr = geom.getAttribute('position');
    const normAttr = geom.getAttribute('normal');
    const uvAttr = geom.getAttribute('uv');
    const idxAttr = geom.getIndex();

    const posArr = new Float32Array(posAttr.array);
    const normArr = new Float32Array(normAttr.array);
    const uvArr = uvAttr ? new Float32Array(uvAttr.array) : new Float32Array((posArr.length / 3) * 2);

    let min = [Infinity, Infinity, Infinity];
    let max = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < posArr.length; i += 3) {
      for (let k = 0; k < 3; k++) {
        if (posArr[i + k] < min[k]) min[k] = posArr[i + k];
        if (posArr[i + k] > max[k]) max[k] = posArr[i + k];
      }
    }

    const posView = appendData(posArr, 34962);
    const normView = appendData(normArr, 34962);
    const uvView = appendData(uvArr, 34962);

    const posAcc = accessors.length;
    accessors.push({
      bufferView: posView,
      componentType: 5126,
      count: posArr.length / 3,
      type: 'VEC3',
      min,
      max,
    });
    const normAcc = accessors.length;
    accessors.push({
      bufferView: normView,
      componentType: 5126,
      count: normArr.length / 3,
      type: 'VEC3',
    });
    const uvAcc = accessors.length;
    accessors.push({
      bufferView: uvView,
      componentType: 5126,
      count: uvArr.length / 2,
      type: 'VEC2',
    });

    const prim = {
      attributes: {
        POSITION: posAcc,
        NORMAL: normAcc,
        TEXCOORD_0: uvAcc,
      },
      material: materials.length,
    };

    if (idxAttr) {
      const idxArr = new Uint16Array(idxAttr.array);
      const idxView = appendData(idxArr, 34963);
      const idxAcc = accessors.length;
      accessors.push({
        bufferView: idxView,
        componentType: 5123,
        count: idxArr.length,
        type: 'SCALAR',
      });
      prim.indices = idxAcc;
    }

    materials.push(part.material);
    primitives.push(prim);
    geom.dispose();
  }

  const binBuffer = Buffer.concat(bufferChunks);
  const gltf = {
    asset: { version: '2.0', generator: 'SupermarketSort3D-PBR-Builder' },
    scene: 0,
    scenes: [{ nodes: [0] }],
    nodes: [{ name: 'Root', mesh: 0 }],
    meshes: [{ name: 'ModelMesh', primitives }],
    materials,
    accessors,
    bufferViews,
    buffers: [{ byteLength: binBuffer.length }],
  };

  let jsonBuf = Buffer.from(JSON.stringify(gltf), 'utf8');
  const jsonPad = align4(jsonBuf.length) - jsonBuf.length;
  if (jsonPad > 0) {
    jsonBuf = Buffer.concat([jsonBuf, Buffer.alloc(jsonPad, 0x20)]);
  }

  const totalLength = 12 + 8 + jsonBuf.length + 8 + binBuffer.length;
  const header = Buffer.alloc(12);
  header.writeUInt32LE(0x46546c67, 0); // "glTF"
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(totalLength, 8);

  const jsonHeader = Buffer.alloc(8);
  jsonHeader.writeUInt32LE(jsonBuf.length, 0);
  jsonHeader.writeUInt32LE(0x4e4f534a, 4); // "JSON"

  const binHeader = Buffer.alloc(8);
  binHeader.writeUInt32LE(binBuffer.length, 0);
  binHeader.writeUInt32LE(0x004e4942, 4); // "BIN\0"

  return Buffer.concat([header, jsonHeader, jsonBuf, binHeader, binBuffer]);
}

function mtx(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz));
  m.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(sx, sy, sz));
  return m;
}

/** 优雅流线型饮料瓶车削曲线 */
function createBottleLathe() {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.155, 0.0),
    new THREE.Vector2(0.165, 0.04),
    new THREE.Vector2(0.152, 0.19),
    new THREE.Vector2(0.164, 0.34),
    new THREE.Vector2(0.142, 0.43),
    new THREE.Vector2(0.068, 0.52),
    new THREE.Vector2(0.064, 0.58),
    new THREE.Vector2(0.0, 0.58),
  ];
  return new THREE.LatheGeometry(pts, 24);
}

const ITEMS = [
  { id: 'cola_can', shape: 'can', c1: '#E53935', c2: '#FFFFFF', c3: '#B71C1C' },
  { id: 'lemon_soda', shape: 'can', c1: '#2EBD59', c2: '#FFF59D', c3: '#1B5E20' },
  { id: 'mineral_water', shape: 'bottle', c1: '#4FC3F7', c2: '#E1F5FE', c3: '#0277BD' },
  { id: 'orange_juice', shape: 'bottle', c1: '#FF9800', c2: '#FFF3E0', c3: '#E65100' },
  { id: 'fresh_milk', shape: 'carton', c1: '#1E88E5', c2: '#FFFFFF', c3: '#90CAF9' },
  { id: 'strawberry_milk', shape: 'carton', c1: '#F06292', c2: '#FFF0F5', c3: '#AD1457' },
  { id: 'boba_tea', shape: 'bobaCup', c1: '#D7A86E', c2: '#4E342E', c3: '#FFAB91' },
  { id: 'energy_drink', shape: 'energyCan', c1: '#7B1FA2', c2: '#E040FB', c3: '#FFD600' },
  { id: 'potato_chips', shape: 'chipTube', c1: '#F4511E', c2: '#FFE082', c3: '#BF360C' },
  { id: 'seaweed_chips', shape: 'bag', c1: '#00897B', c2: '#B2DFDB', c3: '#004D40' },
  { id: 'butter_cookies', shape: 'cookieBox', c1: '#1565C0', c2: '#FFD54F', c3: '#0D47A1' },
  { id: 'cup_noodle', shape: 'cupNoodle', c1: '#FFCA28', c2: '#D84315', c3: '#FFFFFF' },
  { id: 'croissant', shape: 'croissant', c1: '#E09F3E', c2: '#F6D08A', c3: '#9E5A14' },
  { id: 'pink_donut', shape: 'donut', c1: '#EC407A', c2: '#F2C185', c3: '#FFF176' },
  { id: 'choco_cupcake', shape: 'cupcake', c1: '#8D6E63', c2: '#FFF8E1', c3: '#E53935' },
  { id: 'french_baguette', shape: 'baguette', c1: '#D48C38', c2: '#FBE3B5', c3: '#8C4E12' },
  { id: 'berry_cake', shape: 'cakeSlice', c1: '#FFF3E0', c2: '#FF5252', c3: '#F48FB1' },
  { id: 'latte_coffee', shape: 'coffeeCup', c1: '#6D4C41', c2: '#D7CCC8', c3: '#FFFFFF' },
  { id: 'watermelon', shape: 'watermelon', c1: '#FF4757', c2: '#2ED573', c3: '#1E272E' },
  { id: 'red_apple', shape: 'apple', c1: '#E53935', c2: '#66BB6A', c3: '#6D4C41' },
  { id: 'sweet_banana', shape: 'banana', c1: '#FFD600', c2: '#FFF59D', c3: '#795548' },
  { id: 'navel_orange', shape: 'orange', c1: '#FB8C00', c2: '#43A047', c3: '#FFE0B2' },
  { id: 'golden_pineapple', shape: 'pineapple', c1: '#FBC02D', c2: '#2E7D32', c3: '#E65100' },
  { id: 'kyoho_grape', shape: 'grape', c1: '#7E57C2', c2: '#43A047', c3: '#B39DDB' },
  { id: 'cheddar_cheese', shape: 'cheese', c1: '#FFB300', c2: '#FFE082', c3: '#FF6F00' },
  { id: 'vanilla_cone', shape: 'iceCream', c1: '#F48FB1', c2: '#D7A86E', c3: '#FFFDE7' },
  { id: 'berry_jam', shape: 'jamJar', c1: '#5C6BC0', c2: '#E53935', c3: '#FFFFFF' },
  { id: 'mint_shampoo', shape: 'shampoo', c1: '#26C6DA', c2: '#FFFFFF', c3: '#00838F' },
  { id: 'laundry_detergent', shape: 'detergent', c1: '#AB47BC', c2: '#F3E5F5', c3: '#FFCA28' },
  { id: 'soft_tissue', shape: 'tissueBox', c1: '#42A5F5', c2: '#FFFFFF', c3: '#1565C0' },
];

const METAL_MAT = makeMat('#E8EEF2', 0.88, 0.22);
const WHITE_GLOSS = makeMat('#FFFFFF', 0.04, 0.18);
const DARK_MAT = makeMat('#242424', 0.08, 0.45);

function buildItemParts(def) {
  const m1 = makeMat(def.c1, 0.08, 0.28);
  const m2 = makeMat(def.c2, 0.04, 0.35);
  const m3 = makeMat(def.c3, 0.12, 0.3);

  switch (def.shape) {
    case 'can':
    case 'energyCan': {
      const h = def.shape === 'energyCan' ? 0.64 : 0.52;
      const r = def.shape === 'energyCan' ? 0.14 : 0.17;
      const paintMetal = makeMat(def.c1, 0.48, 0.24);
      const stripe = makeMat(def.c2, 0.2, 0.22);
      return [
        { geometry: new THREE.CylinderGeometry(r, r, h - 0.09, 24), matrix: mtx(0, h / 2, 0), material: paintMetal },
        { geometry: new THREE.CylinderGeometry(r + 0.004, r + 0.004, h * 0.28, 24), matrix: mtx(0, h * 0.52, 0), material: stripe },
        { geometry: new THREE.CylinderGeometry(r * 0.84, r, 0.05, 24), matrix: mtx(0, h - 0.025, 0), material: METAL_MAT },
        { geometry: new THREE.TorusGeometry(r * 0.84, 0.012, 8, 24), matrix: mtx(0, h - 0.002, 0, Math.PI / 2), material: METAL_MAT },
        { geometry: new THREE.CylinderGeometry(r, r * 0.86, 0.04, 24), matrix: mtx(0, 0.02, 0), material: METAL_MAT },
      ];
    }
    case 'bottle': {
      const glassMat = makeMat(def.c1, 0.05, 0.12, 0.82);
      return [
        { geometry: createBottleLathe(), matrix: mtx(0, 0, 0), material: glassMat },
        { geometry: new THREE.CylinderGeometry(0.164, 0.164, 0.16, 24), matrix: mtx(0, 0.25, 0), material: m2 },
        { geometry: new THREE.CylinderGeometry(0.074, 0.074, 0.07, 18), matrix: mtx(0, 0.61, 0), material: m3 },
      ];
    }
    case 'carton': {
      return [
        { geometry: new THREE.BoxGeometry(0.32, 0.48, 0.28), matrix: mtx(0, 0.24, 0), material: m1 },
        { geometry: new THREE.BoxGeometry(0.33, 0.22, 0.29), matrix: mtx(0, 0.24, 0), material: m2 },
        { geometry: new THREE.CylinderGeometry(0.02, 0.2, 0.13, 4), matrix: mtx(0, 0.545, 0, 0, Math.PI / 4, 0, 1.12, 1, 0.98), material: m2 },
        { geometry: new THREE.BoxGeometry(0.31, 0.045, 0.03), matrix: mtx(0, 0.615, 0), material: m3 },
      ];
    }
    case 'chipTube': {
      return [
        { geometry: new THREE.CylinderGeometry(0.15, 0.15, 0.62, 24), matrix: mtx(0, 0.31, 0), material: m1 },
        { geometry: new THREE.CylinderGeometry(0.154, 0.154, 0.2, 24), matrix: mtx(0, 0.34, 0), material: m2 },
        { geometry: new THREE.CylinderGeometry(0.16, 0.16, 0.055, 24), matrix: mtx(0, 0.64, 0), material: WHITE_GLOSS },
      ];
    }
    case 'bag': {
      return [
        { geometry: new THREE.SphereGeometry(0.24, 18, 14), matrix: mtx(0, 0.29, 0, 0, 0, 0, 0.88, 1.12, 0.48), material: m1 },
        { geometry: new THREE.BoxGeometry(0.42, 0.05, 0.04), matrix: mtx(0, 0.555, 0), material: m3 },
        { geometry: new THREE.BoxGeometry(0.42, 0.05, 0.04), matrix: mtx(0, 0.025, 0), material: m3 },
        { geometry: new THREE.BoxGeometry(0.28, 0.22, 0.22), matrix: mtx(0, 0.3, 0), material: m2 },
      ];
    }
    case 'cookieBox': {
      return [
        { geometry: new THREE.BoxGeometry(0.44, 0.44, 0.22), matrix: mtx(0, 0.22, 0), material: m1 },
        { geometry: new THREE.BoxGeometry(0.36, 0.3, 0.23), matrix: mtx(0, 0.22, 0), material: m2 },
        { geometry: new THREE.BoxGeometry(0.45, 0.055, 0.23), matrix: mtx(0, 0.43, 0), material: m3 },
      ];
    }
    case 'cupNoodle': {
      return [
        { geometry: new THREE.CylinderGeometry(0.21, 0.145, 0.46, 24), matrix: mtx(0, 0.23, 0), material: m1 },
        { geometry: new THREE.CylinderGeometry(0.195, 0.165, 0.18, 24), matrix: mtx(0, 0.26, 0), material: m2 },
        { geometry: new THREE.CylinderGeometry(0.225, 0.215, 0.045, 24), matrix: mtx(0, 0.48, 0), material: WHITE_GLOSS },
      ];
    }
    case 'bobaCup': {
      const parts = [
        { geometry: new THREE.CylinderGeometry(0.185, 0.135, 0.46, 24), matrix: mtx(0, 0.23, 0), material: m1 },
        { geometry: new THREE.SphereGeometry(0.185, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), matrix: mtx(0, 0.46, 0), material: makeMat('#FFFFFF', 0.05, 0.12, 0.72) },
        { geometry: new THREE.CylinderGeometry(0.028, 0.028, 0.26, 12), matrix: mtx(0.03, 0.62, 0, 0, 0, -0.14), material: m3 },
      ];
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        parts.push({
          geometry: new THREE.SphereGeometry(0.032, 10, 10),
          matrix: mtx(Math.cos(a) * 0.11, 0.06, Math.sin(a) * 0.11),
          material: DARK_MAT,
        });
      }
      return parts;
    }
    case 'coffeeCup': {
      return [
        { geometry: new THREE.CylinderGeometry(0.18, 0.125, 0.46, 24), matrix: mtx(0, 0.23, 0), material: WHITE_GLOSS },
        { geometry: new THREE.CylinderGeometry(0.165, 0.142, 0.2, 24), matrix: mtx(0, 0.24, 0), material: m1 },
        { geometry: new THREE.CylinderGeometry(0.195, 0.195, 0.06, 24), matrix: mtx(0, 0.485, 0), material: m3 },
      ];
    }
    case 'croissant': {
      const crust = makeMat(def.c1, 0.02, 0.48);
      const flaky = makeMat(def.c2, 0.02, 0.55);
      return [
        { geometry: new THREE.SphereGeometry(0.16, 16, 14), matrix: mtx(0, 0.2, 0, 0, 0, 0, 1.25, 0.9, 0.9), material: crust },
        { geometry: new THREE.ConeGeometry(0.12, 0.28, 14), matrix: mtx(-0.18, 0.15, 0.06, 0, 0.35, 1.15), material: flaky },
        { geometry: new THREE.ConeGeometry(0.12, 0.28, 14), matrix: mtx(0.18, 0.15, 0.06, 0, -0.35, -1.15), material: flaky },
      ];
    }
    case 'donut': {
      const glaze = makeMat(def.c1, 0.05, 0.16);
      const dough = makeMat(def.c2, 0.02, 0.65);
      const parts = [
        { geometry: new THREE.TorusGeometry(0.16, 0.078, 16, 28), matrix: mtx(0, 0.24, 0), material: dough },
        { geometry: new THREE.TorusGeometry(0.162, 0.064, 14, 28), matrix: mtx(0, 0.24, 0.024), material: glaze },
      ];
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        parts.push({
          geometry: new THREE.BoxGeometry(0.036, 0.015, 0.015),
          matrix: mtx(Math.cos(a) * 0.16, 0.24 + Math.sin(a) * 0.16, 0.084, 0, 0, a + 0.5),
          material: m3,
        });
      }
      return parts;
    }
    case 'cupcake': {
      return [
        { geometry: new THREE.CylinderGeometry(0.18, 0.13, 0.22, 18), matrix: mtx(0, 0.11, 0), material: m1 },
        { geometry: new THREE.SphereGeometry(0.19, 16, 14), matrix: mtx(0, 0.26, 0, 0, 0, 0, 1, 0.72, 1), material: m2 },
        { geometry: new THREE.ConeGeometry(0.14, 0.18, 16), matrix: mtx(0, 0.4, 0), material: m2 },
        { geometry: new THREE.SphereGeometry(0.055, 12, 12), matrix: mtx(0, 0.5, 0), material: makeMat(def.c3, 0.05, 0.14) },
      ];
    }
    case 'baguette': {
      const crust = makeMat(def.c1, 0.02, 0.58);
      return [
        { geometry: new THREE.CapsuleGeometry(0.11, 0.34, 10, 16), matrix: mtx(0, 0.28, 0, 0, 0, 0.42), material: crust },
        { geometry: new THREE.BoxGeometry(0.15, 0.025, 0.19), matrix: mtx(0.04, 0.17, 0.02, 0, 0, -0.3), material: m2 },
        { geometry: new THREE.BoxGeometry(0.15, 0.025, 0.19), matrix: mtx(0, 0.28, 0.02, 0, 0, -0.3), material: m2 },
        { geometry: new THREE.BoxGeometry(0.15, 0.025, 0.19), matrix: mtx(-0.04, 0.39, 0.02, 0, 0, -0.3), material: m2 },
      ];
    }
    case 'cakeSlice': {
      return [
        { geometry: new THREE.CylinderGeometry(0.24, 0.24, 0.3, 3), matrix: mtx(0, 0.16, 0), material: m1 },
        { geometry: new THREE.CylinderGeometry(0.245, 0.245, 0.05, 3), matrix: mtx(0, 0.16, 0), material: m2 },
        { geometry: new THREE.SphereGeometry(0.075, 14, 12), matrix: mtx(0, 0.36, 0), material: makeMat(def.c2, 0.05, 0.16) },
      ];
    }
    case 'watermelon': {
      const parts = [
        { geometry: new THREE.ConeGeometry(0.23, 0.42, 3), matrix: mtx(0, 0.26, 0), material: makeMat(def.c1, 0.04, 0.22) },
        { geometry: new THREE.CylinderGeometry(0.24, 0.24, 0.07, 3), matrix: mtx(0, 0.045, 0), material: m2 },
      ];
      for (let i = 0; i < 4; i++) {
        parts.push({
          geometry: new THREE.SphereGeometry(0.022, 8, 8),
          matrix: mtx((i - 1.5) * 0.06, 0.18 + (i % 2) * 0.08, 0.12),
          material: DARK_MAT,
        });
      }
      return parts;
    }
    case 'apple': {
      return [
        { geometry: new THREE.SphereGeometry(0.21, 20, 16), matrix: mtx(0, 0.21, 0, 0, 0, 0, 1.04, 0.94, 1), material: makeMat(def.c1, 0.06, 0.18) },
        { geometry: new THREE.CylinderGeometry(0.018, 0.022, 0.11, 10), matrix: mtx(0, 0.44, 0), material: m3 },
        { geometry: new THREE.SphereGeometry(0.075, 12, 10), matrix: mtx(0.08, 0.45, 0, 0, 0, 0.35, 1.3, 0.35, 0.6), material: m2 },
      ];
    }
    case 'banana': {
      return [
        { geometry: new THREE.TorusGeometry(0.2, 0.068, 14, 22, Math.PI * 0.85), matrix: mtx(0.02, 0.22, 0, 0, 0, -0.35), material: m1 },
        { geometry: new THREE.TorusGeometry(0.2, 0.068, 14, 22, Math.PI * 0.85), matrix: mtx(-0.04, 0.24, -0.07, 0, 0, -0.35), material: m1 },
        { geometry: new THREE.CylinderGeometry(0.03, 0.035, 0.08, 10), matrix: mtx(0.18, 0.34, -0.03), material: m3 },
      ];
    }
    case 'orange': {
      return [
        { geometry: new THREE.SphereGeometry(0.21, 20, 16), matrix: mtx(0, 0.21, 0), material: makeMat(def.c1, 0.04, 0.34) },
        { geometry: new THREE.SphereGeometry(0.08, 12, 10), matrix: mtx(0.07, 0.42, 0, 0, 0, 0.3, 1.2, 0.3, 0.7), material: m2 },
      ];
    }
    case 'pineapple': {
      const parts = [
        { geometry: new THREE.SphereGeometry(0.18, 18, 14), matrix: mtx(0, 0.23, 0, 0, 0, 0, 0.95, 1.32, 0.95), material: m1 },
      ];
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        parts.push({
          geometry: new THREE.ConeGeometry(0.06, 0.22, 8),
          matrix: mtx(Math.cos(a) * 0.05, 0.52, Math.sin(a) * 0.05, Math.sin(a) * 0.35, 0, -Math.cos(a) * 0.35),
          material: m2,
        });
      }
      return parts;
    }
    case 'grape': {
      const grapeGloss = makeMat(def.c1, 0.08, 0.16);
      const pts = [
        [0, 0.1, 0], [-0.08, 0.2, 0.05], [0.08, 0.2, 0.05], [0, 0.2, -0.07],
        [-0.12, 0.32, 0], [0.12, 0.32, 0], [0, 0.32, 0.09], [0, 0.32, -0.09], [0, 0.42, 0],
      ];
      const parts = pts.map(([x, y, z]) => ({
        geometry: new THREE.SphereGeometry(0.085, 12, 12),
        matrix: mtx(x, y, z),
        material: grapeGloss,
      }));
      parts.push({ geometry: new THREE.CylinderGeometry(0.02, 0.025, 0.12, 8), matrix: mtx(0, 0.52, 0), material: m2 });
      return parts;
    }
    case 'cheese': {
      return [
        { geometry: new THREE.CylinderGeometry(0.24, 0.24, 0.28, 3), matrix: mtx(0, 0.16, 0, 0, Math.PI / 6), material: m1 },
        { geometry: new THREE.SphereGeometry(0.045, 10, 10), matrix: mtx(0.05, 0.18, 0.12), material: m3 },
        { geometry: new THREE.SphereGeometry(0.035, 10, 10), matrix: mtx(-0.06, 0.12, 0.11), material: m3 },
      ];
    }
    case 'iceCream': {
      return [
        { geometry: new THREE.ConeGeometry(0.14, 0.34, 16), matrix: mtx(0, 0.17, 0, Math.PI), material: m2 },
        { geometry: new THREE.SphereGeometry(0.145, 16, 14), matrix: mtx(0, 0.38, 0), material: m1 },
        { geometry: new THREE.SphereGeometry(0.11, 16, 14), matrix: mtx(0, 0.51, 0), material: m3 },
      ];
    }
    case 'jamJar': {
      return [
        { geometry: new THREE.CylinderGeometry(0.17, 0.17, 0.38, 22), matrix: mtx(0, 0.19, 0), material: makeMat(def.c1, 0.05, 0.14, 0.88) },
        { geometry: new THREE.CylinderGeometry(0.18, 0.18, 0.09, 22), matrix: mtx(0, 0.425, 0), material: m2 },
      ];
    }
    case 'shampoo': {
      return [
        { geometry: new THREE.BoxGeometry(0.28, 0.46, 0.18), matrix: mtx(0, 0.23, 0), material: m1 },
        { geometry: new THREE.CylinderGeometry(0.055, 0.065, 0.08, 14), matrix: mtx(0, 0.5, 0), material: m3 },
        { geometry: new THREE.BoxGeometry(0.16, 0.04, 0.05), matrix: mtx(0.05, 0.56, 0), material: WHITE_GLOSS },
      ];
    }
    case 'detergent': {
      return [
        { geometry: new THREE.BoxGeometry(0.34, 0.48, 0.22), matrix: mtx(0, 0.24, 0), material: m1 },
        { geometry: new THREE.TorusGeometry(0.09, 0.028, 10, 18, Math.PI), matrix: mtx(0.17, 0.3, 0, 0, 0, -Math.PI / 2), material: m1 },
        { geometry: new THREE.CylinderGeometry(0.065, 0.075, 0.1, 16), matrix: mtx(-0.06, 0.53, 0), material: m3 },
      ];
    }
    case 'tissueBox': {
      return [
        { geometry: new THREE.BoxGeometry(0.46, 0.26, 0.26), matrix: mtx(0, 0.13, 0), material: m1 },
        { geometry: new THREE.ConeGeometry(0.12, 0.22, 8), matrix: mtx(0, 0.34, 0, 0, 0, 0, 1.2, 1, 0.35), material: WHITE_GLOSS },
      ];
    }
    default:
      return [{ geometry: new THREE.BoxGeometry(0.36, 0.44, 0.26), matrix: mtx(0, 0.22, 0), material: m1 }];
  }
}

/** 暖木纹 LED 灯带高端超市货架格 .glb */
function buildShelfCabinetParts() {
  const oakWood = makeMat('#E5BC90', 0.04, 0.55);
  const walnutTrim = makeMat('#B87B4B', 0.06, 0.48);
  const creamBack = makeMat('#FFF4E4', 0.02, 0.72);
  const ledStrip = makeMat('#FFF8E1', 0.0, 0.1, 1.0, '#FFE0A3');
  const priceRail = makeMat('#E64A19', 0.15, 0.3);

  return [
    // 隔板底座
    { geometry: new THREE.BoxGeometry(2.08, 0.11, 0.94), matrix: mtx(0, -0.53, 0), material: oakWood },
    // 前缘亮橙色价签导轨
    { geometry: new THREE.BoxGeometry(2.06, 0.065, 0.04), matrix: mtx(0, -0.53, 0.475), material: priceRail },
    // 奶油色背板
    { geometry: new THREE.BoxGeometry(2.02, 1.08, 0.05), matrix: mtx(0, 0, -0.44), material: creamBack },
    // 左右胡桃木侧板
    { geometry: new THREE.BoxGeometry(0.08, 1.16, 0.94), matrix: mtx(-1.0, 0, 0), material: walnutTrim },
    { geometry: new THREE.BoxGeometry(0.08, 1.16, 0.94), matrix: mtx(1.0, 0, 0), material: walnutTrim },
    // 顶板
    { geometry: new THREE.BoxGeometry(2.08, 0.08, 0.94), matrix: mtx(0, 0.54, 0), material: walnutTrim },
    // 顶部暖白 LED 灯带（自发光）
    { geometry: new THREE.BoxGeometry(1.88, 0.025, 0.07), matrix: mtx(0, 0.49, 0.34), material: ledStrip },
  ];
}

let totalBytes = 0;
for (const item of ITEMS) {
  const glb = exportPartsToGlb(buildItemParts(item));
  fs.writeFileSync(path.join(OUT_DIR, `${item.id}.glb`), glb);
  totalBytes += glb.length;
}

const shelfGlb = exportPartsToGlb(buildShelfCabinetParts());
fs.writeFileSync(path.join(OUT_DIR, 'shelf_cabinet.glb'), shelfGlb);
totalBytes += shelfGlb.length;

console.log(`Generated ${ITEMS.length + 1} PBR .glb models in ${OUT_DIR} (total ${(totalBytes / 1024).toFixed(1)} KB)`);
