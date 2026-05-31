# music 文件夹说明

这里放 MP3 音乐文件，用于网页内播放。

## 音乐路径

```
/music/song1.mp3
```

## 配置方式

在 `src/data/siteConfig.js` 中：

```js
songs: [
  {
    title: "歌曲名称",
    artist: "歌手名",
    src: "/music/song1.mp3"
  }
]
```

## 注意事项

- 只支持 MP3 格式（最通用）
- 用户必须点击才能播放（浏览器安全策略）
- 不会自动播放
- 不支持网易云/QQ音乐/B站/YouTube 页面链接
- 建议单个文件不超过 10MB
