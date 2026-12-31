import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config/site';
import { useTheme } from '../context/ThemeContext';
import { NAV_SECTIONS, type SectionId } from '../data/navigation';
import { BrandMark } from './BrandMark';
import {
  HomeIcon,
  InfoIcon,
  LayersIcon,
  MailIcon,
  MoonIcon,
  SunIcon,
  TrophyIcon,
  UsersIcon,
} from './Icons';

interface MobileTabItem {
  readonly id: SectionId;
  readonly label: string;
  readonly href: `#${SectionId}`;
  readonly Icon: typeof HomeIcon;
}

const MOBILE_TABS: readonly MobileTabItem[] = [
  { id: 'home', label: 'Home', href: '#home', Icon: HomeIcon },
  { id: 'ecosystem', label: 'Eco', href: '#ecosystem', Icon: LayersIcon },
  { id: 'team', label: 'Team', href: '#team', Icon: UsersIcon },
  { id: 'accomplishments', label: 'Work', href: '#accomplishments', Icon: TrophyIcon },
  { id: 'about', label: 'About', href: '#about', Icon: InfoIcon },
  { id: 'contact', label: 'Contact', href: '#contact', Icon: MailIcon },
];

function isSectionId(value: string): value is SectionId {
  return NAV_SECTIONS.some((section) => section.id === value);
}

function getHashSection(): SectionId | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const raw = window.location.hash.replace(/^#/, '');
  return isSectionId(raw) ? raw : null;
}

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<SectionId>(
    () => getHashSection() ?? 'home'
  );

  useEffect(() => {
    const handleHashChange = () => {
      const hashSection = getHashSection();
      if (hashSection) {
        setActiveSection(hashSection);
      }
    };

    let rafId = 0;

    const updateActiveFromScroll = () => {
      rafId = 0;
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;

      if (docHeight - scrollBottom <= 48) {
        setActiveSection('contact');
        return;
      }

      const referenceOffset = 140;
      let current: SectionId = NAV_SECTIONS[0].id;

      for (const section of NAV_SECTIONS) {
        const element = document.getElementById(section.id);
        if (!element) {
          continue;
        }
        const rect = element.getBoundingClientRect();
        if (rect.top <= referenceOffset) {
          current = section.id;
        }
      }

      setActiveSection(current);
    };

    const handleScroll = () => {
      if (rafId !== 0) {
        return;
      }
      rafId = window.requestAnimationFrame(updateActiveFromScroll);
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('scroll', handleScroll, { passive: true });
    updateActiveFromScroll();

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const isLight = theme === 'light';

  return (
    <>
      <header className="ios-nav-pill liquid-glass-strong">
        <div className="ios-nav-inner">
          <a
            href="#home"
            className="ios-brand-pill"
            aria-label="oneVRNT Dev Home"
            onClick={() => setActiveSection('home')}
          >
            <BrandMark size={32} />
            <span className="brand-text">
              <span className="brand-name">{SITE_CONFIG.name}</span>
              <span className="brand-sub">
                {SITE_CONFIG.shortBadge} · EST. {SITE_CONFIG.established}
              </span>
            </span>
          </a>

          <nav className="ios-nav-links" aria-label="Primary navigation">
            {NAV_SECTIONS.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <a
                  key={section.id}
                  href={section.href}
                  className={`ios-nav-link${isActive ? ' active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setActiveSection(section.id)}
                >
                  {section.label}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            className="ios-theme-toggle"
            onClick={toggleTheme}
            aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
            aria-pressed={isLight}
            title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {isLight ? <MoonIcon size={17} /> : <SunIcon size={17} />}
          </button>
        </div>
      </header>

      <nav
        className="ios-tab-bar liquid-glass-strong"
        aria-label="Mobile tab bar"
      >
        {MOBILE_TABS.map(({ id, label, href, Icon }) => {
          const isActive = activeSection === id;
          return (
            <a
              key={id}
              href={href}
              className={`ios-tab-item${isActive ? ' active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => setActiveSection(id)}
            >
              <Icon size={19} />
              <span className="ios-tab-label">{label}</span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
