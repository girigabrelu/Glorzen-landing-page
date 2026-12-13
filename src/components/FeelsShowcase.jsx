import React, { useEffect, useRef, useState } from 'react'
import { Heart, MessageCircle, Share2, Check } from 'lucide-react'
import {
  ChapterHeader,
  PhoneStatusBar,
  PhoneTabBar,
  useInViewOnce,
} from './EditorialPrimitives'

const INITIAL_FEELS = [
  {
    id: 1,
    author: 'Julian Vance',
    handle: '@julian_v',
    avatar: 'JV',
    content:
      "Some thoughts don't need an answer. They just need somewhere to exist without being judged.",
    tag: 'Solitude',
    time: '18m ago',
    likes: 284,
    comments: 42,
    isLiked: false,
  },
  {
    id: 2,
    author: 'Elena Rostova',
    handle: '@elena_r',
    avatar: 'ER',
    content:
      'Maybe growing up is simply learning that not every goodbye needs a dramatic explanation.',
    tag: 'Perspective',
    time: '1h ago',
    likes: 512,
    comments: 89,
    isLiked: false,
  },
  {
    id: 3,
    author: 'Kaelen Thorne',
    handle: '@kaelen_t',
    avatar: 'KT',
    content:
      "Finding peace isn't about escaping external noise; it's about making peace with the silence within.",
    tag: 'Late Night',
    time: '3h ago',
    likes: 391,
    comments: 64,
    isLiked: false,
  },
]

