import React from 'react'
import { Link } from 'react-router-dom'
import { Code2, Mail, ArrowRight } from 'lucide-react'
import { GlorzenBrand } from './EditorialPrimitives'

function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function EmailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

export default function Footer() {
  const footerLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Features', href: '#features' },
    { name: 'Feels Showcase', href: '#feels' },
    { name: 'About Us', href: '#about' },
    { name: 'Community', href: '#community' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Privacy Policy', href: '/privacy-policy', isRoute: true, highlight: true },
    { name: 'Developer', href: '/developer', isRoute: true },
  ]

  const scrollToTop = () => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-subtle)',
        backgroundColor: 'var(--bg-obsidian)',
        color: 'var(--ink-bone)',
        paddingTop: '72px',
        paddingBottom: '42px',
        position: 'relative',
      }}
    >
      <div className="container">
        {/* Top Columns */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            gap: '40px',
            paddingBottom: '44px',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          {/* Brand Column */}
          <div style={{ maxWidth: '320px' }}>
            <a href="#hero" style={{ display: 'inline-flex', alignItems: 'center', marginBottom: '16px' }}>
              <GlorzenBrand size={34} fontSize="1.25rem" />
            </a>
            <p
              style={{
                color: 'var(--ink-secondary)',
                fontSize: '14.5px',
                lineHeight: 1.65,
                marginBottom: '20px',
              }}
            >
              A sanctuary for thoughts, feelings, and genuine human connection. Built for
              self-expression over algorithmic performance.
            </p>

            {/* Social Links (GitHub, LinkedIn, Email) */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <a
                href="https://github.com/girigabrelu"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link-github"
                aria-label="GitHub Profile"
                title="GitHub"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                }}
              >
                <GitHubIcon />
              </a>
              <a
                href="https://www.linkedin.com/in/giri-gabrelu-850917380"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link-linkedin"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                }}
              >
                <LinkedInIcon />
              </a>
              <a
                href="mailto:girigabrelu04@gmail.com"
                className="social-link-email"
                aria-label="Email Giri Gabrelu"
                title="Email"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                }}
              >
                <EmailIcon />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h4
              style={{
                fontSize: '13px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--ink-muted)',
                marginBottom: '18px',
              }}
            >
              Navigation
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 18px' }}>
              {footerLinks.map((link) =>
                link.isRoute ? (
                  <Link
                    key={link.name}
                    to={link.href}
                    id={`footer-${link.name.toLowerCase().replace(/\s+/g, '-')}-link`}
                    className="editorial-link"
                    style={{
                      fontSize: '14.5px',
                      color: link.highlight ? 'var(--ink-white)' : 'var(--ink-secondary)',
                      fontWeight: link.highlight ? 600 : 400,
                      width: 'fit-content',
                    }}
                  >
                    {link.name}
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    href={link.href}
                    className="editorial-link"
                    style={{
                      fontSize: '14.5px',
                      color: 'var(--ink-secondary)',
                      width: 'fit-content',
                    }}
                  >
                    {link.name}
                  </a>
                )
              )}
            </div>
          </div>

          {/* Direct Reach Column */}
          <div>
            <h4
              style={{
                fontSize: '13px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--ink-muted)',
                marginBottom: '18px',
              }}
            >
              Direct Reach
            </h4>
            <p
              style={{
                fontSize: '14.5px',
                color: 'var(--ink-secondary)',
                lineHeight: 1.6,
                marginBottom: '14px',
              }}
            >
              Have inquiries, feedback, or need community support? Reach out directly to our team.
            </p>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '14.5px',
                color: 'var(--ink-white)',
                marginBottom: '16px',
              }}
            >
              <Mail size={15} style={{ color: 'var(--ink-muted)' }} />
              <a href="mailto:team.glorzen@gmail.com" className="editorial-link" style={{ fontWeight: 600 }}>
                team.glorzen@gmail.com
              </a>
            </div>
            <a
              href="#suggestion"
              className="pill-btn pill-btn--outline"
              style={{ minHeight: '38px', padding: '7px 16px', fontSize: '13px' }}
            >
              Submit Feedback
            </a>
          </div>
        </div>

        {/* Developer Spotlight Banner */}
        <div
          className="editorial-card"
          style={{
            margin: '32px 0 28px',
            padding: '20px 26px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div>
            <div
              style={{
                color: 'var(--ink-white)',
                fontWeight: 600,
                fontSize: '15.5px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <span>Built by Giri Gabrelu</span>
              <span
                style={{
                  fontSize: '11px',
                  padding: '2px 9px',
                  borderRadius: '9999px',
                  background: '#1e1e24',
                  color: 'var(--ink-secondary)',
                  border: '1px solid var(--border-regular)',
                  fontWeight: 600,
                }}
              >
                Creator
              </span>
            </div>
            <div style={{ color: 'var(--ink-muted)', fontSize: '13.5px', marginTop: '3px' }}>
              Developer of Glorzen &bull; B.Tech Student
            </div>
          </div>

          <Link
            to="/developer"
            id="bottom-meet-developer-btn"
            className="pill-btn pill-btn--outline"
            style={{ minHeight: '40px', padding: '8px 18px', fontSize: '13.5px' }}
          >
            <Code2 size={15} />
            <span>Meet the Developer</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Prototype Bottom Bar + Back To Top */}
        <div
          style={{
            paddingTop: '14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            fontSize: '13.5px',
            color: 'var(--ink-muted)',
          }}
        >
          <div>Glorzen &copy; 2026. All rights reserved.</div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '22px', flexWrap: 'wrap' }}>
            <Link to="/privacy-policy" id="footer-bottom-privacy-link" className="editorial-link">
              Privacy Policy
            </Link>
            <Link to="/developer" className="editorial-link">
              Developer Profile
            </Link>
            <span style={{ color: 'var(--ink-bone)', fontWeight: 500 }}>Glorzen by Giri</span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                backgroundColor: 'var(--ground-paper)',
                color: 'var(--ink-dark)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '16px',
                transition: 'transform 160ms ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              &#8593;
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
