import React from 'react'
import { Link } from 'react-router-dom'
import {
  Shield,
  EyeOff,
  Lock,
  UserX,
  AlertTriangle,
  Sliders,
  FileText,
  ArrowRight,
} from 'lucide-react'
import { ChapterHeader } from './EditorialPrimitives'

export default function PrivacyTrust() {
  const privacyFeatures = [
    {
      icon: EyeOff,
      title: 'Privacy-Conscious Design',
      description:
        'Choose who can see your Feels. Keep thoughts personal, share strictly with close friends, or open them to the wider community.',
    },
    {
      icon: Sliders,
      title: 'Granular Interaction Control',
      description:
        'Control exactly who can reply to your writing, send direct message requests, or view your current active status.',
    },
    {
      icon: UserX,
      title: 'Direct Blocking & Muting',
      description:
        'Mute or block accounts without friction or notification. Your space remains peaceful and entirely under your command.',
    },
    {
      icon: AlertTriangle,
      title: 'Community Safety & Reporting',
      description:
        'Prompt inline reporting mechanisms ensure toxic behavior is swiftly flagged and reviewed by human moderators.',
    },
    {
      icon: Lock,
      title: 'Account Ownership',
      description:
        'Your data belongs strictly to you. Export your writings or delete your entire account anytime with a single click.',
    },
    {
      icon: Shield,
      title: 'Transparent Philosophy',
      description:
        'Built for genuine human expression, not surveillance-advertising tracking or addictive outrage loops.',
    },
  ]

  return (
    <section id="privacy" className="chapter-section">
      <div className="container">
        <ChapterHeader
          label="TRUST & SAFETY"
          compact={true}
          statementPrimary="Your expression. Your control."
          statementMuted="Complete authority over your privacy, safety, and personal boundaries."
          body="We believe a thoughtful social network must protect your peace of mind without hidden tracking or manipulative defaults."
        />

        <div
          style={{
            marginTop: '54px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '20px',
          }}
        >
          {privacyFeatures.map((item) => {
            const IconComp = item.icon
            return (
              <div
                key={item.title}
                className="editorial-card"
                style={{
                  padding: '26px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '16px',
                }}
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: '#1c1c20',
                    border: '1px solid var(--border-regular)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--ink-bone)',
                    flexShrink: 0,
                  }}
                >
                  <IconComp size={19} />
                </div>
                <div>
                  <h3
                    style={{
                      fontSize: '17px',
                      fontWeight: 700,
                      color: 'var(--ink-white)',
                      marginBottom: '6px',
                    }}
                  >
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '14.5px', color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                    {item.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Official Privacy Policy Callout */}
        <div
          className="editorial-card"
          style={{
            marginTop: '32px',
            padding: '26px 30px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '20px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', maxWidth: '680px' }}>
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: '#1c1c20',
                border: '1px solid var(--border-regular)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--ink-white)',
                flexShrink: 0,
              }}
            >
              <FileText size={20} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '16.5px', fontWeight: 700, color: 'var(--ink-white)' }}>
                  Official Privacy Policy
                </span>
                <span
                  style={{
                    fontSize: '11px',
                    padding: '3px 9px',
                    borderRadius: '9999px',
                    background: '#1c1c20',
                    color: 'var(--ink-secondary)',
                    border: '1px solid var(--border-regular)',
                    fontWeight: 600,
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                  }}
                >
                  Legally Compliant
                </span>
              </div>
              <p style={{ fontSize: '14.5px', color: 'var(--ink-secondary)', marginTop: '4px' }}>
                Learn how we handle data storage, security, account management, and transparency in
                detail.
              </p>
            </div>
          </div>

          <Link
            to="/privacy-policy"
            id="privacy-section-view-policy-btn"
            className="pill-btn"
          >
            <span>Read Full Policy</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}
