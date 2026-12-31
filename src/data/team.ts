/**
 * oneVRNT Dev — Core 4-Member Team Roster.
 *
 * HOW TO UPDATE PLACEHOLDERS:
 * 1. Replace `displayName`, `fullName`, `handle`, `role`, `focusAreas`, and `bio`
 *    for any member whose real details are ready.
 * 2. Add real URLs to `links` (`github`, `portfolio`, `x`) only when live—leave
 *    unconfigured keys omitted so the UI never renders dead links.
 * 3. Change `isPlaceholder` from `true` to `false` once that member's profile
 *    is finalized to hide the "PROFILE PLACEHOLDER" badge in the UI.
 */

import { resolveMediaUrl } from '../config/site';

export type TeamMemberId = 'founder' | 'darl' | 'zeke' | 'gab';

export interface TeamMemberLinks {
  readonly github?: string;
  readonly portfolio?: string;
  readonly linkedin?: string;
  readonly researchgate?: string;
  readonly x?: string;
}

export interface TeamMember {
  readonly id: TeamMemberId;
  readonly displayName: string;
  /** Explicit placeholder string until the member's full name is provided. */
  readonly fullName: string;
  readonly handle: string;
  readonly monogram: string;
  readonly avatarUrl?: string;
  readonly role: string;
  readonly focusAreas: readonly string[];
  readonly bio: string;
  /** Set to `false` once this member's placeholder details are replaced. */
  readonly isPlaceholder: boolean;
  readonly links: TeamMemberLinks;
}

export const TEAM_MEMBERS: readonly TeamMember[] = [
  {
    id: 'zeke',
    displayName: 'Hezekiah Christal Dionisio',
    fullName: 'Hezekiah Christal Dionisio',
    handle: '@zktal__',
    monogram: 'HD',
    avatarUrl: resolveMediaUrl('homepage_assets/HezekiahDionisio.png'),
    role: 'Founder · Researcher, BSIT',
    focusAreas: ['Research', 'AWS AI & ML', 'Community Leadership'],
    bio: 'Initiated the collective at their first hackathon. BulSU BSIT sophomore serving as AWS Student Builder Group – BulSU Co-Lead & ML/AI Co-Head, Technical Community Officer at Edukasyon.ph, BulSU MSC Director for Student Development, and CICT Representative at Junior Academic Research Enthusiast Society.',
    isPlaceholder: false,
    links: {
      linkedin: 'https://www.linkedin.com/in/hezekiah-dionisio-ab69a1340/',
    },
  },
  {
    id: 'founder',
    displayName: 'Kyle A. Acuña',
    fullName: 'Kyle A. Acuña',
    handle: '@giyugg',
    monogram: 'KA',
    avatarUrl: resolveMediaUrl('homepage_assets/KyleAcuna.avif'),
    role: 'AI Idea Developer, BSIS',
    focusAreas: ['Information Systems', 'AWS & Cloud', 'AI & Automation'],
    bio: 'Formalized and structured the team into one cohesive collective under the oneVRNT organization. BulSU BSIS sophomore, CEO & Founder of oneVARIANT, Associate Executive Secretary at AWS SBG – BulSU, QA Tester at BulSU MSC, and active across n8n PH & TPL Dev Dept.',
    isPlaceholder: false,
    links: {
      github: 'https://github.com/giyugg',
      portfolio: 'https://giyugg.org',
      linkedin: 'https://www.linkedin.com/in/kyleacunaxd/',
      researchgate: 'https://www.researchgate.net/profile/Kyle-Acuna',
    },
  },
  {
    id: 'darl',
    displayName: 'Darl Shanen Floresca',
    fullName: 'Darl Shanen Floresca',
    handle: '@dsflrsc',
    monogram: 'DF',
    avatarUrl: resolveMediaUrl('homepage_assets/DarlShanenFloresca.avif'),
    role: 'Back End Developer, BSIT',
    focusAreas: ['Backend & APIs', 'Cloud & DevOps', 'PostgreSQL & Docker'],
    bio: 'BulSU BSIT sophomore focused on backend, cloud, and DevOps. AWS re/Start Technical Community Officer at Edukasyon.ph, Skill Builder Chairperson at AWS SBG – BulSU, Anthropic CCAO-F certified, and creator of civic-tech platform BetterMeycauayan.',
    isPlaceholder: false,
    links: {
      github: 'https://github.com/shnflrsc',
      portfolio: 'https://bettermeycauayan.org/',
      linkedin: 'https://www.linkedin.com/in/darl-shanen-floresca/',
    },
  },
  {
    id: 'gab',
    displayName: 'John Gabriel L. Gabon',
    fullName: 'John Gabriel L. Gabon',
    handle: '@lxaplace',
    monogram: 'JG',
    avatarUrl: resolveMediaUrl('homepage_assets/JohnGabrielGabon.avif'),
    role: 'Front End Developer, BSIT',
    focusAreas: ['TypeScript & React', 'UI/UX & Figma', 'n8n & AI Workflows'],
    bio: 'BulSU BSIT student building full-stack TypeScript/React/Next.js apps and exploring Rust. Lead Web Developer & UI/UX Designer at AWS SBG – BulSU, Creative Designer at PyTorch PH Campus Labs BulSU, and Features & Lifestyle Editor at CURSOR Publication.',
    isPlaceholder: false,
    links: {
      linkedin: 'https://www.linkedin.com/in/gabrielgabon/',
    },
  },
];
