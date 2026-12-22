import type { ItemDefinition } from '../types/game';

/**
 * 在任意 2D Canvas 上绘制精致的 30 种商品矢量微缩插画（供微信小游戏图鉴 & H5 图鉴共用）
 * - locked = false：全彩高光插画（带包装条纹、高光点与立体阴影）
 * - locked = true：柔和高级灰剪影预览图（保留清晰商品外形轮廓 + 柔和反光，呈现未解锁收藏质感）
 */
export function drawItemCodexIcon(
  ctx: CanvasRenderingContext2D,
  item: ItemDefinition,
  cx: number,
  cy: number,
  size: number,
  locked: boolean
): void {
  const c1 = locked ? '#B8BFC7' : item.primaryColor;
  const c2 = locked ? '#D8DDE3' : item.secondaryColor;
  const c3 = locked ? '#8E96A0' : item.accentColor;
  const stroke = locked ? '#7E8690' : '#4E2A16';

  ctx.save();
  ctx.translate(cx, cy);
  const s = size / 64;
  ctx.scale(s, s);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // 底部柔和投影
  ctx.fillStyle = locked ? 'rgba(90,98,108,0.16)' : 'rgba(90,48,20,0.18)';
  ctx.beginPath();
  ctx.ellipse(0, 23, 18, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();

  const roundRect = (x: number, y: number, w: number, h: number, r: number) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };

  switch (item.shape) {
    case 'can':
    case 'energyCan': {
      const w = item.shape === 'energyCan' ? 24 : 28;
      const h = item.shape === 'energyCan' ? 44 : 38;
      roundRect(-w / 2, -h / 2 + 2, w, h, 5);
      ctx.fillStyle = c1;
      ctx.fill();
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = stroke;
      ctx.stroke();

      // 金属顶盖
      ctx.fillStyle = locked ? '#CFD5DC' : '#ECEFF1';
      ctx.beginPath();
      ctx.ellipse(0, -h / 2 + 3, w / 2 - 2, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 波浪色带
      ctx.fillStyle = c2;
      ctx.fillRect(-w / 2 + 1.5, -4, w - 3, 11);
      // 高光条
      ctx.fillStyle = 'rgba(255,255,255,0.42)';
      ctx.fillRect(-w / 2 + 4, -h / 2 + 8, 4, h - 14);
      break;
    }

    case 'bottle': {
      // 瓶颈 + 曲线瓶身
      ctx.fillStyle = c1;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-6, -20);
      ctx.lineTo(6, -20);
      ctx.lineTo(7, -11);
      ctx.quadraticCurveTo(15, -5, 14, 4);
      ctx.lineTo(14, 19);
      ctx.quadraticCurveTo(14, 23, 9, 23);
      ctx.lineTo(-9, 23);
      ctx.quadraticCurveTo(-14, 23, -14, 19);
      ctx.lineTo(-14, 4);
      ctx.quadraticCurveTo(-15, -5, -7, -11);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 瓶盖
      roundRect(-7, -25, 14, 6, 2);
      ctx.fillStyle = c3;
      ctx.fill();
      ctx.stroke();

      // 标签腰带
      ctx.fillStyle = c2;
      ctx.fillRect(-12.5, 2, 25, 11);
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.fillRect(-9, -4, 3.5, 22);
      break;
    }

    case 'carton': {
      // 屋顶牛奶盒
      roundRect(-14, -8, 28, 30, 3);
      ctx.fillStyle = c1;
      ctx.fill();
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = stroke;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-14, -8);
      ctx.lineTo(-7, -20);
      ctx.lineTo(7, -20);
      ctx.lineTo(14, -8);
      ctx.closePath();
      ctx.fillStyle = c2;
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = c2;
      roundRect(-10, -2, 20, 18, 4);
      ctx.fill();
      ctx.fillStyle = c3;
      ctx.fillRect(-7, -23, 14, 4);
      break;
    }

    case 'chipTube': {
      roundRect(-12, -20, 24, 42, 4);
      ctx.fillStyle = c1;
      ctx.fill();
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = stroke;
      ctx.stroke();
      roundRect(-13.5, -24, 27, 6, 3);
      ctx.fillStyle = c2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = c2;
      ctx.beginPath();
      ctx.arc(0, 2, 7.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'bag': {
      // 铝箔零食袋
      roundRect(-16, -18, 32, 38, 4);
      ctx.fillStyle = c1;
      ctx.fill();
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = stroke;
      ctx.stroke();
      ctx.fillStyle = c3;
      ctx.fillRect(-17, -21, 34, 5);
      ctx.fillRect(-17, 17, 34, 5);
      roundRect(-11, -10, 22, 20, 5);
      ctx.fillStyle = c2;
      ctx.fill();
      break;
    }

    case 'cookieBox': {
      roundRect(-18, -14, 36, 34, 5);
      ctx.fillStyle = c1;
      ctx.fill();
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = stroke;
      ctx.stroke();
      ctx.fillStyle = c2;
      ctx.beginPath();
      ctx.arc(0, 4, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = c3;
      ctx.fillRect(-18, -15, 36, 6);
      break;
    }

    case 'cupNoodle': {
      ctx.fillStyle = c1;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-17, -14);
      ctx.lineTo(17, -14);
      ctx.lineTo(12, 21);
      ctx.lineTo(-12, 21);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = c2;
      ctx.fillRect(-14.5, -3, 29, 11);
      roundRect(-19, -18, 38, 5, 2.5);
      ctx.fillStyle = c3;
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'bobaCup':
    case 'coffeeCup': {
      // 吸管
      if (item.shape === 'bobaCup') {
        ctx.strokeStyle = c3;
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.moveTo(2, -13);
        ctx.lineTo(6, -26);
        ctx.stroke();
      }
      // 杯身
      ctx.fillStyle = item.shape === 'coffeeCup' ? c2 : c1;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-15, -10);
      ctx.lineTo(15, -10);
      ctx.lineTo(11, 21);
      ctx.lineTo(-11, 21);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // 穹顶盖
      ctx.fillStyle = item.shape === 'coffeeCup' ? c1 : 'rgba(255,255,255,0.8)';
      ctx.beginPath();
      ctx.arc(0, -10, 15, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // 珍珠或杯套
      if (item.shape === 'bobaCup') {
        ctx.fillStyle = locked ? '#8E96A0' : '#3E2723';
        [-6, 0, 6, -3, 3].forEach((px, idx) => {
          ctx.beginPath();
          ctx.arc(px, 16 - (idx >= 3 ? 5 : 0), 2.8, 0, Math.PI * 2);
          ctx.fill();
        });
      } else {
        ctx.fillStyle = c1;
        ctx.fillRect(-13, 0, 26, 11);
      }
      break;
    }

    case 'donut': {
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = stroke;
      ctx.fillStyle = c2;
      ctx.beginPath();
      ctx.arc(0, 2, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = c1;
      ctx.beginPath();
      ctx.arc(0, 0, 17, 0, Math.PI * 2);
      ctx.fill();

      // 中心洞
      ctx.fillStyle = locked ? '#ECEFF3' : '#FFF8EE';
      ctx.beginPath();
      ctx.arc(0, 2, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 糖针
      if (!locked) {
        const sp = ['#FFE066', '#4FC3F7', '#FFFFFF', '#76FF03'];
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          ctx.fillStyle = sp[i % sp.length];
          ctx.fillRect(Math.cos(a) * 11 - 2, Math.sin(a) * 11 - 1, 4.5, 2.2);
        }
      }
      break;
    }

    case 'cupcake': {
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = stroke;
      // 奶油顶
      ctx.fillStyle = c2;
      ctx.beginPath();
      ctx.arc(0, -4, 15, Math.PI, 0);
      ctx.quadraticCurveTo(16, 4, 0, 4);
      ctx.quadraticCurveTo(-16, 4, -15, -4);
      ctx.fill();
      ctx.stroke();
      // 樱桃
      ctx.fillStyle = c3;
      ctx.beginPath();
      ctx.arc(0, -19, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // 纸杯底
      ctx.fillStyle = c1;
      ctx.beginPath();
      ctx.moveTo(-14, 3);
      ctx.lineTo(14, 3);
      ctx.lineTo(10, 21);
      ctx.lineTo(-10, 21);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'croissant': {
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = stroke;
      ctx.fillStyle = c1;
      ctx.beginPath();
      ctx.moveTo(-22, 10);
      ctx.quadraticCurveTo(-16, -14, 0, -14);
      ctx.quadraticCurveTo(16, -14, 22, 10);
      ctx.quadraticCurveTo(12, 14, 8, 6);
      ctx.quadraticCurveTo(0, 12, -8, 6);
      ctx.quadraticCurveTo(-12, 14, -22, 10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'baguette': {
      ctx.save();
      ctx.rotate(-0.48);
      roundRect(-22, -9, 44, 18, 9);
      ctx.fillStyle = c1;
      ctx.fill();
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = stroke;
      ctx.stroke();
      ctx.strokeStyle = c2;
      ctx.lineWidth = 3;
      [-10, 0, 10].forEach((x) => {
        ctx.beginPath();
        ctx.moveTo(x - 3, -5);
        ctx.lineTo(x + 3, 5);
        ctx.stroke();
      });
      ctx.restore();
      break;
    }

    case 'cakeSlice': {
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = stroke;
      ctx.fillStyle = c1;
      ctx.beginPath();
      ctx.moveTo(-18, 16);
      ctx.lineTo(18, 16);
      ctx.lineTo(18, -4);
      ctx.lineTo(-14, -12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = c2;
      ctx.fillRect(-16, 4, 34, 5);
      ctx.beginPath();
      ctx.arc(4, -12, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'watermelon': {
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = stroke;
      ctx.fillStyle = c1;
      ctx.beginPath();
      ctx.moveTo(0, -20);
      ctx.lineTo(20, 14);
      ctx.quadraticCurveTo(0, 22, -20, 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = c2;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-19, 14);
      ctx.quadraticCurveTo(0, 22, 19, 14);
      ctx.stroke();
      ctx.fillStyle = locked ? '#8E96A0' : '#26201E';
      [-6, 0, 6].forEach((x, idx) => {
        ctx.beginPath();
        ctx.arc(x, 4 - (idx === 1 ? 6 : 0), 2.2, 0, Math.PI * 2);
        ctx.fill();
      });
      break;
    }

    case 'apple':
    case 'orange': {
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = stroke;
      ctx.fillStyle = c1;
      ctx.beginPath();
      ctx.arc(0, 4, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // 叶子
      ctx.fillStyle = c2;
      ctx.beginPath();
      ctx.ellipse(8, -14, 7, 4, -0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // 高光
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.beginPath();
      ctx.ellipse(-6, -2, 3.5, 6, -0.35, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'banana': {
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = stroke;
      ctx.fillStyle = c1;
      ctx.beginPath();
      ctx.moveTo(-16, 12);
      ctx.quadraticCurveTo(2, 22, 18, -12);
      ctx.quadraticCurveTo(10, 8, -16, 12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-18, 6);
      ctx.quadraticCurveTo(0, 14, 14, -16);
      ctx.quadraticCurveTo(4, 2, -18, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'pineapple': {
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = stroke;
      ctx.fillStyle = c2;
      [-8, 0, 8].forEach((dx) => {
        ctx.beginPath();
        ctx.moveTo(0, -8);
        ctx.lineTo(dx - 3, -24);
        ctx.lineTo(dx + 4, -12);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });
      ctx.fillStyle = c1;
      ctx.beginPath();
      ctx.ellipse(0, 6, 14, 17, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'grape': {
      ctx.lineWidth = 2;
      ctx.strokeStyle = stroke;
      ctx.fillStyle = c1;
      const pts: Array<[number, number]> = [
        [-9, -8], [0, -8], [9, -8],
        [-5, 1], [5, 1],
        [0, 10],
      ];
      for (const [x, y] of pts) {
        ctx.beginPath();
        ctx.arc(x, y, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillStyle = c2;
      ctx.fillRect(-2, -20, 4, 8);
      break;
    }

    case 'cheese': {
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = stroke;
      ctx.fillStyle = c1;
      ctx.beginPath();
      ctx.moveTo(-18, 16);
      ctx.lineTo(18, 16);
      ctx.lineTo(18, -10);
      ctx.lineTo(-18, 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = c3;
      ctx.beginPath();
      ctx.arc(-4, 9, 3.5, 0, Math.PI * 2);
      ctx.arc(8, 3, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'iceCream': {
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = stroke;
      ctx.fillStyle = c2;
      ctx.beginPath();
      ctx.moveTo(-11, 0);
      ctx.lineTo(11, 0);
      ctx.lineTo(0, 23);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = c1;
      ctx.beginPath();
      ctx.arc(0, -5, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = c3;
      ctx.beginPath();
      ctx.arc(0, -16, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'jamJar': {
      roundRect(-14, -10, 28, 30, 6);
      ctx.fillStyle = c1;
      ctx.fill();
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = stroke;
      ctx.stroke();
      roundRect(-16, -18, 32, 9, 4);
      ctx.fillStyle = c2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = c3;
      ctx.fillRect(-10, 0, 20, 12);
      break;
    }

    case 'shampoo':
    case 'detergent': {
      roundRect(-14, -10, 28, 31, 6);
      ctx.fillStyle = c1;
      ctx.fill();
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = stroke;
      ctx.stroke();
      roundRect(-6, -18, 12, 8, 2);
      ctx.fillStyle = c3;
      ctx.fill();
      ctx.stroke();
      if (item.shape === 'shampoo') {
        ctx.fillStyle = c2;
        ctx.fillRect(-3, -23, 15, 4);
      } else {
        ctx.beginPath();
        ctx.arc(14, 3, 7, -Math.PI / 2, Math.PI / 2);
        ctx.stroke();
      }
      roundRect(-9, -1, 18, 14, 3);
      ctx.fillStyle = c2;
      ctx.fill();
      break;
    }

    case 'tissueBox': {
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = stroke;
      ctx.fillStyle = c2;
      ctx.beginPath();
      ctx.moveTo(-8, -2);
      ctx.quadraticCurveTo(-2, -22, 10, -14);
      ctx.quadraticCurveTo(8, -4, 6, -2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      roundRect(-20, -2, 40, 22, 5);
      ctx.fillStyle = c1;
      ctx.fill();
      ctx.stroke();
      break;
    }

    default: {
      roundRect(-14, -14, 28, 32, 6);
      ctx.fillStyle = c1;
      ctx.fill();
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = stroke;
      ctx.stroke();
      break;
    }
  }

  // 未解锁状态叠加一枚精致半透明小锁徽标
  if (locked) {
    ctx.fillStyle = 'rgba(110, 120, 132, 0.85)';
    ctx.beginPath();
    ctx.arc(16, 15, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 10px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('?', 16, 15.5);
  }

  ctx.restore();
}
