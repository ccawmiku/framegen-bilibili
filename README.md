# Framegen B站专属版

为 Bilibili 视频提供实时插帧和画面处理的浏览器扩展。扩展通过 WebGPU 在本地生成中间帧，在播放器控制栏提供「插帧」面板，适用于 `bilibili.com` 和 `bilibili.tv` 的 Web 播放器。

## 安装与使用

1. 克隆或解压本仓库。在 Chrome 或 Edge 中打开 `chrome://extensions/` 或 `edge://extensions/`，启用开发者模式。
2. 选择「加载已解压的扩展程序」，指向仓库中的 `extension/`。该目录已包含运行所需的 JavaScript、WASM 与模型文件。
3. 在 Bilibili 播放视频，打开播放器底栏的「插帧」面板，在固定 2×、3× 或按屏幕刷新率输出之间选择，并调整推理分辨率。面板还提供帧率显示、连播自动开、分屏对比、动漫模式、字幕保护和超分设置。扩展弹窗也可切换插帧，设置页提供输出帧率和推理选项。

需要可用的 WebGPU 设备，建议在浏览器中开启硬件加速。扩展读取标准 `<video>` 的视频帧，遇到 B 站 WASM 软解播放器时可切回标准播放器后刷新。受浏览器保护的 DRM 视频无法读取帧。实际输出受设备、刷新率和推理设置影响。

## 结构与存储

- [extension/src](./extension/src) 负责播放器集成、视频采集、设置和画布合成。FlyHigh 推理引擎与配套文件位于 [extension/engine](./extension/engine)，超分运行时和模型位于 [extension/rt](./extension/rt) 与 [extension/assets](./extension/assets)。
- [web](./web) 保留浏览器推理和评测工具使用的运行时。[crates](./crates) 下的 Rust 原生推理组件与 [tools](./tools) 下的研究、训练及打包工具可独立使用。扩展安装无需构建原生组件。
- 扩展设置和调优结果保存在扩展的 `storage.local` 中。B 站专属设置包含续播开关及上次是否开启插帧。首次载入 B 站专属默认值时，旧的目标帧率若超出面板提供的三档，会切换为按屏幕刷新率输出。着色器、WASM 与权重随扩展打包，视频帧在浏览器内处理。

## 开发、测试与打包

自动检查使用 Node.js 22、Python 3、PowerShell 7 和稳定版 Rust。扩展测试覆盖设置迁移、资源布局、播放器约定和推理组件的接口。

```bash
node --test tools/*.test.mjs
python3 -m py_compile tools/*.py
pwsh -NoProfile -File tools/build_extension.ps1
cargo check -p rife-wgpu
```

打包脚本校验扩展内的模型与运行时，并在仓库根目录生成 `framegen-chrome.zip` 与 `framegen-firefox.zip`。Firefox 包采用独立的扩展清单，最低版本为 142。TensorRT 原生组件另需 CUDA 和 TensorRT。独立的 [framegen npm 包源码](./packages/rt) 还依赖当前扩展目录未包含的旧版 `rt_v7s.bin` 和 `rt_v7s.json`，直接从本仓库打包该 npm 包会缺少这两个文件。架构见 [docs/architecture.md](./docs/architecture.md)，补充技术资料见 [docs/TECHNICAL.md](./docs/TECHNICAL.md)。

## 上游与许可证

项目源自 [MONZikWasTaken/Framegen](https://github.com/MONZikWasTaken/Framegen)，浏览器引擎由 [FlyHigh](https://github.com/getflyhigh/flyhigh-engine) 提供。代码采用 [MIT 许可证](./LICENSE)，嵌入的 FlyHighFG 权重采用 [CC BY-NC 4.0](./extension/engine/WEIGHTS_LICENSE.md)。仓库内的其他权重许可见 [WEIGHTS_LICENSE.md](./WEIGHTS_LICENSE.md)。
