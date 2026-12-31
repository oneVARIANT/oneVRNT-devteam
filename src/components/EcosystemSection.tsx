import { BOUNDARY_STATEMENT, ECOSYSTEM_ENTITIES } from '../data/ecosystem';
import { GlobeIcon, UsersIcon } from './Icons';

export function EcosystemSection() {
  return (
    <section id="ecosystem" className="section section-bordered anchored-section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="mono-tag">ORGANIZATIONAL ARCHITECTURE</span>
            <h2 className="display-title section-title">
              Under oneVRNT, Built Independently
            </h2>
            <p className="section-subtitle">{BOUNDARY_STATEMENT}</p>
          </div>
        </div>

        <div className="grid-2">
          {ECOSYSTEM_ENTITIES.map((entity) => {
            const isDivision = entity.id === 'division';
            return (
              <article
                key={entity.id}
                className={`card entity-card liquid-glass ios-spring ${isDivision ? 'entity-card-parent' : ''}`}
                style={{ borderRadius: 26 }}
              >
                <div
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
                        width: 40,
                        height: 40,
                        borderRadius: 12,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: isDivision
                          ? 'rgba(94, 92, 230, 0.18)'
                          : 'rgba(10, 132, 255, 0.16)',
                        color: isDivision ? '#818cf8' : 'var(--accent)',
                        flexShrink: 0,
                      }}
                    >
                      {isDivision ? <UsersIcon size={20} /> : <GlobeIcon />}
                    </span>
                    <div>
                      <span
                        className={`ios-badge status-pill ${isDivision ? 'status-pill-accent' : ''}`}
                      >
                        {entity.tierLabel}
                      </span>
                    </div>
                  </div>
                  <span className="mono-muted">
                    EST. {entity.established} · {entity.location}
                  </span>
                </div>

                <div>
                  <h3 className="display-title" style={{ fontSize: '1.35rem' }}>
                    {entity.name}
                  </h3>
                  <div className="mono-tag" style={{ marginTop: 4 }}>
                    {entity.subtitle}
                  </div>
                </div>

                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                  {entity.summary}
                </p>

                <div className="ios-grouped-list" style={{ margin: 0, marginTop: 'auto' }}>
                  {entity.attributes.map((attr) => (
                    <div
                      key={attr}
                      className="ios-grouped-row"
                      style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}
                    >
                      {attr}
                    </div>
                  ))}
                  <div
                    className="ios-grouped-row"
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      gap: 8,
                    }}
                  >
                    <span className="mono-muted">PRIMARY MISSION</span>
                    <span className="mono-tag" style={{ color: 'var(--text-primary)' }}>
                      {entity.focus}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
