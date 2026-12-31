const COLLECTIVE_PILLARS = [
  {
    code: '01',
    title: 'Friendship-First Building',
    body: 'oneVRNT Dev started because four friends wanted a shared home to brainstorm, ship real software, and learn together without agency bureaucracy.',
    gradient: 'linear-gradient(135deg, #0A84FF 0%, #5E5CE6 100%)',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    code: '02',
    title: 'Independent Scope',
    body: 'Every technical project we take on stands on its own merits—we are not an internal IT or editing desk for oneVRNT.',
    gradient: 'linear-gradient(135deg, #32ADE6 0%, #30D158 100%)',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
      </svg>
    ),
  },
  {
    code: '03',
    title: 'Parent-Org Stewardship',
    body: 'While oneVRNT thrives as a YouTube content creator and gaming collective, oneVRNT Dev anchors the broader ecosystem as its founding parent organization.',
    gradient: 'linear-gradient(135deg, #BF5AF2 0%, #5E5CE6 100%)',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
];

export function PhilosophySection() {
  return (
    <section id="about" className="section section-bordered anchored-section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="ios-badge mono-tag">HOW WE OPERATE</span>
            <h2 className="display-title section-title">Collective Philosophy</h2>
            <p className="section-subtitle">
              Built in the Philippines since 2023—combining high-trust friendship
              with deliberate engineering craft.
            </p>
          </div>
        </div>

        <div className="grid-3">
          {COLLECTIVE_PILLARS.map((pillar) => (
            <article
              key={pillar.code}
              className="liquid-glass ios-spring"
              style={{
                padding: 26,
                borderRadius: 24,
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    background: pillar.gradient,
                    color: '#ffffff',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 6px 16px rgba(0, 0, 0, 0.22)',
                    flexShrink: 0,
                  }}
                >
                  {pillar.icon}
                </span>

                <span
                  className="mono-tag"
                  style={{
                    padding: '4px 10px',
                    borderRadius: 999,
                    background: 'var(--accent-soft)',
                    color: 'var(--accent)',
                    fontWeight: 600,
                    fontSize: '0.72rem',
                  }}
                >
                  {pillar.code}
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <h3
                  className="display-title"
                  style={{
                    fontSize: '1.2rem',
                    letterSpacing: '-0.02em',
                    margin: 0,
                  }}
                >
                  {pillar.title}
                </h3>

                <p
                  style={{
                    margin: 0,
                    color: 'var(--text-secondary)',
                    fontSize: '0.9375rem',
                    lineHeight: 1.6,
                  }}
                >
                  {pillar.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
