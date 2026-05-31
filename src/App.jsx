import { useState } from 'react'
import WelcomeScreen from './components/WelcomeScreen.jsx'
import BlessingCard from './components/BlessingCard.jsx'
import PhotoGallery from './components/PhotoGallery.jsx'
import MusicPlayer from './components/MusicPlayer.jsx'
import CountdownCard from './components/CountdownCard.jsx'
import BackgroundSlideshow from './components/BackgroundSlideshow.jsx'
import siteConfig from './data/siteConfig.js'

function App() {
  const [showMain, setShowMain] = useState(false)

  if (!showMain) {
    return <WelcomeScreen onOpen={() => setShowMain(true)} />
  }

  return (
    <div className="main-page">
      {/* ===== 顶部标题区 ===== */}
      <header className="fade-in-up" style={styles.header}>
        <div style={styles.headerDecor}>
          <span style={styles.floatingEmoji}>🎂</span>
        </div>
        <h1 style={styles.headerTitle}>{siteConfig.page.title}</h1>
        <p style={styles.headerSub}>{siteConfig.page.subtitle}</p>
        <p style={styles.headerFriend}>
          送给 <strong>{siteConfig.friend.name}</strong> 的生日礼物
        </p>
      </header>

      {/* ===== 祝福模块 ===== */}
      <BlessingCard />

      {/* ===== 照片墙 ===== */}
      <PhotoGallery />

      {/* ===== 音乐播放器 ===== */}
      <MusicPlayer autoPlay />

      {/* ===== 生日倒计时 ===== */}
      <CountdownCard />

      {/* ===== 背景幻灯片 ===== */}
      <BackgroundSlideshow />

      {/* ===== 页脚 ===== */}
      <footer className="fade-in-up" style={styles.footer}>
        <p>🎀 生日：{siteConfig.friend.birthday}</p>
      </footer>
    </div>
  )
}

const styles = {
  header: {
    textAlign: 'center',
    padding: '20px 10px 8px',
  },
  headerDecor: {
    marginBottom: '8px',
  },
  floatingEmoji: {
    fontSize: '2.8rem',
    display: 'inline-block',
    animation: 'gentleBounce 2.5s ease-in-out infinite',
  },
  headerTitle: {
    fontSize: 'clamp(1.6rem, 4.5vw, 2.2rem)',
    color: '#d4839f',
    fontWeight: 700,
    letterSpacing: '2px',
    margin: '0 0 6px 0',
  },
  headerSub: {
    fontSize: 'clamp(0.9rem, 2.5vw, 1.05rem)',
    color: '#b0a0a8',
    margin: '0 0 4px 0',
  },
  headerFriend: {
    fontSize: '0.85rem',
    color: '#c8b8c0',
    margin: 0,
  },
  footer: {
    textAlign: 'center',
    padding: '12px 0 20px',
    color: '#c8b8c0',
    fontSize: '0.82rem',
  },
}

export default App
