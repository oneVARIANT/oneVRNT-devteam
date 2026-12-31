import { useState, type KeyboardEvent } from 'react';
import {
  BULSU_ORGANIZATIONS,
  type BulsuOrganization,
} from '../data/organizations';
import type { TeamMemberId } from '../data/team';
import { ChevronRightIcon } from './Icons';

const MEMBER_DOT_COLORS: Record<TeamMemberId, string> = {
  zeke: '#0a84ff',
  founder: '#32ade6',
  darl: '#30d158',
  gab: '#bf5af2',
};

function OrgLogoSlot({ org }: { org: BulsuOrganization }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showLogoImg = Boolean(org.logoUrl) && !imgFailed;

  return (
    <div
      className="org-logo-box"
      style={
        showLogoImg
          ? undefined
          : {
              background: org.accentGradient,
            }
      }
      aria-label={
        showLogoImg
          ? `${org.name} logo`
          : `${org.name} 1:1 logo placeholder`
      }
    >
      {showLogoImg ? (
        <img
          src={org.logoUrl}
          alt={`${org.name} logo`}
          className="org-logo-img"
          loading="lazy"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div className="org-logo-placeholder">
          <span className="org-logo-monogram">{org.monogram}</span>
          <span className="org-logo-ratio-tag">1:1 LOGO</span>
        </div>
      )}
    </div>
  );
}

export function OrgCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = BULSU_ORGANIZATIONS.length;
  const currentOrg = BULSU_ORGANIZATIONS[activeIndex];

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    }
  };

  return (
    <div
      className="org-carousel-block"
      aria-roledescription="carousel"
      aria-label="Bulacan State University Organizations"
      onKeyDown={handleKeyDown}
    >
      <div className="org-carousel-header">
        <div>
          <span className="mono-tag">BULACAN STATE UNIVERSITY</span>
          <h3 className="display-title org-carousel-heading">
            Campus Organizations
          </h3>
          <p className="org-carousel-subheading">
            Student-led tech communities and campus publication where the four
            builders actively serve at BulSU.
          </p>
        </div>

        <div className="org-carousel-controls">
          <span className="status-pill" aria-live="polite">
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(total).padStart(2, '0')}
          </span>
          <div className="org-carousel-nav-btns">
            <button
              type="button"
              className="org-carousel-btn liquid-glass"
              onClick={goPrev}
              aria-label="Previous organization"
              title="Previous organization"
            >
              <span
                style={{
                  display: 'inline-flex',
                  transform: 'rotate(180deg)',
                }}
              >
                <ChevronRightIcon size={16} />
              </span>
            </button>
            <button
              type="button"
              className="org-carousel-btn liquid-glass"
              onClick={goNext}
              aria-label="Next organization"
              title="Next organization"
            >
              <ChevronRightIcon size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="org-carousel-viewport liquid-glass">
        <div
          className="org-carousel-track"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {BULSU_ORGANIZATIONS.map((org, index) => (
            <article
              key={org.id}
              className="org-carousel-slide"
              aria-hidden={index !== activeIndex}
            >
              <div className="org-slide-identity">
                <OrgLogoSlot org={org} />

                <div className="org-slide-meta">
                  <div className="org-slide-badges">
                    <span className="status-pill status-pill-accent">
                      {org.category}
                    </span>
                    <span className="mono-muted">{org.campus}</span>
                  </div>

                  <h4 className="display-title org-slide-title">{org.name}</h4>

                  <div className="org-slide-count mono-muted">
                    {String(org.members.length).padStart(2, '0')} ACTIVE{' '}
                    {org.members.length === 1 ? 'MEMBER' : 'MEMBERS'}
                  </div>
                </div>
              </div>

              <div className="org-slide-roster">
                <div className="mono-muted org-roster-label">
                  MEMBERS &amp; ROLES
                </div>
                <div className="ios-grouped-list org-roster-list">
                  {org.members.map((member) => (
                    <div
                      key={`${org.id}-${member.memberId}`}
                      className="ios-grouped-row org-roster-row"
                    >
                      <span className="org-roster-name">
                        <span
                          className="org-member-dot"
                          aria-hidden="true"
                          style={{
                            backgroundColor: MEMBER_DOT_COLORS[member.memberId],
                          }}
                        />
                        <span>{member.name}</span>
                      </span>
                      <span className="org-roster-role">{member.role}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div
        className="org-carousel-dots"
        role="tablist"
        aria-label="Select BulSU organization"
      >
        {BULSU_ORGANIZATIONS.map((org, index) => {
          const isSelected = index === activeIndex;
          return (
            <button
              key={org.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-label={`Show ${org.name}`}
              className={`org-carousel-pill${isSelected ? ' active' : ''}`}
              onClick={() => setActiveIndex(index)}
            >
              <span className="org-carousel-pill-dot" aria-hidden="true" />
              <span>{org.shortName}</span>
            </button>
          );
        })}
      </div>

      <span className="sr-only" aria-live="polite">
        Showing {currentOrg.name}
      </span>
    </div>
  );
}
