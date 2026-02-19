import { useState, useRef, useEffect, type ReactNode } from 'react';
import { Info, X } from 'lucide-react';

interface DefinitionPopoverProps {
  term: ReactNode;
  definition: string;
}

export function DefinitionPopover({ term, definition }: DefinitionPopoverProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        ref.current &&
        !ref.current.contains(e.target as Node) &&
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  return (
    <span className="relative inline" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-0.5 cursor-pointer"
        style={{
          color: 'var(--accent)',
          textDecoration: 'underline',
          textDecorationStyle: 'dotted',
          textUnderlineOffset: '3px',
          textDecorationThickness: '1.5px',
          background: 'none',
          border: 'none',
          padding: 0,
          font: 'inherit',
          fontSize: 'inherit',
          lineHeight: 'inherit',
        }}
        aria-expanded={open}
      >
        {term}
        <Info
          className="inline-block flex-shrink-0"
          style={{ width: '0.8em', height: '0.8em', opacity: 0.6, verticalAlign: 'middle' }}
        />
      </button>

      {open && (
        <span
          ref={popoverRef}
          className="absolute z-50 bottom-full left-1/2 mb-2"
          style={{
            transform: 'translateX(-50%)',
            minWidth: '240px',
            maxWidth: '320px',
          }}
        >
          <span
            className="block rounded-lg p-4 text-sm shadow-lg"
            style={{
              background: 'var(--popover)',
              color: 'var(--popover-foreground)',
              border: '1px solid var(--border)',
              lineHeight: 1.65,
              fontFamily: 'var(--font-body)',
              fontSize: '0.8125rem',
              fontWeight: 400,
            }}
          >
            <span className="flex items-start justify-between gap-2">
              <span className="flex-1">{definition}</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex-shrink-0 mt-0.5 cursor-pointer"
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  color: 'var(--muted-foreground)',
                }}
              >
                <X style={{ width: '0.875rem', height: '0.875rem' }} />
              </button>
            </span>
          </span>
          {/* Arrow */}
          <span
            className="absolute left-1/2 top-full"
            style={{
              transform: 'translateX(-50%)',
              width: 0,
              height: 0,
              borderLeft: '6px solid transparent',
              borderRight: '6px solid transparent',
              borderTop: '6px solid var(--popover)',
            }}
          />
        </span>
      )}
    </span>
  );
}
