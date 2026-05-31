import { useState, useRef } from 'react'
import siteConfig from '../data/siteConfig.js'

function WelcomeScreen({ onOpen }) {
  const { surprise } = siteConfig
  const videoRef = useRef(null)
  const audioRef = useRef(null)
  const [videoPlaying, setVideoPlaying] = useState(false)

  const videoUrl = surprise.video || null

  // 第一首歌的路径（URL编码处理空格和特殊字符）
  const firstSongRaw = siteConfig.songs?.[0]?.src || null
  const firstSong = firstSongRaw
    ? firstSongRaw.split('/').map((part, i) =>
        i === 0 ? part : encodeURIComponent(part)
      ).join('/').replace(/%2F/g, '/')
    : null

  // 点击播放按钮 → 播放视频 + 背景音乐
  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play().then(() => {
        setVideoPlaying(true)
      }).catch(() => {})
    }
    // 同时播放背景音乐
    if (audioRef.current && firstSong) {
      audioRef.current.play().catch(() => {})
    }
  }

  // 点击"打开礼物" → 停止欢迎页音视频，进入主页面
  const handleOpen = () => {
    if (videoRef.current) {
      videoRef.current.pause()
    }
    if (audioRef.current) {
      audioRef.current.pause()
    }
    onOpen()
  }

  return (
    <div style={styles.overlay}>
      {/* ===== 视频 — 占据上方大部分区域 ===== */}
      {videoUrl && (
        <div style={styles.videoSection}>
          <div style={styles.videoContainer}>
            <video
              ref={videoRef}
              src={videoUrl}
              style={styles.video}
              loop
              playsInline
              onPlay={() => setVideoPlaying(true)}
              onPause={() => setVideoPlaying(false)}
            />

            {/* 未播放时显示大播放按钮 */}
            {!videoPlaying && (
              <button style={styles.playOverlay} onClick={handlePlay}>
                <span style={styles.playIcon}>▶</span>
                <span style={styles.playText}>点击播放</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* 隐藏的音频 — 视频播放时同时播放背景音乐 */}
      {firstSong && (
        <audio ref={audioRef} src={firstSong} loop preload="auto" />
      )}

      {/* ===== 文字 + 按钮区域 ===== */}
      <div style={styles.bottomSection}>
        <h1 style={styles.title}>
          {siteConfig.page.title}
        </h1>

        <p style={styles.openingText}>
          {siteConfig.page.openingText}
        </p>

        <button
          style={styles.openButton}
          onClick={handleOpen}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-3px) scale(1.03)'
            e.target.style.boxShadow = '0 10px 28px rgba(247, 183, 201, 0.45)'
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0) scale(1)'
            e.target.style.boxShadow = '0 6px 18px rgba(247, 183, 201, 0.30)'
          }}
        >
          🎁 {siteConfig.page.openButtonText}
        </button>

        <p style={styles.hint}>
          送给 {siteConfig.friend.name} 的小小惊喜
        </p>
      </div>
    </div>
  )
}

const styles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    display: 'flex',
    flexDirection: 'column',
    background: 'linear-gradient(160deg, #fff7fb 0%, #fde8f0 25%, #e8f0fe 55%, #f0e6ff 80%, #fff7fb 100%)',
    zIndex: 100,
    overflow: 'hidden',
  },
  // 视频区域 — 占据上方 55% 高度
  videoSection: {
    flex: '1 1 55%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '16px',
    minHeight: 0,
  },
  videoContainer: {
    position: 'relative',
    width: '100%',
    maxWidth: '600px',
    height: '100%',
    maxHeight: '50vh',
  },
  video: {
    width: '100%',
    height: '100%',
    objectFit: 'contain',
    borderRadius: '16px',
    boxShadow: '0 16px 48px rgba(0,0,0,0.12)',
    backgroundColor: '#000',
    display: 'block',
  },
  // 播放按钮覆盖层 — 盖在视频上方
  playOverlay: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    background: 'rgba(0,0,0,0.45)',
    border: 'none',
    borderRadius: '16px',
    cursor: 'pointer',
    color: '#fff',
    transition: 'background 0.2s',
  },
  playIcon: {
    fontSize: '3rem',
  },
  playText: {
    fontSize: '0.95rem',
    letterSpacing: '1px',
  },
  // 底部文字 + 按钮区域
  bottomSection: {
    flex: '0 0 auto',
    textAlign: 'center',
    padding: '10px 20px 28px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px',
    animation: 'fadeInUp 0.8s ease forwards',
  },
  title: {
    fontSize: 'clamp(1.5rem, 4vw, 2rem)',
    color: '#e8789a',
    fontWeight: 700,
    letterSpacing: '2px',
    margin: 0,
  },
  openingText: {
    fontSize: 'clamp(0.9rem, 2.8vw, 1.1rem)',
    color: '#7a6f76',
    lineHeight: 1.7,
    margin: 0,
  },
  openButton: {
    padding: '14px 38px',
    fontSize: '1.1rem',
    fontWeight: 600,
    color: '#fff',
    background: 'linear-gradient(135deg, #f7b7c9, #e8b4d8)',
    border: 'none',
    borderRadius: '40px',
    cursor: 'pointer',
    boxShadow: '0 6px 18px rgba(247, 183, 201, 0.30)',
    transition: 'transform 0.25s ease, box-shadow 0.25s ease',
    letterSpacing: '1px',
  },
  hint: {
    fontSize: '0.78rem',
    color: '#c8b8c0',
    margin: 0,
  },
}

export default WelcomeScreen
