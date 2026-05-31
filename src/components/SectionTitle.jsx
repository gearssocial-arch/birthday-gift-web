function SectionTitle({ children, subtitle }) {
  return (
    <div style={styles.wrapper}>
      <h2 style={styles.title}>{children}</h2>
      {subtitle && <p style={styles.subtitle}>{subtitle}</p>}
      <div style={styles.divider}>
        <span style={styles.dividerDot}></span>
        <span style={styles.dividerLine}></span>
        <span style={styles.dividerDot}></span>
      </div>
    </div>
  )
}

const styles = {
  wrapper: {
    textAlign: 'center',
    marginBottom: '8px',
  },
  title: {
    fontSize: '1.4rem',
    color: '#d4839f',
    fontWeight: 600,
    margin: '0 0 4px 0',
    letterSpacing: '1px',
  },
  subtitle: {
    fontSize: '0.9rem',
    color: '#b0a0a8',
    margin: '0 0 10px 0',
  },
  divider: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
  },
  dividerDot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: '#f7b7c9',
    display: 'inline-block',
  },
  dividerLine: {
    width: '50px',
    height: '1px',
    backgroundColor: '#e8d0da',
    display: 'inline-block',
  },
}

export default SectionTitle
