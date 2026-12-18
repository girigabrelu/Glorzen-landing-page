import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import glorzenLogo from '../assets/glorzen-logo.png'
import { useInViewOnce } from './EditorialPrimitives'

function AndroidIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 10v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7H5z" />
      <path d="M7.5 10V8a4.5 4.5 0 0 1 9 0v2" />
      <line x1="8" y1="3.5" x2="9.6" y2="5.5" />
      <line x1="16" y1="3.5" x2="14.4" y2="5.5" />
      <circle cx="10" cy="7.8" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="14" cy="7.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function FinalCta({ embedded = false }) {
  const downloadUrl = 'https://apkpure.com/p/com.giri.glorzen'
  const [ruleRef, ruleVisible] = useInViewOnce(0.15)

  const content = (
    <>
      <div ref={ruleRef}>
        <div className="chapter-label">DOWNLOAD GLORZEN</div>
        <div className={`chapter-rule ${ruleVisible ? 'is-drawn' : ''}`} />
      </div>

      <div
        className="editorial-card download-card-layout"
        style={{
          marginTop: embedded ? '36px' : '52px',
          padding: 'clamp(28px, 4.5vw, 56px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '32px',
        }}
      >
        {/* Left: Original Logo + Editorial Copy */}
        <div style={{ maxWidth: '640px', flex: '1 1 260px', minWidth: 0 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '76px',
              height: '76px',
              borderRadius: '20px',
              padding: '1.5px',
              background:
                'linear-gradient(135deg, rgba(56,189,248,0.55), rgba(139,92,246,0.6))',
              marginBottom: '24px',
            }}
          >
            <img
              src={glorzenLogo}
              alt="Glorzen App Logo"
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '18.5px',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>

          <h2
            className="font-editorial"
            style={{
              fontSize: 'clamp(34px, 4.5vw, 56px)',
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              color: 'var(--ink-white)',
              marginBottom: '16px',
            }}
          >
            Take Glorzen With You.
          </h2>

          <p
            style={{
              fontSize: 'clamp(16px, 1.8vw, 19px)',
              lineHeight: 1.6,
              color: 'var(--ink-secondary)',
              maxWidth: '520px',
            }}
          >
            Your feelings, your stories, your connections. Experience Glorzen wherever you go.
          </p>
        </div>

        {/* Right: Prominent CTA + Small Android Icon & Label */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '16px',
            flexShrink: 0,
            maxWidth: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              flexWrap: 'wrap',
            }}
          >
            <a
              href={downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn pill-btn--lg pill-btn--brand"
            >
              <span>Download Glorzen</span>
              <ArrowUpRight size={17} />
            </a>

            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                background: '#1c1c20',
                border: '1px solid var(--border-regular)',
                color: 'var(--ink-bone)',
              }}
              title="Available for Android"
            >
              <AndroidIcon size={19} />
            </span>
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '13.5px',
              color: 'var(--ink-muted)',
              fontWeight: 500,
            }}
          >
            <AndroidIcon size={15} />
            <span>Available for Android</span>
          </div>
        </div>
      </div>
    </>
  )

  if (embedded) {
    return (
      <div
        id="download"
        style={{
          marginTop: '48px',
          paddingTop: '48px',
          borderTop: '1px solid #1e1e22',
        }}
      >
        {content}
      </div>
    )
  }

  return (
    <section id="download" className="chapter-section">
      <div className="container">{content}</div>
    </section>
  )
}
