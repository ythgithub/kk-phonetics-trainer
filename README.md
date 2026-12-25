# 美式 KK 音标 + 自然拼读学习（PWA 离线版）

面向成人零基础 / 重打基础的美式发音与自然拼读交互式学习工具。**零外部 CDN 依赖**，已内嵌全部 41 个美式真人纯音标 MP3，支持 Mac 本地运行及 iPhone 地铁无网离线使用。

## 目录结构

- `index.html`：主页面
- `css/styles.css`：自适应浅色/深色主题样式（桌面 + iPhone）
- `js/audio-data.js`：41 个美式真人纯音标独立发音 MP3（Base64 离线内嵌）
- `js/phonemes-data.js`：41 个 KK 音标口型精讲 + 10 组高频易混音对比
- `js/phonics-data.js`：5 阶段自然拼读路线 + 26 组逐音素拼读与听音拼词词库
- `js/app.js`：核心交互、拼读器动画、综合自测与麦克风录音对比
- `manifest.json` / `sw.js` / `icons/icon.svg`：PWA 离线缓存配置
- `启动学习.command`：Mac 一键启动脚本

## 1. 在 Mac 上使用

直接双击 **`启动学习.command`**，会自动启动本地服务 `http://localhost:8765` 并用 Google Chrome 打开（支持麦克风跟读录音）。

> 首次双击若提示权限，可在终端执行一次：`chmod +x 启动学习.command`

## 2. 在 iPhone 上离线使用（地铁无信号也能用）

将本目录部署到任意免费 HTTPS 静态托管平台（推荐 **GitHub Pages** 或 **Cloudflare Pages**）：

1. **Cloudflare Pages（最省事，拖拽即上线）**：
   - 登录 Cloudflare Dashboard → Workers & Pages → Create → Pages → **Direct Upload**，直接把整个 `kk-phonetics-trainer` 文件夹拖进去，几秒即可获得永久免费的 `https://xxx.pages.dev` 网址。
2. **GitHub Pages**：
   - 新建仓库并推送本目录文件 → Settings → Pages → Source 选择 `Deploy from a branch` (`main` / `root`)，保存后即获得 `https://<你的用户名>.github.io/<仓库名>/`。
3. **在 iPhone 上添加到主屏幕**：
   - 有信号时用 **iPhone Safari** 打开上面的 HTTPS 网址（看到顶部出现 `✓ 离线就绪` 标签即已完成整站音频离线缓存）。
   - 点击底部分享按钮 → **「添加到主屏幕」**。
   - 以后在地铁里没信号时，直接点桌面图标即可离线秒开、点读全部 41 个纯音标并使用麦克风跟读录音。
