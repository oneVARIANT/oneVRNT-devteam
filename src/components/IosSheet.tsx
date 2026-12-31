import { useEffect, useId, type MouseEvent, type ReactNode } from 'react';
import { CloseIcon } from './Icons';

export interface IosSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function IosSheet({ open, onClose, title, subtitle, children }: IosSheetProps) {
  const titleId = useId();

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="ios-sheet-backdrop" onClick={handleBackdropClick}>
      <div
        className="ios-sheet liquid-glass-strong"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="ios-sheet-grabber" aria-hidden="true" />

        <div className="ios-sheet-header">
          <div style={{ minWidth: 0, flex: 1 }}>
            <h2 id={titleId} className="ios-sheet-title">
              {title}
            </h2>
            {subtitle && <p className="ios-sheet-subtitle">{subtitle}</p>}
          </div>
          <button
            type="button"
            className="ios-sheet-close"
            onClick={onClose}
            aria-label="Close sheet"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="ios-sheet-body">{children}</div>
      </div>
    </div>
  );
}
