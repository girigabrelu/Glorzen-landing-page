import React, { useState } from 'react'
import {
  ChapterHeader,
  EditorialAnonymousArt,
  EditorialHandHeartArt,
} from './EditorialPrimitives'

const ANONYMOUS_CARDS = [
  {
    id: 'anon-1',
    variant: 'dark',
    author: 'Anonymous',
    avatarType: 'anon',
    text: 'Sometimes the hardest part is saying what you truly feel. This is a safe space to share your thoughts without fear of judgment.',
    hearts: 128,
    smiles: 36,
    replies: 21,
    art: 'anon',
  },
  {
    id: 'anon-2',
    variant: 'light',
    author: 'Ayesha',
    avatarType: 'initial',
    initial: 'A',
    text: 'A place where your voice is heard and your story is celebrated. Welcome to Glorzen.',
    hearts: 94,
    smiles: 28,
    replies: 15,
    art: 'heart',
  },
  {
    id: 'anon-3',
    variant: 'dark',
    author: 'Anonymous',
    avatarType: 'anon',
    text: 'Writing without a name attached let me finally say what I had been carrying for months.',
    hearts: 76,
    smiles: 19,
    replies: 12,
    art: 'anon',
  },
]

export default function AnonymousSection() {
  const [index, setIndex] = useState(0)
  const maxIndex = ANONYMOUS_CARDS.length - 1

  const slide = (delta) => {
    setIndex((prev) => Math.min(maxIndex, Math.max(0, prev + delta)))
  }

  return (
    <section
      id="anonymous"
      className="chapter-section"
      style={{ overflow: 'hidden' }}
    >
      <div className="container">
        <ChapterHeader
          label="ANONYMOUS FEATURE"
          statementPrimary="Share freely without revealing who you are."
          statementMuted="Anonymous posts let you express yourself with complete peace of mind."
          body="Say what you truly feel without worrying about judgment or exposure. Protect your identity while connecting with a community that values your words, not your name."
        />

        <div className="gallery-controls">
          <button
            type="button"
            className="gallery-arrow"
            onClick={() => slide(-1)}
            disabled={index === 0}
            aria-label="Previous anonymous post"
          >
            &#8592;
          </button>
          <button
            type="button"
            className="gallery-arrow"
            onClick={() => slide(1)}
            disabled={index === maxIndex}
            aria-label="Next anonymous post"
          >
            &#8594;
          </button>
        </div>

        <div className="gallery-viewport">
          <div
            className="gallery-track"
            style={{
              transform: `translate3d(calc(${-index} * (var(--anon-step, 464px))), 0, 0)`,
            }}
          >
            {ANONYMOUS_CARDS.map((card) => {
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
                        className="avatar-circle avatar-sage"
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
                    {card.art === 'anon' ? (
                      <EditorialAnonymousArt dark={isDark} />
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
                          fill="#ec4899"
                          stroke="#ec4899"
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
                          stroke="#38bdf8"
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
      </div>

      <style>{`
        #anonymous {
          --anon-step: 464px;
        }
        @media (max-width: 760px) {
          #anonymous {
            --anon-step: 324px;
          }
        }
      `}</style>
    </section>
  )
}

