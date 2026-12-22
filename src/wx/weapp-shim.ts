/**
 * 微信小游戏最小化运行时适配层（必须在 import Three.js 之前加载）
 * 为 Three.js 与 GSAP 提供微信环境所需的最小 DOM/Window 兼容接口，并计算右上角系统胶囊安全区
 */
interface WxGlobal {
  createCanvas: () => HTMLCanvasElement;
  createImage: () => HTMLImageElement;
  getSystemInfoSync: () => {
    windowWidth: number;
    windowHeight: number;
    pixelRatio: number;
    safeArea?: { top: number; bottom: number };
  };
  getMenuButtonBoundingClientRect?: () => {
    top: number;
    bottom: number;
    left: number;
    right: number;
    width: number;
    height: number;
  };
  onTouchStart: (cb: (res: { touches: Array<{ clientX: number; clientY: number }> }) => void) => void;
  onTouchMove: (cb: (res: { touches: Array<{ clientX: number; clientY: number }> }) => void) => void;
  onTouchEnd: (cb: () => void) => void;
  onTouchCancel: (cb: () => void) => void;
  onHide?: (cb: () => void) => void;
  onShow?: (cb: () => void) => void;
  onAudioInterruptionBegin?: (cb: () => void) => void;
  onAudioInterruptionEnd?: (cb: () => void) => void;
}

export interface WxEnvInfo {
  mainCanvas: HTMLCanvasElement;
  width: number;
  height: number;
  dpr: number;
  safeTop: number;
  safeBottom: number;
  /** 右上角系统胶囊底边 Y（用于顶部 HUD 精准避让，绝不被微信胶囊遮挡） */
  menuBottom: number;
  menuLeft: number;
  wx: WxGlobal;
}

export function initWeChatShim(): WxEnvInfo {
  const g = globalThis as unknown as Record<string, unknown>;
  const wxApi = g.wx as WxGlobal;
  const sys = wxApi.getSystemInfoSync();
  const width = sys.windowWidth;
  const height = sys.windowHeight;
  const dpr = Math.min(sys.pixelRatio || 2, 2);
  const safeTop = sys.safeArea ? Math.max(0, sys.safeArea.top) : 24;
  const safeBottom = sys.safeArea ? Math.max(0, height - sys.safeArea.bottom) : 16;

  let menuBottom = safeTop + 40;
  let menuLeft = width - 96;
  try {
    const rect = wxApi.getMenuButtonBoundingClientRect?.();
    if (rect && rect.bottom > 0) {
      menuBottom = rect.bottom;
      menuLeft = rect.left;
    }
  } catch {
    // Fallback to safeTop + 40
  }

  // 第一次调用 wx.createCanvas() 即为小游戏主屏 Canvas
  const mainCanvas = wxApi.createCanvas();
  patchCanvasForThree(mainCanvas, width, height);

  if (!g.window) g.window = g;
  if (!g.self) g.self = g;

  const win = g.window as Record<string, unknown>;
  win.innerWidth = width;
  win.innerHeight = height;
  win.devicePixelRatio = dpr;
  if (!win.addEventListener) win.addEventListener = () => {};
  if (!win.removeEventListener) win.removeEventListener = () => {};
  if (!win.performance) {
    win.performance = { now: () => Date.now() };
  }
  if (!g.performance) {
    g.performance = win.performance;
  }
  if (!g.HTMLCanvasElement) {
    g.HTMLCanvasElement = mainCanvas.constructor;
  }
  if (!g.Image) {
    g.Image = function WxImage() {
      return wxApi.createImage();
    };
  }
  if (!g.document) {
    g.document = {
      createElement: (tag: string) => {
        if (tag === 'canvas') {
          const c = wxApi.createCanvas();
          patchCanvasForThree(c, 256, 256);
          return c;
        }
        if (tag === 'img' || tag === 'image') {
          return wxApi.createImage();
        }
        return { style: {}, addEventListener: () => {}, removeEventListener: () => {} };
      },
      createElementNS: (_ns: string, tag: string) => {
        if (tag === 'canvas') {
          const c = wxApi.createCanvas();
          patchCanvasForThree(c, 256, 256);
          return c;
        }
        return { style: {} };
      },
      documentElement: { style: {} },
      body: { appendChild: () => {}, removeChild: () => {} },
      addEventListener: () => {},
      removeEventListener: () => {},
      getElementById: () => null,
    };
  }

  return { mainCanvas, width, height, dpr, safeTop, safeBottom, menuBottom, menuLeft, wx: wxApi };
}

function patchCanvasForThree(canvas: HTMLCanvasElement, w: number, h: number): void {
  const c = canvas as unknown as Record<string, unknown>;
  if (!c.style) c.style = {};
  if (!c.addEventListener) c.addEventListener = () => {};
  if (!c.removeEventListener) c.removeEventListener = () => {};
  if (!c.getBoundingClientRect) {
    c.getBoundingClientRect = () => ({ left: 0, top: 0, width: w, height: h });
  }
}
