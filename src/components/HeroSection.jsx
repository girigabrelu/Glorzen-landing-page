import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Shield } from 'lucide-react'
import glorzenLogo from '../assets/glorzen-logo.png'
import FinalCta from './FinalCta'
import './HeroSection.css'
import {
  EditorialConversationArt,
  PhoneStatusBar,
  PhoneTabBar,
} from './EditorialPrimitives'

const EMOTIONAL_WORDS = [
  'Happy',
  'Sad',
  'Love',
  'Hope',
  'Dreams',
  'Memories',
  'Feelings',
  'Joy',
  'Pain',
  'Thoughts',
  'Peace',
  'Excited',
  'Alone',
  'Smile',
  'Heart',
  'Connect',
  'Laugh',
  'Cry',
  'Believe',
  'Life',
]

const CAPABILITIES = [
  {
    id: 'feels',
    label: 'Feels',
    summary: 'Short writings, reflections, quotes, and pure personal moments without algorithmic noise.',
  },
  {
    id: 'anonymous',
    label: 'Anonymous posts',
    summary: 'Share honestly without attaching your name when vulnerability needs peace of mind.',
  },
  {
    id: 'profiles',
    label: 'Private profiles',
    summary: 'Curate your personal space and decide exactly who gets to read and reply.',
  },
  {
    id: 'moderation',
    label: 'Content moderation',
    summary: 'Human-centered safety tools, muting, and reporting keep the sanctuary calm.',
  },
  {
    id: 'community',
    label: 'Explore community',
    summary: 'Discover writers and thoughtful voices who resonate with your emotional frequency.',
  },
]

