# Framegen B站专属版

基于 [MONZikWasTaken/Framegen](https://github.com/MONZikWasTaken/Framegen) 与 [FlyHigh WebGPU 引擎](https://github.com/getflyhigh/flyhigh-engine) 深度定制的 **Bilibili 专属实时 AI 插帧浏览器扩展**。

## 针对 B 站的专属优化

- **仅作用于 B 站**：限定注入 `*://*.bilibili.com/*` 与 `*://*.bilibili.tv/*`，不干扰其他网站。
- **原生底栏融合**：在 B 站播放器右下角原生控制栏嵌入「插帧」按钮，窗口与全屏模式下自动对齐同级按钮高度与位置；鼠标悬停弹出毛玻璃设置卡片，**弹幕、CC 字幕与控制条始终在插帧画布上方保持原生锐利**。
- **跨视频自动保持开启**：开启插帧后，切换分 P、连播下一集、跳转推荐视频或新开视频页签时自动续开插帧（可通过「连播自动开」控制）。
- **精简可控的帧率策略**：
  - 目标帧率聚焦 **`2×`、`3×`、`按屏幕帧率`**；
  - 支持 **「超 3× 自动降回 3×」**（如 `30fps` 视频在 `180Hz` 屏幕需 `6×` 时自动回退为 `3× = 90fps`，抑制高倍插帧鬼影；`30fps × 2×` 倍速时不误触发）；
  - 保留原版 `288p / 360p / 480p / 720p / 1080p` 五档推理画质与 `TinySR` 神经超分（支持 `1.00× ~ 1.50×` 超采样后降采样回显示窗口）。
- **直观「帧率显示」HUD**：可选开启左上角磨砂小胶囊，直接显示当前输出 `fps` 与 **帧预算负载百分比**（颜色区分轻松/中高/高负载），默认关闭水印与冗余调试信息。
- **轻量设置页与中文弹窗**：移除配置文件与色彩/锐化/HDR 等冗余项，扩展弹窗可直接一键开关插帧并查看实时帧率与负载。

## 安装方法（Chrome / Edge）

1. 克隆或下载本仓库代码到本地。
2. 打开 `chrome://extensions`（或 `edge://extensions`），开启右上角 **「开发者模式」**。
3. 点击 **「加载已解压的扩展程序」**，选择仓库内的 `extension` 目录即可使用。

## 注意事项

- 需支持 WebGPU 的 Chrome / Edge 121+ 并开启硬件加速。
- 仅支持标准 `<video>` 硬解流；如视频走 B 站 WASM 软解（`<bwp-video>`），请在播放器设置中关闭软解后刷新。
- 受 DRM 加密保护的版权视频受浏览器安全限制无法读取画面。

## 开源协议与致谢

- 上游项目：[MONZikWasTaken/Framegen](https://github.com/MONZikWasTaken/Framegen)（代码采用 [MIT License](./LICENSE)）
- 神经网络权重：`FlyHighFG` 权重遵循 [CC BY-NC 4.0](./extension/engine/WEIGHTS_LICENSE.md)
