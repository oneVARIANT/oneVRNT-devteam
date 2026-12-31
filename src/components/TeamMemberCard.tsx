import { useState, type JSX } from 'react';
import type { TeamMember } from '../data/team';
import { ChevronRightIcon } from './Icons';

export interface MemberLinkEntry {
  label: string;
  href: string;
  icon: JSX.Element;
}

interface TeamMemberCardProps {
  member: TeamMember;
  avatarGradient: string;
  links: readonly MemberLinkEntry[];
  onSelect: (member: TeamMember) => void;
}

export function TeamMemberCard({
  member,
  avatarGradient,
  links,
  onSelect,
}: TeamMemberCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showAvatarImg = Boolean(member.avatarUrl) && !imgFailed;

  return (
    <article
      className="card team-card liquid-glass ios-spring"
      onClick={() => onSelect(member)}
      style={{ cursor: 'pointer' }}
    >
      <div className="team-top team-card-header">
        <div
          className="team-avatar ios-squircle-avatar"
          aria-hidden={!showAvatarImg}
          style={{
            background: avatarGradient,
            color: '#ffffff',
            borderColor: 'rgba(255, 255, 255, 0.28)',
            boxShadow:
              'inset 0 1px 0 rgba(255, 255, 255, 0.35), 0 6px 16px rgba(0, 0, 0, 0.22)',
          }}
        >
          {showAvatarImg ? (
            <img
              src={member.avatarUrl}
              alt={member.displayName}
              className="team-avatar-img"
              loading="lazy"
              onError={() => setImgFailed(true)}
            />
          ) : (
            member.monogram
          )}
        </div>
        <div style={{ minWidth: 0 }}>
          <h3 className="team-name">{member.displayName}</h3>
          <div className="team-handle">{member.handle}</div>
        </div>
      </div>

      <div>
        <span className="status-pill status-pill-accent">{member.role}</span>
      </div>

      <div
        className="chip-row team-focus-chips"
        aria-label={`${member.displayName} focus areas`}
      >
        {member.focusAreas.slice(0, 2).map((area) => (
          <span key={area} className="role-chip">
            {area}
          </span>
        ))}
      </div>

      <p className="team-bio">{member.bio}</p>

      <div className="team-card-footer">
        {links.length > 0 && (
          <div
            className="team-social-links"
            style={{ display: 'flex', flexWrap: 'nowrap', gap: 5 }}
          >
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="social-link-pill social-link-icon"
                aria-label={`${member.displayName} — ${link.label}`}
                title={link.label}
                onClick={(event) => event.stopPropagation()}
              >
                {link.icon}
              </a>
            ))}
          </div>
        )}

        <button
          type="button"
          className="social-link-pill team-view-profile-btn"
          style={{ whiteSpace: 'nowrap', flexShrink: 0 }}
          onClick={(event) => {
            event.stopPropagation();
            onSelect(member);
          }}
          aria-label={`View profile for ${member.displayName}`}
        >
          View Profile
          <ChevronRightIcon size={14} />
        </button>
      </div>
    </article>
  );
}
