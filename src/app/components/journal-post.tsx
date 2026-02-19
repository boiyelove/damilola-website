import { useParams, Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { useRef } from 'react';
import { journal } from '../data/content';
import { formatDate } from '../utils/format-date';
import { ListenButton } from './listen-button';
import { ReadingProgress } from './reading-progress';
import { ArticleProse } from './article-prose';
import { ShareSelection } from './share-selection';

export function JournalPost() {
  const { id } = useParams();
  const entry = journal.find((j) => j.id === id);
  const contentRef = useRef<HTMLDivElement>(null);

  if (!entry) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1
            className="text-foreground mb-4"
            style={{ fontFamily: 'var(--font-heading)', fontSize: '1.375rem', fontWeight: 600 }}
          >
            Journal Entry Not Found
          </h1>
          <Link to="/evolve" className="text-accent hover:underline text-sm">
            Back to Journal
          </Link>
        </div>
      </div>
    );
  }

  // Strip the first h1 from markdown content so we can render title in header
  const contentWithoutTitle = entry.content.replace(/^#\s+.+\n+/, '');

  return (
    <div className="min-h-screen">
      <ReadingProgress />
      <article className="max-w-3xl mx-auto px-6 sm:px-8 py-16 md:py-20">
        {/* Back Link */}
        <Link
          to="/evolve"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-accent mb-10 transition-colors"
          style={{ fontWeight: 500 }}
        >
          <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
          EVOLVE
        </Link>

        {/* Content area with subtle background */}
        <div
          className="rounded-xl px-6 sm:px-10 md:px-12 py-10 md:py-14"
          style={{
            background: 'var(--card)',
            border: '1px solid var(--border)',
          }}
        >
          {/* Header cluster: Title → Date → Tags → Listen */}
          <header className="mb-12">
            {/* Title */}
            <h1
              className="text-foreground mb-5 tracking-tight"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)',
                fontWeight: 600,
                lineHeight: 1.2,
              }}
            >
              {entry.title}
            </h1>

            {/* Date + Read time */}
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
              <time>{formatDate(entry.date)}</time>
              <span className="opacity-30">|</span>
              <span>{entry.readTime}</span>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              {entry.tags.map((tag) => (
                <span key={tag} className="tag-pill">{tag}</span>
              ))}
            </div>

            {/* Listen */}
            <ListenButton content={entry.content} />
          </header>

          {/* Content */}
          <div ref={contentRef}>
            <ArticleProse content={contentWithoutTitle} />
          </div>
        </div>

        {/* Share on selection */}
        <ShareSelection articleTitle={entry.title} containerRef={contentRef} />

        {/* Bottom nav */}
        <div className="mt-10 pt-8" style={{ borderTop: '1px solid var(--border)' }}>
          <Link
            to="/evolve"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-accent transition-colors"
            style={{ fontWeight: 500 }}
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
            More Journal Entries
          </Link>
        </div>
      </article>
    </div>
  );
}