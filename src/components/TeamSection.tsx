import { useState } from 'react';
import { TEAM_MEMBERS, type TeamMember, type TeamMemberId } from '../data/team';
import {
  ArrowUpRightIcon,
  GitHubIcon,
  GlobeIcon,
  LinkedInIcon,
  ResearchGateIcon,
  XIcon,
} from './Icons';
import { IosSheet } from './IosSheet';
import { OrgCarousel } from './OrgCarousel';
import { type MemberLinkEntry, TeamMemberCard } from './TeamMemberCard';

const AVATAR_GRADIENTS: Record<TeamMemberId, string> = {
  zeke: 'linear-gradient(145deg, #0a84ff 0%, #5e5ce6 100%)',
  founder: 'linear-gradient(145deg, #32ade6 0%, #007aff 100%)',
  darl: 'linear-gradient(145deg, #30d158 0%, #00c7be 100%)',
  gab: 'linear-gradient(145deg, #bf5af2 0%, #ff375f 100%)',
};

function getMemberLinks(member: TeamMember): MemberLinkEntry[] {
  return [
    member.links.github
      ? { label: 'GitHub', href: member.links.github, icon: <GitHubIcon /> }
      : null,
    member.links.portfolio
      ? { label: 'Portfolio', href: member.links.portfolio, icon: <GlobeIcon /> }
      : null,
    member.links.linkedin
      ? { label: 'LinkedIn', href: member.links.linkedin, icon: <LinkedInIcon /> }
      : null,
    member.links.researchgate
      ? {
          label: 'ResearchGate',
          href: member.links.researchgate,
          icon: <ResearchGateIcon />,
        }
      : null,
    member.links.x ? { label: 'X', href: member.links.x, icon: <XIcon /> } : null,
  ].filter((entry): entry is MemberLinkEntry => entry !== null);
}

export function TeamSection() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [failedSheetAvatarId, setFailedSheetAvatarId] =
    useState<TeamMemberId | null>(null);
  const selectedLinks = selectedMember ? getMemberLinks(selectedMember) : [];
  const showSheetAvatarImg =
    selectedMember !== null &&
    Boolean(selectedMember.avatarUrl) &&
    failedSheetAvatarId !== selectedMember.id;

  return (
    <section id="team" className="section section-bordered anchored-section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="mono-tag">THE 4-FRIEND COLLECTIVE</span>
            <h2 className="display-title section-title">The Four Builders</h2>
            <p className="section-subtitle">
              Hezekiah, Kyle, Darl, and Gabriel: Four friends building software and technical projects together.
            </p>
          </div>
          <span className="status-pill">04 CORE MEMBERS</span>
        </div>

        <div className="grid-4">
          {TEAM_MEMBERS.map((member) => (
            <TeamMemberCard
              key={member.id}
              member={member}
              avatarGradient={AVATAR_GRADIENTS[member.id]}
              links={getMemberLinks(member)}
              onSelect={setSelectedMember}
            />
          ))}
        </div>

        <OrgCarousel />
      </div>

      <IosSheet
        open={selectedMember !== null}
        onClose={() => setSelectedMember(null)}
        title={selectedMember?.displayName ?? ''}
        subtitle={
          selectedMember
            ? `${selectedMember.handle} · ${selectedMember.role}`
            : undefined
        }
      >
        {selectedMember && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="team-top">
              <div
                className="team-avatar ios-squircle-avatar"
                aria-hidden={!showSheetAvatarImg}
                style={{
                  background: AVATAR_GRADIENTS[selectedMember.id],
                  color: '#ffffff',
                  borderColor: 'rgba(255, 255, 255, 0.28)',
                  boxShadow:
                    'inset 0 1px 0 rgba(255, 255, 255, 0.35), 0 6px 16px rgba(0, 0, 0, 0.22)',
                }}
              >
                {showSheetAvatarImg ? (
                  <img
                    src={selectedMember.avatarUrl}
                    alt={selectedMember.displayName}
                    className="team-avatar-img"
                    loading="lazy"
                    onError={() => setFailedSheetAvatarId(selectedMember.id)}
                  />
                ) : (
                  selectedMember.monogram
                )}
              </div>
              <div style={{ minWidth: 0 }}>
                <span className="status-pill status-pill-accent">
                  {selectedMember.role}
                </span>
                <div className="team-handle" style={{ marginTop: 6 }}>
                  {selectedMember.handle}
                </div>
              </div>
            </div>

            <div>
              <div className="mono-muted" style={{ marginBottom: 6 }}>
                BIOGRAPHY
              </div>
              <p
                className="ios-sheet-bio"
                style={{
                  margin: 0,
                  color: 'var(--text-secondary)',
                  fontSize: '0.95rem',
                  lineHeight: 1.65,
                }}
              >
                {selectedMember.bio}
              </p>
            </div>

            <div>
              <div className="mono-muted" style={{ marginBottom: 8 }}>
                FOCUS AREAS
              </div>
              <div
                className="chip-row"
                aria-label={`${selectedMember.displayName} focus areas`}
              >
                {selectedMember.focusAreas.map((area) => (
                  <span key={area} className="role-chip">
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {selectedLinks.length > 0 && (
              <div>
                <div className="mono-muted" style={{ marginBottom: 8 }}>
                  EXTERNAL LINKS
                </div>
                <div className="ios-grouped-list">
                  {selectedLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="ios-grouped-row"
                    >
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 10,
                        }}
                      >
                        {link.icon}
                        <span>{link.label}</span>
                      </span>
                      <ArrowUpRightIcon />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </IosSheet>
    </section>
  );
}
