import { useState, useEffect, useRef } from 'react'
import siteConfig from '../data/siteConfig.js'

function BackgroundSlideshow() {
  const slides = siteConfig.theme.backgroundSlides || []
  const interval = siteConfig.theme.slideshowInterval || 5000

  const [current, setCurrent] = useState(0)
  const [next, setNext] = useState(null)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [failedImages, setFailedImages] = useState(new Set())
  const timerRef = useRef(null)

  // 过滤掉加载失败的图片
  const validSlides = slides.filter((_, i) => !failedImages.has(i))

  // 自动轮播
  useEffect(() => {
    if (validSlides.length <= 1) return

    timerRef.current = setInterval(() => {
      setCurrent((prev) => {
        const newNext = (prev + 1) % validSlides.length
        setNext(newNext)
        setIsTransitioning(true)
        return prev
      })

      // 过渡完成后切换
      setTimeout(() => {
        setCurrent((prev) => {
          const newCurr = (prev + 1) % validSlides.length
          return newCurr
        })
        setNext(null)
        setIsTransitioning(false)
      }, 1200) // 与 CSS transition 时长一致
    }, interval)

    return () => clearInterval(timerRef.current)
  }, [validSlides.length, interval])

  // 图片加载失败
  const handleError = (index) => {
    setFailedImages((prev) => new Set([...prev, index]))
  }

  // 没有有效图片 → 不渲染（用默认渐变背景）
  if (validSlides.length === 0) return null

  const currentSrc = validSlides[current]
  const nextSrc = next !== null ? validSlides[next] : null

  return (
    <div style={styles.container}>
      {/* 当前图片 */}
      <img
        key={`current-${current}`}
        src={currentSrc}
        style={{
          ...styles.img,
          opacity: isTransitioning ? 0 : 1,
        }}
        onError={() => handleError(current)}
        alt=""
      />

      {/* 下一张图片（交叉淡入） */}
      {nextSrc && (
        <img
          key={`next-${next}`}
          src={nextSrc}
          style={{
            ...styles.img,
            opacity: isTransitioning ? 1 : 0,
          }}
          onError={() => handleError(next)}
          alt=""
        />
      )}

      {/* 半透明遮罩 — 保证文字可读 */}
      <div style={styles.overlay} />
    </div>
  )
}

const styles = {
  container: {
    position: 'fixed',
    inset: 0,
    zIndex: -1,
    overflow: 'hidden',
  },
  img: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'opacity 1.2s ease-in-out',
  },
  overlay: {
    position: 'absolute',
    inset: 0,
    backgroundColor: 'rgba(255, 247, 251, 0.55)',
  },
}

export default BackgroundSlideshow
