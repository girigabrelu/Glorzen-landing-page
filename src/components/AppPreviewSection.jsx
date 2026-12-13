import React, { useState } from 'react'
import { Layout, User, Users, MessageSquare, Search } from 'lucide-react'
import glorzenLogo from '../assets/glorzen-logo.png'
import {
  ChapterHeader,
  EditorialCreatorDeskArt,
  PhoneStatusBar,
  PhoneTabBar,
} from './EditorialPrimitives'

export default function AppPreviewSection() {
  const [activeTab, setActiveTab] = useState('feels')
  const [connectedUsers, setConnectedUsers] = useState({})

  const toggleConnect = (name) => {
    setConnectedUsers((prev) => ({ ...prev, [name]: !prev[name] }))
  }

  const tabs = [
    { id: 'feels', label: 'Feels Feed', icon: Layout },
    { id: 'profile', label: 'Profile Space', icon: User },
    { id: 'discover', label: 'People Discovery', icon: Users },
    { id: 'chat', label: 'Direct Chat', icon: MessageSquare },
  ]

  const followerPills = [
    { name: 'Ayesha', initial: 'A', tone: 'avatar-sage' },
    { name: 'Sam', initial: 'S', tone: 'avatar-grey' },
    { name: 'Riya', initial: 'R', tone: 'avatar-sage' },
    { name: 'Noah', initial: 'N', tone: 'avatar-grey' },
    { name: 'Zara', initial: 'Z', tone: 'avatar-sage' },
  ]

  return (
    <section id="showcase" className="chapter-section">
      <div className="container">
        <ChapterHeader
          label="PRODUCT SHOWCASE"
          statementPrimary="A simple, elegant space designed for authentic sharing."
          statementMuted="Explore Feels, create a post, and build meaningful connections with a growing community."
          body="From creating your first post to connecting with others, Glorzen keeps the experience calm, focused, and centered on you."
        />

        <div className="showcase-split-grid">
          {/* Prototype Large Profile Phone */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div className="phone-frame phone-frame--lg">
              <div className="phone-bezel">
                <div className="phone-screen">
                  <PhoneStatusBar dark={false} />

                  <div
                    style={{
                      flex: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      padding: '0 18px 12px',
                    }}
                  >
                    <div
                      style={{
                        marginTop: '14px',
                        flex: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        minHeight: '220px',
                      }}
                    >
                      <EditorialCreatorDeskArt />
                    </div>

                    <div
                      style={{
                        marginTop: '12px',
                        backgroundColor: 'var(--ground-paper)',
                        borderRadius: '16px',
                        padding: '10px 18px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-around',
                        textAlign: 'center',
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '15px', fontWeight: 700, color: '#111111' }}>
                          568
                        </div>
                        <div
                          style={{
                            fontSize: '10px',
                            color: '#6b7280',
                            letterSpacing: '0.06em',
                            textTransform: 'uppercase',
                          }}
                        >
                          FOLLOWERS
                        </div>
                      </div>
                      <div>
                        <div style={{ fontSize: '15px', fontWeight: 700, color: '#111111' }}>
                          312
                        </div>
                        <div
                          style={{
                            fontSize: '10px',
                            color: '#6b7280',
                            letterSpacing: '0.06em',
                            textTransform: 'uppercase',
                          }}
                        >
                          FOLLOWING
                        </div>
                      </div>
                    </div>

                    <div
                      style={{
                        marginTop: '12px',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: '8px',
                      }}
                    >
                      {followerPills.map((p) => (
                        <div
                          key={p.name}
                          style={{
                            backgroundColor: '#242428',
                            borderRadius: '22px',
                            padding: '5px 8px 5px 5px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '7px',
                            color: '#ffffff',
                            fontSize: '10px',
                          }}
                        >
                          <span
                            className={`avatar-circle ${p.tone}`}
                            style={{ width: '22px', height: '22px', fontSize: '10px' }}
                          >
                            {p.initial}
                          </span>
                          <span>{p.name}</span>
                        </div>
                      ))}
                      <div
                        style={{
                          backgroundColor: '#242428',
                          borderRadius: '22px',
                          padding: '5px 8px 5px 5px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '7px',
                          color: '#ffffff',
                          fontSize: '10px',
                        }}
                      >
                        <span
                          className="avatar-circle avatar-black"
                          style={{ width: '22px', height: '22px' }}
                        >
                          <svg
                            width="11"
                            height="11"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#ffffff"
                            strokeWidth="2"
                          >
                            <line x1="12" y1="5" x2="12" y2="19" />
                            <line x1="5" y1="12" x2="19" y2="12" />
                          </svg>
                        </span>
                        <span>More</span>
                      </div>
                    </div>
                  </div>

                  <PhoneTabBar active="profile" dark={false} />
                </div>
              </div>
            </div>
          </div>

          {/* Original Interactive Interface Preview Panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
            <div>
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--ink-muted)',
                }}
              >
                Interface Preview
              </span>
              <h3
                className="font-editorial"
                style={{
                  marginTop: '10px',
                  fontSize: 'clamp(28px, 3vw, 38px)',
                  lineHeight: 1.15,
                  color: 'var(--ink-white)',
                }}
              >
                Designed around you.
              </h3>
              <p style={{ marginTop: '10px', fontSize: '15.5px', color: 'var(--ink-secondary)' }}>
                Switch through the core spaces inside Glorzen—engineered for reflection, discovery,
                and calm one-on-one conversation.
              </p>
            </div>

            {/* Tab Switcher (Selected tab uses subtle accent border) */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }} role="tablist">
              {tabs.map((tab) => {
                const IconComp = tab.icon
                const isActive = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className="ui-action-btn"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 18px',
                      borderRadius: '9999px',
                      fontSize: '13.5px',
                      fontWeight: 600,
                      border: isActive
                        ? '1px solid transparent'
                        : '1px solid var(--border-regular)',
                      background: isActive ? 'var(--ground-paper)' : 'transparent',
                      color: isActive ? '#080808' : 'var(--ink-secondary)',
                      transition: 'background-color 180ms ease, color 180ms ease, border-color 180ms ease, transform 160ms ease, opacity 160ms ease',
                    }}
                  >
                    <IconComp
                      size={15}
                      style={{ color: isActive ? 'var(--brand-violet)' : 'inherit' }}
                    />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Active Tab Window */}
            <div
              className="editorial-card"
              style={{
                padding: '28px',
                minHeight: '340px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {activeTab === 'feels' && (
                <div style={{ width: '100%' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '18px',
                      paddingBottom: '12px',
                      borderBottom: '1px solid var(--border-subtle)',
                    }}
                  >
                    <h4 style={{ fontSize: '17px', fontWeight: 700, color: 'var(--ink-white)' }}>
                      Your Home Feed
                    </h4>
                    <span
                      style={{
                        fontSize: '11.5px',
                        fontWeight: 600,
                        color: 'var(--ink-muted)',
                        padding: '3px 10px',
                        borderRadius: '9999px',
                        border: '1px solid var(--border-regular)',
                      }}
                    >
                      Curated Chronologically
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div
                      style={{
                        background: '#19191d',
                        padding: '18px',
                        borderRadius: '14px',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginBottom: '8px',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div
                            style={{
                              width: '30px',
                              height: '30px',
                              borderRadius: '50%',
                              background: '#26262b',
                              color: 'var(--ink-bone)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontWeight: 700,
                              fontSize: '11px',
                            }}
                          >
                            MA
                          </div>
                          <div>
                            <span style={{ fontWeight: 600, color: 'var(--ink-white)', fontSize: '14px' }}>
                              Marcus Aurelius Fan
                            </span>
                            <span style={{ fontSize: '12px', color: 'var(--ink-muted)', marginLeft: '6px' }}>
                              @marcus_reflections
                            </span>
                          </div>
                        </div>
                        <span style={{ fontSize: '11.5px', color: 'var(--ink-subtle)' }}>24m ago</span>
                      </div>
                      <p style={{ color: 'var(--ink-bone)', fontSize: '14.5px', lineHeight: 1.55 }}>
                        &ldquo;You have power over your mind - not outside events. Realize this, and you will find inner peace.&rdquo;
                      </p>
                    </div>

                    <div
                      style={{
                        background: '#19191d',
                        padding: '18px',
                        borderRadius: '14px',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginBottom: '8px',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div
                            style={{
                              width: '30px',
                              height: '30px',
                              borderRadius: '50%',
                              background: '#26262b',
                              color: 'var(--ink-bone)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontWeight: 700,
                              fontSize: '11px',
                            }}
                          >
                            NL
                          </div>
                          <div>
                            <span style={{ fontWeight: 600, color: 'var(--ink-white)', fontSize: '14px' }}>
                              Nina Lin
                            </span>
                            <span style={{ fontSize: '12px', color: 'var(--ink-muted)', marginLeft: '6px' }}>
                              @nina_words
                            </span>
                          </div>
                        </div>
                        <span style={{ fontSize: '11.5px', color: 'var(--ink-subtle)' }}>2h ago</span>
                      </div>
                      <p style={{ color: 'var(--ink-bone)', fontSize: '14.5px', lineHeight: 1.55 }}>
                        &ldquo;The night sky doesn&apos;t explain itself to the stars; it simply creates a calm place for them to shine.&rdquo;
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'profile' && (
                <div style={{ width: '100%', maxWidth: '460px', textAlign: 'center' }}>
                  <img
                    src={glorzenLogo}
                    alt="Glorzen Profile Preview"
                    style={{
                      width: '72px',
                      height: '72px',
                      borderRadius: '18px',
                      objectFit: 'cover',
                      margin: '0 auto 14px',
                      border: '1px solid rgba(139, 92, 246, 0.38)',
                      boxShadow: '0 0 18px rgba(139, 92, 246, 0.18)',
                    }}
                  />
                  <h4 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--ink-white)' }}>
                    Your Custom Profile
                  </h4>
                  <p style={{ color: 'var(--ink-muted)', fontSize: '14px', margin: '4px 0 20px' }}>
                    @creator_mindset &bull; Writer, Thinker &amp; Dreamer
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-around',
                      background: '#19191d',
                      padding: '16px',
                      borderRadius: '14px',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '19px', fontWeight: 700, color: 'var(--ink-white)' }}>
                        128
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>Feels Shared</div>
                    </div>
                    <div style={{ width: '1px', background: 'var(--border-subtle)' }} />
                    <div>
                      <div style={{ fontSize: '19px', fontWeight: 700, color: 'var(--ink-white)' }}>
                        1.4k
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>Connections</div>
                    </div>
                    <div style={{ width: '1px', background: 'var(--border-subtle)' }} />
                    <div>
                      <div style={{ fontSize: '19px', fontWeight: 700, color: 'var(--ink-white)' }}>
                        98%
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>Resonance</div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'discover' && (
                <div style={{ width: '100%' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      background: '#19191d',
                      padding: '11px 14px',
                      borderRadius: '12px',
                      border: '1px solid var(--border-regular)',
                      marginBottom: '16px',
                    }}
                  >
                    <Search size={16} style={{ color: 'var(--ink-muted)' }} />
                    <input
                      type="text"
                      placeholder="Discover writers sharing thoughts on philosophy, literature, personal growth..."
                      readOnly
                      tabIndex={-1}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--ink-bone)',
                        width: '100%',
                        outline: 'none',
                        pointerEvents: 'none',
                        fontSize: '13.5px',
                      }}
                    />
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(165px, 1fr))',
                      gap: '12px',
                    }}
                  >
                    {[
                      { name: 'Dr. Sophia Vance', bio: 'Cognitive Science & Reflection' },
                      { name: "Liam O'Connor", bio: 'Poetry & Late Night Thoughts' },
                      { name: 'Amara Chen', bio: 'Minimalist Life & Architecture' },
                    ].map((user) => {
                      const isConnected = Boolean(connectedUsers[user.name])
                      return (
                        <div
                          key={user.name}
                          style={{
                            background: '#19191d',
                            padding: '14px',
                            borderRadius: '14px',
                            border: '1px solid var(--border-subtle)',
                          }}
                        >
                          <div style={{ fontWeight: 700, color: 'var(--ink-white)', fontSize: '14px' }}>
                            {user.name}
                          </div>
                          <div
                            style={{
                              fontSize: '12.5px',
                              color: 'var(--ink-muted)',
                              margin: '4px 0 12px',
                            }}
                          >
                            {user.bio}
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleConnect(user.name)}
                            className={`pill-btn ${isConnected ? '' : 'pill-btn--outline'}`}
                            style={{ width: '100%', minHeight: '34px', padding: '6px 12px', fontSize: '12.5px' }}
                          >
                            {isConnected ? 'Connected' : 'Connect'}
                          </button>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {activeTab === 'chat' && (
                <div style={{ width: '100%' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      paddingBottom: '14px',
                      borderBottom: '1px solid var(--border-subtle)',
                      marginBottom: '16px',
                    }}
                  >
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        background: '#26262b',
                        color: 'var(--ink-bone)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700,
                        fontSize: '13px',
                      }}
                    >
                      SC
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, color: 'var(--ink-white)', fontSize: '14.5px' }}>
                        Sarah Connor
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--ink-muted)', fontWeight: 600 }}>
                        Active in circle
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div
                      style={{
                        alignSelf: 'flex-start',
                        background: '#1f1f23',
                        padding: '12px 16px',
                        borderRadius: '14px 14px 14px 4px',
                        maxWidth: '84%',
                        fontSize: '14px',
                        color: 'var(--ink-bone)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      I really resonated with your Feel about finding quiet moments in chaotic days.
                    </div>
                    <div
                      style={{
                        alignSelf: 'flex-end',
                        background: 'var(--ground-paper)',
                        padding: '12px 16px',
                        borderRadius: '14px 14px 4px 14px',
                        maxWidth: '84%',
                        fontSize: '14px',
                        color: '#111111',
                        fontWeight: 500,
                      }}
                    >
                      Thank you! That means a lot. It took me a long time to learn to appreciate the
                      pause.
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .showcase-split-grid {
          margin-top: 64px;
          display: grid;
          grid-template-columns: minmax(300px, 380px) 1fr;
          gap: 56px;
          align-items: center;
        }
        @media (max-width: 980px) {
          .showcase-split-grid {
            grid-template-columns: 1fr;
            gap: 44px;
          }
        }
      `}</style>
    </section>
  )
}
