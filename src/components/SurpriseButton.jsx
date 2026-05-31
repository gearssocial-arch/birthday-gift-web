import { useState } from 'react'
import siteConfig from '../data/siteConfig.js'
import SectionTitle from './SectionTitle.jsx'

function SurpriseButton() {
  const [showMessage, setShowMessage] = useState(false)

  const { surprise } = siteConfig

  const handleClick = () => {
    setShowMessage(true)
    // 5秒后自动隐藏
    setTimeout(() => setShowMessage(false), 5000)
  }

  return (
    <div className="card fade-in-up">
      <SectionTitle subtitle="点击下面的按钮看看">🎀 生日惊喜</SectionTitle>

      <div style={styles.inner}>
        {/* 惊喜按钮 */}
        {!showMessage && (
          <button
            style={styles.openBtn}
            onClick={handleClick}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-3px) scale(1.03)'
              e.target.style.boxShadow = '0 10px 28px rgba(247, 183, 201, 0.4)'
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0) scale(1)'
              e.target.style.boxShadow = '0 6px 18px rgba(247, 183, 201, 0.25)'
            }}
          >
            {surprise.buttonText}
          </button>
        )}

        {/* 隐藏祝福消息 — 点击后显示 + 爱心飘浮动效 */}
        {showMessage && (
          <div style={styles.messageBox}>
            <div style={styles.heartsRow}>
              {['💕', '✨', '💖', '🌟', '💗'].map((e, i) => (
                <span key={i} style={{
                  ...styles.floatHeart,
                  animationDelay: `${i * 0.15}s`,
                }}>{e}</span>
              ))}
            </div>
            <p style={styles.messageText}>{surprise.hiddenMessage}</p>
          </div>
        )}
      </div>
    </div>
  )
}

// ===== 样式 =====
const styles = {
  inner: {
    textAlign: 'center',
  },
  openBtn: {
    padding: '14px 36px',
    fontSize: '1.05rem',
    fontWeight: 600,
    color: '#fff',
    background: 'linear-gradient(135deg, #f7b7c9, #e8b4d8)',
    border: 'none',
    borderRadius: '36px',
    cursor: 'pointer',
    boxShadow: '0 6px 18px rgba(247, 183, 201, 0.25)',
    transition: 'transform 0.25s ease, box-shadow 0.25s ease',
    letterSpacing: '1px',
  },
  messageBox: {
    padding: '18px 20px',
    background: 'rgba(247, 183, 201, 0.10)',
    borderRadius: '14px',
    animation: 'fadeInUp 0.5s ease forwards',
  },
  heartsRow: {
    display: 'flex',
    justifyContent: 'center',
    gap: '8px',
    marginBottom: '10px',
  },
  floatHeart: {
    fontSize: '1.3rem',
    display: 'inline-block',
    animation: 'floatUp 2s ease forwards',
    opacity: 0,
  },
  messageText: {
    margin: 0,
    fontSize: '1rem',
    color: '#d4839f',
    fontWeight: 500,
    lineHeight: 1.6,
  },
}

export default SurpriseButton
