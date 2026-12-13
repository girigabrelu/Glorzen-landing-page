import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  Shield,
  FileText,
  Database,
  Cpu,
  UserCheck,
  Cloud,
  Bell,
  Lock,
  Trash2,
  AlertCircle,
  RefreshCw,
  Mail,
  Copy,
  Check,
  ChevronRight,
  ArrowUp,
} from 'lucide-react'
import { GlorzenBrand } from './EditorialPrimitives'

const SECTIONS = [
  {
    id: 'section-1',
    label: '1. Introduction',
    icon: Shield,
    body: 'Glorzen respects user privacy and aims to protect personal information. We are committed to transparency in how we handle your data and ensuring your experience remains secure and private.',
  },
  {
    id: 'section-2',
    label: '2. Information We Collect',
    icon: Database,
    body: 'We collect only the necessary data required to provide a seamless social experience:',
    bullets: [
      'Account information (Email, UID)',
      'Username and Display Name',
      'Profile images and Bio',
      'Content users choose to post (Feels)',
      'Social graph (Followers/Following)',
      'Interactions (Likes, Comments, Moods)',
      'Device tokens for push notifications (where enabled)',
    ],
  },
  {
    id: 'section-3',
    label: '3. How We Use Information',
    icon: Cpu,
    body: 'Your information is utilized strictly to facilitate core social functionality, authenticate your account, and enable real-time interactions.',
    bullets: [
      'Facilitate core social functionality',
      'Authenticate and secure your account',
      'Enable real-time interactions and notifications',
      'Prevent abuse and maintain platform security',
      'Continuously improve app features and stability',
    ],
  },
  {
    id: 'section-4',
    label: '4. User Content',
    icon: UserCheck,
    body: 'Users maintain full control over the content they share. While Glorzen supports anonymity features, you are encouraged to avoid sharing highly sensitive or private information in public spaces.',
  },
  {
    id: 'section-5',
    label: '5. Firebase and Cloud Services',
    icon: Cloud,
    body: "Glorzen leverages industry-standard Firebase infrastructure for authentication, database storage, and file hosting. All data is handled according to Google's rigorous security standards.",
  },
  {
    id: 'section-6',
    label: '6. Notifications',
    icon: Bell,
    body: 'You may choose to receive notifications for activity related to your account. These can be toggled at any time within the app settings.',
  },
  {
    id: 'section-7',
    label: '7. Data Security',
    icon: Lock,
    body: 'We implement robust technical and organizational measures to safeguard your data. However, please note that no method of electronic transmission or storage is 100% secure.',
  },
  {
    id: 'section-8',
    label: '8. Account Deletion',
    icon: Trash2,
    body: 'You have the right to delete your account and associated data at any time. This process can be initiated directly from the Settings menu within the application.',
  },
  {
    id: 'section-9',
    label: "9. Children's Privacy",
    icon: AlertCircle,
    body: 'Glorzen is not intended for users under the age of 13. We do not knowingly collect personal information from individuals in this age group.',
  },
  {
    id: 'section-10',
    label: '10. Changes to This Policy',
    icon: RefreshCw,
    body: 'This Privacy Policy may be updated periodically. Significant changes will be communicated within the app, and the latest version will always be accessible here.',
  },
]

