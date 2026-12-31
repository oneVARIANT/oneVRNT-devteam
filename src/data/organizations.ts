/**
 * Bulacan State University (BulSU) Organizations & Member Roles.
 *
 * HOW TO ADD 1:1 LOGOS LATER:
 * 1. Place the square (1:1) logo image in `public/homepage_assets/` (or similar).
 * 2. Set `logoUrl: resolveMediaUrl('homepage_assets/your-logo.png')` on the
 *    corresponding organization entry below.
 * 3. When `logoUrl` is undefined, the UI renders a 1:1 placeholder badge.
 */

import { resolveMediaUrl } from '../config/site';
import type { TeamMemberId } from './team';

export interface OrganizationMemberRole {
  readonly memberId: TeamMemberId;
  readonly name: string;
  readonly role: string;
}

export interface BulsuOrganization {
  readonly id: string;
  readonly name: string;
  readonly shortName: string;
  readonly monogram: string;
  readonly campus: string;
  readonly category: string;
  readonly accentGradient: string;
  /** Optional 1:1 square logo URL. Leave undefined to show the 1:1 placeholder. */
  readonly logoUrl?: string;
  readonly members: readonly OrganizationMemberRole[];
}

export const BULSU_ORGANIZATIONS: readonly BulsuOrganization[] = [
  {
    id: 'aws-sbg-bulsu',
    name: 'AWS Student Builder Group - BULSU',
    shortName: 'AWS SBG · BulSU',
    monogram: 'AWS',
    campus: 'Bulacan State University',
    category: 'Cloud & AI Community',
    accentGradient: 'linear-gradient(145deg, #ff9f0a 0%, #ff6b00 100%)',
    logoUrl: resolveMediaUrl('homepage_assets/aws_student_builder_group_bulsu_logo.jpg'),
    members: [
      {
        memberId: 'zeke',
        name: 'Hezekiah Christal Dionisio',
        role: 'Co-Lead',
      },
      {
        memberId: 'founder',
        name: 'Kyle Acuña',
        role: 'Associate Executive Secretary',
      },
      {
        memberId: 'darl',
        name: 'Darl Shanen Floresca',
        role: 'Ethics Officer',
      },
      {
        memberId: 'gab',
        name: 'John Gabriel Gabon',
        role: 'Skill Builder Associate',
      },
    ],
  },
  {
    id: 'bulsu-msc',
    name: 'BulSU Microsoft Student Community',
    shortName: 'BulSU MSC',
    monogram: 'MSC',
    campus: 'Bulacan State University',
    category: 'Tech & Student Dev',
    accentGradient: 'linear-gradient(145deg, #0a84ff 0%, #32ade6 100%)',
    logoUrl: resolveMediaUrl('homepage_assets/bulsumsc_logo.jpg'),
    members: [
      {
        memberId: 'zeke',
        name: 'Hezekiah Christal Dionisio',
        role: 'Director for Student Development',
      },
      {
        memberId: 'darl',
        name: 'Darl Shanen Floresca',
        role: 'Technical Support',
      },
      {
        memberId: 'founder',
        name: 'Kyle Acuña',
        role: 'Procurement Officer under Finance Committee',
      },
    ],
  },
  {
    id: 'cursor-publication',
    name: 'CURSOR Publication',
    shortName: 'CURSOR',
    monogram: 'CP',
    campus: 'Bulacan State University',
    category: 'Student Publication',
    accentGradient: 'linear-gradient(145deg, #bf5af2 0%, #ff375f 100%)',
    logoUrl: resolveMediaUrl('homepage_assets/cursor-publication-logo.jpg'),
    members: [
      {
        memberId: 'gab',
        name: 'John Gabriel Gabon',
        role: 'Editorial Board, Features and Lifestyle Editor',
      },
      {
        memberId: 'zeke',
        name: 'Hezekiah Christal Dionisio',
        role: 'Photojournalist',
      },
      {
        memberId: 'founder',
        name: 'Kyle Acuña',
        role: 'Photojournalist',
      },
    ],
  },
];