export default function HeroSection() {
  const wordCount = EMOTIONAL_WORDS.length
  const [selectedWord, setSelectedWord] = useState('Feelings')
  const [activeCapability, setActiveCapability] = useState('feels')

  const activeCapObj =
    CAPABILITIES.find((c) => c.id === activeCapability) || CAPABILITIES[0]

  return (
    <section id="hero" className="hero-band">
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Editorial Hero Header */}
        <div className="hero-header-block">
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '12.5px',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--ink-muted)',
              marginBottom: '26px',
            }}
          >
            <span>GLORZEN &bull; Express &bull; Connect &bull; Belong</span>
          </div>

          <h1 className="hero-headline">
            <span className="hero-line-mask">
              <span className="hero-line hero-line--1">Social media.</span>
            </span>
            <span className="hero-line-mask">
              <span className="hero-line hero-line--2">More personal.</span>
            </span>
          </h1>

          <p className="hero-subline">
            Where feelings become connections. A space to share what you feel, express what you
            think, and connect with people who understand — without the noise.
          </p>

          <div className="hero-cta-row">
            <a href="#feels" className="pill-btn pill-btn--lg pill-btn--brand">
              <span>Explore Glorzen</span>
              <ArrowRight size={16} />
            </a>
            <Link
              to="/privacy-policy"
              id="hero-privacy-policy-btn"
              className="pill-btn pill-btn--lg pill-btn--outline"
            >
              <Shield size={16} />
              <span>Privacy Policy</span>
            </Link>
          </div>
        </div>

        {/* ============================================================
            PRESERVED 3D SPINNING EMOTION WHEEL
           ============================================================ */}
        <div className="wheel-editorial-frame">
          <div className="wheel-scene-wrapper" aria-label="Rotating wheel of human feelings">
            <div className="wheel-3d-stage">
              <div className="orbit-guide-ring" />
              <div className="orbit-inner-disk">
                <div className="orbit-core-emblem">
                  <img
                    src={glorzenLogo}
                    alt="Glorzen Emblem"
                    style={{ width: '34px', height: '34px', borderRadius: '9px', objectFit: 'cover' }}
                  />
                </div>
              </div>

              <div className="orbital-wheel">
                {EMOTIONAL_WORDS.map((word, index) => {
                  const angleDeg = (index / wordCount) * 360
                  const isActive = selectedWord === word
                  return (
                    <div
                      key={word}
                      className="orbital-slot"
                      style={{
                        transform: `rotateZ(${angleDeg}deg) translateX(var(--orbit-radius)) rotateZ(-${angleDeg}deg)`,
                      }}
                    >
                      <div className="orbital-counter">
                        <button
                          type="button"
                          onClick={() => setSelectedWord(word)}
                          className={`orbital-card ${isActive ? 'orbital-card--selected' : ''}`}
                        >
                          <span className="orbital-word-text">{word}</span>
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="wheel-tagline-block">
            <p className="wheel-tagline-text">
              <span className="wheel-tagline-rule" aria-hidden="true" />
              <span>Glorzen is a place for every feeling</span>
              <span className="wheel-tagline-rule" aria-hidden="true" />
            </p>
            <span className="wheel-selected-text">
              Selected feeling:{' '}
              <strong style={{ color: 'var(--ink-bone)', fontWeight: 600 }}>{selectedWord}</strong>
            </span>
          </div>
        </div>

        {/* ============================================================
            DOWNLOAD GLORZEN SECTION (Directly below feelings tagline)
           ============================================================ */}
        <FinalCta embedded />

        {/* ============================================================
            THREE HERO PHONES (Prototype Mobile Interface Stage)
           ============================================================ */}
        <div className="hero-phones" aria-label="Glorzen mobile interface preview">
          {/* Left Phone: Splash */}
          <div className="hero-phone-slot hero-phone-slot--left">
            <div className="phone-frame phone-frame--sm">
              <div className="phone-bezel">
                <div className="phone-screen">
                  <PhoneStatusBar dark={false} />
                  <div className="screen-splash-body">
                    <span>Your voice deserves a space.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Middle Phone: Feed */}
          <div className="hero-phone-slot hero-phone-slot--mid">
            <div className="phone-frame phone-frame--md">
              <div className="phone-bezel">
                <div className="phone-screen">
                  <PhoneStatusBar dark={false} />
                  <div className="screen-feed-top">
                    <span className="for-you-pill">For You</span>
                  </div>
                  <div className="screen-feed-list">
                    <div className="mini-post">
                      <p className="mini-post-text">
                        This is just the beginning. Glorzen is being built with care, for the stories
                        that matter and the conversations worth having.
                      </p>
                      <div className="mini-post-reactions">
                        <span className="react-item">
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="#d86186" stroke="#d86186" strokeWidth="1.75">
                            <path d="M12 20.5s-7.5-4.8-9.5-9.2C1.2 8.2 3.2 5 6.5 5c2 0 3.5 1.1 4.5 2.4C12 6.1 13.5 5 15.5 5c3.3 0 5.3 3.2 4 6.3-2 4.4-7.5 9.2-7.5 9.2z" />
                          </svg>
                          128
                        </span>
                        <span className="react-item">
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="1.75">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M8.5 14.5c1 1.5 2.2 2 3.5 2s2.5-.5 3.5-2" />
                          </svg>
                          36
                        </span>
                        <span className="react-item">
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                          </svg>
                          21
                        </span>
                      </div>
                    </div>

                    <div className="mini-post">
                      <p className="mini-post-text">
                        Sometimes the smallest moment holds the biggest feeling, and all you need is
                        the right space to share it.
                      </p>
                      <div className="mini-post-reactions">
                        <span className="react-item">
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="#d86186" stroke="#d86186" strokeWidth="1.75">
                            <path d="M12 20.5s-7.5-4.8-9.5-9.2C1.2 8.2 3.2 5 6.5 5c2 0 3.5 1.1 4.5 2.4C12 6.1 13.5 5 15.5 5c3.3 0 5.3 3.2 4 6.3-2 4.4-7.5 9.2-7.5 9.2z" />
                          </svg>
                          94
                        </span>
                        <span className="react-item">
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="1.75">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M8.5 14.5c1 1.5 2.2 2 3.5 2s2.5-.5 3.5-2" />
                          </svg>
                          24
                        </span>
                        <span className="react-item">
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                          </svg>
                          18
                        </span>
                      </div>
                    </div>

                    <div className="mini-post">
                      <p className="mini-post-text">
                        A place where your voice is heard and your story is celebrated. Welcome to
                        Glorzen.
                      </p>
                    </div>
                  </div>
                  <PhoneTabBar active="feels" showLabels={true} />
                </div>
              </div>
            </div>
          </div>

          {/* Right Phone: Profile */}
          <div className="hero-phone-slot hero-phone-slot--right">
            <div className="phone-frame phone-frame--sm">
              <div className="phone-bezel">
                <div className="phone-screen">
                  <PhoneStatusBar dark={false} />
                  <div className="screen-profile-mini">
                    <div className="mini-back">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                        <polyline points="15 18 9 12 15 6" />
                      </svg>
                    </div>
                    <div className="mini-profile-center">
                      <span
                        className="avatar-circle avatar-sage"
                        style={{ width: '32px', height: '32px', fontSize: '13px' }}
                      >
                        A
                      </span>
                      <div style={{ fontSize: '14px', fontWeight: 600, color: '#111111' }}>
                        Ayesha
                      </div>
                      <span className="mini-follow-pill">Follow</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================
            INTRODUCTION & PLATFORM CAPABILITIES STRIP
           ============================================================ */}
        <div className="intro-section">
          <p className="intro-text">
            Glorzen is a social media platform where people share their inner world through Feels:
            short writings, poetic reflections, quotes, and personal thoughts. It is a space designed
            for self-expression, privacy, and meaningful connection, where authenticity matters more
            than performance.
          </p>

          <div className="feature-names-row" role="tablist" aria-label="Platform capabilities">
            {CAPABILITIES.map((cap) => {
              const isActive = activeCapability === cap.id
              return (
                <button
                  key={cap.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCapability(cap.id)}
                  className={`feature-name ${isActive ? 'feature-name--active' : ''}`}
                >
                  {cap.label}
                </button>
              )
            })}
          </div>

          <p
            style={{
              marginTop: '14px',
              fontSize: '15px',
              color: 'var(--ink-muted)',
              minHeight: '24px',
            }}
          >
            {activeCapObj.summary}
          </p>

          <div className="intro-illustration-wrap">
            <EditorialConversationArt />
          </div>
        </div>
      </div>
    </section>
  )
}
