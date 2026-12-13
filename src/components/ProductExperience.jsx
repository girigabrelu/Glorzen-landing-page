import React from 'react'
import { UserPlus, Feather, HeartHandshake } from 'lucide-react'
import { ChapterHeader } from './EditorialPrimitives'

export default function ProductExperience() {
  const steps = [
    {
      number: '01',
      title: 'Create',
      tagline: 'Claim your handle and define your space.',
      description:
        'Set up your profile in moments. Choose your username, write a brief bio, and configure your personal privacy boundaries.',
      icon: UserPlus,
    },
    {
      number: '02',
      title: 'Express',
      tagline: 'Share your thoughts, feelings, and stories.',
      description:
        'Publish your thoughts as "Feels" with optional mood tags. No pressure to create video loops or perform for vanity metrics.',
      icon: Feather,
    },
    {
      number: '03',
      title: 'Connect',
      tagline: 'Discover people and build meaningful connections.',
      description:
        'Engage with people who genuinely resonate with your words. Build your circle and exchange thoughtful, sincere dialogue.',
      icon: HeartHandshake,
    },
  ]

  return (
    <section id="how-it-works" className="chapter-section chapter-section--obsidian">
      <div className="container">
        <ChapterHeader
          label="SIMPLE ONBOARDING"
          compact={true}
          statementPrimary="How Glorzen works."
          statementMuted="Three calm steps from quiet reflection to genuine connection."
          body="Experience a social space designed for human depth rather than algorithmic pressure."
        />

        <div
          style={{
            marginTop: '54px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '22px',
          }}
        >
          {steps.map((step, idx) => {
            const IconComp = step.icon
            return (
              <article
                key={step.number}
                className="editorial-card"
                style={{
                  padding: '32px',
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
                      marginBottom: '24px',
                    }}
                  >
                    <span
                      className="font-editorial"
                      style={{
                        fontSize: '40px',
                        lineHeight: 1,
                        color: 'rgba(255, 255, 255, 0.24)',
                      }}
                    >
                      {step.number}
                    </span>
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
                  </div>

                  <h3
                    style={{
                      fontSize: '22px',
                      fontWeight: 700,
                      color: 'var(--ink-white)',
                      marginBottom: '6px',
                    }}
                  >
                    {step.title}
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
                    {step.tagline}
                  </div>
                  <p
                    style={{
                      fontSize: '15px',
                      lineHeight: 1.65,
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {step.description}
                  </p>
                </div>

                <div
                  style={{
                    marginTop: '28px',
                    height: '2px',
                    width: '100%',
                    background: '#242428',
                    borderRadius: '2px',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      width: `${(idx + 1) * 33.33}%`,
                      background: 'var(--ink-bone)',
                      opacity: 0.7,
                    }}
                  />
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
