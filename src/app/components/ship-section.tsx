import { ExternalLink } from 'lucide-react';
import { ventures } from '../data/content';

export function ShipSection() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 pt-16 pb-12 md:pt-20 md:pb-16">
        <span className="section-label">SHIP</span>
        <h1
          className="text-foreground tracking-tight mt-3 mb-4"
          style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 700, lineHeight: 1.1 }}
        >
          Ventures & Products
        </h1>
        <p className="text-muted-foreground max-w-2xl text-sm" style={{ lineHeight: 1.7 }}>
          Products, ventures, and experiments I'm building. From registered companies to beta launches and waitlists.
        </p>
        <div className="accent-line mt-8" />
      </section>

      {/* Ventures Grid */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 pb-24 md:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {ventures.map((venture) => (
            <article
              key={venture.id}
              className="modern-card p-6 md:p-7 flex flex-col"
            >
              {/* Header cluster */}
              <div className="flex items-start justify-between mb-3">
                <h2
                  className="text-foreground tracking-tight"
                  style={{ fontFamily: 'var(--font-mono)', fontSize: '1.125rem', fontWeight: 500 }}
                >
                  {venture.title}
                </h2>
                <span
                  className="status-badge ml-3 flex-shrink-0"
                  style={{
                    background:
                      venture.status === 'Live'
                        ? 'rgba(61, 186, 162, 0.12)'
                        : venture.status === 'Beta'
                        ? 'rgba(142, 200, 232, 0.12)'
                        : venture.status === 'Waitlist'
                        ? 'rgba(224, 120, 72, 0.1)'
                        : 'var(--secondary)',
                    color:
                      venture.status === 'Live'
                        ? 'var(--accent)'
                        : venture.status === 'Beta'
                        ? 'var(--navy)'
                        : venture.status === 'Waitlist'
                        ? 'var(--sienna)'
                        : 'var(--muted-foreground)',
                  }}
                >
                  {venture.status}
                </span>
              </div>

              <p className="text-muted-foreground text-sm mb-5" style={{ lineHeight: 1.75 }}>
                {venture.description}
              </p>

              {/* Value Proposition */}
              <div className="bg-secondary rounded-lg p-4 mb-5" style={{ border: '1px solid var(--border)' }}>
                <h3 className="section-label mb-2" style={{ color: 'var(--muted-foreground)' }}>
                  Value Proposition
                </h3>
                <p className="text-sm text-muted-foreground" style={{ lineHeight: 1.7 }}>
                  {venture.valueProposition}
                </p>
              </div>

              <div className="mt-auto">
                {venture.url && (
                  <a
                    href={venture.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition-all text-sm"
                    style={{ fontWeight: 500 }}
                  >
                    {venture.status === 'Live' ? 'Visit Site' : 'Join Waitlist'}
                    <ExternalLink className="ml-2 w-3.5 h-3.5" />
                  </a>
                )}

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {venture.tags.map((tag) => (
                    <span key={tag} className="tag-pill">{tag}</span>
                  ))}
                </div>

                <div className="mt-4 text-xs text-muted-foreground" style={{ opacity: 0.6 }}>
                  Launched {venture.date}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}