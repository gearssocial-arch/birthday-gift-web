# 更新指南

写给新手看的更新指南。所有操作不需要编程知识。

---

## 如何修改朋友的名字

打开 `src/data/siteConfig.js`，找到：

```js
friend: {
  name: "小星",
  nickname: "星星",
  birthday: "2026-08-20"
}
```

把 `name`、`nickname`、`birthday` 改成你想要的内容即可。

---

## 如何修改祝福语

打开 `src/data/siteConfig.js`，找到 `blessing` 部分：

```js
blessing: {
  title: "生日快乐",
  subtitle: "这是为你准备的一份小小惊喜",
  paragraphs: [
    "亲爱的朋友，生日快乐。",
    ...
  ]
}
```

修改 `paragraphs` 数组里的文字即可。可以增减段落。

---

## 如何修改生日日期

打开 `src/data/siteConfig.js`，找到 `friend.birthday`，改成实际生日日期（格式：`YYYY-MM-DD`）。

---

## 如何修改留言

打开 `src/data/siteConfig.js`，找到 `message` 部分，修改 `content` 内容即可。

---

## 如何替换照片

1. 准备你的照片（JPG 或 PNG 格式）。
2. 将照片放入 `public/images/memories/` 文件夹。
3. 打开 `src/data/siteConfig.js`，找到 `photos` 部分。
4. 修改或增加照片记录：

```js
photos: [
  {
    src: "/images/memories/你的文件名.jpg",
    caption: "照片说明文字"
  },
  // 可以继续添加更多照片
]
```

---

## 如何替换音乐

1. 准备 MP3 文件。
2. 放入 `public/music/` 文件夹。
3. 打开 `src/data/siteConfig.js`，找到 `songs` 部分。
4. 修改或增加歌曲：

```js
songs: [
  {
    title: "歌曲名称",
    artist: "歌手名",
    src: "/music/你的文件名.mp3"
  }
]
```

---

## 如何重新部署

### 如果用 Vercel：

1. 将项目文件夹推送到 GitHub。
2. 在 Vercel 中导入该 GitHub 仓库。
3. Vercel 会自动检测 Vite 项目并配置构建命令。
4. 每次 `git push` 后自动重新部署。

### 如果用 Netlify：

1. 将项目文件夹推送到 GitHub。
2. 在 Netlify 中导入该 GitHub 仓库。
3. 设置 Build Command: `npm run build`，Output Directory: `dist`。
4. 每次 `git push` 后自动重新部署。

---

## 常见问题

### 页面打不开怎么办？

1. 先确认 `npm run dev` 在本地能否运行。
2. 检查终端有没有报错。
3. 检查 `npm run build` 能否成功打包。

### 音乐不能播放怎么办？

1. 确认 MP3 文件确实放在了 `public/music/` 文件夹。
2. 确认文件名（含扩展名）和 `siteConfig.js` 里写的完全一致。
3. 确认文件是 MP3 格式，不是其他格式改了扩展名。
4. 浏览器需要用户点击才能播放（这是浏览器安全策略，不是 bug）。

### 图片不显示怎么办？

1. 确认图片放在了正确的文件夹（`public/images/memories/` 等）。
2. 确认路径以 `/images/` 开头。
3. 确认文件名和 `siteConfig.js` 里写的完全一致（区分大小写）。
4. 检查图片格式（JPG、PNG 最通用）。

### 修改内容后为什么网页没更新？

1. 如果在 `npm run dev` 模式下，保存文件后应该自动刷新。
2. 如果没刷新，手动刷新浏览器。
3. 如果是部署后的网站，需要重新 `npm run build` 并推送部署。

### 手机端显示不好怎么办？

1. 确认 `<meta name="viewport">` 标签在 `index.html` 中存在。
2. 检查 CSS 中是否有 `@media (max-width: 600px)` 适配代码。
3. 在手机浏览器中打开测试（不要只在电脑上缩放测试）。
