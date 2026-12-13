import React, { useEffect, useRef, useState } from 'react'
import glorzenLogo from '../assets/glorzen-logo.png'

/**
 * Observe an element once as it enters the viewport.
 */
export function useInViewOnce(threshold = 0.16) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion || !('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(el)
          }
        })
      },
      { threshold }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return [ref, visible]
}

/**
 * Glorzen logo + wordmark with a refined, subtle purple/blue rim glow.
 */
export function GlorzenBrand({ size = 32, fontSize = '1.22rem', showSubtleGlow = true }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.68rem',
        position: 'relative',
      }}
    >
      <span
        style={{
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: `${size}px`,
          height: `${size}px`,
          borderRadius: `${Math.round(size * 0.28)}px`,
          padding: '1px',
          background: showSubtleGlow
            ? 'linear-gradient(135deg, rgba(56,189,248,0.45), rgba(139,92,246,0.55), rgba(236,72,153,0.35))'
            : 'rgba(255,255,255,0.16)',
          boxShadow: showSubtleGlow
            ? '0 0 14px rgba(139, 92, 246, 0.2), 0 0 6px rgba(56, 189, 248, 0.12)'
            : 'none',
          flexShrink: 0,
        }}
      >
        <img
          src={glorzenLogo}
          alt="Glorzen"
          style={{
            width: '100%',
            height: '100%',
            borderRadius: `${Math.max(4, Math.round(size * 0.25))}px`,
            objectFit: 'cover',
            display: 'block',
          }}
        />
      </span>
      <span
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize,
          fontWeight: 600,
          letterSpacing: '-0.025em',
          color: 'var(--ink-bone)',
          lineHeight: 1,
        }}
      >
        Glorzen
      </span>
    </span>
  )
}

/**
 * Prototype-faithful Editorial Chapter Header:
 * Uppercase label -> 1px hairline rule -> two-tone Newsreader statement -> body copy.
 */
export function ChapterHeader({
  label,
  statementPrimary,
  statementMuted,
  body,
  compact = false,
}) {
  const [ref, visible] = useInViewOnce(0.15)

  return (
    <div ref={ref}>
      <div className="chapter-label">{label}</div>
      <div className={`chapter-rule ${visible ? 'is-drawn' : ''}`} />
      <h2 className={`chapter-statement ${compact ? 'chapter-statement--compact' : ''}`}>
        {statementPrimary}
        {statementMuted && (
          <>
            <br />
            <span className={`statement-muted ${visible ? 'is-visible' : ''}`}>
              {statementMuted}
            </span>
          </>
        )}
      </h2>
      {body && <p className="chapter-body">{body}</p>}
    </div>
  )
}

/**
 * Realistic mobile status bar used inside phone mockups.
 */
export function PhoneStatusBar({ dark = false }) {
  return (
    <div className="phone-status" style={{ color: dark ? '#ffffff' : '#111111' }}>
      <span>9:41</span>
      <div className="status-icons" aria-hidden="true">
        <svg width="13" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <line x1="4" y1="20" x2="4" y2="15" />
          <line x1="10" y1="20" x2="10" y2="11" />
          <line x1="16" y1="20" x2="16" y2="7" />
          <line x1="22" y1="20" x2="22" y2="4" />
        </svg>
        <svg width="15" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="6" width="18" height="12" rx="2" />
          <line x1="22" y1="10" x2="22" y2="14" />
        </svg>
      </div>
    </div>
  )
}

/**
 * Mobile bottom tab bar used inside hero & showcase phone frames.
 */
export function PhoneTabBar({
  active = 'feels',
  dark = false,
  showLabels = false,
  glowFeels = false,
}) {
  const iconColor = dark ? '#9ca3af' : '#777777'

  const renderTab = (id, label, icon) => {
    const isActive = active === id
    return (
      <div
        key={id}
        className={`tab-item ${isActive ? 'tab-item--active' : ''}`}
        style={{ color: isActive ? (dark ? '#ffffff' : '#111111') : iconColor }}
      >
        {isActive && glowFeels && (
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: '62px',
              height: '62px',
              transform: 'translate(-50%, -50%)',
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(139, 92, 246, 0.55) 0%, rgba(56, 189, 248, 0.25) 50%, rgba(139, 92, 246, 0) 75%)',
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />
        )}
        {isActive ? (
          <div className="tab-tile tab-tile--white" style={{ zIndex: 1 }}>
            {icon}
          </div>
        ) : (
          icon
        )}
        {showLabels && <span>{label}</span>}
      </div>
    )
  }

  return (
    <div className={`phone-tabbar ${dark ? 'phone-tabbar--dark' : ''}`}>
      {renderTab(
        'feed',
        'Feed',
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
        </svg>
      )}
      {renderTab(
        'feels',
        'Feels',
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <line x1="8" y1="9" x2="16" y2="9" />
          <line x1="8" y1="13" x2="14" y2="13" />
        </svg>
      )}
      {renderTab(
        'notifications',
        'Notifications',
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      )}
      {renderTab(
        'explore',
        'Explore',
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
        </svg>
      )}
      {renderTab(
        'profile',
        'Profile',
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6" />
        </svg>
      )}
    </div>
  )
}

