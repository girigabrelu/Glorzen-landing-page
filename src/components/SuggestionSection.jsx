import React, { useState } from 'react'
import { Send, AlertCircle, Check, Mail } from 'lucide-react'
import { ChapterHeader } from './EditorialPrimitives'

export default function SuggestionSection() {
  const [suggestion, setSuggestion] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [copied, setCopied] = useState(false)
  const recipientEmail = 'team.glorzen@gmail.com'

  const handleSendSuggestion = (e) => {
    e.preventDefault()

    const trimmed = suggestion.trim()
    if (!trimmed) {
      setErrorMessage('Please write your suggestion before submitting.')
      return
    }

    setErrorMessage('')

    const bodyTemplate = `Hello Glorzen Team,\n\nI have a suggestion for Glorzen:\n\n${trimmed}\n\nThank you,\nGlorzen Community Member`
    const subject = 'Glorzen Platform Suggestion'
    const mailtoUrl = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyTemplate)}`

    window.location.href = mailtoUrl
    setSuggestion('')
  }

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(recipientEmail)
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <section id="suggestion" className="chapter-section">
      <div className="container">
        <ChapterHeader
          label="COMMUNITY FEEDBACK"
          compact={true}
          statementPrimary="Your story deserves a place."
          statementMuted="Have an idea for Glorzen? Shape the platform with us."
          body="We are building Glorzen alongside our community. Share feature ideas, aesthetic thoughts, or questions directly with our core team."
        />

        <div
          className="editorial-card"
          style={{
            marginTop: '52px',
            maxWidth: '820px',
            padding: 'clamp(28px, 4vw, 44px)',
          }}
        >
          <form onSubmit={handleSendSuggestion}>
            <label
              htmlFor="glorzen-suggestion-input"
              style={{
                display: 'block',
                fontSize: '12.5px',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--ink-muted)',
                marginBottom: '12px',
              }}
            >
              Your Suggestion or Idea
            </label>

            <div style={{ marginBottom: '20px' }}>
              <textarea
                id="glorzen-suggestion-input"
                className="editorial-input"
                value={suggestion}
                onChange={(e) => {
                  setSuggestion(e.target.value)
                  if (errorMessage) setErrorMessage('')
                }}
                placeholder="What would make Glorzen more meaningful to you?..."
                rows={4}
                style={{
                  width: '100%',
                  padding: '16px 20px',
                  borderRadius: '16px',
                  background: '#0d0d0f',
                  border: errorMessage
                    ? '1.5px solid #ef4444'
                    : '1px solid var(--border-regular)',
                  color: 'var(--ink-white)',
                  fontSize: '15.5px',
                  lineHeight: 1.6,
                  outline: 'none',
                  resize: 'vertical',
                  transition: 'border-color 180ms ease',
                }}
              />

              {errorMessage && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: '#f87171',
                    fontSize: '13.5px',
                    fontWeight: 600,
                    marginTop: '8px',
                  }}
                >
                  <AlertCircle size={15} />
                  <span>{errorMessage}</span>
                </div>
              )}
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                flexWrap: 'wrap',
              }}
            >
              <button
                type="button"
                onClick={handleCopyEmail}
                className="pill-btn pill-btn--outline"
                style={{
                  minHeight: '42px',
                  padding: '9px 18px',
                  fontSize: '13.5px',
                  color: copied ? 'var(--ink-white)' : 'var(--ink-secondary)',
                  borderColor: copied ? 'var(--border-hover)' : 'var(--border-regular)',
                }}
              >
                {copied ? <Check size={15} /> : <Mail size={15} />}
                <span>{copied ? 'Copied to clipboard' : `Copy: ${recipientEmail}`}</span>
              </button>

              <button type="submit" className="pill-btn pill-btn--brand">
                <span>Send Suggestion</span>
                <Send size={15} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
