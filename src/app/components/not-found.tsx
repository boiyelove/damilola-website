import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { Emblem } from './emblem';

export function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="text-center max-w-sm">
        <div className="mb-8 flex justify-center opacity-20">
          <Emblem size={80} />
        </div>
        <h1
          className="text-foreground mb-1"
          style={{ fontFamily: 'var(--font-heading)', fontSize: '4rem', fontWeight: 700, opacity: 0.08 }}
        >
          404
        </h1>
        <h2
          className="text-foreground mb-4"
          style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 600 }}
        >
          Page Not Found
        </h2>
        <p className="text-muted-foreground text-sm mb-10" style={{ lineHeight: 1.7 }}>
          Sorry, the page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition-all text-sm"
            style={{ fontWeight: 500 }}
          >
            Go Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg transition-all text-sm hover:bg-secondary"
            style={{
              border: '1px solid var(--border)',
              fontWeight: 500,
            }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
