import React, { useState } from 'react'
import { Heart, Feather, MessageCircle, Compass, Users } from 'lucide-react'
import {
  ChapterHeader,
  EditorialHandHeartArt,
  EditorialWavingPersonArt,
} from './EditorialPrimitives'

const COMMUNITY_CARDS = [
  {
    id: 'comm-1',
    variant: 'dark',
    author: 'Anonymous',
    avatarType: 'anon',
    text: 'Find like-minded creators, share meaningful conversations, and build real connections in a supportive community.',
    hearts: 112,
    smiles: 42,
    replies: 29,
    art: 'hand',
  },
  {
    id: 'comm-2',
    variant: 'light',
    author: 'Ayesha',
    avatarType: 'initial',
    initial: 'A',
    avatarClass: 'avatar-sage',
    text: 'Every reply here feels like someone actually took a moment to read what you wrote.',
    hearts: 87,
    smiles: 24,
    replies: 18,
    art: 'wave',
  },
  {
    id: 'comm-3',
    variant: 'dark',
    author: 'Sam',
    avatarType: 'initial',
    initial: 'S',
    avatarClass: 'avatar-grey',
    text: 'Depth over noise. It is refreshing to open an app and leave feeling calmer than when you arrived.',
    hearts: 64,
    smiles: 16,
    replies: 9,
    art: 'hand',
  },
]

export default function CommunitySection() {
  const [index, setIndex] = useState(0)
  const maxIndex = COMMUNITY_CARDS.length - 1

  const pillars = [
    {
      title: 'Expression',
      text: 'Share your genuine feelings, prose, and internal reflections without fear of judgment.',
      icon: Heart,
    },
    {
      title: 'Creativity',
      text: 'Turn fleeting thoughts into beautifully formatted Feels that speak directly to the reader.',
      icon: Feather,
    },
    {
      title: 'Dialogue',
      text: 'Engage in thoughtful discussions that go far deeper than one-word comments and surface reactions.',
      icon: MessageCircle,
    },
    {
      title: 'Discovery',
      text: 'Explore perspectives from diverse minds around the globe based on resonance rather than hype.',
      icon: Compass,
    },
    {
      title: 'Belonging',
      text: 'Form meaningful circles grounded in shared values, emotional truth, and mutual respect.',
      icon: Users,
    },
  ]

  const slide = (delta) => {
    setIndex((prev) => Math.min(maxIndex, Math.max(0, prev + delta)))
  }

  return (
    <section
      id="community"
      className="chapter-section chapter-section--obsidian"
      style={{ overflow: 'hidden' }}
    >
      <div className="container">
        <ChapterHeader
          label="COMMUNITY FEATURE"
          statementPrimary="Connect with people who truly understand you."
          statementMuted="Find like-minded creators, share meaningful conversations, and build real connections."
          body="Glorzen brings together people who value depth over noise. Follow inspiring voices, reply to posts, and be part of a supportive community built on genuine expression."
        />

        <div className="gallery-controls">
          <button
            type="button"
            className="gallery-arrow"
            onClick={() => slide(-1)}
            disabled={index === 0}
            aria-label="Previous community post"
          >
            &#8592;
          </button>
          <button
            type="button"
            className="gallery-arrow"
            onClick={() => slide(1)}
            disabled={index === maxIndex}
            aria-label="Next community post"
          >
            &#8594;
          </button>
        </div>

        <div className="gallery-viewport">
          <div
            className="gallery-track"
            style={{
              transform: `translate3d(calc(${-index} * (var(--comm-step, 464px))), 0, 0)`,
            }}
          >
            {COMMUNITY_CARDS.map((card) => {
              const isDark = card.variant === 'dark'
              return (
                <article
                  key={card.id}
                  className={`post-card ${isDark ? 'post-card--dark' : 'post-card--light'}`}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    {card.avatarType === 'anon' ? (
                      <span
                        className="avatar-circle avatar-grey"
                        style={{ width: '34px', height: '34px' }}
                      >
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#ffffff"
                          strokeWidth="1.75"
                        >
                          <path d="M4 9c0-2 3.5-4 8-4s8 2 8 4v3c0 3.5-3.5 6-8 6s-8-2.5-8-6V9z" />
                          <circle cx="9" cy="11" r="1.2" fill="#ffffff" />
                          <circle cx="15" cy="11" r="1.2" fill="#ffffff" />
                        </svg>
                      </span>
                    ) : (
                      <span
                        className={`avatar-circle ${card.avatarClass}`}
                        style={{ width: '34px', height: '34px', fontSize: '14px' }}
                      >
                        {card.initial}
                      </span>
                    )}
                    <span style={{ fontSize: '13px', fontWeight: 600 }}>{card.author}</span>
                  </div>

                  <div
                    style={{
                      margin: '26px auto 22px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {card.art === 'wave' ? (
                      <EditorialWavingPersonArt dark={isDark} />
                    ) : (
                      <EditorialHandHeartArt dark={isDark} />
                    )}
                  </div>

                  <div>
                    <p style={{ fontSize: '15px', lineHeight: '22px' }}>{card.text}</p>
                    <div
                      style={{
                        marginTop: '18px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '18px',
                        fontSize: '12px',
                        color: isDark ? 'var(--ink-muted)' : '#52525b',
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="#d86186"
                          stroke="#d86186"
                          strokeWidth="1.75"
                        >
                          <path d="M12 20.5s-7.5-4.8-9.5-9.2C1.2 8.2 3.2 5 6.5 5c2 0 3.5 1.1 4.5 2.4C12 6.1 13.5 5 15.5 5c3.3 0 5.3 3.2 4 6.3-2 4.4-7.5 9.2-7.5 9.2z" />
                        </svg>
                        {card.hearts}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#60a5fa"
                          strokeWidth="1.75"
                        >
                          <circle cx="12" cy="12" r="9" />
                          <path d="M8.5 14.5c1 1.5 2.2 2 3.5 2s2.5-.5 3.5-2" />
                        </svg>
                        {card.smiles}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                        >
                          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                        </svg>
                        {card.replies}
                      </span>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>

        {/* Original 5 Guiding Principles */}
        <div style={{ marginTop: '92px' }}>
          <div style={{ marginBottom: '28px' }}>
            <span
              style={{
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--ink-muted)',
              }}
            >
              Guiding Principles
            </span>
            <h3
              className="font-editorial"
              style={{ marginTop: '8px', fontSize: 'clamp(26px, 3vw, 36px)', color: 'var(--ink-white)' }}
            >
              A place for every voice.
            </h3>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '16px',
            }}
          >
            {pillars.map((pillar) => {
              const IconComp = pillar.icon
              return (
                <div
                  key={pillar.title}
                  className="editorial-card"
                  style={{
                    padding: '26px 20px',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}
                >
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      background: '#1c1c20',
                      border: '1px solid var(--border-regular)',
                      marginBottom: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--ink-bone)',
                    }}
                  >
                    <IconComp size={20} />
                  </div>
                  <h4
                    style={{
                      fontSize: '17px',
                      fontWeight: 700,
                      color: 'var(--ink-white)',
                      marginBottom: '8px',
                    }}
                  >
                    {pillar.title}
                  </h4>
                  <p style={{ fontSize: '14px', color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
                    {pillar.text}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <style>{`
        #community {
          --comm-step: 464px;
        }
        @media (max-width: 760px) {
          #community {
            --comm-step: 324px;
          }
        }
      `}</style>
    </section>
  )
}