export default function FeelsShowcase() {
  const [feelsList, setFeelsList] = useState(INITIAL_FEELS)
  const [copiedId, setCopiedId] = useState(null)
  const [draftFeel, setDraftFeel] = useState('')
  const [postedNotice, setPostedNotice] = useState(false)

  const parallaxRef = useRef(null)
  const [glowRef, glowVisible] = useInViewOnce(0.35)

  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion) return

    let ticking = false
    const updateParallax = () => {
      ticking = false
      const el = parallaxRef.current
      if (!el) return
      const vh = window.innerHeight
      const rect = el.getBoundingClientRect()
      if (rect.bottom > 0 && rect.top < vh) {
        const centerOffset = rect.top + rect.height / 2 - vh / 2
        const drift = centerOffset * 0.08
        el.style.transform = `translate3d(0, ${drift.toFixed(1)}px, 0)`
      }
    }

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateParallax)
        ticking = true
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    updateParallax()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleLike = (id) => {
    setFeelsList((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              isLiked: !item.isLiked,
              likes: item.isLiked ? item.likes - 1 : item.likes + 1,
            }
          : item
      )
    )
  }

  const handleShare = (id) => {
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const handlePostDraft = (e) => {
    e.preventDefault()
    const trimmed = draftFeel.trim()
    if (!trimmed) return

    const newItem = {
      id: Date.now(),
      author: 'You',
      handle: '@you',
      avatar: 'YO',
      content: trimmed,
      tag: 'Reflection',
      time: 'Just now',
      likes: 1,
      comments: 0,
      isLiked: true,
    }
    setFeelsList((prev) => [newItem, ...prev])
    setDraftFeel('')
    setPostedNotice(true)
    setTimeout(() => setPostedNotice(false), 2200)
  }

  return (
    <section id="feels" className="chapter-section chapter-section--obsidian">
      <div className="container">
        <ChapterHeader
          label="FEELS FEATURE"
          statementPrimary="Feels are your thoughts in their purest form."
          statementMuted="Short writings, reflections, quotes, and moments of self-expression."
          body="Share what is on your mind, capture a feeling before it fades, and express yourself in words that feel truly yours."
        />

        {/* Prototype Large Feels Phone Stage */}
        <div
          style={{
            marginTop: '68px',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div ref={parallaxRef} style={{ willChange: 'transform' }}>
            <div className="phone-frame phone-frame--lg">
              <div className="phone-bezel">
                <div
                  className="phone-screen phone-screen--dark"
                  style={{
                    background:
                      'linear-gradient(155deg, #27272a 0%, #161618 45%, #1f1f22 72%, #111113 100%)',
                  }}
                >
                  <PhoneStatusBar dark={true} />

                  <form
                    onSubmit={handlePostDraft}
                    style={{
                      position: 'relative',
                      zIndex: 2,
                      flex: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      padding: '0 22px',
                    }}
                  >
                    <p
                      style={{
                        margin: '26px auto 0',
                        maxWidth: '250px',
                        textAlign: 'center',
                        fontSize: '15.5px',
                        lineHeight: '22px',
                        color: '#ffffff',
                      }}
                    >
                      Express yourself in words, capture a feeling before it fades, and share your
                      thoughts with the world.
                    </p>

                    <textarea
                      className="editorial-input"
                      value={draftFeel}
                      onChange={(e) => setDraftFeel(e.target.value)}
                      placeholder="What are you feeling?"
                      aria-label="Try composing a Feel"
                      rows={6}
                      style={{
                        marginTop: '48px',
                        backgroundColor: '#222222',
                        borderRadius: '24px',
                        padding: '20px',
                        minHeight: '205px',
                        color: '#ffffff',
                        fontSize: '15.5px',
                        lineHeight: '22px',
                        border: '1px solid #333333',
                        outline: 'none',
                        resize: 'none',
                      }}
                    />

                    <button
                      type="submit"
                      className="pill-btn pill-btn--brand"
                      style={{
                        marginTop: '24px',
                        width: '100%',
                        minHeight: '48px',
                        fontSize: '14px',
                      }}
                    >
                      {postedNotice ? 'Added to Feels Below' : 'Post'}
                    </button>
                  </form>

                  <div ref={glowRef} style={{ marginTop: 'auto', position: 'relative', zIndex: 3 }}>
                    <PhoneTabBar active="feels" dark={true} glowFeels={glowVisible} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Original Interactive Feels Showcase Cards */}
        <div style={{ marginTop: '88px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              marginBottom: '28px',
            }}
          >
            <h3
              className="font-editorial"
              style={{ fontSize: 'clamp(26px, 3vw, 34px)', color: 'var(--ink-white)' }}
            >
              Say what you can&apos;t always say out loud.
            </h3>
            <span style={{ fontSize: '13.5px', color: 'var(--ink-muted)' }}>
              Interactive preview — react or share a Feel
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: '22px',
            }}
          >
            {feelsList.map((item) => (
              <article
                key={item.id}
                className="editorial-card"
                style={{
                  padding: '26px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '18px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          background: '#222226',
                          color: 'var(--ink-bone)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 700,
                          fontSize: '13px',
                          border: '1px solid var(--border-regular)',
                        }}
                      >
                        {item.avatar}
                      </div>
                      <div>
                        <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--ink-white)' }}>
                          {item.author}
                        </div>
                        <div style={{ fontSize: '12.5px', color: 'var(--ink-muted)' }}>
                          {item.handle} &bull; {item.time}
                        </div>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: '11.5px',
                        fontWeight: 600,
                        color: 'var(--ink-muted)',
                        padding: '4px 10px',
                        borderRadius: '9999px',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      #{item.tag}
                    </span>
                  </div>

                  <p
                    style={{
                      fontSize: '16px',
                      lineHeight: 1.65,
                      color: 'var(--ink-bone)',
                      marginBottom: '22px',
                      minHeight: '64px',
                    }}
                  >
                    &ldquo;{item.content}&rdquo;
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: '14px',
                    borderTop: '1px solid var(--border-subtle)',
                    color: 'var(--ink-muted)',
                    fontSize: '13.5px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <button
                      type="button"
                      className="ui-action-btn"
                      onClick={() => toggleLike(item.id)}
                      aria-label="Like this Feel"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '4px 6px',
                        marginLeft: '-6px',
                        color: item.isLiked ? 'var(--brand-pink-soft)' : 'inherit',
                      }}
                    >
                      <Heart size={16} fill={item.isLiked ? 'currentColor' : 'none'} />
                      <span style={{ fontWeight: 600 }}>{item.likes}</span>
                    </button>

                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      <MessageCircle size={16} />
                      <span>{item.comments}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="ui-action-btn"
                    onClick={() => handleShare(item.id)}
                    title="Share Feel"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '4px 8px',
                      marginRight: '-8px',
                      color: copiedId === item.id ? 'var(--ink-white)' : 'inherit',
                    }}
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check size={15} />
                        <span style={{ fontSize: '12.5px', fontWeight: 600 }}>Copied</span>
                      </>
                    ) : (
                      <>
                        <Share2 size={15} />
                        <span style={{ fontSize: '12.5px' }}>Share</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
