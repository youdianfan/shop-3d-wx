# 爆款理货员：3D超市三消 — Cocos Creator 3.8 标准工程

## 工程结构
- `assets/scenes/Main.scene`：主场景（已配置 3D 主相机、主方向光 PCF 软阴影、冷暖补光、2D UI Canvas 及 `MainGameController` 根组件）
- `assets/resources/models/`：31 个标准 PBR glTF 2.0 (`.glb`) 3D 模型（30 种商品 + `shelf_cabinet.glb` 暖木纹 LED 货柜），可在 Cocos 编辑器中直接预览、微调材质或替换为外部美术模型
- `assets/effects/stylized-pbr.effect`：轻写实卡通 PBR 着色器（暖光边缘轮廓 + 半兰伯特柔光 + 清漆高光）
- `assets/scripts/`：完整 TypeScript 游戏架构（双端微信 `wx.*` 适配、50 关逆向防死局生成、射线拖拽、立体糖果风 UI、ASMR 音效）
- `settings/v2/packages/wechatgame.json`：已预置微信小游戏竖屏打包配置

## 在 Cocos Creator 3.8 中打开与发布微信小游戏
1. 打开 **Cocos Dashboard**，安装/选择 **Cocos Creator 3.8.x**（推荐 3.8.5+）。
2. 点击「打开项目」，选择本目录：`d:\code\shop-3d-wx\cocos-project`。
3. 在编辑器中双击打开 `assets/scenes/Main.scene`，点击顶部 **▶ 运行** 即可预览 3D 货架与糖果风 UI。
4. 发布微信小游戏：顶部菜单 **项目 → 构建发布 → 新建构建任务 → 平台选择「微信小游戏」→ 填写你的 AppID（或测试号 `touristappid`）→ 点击构建**。
5. 构建完成后，在 **微信开发者工具** 中导入生成的 `build/wechatgame` 目录即可真机预览与提审。
