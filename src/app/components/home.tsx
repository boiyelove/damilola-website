import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { essays, caseStudies, ventures, journal } from '../data/content';
import { Emblem } from './emblem';

export function Home() {
  const sections = [
    {
      name: 'DREAM',
      path: '/dream',
      description: 'Essays on AI Regulation, African Tech, and Cloud-Native architectures',
      items: essays.slice(0, 2),
      type: 'essay',
    },
    {
      name: 'BUILD',
      path: '/build',
      description: 'Deep dives into hard engineering problems and their solutions',
      items: caseStudies.slice(0, 2),
      type: 'case-study',
    },
    {
      name: 'SHIP',
      path: '/ship',
      description: "Products, ventures, and things I'm building",
      items: ventures.slice(0, 2),
      type: 'venture',
    },
    {
      name: 'EVOLVE',
      path: '/evolve',
      description: 'Personal reflections, lessons learned, and growth stories',
      items: journal.slice(0, 2),
      type: 'journal',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 pt-20 pb-24 md:pt-28 md:pb-32">
          <div className="max-w-2xl">
            <div className="mb-10 opacity-80">
              <Emblem size={52} />
            </div>

            <h1
              className="text-foreground mb-5 tracking-tight"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.75rem, 6vw, 4rem)',
                fontWeight: 700,
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
              }}
            >
              Damilola Afolabi
            </h1>
            <p
              className="text-muted-foreground mb-12 max-w-xl"
              style={{ fontSize: '1.125rem', lineHeight: 1.7 }}
            >
              Senior Technical Lead building cloud-native and AI-native systems. I write about infrastructure, startups, and the African tech ecosystem.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/dream"
                className="inline-flex items-center px-5 py-2.5 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition-all text-sm"
                style={{ fontWeight: 500 }}
              >
                Read Essays
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <Link
                to="/build"
                className="inline-flex items-center px-5 py-2.5 rounded-lg text-sm text-foreground transition-all hover:bg-secondary"
                style={{
                  border: '1px solid var(--border)',
                  fontWeight: 500,
                }}
              >
                View Case Studies
              </Link>
            </div>
          </div>
        </div>
        {/* Subtle divider */}
        <div style={{ borderBottom: '1px solid var(--border)' }} />
      </section>

      {/* Featured Sections */}
      <section className="max-w-6xl mx-auto px-6 sm:px-8 py-24 md:py-32">
        <div className="space-y-28 md:space-y-36">
          {sections.map((section) => (
            <div key={section.name}>
              {/* Section Header — clustered tightly */}
              <div className="flex items-end justify-between mb-10 md:mb-12">
                <div>
                  <span className="section-label">{section.name}</span>
                  <p className="text-muted-foreground mt-2 max-w-lg text-sm" style={{ lineHeight: 1.6 }}>
                    {section.description}
                  </p>
                </div>
                <Link
                  to={section.path}
                  className="hidden md:inline-flex items-center text-sm text-muted-foreground hover:text-accent transition-colors"
                  style={{ fontWeight: 500 }}
                >
                  View All
                  <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Section Items */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {section.items.map((item: any) => (
                  <Link
                    key={item.id}
                    to={`${section.path}/${item.id}`}
                    className="group modern-card p-6 md:p-7"
                  >
                    {section.type === 'venture' ? (
                      <>
                        <div className="flex items-start justify-between mb-3">
                          <h3
                            className="text-foreground group-hover:text-accent transition-colors"
                            style={{ fontFamily: 'var(--font-mono)', fontSize: '1.0625rem', fontWeight: 500 }}
                          >
                            {item.title}
                          </h3>
                          <span
                            className="status-badge ml-3 flex-shrink-0"
                            style={{
                              background: item.status === 'Live'
                                ? 'rgba(61, 186, 162, 0.12)'
                                : item.status === 'Beta'
                                ? 'rgba(142, 200, 232, 0.12)'
                                : 'var(--secondary)',
                              color: item.status === 'Live'
                                ? 'var(--accent)'
                                : item.status === 'Beta'
                                ? 'var(--navy)'
                                : 'var(--muted-foreground)',
                            }}
                          >
                            {item.status}
                          </span>
                        </div>
                        <p className="text-muted-foreground text-sm" style={{ lineHeight: 1.7 }}>
                          {item.description}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {item.tags.slice(0, 3).map((tag: string) => (
                            <span key={tag} className="tag-pill">{tag}</span>
                          ))}
                        </div>
                      </>
                    ) : (
                      <>
                        {/* Meta cluster — tiny, tight */}
                        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                          <time>{item.date}</time>
                          {item.readTime && (
                            <>
                              <span className="opacity-30">|</span>
                              <span>{item.readTime}</span>
                            </>
                          )}
                        </div>
                        {/* Title — prominent */}
                        <h3
                          className="text-foreground mb-2 group-hover:text-accent transition-colors"
                          style={{ fontFamily: 'var(--font-mono)', fontSize: '1.0625rem', fontWeight: 500, lineHeight: 1.4 }}
                        >
                          {item.title}
                        </h3>
                        {/* Excerpt — muted, relaxed */}
                        <p className="text-muted-foreground text-sm" style={{ lineHeight: 1.7 }}>
                          {item.excerpt || item.description}
                        </p>
                        {/* Tags — separated from content cluster */}
                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {item.tags.slice(0, 3).map((tag: string) => (
                            <span key={tag} className="tag-pill">{tag}</span>
                          ))}
                        </div>
                      </>
                    )}
                  </Link>
                ))}
              </div>

              {/* Mobile View All */}
              <Link
                to={section.path}
                className="md:hidden inline-flex items-center mt-6 text-sm text-muted-foreground hover:text-accent transition-colors"
                style={{ fontWeight: 500 }}
              >
                View All {section.name}
                <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom sections */}
      <section style={{ borderTop: '1px solid var(--border)' }}>
        <div className="max-w-6xl mx-auto px-6 sm:px-8 py-24 md:py-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Link
              to="/lead"
              className="group modern-card p-8 md:p-10"
            >
              <span className="section-label">LEAD</span>
              <h2
                className="text-foreground tracking-tight mt-3 mb-3 group-hover:text-accent transition-colors"
                style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 600 }}
              >
                Impact & Speaking
              </h2>
              <p className="text-muted-foreground text-sm mb-6" style={{ lineHeight: 1.7 }}>
                Speaking engagements, mentorship programs, and community impact. From HashiTalks to 3MTT Fellowship.
              </p>
              <span
                className="inline-flex items-center text-sm text-muted-foreground group-hover:text-accent transition-colors"
                style={{ fontWeight: 500 }}
              >
                View Impact
                <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
              </span>
            </Link>

            <Link
              to="/learn"
              className="group modern-card p-8 md:p-10"
            >
              <span className="section-label">LEARN</span>
              <h2
                className="text-foreground tracking-tight mt-3 mb-3 group-hover:text-accent transition-colors"
                style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 600 }}
              >
                Resources & Guides
              </h2>
              <p className="text-muted-foreground text-sm mb-6" style={{ lineHeight: 1.7 }}>
                Free resources for engineers: question banks, curricula, cheat sheets, and practical guides.
              </p>
              <span
                className="inline-flex items-center text-sm text-muted-foreground group-hover:text-accent transition-colors"
                style={{ fontWeight: 500 }}
              >
                Browse Resources
                <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}