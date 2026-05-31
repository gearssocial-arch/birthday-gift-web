# 生日礼物网页 — 需求文档

## 项目目标

这是一个生日礼物静态网页项目，用于送给朋友作为生日惊喜。

朋友打开网页后可以看到：
1. 开场欢迎页
2. 生日祝福文字
3. 真人照片墙
4. 歌曲选择播放器
5. 生日倒计时
6. 点击惊喜动画
7. 预设留言弹窗

## 技术方案

- **Vite** — 构建工具
- **React** — UI 框架
- **JavaScript** — 开发语言
- **CSS** — 样式
- **HTML audio** — 音乐播放

不需要：TypeScript、后端、数据库、登录系统、复杂状态管理库。

## 功能模块

| 模块 | 文件 | 说明 |
|------|------|------|
| 开场欢迎页 | WelcomeScreen.jsx | 欢迎语 + 打开礼物按钮 |
| 生日祝福 | BlessingCard.jsx | 标题 + 多段祝福文字 |
| 照片墙 | PhotoGallery.jsx | 照片展示 + 点击放大 |
| 音乐播放器 | MusicPlayer.jsx | 歌曲列表 + 播放/暂停/切换 |
| 生日倒计时 | CountdownCard.jsx | 距离生日天数提示 |
| 惊喜动画 | SurpriseButton.jsx | 点击触发动画 + 隐藏祝福 |
| 留言弹窗 | MessageModal.jsx | 预设留言展示 |

## 视觉风格

- 日系治愈动画氛围
- 柔和水彩质感
- 温柔、明亮、干净
- 淡粉、奶白、浅蓝、淡紫色调
- 半透明圆角卡片 + 轻微阴影
- 手机端友好布局

## 文件结构

```
birthday-gift-web/
├── public/
│   ├── images/
│   │   ├── memories/    ← 真人照片
│   │   ├── theme/       ← 背景图
│   │   └── decorations/ ← 装饰图
│   └── music/           ← MP3 音乐
├── src/
│   ├── components/      ← React 组件
│   ├── data/            ← 配置文件
│   ├── utils/           ← 工具函数
│   └── styles/          ← CSS 样式
└── docs/                ← 项目文档
```

## 部署要求

部署到 Vercel 或 Netlify：
- Build Command: `npm run build`
- Output Directory: `dist`

## 后续维护

通过修改 `src/data/siteConfig.js` 和替换 `public/` 下的图片/音乐文件来更新内容。
