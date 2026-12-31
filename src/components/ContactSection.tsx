import { useState } from 'react';
import { SITE_CONFIG } from '../config/site';
import { ArrowUpRightIcon, CheckIcon, CopyIcon, MailIcon } from './Icons';

function SettingsChevron() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ color: 'var(--text-muted)', flexShrink: 0 }}
    >
      <polyline points="9 6 15 12 9 18" />
    </svg>
  );
}

function CollaborationIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function ContactSection() {
  const [copyStatus, setCopyStatus] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(SITE_CONFIG.contactEmail);
        setCopied(true);
        setCopyStatus(`Copied to clipboard: ${SITE_CONFIG.contactEmail}`);
        return;
      }
    } catch {
      // Clipboard API unavailable or permission denied; fall back gracefully.
    }

    setCopied(false);
    setCopyStatus(`Copy manually: ${SITE_CONFIG.contactEmail}`);
  };

  return (
    <section id="contact" className="section anchored-section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="ios-badge mono-tag">REACH THE COLLECTIVE</span>
            <h2 className="display-title section-title">Get in Touch</h2>
            <p className="section-subtitle">
              Interested in collaborating with our four-friend engineering
              collective under the {SITE_CONFIG.parentOrgName} organization? Reach us
              directly by email.
            </p>
          </div>
        </div>

        <div className="contact-grid" style={{ alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span
              className="mono-tag"
              style={{ paddingLeft: 14, color: 'var(--accent)' }}
            >
              DIRECT INBOX
            </span>

            <div className="ios-grouped-list liquid-glass">
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="ios-grouped-row"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 14,
                  textDecoration: 'none',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
                  <span
                    aria-hidden="true"
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      background: 'linear-gradient(135deg, #0A84FF 0%, #32ADE6 100%)',
                      color: '#ffffff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <MailIcon />
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontWeight: 600,
                        fontSize: '0.96rem',
                        color: 'var(--text-primary)',
                      }}
                    >
                      Email Kyle Acuña
                    </div>
                    <div
                      className="contact-email-display"
                      style={{ fontSize: '0.84rem', color: 'var(--accent)' }}
                    >
                      {SITE_CONFIG.contactEmail}
                    </div>
                  </div>
                </div>
                <span style={{ color: 'var(--text-muted)', flexShrink: 0 }}>
                  <ArrowUpRightIcon />
                </span>
              </a>

              <button
                type="button"
                className="ios-grouped-row"
                onClick={handleCopyEmail}
                aria-label="Copy Email"
                style={{
                  width: '100%',
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 14,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
                  <span
                    aria-hidden="true"
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      background: copied
                        ? 'linear-gradient(135deg, #30D158 0%, #34C759 100%)'
                        : 'linear-gradient(135deg, #5E5CE6 0%, #0A84FF 100%)',
                      color: '#ffffff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {copied ? <CheckIcon /> : <CopyIcon />}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontWeight: 600,
                        fontSize: '0.96rem',
                        color: 'var(--text-primary)',
                      }}
                    >
                      Copy Email
                    </div>
                    <div
                      className="copy-status"
                      role="status"
                      aria-live="polite"
                      style={{
                        fontSize: '0.82rem',
                        color: copyStatus ? 'var(--accent)' : 'var(--text-secondary)',
                      }}
                    >
                      {copyStatus || 'Copy address to clipboard'}
                    </div>
                  </div>
                </div>
                <SettingsChevron />
              </button>

              <div className="ios-grouped-row">
                <p
                  style={{
                    margin: 0,
                    color: 'var(--text-secondary)',
                    fontSize: '0.88rem',
                    lineHeight: 1.55,
                  }}
                >
                  For software collaborations, open-source builds, or collective
                  inquiries regarding {SITE_CONFIG.name} under {SITE_CONFIG.parentOrgName}.
                </p>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span className="mono-tag" style={{ paddingLeft: 14 }}>
              COLLECTIVE DETAILS
            </span>

            <div className="ios-grouped-list liquid-glass">
              <div
                className="ios-grouped-row"
                style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: 'linear-gradient(135deg, #BF5AF2 0%, #5E5CE6 100%)',
                    color: '#ffffff',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    marginTop: 2,
                  }}
                >
                  <CollaborationIcon />
                </span>
                <div style={{ minWidth: 0 }}>
                  <h3
                    className="display-title"
                    style={{ fontSize: '1.08rem', marginBottom: 6 }}
                  >
                    Open to Collaborations
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      color: 'var(--text-secondary)',
                      fontSize: '0.88rem',
                      lineHeight: 1.55,
                    }}
                  >
                    A four-friend engineering collective based in Bulacan, Central Luzon,
                    Philippines—building software, researches, and hackathon projects
                    together under {SITE_CONFIG.parentOrgName}.
                  </p>
                </div>
              </div>

              <div
                className="ios-grouped-row"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span
                    aria-hidden="true"
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 9,
                      background: 'linear-gradient(135deg, #32ADE6 0%, #30D158 100%)',
                      color: '#ffffff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <PinIcon />
                  </span>
                  <span style={{ fontWeight: 500, fontSize: '0.92rem' }}>Base</span>
                </div>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                  Bulacan, {SITE_CONFIG.location}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
