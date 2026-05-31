import siteConfig from '../data/siteConfig.js'
import SectionTitle from './SectionTitle.jsx'

function BlessingCard() {
  const { blessing } = siteConfig

  return (
    <div className="card fade-in-up">
      <SectionTitle subtitle={blessing.subtitle}>
        {blessing.title}
      </SectionTitle>

      <div style={styles.paragraphs}>
        {blessing.paragraphs.map((text, i) => (
          <p key={i} style={styles.paragraph}>
            {text}
          </p>
        ))}
      </div>

      {/* 装饰小元素 */}
      <div style={styles.footerDecor}>
        <span>🌸</span>
        <span>💫</span>
        <span>🌸</span>
      </div>
    </div>
  )
}

const styles = {
  paragraphs: {
    padding: '0 4px',
  },
  paragraph: {
    marginBottom: '14px',
    lineHeight: '1.9',
    textIndent: '1em',
    fontSize: '1rem',
    color: '#4a3f46',
  },
  footerDecor: {
    display: 'flex',
    justifyContent: 'center',
    gap: '16px',
    marginTop: '8px',
    fontSize: '1.2rem',
    opacity: 0.7,
  },
}

export default BlessingCard
