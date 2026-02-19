import { useState, useEffect, useCallback, useRef } from 'react';

// X (Twitter) icon
function XIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

// LinkedIn icon
function LinkedInIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

interface ShareSelectionProps {
  /** The article title, used as context for sharing */
  articleTitle: string;
  /** Container ref to scope the selection listener */
  containerRef: React.RefObject<HTMLElement | null>;
}

export function ShareSelection({ articleTitle, containerRef }: ShareSelectionProps) {
  const [show, setShow] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [selectedText, setSelectedText] = useState('');
  const toolbarRef = useRef<HTMLDivElement>(null);

  const checkSelection = useCallback(() => {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed || !selection.toString().trim()) {
      // Small delay to avoid flickering when clicking share buttons
      setTimeout(() => {
        const currentSel = window.getSelection();
        if (!currentSel || currentSel.isCollapsed || !currentSel.toString().trim()) {
          setShow(false);
        }
      }, 200);
      return;
    }

    const text = selection.toString().trim();
    if (text.length < 5) {
      setShow(false);
      return;
    }

    // Check if selection is within our container
    const container = containerRef.current;
    if (!container) return;

    const anchorNode = selection.anchorNode;
    if (!anchorNode || !container.contains(anchorNode)) {
      setShow(false);
      return;
    }

    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();

    setSelectedText(text);
    setPosition({
      x: rect.left + rect.width / 2,
      y: rect.top + window.scrollY - 10,
    });
    setShow(true);
  }, [containerRef]);

  useEffect(() => {
    document.addEventListener('mouseup', checkSelection);
    document.addEventListener('keyup', checkSelection);
    return () => {
      document.removeEventListener('mouseup', checkSelection);
      document.removeEventListener('keyup', checkSelection);
    };
  }, [checkSelection]);

  // Close when clicking outside the toolbar
  useEffect(() => {
    if (!show) return;
    const handleMouseDown = (e: MouseEvent) => {
      if (toolbarRef.current && !toolbarRef.current.contains(e.target as Node)) {
        // Don't immediately close — let mouseup handler decide
      }
    };
    document.addEventListener('mousedown', handleMouseDown);
    return () => document.removeEventListener('mousedown', handleMouseDown);
  }, [show]);

  const shareToX = () => {
    const quote = selectedText.length > 240
      ? selectedText.slice(0, 237) + '...'
      : selectedText;
    const text = `"${quote}"\n\n— ${articleTitle}`;
    const url = window.location.href;
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
      '_blank',
      'noopener,noreferrer,width=550,height=420'
    );
  };

  const shareToLinkedIn = () => {
    const url = window.location.href;
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      '_blank',
      'noopener,noreferrer,width=550,height=420'
    );
  };

  if (!show) return null;

  return (
    <div
      ref={toolbarRef}
      className="fixed z-[70] flex items-center gap-0.5 rounded-lg px-1.5 py-1.5 shadow-lg"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: 'translate(-50%, -100%)',
        background: 'var(--foreground)',
        border: '1px solid var(--border)',
      }}
    >
      {/* Quote label */}
      <span
        className="px-2 text-xs select-none"
        style={{
          color: 'var(--background)',
          fontFamily: 'var(--font-mono)',
          fontWeight: 500,
          opacity: 0.7,
          fontSize: '0.6875rem',
          letterSpacing: '0.03em',
        }}
      >
        Share
      </span>

      <div
        className="mx-0.5 h-4"
        style={{ width: '1px', background: 'var(--background)', opacity: 0.2 }}
      />

      <button
        onClick={shareToX}
        className="flex items-center justify-center w-7 h-7 rounded-md transition-opacity hover:opacity-70 cursor-pointer"
        style={{ color: 'var(--background)', background: 'transparent', border: 'none' }}
        title="Share on X"
        aria-label="Share selected text on X"
      >
        <XIcon size={14} />
      </button>

      <button
        onClick={shareToLinkedIn}
        className="flex items-center justify-center w-7 h-7 rounded-md transition-opacity hover:opacity-70 cursor-pointer"
        style={{ color: 'var(--background)', background: 'transparent', border: 'none' }}
        title="Share on LinkedIn"
        aria-label="Share selected text on LinkedIn"
      >
        <LinkedInIcon size={14} />
      </button>

      {/* Arrow */}
      <div
        className="absolute left-1/2 bottom-0"
        style={{
          transform: 'translate(-50%, 100%)',
          width: 0,
          height: 0,
          borderLeft: '5px solid transparent',
          borderRight: '5px solid transparent',
          borderTop: '5px solid var(--foreground)',
        }}
      />
    </div>
  );
}
