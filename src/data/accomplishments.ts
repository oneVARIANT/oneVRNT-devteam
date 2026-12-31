import type { TeamMemberId } from './team';

/**
 * oneVRNT Dev — Team Accomplishments & Projects.
 *
 * HOW TO UPDATE ACCOMPLISHMENTS:
 * 1. Edit existing entries or append new objects to `ACCOMPLISHMENTS`.
 * 2. Keep `contributors` matched to member IDs from `src/data/team.ts`
 *    (`'founder' | 'darl' | 'zeke' | 'gab'`).
 * 3. Only set `url` when a live repository or public demo link exists; omit
 *    `url` for internal milestones or work-in-progress entries.
 * 4. Change `isPlaceholder` to `false` once finalized.
 */

export type AccomplishmentCategory =
  | 'All'
  | 'Organization Milestones'
  | 'Researches'
  | 'Hackathons';

export type AccomplishmentStatus =
  | 'Shipped'
  | 'Published'
  | 'Active'
  | 'In Progress'
  | 'Milestone';

export interface Accomplishment {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly category: Exclude<AccomplishmentCategory, 'All'>;
  readonly status: AccomplishmentStatus;
  readonly year: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly techStack: readonly string[];
  readonly contributors: readonly TeamMemberId[];
  /** Set to `false` once real project details replace this structured placeholder. */
  readonly isPlaceholder: boolean;
  readonly url?: string;
}

export const ACCOMPLISHMENT_CATEGORIES: readonly AccomplishmentCategory[] = [
  'All',
  'Organization Milestones',
  'Researches',
  'Hackathons',
];

