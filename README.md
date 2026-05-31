# 🎂 生日礼物网页

一个送给朋友的生日礼物网页。日系治愈动画氛围，温柔、明亮、充满惊喜感。

## ✨ 功能

- 🎀 开场欢迎页
- 💌 生日祝福卡片
- 📷 真人照片墙 / 回忆相册
- 🎵 歌曲选择播放
- ⏳ 生日倒计时
- 🎉 点击惊喜动画
- 💬 预设留言弹窗

## 🚀 本地运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

浏览器打开 http://localhost:5173 即可查看。

## 📦 打包检查

```bash
npm run build
```

打包后的文件在 `dist/` 文件夹中。

## 📁 文件放置说明

### 图片

```
public/images/
├── memories/     ← 放真人照片（照片墙用）
├── theme/        ← 放背景图
└── decorations/  ← 放装饰图（樱花、星星、云朵等）
```

### 音乐

```
public/music/     ← 放 MP3 音乐文件
```

### 配置文件

```
src/data/siteConfig.js   ← 所有可修改内容都在这里
```

## 🌐 部署说明

### Vercel 部署

1. 将项目推送到 GitHub
2. 在 Vercel 中导入该仓库
3. Vercel 会自动识别 Vite 项目
4. 部署完成后获得公开链接

### Netlify 部署

1. 将项目推送到 GitHub
2. 在 Netlify 中导入该仓库
3. 设置：
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. 部署完成后获得公开链接

## ❓ 常见问题

### 图片不显示？

确认图片在 `public/images/` 下，路径以 `/images/` 开头，文件名和 `siteConfig.js` 中一致。

### 音乐不能播放？

- 确认 MP3 文件在 `public/music/` 下
- 浏览器要求用户点击才能播放（非 bug）
- 确认文件确实是 MP3 格式

### 页面部署后是空白？

先本地运行 `npm run build` 确认能成功打包，再部署。

### 修改后网页没更新？

- 本地开发：刷新浏览器
- 已部署：重新 `npm run build` 并推送

### 手机端显示不好？

确认 `index.html` 有 `<meta name="viewport">` 标签。用手机浏览器实测。