/* ==========================================================================
   MINIMAL EDITORIAL LINE ILLUSTRATIONS (Monochrome, Prototype Style)
   ========================================================================== */

export function EditorialConversationArt() {
  return (
    <svg
      viewBox="0 0 760 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Editorial line illustration of three people in conversation"
      style={{ width: '100%', maxWidth: '760px', height: '100%' }}
    >
      {/* Person Left */}
      <g stroke="#f5f5ef" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M150 205 C150 164, 180 144, 212 144 C244 144, 274 164, 274 205" fill="#18181a" />
        <circle cx="212" cy="100" r="28" fill="#090909" />
        <path d="M190 92 C198 72, 226 70, 236 90" />
        <circle cx="203" cy="102" r="1.8" fill="#f5f5ef" stroke="none" />
        <circle cx="220" cy="102" r="1.8" fill="#f5f5ef" stroke="none" />
        <path d="M206 113 Q212 118 218 113" />
      </g>

      {/* Person Center */}
      <g stroke="#f5f5ef" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M310 205 C310 156, 344 134, 380 134 C416 134, 450 156, 450 205" fill="#f5f5ef" />
        <path d="M362 136 L380 154 L398 136" stroke="#090909" fill="none" />
        <circle cx="380" cy="86" r="30" fill="#090909" />
        <path d="M352 78 C362 56, 398 56, 408 80" />
        <circle cx="370" cy="88" r="2" fill="#f5f5ef" stroke="none" />
        <circle cx="390" cy="88" r="2" fill="#f5f5ef" stroke="none" />
        <path d="M373 100 Q380 106 387 100" />
      </g>

      {/* Person Right */}
      <g stroke="#f5f5ef" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M486 205 C486 164, 516 144, 548 144 C580 144, 610 164, 610 205" fill="#18181a" />
        <circle cx="548" cy="100" r="28" fill="#090909" />
        <circle cx="539" cy="102" r="1.8" fill="#f5f5ef" stroke="none" />
        <circle cx="557" cy="102" r="1.8" fill="#f5f5ef" stroke="none" />
        <path d="M542 113 Q548 118 554 113" />
      </g>

      {/* Minimal Monochrome Dialogue Bubbles */}
      <g>
        <rect x="262" y="34" width="64" height="30" rx="15" fill="#141416" stroke="#52525b" strokeWidth="1.5" />
        <circle cx="283" cy="49" r="2" fill="#cccccc" />
        <circle cx="294" cy="49" r="2" fill="#cccccc" />
        <circle cx="305" cy="49" r="2" fill="#cccccc" />

        <rect x="434" y="30" width="76" height="34" rx="17" fill="#f5f5ef" />
        <line x1="452" y1="44" x2="492" y2="44" stroke="#090909" strokeWidth="2" strokeLinecap="round" />
        <line x1="452" y1="52" x2="478" y2="52" stroke="#6e6e75" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  )
}

export function EditorialAnonymousArt({ dark = true }) {
  const stroke = dark ? '#f5f5ef' : '#111111'
  const fill = dark ? '#1f1f23' : '#ffffff'
  return (
    <svg viewBox="0 0 240 180" fill="none" width="220" height="165" aria-hidden="true">
      <path d="M62 162 C62 132, 88 118, 120 118 C152 118, 178 132, 178 162" fill={fill} stroke={stroke} strokeWidth="2" />
      <circle cx="120" cy="74" r="26" fill={dark ? '#0f0f11' : '#f4f4f0'} stroke={stroke} strokeWidth="2" />
      <rect x="97" y="64" width="46" height="22" rx="11" fill={dark ? '#f5f5ef' : '#111111'} />
      <circle cx="111" cy="75" r="2.2" fill={dark ? '#111111' : '#ffffff'} />
      <circle cx="129" cy="75" r="2.2" fill={dark ? '#111111' : '#ffffff'} />
      <rect x="148" y="22" width="58" height="30" rx="14" fill={dark ? '#1e1e22' : '#ffffff'} stroke={stroke} strokeWidth="1.5" />
      <line x1="162" y1="35" x2="192" y2="35" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="162" y1="42" x2="182" y2="42" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" opacity="0.55" />
    </svg>
  )
}

