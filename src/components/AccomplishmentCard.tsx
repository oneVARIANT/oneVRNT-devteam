import type { Accomplishment } from '../data/accomplishments';
import { ArrowUpRightIcon, ChevronRightIcon } from './Icons';

interface AccomplishmentCardProps {
  item: Accomplishment;
  onSelect: (item: Accomplishment) => void;
}

export function AccomplishmentCard({
  item,
  onSelect,
}: AccomplishmentCardProps) {
  const isHighlighted =
    item.status === 'Shipped' ||
    item.status === 'Published' ||
    item.status === 'Milestone';

  const builderCount = item.contributors.length;

  return (
    <article
      className="card accomplishment-card liquid-glass ios-spring"
      onClick={() => onSelect(item)}
      style={{ cursor: 'pointer' }}
    >
      <div className="accomplishment-top">
        <span className="mono-tag" style={{ color: 'var(--accent)' }}>
          {item.code}
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className={`status-pill ${isHighlighted ? 'status-pill-accent' : ''}`}>
            {item.status}
          </span>
          <span className="mono-muted">{item.year}</span>
        </div>
      </div>

      <h3 className="accomplishment-title">{item.title}</h3>
      <p
        className="accomplishment-summary"
        style={{
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}
      >
        {item.summary}
      </p>

      <div className="accomplishment-footer">
        <span className="role-chip">
          {builderCount} {builderCount === 1 ? 'Builder' : 'Builders'}
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          {item.url && (
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="social-link-pill"
              onClick={(event) => event.stopPropagation()}
            >
              View Build
              <ArrowUpRightIcon />
            </a>
          )}

          <button
            type="button"
            className="social-link-pill"
            onClick={(event) => {
              event.stopPropagation();
              onSelect(item);
            }}
            aria-label={`View details for ${item.title}`}
          >
            Details
            <ChevronRightIcon size={14} />
          </button>
        </div>
      </div>
    </article>
  );
}
