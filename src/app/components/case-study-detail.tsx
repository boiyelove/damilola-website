import { useParams, Link } from 'react-router';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useRef } from 'react';
import { caseStudies } from '../data/content';
import { formatDate } from '../utils/format-date';
import { ListenButton } from './listen-button';
import { ReadingProgress } from './reading-progress';
import { ArticleProse } from './article-prose';
import { ShareSelection } from './share-selection';

export function CaseStudyDetail() {
  const { id } = useParams();
  const study = caseStudies.find((s) => s.id === id);
  const contentRef = useRef<HTMLDivElement>(null);

  if (!study) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1
            className="text-foreground mb-4"
            style={{ fontFamily: 'var(--font-heading)', fontSize: '1.375rem', fontWeight: 600 }}
          >
            Case Study Not Found
          </h1>
          <Link to="/build" className="text-accent hover:underline text-sm">
            Back to Case Studies
          </Link>
        </div>
      </div>
    );
  }

  // Combine all text content for the listen feature
  const fullContent = [
    study.title,
    study.subtitle,
    'The Problem.',
    study.problem,
    'The Solution.',
    study.solution,
    'Results and Impact.',
    ...study.results,
  ].join('\n\n');

  return (
    <div className="min-h-screen">
      <ReadingProgress />
      <article className="max-w-3xl mx-auto px-6 sm:px-8 py-16 md:py-20">
        {/* Back Link */}
        <Link
          to="/build"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-accent mb-10 transition-colors"
          style={{ fontWeight: 500 }}
        >
          <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
          BUILD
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
          <header className="mb-16">
            {/* Title */}
            <h1
              className="text-foreground mb-3 tracking-tight"
              style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)', fontWeight: 600, lineHeight: 1.2 }}
            >
              {study.title}
            </h1>
            <p className="text-muted-foreground mb-5" style={{ fontSize: '1.0625rem', lineHeight: 1.65 }}>
              {study.subtitle}
            </p>

            {/* Date + Read time */}
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
              <time>{formatDate(study.date)}</time>
              <span className="opacity-30">|</span>
              <span>{study.readTime}</span>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              {study.tags.map((tag) => (
                <span key={tag} className="tag-pill">{tag}</span>
              ))}
            </div>

            {/* Listen */}
            <ListenButton content={fullContent} />
          </header>

          <div ref={contentRef}>
            {/* Problem */}
            <section className="mb-14">
              <div
                className="rounded-xl p-6 md:p-8"
                style={{
                  background: 'color-mix(in srgb, var(--destructive) 5%, var(--card))',
                  borderLeft: '3px solid var(--destructive)',
                  border: '1px solid var(--border)',
                  borderLeftWidth: '3px',
                  borderLeftColor: 'var(--destructive)',
                }}
              >
                <h2
                  className="mb-4"
                  style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', fontWeight: 600, color: 'var(--destructive)' }}
                >
                  The Problem
                </h2>
                <ArticleProse content={study.problem} className="prose max-w-none" />
              </div>
            </section>

            {/* Solution */}
            <section className="mb-14">
              <div
                className="rounded-xl p-6 md:p-8"
                style={{
                  background: 'color-mix(in srgb, var(--accent) 4%, var(--card))',
                  border: '1px solid var(--border)',
                  borderLeftWidth: '3px',
                  borderLeftColor: 'var(--accent)',
                }}
              >
                <h2
                  className="mb-4"
                  style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', fontWeight: 600, color: 'var(--accent)' }}
                >
                  The Solution
                </h2>
                <ArticleProse content={study.solution} className="prose max-w-none" />
              </div>
            </section>

            {/* Results */}
            <section className="mb-14">
              <div
                className="rounded-xl p-6 md:p-8"
                style={{
                  background: 'color-mix(in srgb, var(--gold) 5%, var(--card))',
                  border: '1px solid var(--border)',
                  borderLeftWidth: '3px',
                  borderLeftColor: 'var(--gold)',
                }}
              >
                <h2
                  className="mb-5"
                  style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', fontWeight: 600, color: 'var(--gold)' }}
                >
                  Results & Impact
                </h2>
                <div className="space-y-3">
                  {study.results.map((result, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--gold)' }} />
                      <p className="text-sm text-foreground" style={{ lineHeight: 1.7 }}>{result}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Technology Stack */}
            <section className="mb-14">
              <h2
                className="text-foreground mb-5"
                style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', fontWeight: 600 }}
              >
                Technology Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {study.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-3 py-1.5 rounded-md"
                    style={{
                      background: 'var(--sky)',
                      color: 'var(--accent)',
                      border: '1px solid var(--border)',
                      fontWeight: 500,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Share on selection */}
        <ShareSelection articleTitle={study.title} containerRef={contentRef} />

        {/* Bottom nav */}
        <div className="mt-10 pt-8" style={{ borderTop: '1px solid var(--border)' }}>
          <Link
            to="/build"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-accent transition-colors"
            style={{ fontWeight: 500 }}
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
            More Case Studies
          </Link>
        </div>
      </article>
    </div>
  );
}