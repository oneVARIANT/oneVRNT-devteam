import { SITE_CONFIG } from '../config/site';

export function Footer() {
  return (
    <footer className="footer ios-footer">
      <div className="container">
        <div className="ios-footer-divider" aria-hidden="true" />
        <div className="ios-footer-card liquid-glass">
          <div className="footer-inner">
            <div className="ios-footer-meta">
              <div className="ios-footer-heading-row">
                <div className="brand-name">
                  {SITE_CONFIG.name} · {SITE_CONFIG.orgRoleLabel}
                </div>
                <span className="ios-footer-status liquid-glass">
                  <span className="section-label-dot" aria-hidden="true" />
                  COLLECTIVE ACTIVE
                </span>
              </div>
            </div>

            <div className="mono-muted">
              Est. 2026 · Bulacan, PH
              {SITE_CONFIG.domainLabel ? ` · ${SITE_CONFIG.domainLabel}` : ''}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
