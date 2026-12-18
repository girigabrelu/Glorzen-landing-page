import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Shield } from 'lucide-react'
import glorzenLogo from '../assets/glorzen-logo.png'
import FinalCta from './FinalCta'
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
    <section
      id="hero"
      className="hero-band"
      style={{
        backgroundColor: 'var(--bg-noir)',
        color: 'var(--ink-bone)',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '132px',
        paddingBottom: '72px',
      }}
    >
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Editorial Hero Header (Prototype Faithful) */}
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
              <span className="hero-line hero-line--2">More</span>
            </span>
            <span className="hero-line-mask">
              <span className="hero-line hero-line--3">personal.</span>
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
            PRESERVED 3D SPINNING EMOTION WHEEL (Subtle Controlled Glow)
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
                      <button
                        type="button"
                        onClick={() => setSelectedWord(word)}
                        className={`orbital-card ${isActive ? 'orbital-card--selected' : ''}`}
                      >
                        <span className="orbital-word-text">{word}</span>
                      </button>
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

      <style>{`
        :root {
          --orbit-radius: 264px;
          --orbit-pitch: 60deg;
          --orbit-speed: 42s;
        }

        .hero-header-block {
          max-width: 980px;
        }

        .hero-headline {
          font-family: var(--font-serif);
          font-weight: 400;
          font-size: clamp(56px, 9.5vw, 128px);
          line-height: 1.04;
          letter-spacing: -0.035em;
          color: var(--ink-bone);
        }

        .hero-line-mask {
          display: block;
          overflow: hidden;
          padding-bottom: 4px;
          margin-bottom: -4px;
        }

        .hero-line {
          display: block;
          transform: translateY(40px);
          opacity: 0;
          animation: heroLineRise 800ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .hero-line--1 { animation-delay: 0ms; }
        .hero-line--2 { animation-delay: 120ms; }
        .hero-line--3 { animation-delay: 240ms; }

        @keyframes heroLineRise {
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .hero-subline {
          margin-top: 28px;
          max-width: 580px;
          font-size: clamp(18px, 2vw, 22px);
          line-height: 1.48;
          font-weight: 400;
          color: var(--ink-secondary);
          opacity: 0;
          animation: fadeOnly 500ms ease forwards;
          animation-delay: 420ms;
        }

        .hero-cta-row {
          margin-top: 30px;
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
          opacity: 0;
          animation: fadeOnly 500ms ease forwards;
          animation-delay: 480ms;
        }

        @keyframes fadeOnly {
          to { opacity: 1; }
        }

        /* 3D Spinning Wheel (Controlled subtle glow on hub & selected chip only) */
        .wheel-editorial-frame {
          margin-top: 56px;
          padding: 8px 0 12px;
        }

        .wheel-scene-wrapper {
          position: relative;
          width: 100%;
          max-width: 820px;
          height: 410px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
          perspective: 1200px;
          perspective-origin: 50% 45%;
          contain: layout style;
        }

        .wheel-3d-stage {
          position: absolute;
          top: 44%;
          left: 50%;
          width: 0;
          height: 0;
          transform: rotateX(var(--orbit-pitch));
          transform-style: preserve-3d;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .wheel-tagline-block {
          position: relative;
          z-index: 2;
          text-align: center;
          margin-top: 28px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }

        .wheel-tagline-text {
          font-size: 12px;
          color: var(--ink-muted);
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        .wheel-tagline-rule {
          width: 24px;
          height: 1px;
          background: var(--rule-strong);
          flex-shrink: 0;
        }

        .wheel-selected-text {
          font-size: 13.5px;
          color: var(--ink-subtle);
        }

        .orbit-guide-ring {
          position: absolute;
          top: 0;
          left: 0;
          width: calc(var(--orbit-radius) * 2);
          height: calc(var(--orbit-radius) * 2);
          border-radius: 50%;
          border: 1px dashed rgba(255, 255, 255, 0.2);
          background: radial-gradient(circle, rgba(139, 92, 246, 0.06) 0%, transparent 68%);
          transform: translate(-50%, -50%);
          pointer-events: none;
        }

        .orbit-inner-disk {
          position: absolute;
          top: 0;
          left: 0;
          transform: translate(-50%, -50%);
          width: 128px;
          height: 128px;
          border-radius: 50%;
          border: 1px solid rgba(139, 92, 246, 0.25);
          background: radial-gradient(circle, rgba(20, 20, 24, 0.96) 0%, rgba(9, 9, 10, 0.92) 100%);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
        }

        .orbit-core-emblem {
          transform: rotateX(calc(-1 * var(--orbit-pitch)));
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.4);
        }

        .orbital-wheel {
          position: absolute;
          top: 0;
          left: 0;
          width: 0;
          height: 0;
          transform-style: preserve-3d;
          animation: spinWheelPure var(--orbit-speed) linear infinite;
          will-change: transform;
        }

        .orbital-slot {
          position: absolute;
          top: 0;
          left: 0;
          width: 0;
          height: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          transform-style: preserve-3d;
          will-change: transform;
        }

        .orbital-card {
          position: absolute;
          top: 0;
          left: 0;
          transform-style: preserve-3d;
          animation: counterSpinPure var(--orbit-speed) linear infinite;
          padding: 0.42rem 1.05rem;
          border-radius: 9999px;
          background: #141416;
          border: 1px solid #2b2b30;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.45);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          white-space: nowrap;
          cursor: pointer;
          user-select: none;
          transition: background 180ms ease, border-color 180ms ease, opacity 180ms ease;
          will-change: transform;
        }

        @media (hover: hover) and (pointer: fine) {
          .orbital-card:hover {
            background: var(--ground-paper);
            border-color: rgba(139, 92, 246, 0.45);
          }

          .orbital-card:hover .orbital-word-text {
            color: var(--ink-dark);
          }
        }

        .orbital-card--selected {
          background: var(--ground-paper);
          border-color: rgba(139, 92, 246, 0.5);
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
        }

        .orbital-card:focus-visible {
          box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.65);
        }

        .orbital-card:active {
          opacity: 0.85;
        }

        .orbital-word-text {
          font-family: var(--font-sans);
          font-size: 0.88rem;
          font-weight: 600;
          letter-spacing: 0.01em;
          color: var(--ink-bone);
          transition: color 180ms ease;
        }

        .orbital-card--selected .orbital-word-text {
          color: var(--ink-dark);
        }

        @keyframes spinWheelPure {
          0% { transform: rotateZ(0deg); }
          100% { transform: rotateZ(360deg); }
        }

        @keyframes counterSpinPure {
          0% {
            transform: translate(-50%, -50%) rotateZ(0deg) rotateX(calc(-1 * var(--orbit-pitch)));
          }
          100% {
            transform: translate(-50%, -50%) rotateZ(-360deg) rotateX(calc(-1 * var(--orbit-pitch)));
          }
        }

        /* Hero Phones Stage */
        .hero-phones {
          margin-top: 74px;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          gap: 36px;
        }

        .hero-phone-slot {
          opacity: 0;
          transform: translateY(50px);
          animation: phoneRise 900ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .hero-phone-slot--mid { animation-delay: 500ms; }
        .hero-phone-slot--left,
        .hero-phone-slot--right { animation-delay: 620ms; }

        .hero-phone-slot--left { margin-bottom: -44px; }
        .hero-phone-slot--right { margin-bottom: -64px; }

        @keyframes phoneRise {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .screen-splash-body {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          text-align: center;
          font-size: 14px;
          line-height: 20px;
          color: #111111;
        }

        .screen-feed-top {
          display: flex;
          justify-content: center;
          padding: 4px 0 12px;
          flex-shrink: 0;
        }

        .for-you-pill {
          background-color: var(--pill-light);
          color: #111111;
          font-size: 11px;
          font-weight: 600;
          padding: 5px 14px;
          border-radius: 20px;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
        }

        .screen-feed-list {
          flex: 1;
          padding: 0 12px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          overflow: hidden;
        }

        .mini-post {
          background-color: #1a1a1c;
          color: #ffffff;
          border-radius: 16px;
          padding: 12px;
          border: 1px solid #2e2e32;
        }

        .mini-post-text {
          font-size: 11.5px;
          line-height: 16px;
          color: #f5f5ef;
        }

        .mini-post-reactions {
          margin-top: 8px;
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 10px;
          color: #a1a1aa;
        }

        .react-item {
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }

        .screen-profile-mini {
          flex: 1;
          padding: 8px 18px 20px;
          display: flex;
          flex-direction: column;
        }

        .mini-back {
          color: #111111;
          margin-bottom: 18px;
        }

        .mini-profile-center {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          margin-top: 16px;
        }

        .mini-follow-pill {
          margin-top: 4px;
          background-color: #111111;
          color: #ffffff;
          font-size: 11px;
          font-weight: 600;
          padding: 7px 20px;
          border-radius: 20px;
        }

        /* Introduction Band */
        .intro-section {
          margin-top: 130px;
          padding-top: 56px;
          border-top: 1px solid #1e1e22;
        }

        .intro-text {
          font-size: clamp(18px, 2vw, 22px);
          line-height: 1.5;
          font-weight: 400;
          color: var(--ink-bone);
          max-width: 980px;
        }

        .feature-names-row {
          margin-top: 38px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          overflow-x: auto;
          scrollbar-width: none;
          padding-bottom: 4px;
        }

        .feature-names-row::-webkit-scrollbar {
          display: none;
        }

        .feature-name {
          font-size: clamp(18px, 2vw, 23px);
          line-height: 30px;
          font-weight: 400;
          color: var(--ink-subtle);
          white-space: nowrap;
          position: relative;
          padding: 4px 2px 6px;
          border-radius: 6px;
          transition: color 180ms ease, opacity 180ms ease;
        }

        @media (hover: hover) and (pointer: fine) {
          .feature-name:hover {
            color: var(--ink-secondary);
          }
        }

        .feature-name:active {
          opacity: 0.75;
        }

        .feature-name--active {
          color: var(--ink-white);
          font-weight: 600;
        }

        .feature-name--active::after {
          content: '';
          position: absolute;
          left: 2px;
          right: 2px;
          bottom: 0;
          height: 1.5px;
          border-radius: 2px;
          background: var(--brand-gradient);
        }

        .intro-illustration-wrap {
          margin-top: 36px;
          width: 100%;
          height: 220px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        @media (max-width: 1024px) {
          :root {
            --orbit-radius: 210px;
            --orbit-pitch: 59deg;
          }

          .wheel-scene-wrapper {
            max-width: 640px;
            height: 345px;
          }

          .orbit-inner-disk {
            width: 108px;
            height: 108px;
          }
        }

        @media (max-width: 900px) {
          .hero-phones {
            gap: 18px;
          }
        }

        @media (max-width: 760px) {
          :root {
            --orbit-radius: 130px;
            --orbit-pitch: 58deg;
            --orbit-speed: 34s;
          }

          .wheel-editorial-frame {
            margin-top: 44px;
          }

          .wheel-scene-wrapper {
            max-width: 340px;
            height: 270px;
          }

          .wheel-tagline-block {
            margin-top: 22px;
            gap: 6px;
          }

          .wheel-tagline-rule {
            width: 16px;
          }

          .orbit-inner-disk {
            width: 78px;
            height: 78px;
          }

          .orbital-card {
            padding: 0.28rem 0.7rem;
          }

          .orbital-word-text {
            font-size: 0.76rem;
          }

          .hero-phones {
            margin-top: 56px;
            gap: 12px;
          }

          .hero-phone-slot--left { margin-bottom: -24px; }
          .hero-phone-slot--right { margin-bottom: -36px; }

          .intro-section {
            margin-top: 86px;
          }

          .intro-illustration-wrap {
            height: 150px;
          }
        }
      `}</style>
    </section>
  )
}