export default function PrivacyPolicyPage() {
  const [copied, setCopied] = useState(false)
  const [activeSection, setActiveSection] = useState('section-1')

  useEffect(() => {
    document.title = 'Privacy Policy — Glorzen'
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const ids = [...SECTIONS.map((s) => s.id), 'section-11']
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i])
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(ids[i])
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const copyEmail = () => {
    navigator.clipboard.writeText('team.glorzen@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      const yOffset = -90
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  const navItems = [
    ...SECTIONS.map((s) => ({ id: s.id, label: s.label, icon: s.icon })),
    { id: 'section-11', label: '11. Contact Us', icon: Mail },
  ]

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--bg-noir)',
        color: 'var(--ink-bone)',
        position: 'relative',
        overflowX: 'hidden',
      }}
    >
      {/* Sticky Top Navigation */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: 'rgba(9, 9, 10, 0.92)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid var(--border-subtle)',
          padding: '14px 0',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <Link to="/" aria-label="Glorzen Home">
            <GlorzenBrand size={32} fontSize="1.18rem" />
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span
              className="privacy-doc-badge"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 12px',
                borderRadius: '9999px',
                fontSize: '12px',
                fontWeight: 600,
                background: 'var(--bg-surface)',
                color: 'var(--ink-secondary)',
                border: '1px solid var(--border-regular)',
              }}
            >
              <FileText size={12} />
              <span>Native Legal Document</span>
            </span>

            <Link
              to="/"
              id="privacy-back-home-btn"
              className="pill-btn pill-btn--outline"
              style={{ minHeight: '38px', padding: '7px 16px', fontSize: '13.5px' }}
            >
              <ArrowLeft size={14} />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ position: 'relative', zIndex: 1, padding: '52px 0 84px' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '13.5px',
              color: 'var(--ink-muted)',
              marginBottom: '22px',
            }}
          >
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--ink-white)', fontWeight: 600 }}>Privacy Policy</span>
          </div>

          {/* Hero Card */}
          <div
            className="editorial-card"
            style={{
              padding: 'clamp(28px, 4vw, 48px)',
              marginBottom: '40px',
            }}
          >
            <div style={{ maxWidth: '820px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '16px',
                  flexWrap: 'wrap',
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: '#1c1c20',
                    color: 'var(--ink-bone)',
                    border: '1px solid var(--border-regular)',
                    padding: '5px 13px',
                    borderRadius: '9999px',
                    fontSize: '12px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.07em',
                  }}
                >
                  <Shield size={13} />
                  Official Policy
                </span>
                <span style={{ fontSize: '13px', color: 'var(--ink-muted)' }}>
                  11 Numbered Sections &bull; Native Legal Document
                </span>
              </div>

              <h1
                className="font-editorial"
                style={{
                  fontSize: 'clamp(40px, 5.2vw, 62px)',
                  lineHeight: 1.08,
                  letterSpacing: '-0.035em',
                  color: 'var(--ink-white)',
                  marginBottom: '18px',
                }}
              >
                Privacy Policy
              </h1>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '8px 16px',
                  borderRadius: '12px',
                  background: '#19191d',
                  border: '1px solid var(--border-regular)',
                  color: 'var(--ink-bone)',
                  fontSize: '14.5px',
                  fontWeight: 600,
                  marginBottom: '18px',
                }}
              >
                <span style={{ color: 'var(--ink-muted)', fontWeight: 700 }}>Last updated</span>
                <span>August 07, 2026</span>
              </div>

              <p style={{ color: 'var(--ink-secondary)', fontSize: '16px', lineHeight: 1.7 }}>
                This is the native legal privacy document for the Glorzen platform and mobile
                applications. Below are the 11 complete sections outlining our data handling, cloud
                services, and user rights.
              </p>
            </div>
          </div>

          {/* Mobile TOC */}
          <div
            className="mobile-toc-bar"
            style={{
              marginBottom: '26px',
              display: 'none',
              overflowX: 'auto',
              paddingBottom: '8px',
              whiteSpace: 'nowrap',
              gap: '8px',
            }}
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  style={{
                    padding: '8px 14px',
                    borderRadius: '9999px',
                    fontSize: '12.5px',
                    fontWeight: 600,
                    background: isActive ? 'var(--ground-paper)' : 'var(--bg-surface)',
                    color: isActive ? '#080808' : 'var(--ink-secondary)',
                    border: `1px solid ${isActive ? 'rgba(139, 92, 246, 0.55)' : 'var(--border-subtle)'}`,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          {/* Desktop Layout */}
          <div
            className="privacy-layout-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '280px 1fr',
              gap: '38px',
              alignItems: 'start',
            }}
          >
            {/* Sidebar TOC */}
            <aside
              className="privacy-sidebar editorial-card"
              style={{
                position: 'sticky',
                top: '90px',
                padding: '22px',
              }}
            >
              <div
                style={{
                  fontSize: '12px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.09em',
                  color: 'var(--ink-muted)',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span>Table of Contents</span>
                <span
                  style={{
                    background: '#1e1e23',
                    padding: '2px 8px',
                    borderRadius: '6px',
                    fontSize: '11px',
                    color: 'var(--ink-bone)',
                  }}
                >
                  11
                </span>
              </div>

              <nav style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                {navItems.map((item) => {
                  const isActive = activeSection === item.id
                  const Icon = item.icon
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '9px 11px',
                        borderRadius: '10px',
                        background: isActive ? '#1f1f24' : 'transparent',
                        border: `1px solid ${isActive ? 'rgba(139, 92, 246, 0.45)' : 'transparent'}`,
                        color: isActive ? 'var(--ink-white)' : 'var(--ink-secondary)',
                        fontSize: '13px',
                        fontWeight: isActive ? 600 : 400,
                        textAlign: 'left',
                        width: '100%',
                        transition: 'all 160ms ease',
                      }}
                    >
                      <Icon
                        size={14}
                        style={{
                          color: isActive ? 'var(--brand-purple)' : 'var(--ink-muted)',
                          flexShrink: 0,
                        }}
                      />
                      <span
                        style={{
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {item.label}
                      </span>
                    </button>
                  )
                })}
              </nav>

              <div
                style={{
                  marginTop: '20px',
                  paddingTop: '16px',
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ fontSize: '12.5px', color: 'var(--ink-muted)', marginBottom: '6px' }}>
                  Have questions?
                </div>
                <a
                  href="mailto:team.glorzen@gmail.com"
                  className="editorial-link"
                  style={{
                    fontSize: '13px',
                    color: 'var(--ink-white)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontWeight: 600,
                  }}
                >
                  <Mail size={13} />
                  <span>team.glorzen@gmail.com</span>
                </a>
              </div>
            </aside>

            {/* Sections Stream */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
              {SECTIONS.map((sec) => {
                const Icon = sec.icon
                return (
                  <article
                    key={sec.id}
                    id={sec.id}
                    className="editorial-card"
                    style={{
                      padding: 'clamp(24px, 3vw, 34px)',
                      scrollMarginTop: '96px',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '14px',
                        marginBottom: '14px',
                      }}
                    >
                      <div
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '10px',
                          background: '#1c1c20',
                          border: '1px solid var(--border-regular)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--ink-bone)',
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={18} />
                      </div>
                      <h2
                        style={{
                          fontSize: 'clamp(19px, 2.2vw, 22px)',
                          fontWeight: 700,
                          color: 'var(--ink-white)',
                        }}
                      >
                        {sec.label}
                      </h2>
                    </div>

                    <p
                      style={{
                        fontSize: '15.5px',
                        lineHeight: 1.75,
                        color: 'var(--ink-secondary)',
                        marginBottom: sec.bullets ? '16px' : 0,
                      }}
                    >
                      {sec.body}
                    </p>

                    {sec.bullets && (
                      <ul
                        style={{
                          listStyle: 'none',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '10px',
                        }}
                      >
                        {sec.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '12px',
                              fontSize: '15px',
                              color: 'var(--ink-bone)',
                            }}
                          >
                            <span
                              style={{
                                width: '5px',
                                height: '5px',
                                borderRadius: '50%',
                                background: 'var(--ink-muted)',
                                flexShrink: 0,
                              }}
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                )
              })}

              {/* 11. Contact Us */}
              <article
                id="section-11"
                className="editorial-card"
                style={{
                  padding: 'clamp(24px, 3vw, 36px)',
                  scrollMarginTop: '96px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    marginBottom: '14px',
                  }}
                >
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      background: '#1c1c20',
                      border: '1px solid var(--border-regular)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--ink-bone)',
                      flexShrink: 0,
                    }}
                  >
                    <Mail size={18} />
                  </div>
                  <h2
                    style={{
                      fontSize: 'clamp(19px, 2.2vw, 22px)',
                      fontWeight: 700,
                      color: 'var(--ink-white)',
                    }}
                  >
                    11. Contact Us
                  </h2>
                </div>

                <p
                  style={{
                    fontSize: '15.5px',
                    lineHeight: 1.75,
                    color: 'var(--ink-secondary)',
                    marginBottom: '22px',
                  }}
                >
                  If you have any questions regarding this policy, please reach out to our support
                  team.
                </p>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '16px',
                    padding: '20px 22px',
                    borderRadius: '16px',
                    background: '#19191d',
                    border: '1px solid var(--border-regular)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '12px',
                        background: '#222227',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--ink-bone)',
                      }}
                    >
                      <Mail size={19} />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: '11.5px',
                          color: 'var(--ink-muted)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                        }}
                      >
                        Official Support Email
                      </div>
                      <a
                        href="mailto:team.glorzen@gmail.com"
                        id="privacy-contact-email-link"
                        style={{
                          fontSize: '16.5px',
                          fontWeight: 700,
                          color: 'var(--ink-white)',
                        }}
                      >
                        team.glorzen@gmail.com
                      </a>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      onClick={copyEmail}
                      id="privacy-copy-email-btn"
                      className="pill-btn pill-btn--outline"
                      style={{ minHeight: '40px', padding: '8px 16px', fontSize: '13px' }}
                    >
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copied ? 'Copied!' : 'Copy Email'}</span>
                    </button>
                    <a
                      href="mailto:team.glorzen@gmail.com"
                      className="pill-btn pill-btn--brand"
                      style={{ minHeight: '40px', padding: '8px 18px', fontSize: '13px' }}
                    >
                      <Mail size={14} />
                      <span>Send Email</span>
                    </a>
                  </div>
                </div>
              </article>

              <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '8px' }}>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="pill-btn pill-btn--outline"
                  style={{ minHeight: '40px', padding: '8px 18px', fontSize: '13px' }}
                >
                  <ArrowUp size={14} />
                  <span>Back to top</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        style={{
          borderTop: '1px solid var(--border-subtle)',
          backgroundColor: 'var(--bg-obsidian)',
          padding: '52px 0 38px',
        }}
      >
        <div className="container" style={{ textAlign: 'center' }}>
          <div
            className="editorial-card"
            style={{
              maxWidth: '640px',
              margin: '0 auto',
              padding: '28px 24px',
            }}
          >
            <div
              className="font-editorial"
              style={{
                fontSize: '28px',
                color: 'var(--ink-white)',
                letterSpacing: '0.02em',
                marginBottom: '6px',
              }}
            >
              GLORZEN
            </div>
            <div
              style={{
                fontSize: '14.5px',
                color: 'var(--ink-bone)',
                fontWeight: 600,
                marginBottom: '6px',
              }}
            >
              Privacy &amp; Safety &bull; Native Legal Document
            </div>
            <div style={{ fontSize: '13px', color: 'var(--ink-muted)' }}>
              Last updated August 07, 2026
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '20px',
              marginTop: '28px',
              fontSize: '13.5px',
              color: 'var(--ink-muted)',
            }}
          >
            <Link to="/" className="editorial-link">
              Home
            </Link>
            <span>&bull;</span>
            <Link to="/developer" className="editorial-link">
              Meet the Developer
            </Link>
            <span>&bull;</span>
            <a href="mailto:team.glorzen@gmail.com" className="editorial-link">
              team.glorzen@gmail.com
            </a>
            <span>&bull;</span>
            <span>&copy; 2026 Glorzen. All rights reserved.</span>
          </div>
        </div>
      </footer>

      <style>{`
        @media (max-width: 920px) {
          .privacy-layout-grid {
            grid-template-columns: 1fr !important;
          }
          .privacy-sidebar {
            display: none !important;
          }
          .mobile-toc-bar {
            display: flex !important;
          }
        }
        @media (max-width: 600px) {
          .privacy-doc-badge {
            display: none !important;
          }
        }
      `}</style>
    </div>
  )
}
