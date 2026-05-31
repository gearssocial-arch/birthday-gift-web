import { useMemo } from 'react'
import siteConfig from '../data/siteConfig.js'
import { getBirthdayStatus } from '../utils/dateUtils.js'

function CountdownCard() {
  const birthday = siteConfig.friend.birthday
  const status = useMemo(() => getBirthdayStatus(birthday), [birthday])

  const emojiMap = {
    today: '🎂',
    future: '⏳',
    past: '💫',
  }

  return (
    <div className="card fade-in-up">
      <div style={styles.inner}>
        <div style={styles.emoji}>{emojiMap[status.status]}</div>

        <p style={{
          ...styles.message,
          ...(status.status === 'today' ? styles.messageToday : {}),
        }}>
          {status.message}
        </p>

        {status.status === 'future' && status.days > 0 && (
          <p style={styles.sub}>
            在 {siteConfig.friend.nickname || siteConfig.friend.name} 生日到来之前，每天都要开心呀
          </p>
        )}

        {status.status === 'today' && (
          <p style={styles.subToday}>
            愿你永远自由、明亮、被爱包围 ✨
          </p>
        )}

        {/* 日期小字 */}
        <p style={styles.dateHint}>
          {siteConfig.friend.name} 的生日：{birthday}
        </p>
      </div>
    </div>
  )
}

const styles = {
  inner: {
    textAlign: 'center',
    padding: '12px 8px',
  },
  emoji: {
    fontSize: '2.6rem',
    marginBottom: '10px',
  },
  message: {
    fontSize: '1.15rem',
    color: '#4a3f46',
    fontWeight: 500,
    margin: '0 0 10px 0',
    lineHeight: 1.6,
  },
  messageToday: {
    fontSize: '1.25rem',
    color: '#d4839f',
    fontWeight: 700,
    animation: 'pulse 2s ease-in-out infinite',
  },
  sub: {
    fontSize: '0.88rem',
    color: '#b0a0a8',
    margin: '0 0 10px 0',
  },
  subToday: {
    fontSize: '0.95rem',
    color: '#c8a0b8',
    margin: '0 0 10px 0',
  },
  dateHint: {
    fontSize: '0.75rem',
    color: '#ccc0c8',
    margin: 0,
  },
}

export default CountdownCard