export const ACCOMPLISHMENTS: readonly Accomplishment[] = [
  {
    id: 'org-parent-structure',
    code: 'ORG-01',
    title: 'Forming oneVRNT Dev Under the oneVRNT Organization',
    category: 'Organization Milestones',
    status: 'Milestone',
    year: '2026',
    summary:
      'Formalized the four-friend engineering collective—originally initiated by Hezekiah Christal Dionisio during their first hackathon and structured into one formal group by Kyle A. Acuña—as oneVRNT Dev under oneVRNT (VARIANT Community).',
    highlights: [
      'Defined clear separation between independent software builds and oneVRNT creator operations',
      'Unified the hackathon-born 4-friend developer collective into a formal group beneath the main oneVRNT organization',
    ],
    techStack: ['Org Architecture', 'Brand Systems', 'Operations'],
    contributors: ['zeke', 'founder', 'darl', 'gab'],
    isPlaceholder: false,
  },
  {
    id: 'org-bulsu-leadership',
    code: 'ORG-02',
    title: 'BulSU Tech Community Leadership & Certifications',
    category: 'Organization Milestones',
    status: 'Active',
    year: '2026',
    summary:
      'Shared student tech leadership and industry certifications across AWS Student Builder Group – BulSU, BulSU Microsoft Student Community, PyTorch PH Campus Labs BulSU, Edukasyon.ph, and n8n PH.',
    highlights: [
      'Leadership roles spanning AWS SBG – BulSU, BulSU MSC, PyTorch Campus Labs, Edukasyon.ph, and CURSOR Publication',
      'Earned certifications across AWS, Anthropic (CCAO-F), and TESDA',
    ],
    techStack: ['AWS', 'Anthropic CCAO-F', 'n8n PH', 'Community Leadership'],
    contributors: ['zeke', 'founder', 'darl', 'gab'],
    isPlaceholder: false,
  },
  {
    id: 'org-collective-portal',
    code: 'ORG-03',
    title: 'oneVRNT Dev Standalone Collective Platform',
    category: 'Organization Milestones',
    status: 'Shipped',
    year: '2026',
    summary:
      'Designed and shipped the official web presence for oneVRNT Dev under oneVRNT, showcasing the four-friend team, shared milestones, hackathons, and researches.',
    highlights: [
      'Unified showcase for team profiles, hackathons, researches, and organization milestones',
      'Clear presentation of the collective’s structure under the oneVRNT umbrella',
    ],
    techStack: ['React 19', 'TypeScript', 'Vite 8'],
    contributors: ['zeke', 'founder', 'darl', 'gab'],
    isPlaceholder: false,
  },
  {
    id: 'hck-escapture',
    code: 'HCK-01',
    title: 'Escapture — EdTek Con 2026 x Mission: LearnPossible2 AI Hackathon',
    category: 'Hackathons',
    status: 'Shipped',
    year: '2026',
    summary:
      'Where the team is started. Represented BulSU with Hezekiah Christal Dionisio, Kyle A. Acuña, Darl Shanen Floresca, and teammates, building a Facebook/Messenger web extension for documenting and reporting cyberbullying, online libel, and intimidation with a tamper-checked evidence vault.',
    highlights: [
      'Browser extension capturing structured cyberbullying and online libel evidence on Facebook and Messenger',
      'Tamper-checked evidence vault designed for safer victim documentation and reporting',
    ],
    techStack: ['Web Extension', 'TypeScript', 'AI Workflows'],
    contributors: ['zeke', 'founder', 'darl'],
    isPlaceholder: false,
  },
  {
    id: 'hck-escapture-v2',
    code: 'HCK-02',
    title: 'Escapture V2 — IoT Conference Philippines: Build Off Hackathon Pitching',
    category: 'Hackathons',
    status: 'Shipped',
    year: '2026',
    summary:
      'Presented Escapture V2 at IoT Conference Philippines: Build Off Hackathon Pitching. Expanding on the original Escapture built by Kyle, Zeke, and Darl, John Gabriel L. Gabon joined the roster to complete the four-member team.',
    highlights: [
      'Pitched the evolved Escapture V2 architecture at IoT Conference Philippines: Build Off Hackathon Pitching',
      'First hackathon entry uniting all four builders—Hezekiah, Kyle, Darl, and Gab—as one 4-member team',
    ],
    techStack: ['Web Extension', 'TypeScript', 'IoT / Pitching'],
    contributors: ['zeke', 'founder', 'darl', 'gab'],
    isPlaceholder: false,
  },
  {
    id: 'hck-raite-quiz-bee',
    code: 'HCK-03',
    title: 'RAITE 2026 Regional Quiz Bee — 1st Runner-Up',
    category: 'Hackathons',
    status: 'Milestone',
    year: '2026',
    summary:
      'Darl Shanen Floresca and teammate placed 2nd out of 25 colleges and universities across Region III at the RAITE 2026 Regional Quiz Bee.',
    highlights: [
      'Secured 1st Runner-Up finish competing against 25 Region III higher-education institutions',
      'Demonstrated strong computer science, networking, and systems fundamentals under timed pressure',
    ],
    techStack: ['CS Fundamentals', 'Systems', 'Competitive Tech'],
    contributors: ['darl'],
    isPlaceholder: false,
  },
  {
    id: 'res-puggle-teletriage',
    code: 'RES-01',
    title: 'Puggle — Offline-First Local AI Teletriage',
    category: 'Researches',
    status: 'Shipped',
    year: '2026',
    summary:
      'John Gabriel L. Gabon’s HCI & Platform Technology project using local on-device AI for privacy-focused pet symptom assessment without requiring cloud inference.',
    highlights: [
      'Offline-first architecture keeping pet health and symptom data strictly on-device',
      'Human-computer interaction design tailored for guided, accessible teletriage workflows',
    ],
    techStack: ['Local AI', 'TypeScript', 'HCI'],
    contributors: ['gab'],
    isPlaceholder: false,
  },
  {
    id: 'res-better-meycauayan',
    code: 'RES-02',
    title: 'BetterMeycauayan — Civic-Tech & Open Data Architecture',
    category: 'Researches',
    status: 'Shipped',
    year: '2026',
    summary:
      'Darl Shanen Floresca’s civic-tech platform making Meycauayan City public records, legislation, and procurement data accessible and searchable.',
    highlights: [
      'Structured open-data indexing for city ordinances, public records, and procurement notices',
      'Built for fast, transparent civic lookup with clean backend data pipelines',
    ],
    techStack: ['Backend APIs', 'PostgreSQL', 'Open Data'],
    contributors: ['darl'],
    isPlaceholder: false,
    url: 'https://bettermeycauayan.org/',
  },
  {
    id: 'res-automated-attendance',
    code: 'RES-03',
    title: 'Automated Attendance Checker for Faculty Staff and Student Officers',
    category: 'Researches',
    status: 'Published',
    year: '2026',
    summary:
      'Research proposal (Jan 2026) authored by Kyle Aringo Acuña addressing class attendance tracking overhead for faculty staff and student officers.',
    highlights: [
      'Research Proposal · Jan 2026 (Full-text on ResearchGate)',
      'Focused on streamlining attendance workflows during subject hours',
    ],
    techStack: ['Research Proposal', 'Information Systems', 'Attendance Automation'],
    contributors: ['founder'],
    isPlaceholder: false,
    url: 'https://www.researchgate.net/publication/399706584_Automated_Attendance_Checker_for_the_ease_of_both_Faculty_Staff_and_Student_Officers',
  },
  {
    id: 'res-bsit-influence',
    code: 'RES-04',
    title: 'Analyzing the Influence of First-Year Students in BS Information Technology',
    category: 'Researches',
    status: 'Published',
    year: '2025',
    summary:
      'Technical report (Apr 2025) by Kyle Aringo Acuña investigating enrollment influences and challenges faced by Filipino college students pursuing BS Information Technology.',
    highlights: [
      'Technical Report · Apr 2025 (Full-text on ResearchGate)',
      'Examines program choice and early-stage academic challenges in PH IT education',
    ],
    techStack: ['Technical Report', 'IT Education', 'Qualitative Research'],
    contributors: ['founder'],
    isPlaceholder: false,
    url: 'https://www.researchgate.net/publication/397638837_Analyzing_the_Influence_of_First-Year_Students_in_the_Bachelor_of_Science_in_Information_Technology',
  },
  {
    id: 'res-tiktok-study-habits',
    code: 'RES-05',
    title: 'Impact of TikTok Short-Form Videos on Study Habits of Grade 11 Students',
    category: 'Researches',
    status: 'Published',
    year: '2025',
    summary:
      'Technical report (Jan 2025) by Kyle Aringo Acuña, Paul Andrei C. Baconawa, and Vince D. Hernandez examining how TikTok short-form video usage affects study habits of ABE Malolos Grade 11 students.',
    highlights: [
      'Technical Report · Jan 2025 (Full-text on ResearchGate)',
      'Descriptive survey design analyzing short-form video usage frequency and study habits',
    ],
    techStack: ['Technical Report', 'Survey Research', 'Education'],
    contributors: ['founder'],
    isPlaceholder: false,
    url: 'https://www.researchgate.net/publication/397636469_The_Impact_of_TikTok_Short-form_Videos_on_Study_Habits_of_ABE_Malolos_Grade_11_Students',
  },
];
