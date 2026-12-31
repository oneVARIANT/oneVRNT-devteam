import { SITE_CONFIG } from '../config/site';
import { BrandMark } from './BrandMark';
import { ArrowUpRightIcon, GlobeIcon, TrophyIcon } from './Icons';

export function HeroSection() {
  return (
    <section id="home" className="hero anchored-section">
      <div className="hero-backdrop-grid" aria-hidden="true" />
      <div className="container hero-grid">
        <div>
          <span className="section-label section-label-accent liquid-glass">
            <span className="section-label-dot" />
            UNDER ONEVRNT · INDEPENDENT COLLECTIVE
          </span>

          <h1
            className="display-title hero-title"
            style={{ letterSpacing: '-0.035em', lineHeight: 1.04 }}
          >
            FOUR FRIENDS
            <br />
            BUILDING TOGETHER.
          </h1>

          <p className="hero-desc">
            <strong>{SITE_CONFIG.name}</strong> is an independent developer
            collective of four friends operating{' '}
            <strong>under {SITE_CONFIG.parentOrgName}</strong>.
            We build software, tools, and technical experiments together on our
            own terms, rather than serving as support devs for the creator group.
          </p>

          <div className="hero-actions" style={{ gap: 10 }}>
            <a
              href="#team"
              className="ios-pill-btn ios-pill-btn-primary ios-spring"
              style={{ padding: '10px 18px', fontSize: '0.88rem' }}
            >
              Meet the 4 Builders
              <ArrowUpRightIcon />
            </a>
            <a
              href="#accomplishments"
              className="ios-pill-btn ios-pill-btn-glass ios-spring"
              style={{ padding: '10px 16px', fontSize: '0.88rem' }}
            >
              Accomplishments
            </a>
            <a
              href="#ecosystem"
              className="ios-pill-btn ios-pill-btn-glass ios-spring"
              style={{ padding: '10px 16px', fontSize: '0.88rem' }}
            >
              Org Structure
            </a>
          </div>

          <div
            className="hero-meta-strip liquid-glass"
            style={{
              marginTop: 24,
              padding: '14px 18px',
              borderRadius: 20,
              borderTop: undefined,
              gap: 20,
            }}
          >
            <div className="hero-meta-item">
              <span className="hero-meta-val">04</span>
              <span className="mono-tag">Independent Builders</span>
            </div>
            <div className="hero-meta-item">
              <span className="hero-meta-val">Est. {SITE_CONFIG.established}</span>
              <span className="mono-tag">Philippines (PH)</span>
            </div>
            <div className="hero-meta-item">
              <a
                href="https://bulsu.tools/"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-meta-val"
                style={{
                  textDecoration: 'underline',
                  textUnderlineOffset: '4px',
                  textDecorationColor: 'var(--accent-border)',
                }}
              >
                BulSU Tools ↗
              </a>
              <span className="mono-tag">Partner Community</span>
            </div>
          </div>
        </div>

        <aside
          className="hero-stage liquid-glass ios-spring"
          aria-label="Organizational architecture summary"
          style={{ borderRadius: 28, padding: 22, gap: 16 }}
        >
          <div className="hero-stage-header" style={{ paddingBottom: 14 }}>
            <div className="hero-crest-row" style={{ gap: 14 }}>
              <BrandMark size={52} />
              <div>
                <div className="brand-name" style={{ fontSize: '1.12rem' }}>
                  {SITE_CONFIG.name}
                </div>
                <div className="mono-tag" style={{ color: 'var(--accent)', marginTop: 2 }}>
                  UNDER {SITE_CONFIG.parentOrgName}
                </div>
              </div>
            </div>
            <span className="ios-badge status-pill status-pill-accent">
              EST. {SITE_CONFIG.established}
            </span>
          </div>

          <div className="ios-grouped-list" style={{ margin: 0 }}>
            <div
              className="ios-grouped-row"
              style={{ alignItems: 'flex-start', gap: 12, padding: '14px 16px' }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(10, 132, 255, 0.16)',
                  color: 'var(--accent)',
                  flexShrink: 0,
                  marginTop: 2,
                }}
              >
                <GlobeIcon />
              </span>
              <div style={{ minWidth: 0 }}>
                <div className="mono-tag" style={{ color: 'var(--accent)' }}>
                  PARENT ORGANIZATION
                </div>
                <div
                  className="display-title"
                  style={{ fontSize: '1.02rem', marginTop: 2 }}
                >
                  {SITE_CONFIG.parentOrgName}
                </div>
                <p
                  style={{
                    margin: '3px 0 0',
                    fontSize: '0.84rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.45,
                  }}
                >
                  Philippines-based YouTube content creator &amp; gaming collective.
                </p>
              </div>
            </div>

            <div
              className="ios-grouped-row"
              style={{ alignItems: 'flex-start', gap: 12, padding: '14px 16px' }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(48, 209, 88, 0.16)',
                  color: '#34d399',
                  flexShrink: 0,
                  marginTop: 2,
                }}
              >
                <TrophyIcon size={16} />
              </span>
              <div style={{ minWidth: 0 }}>
                <div className="mono-muted">CORE FOCUS · STUDIO</div>
                <div
                  className="display-title"
                  style={{ fontSize: '1.02rem', marginTop: 2 }}
                >
                  Independent Projects
                </div>
                <p
                  style={{
                    margin: '3px 0 0',
                    fontSize: '0.84rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.45,
                  }}
                >
                  Friend-group experiments, research &amp; developer utilities.
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
