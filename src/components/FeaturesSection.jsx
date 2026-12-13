import React from 'react'
import {
  HeartHandshake,
  Compass,
  MessageSquare,
  UserCheck,
  Users,
  ShieldCheck,
} from 'lucide-react'
import { ChapterHeader } from './EditorialPrimitives'

export default function FeaturesSection() {
  const features = [
    {
      icon: HeartHandshake,
      badge: 'Core Expression',
      title: 'Feels',
      tagline: 'Express what you feel.',
      description:
        'Share thoughts, writings, emotions, and personal reflections through Glorzen Feels—a format designed for depth over mindless clicks.',
    },
    {
      icon: Compass,
      badge: 'Intentional Discovery',
      title: 'Discover People',
      tagline: 'Find people worth connecting with.',
      description:
        'Discover thoughtful profiles and connect with people who share your philosophical perspective, passions, and emotional frequency.',
    },
    {
      icon: MessageSquare,
      badge: 'Direct Dialogue',
      title: 'Meaningful Conversations',
      tagline: 'Talk. Connect. Stay close.',
      description:
        'Built-in direct messaging and reflective comments designed for calm, distraction-free, and respectful communication with your inner circle.',
    },
    {
      icon: UserCheck,
      badge: 'Identity',
      title: 'Your Profile',
      tagline: 'Your identity. Your space.',
      description:
        'Create a quiet, minimalist profile that truly represents you—your curated Feels, favorite thoughts, and authentic character.',
    },
    {
      icon: Users,
      badge: 'Inner Circle',
      title: 'Follow & Connect',
      tagline: 'Build your circle.',
      description:
        'Follow writers, thinkers, and friends to receive updates from people you respect, completely free from algorithmic manipulation.',
    },
    {
      icon: ShieldCheck,
      badge: 'Safety First',
      title: 'Privacy & Control',
      tagline: 'Your space should stay yours.',
      description:
        'Granular controls over visibility, interactions, mute lists, and reporting to preserve a tranquil and secure personal sanctuary.',
    },
  ]

  return (
    <section id="features" className="chapter-section">
      <div className="container">
        <ChapterHeader
          label="PLATFORM ARCHITECTURE"
          compact={true}
          statementPrimary="More than just another social app."
          statementMuted="Intentionally built around human expression and genuine connection."
          body="Glorzen leaves behind the noise of engagement algorithms so every feature serves quiet discovery, thoughtful dialogue, and personal control."
        />

        <div
          style={{
            marginTop: '54px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '22px',
          }}
        >
          {features.map((feature) => {
            const IconComp = feature.icon
            return (
              <article
                key={feature.title}
                className="editorial-card"
                style={{
                  padding: '30px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '22px',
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
                      }}
                    >
                      <IconComp size={20} />
                    </div>
                    <span
                      style={{
                        fontSize: '11.5px',
                        fontWeight: 600,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        color: 'var(--ink-muted)',
                      }}
                    >
                      {feature.badge}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: '21px',
                      fontWeight: 700,
                      color: 'var(--ink-white)',
                      marginBottom: '6px',
                    }}
                  >
                    {feature.title}
                  </h3>
                  <div
                    style={{
                      fontSize: '14px',
                      fontWeight: 600,
                      color: 'var(--ink-bone)',
                      opacity: 0.85,
                      marginBottom: '12px',
                    }}
                  >
                    {feature.tagline}
                  </div>
                  <p
                    style={{
                      fontSize: '15px',
                      lineHeight: 1.65,
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {feature.description}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
