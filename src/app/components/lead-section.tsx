import { Video, FileText } from 'lucide-react';
import { impacts } from '../data/content';

export function LeadSection() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 pt-16 pb-12 md:pt-20 md:pb-16">
        <span className="section-label">LEAD</span>
        <h1
          className="text-foreground tracking-tight mt-3 mb-4"
          style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 700, lineHeight: 1.1 }}
        >
          Impact & Speaking
        </h1>
        <p className="text-muted-foreground max-w-2xl text-sm" style={{ lineHeight: 1.7 }}>
          Speaking engagements, mentorship programs, certifications, and community impact. Measuring influence through reach and outcomes.
        </p>
        <div className="accent-line mt-8" />
      </section>

      {/* Impact List */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 pb-24 md:pb-32">
        <div className="space-y-6">
          {impacts.map((impact) => (
            <article key={impact.id} className="modern-card p-6 md:p-8">
              {/* Type + Date cluster */}
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="status-badge"
                  style={{
                    background:
                      impact.type === 'Talk'
                        ? 'rgba(224, 120, 72, 0.1)'
                        : impact.type === 'Mentorship'
                        ? 'rgba(61, 186, 162, 0.12)'
                        : 'var(--secondary)',
                    color:
                      impact.type === 'Talk'
                        ? 'var(--sienna)'
                        : impact.type === 'Mentorship'
                        ? 'var(--accent)'
                        : 'var(--muted-foreground)',
                  }}
                >
                  {impact.type}
                </span>
                <time className="text-xs text-muted-foreground">{impact.date}</time>
              </div>

              {/* Title + Description cluster */}
              <h2
                className="text-foreground mb-2.5"
                style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', fontWeight: 500, lineHeight: 1.35 }}
              >
                {impact.title}
              </h2>
              <p className="text-muted-foreground text-sm mb-6 max-w-xl" style={{ lineHeight: 1.75 }}>
                {impact.description}
              </p>

              {/* Stats */}
              {impact.stats && impact.stats.length > 0 && (
                <div
                  className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6 bg-secondary rounded-lg p-4"
                  style={{ border: '1px solid var(--border)' }}
                >
                  {impact.stats.map((stat) => (
                    <div key={stat.label}>
                      <div
                        className="text-foreground"
                        style={{ fontFamily: 'var(--font-heading)', fontSize: '1.375rem', fontWeight: 700 }}
                      >
                        {stat.value}
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Links */}
              <div className="flex flex-wrap gap-2.5">
                {impact.videoUrl && (
                  <a
                    href={impact.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition-all text-sm"
                    style={{ fontWeight: 500 }}
                  >
                    <Video className="w-3.5 h-3.5 mr-1.5" />
                    Watch
                  </a>
                )}
                {impact.slidesUrl && (
                  <a
                    href={impact.slidesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 rounded-lg text-sm transition-all hover:bg-secondary"
                    style={{
                      border: '1px solid var(--border)',
                      fontWeight: 500,
                    }}
                  >
                    <FileText className="w-3.5 h-3.5 mr-1.5" />
                    Slides
                  </a>
                )}
              </div>

              {/* Tags */}
              <div className="mt-6 pt-5 flex flex-wrap gap-1.5" style={{ borderTop: '1px solid var(--border)' }}>
                {impact.tags.map((tag) => (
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