export function EditorialHandHeartArt({ dark = false }) {
  const stroke = dark ? '#f5f5ef' : '#111111'
  return (
    <svg viewBox="0 0 240 180" fill="none" width="210" height="165" aria-hidden="true">
      <rect
        x="88"
        y="46"
        width="64"
        height="104"
        rx="12"
        transform="rotate(-8 120 98)"
        fill={dark ? '#18181b' : '#ffffff'}
        stroke={stroke}
        strokeWidth="2"
      />
      <line x1="104" y1="74" x2="136" y2="70" stroke={stroke} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <line x1="106" y1="86" x2="132" y2="83" stroke={stroke} strokeWidth="2" strokeLinecap="round" opacity="0.35" />
      <path
        d="M150 42 C146 34, 134 35, 134 45 C134 53, 150 62, 150 62 C150 62, 166 53, 166 45 C166 35, 154 34, 150 42 Z"
        fill="#d86186"
      />
    </svg>
  )
}

export function EditorialCreatorDeskArt() {
  return (
    <svg viewBox="0 0 280 220" fill="none" style={{ width: '100%', maxHeight: '240px' }} aria-hidden="true">
      <rect x="172" y="24" width="74" height="96" rx="10" stroke="#111111" strokeWidth="1.8" fill="#f8f7f4" />
      <line x1="209" y1="24" x2="209" y2="120" stroke="#111111" strokeWidth="1.4" />
      <line x1="172" y1="72" x2="246" y2="72" stroke="#111111" strokeWidth="1.4" />

      <circle cx="114" cy="70" r="22" fill="#ffffff" stroke="#111111" strokeWidth="2" />
      <path d="M94 64 C100 46, 128 46, 134 64" stroke="#111111" strokeWidth="2" fill="#111111" />
      <path d="M74 164 C74 126, 94 106, 114 106 C134 106, 154 126, 154 164 Z" fill="#161618" stroke="#111111" strokeWidth="2" />

      <path d="M120 144 L178 144 L188 172 L112 172 Z" fill="#ffffff" stroke="#111111" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="150" cy="158" r="3.5" fill="#111111" />

      <path d="M42 150 L62 150 L58 176 L46 176 Z" fill="#f1f1ed" stroke="#111111" strokeWidth="1.8" />
      <path d="M52 150 C44 134, 34 126, 36 116 C44 120, 50 132, 52 150 Z" fill="#81b29a" stroke="#111111" strokeWidth="1.4" />
      <path d="M52 150 C60 132, 70 124, 68 114 C60 118, 54 130, 52 150 Z" fill="#81b29a" stroke="#111111" strokeWidth="1.4" />
      <line x1="24" y1="176" x2="256" y2="176" stroke="#111111" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function EditorialWavingPersonArt({ dark = false }) {
  const stroke = dark ? '#f5f5ef' : '#111111'
  return (
    <svg viewBox="0 0 240 180" fill="none" width="215" height="165" aria-hidden="true">
      <path d="M72 162 C72 130, 94 116, 120 116 C146 116, 168 130, 168 162" fill={dark ? '#1f1f23' : '#ffffff'} stroke={stroke} strokeWidth="2" />
      <circle cx="120" cy="76" r="24" fill={dark ? '#111113' : '#f4f4f0'} stroke={stroke} strokeWidth="2" />
      <circle cx="111" cy="76" r="6.5" stroke={stroke} strokeWidth="1.6" />
      <circle cx="129" cy="76" r="6.5" stroke={stroke} strokeWidth="1.6" />
      <line x1="117.5" y1="76" x2="122.5" y2="76" stroke={stroke} strokeWidth="1.6" />
      <path d="M114 88 Q120 93 126 88" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M164 128 C176 112, 184 94, 178 78" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
