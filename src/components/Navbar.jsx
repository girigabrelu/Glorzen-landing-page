import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { GlorzenBrand } from './EditorialPrimitives'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Features', href: '#features' },
    { name: 'Feels', href: '#feels' },
    { name: 'Community', href: '#community' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Developer', href: '/developer', isRoute: true },
  ]

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: 'background 240ms ease, border-color 240ms ease, padding 240ms ease',
        background: scrolled ? 'rgba(9, 9, 11, 0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid transparent',
        padding: scrolled ? '0.8rem 0' : '1.25rem 0',
      }}
    >
      <div
        className="container"
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}
      >
        {/* Left: Brand + Primary Navigation */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }}>
          <a href="#hero" aria-label="Glorzen Home" style={{ display: 'inline-flex', alignItems: 'center' }}>
            <GlorzenBrand size={32} fontSize="1.22rem" />
          </a>

          <nav className="desktop-nav" aria-label="Primary" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            {navLinks.map((link) =>
              link.isRoute ? (
                <Link
                  key={link.name}
                  to={link.href}
                  className="editorial-link"
                  style={{
                    fontSize: '0.96rem',
                    fontWeight: 400,
                    color: 'var(--ink-secondary)',
                    transition: 'color 180ms ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--ink-white)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--ink-secondary)')}
                >
                  {link.name}
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  className="editorial-link"
                  style={{
                    fontSize: '0.96rem',
                    fontWeight: 400,
                    color: 'var(--ink-secondary)',
                    transition: 'color 180ms ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--ink-white)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--ink-secondary)')}
                >
                  {link.name}
                </a>
              )
            )}
          </nav>
        </div>

        {/* Right: Selective Pill CTAs */}
        <div className="desktop-cta" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <a
            href="#suggestion"
            className="pill-btn pill-btn--outline"
            style={{ minHeight: '38px', padding: '7px 16px', fontSize: '0.84rem' }}
          >
            Have an Idea?
          </a>
          <a
            href="https://apkpure.com/p/com.giri.glorzen"
            target="_blank"
            rel="noopener noreferrer"
            className="pill-btn"
            style={{ minHeight: '38px', padding: '7px 18px', fontSize: '0.84rem' }}
          >
            Download App
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="mobile-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          style={{
            display: 'none',
            alignItems: 'center',
            justifyContent: 'center',
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-regular)',
            color: 'var(--ink-white)',
          }}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: 'rgba(12, 12, 15, 0.98)',
            backdropFilter: 'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
            borderBottom: '1px solid var(--border-regular)',
            padding: '1.25rem var(--col-margin) 1.75rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.25rem',
          }}
        >
          {navLinks.map((link) =>
            link.isRoute ? (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  padding: '0.75rem 0',
                  fontSize: '1rem',
                  color: 'var(--ink-bone)',
                  borderBottom: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                {link.name}
              </Link>
            ) : (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  padding: '0.75rem 0',
                  fontSize: '1rem',
                  color: 'var(--ink-bone)',
                  borderBottom: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                {link.name}
              </a>
            )
          )}
          <Link
            to="/privacy-policy"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              padding: '0.75rem 0',
              fontSize: '1rem',
              color: 'var(--ink-bone)',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            Privacy Policy
          </Link>
          <div style={{ paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <a
              href="https://apkpure.com/p/com.giri.glorzen"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="pill-btn"
              style={{ width: '100%' }}
            >
              Download App
            </a>
            <a
              href="#suggestion"
              onClick={() => setMobileMenuOpen(false)}
              className="pill-btn pill-btn--outline"
              style={{ width: '100%' }}
            >
              Have an Idea?
            </a>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 980px) {
          .desktop-nav, .desktop-cta {
            display: none !important;
          }
          .mobile-toggle {
            display: inline-flex !important;
          }
        }
      `}</style>
    </header>
  )
}
