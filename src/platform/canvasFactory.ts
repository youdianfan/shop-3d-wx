/**
 * 跨端 2D Canvas 创建工具：
 * - 微信小游戏环境自动调用 wx.createCanvas()
 * - 浏览器 H5 环境调用 document.createElement('canvas')
 */
export function createOffscreen2DCanvas(width: number, height: number): HTMLCanvasElement {
  const g = globalThis as unknown as {
    wx?: { createCanvas?: () => HTMLCanvasElement };
  };
  let canvas: HTMLCanvasElement;
  if (g.wx && typeof g.wx.createCanvas === 'function') {
    canvas = g.wx.createCanvas();
  } else {
    canvas = document.createElement('canvas');
  }
  canvas.width = width;
  canvas.height = height;
  return canvas;
}
