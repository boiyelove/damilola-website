import { useState, useEffect } from 'react';
import { Emblem } from './emblem';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [phase, setPhase] = useState<'spinning' | 'zooming' | 'done'>('spinning');

  useEffect(() => {
    const handleLoad = () => {
      setTimeout(() => {
        setPhase('zooming');
        setTimeout(() => {
          setPhase('done');
          onComplete();
        }, 800);
      }, 600);
    };

    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
      const fallback = setTimeout(handleLoad, 3000);
      return () => {
        window.removeEventListener('load', handleLoad);
        clearTimeout(fallback);
      };
    }
  }, [onComplete]);

  if (phase === 'done') return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center transition-opacity duration-500 ${
        phase === 'zooming' ? 'opacity-0' : 'opacity-100'
      }`}
      style={{ backgroundColor: 'var(--loading-bg)' }}
    >
      <div
        className={`transition-all duration-700 ease-out ${
          phase === 'zooming' ? 'scale-150 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        <div className="loading-emblem-spin">
          <Emblem size={140} />
        </div>
        <p
          className="text-center mt-5 tracking-[0.25em] uppercase text-muted-foreground"
          style={{
            fontSize: '10px',
            fontFamily: 'var(--font-body)',
            fontWeight: 500,
          }}
        >
          Loading
        </p>
      </div>
    </div>
  );
}
