import { initWeChatShim } from './weapp-shim';

// 必须在 Three.js / GSAP 模块初始化之前执行，建立微信小游戏全局适配层
export const wxEnv = initWeChatShim();
