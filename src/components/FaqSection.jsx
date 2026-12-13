import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { ChapterHeader } from './EditorialPrimitives'

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0)

  const faqs = [
    {
      question: 'What is Glorzen?',
      answer:
        'Glorzen is a modern social platform focused on self-expression. It gives people a dedicated, calm space for sharing thoughts, feelings, writings, and building genuine human connections without the distraction of algorithmic feeds.',
    },
    {
      question: 'What are Feels?',
      answer:
        'Feels is Glorzen’s signature post format designed specifically for sharing thoughts, short prose, emotions, and personal reflections. Feels allow you to tag mood tones and connect with others on a deeper emotional wavelength.',
    },
    {
      question: 'Can I follow people?',
      answer:
        'Yes. Glorzen allows you to discover interesting writers and minds, follow their profiles, and stay updated with their latest Feels in your chronological home feed.',
    },
    {
      question: 'Can I communicate with other users?',
      answer:
        'Yes, Glorzen features built-in direct messaging and comment interactions designed for calm, respectful, and natural communication with your circle.',
    },
    {
      question: 'Is Glorzen free to use?',
      answer:
        'Yes, Glorzen is 100% free for individual users to create an account, customize their profile, publish Feels, and connect with the community.',
    },
  ]

  const toggleFaq = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }

  return (
    <section id="faq" className="chapter-section chapter-section--obsidian">
      <div className="container">
        <ChapterHeader
          label="FREQUENTLY ASKED QUESTIONS"
          compact={true}
          statementPrimary="Everything you need to know."
          statementMuted="About Glorzen, Feels, and getting started."
        />

        <div
          style={{
            marginTop: '52px',
            maxWidth: '860px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={faq.question}
                style={{
                  borderRadius: '18px',
                  overflow: 'hidden',
                  border: isOpen
                    ? '1px solid var(--border-hover)'
                    : '1px solid var(--border-subtle)',
                  background: isOpen ? 'var(--bg-surface-hover)' : 'var(--bg-surface)',
                  transition: 'border-color 200ms ease, background-color 200ms ease',
                }}
              >
                <button
                  type="button"
                  className="ui-action-btn"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={isOpen}
                  style={{
                    width: '100%',
                    padding: '22px 26px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    textAlign: 'left',
                    color: 'var(--ink-white)',
                    fontSize: '17.5px',
                    fontWeight: 600,
                    gap: '16px',
                    borderRadius: '18px',
                  }}
                >
                  <span>{faq.question}</span>
                  <span
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 220ms ease',
                      color: isOpen ? 'var(--brand-purple)' : 'var(--ink-muted)',
                      flexShrink: 0,
                      display: 'inline-flex',
                    }}
                  >
                    <ChevronDown size={19} />
                  </span>
                </button>

                {isOpen && (
                  <div
                    style={{
                      padding: '0 26px 24px',
                      color: 'var(--ink-secondary)',
                      fontSize: '15.5px',
                      lineHeight: 1.7,
                      borderTop: '1px solid var(--border-subtle)',
                      paddingTop: '16px',
                    }}
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
