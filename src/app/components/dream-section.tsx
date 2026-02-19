import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { essays } from '../data/content';

export function DreamSection() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 pt-16 pb-12 md:pt-20 md:pb-16">
        <span className="section-label">DREAM</span>
        <h1
          className="text-foreground tracking-tight mt-3 mb-4"
          style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 700, lineHeight: 1.1 }}
        >
          Essays & Ideas
        </h1>
        <p className="text-muted-foreground max-w-2xl text-sm" style={{ lineHeight: 1.7 }}>
          On AI regulation, the African tech ecosystem, infrastructure governance, and the future of technology. Written when I have strong opinions that need structure.
        </p>
        <div className="accent-line mt-8" />
      </section>

      {/* Essays List */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 pb-24 md:pb-32">
        <div className="space-y-0">
          {essays.map((essay, index) => (
            <article
              key={essay.id}
              className="py-10 first:pt-0"
              style={index < essays.length - 1 ? { borderBottom: '1px solid var(--border)' } : undefined}
            >
              <Link to={`/dream/${essay.id}`} className="group block">
                {/* Meta cluster */}
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                  <time>{essay.date}</time>
                  <span className="opacity-30">|</span>
                  <span>{essay.readTime}</span>
                </div>

                {/* Title */}
                <h2
                  className="text-foreground mb-2.5 group-hover:text-accent transition-colors"
                  style={{ fontFamily: 'var(--font-mono)', fontSize: '1.375rem', fontWeight: 500, lineHeight: 1.35 }}
                >
                  {essay.title}
                </h2>

                {/* Excerpt */}
                <p className="text-muted-foreground text-sm mb-5 max-w-xl" style={{ lineHeight: 1.75 }}>
                  {essay.excerpt}
                </p>

                <span
                  className="inline-flex items-center text-sm text-muted-foreground group-hover:text-accent transition-all"
                  style={{ fontWeight: 500 }}
                >
                  Read Essay
                  <ArrowRight className="ml-1.5 w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>

              {/* Tags — separated */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {essay.tags.map((tag) => (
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