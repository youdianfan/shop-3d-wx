import * as THREE from 'three';
import { createOffscreen2DCanvas } from '../platform/canvasFactory';
import type { ItemDefinition } from '../types/game';
import { getItemById } from './itemCatalog';

/**
 * 商业爆款级 3D 商品工厂（类《货柜消消乐》轻写实卡通 PBR）
 * - 饱满高对比色彩，针对 ACESFilmic 色调映射精准调校，绝不发白发灰
 * - 512x512 手绘插画风包装贴图（气泡、橙片、草莓、雪山、奶滴、闪电、笑脸薯片）
 * - 真实金属拉丝、高透玻璃瓶、烘焙哑光面皮、高亮糖霜清漆质感区分
 */
export class ProceduralItemFactory {
  private readonly textureCache = new Map<string, THREE.CanvasTexture>();
  private readonly materialCache = new Map<string, THREE.MeshPhysicalMaterial>();
  private readonly gltfCache = new Map<string, THREE.Group>();
  private readonly bottleLatheGeo: THREE.LatheGeometry;

  private readonly metalMat = new THREE.MeshPhysicalMaterial({
    color: 0xdce4ec,
    metalness: 0.92,
    roughness: 0.16,
    clearcoat: 0.5,
    envMapIntensity: 1.4,
  });

  private readonly whiteGlossMat = new THREE.MeshPhysicalMaterial({
    color: 0xfefaf4,
    roughness: 0.22,
    metalness: 0.02,
    clearcoat: 0.55,
    clearcoatRoughness: 0.16,
  });

  private readonly darkMat = new THREE.MeshPhysicalMaterial({
    color: 0x241a16,
    roughness: 0.35,
    clearcoat: 0.3,
  });

  private readonly iceMaterial: THREE.MeshPhysicalMaterial;
  private readonly mysteryBoxMat: THREE.MeshPhysicalMaterial;
  private readonly contactShadowMat: THREE.MeshBasicMaterial;
  private readonly contactShadowGeo = new THREE.PlaneGeometry(0.56, 0.48);

