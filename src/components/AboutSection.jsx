import React from 'react'
import { ChapterHeader } from './EditorialPrimitives'

export default function AboutSection() {
  const values = [
    { title: 'Intention', subtitle: 'Over mindless scrolling' },
    { title: 'Depth', subtitle: 'Over superficial vanity' },
    { title: 'Resonance', subtitle: 'Over algorithmic hype' },
  ]

  return (
    <section id="about" className="chapter-section chapter-section--obsidian">
      <div className="container">
        <ChapterHeader
          label="ABOUT GLORZEN"
          compact={true}
          statementPrimary="More than just another social platform."
          statementMuted="It is a space where your feelings and thoughts matter."
          body="Glorzen gives you a space to express what you feel without noise, filters, or pressure. Share your thoughts, connect with real people, and be heard in a way that feels authentic."
        />

        {/* Original "Why Glorzen?" Editorial Manifesto */}
        <div
          className="editorial-card"
          style={{
            marginTop: '54px',
            padding: 'clamp(28px, 4vw, 48px)',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '36px',
              alignItems: 'start',
            }}
          >
            <div>
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--ink-muted)',
                }}
              >
                Our Purpose
              </span>
              <h3
                className="font-editorial"
                style={{
                  marginTop: '10px',
                  fontSize: 'clamp(28px, 3vw, 38px)',
                  lineHeight: 1.15,
                  color: 'var(--ink-white)',
                }}
              >
                Why Glorzen?
              </h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <p style={{ fontSize: '16.5px', lineHeight: 1.75, color: 'var(--ink-bone)' }}>
                Modern social feeds have become overwhelmingly loud. Between endless video loops,
                outrage-driven algorithms, and surface-level vanity metrics, genuine human expression
                has gotten lost in the noise.
              </p>
              <p style={{ fontSize: '15.5px', lineHeight: 1.75, color: 'var(--ink-secondary)' }}>
                Mainstream platforms condition people to chase perfection—pressuring everyone to act
                like polished creators, perform for algorithmic reach, and stage their lives rather
                than simply being human.
              </p>
              <p style={{ fontSize: '15.5px', lineHeight: 1.75, color: 'var(--ink-muted)' }}>
                Glorzen returns social connection to its authentic essence. You don&apos;t need to be
                an influencer or stage a performance. We built a calm sanctuary where your thoughts,
                writings, and feelings take center stage—allowing you to express yourself freely and
                connect with people who truly resonate with who you are.
              </p>
            </div>
          </div>

          {/* Core Values Strip */}
          <div
            style={{
              marginTop: '38px',
              paddingTop: '30px',
              borderTop: '1px solid var(--border-subtle)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '24px',
            }}
          >
            {values.map((val) => (
              <div key={val.title}>
                <div
                  style={{
                    fontSize: '18px',
                    fontWeight: 700,
                    color: 'var(--ink-white)',
                    lineHeight: 1.25,
                  }}
                >
                  {val.title}
                </div>
                <div style={{ fontSize: '14px', color: 'var(--ink-muted)', marginTop: '3px' }}>
                  {val.subtitle}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
