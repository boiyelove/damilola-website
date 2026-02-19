import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { caseStudies } from '../data/content';

export function BuildSection() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 pt-16 pb-12 md:pt-20 md:pb-16">
        <span className="section-label">BUILD</span>
        <h1
          className="text-foreground tracking-tight mt-3 mb-4"
          style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 700, lineHeight: 1.1 }}
        >
          Case Studies
        </h1>
        <p className="text-muted-foreground max-w-2xl text-sm" style={{ lineHeight: 1.7 }}>
          Deep technical dives into hard engineering problems. Architecture decisions, stack details, and lessons learned from production systems.
        </p>
        <div className="accent-line mt-8" />
      </section>

      {/* Case Studies List */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 pb-24 md:pb-32">
        <div className="space-y-6">
          {caseStudies.map((study) => (
            <article key={study.id} className="modern-card p-6 md:p-8">
              <Link to={`/build/${study.id}`} className="group block">
                {/* Meta cluster */}
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                  <time>{study.date}</time>
                  <span className="opacity-30">|</span>
                  <span>{study.readTime}</span>
                </div>

                {/* Title + Subtitle cluster */}
                <h2
                  className="text-foreground mb-1.5 group-hover:text-accent transition-colors"
                  style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', fontWeight: 500, lineHeight: 1.35 }}
                >
                  {study.title}
                </h2>
                <p className="text-muted-foreground text-sm mb-3" style={{ lineHeight: 1.6 }}>
                  {study.subtitle}
                </p>

                {/* Excerpt */}
                <p className="text-muted-foreground text-sm mb-5 max-w-xl" style={{ lineHeight: 1.75, opacity: 0.75 }}>
                  {study.excerpt}
                </p>

                <span
                  className="inline-flex items-center text-sm text-muted-foreground group-hover:text-accent transition-all"
                  style={{ fontWeight: 500 }}
                >
                  Read Case Study
                  <ArrowRight className="ml-1.5 w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>

              {/* Tech + Tags */}
              <div className="mt-6 pt-5" style={{ borderTop: '1px solid var(--border)' }}>
                <div className="flex flex-wrap gap-1.5">
                  {study.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2.5 py-1 rounded-md"
                      style={{
                        background: 'var(--sky)',
                        color: 'var(--accent)',
                        fontWeight: 500,
                        border: '1px solid var(--border)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                  {study.tags.map((tag) => (
                    <span key={tag} className="tag-pill">{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}