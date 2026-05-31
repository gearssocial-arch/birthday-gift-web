# 开发步骤记录

## 第一阶段：基础项目搭建

完成时间：2026-05-31

完成内容：
- 创建 Vite + React + JavaScript 项目
- 清理 Vite 默认模板代码
- 创建完整目录结构
- 创建 `src/data/siteConfig.js` 配置文件
- 创建全局样式 `global.css` 和动画样式 `animations.css`
- 创建 `App.jsx` 显示基础生日页面（标题 + 祝福 + 页脚）
- 创建 `docs/requirements.md` — 需求文档
- 创建 `docs/development-steps.md` — 本文件
- 创建 `docs/change-log.md` — 变更日志
- 创建 `docs/update-guide.md` — 更新指南
- 创建 `CLAUDE.md` — AI 开发助手配置
- 创建 `README.md` — 项目说明
- 创建 `public/` 各子文件夹 README

修改文件：
- `index.html` — 改为中文，更新标题
- `src/main.jsx` — 移除默认 CSS 引入，引入全局样式
- `src/App.jsx` — 完全重写为生日页面

测试结果：
- `npm install` ✅
- `npm run dev` ✅
- `npm run build` ✅

下一步：第二阶段 — 开发开场欢迎页 WelcomeScreen

---

## 第二阶段：开场欢迎页 WelcomeScreen

完成时间：2026-05-31

完成内容：
- 创建 `src/components/WelcomeScreen.jsx` — 开场欢迎页组件
- 欢迎页显示：装饰星星 + 标题 + 欢迎文字 + 副标题 + "打开礼物"按钮 + 底部提示
- 所有文案从 `siteConfig.js` 读取
- 按钮 hover 动效（轻微上浮 + 阴影增强）
- 全屏柔和渐变背景
- 移动端适配（clamp 字体大小）
- 更新 `App.jsx` — 加入 `showMain` 状态，欢迎页 → 主页面切换

修改文件：
- `src/components/WelcomeScreen.jsx` — 新建
- `src/App.jsx` — 加入欢迎页/主页面切换逻辑

测试结果：
- `npm run build` ✅

下一步：第四阶段 — 开发照片墙模块 PhotoGallery

---

## 第三阶段：主页面布局 + 祝福模块 + 标题组件

完成时间：2026-05-31

完成内容：
- 创建 `src/components/SectionTitle.jsx` — 通用标题组件（标题 + 副标题 + 装饰分隔线）
- 创建 `src/components/BlessingCard.jsx` — 祝福卡片独立组件
- 更新 `App.jsx` — 使用新组件重组主页面
- 顶部标题区：浮动蛋糕 emoji + 标题 + 副标题 + 朋友名字
- 装饰元素：樱花和星星点缀
- 移动端字体适配（clamp）

修改文件：
- `src/components/SectionTitle.jsx` — 新建
- `src/components/BlessingCard.jsx` — 新建
- `src/App.jsx` — 重构，使用组件化布局

测试结果：
- `npm run build` ✅

下一步：第六阶段 — 开发生日倒计时 CountdownCard

---

## 第四阶段：照片墙 PhotoGallery

完成时间：2026-05-31

完成内容：
- 创建 `src/components/PhotoGallery.jsx` — 照片墙组件
- 自适应网格布局（`auto-fill, minmax(180px, 1fr)`）
- 拍立得风格卡片：白色底 + 圆角 + 阴影 + 说明文字
- 点击照片放大：全屏灯箱遮罩
- 关闭灯箱：点击遮罩 / 点 ✕ 按钮 / 按 Esc 键
- 图片加载失败时显示占位提示（不崩溃）
- 无照片时显示空状态引导
- 图片懒加载（loading="lazy"）
- 所有内容从 `siteConfig.photos` 读取

修改文件：
- `src/components/PhotoGallery.jsx` — 新建
- `src/App.jsx` — 移除照片墙占位，集成 PhotoGallery

测试结果：
- `npm run build` ✅

下一步：第六阶段 — 开发生日倒计时 CountdownCard

---

## 第五阶段：音乐播放器 MusicPlayer

完成时间：2026-05-31

完成内容：
- 创建 `src/components/MusicPlayer.jsx` — 音乐播放器组件
- 歌曲列表展示：序号 + 歌曲名 + 歌手
- 点击歌曲播放，再次点击暂停（toggle）
- 当前播放歌曲高亮显示 + "正在播放"标签
- 底部控制条：上一首 / 播放暂停 / 下一首
- 歌曲播完自动切换到下一首
- 音频加载失败时显示错误提示（不崩溃）
- 无歌曲时显示空状态引导
- 使用 HTML5 `<audio>` 元素，无外部依赖
- 不自动播放（用户必须点击）
- 所有内容从 `siteConfig.songs` 读取

修改文件：
- `src/components/MusicPlayer.jsx` — 新建
- `src/App.jsx` — 移除音乐占位，集成 MusicPlayer

测试结果：
- `npm run build` ✅

下一步：第六阶段 — 开发生日倒计时 CountdownCard
