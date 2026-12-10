# 爆款理货员：3D超市三消（Supermarket Sort 3D）

3D 竖屏单机休闲益智 / 货架理货三消小游戏，同时提供 **浏览器 H5 实时开发版**、**微信小游戏直出包（`wx-minigame/`）** 以及 **Cocos Creator 3.8 标准工程（`cocos-project/`）**。

## 核心特性
- **30 种高辨识度 PBR 3D 商品**（饮料、零食、烘焙、水果、日用）与 31 个 `.glb` 模型资产
- **竖屏 9:16 高挑 4~5 层暖枫木 LED 超市货柜** + 柔和晨光奶油背景 + 立体糖果风 UI
- **逆向防死局 50 关关卡引擎**，支持多层补位、Combo 连击、冰冻商品（L5）、锁链货架（L12）、传送带（L20）、盲盒（L30）
- **新手友好交互**：支持按住拖拽与点选移位、绿色 `+` 空位立牌、动态手指引导、不可拖原因提示与 `💡 / ?` 快捷指引
- **双端平台适配（`PlatformAdapter`）**：本地浏览器自动启用 3 秒模拟激励视频与 `localStorage`；微信小游戏端自动切换 `wx.*` 流量主广告、震动与存储

## 快速运行
```bash
npm install
npm run dev       # 启动本地 H5 开发预览（加 ?debug=1 开启调试面板）
npm run build     # 构建 H5 生产包
npm run build:wx  # 构建微信小游戏包至 wx-minigame/
```

## 微信小游戏与 Cocos Creator 3.8
- **微信开发者工具直跑**：导入 `wx-minigame/` 目录即可预览与真机调试。
- **Cocos Creator 3.8 编辑**：使用 Cocos Creator 3.8.x 打开 `cocos-project/`，详见 [cocos-project/README.md](./cocos-project/README.md)。