  constructor() {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.16, 0.0),
      new THREE.Vector2(0.175, 0.05),
      new THREE.Vector2(0.16, 0.21),
      new THREE.Vector2(0.174, 0.37),
      new THREE.Vector2(0.15, 0.47),
      new THREE.Vector2(0.072, 0.56),
      new THREE.Vector2(0.068, 0.62),
      new THREE.Vector2(0.0, 0.62),
    ];
    this.bottleLatheGeo = new THREE.LatheGeometry(pts, 28);

    this.iceMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x4fc3f7,
      map: this.createIceTexture(),
      transparent: true,
      opacity: 0.72,
      roughness: 0.08,
      metalness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      emissive: new THREE.Color(0x0288d1),
      emissiveIntensity: 0.28,
      envMapIntensity: 1.6,
    });

    this.mysteryBoxMat = new THREE.MeshPhysicalMaterial({
      map: this.createMysteryTexture(),
      roughness: 0.22,
      metalness: 0.14,
      clearcoat: 0.7,
    });

    this.contactShadowMat = new THREE.MeshBasicMaterial({
      map: this.createContactShadowTexture(),
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
  }

  public registerExternalModel(itemId: string, model: THREE.Group): void {
    this.gltfCache.set(itemId, model);
  }

  public createContactShadow(): THREE.Mesh {
    const m = new THREE.Mesh(this.contactShadowGeo, this.contactShadowMat);
    m.rotation.x = -Math.PI / 2;
    m.position.y = 0.006;
    m.name = 'contact_shadow';
    return m;
  }

  public createItemMesh(itemId: string, dimmed = false): THREE.Group {
    const def = getItemById(itemId);
    const root = new THREE.Group();
    root.name = `item_${def.id}`;

    const cached = this.gltfCache.get(def.id);
    if (cached) {
      root.add(cached.clone(true));
    } else {
      this.buildProceduralShape(root, def);
    }

    // 饱满的玩具微缩比例，让商品在货架格中饱满诱人
    root.scale.setScalar(1.16);

    root.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.castShadow = !dimmed;
        obj.receiveShadow = true;
      }
    });

    if (!dimmed) {
      root.add(this.createContactShadow());
    } else {
      this.applyDimmedTint(root, true);
    }
    return root;
  }

  public createMysteryMesh(dimmed = false): THREE.Group {
    const root = new THREE.Group();
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.54, 0.48), this.mysteryBoxMat);
    box.position.y = 0.27;
    root.add(box);

    const ribbonMat = this.getPBRMat('#FFCA28', 0.2, 0.45, 0.7);
    const rx = new THREE.Mesh(new THREE.BoxGeometry(0.51, 0.56, 0.09), ribbonMat);
    rx.position.y = 0.27;
    const rz = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.56, 0.51), ribbonMat);
    rz.position.y = 0.27;
    root.add(rx, rz);

    const bow1 = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.032, 10, 18), ribbonMat);
    bow1.position.set(-0.075, 0.58, 0);
    bow1.rotation.z = 0.42;
    const bow2 = bow1.clone();
    bow2.position.x = 0.075;
    bow2.rotation.z = -0.42;
    root.add(bow1, bow2);

    root.scale.setScalar(1.12);
    if (!dimmed) root.add(this.createContactShadow());
    else this.applyDimmedTint(root, true);
    return root;
  }

  public createIceOverlay(): THREE.Group {
    const g = new THREE.Group();
    g.name = 'ice_overlay';
    const cube = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.72, 0.52), this.iceMaterial);
    cube.position.y = 0.36;
    // 冰块亮白晶边线框，质感立显
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(0.565, 0.725, 0.525)),
      new THREE.LineBasicMaterial({ color: 0xe1f5fe, transparent: true, opacity: 0.9 })
    );
    edges.position.y = 0.36;
    g.add(cube, edges);
    return g;
  }

  public applyDimmedTint(group: THREE.Group, dimmed: boolean): void {
    group.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.name !== 'ice_overlay' && obj.name !== 'contact_shadow') {
        const mat = obj.material;
        if (mat instanceof THREE.MeshStandardMaterial) {
          if (!obj.userData.baseMat) {
            obj.userData.baseMat = mat;
          }
          if (dimmed) {
            if (!obj.userData.dimMat) {
              const cloned = (obj.userData.baseMat as THREE.MeshStandardMaterial).clone();
              cloned.color.multiplyScalar(0.16);
              cloned.emissive.setHex(0x050308);
              cloned.roughness = 0.98;
              cloned.envMapIntensity = 0.04;
              obj.userData.dimMat = cloned;
            }
            obj.material = obj.userData.dimMat;
          } else {
            obj.material = obj.userData.baseMat;
          }
        }
      }
    });
  }

  private getPBRMat(
    hex: string,
    roughness = 0.28,
    metalness = 0.06,
    clearcoat = 0.35,
    opacity = 1.0
  ): THREE.MeshPhysicalMaterial {
    const key = `pbr_${hex}_${roughness}_${metalness}_${clearcoat}_${opacity}`;
    let mat = this.materialCache.get(key);
    if (!mat) {
      mat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(hex),
        roughness,
        metalness,
        clearcoat,
        clearcoatRoughness: Math.min(0.35, roughness * 0.55),
        transparent: opacity < 0.99,
        opacity,
        envMapIntensity: 1.1,
      });
      this.materialCache.set(key, mat);
    }
    return mat;
  }

  private getLabelMat(
    def: ItemDefinition,
    style: 'can' | 'band' | 'front' = 'can',
    metalness = 0.15,
    roughness = 0.22,
    clearcoat = 0.65
  ): THREE.MeshPhysicalMaterial {
    const key = `lbl_${def.id}_${style}_${metalness}`;
    let mat = this.materialCache.get(key);
    if (!mat) {
      const tex = this.createIllustratedLabel(def, style);
      mat = new THREE.MeshPhysicalMaterial({
        map: tex,
        roughness,
        metalness,
        clearcoat,
        clearcoatRoughness: 0.14,
        envMapIntensity: 1.15,
      });
      this.materialCache.set(key, mat);
    }
    return mat;
  }

  private createContactShadowTexture(): THREE.CanvasTexture {
    const c = createOffscreen2DCanvas(128, 128);
    const ctx = c.getContext('2d')!;
    const g = ctx.createRadialGradient(64, 64, 10, 64, 64, 58);
    g.addColorStop(0, 'rgba(28, 14, 6, 0.85)');
    g.addColorStop(0.55, 'rgba(28, 14, 6, 0.35)');
    g.addColorStop(1, 'rgba(28, 14, 6, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    return tex;
  }

  private createIceTexture(): THREE.CanvasTexture {
    const c = createOffscreen2DCanvas(256, 256);
    const ctx = c.getContext('2d')!;
    const g = ctx.createLinearGradient(0, 0, 256, 256);
    g.addColorStop(0, '#B3E5FC');
    g.addColorStop(0.5, '#4FC3F7');
    g.addColorStop(1, '#0288D1');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    // 冰晶斜裂纹高光
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(20, 70);
    ctx.lineTo(110, 20);
    ctx.moveTo(140, 230);
    ctx.lineTo(235, 130);
    ctx.moveTo(35, 195);
    ctx.lineTo(185, 55);
    ctx.stroke();
    // 中心雪花标记
    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    ctx.font = 'bold 84px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('❄', 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  /** 高饱和插画风 512x512 商业包装纹理（带手绘图标与厚描边） */
  private createIllustratedLabel(def: ItemDefinition, style: 'can' | 'band' | 'front'): THREE.CanvasTexture {
    const key = `${def.id}_${style}`;
    const existing = this.textureCache.get(key);
    if (existing) return existing;

    const canvas = createOffscreen2DCanvas(512, 512);
    const ctx = canvas.getContext('2d')!;

    // 饱满渐变主底色
    const bgGrad = ctx.createLinearGradient(0, 0, 0, 512);
    bgGrad.addColorStop(0, def.primaryColor);
    bgGrad.addColorStop(1, def.accentColor);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 512, 512);

    // 放射光芒背景（经典爆款日系/欧美休闲包装质感）
    ctx.save();
    ctx.translate(256, 256);
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    for (let i = 0; i < 12; i++) {
      ctx.rotate((Math.PI * 2) / 12);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-26, -340);
      ctx.lineTo(26, -340);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    if (style === 'can') {
      // 动感双层波浪飘带
      ctx.fillStyle = def.secondaryColor;
      ctx.beginPath();
      ctx.moveTo(0, 175);
      ctx.bezierCurveTo(160, 105, 352, 245, 512, 165);
      ctx.lineTo(512, 338);
      ctx.bezierCurveTo(352, 415, 160, 275, 0, 345);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 10;
      ctx.stroke();
    } else if (style === 'band') {
      ctx.fillStyle = def.secondaryColor;
      ctx.fillRect(0, 118, 512, 276);
      ctx.fillStyle = def.accentColor;
      ctx.fillRect(0, 108, 512, 18);
      ctx.fillRect(0, 386, 512, 18);
    } else {
      ctx.fillStyle = def.secondaryColor;
      this.roundRect(ctx, 36, 56, 440, 400, 52);
      ctx.fill();
      ctx.lineWidth = 16;
      ctx.strokeStyle = '#FFFFFF';
      ctx.stroke();
      ctx.lineWidth = 8;
      ctx.strokeStyle = def.accentColor;
      this.roundRect(ctx, 54, 74, 404, 364, 40);
      ctx.stroke();
    }

    // 绘制专属图形徽标（让玩家靠图形+配色 0.1 秒识别商品！）
    this.drawProductEmblem(ctx, def);

    // 粗白描边英文标
    ctx.save();
    ctx.font = '900 72px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 14;
    ctx.strokeStyle = '#FFFFFF';
    ctx.strokeText(def.labelText, 256, 336);
    ctx.fillStyle = def.accentColor;
    ctx.fillText(def.labelText, 256, 336);
    ctx.restore();

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    this.textureCache.set(key, texture);
    return texture;
  }

  private drawProductEmblem(ctx: CanvasRenderingContext2D, def: ItemDefinition): void {
    ctx.save();
    ctx.translate(256, 198);
    if (def.id === 'cola_can' || def.id === 'lemon_soda') {
      // 冰爽气泡与柑橘片
      ctx.fillStyle = def.primaryColor;
      ctx.beginPath();
      ctx.arc(0, 0, 68, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 10;
      ctx.strokeStyle = '#FFFFFF';
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      [-24, 18, -6].forEach((bx, idx) => {
        ctx.beginPath();
        ctx.arc(bx, -16 + idx * 18, 12 + idx * 3, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (def.id === 'energy_drink') {
      // 闪电标志
      ctx.fillStyle = '#FFD600';
      ctx.strokeStyle = '#4A148C';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(14, -74);
      ctx.lineTo(-42, 8);
      ctx.lineTo(2, 8);
      ctx.lineTo(-18, 76);
      ctx.lineTo(44, -12);
      ctx.lineTo(0, -12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (def.category === 'drink') {
      // 水滴/奶滴皇冠徽章
      ctx.fillStyle = def.primaryColor;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(0, -68);
      ctx.bezierCurveTo(60, -4, 62, 62, 0, 64);
      ctx.bezierCurveTo(-62, 62, -60, -4, 0, -68);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      // 星星徽章
      ctx.fillStyle = def.primaryColor;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 10;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 68 : 34;
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  private createMysteryTexture(): THREE.CanvasTexture {
    const canvas = createOffscreen2DCanvas(512, 512);
    const ctx = canvas.getContext('2d')!;
    const grad = ctx.createLinearGradient(0, 0, 512, 512);
    grad.addColorStop(0, '#7C4DFF');
    grad.addColorStop(1, '#3D5AFE');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
    ctx.font = '900 270px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 22;
    ctx.strokeStyle = '#FFFFFF';
    ctx.strokeText('?', 256, 270);
    ctx.fillStyle = '#FFD54F';
    ctx.fillText('?', 256, 270);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  private buildProceduralShape(root: THREE.Group, def: ItemDefinition): void {
    const primaryGloss = this.getPBRMat(def.primaryColor, 0.22, 0.06, 0.72);
    const primaryMatte = this.getPBRMat(def.primaryColor, 0.62, 0.02, 0.06);
    const secondary = this.getPBRMat(def.secondaryColor, 0.34, 0.04, 0.28);
    const accent = this.getPBRMat(def.accentColor, 0.26, 0.12, 0.5);

    switch (def.shape) {
      case 'can':
      case 'energyCan': {
        const h = def.shape === 'energyCan' ? 0.66 : 0.54;
        const r = def.shape === 'energyCan' ? 0.148 : 0.178;
        const body = new THREE.Mesh(
          new THREE.CylinderGeometry(r, r, h - 0.09, 28),
          this.getLabelMat(def, 'can', 0.45, 0.2, 0.7)
        );
        body.position.y = h / 2;
        body.rotation.y = -Math.PI / 2;
        const topSlope = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.84, r, 0.052, 28), this.metalMat);
        topSlope.position.y = h - 0.026;
        const topRing = new THREE.Mesh(new THREE.TorusGeometry(r * 0.84, 0.015, 10, 28), this.metalMat);
        topRing.rotation.x = Math.PI / 2;
        topRing.position.y = h - 0.002;
        const pullTab = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.009, 6, 12), this.metalMat);
        pullTab.rotation.x = Math.PI / 2;
        pullTab.position.set(0.022, h + 0.005, 0);
        const botRim = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.86, 0.044, 28), this.metalMat);
        botRim.position.y = 0.022;
        root.add(body, topSlope, topRing, pullTab, botRim);
        break;
      }

      case 'bottle': {
        const glassMat = this.getPBRMat(def.primaryColor, 0.1, 0.05, 1.0, 0.9);
        const body = new THREE.Mesh(this.bottleLatheGeo, glassMat);
        const labelRing = new THREE.Mesh(
          new THREE.CylinderGeometry(0.174, 0.174, 0.2, 28, 1, true),
          this.getLabelMat(def, 'band', 0.06, 0.22, 0.55)
        );
        labelRing.position.y = 0.28;
        labelRing.rotation.y = -Math.PI / 2;
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.078, 0.076, 20), accent);
        cap.position.y = 0.65;
        root.add(body, labelRing, cap);
        break;
      }

      case 'carton': {
        const body = new THREE.Mesh(
          new THREE.BoxGeometry(0.34, 0.5, 0.28),
          this.getLabelMat(def, 'front', 0.04, 0.34, 0.3)
        );
        body.position.y = 0.25;
        const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.21, 0.14, 4), primaryGloss);
        roof.rotation.y = Math.PI / 4;
        roof.scale.set(1.14, 1, 0.98);
        roof.position.y = 0.565;
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.048, 0.034), accent);
        fin.position.y = 0.64;
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.04, 14), this.whiteGlossMat);
        cap.position.set(0.065, 0.585, 0.085);
        cap.rotation.x = 0.5;
        root.add(body, roof, fin, cap);
        break;
      }

      case 'chipTube': {
        const tube = new THREE.Mesh(
          new THREE.CylinderGeometry(0.16, 0.16, 0.64, 26),
          this.getLabelMat(def, 'can', 0.14, 0.24, 0.5)
        );
        tube.position.y = 0.32;
        tube.rotation.y = -Math.PI / 2;
        const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.06, 26), secondary);
        lid.position.y = 0.66;
        root.add(tube, lid);
        break;
      }

      case 'bag': {
        // 挺括立体铝箔零食包装袋（带锯齿封口边，正面图案清晰朝前）
        const body = new THREE.Mesh(
          new THREE.BoxGeometry(0.42, 0.5, 0.16),
          this.getLabelMat(def, 'front', 0.16, 0.26, 0.55)
        );
        body.position.y = 0.29;
        const topSeal = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.06, 0.04), this.metalMat);
        topSeal.position.y = 0.565;
        const botSeal = topSeal.clone();
        botSeal.position.y = 0.03;
        root.add(body, topSeal, botSeal);
        break;
      }

      case 'cookieBox': {
        const box = new THREE.Mesh(
          new THREE.BoxGeometry(0.45, 0.46, 0.24),
          this.getLabelMat(def, 'front', 0.12, 0.26, 0.48)
        );
        box.position.y = 0.23;
        const trim = new THREE.Mesh(new THREE.BoxGeometry(0.465, 0.065, 0.255), secondary);
        trim.position.y = 0.45;
        root.add(box, trim);
        break;
      }

      case 'cupNoodle': {
        const cup = new THREE.Mesh(
          new THREE.CylinderGeometry(0.22, 0.15, 0.48, 26),
          this.getLabelMat(def, 'band', 0.05, 0.32, 0.28)
        );
        cup.position.y = 0.24;
        cup.rotation.y = -Math.PI / 2;
        const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.235, 0.225, 0.045, 26), accent);
        lid.position.y = 0.5;
        root.add(cup, lid);
        break;
      }

      case 'bobaCup': {
        const cup = new THREE.Mesh(
          new THREE.CylinderGeometry(0.195, 0.14, 0.48, 26),
          this.getLabelMat(def, 'band', 0.05, 0.18, 0.75)
        );
        cup.position.y = 0.24;
        cup.rotation.y = -Math.PI / 2;
        const dome = new THREE.Mesh(
          new THREE.SphereGeometry(0.195, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2),
          this.getPBRMat('#FFF8F0', 0.08, 0.04, 0.95, 0.7)
        );
        dome.position.y = 0.48;
        const straw = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.28, 12), accent);
        straw.position.set(0.035, 0.64, 0);
        straw.rotation.z = -0.14;
        for (let i = 0; i < 7; i++) {
          const ang = (i / 7) * Math.PI * 2;
          const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 10), this.darkMat);
          pearl.position.set(Math.cos(ang) * 0.115, 0.065, Math.sin(ang) * 0.115);
          root.add(pearl);
        }
        root.add(cup, dome, straw);
        break;
      }

      case 'coffeeCup': {
        const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.132, 0.48, 26), this.whiteGlossMat);
        cup.position.y = 0.24;
        const sleeve = new THREE.Mesh(
          new THREE.CylinderGeometry(0.178, 0.15, 0.22, 26),
          this.getLabelMat(def, 'band', 0.02, 0.64, 0.08)
        );
        sleeve.position.y = 0.25;
        sleeve.rotation.y = -Math.PI / 2;
        const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.205, 0.062, 26), primaryGloss);
        lid.position.y = 0.505;
        root.add(cup, sleeve, lid);
        break;
      }

      case 'croissant': {
        const mid = new THREE.Mesh(new THREE.SphereGeometry(0.175, 18, 14), primaryMatte);
        mid.scale.set(1.28, 0.92, 0.92);
        mid.position.set(0, 0.22, 0);
        const left = new THREE.Mesh(new THREE.ConeGeometry(0.125, 0.3, 14), secondary);
        left.rotation.set(0, 0.35, 1.15);
        left.position.set(-0.19, 0.16, 0.06);
        const right = new THREE.Mesh(new THREE.ConeGeometry(0.125, 0.3, 14), secondary);
        right.rotation.set(0, -0.35, -1.15);
        right.position.set(0.19, 0.16, 0.06);
        root.add(mid, left, right);
        break;
      }

      case 'donut': {
        const dough = new THREE.Mesh(
          new THREE.TorusGeometry(0.17, 0.082, 16, 28),
          this.getPBRMat('#D99B52', 0.62, 0.02, 0.06)
        );
        dough.position.y = 0.25;
        const icing = new THREE.Mesh(
          new THREE.TorusGeometry(0.172, 0.068, 16, 28),
          this.getPBRMat(def.primaryColor, 0.12, 0.05, 0.95)
        );
        icing.position.set(0, 0.25, 0.026);
        root.add(dough, icing);
        const sprColors = ['#FFE066', '#29B6F6', '#FFFFFF', '#76FF03'];
        for (let i = 0; i < 10; i++) {
          const ang = (i / 10) * Math.PI * 2;
          const spr = new THREE.Mesh(
            new THREE.CapsuleGeometry(0.012, 0.032, 4, 6),
            this.getPBRMat(sprColors[i % sprColors.length], 0.2, 0.05, 0.7)
          );
          spr.position.set(Math.cos(ang) * 0.17, 0.25 + Math.sin(ang) * 0.17, 0.09);
          spr.rotation.z = ang + 0.6;
          root.add(spr);
        }
        break;
      }

      case 'cupcake': {
        const liner = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.135, 0.24, 18), primaryMatte);
        liner.position.y = 0.12;
        const frostMat = this.getPBRMat('#FFF3D6', 0.26, 0.02, 0.5);
        const frost1 = new THREE.Mesh(new THREE.SphereGeometry(0.2, 18, 14), frostMat);
        frost1.scale.set(1, 0.74, 1);
        frost1.position.y = 0.28;
        const frost2 = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.2, 18), frostMat);
        frost2.position.y = 0.42;
        const cherry = new THREE.Mesh(
          new THREE.SphereGeometry(0.062, 14, 14),
          this.getPBRMat('#E53935', 0.1, 0.05, 0.95)
        );
        cherry.position.y = 0.54;
        root.add(liner, frost1, frost2, cherry);
        break;
      }

      case 'baguette': {
        const loaf = new THREE.Mesh(new THREE.CapsuleGeometry(0.118, 0.36, 10, 16), primaryMatte);
        loaf.rotation.z = 0.42;
        loaf.position.y = 0.3;
        root.add(loaf);
        for (let i = -1; i <= 1; i++) {
          const score = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.028, 0.2), secondary);
          score.position.set(i * -0.04, 0.3 + i * 0.12, 0.02);
          score.rotation.z = -0.3;
          root.add(score);
        }
        break;
      }

      case 'cakeSlice': {
        const sponge = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.32, 3), this.getPBRMat('#FFE0B2', 0.55, 0.02, 0.1));
        sponge.position.y = 0.17;
        const jam = new THREE.Mesh(new THREE.CylinderGeometry(0.258, 0.258, 0.055, 3), secondary);
        jam.position.y = 0.17;
        const berry = new THREE.Mesh(
          new THREE.SphereGeometry(0.08, 14, 12),
          this.getPBRMat('#FF1744', 0.12, 0.04, 0.95)
        );
        berry.position.y = 0.38;
        root.add(sponge, jam, berry);
        break;
      }

      case 'watermelon': {
        const flesh = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.44, 3), primaryGloss);
        flesh.position.y = 0.28;
        const rind = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.075, 3), secondary);
        rind.position.y = 0.05;
        root.add(flesh, rind);
        for (let i = 0; i < 4; i++) {
          const seed = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), this.darkMat);
          seed.position.set((i - 1.5) * 0.062, 0.2 + (i % 2) * 0.08, 0.125);
          root.add(seed);
        }
        break;
      }

      case 'apple': {
        const body = new THREE.Mesh(
          new THREE.SphereGeometry(0.22, 22, 18),
          this.getPBRMat(def.primaryColor, 0.12, 0.05, 0.95)
        );
        body.scale.set(1.04, 0.94, 1.0);
        body.position.y = 0.22;
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.024, 0.12, 10), accent);
        stem.position.y = 0.46;
        const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.082, 12, 10), secondary);
        leaf.scale.set(1.3, 0.35, 0.6);
        leaf.position.set(0.085, 0.47, 0);
        leaf.rotation.z = 0.35;
        root.add(body, stem, leaf);
        break;
      }

      case 'banana': {
        const arc = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.072, 14, 24, Math.PI * 0.85), primaryGloss);
        arc.position.set(0.02, 0.24, 0);
        arc.rotation.z = -0.35;
        const arc2 = arc.clone();
        arc2.position.set(-0.04, 0.26, -0.07);
        const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 0.085, 10), accent);
        tip.position.set(0.19, 0.36, -0.03);
        root.add(arc, arc2, tip);
        break;
      }

      case 'orange': {
        const body = new THREE.Mesh(new THREE.SphereGeometry(0.22, 22, 18), primaryGloss);
        body.position.y = 0.22;
        const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.084, 12, 10), secondary);
        leaf.scale.set(1.2, 0.3, 0.7);
        leaf.position.set(0.075, 0.44, 0);
        leaf.rotation.z = 0.3;
        root.add(body, leaf);
        break;
      }

      case 'pineapple': {
        const body = new THREE.Mesh(new THREE.SphereGeometry(0.19, 18, 14), primaryGloss);
        body.scale.set(0.95, 1.32, 0.95);
        body.position.y = 0.24;
        root.add(body);
        for (let i = 0; i < 5; i++) {
          const ang = (i / 5) * Math.PI * 2;
          const frond = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.24, 8), secondary);
          frond.position.set(Math.cos(ang) * 0.055, 0.54, Math.sin(ang) * 0.055);
          frond.rotation.z = -Math.cos(ang) * 0.35;
          frond.rotation.x = Math.sin(ang) * 0.35;
          root.add(frond);
        }
        break;
      }

      case 'grape': {
        const gMat = this.getPBRMat(def.primaryColor, 0.12, 0.06, 0.95);
        const offsets: Array<[number, number, number]> = [
          [0, 0.11, 0], [-0.085, 0.21, 0.05], [0.085, 0.21, 0.05], [0, 0.21, -0.075],
          [-0.125, 0.33, 0], [0.125, 0.33, 0], [0, 0.33, 0.095], [0, 0.33, -0.095], [0, 0.44, 0],
        ];
        for (const [x, y, z] of offsets) {
          const berry = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12), gMat);
          berry.position.set(x, y, z);
          root.add(berry);
        }
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.13, 8), secondary);
        stem.position.y = 0.54;
        root.add(stem);
        break;
      }

      case 'cheese': {
        const wedge = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.3, 3), primaryMatte);
        wedge.position.y = 0.17;
        wedge.rotation.y = Math.PI / 6;
        const hole1 = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 10), accent);
        hole1.position.set(0.055, 0.19, 0.125);
        const hole2 = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 10), accent);
        hole2.position.set(-0.065, 0.13, 0.115);
        root.add(wedge, hole1, hole2);
        break;
      }

      case 'iceCream': {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.36, 16), secondary);
        cone.rotation.x = Math.PI;
        cone.position.y = 0.18;
        const scoop1 = new THREE.Mesh(new THREE.SphereGeometry(0.155, 16, 14), primaryGloss);
        scoop1.position.y = 0.4;
        const scoop2 = new THREE.Mesh(new THREE.SphereGeometry(0.118, 16, 14), accent);
        scoop2.position.y = 0.54;
        root.add(cone, scoop1, scoop2);
        break;
      }

      case 'jamJar': {
        const jar = new THREE.Mesh(
          new THREE.CylinderGeometry(0.18, 0.18, 0.4, 24),
          this.getLabelMat(def, 'band', 0.08, 0.14, 0.9)
        );
        jar.position.y = 0.2;
        jar.rotation.y = -Math.PI / 2;
        const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.192, 0.192, 0.095, 24), secondary);
        lid.position.y = 0.445;
        root.add(jar, lid);
        break;
      }

      case 'shampoo': {
        const body = new THREE.Mesh(
          new THREE.BoxGeometry(0.3, 0.48, 0.2),
          this.getLabelMat(def, 'front', 0.08, 0.2, 0.7)
        );
        body.position.y = 0.24;
        const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.068, 0.085, 14), accent);
        collar.position.y = 0.52;
        const pump = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.044, 0.054), this.whiteGlossMat);
        pump.position.set(0.055, 0.58, 0);
        root.add(body, collar, pump);
        break;
      }

      case 'detergent': {
        const body = new THREE.Mesh(
          new THREE.BoxGeometry(0.36, 0.5, 0.24),
          this.getLabelMat(def, 'front', 0.06, 0.22, 0.65)
        );
        body.position.y = 0.25;
        const handle = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.03, 10, 18, Math.PI), primaryGloss);
        handle.rotation.z = -Math.PI / 2;
        handle.position.set(0.18, 0.31, 0);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.105, 16), accent);
        cap.position.set(-0.065, 0.55, 0);
        root.add(body, handle, cap);
        break;
      }

      case 'tissueBox': {
        const box = new THREE.Mesh(
          new THREE.BoxGeometry(0.48, 0.28, 0.28),
          this.getLabelMat(def, 'front', 0.02, 0.42, 0.24)
        );
        box.position.y = 0.14;
        const tissue = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.24, 8), this.whiteGlossMat);
        tissue.scale.set(1.2, 1, 0.35);
        tissue.position.y = 0.36;
        root.add(box, tissue);
        break;
      }

      default: {
        const fallback = new THREE.Mesh(
          new THREE.BoxGeometry(0.38, 0.46, 0.28),
          this.getLabelMat(def, 'front', 0.08, 0.28, 0.4)
        );
        fallback.position.y = 0.23;
        root.add(fallback);
        break;
      }
    }
  }
}
