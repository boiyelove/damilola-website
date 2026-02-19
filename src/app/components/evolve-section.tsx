import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { journal } from '../data/content';

export function EvolveSection() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 pt-16 pb-12 md:pt-20 md:pb-16">
        <span className="section-label">EVOLVE</span>
        <h1
          className="text-foreground tracking-tight mt-3 mb-4"
          style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 700, lineHeight: 1.1 }}
        >
          Personal Journal
        </h1>
        <p className="text-muted-foreground max-w-2xl text-sm" style={{ lineHeight: 1.7 }}>
          Personal reflections, lessons learned, and honest stories about growth, failure, and resilience. Written in a more informal, conversational tone.
        </p>
        <div className="accent-line mt-8" />
      </section>

      {/* Journal Entries */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 pb-24 md:pb-32">
        <div className="space-y-0">
          {journal.map((entry, index) => (
            <article
              key={entry.id}
              className="py-10 first:pt-0"
              style={index < journal.length - 1 ? { borderBottom: '1px solid var(--border)' } : undefined}
            >
              <Link to={`/evolve/${entry.id}`} className="group block">
                {/* Meta cluster */}
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                  <time>{entry.date}</time>
                  <span className="opacity-30">|</span>
                  <span>{entry.readTime}</span>
                </div>

                {/* Title */}
                <h2
                  className="text-foreground mb-2.5 group-hover:text-accent transition-colors"
                  style={{ fontFamily: 'var(--font-mono)', fontSize: '1.375rem', fontWeight: 500, lineHeight: 1.35 }}
                >
                  {entry.title}
                </h2>

                {/* Excerpt */}
                <p className="text-muted-foreground text-sm mb-5 max-w-xl" style={{ lineHeight: 1.75 }}>
                  {entry.excerpt}
                </p>

                <span
                  className="inline-flex items-center text-sm text-muted-foreground group-hover:text-accent transition-all"
                  style={{ fontWeight: 500 }}
                >
                  Read Entry
                  <ArrowRight className="ml-1.5 w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>

              {/* Tags */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {entry.tags.map((tag) => (
                  <span key={tag} className="tag-pill">{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}