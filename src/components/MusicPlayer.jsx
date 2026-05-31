import { useState, useRef, useCallback, useEffect } from 'react'
import siteConfig from '../data/siteConfig.js'
import SectionTitle from './SectionTitle.jsx'

function MusicPlayer({ autoPlay = false }) {
  const audioRef = useRef(null)
  const [currentIndex, setCurrentIndex] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [audioError, setAudioError] = useState(false)

  const songs = siteConfig.songs || []

  // 自动播放：用户点击"打开礼物"后，自动播放第一首歌
  useEffect(() => {
    if (!autoPlay || songs.length === 0) return

    setCurrentIndex(0)
    // 等 React 渲染完 audio 元素后再播放
    const timer = setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play().then(() => {
          setIsPlaying(true)
        }).catch(() => {
          // 浏览器阻止时静默处理
        })
      }
    }, 100)

    return () => clearTimeout(timer)
  }, [autoPlay]) // eslint-disable-line react-hooks/exhaustive-deps

  // 播放指定歌曲
  const play = useCallback((index) => {
    setAudioError(false)

    // 如果点击的是当前正在播放的歌曲 → 暂停
    if (index === currentIndex && isPlaying) {
      audioRef.current?.pause()
      setIsPlaying(false)
      return
    }

    // 如果点击的是当前歌曲但暂停中 → 继续
    if (index === currentIndex && !isPlaying) {
      audioRef.current?.play().catch(() => {})
      setIsPlaying(true)
      return
    }

    // 切换歌曲
    setCurrentIndex(index)
    // 需要等 audio src 更新后再播放，用 setTimeout 确保 ref 已更新
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play().then(() => {
          setIsPlaying(true)
        }).catch(() => {
          // 浏览器可能阻止播放，静默处理
          setIsPlaying(false)
        })
      }
    }, 50)
  }, [currentIndex, isPlaying])

  // 暂停
  const pause = useCallback(() => {
    audioRef.current?.pause()
    setIsPlaying(false)
  }, [])

  // 歌曲播放结束 → 自动下一首
  const handleEnded = useCallback(() => {
    if (currentIndex !== null && currentIndex < songs.length - 1) {
      const next = currentIndex + 1
      setCurrentIndex(next)
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {})
        }
      }, 50)
    } else {
      setIsPlaying(false)
    }
  }, [currentIndex, songs.length])

  // 音频加载出错
  const handleAudioError = useCallback(() => {
    setAudioError(true)
    setIsPlaying(false)
  }, [])

  // 没有歌曲
  if (songs.length === 0) {
    return (
      <div className="card fade-in-up">
        <SectionTitle subtitle="这里还没有音乐，去添加一些吧">🎵 生日音乐</SectionTitle>
        <div style={styles.emptyBox}>
          <p style={styles.emptyIcon}>🎶</p>
          <p style={styles.emptyText}>歌曲待添加</p>
          <p style={styles.emptyHint}>在 public/music/ 放入 MP3 文件，<br/>然后在 siteConfig.js 中配置</p>
        </div>
      </div>
    )
  }

  return (
    <div className="card fade-in-up">
      <SectionTitle subtitle="选一首歌，为今天加点旋律">🎵 生日音乐</SectionTitle>

      {/* 隐藏的 audio 元素 */}
      <audio
        ref={audioRef}
        src={currentIndex !== null ? songs[currentIndex]?.src : ''}
        onEnded={handleEnded}
        onError={handleAudioError}
        preload="auto"
      />

      {/* 歌曲列表 */}
      <div style={styles.list}>
        {songs.map((song, i) => {
          const isCurrent = i === currentIndex
          const isThisPlaying = isCurrent && isPlaying

          return (
            <div
              key={i}
              style={{
                ...styles.songItem,
                ...(isCurrent ? styles.songItemActive : {}),
              }}
              onClick={() => play(i)}
            >
              {/* 序号 / 播放图标 */}
              <div style={styles.songIcon}>
                {isThisPlaying ? (
                  <span style={styles.playingBars}>
                    <span style={{ ...styles.bar, animationDelay: '0s' }}>▌</span>
                    <span style={{ ...styles.bar, animationDelay: '0.2s' }}>▌</span>
                    <span style={{ ...styles.bar, animationDelay: '0.1s' }}>▌</span>
                  </span>
                ) : (
                  <span style={styles.songNumber}>
                    {isCurrent ? '⏸' : '▶'}
                  </span>
                )}
              </div>

              {/* 歌曲信息 */}
              <div style={styles.songInfo}>
                <p style={{
                  ...styles.songTitle,
                  ...(isCurrent ? styles.songTitleActive : {}),
                }}>
                  {song.title}
                </p>
                <p style={styles.songArtist}>{song.artist}</p>
              </div>

              {/* 播放状态 */}
              {isThisPlaying && (
                <span style={styles.nowBadge}>正在播放</span>
              )}
            </div>
          )
        })}
      </div>

      {/* 播放器底部控制条 */}
      {currentIndex !== null && (
        <div style={styles.controlBar}>
          <button
            style={styles.controlBtn}
            onClick={() => {
              if (currentIndex > 0) {
                const prev = currentIndex - 1
                setCurrentIndex(prev)
                setAudioError(false)
                setTimeout(() => {
                  audioRef.current?.play().then(() => setIsPlaying(true)).catch(() => {})
                }, 50)
              }
            }}
            disabled={currentIndex === 0}
          >
            ⏮
          </button>

          <button
            style={{ ...styles.controlBtn, ...styles.controlBtnMain }}
            onClick={() => isPlaying ? pause() : play(currentIndex)}
          >
            {isPlaying ? '⏸' : '▶'}
          </button>

          <button
            style={styles.controlBtn}
            onClick={() => {
              if (currentIndex < songs.length - 1) {
                const next = currentIndex + 1
                setCurrentIndex(next)
                setAudioError(false)
                setTimeout(() => {
                  audioRef.current?.play().then(() => setIsPlaying(true)).catch(() => {})
                }, 50)
              }
            }}
            disabled={currentIndex === songs.length - 1}
          >
            ⏭
          </button>
        </div>
      )}

      {/* 音频错误提示 */}
      {audioError && currentIndex !== null && (
        <p style={styles.errorTip}>
          ⚠️ 无法播放《{songs[currentIndex]?.title}》，请检查音乐文件是否存在
        </p>
      )}
    </div>
  )
}

