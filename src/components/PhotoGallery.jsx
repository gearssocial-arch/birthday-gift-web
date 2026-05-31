import { useState, useRef, useEffect, useCallback } from 'react'
import siteConfig from '../data/siteConfig.js'
import SectionTitle from './SectionTitle.jsx'

function PhotoGallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const timerRef = useRef(null)
  const trackRef = useRef(null)

  const photos = siteConfig.photos || []

  // 自动滑动
  useEffect(() => {
    if (photos.length <= 1 || isPaused) return

    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % photos.length)
    }, 3500)

    return () => clearInterval(timerRef.current)
  }, [photos.length, isPaused])

  // 滑动时滚动到对应位置
  useEffect(() => {
    if (!trackRef.current) return
    const slideEl = trackRef.current.children[currentSlide]
    if (slideEl) {
      slideEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
    }
  }, [currentSlide])

  const goTo = useCallback((index) => {
    setCurrentSlide(index)
  }, [])

  const goPrev = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + photos.length) % photos.length)
  }, [photos.length])

  const goNext = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % photos.length)
  }, [photos.length])

  // 关闭灯箱
  const closeLightbox = () => setLightboxIndex(null)

  // 没有照片
  if (photos.length === 0) {
    return (
      <div className="card fade-in-up">
        <SectionTitle subtitle="这里还没有照片，去添加一些回忆吧">📷 回忆映像</SectionTitle>
        <div style={{ textAlign: 'center', padding: '24px', color: '#b0a0a8' }}>
          <p style={{ fontSize: '2.5rem', margin: '0 0 8px' }}>🖼️</p>
          <p>照片待添加</p>
        </div>
      </div>
    )
  }

  return (
    <div className="card fade-in-up">
      <SectionTitle subtitle="每一帧都是珍贵的回忆">📷 回忆映像</SectionTitle>

      {/* 映像带容器 */}
      <div
        style={styles.filmstripWrap}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* 左箭头 */}
        {photos.length > 1 && (
          <button style={{ ...styles.arrow, ...styles.arrowLeft }} onClick={goPrev}>
            ‹
          </button>
        )}

        {/* 滑动轨道 */}
        <div
          ref={trackRef}
          className="filmstrip-track"
          style={styles.track}
        >
          {photos.map((photo, i) => (
            <div
              key={i}
              style={{
                ...styles.frame,
                transform: i === currentSlide ? 'scale(1.02)' : 'scale(0.92)',
                boxShadow: i === currentSlide
                  ? '0 10px 30px rgba(0,0,0,0.15)'
                  : '0 4px 14px rgba(0,0,0,0.06)',
                opacity: i === currentSlide ? 1 : 0.6,
              }}
              onClick={() => {
                setCurrentSlide(i)
                setLightboxIndex(i)
              }}
            >
              {/* 胶片齿孔装饰 */}
              <div style={styles.sprockets}>
                {Array.from({ length: 8 }).map((_, j) => (
                  <span key={j} style={styles.sprocket} />
                ))}
              </div>

              {/* 照片 */}
              <div style={styles.photoWrap}>
                <FilmImage
                  src={photo.src}
                  alt={photo.caption || `照片 ${i + 1}`}
                />
              </div>

              {/* 底部齿孔 */}
              <div style={styles.sprockets}>
                {Array.from({ length: 8 }).map((_, j) => (
                  <span key={j} style={styles.sprocket} />
                ))}
              </div>

              {/* 说明 */}
              {photo.caption && (
                <p style={styles.caption}>{photo.caption}</p>
              )}
            </div>
          ))}
        </div>

        {/* 右箭头 */}
        {photos.length > 1 && (
          <button style={{ ...styles.arrow, ...styles.arrowRight }} onClick={goNext}>
            ›
          </button>
        )}
      </div>

      {/* 指示点 */}
      {photos.length > 1 && (
        <div style={styles.dots}>
          {photos.map((_, i) => (
            <button
              key={i}
              style={{
                ...styles.dot,
                backgroundColor: i === currentSlide ? '#d4839f' : '#ddd',
                transform: i === currentSlide ? 'scale(1.3)' : 'scale(1)',
              }}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      )}

      {/* 灯箱 */}
      {lightboxIndex !== null && (
        <Lightbox
          photo={photos[lightboxIndex]}
          onClose={closeLightbox}
        />
      )}
    </div>
  )
}

/** 带加载失败处理的图片 */
function FilmImage({ src, alt }) {
  const [error, setError] = useState(false)

  if (error) {
    return (
      <div style={{
        width: '100%', height: '100%',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        backgroundColor: '#f5f0f3', color: '#c0b0b8', fontSize: '0.8rem',
      }}>
        <span style={{ fontSize: '1.8rem' }}>🖼️</span>
        <span>加载失败</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      style={styles.photoImg}
      onError={() => setError(true)}
      loading="lazy"
    />
  )
}

/** 灯箱 */
function Lightbox({ photo, onClose }) {
  const handleKey = (e) => { if (e.key === 'Escape') onClose() }
  const handleOverlay = (e) => { if (e.target === e.currentTarget) onClose() }

  return (
    <div
      style={styles.lightboxOverlay}
      onClick={handleOverlay}
      onKeyDown={handleKey}
      tabIndex={0}
      ref={(el) => el && el.focus()}
    >
      <button style={styles.lightboxClose} onClick={onClose}>✕</button>
      <div style={styles.lightboxContent}>
        <img
          src={photo.src}
          alt={photo.caption || '照片'}
          style={styles.lightboxImg}
        />
        {photo.caption && (
          <p style={styles.lightboxCaption}>{photo.caption}</p>
        )}
      </div>
    </div>
  )
}

// ===== 样式 =====
const styles = {
  filmstripWrap: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    overflow: 'hidden',
    padding: '10px 0',
  },
  track: {
    display: 'flex',
    gap: '14px',
    overflowX: 'auto',
    scrollSnapType: 'x mandatory',
    scrollbarWidth: 'none',  // Firefox
    msOverflowStyle: 'none',  // IE
    padding: '8px 20px',
    flex: 1,
  },
  frame: {
    flexShrink: 0,
    width: '220px',
    backgroundColor: '#fffefc',
    borderRadius: '6px',
    padding: '8px 8px 0 8px',
    boxShadow: '0 6px 20px rgba(0,0,0,0.08)',
    transition: 'transform 0.4s ease, box-shadow 0.4s ease, opacity 0.4s ease',
    cursor: 'pointer',
    scrollSnapAlign: 'center',
    userSelect: 'none',
    border: '1px solid #e8e0d8',
  },
  sprockets: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '3px 4px',
  },
  sprocket: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: '#d8d0c8',
    display: 'inline-block',
  },
  photoWrap: {
    width: '100%',
    aspectRatio: '4 / 3',
    overflow: 'hidden',
    backgroundColor: '#f0ebe3',
    borderRadius: '2px',
  },
  photoImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  caption: {
    padding: '10px 4px 10px',
    fontSize: '0.78rem',
    color: '#8a7f76',
    textAlign: 'center',
    lineHeight: 1.5,
    margin: 0,
    fontStyle: 'italic',
  },
  arrow: {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    zIndex: 10,
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    border: 'none',
    background: 'rgba(255,255,255,0.85)',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    fontSize: '1.5rem',
    color: '#8a7f76',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background 0.2s',
  },
  arrowLeft: { left: '0px' },
  arrowRight: { right: '0px' },
  dots: {
    display: 'flex',
    justifyContent: 'center',
    gap: '8px',
    marginTop: '12px',
  },
  dot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    border: 'none',
    cursor: 'pointer',
    transition: 'transform 0.3s ease, background-color 0.3s ease',
    padding: 0,
  },
  // 灯箱
  lightboxOverlay: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.78)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 200,
    padding: '24px',
    outline: 'none',
  },
  lightboxContent: {
    maxWidth: '90vw',
    maxHeight: '85vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    animation: 'fadeIn 0.25s ease forwards',
  },
  lightboxImg: {
    maxWidth: '90vw',
    maxHeight: '75vh',
    objectFit: 'contain',
    borderRadius: '8px',
  },
  lightboxCaption: {
    color: '#fff',
    fontSize: '0.95rem',
    marginTop: '14px',
    textAlign: 'center',
  },
  lightboxClose: {
    position: 'absolute',
    top: '20px',
    right: '28px',
    background: 'rgba(255,255,255,0.2)',
    border: 'none',
    color: '#fff',
    fontSize: '1.6rem',
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
}

export default PhotoGallery
