import type { KeyboardEvent } from 'react';

export interface SegmentedControlOption<T extends string> {
  value: T;
  label: string;
  count?: number;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: readonly SegmentedControlOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
}) {
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (options.length === 0) return;

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const next = options[(index + 1) % options.length];
      onChange(next.value);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev = options[(index - 1 + options.length) % options.length];
      onChange(prev.value);
    }
  };

  return (
    <div className="ios-segmented-control" role="tablist" aria-label={ariaLabel}>
      {options.map((option, index) => {
        const isSelected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={isSelected}
            tabIndex={isSelected ? 0 : -1}
            className={`ios-segmented-tab${isSelected ? ' active is-active' : ''}`}
            data-active={isSelected ? 'true' : 'false'}
            onClick={() => onChange(option.value)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            <span className="ios-segmented-label">{option.label}</span>
            {typeof option.count === 'number' && (
              <span className="ios-segmented-count">{option.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
