/**
 * Primary navigation sections.
 * Every entry maps 1:1 to a rendered `<section id={...}>` in the DOM.
 */

export type SectionId =
  | 'home'
  | 'ecosystem'
  | 'team'
  | 'accomplishments'
  | 'about'
  | 'contact';

export interface NavSection {
  readonly id: SectionId;
  readonly label: string;
  readonly href: `#${SectionId}`;
}

export const NAV_SECTIONS: readonly NavSection[] = [
  { id: 'home', label: 'Overview', href: '#home' },
  { id: 'ecosystem', label: 'Ecosystem', href: '#ecosystem' },
  { id: 'team', label: 'Team', href: '#team' },
  { id: 'accomplishments', label: 'Accomplishments', href: '#accomplishments' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];
