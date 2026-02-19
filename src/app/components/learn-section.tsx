import { Download, ExternalLink } from 'lucide-react';
import { resources } from '../data/content';

export function LearnSection() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 pt-16 pb-12 md:pt-20 md:pb-16">
        <span className="section-label">LEARN</span>
        <h1
          className="text-foreground tracking-tight mt-3 mb-4"
          style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 700, lineHeight: 1.1 }}
        >
          Resources & Guides
        </h1>
        <p className="text-muted-foreground max-w-2xl text-sm" style={{ lineHeight: 1.7 }}>
          Free resources for engineers: question banks, curricula, cheat sheets, and practical guides. Everything I wish I had when learning.
        </p>
        <div className="accent-line mt-8" />
      </section>

      {/* Resources Grid */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 pb-24 md:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {resources.map((resource) => (
            <article
              key={resource.id}
              className="modern-card p-6 md:p-7 flex flex-col"
            >
              {/* Type badge */}
              <span
                className="status-badge self-start mb-4"
                style={{
                  background: resource.type === 'GitHub' ? 'rgba(61, 186, 162, 0.12)' : 'var(--secondary)',
                  color: resource.type === 'GitHub' ? 'var(--accent)' : 'var(--muted-foreground)',
                }}
              >
                {resource.type}
              </span>

              {/* Title + Description cluster */}
              <h2
                className="text-foreground mb-2.5"
                style={{ fontFamily: 'var(--font-mono)', fontSize: '1.125rem', fontWeight: 500, lineHeight: 1.35 }}
              >
                {resource.title}
              </h2>
              <p className="text-muted-foreground text-sm mb-6 flex-1" style={{ lineHeight: 1.75 }}>
                {resource.description}
              </p>

              <div className="mt-auto">
                {resource.downloadUrl && (
                  <a
                    href={resource.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition-all text-sm"
                    style={{ fontWeight: 500 }}
                  >
                    {resource.type === 'PDF' ? (
                      <>
                        <Download className="w-3.5 h-3.5 mr-1.5" />
                        Download PDF
                      </>
                    ) : (
                      <>
                        <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                        View Resource
                      </>
                    )}
                  </a>
                )}

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {resource.tags.map((tag) => (
                    <span key={tag} className="tag-pill">{tag}</span>
                  ))}
                </div>

                <div className="mt-4 text-xs text-muted-foreground" style={{ opacity: 0.6 }}>
                  Published {resource.date}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}