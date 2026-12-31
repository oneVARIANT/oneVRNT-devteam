/**
 * Organizational Model:
 * Clearly defines the relationship between oneVRNT (Main / Parent Organization)
 * and oneVRNT Dev (Independent Developer Collective operating under oneVRNT).
 */

export interface EcosystemEntity {
  readonly id: 'parent' | 'division';
  readonly tierLabel: string;
  readonly name: string;
  readonly subtitle: string;
  readonly established: string;
  readonly location: string;
  readonly focus: string;
  readonly summary: string;
  readonly attributes: readonly string[];
}

export interface EcosystemPrinciple {
  readonly code: string;
  readonly title: string;
  readonly body: string;
}

export const BOUNDARY_STATEMENT =
  'oneVRNT Dev operates under the main oneVRNT organization, but we are not channel or video support staff for oneVRNT. We are an independent collective of four friends building our own software, tools, and projects.';

export const ECOSYSTEM_ENTITIES: readonly EcosystemEntity[] = [
  {
    id: 'parent',
    tierLabel: 'MAIN / PARENT ORGANIZATION',
    name: 'oneVRNT (VARIANT Community)',
    subtitle: 'YouTube Content Creator & Gaming Collective',
    established: '2023',
    location: 'Philippines (PH)',
    focus: 'YouTube Variety, Gaming, IRL Challenges & Streams',
    summary:
      'A Philippines-based YouTube content creator and gaming friend group—originating from a 2023 gaming community and inspired by OfflineTV and Sidemen—serving as the main organization.',
    attributes: [
      'Main organization with its own independent creator & gaming roster',
      'Originated in 2023 from competitive gaming & Discord community roots',
      'Focuses on weekly YouTube variety content, gaming, and IRL challenges',
    ],
  },
  {
    id: 'division',
    tierLabel: 'UNDER ONEVRNT · INDEPENDENT COLLECTIVE',
    name: 'oneVRNT Dev',
    subtitle: 'Independent 4-Friend Engineering Collective',
    established: 'October 2026',
    location: 'Philippines',
    focus: 'Software, Tools, Systems & Independent Builds',
    summary:
      'A four-friend developer collective (Kyle A. Acuña, Darl Shanen Floresca, Hezekiah Christal Dionisio, and John Gabriel L. Gabon) operating under oneVRNT to build independent software, tools, and technical projects rather than serving as channel staff.',
    attributes: [
      '4-member builder team: Kyle A. Acuña, Darl Shanen Floresca, Hezekiah Christal Dionisio, John Gabriel L. Gabon',
      'Ships independent software, tools, infrastructure & experiments',
      'Operates autonomously under oneVRNT without functioning as channel support',
    ],
  },
];

export const PARENT_CHILD_PRINCIPLES: readonly EcosystemPrinciple[] = [
  {
    code: '01',
    title: 'Independent Engineering',
    body: 'Our four builders ship projects driven by engineering curiosity—developer tools, web apps, and experiments—not day-to-day video production support for oneVRNT.',
  },
  {
    code: '02',
    title: 'Under the oneVRNT Organization',
    body: 'oneVRNT is the main parent organization, while oneVRNT Dev operates under it as an autonomous builder collective with its own technical mission.',
  },
  {
    code: '03',
    title: 'Friendship-First Collective',
    body: 'Both branches share the same core belief from 2023 PH roots: small groups of friends building things together outlast isolated solo efforts.',
  },
];
