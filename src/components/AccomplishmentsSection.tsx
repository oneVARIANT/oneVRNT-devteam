import { useMemo, useState } from 'react';
import {
  ACCOMPLISHMENT_CATEGORIES,
  ACCOMPLISHMENTS,
  type Accomplishment,
  type AccomplishmentCategory,
} from '../data/accomplishments';
import type { TeamMemberId } from '../data/team';
import { AccomplishmentCard } from './AccomplishmentCard';
import { ArrowUpRightIcon } from './Icons';
import { IosSheet } from './IosSheet';
import {
  SegmentedControl,
  type SegmentedControlOption,
} from './SegmentedControl';

const CONTRIBUTOR_LABELS: Record<TeamMemberId, string> = {
  founder: 'Kyle A. Acuña',
  darl: 'Darl Shanen Floresca',
  zeke: 'Hezekiah Christal Dionisio',
  gab: 'John Gabriel L. Gabon',
};

export function AccomplishmentsSection() {
  const [activeCategory, setActiveCategory] =
    useState<AccomplishmentCategory>('All');
  const [selectedItem, setSelectedItem] = useState<Accomplishment | null>(null);

  const categoryOptions = useMemo<readonly SegmentedControlOption<AccomplishmentCategory>[]>(
    () =>
      ACCOMPLISHMENT_CATEGORIES.map((category) => ({
        value: category,
        label: category,
        count:
          category === 'All'
            ? ACCOMPLISHMENTS.length
            : ACCOMPLISHMENTS.filter((item) => item.category === category).length,
      })),
    [],
  );

  const filteredItems =
    activeCategory === 'All'
      ? ACCOMPLISHMENTS
      : ACCOMPLISHMENTS.filter((item) => item.category === activeCategory);

  const isSelectedHighlighted =
    selectedItem !== null &&
    (selectedItem.status === 'Shipped' ||
      selectedItem.status === 'Published' ||
      selectedItem.status === 'Milestone');

  return (
    <section
      id="accomplishments"
      className="section section-bordered anchored-section"
    >
      <div className="container">
        <div className="section-header">
          <div>
            <span className="mono-tag">SHIPPED WORK &amp; MILESTONES</span>
            <h2 className="display-title section-title">
              Accomplishments &amp; Projects
            </h2>
            <p className="section-subtitle">
              What the four friends have shipped and structured together—spanning
              organization milestones, technical researches, and hackathon builds
              under oneVRNT.
            </p>
          </div>
        </div>

        <div className="filter-row">
          <SegmentedControl
            options={categoryOptions}
            value={activeCategory}
            onChange={setActiveCategory}
            ariaLabel="Filter accomplishments by category"
          />

          <div className="mono-muted">
            Showing {filteredItems.length} of {ACCOMPLISHMENTS.length}
          </div>
        </div>

        <div className="grid-2">
          {filteredItems.map((item) => (
            <AccomplishmentCard
              key={item.id}
              item={item}
              onSelect={setSelectedItem}
            />
          ))}
        </div>
      </div>

      <IosSheet
        open={selectedItem !== null}
        onClose={() => setSelectedItem(null)}
        title={selectedItem?.title ?? ''}
        subtitle={
          selectedItem
            ? `${selectedItem.code} · ${selectedItem.category} · ${selectedItem.year}`
            : undefined
        }
      >
        {selectedItem && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <span
                className={`status-pill ${isSelectedHighlighted ? 'status-pill-accent' : ''}`}
              >
                {selectedItem.status}
              </span>
              <span className="mono-muted">{selectedItem.category}</span>
              <span className="mono-muted">· {selectedItem.year}</span>
            </div>

            <div>
              <div className="mono-muted" style={{ marginBottom: 6 }}>
                OVERVIEW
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
                {selectedItem.summary}
              </p>
            </div>

            {selectedItem.highlights.length > 0 && (
              <div>
                <div className="mono-muted" style={{ marginBottom: 6 }}>
                  KEY HIGHLIGHTS
                </div>
                <ul className="accomplishment-highlights">
                  {selectedItem.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <div className="mono-muted" style={{ marginBottom: 8 }}>
                TAGS &amp; STACK
              </div>
              <div
                className="chip-row"
                aria-label={`${selectedItem.title} tech stack`}
              >
                {selectedItem.techStack.map((tech) => (
                  <span key={tech} className="role-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="mono-muted" style={{ marginBottom: 6 }}>
                BUILDERS
              </div>
              <div style={{ color: 'var(--text-primary)', fontSize: '0.92rem' }}>
                {selectedItem.contributors
                  .map((id) => CONTRIBUTOR_LABELS[id])
                  .join(' · ')}
              </div>
            </div>

            {selectedItem.url && (
              <div>
                <a
                  href={selectedItem.url}
                  target="_blank"
                  rel="noreferrer"
                  className="ios-pill-btn-primary"
                >
                  Open External Link
                  <ArrowUpRightIcon />
                </a>
              </div>
            )}
          </div>
        )}
      </IosSheet>
    </section>
  );
}