// ===== 样式 =====
const styles = {
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  songItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 14px',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'background 0.2s ease, transform 0.15s ease',
    background: 'rgba(255,255,255,0.5)',
    userSelect: 'none',
  },
  songItemActive: {
    background: 'rgba(247, 183, 201, 0.15)',
    border: '1px solid rgba(247, 183, 201, 0.35)',
  },
  songIcon: {
    width: '32px',
    height: '32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  songNumber: {
    fontSize: '0.85rem',
    color: '#b0a0a8',
  },
  playingBars: {
    display: 'flex',
    gap: '2px',
    alignItems: 'flex-end',
  },
  bar: {
    display: 'inline-block',
    animation: 'gentleBounce 0.6s ease-in-out infinite',
    color: '#e8789a',
    fontSize: '0.9rem',
  },
  songInfo: {
    flex: 1,
    minWidth: 0,
  },
  songTitle: {
    margin: 0,
    fontSize: '0.95rem',
    color: '#4a3f46',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  songTitleActive: {
    color: '#d4839f',
    fontWeight: 600,
  },
  songArtist: {
    margin: '2px 0 0 0',
    fontSize: '0.8rem',
    color: '#b0a0a8',
  },
  nowBadge: {
    fontSize: '0.7rem',
    color: '#e8789a',
    background: 'rgba(247, 183, 201, 0.2)',
    padding: '3px 10px',
    borderRadius: '20px',
    flexShrink: 0,
  },
  controlBar: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '16px',
    marginTop: '16px',
    paddingTop: '12px',
    borderTop: '1px solid rgba(0,0,0,0.05)',
  },
  controlBtn: {
    width: '42px',
    height: '42px',
    borderRadius: '50%',
    border: 'none',
    background: 'rgba(0,0,0,0.05)',
    fontSize: '1.1rem',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background 0.2s',
    color: '#4a3f46',
  },
  controlBtnMain: {
    width: '52px',
    height: '52px',
    fontSize: '1.4rem',
    background: 'linear-gradient(135deg, #f7b7c9, #e8b4d8)',
    color: '#fff',
  },
  errorTip: {
    textAlign: 'center',
    marginTop: '12px',
    fontSize: '0.82rem',
    color: '#d4839f',
    background: 'rgba(247, 183, 201, 0.12)',
    padding: '8px 14px',
    borderRadius: '8px',
  },
  emptyBox: {
    textAlign: 'center',
    padding: '24px 10px',
  },
  emptyIcon: {
    fontSize: '2.5rem',
    margin: '0 0 8px 0',
  },
  emptyText: {
    color: '#b0a0a8',
    fontSize: '1rem',
    margin: '0 0 6px 0',
  },
  emptyHint: {
    color: '#c8b8c0',
    fontSize: '0.8rem',
    lineHeight: 1.6,
    margin: 0,
  },
}

export default MusicPlayer
