# memories 文件夹说明

这里放真人照片，用于照片墙 / 回忆相册。

## 图片路径

```
/images/memories/photo1.jpg
```

## 配置方式

在 `src/data/siteConfig.js` 中：

```js
photos: [
  {
    src: "/images/memories/photo1.jpg",
    caption: "照片说明"
  }
]
```

## 注意事项

- 支持 JPG、PNG 格式
- 建议照片宽度不超过 1200px（加载更快）
- 照片会以拍立得风格展示
- 真人照片不会被自动动漫化
