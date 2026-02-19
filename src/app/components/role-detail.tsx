import { useParams, Link } from 'react-router';
import { useState } from 'react';
import {
  ArrowLeft,
  Briefcase,
  MapPin,
  Clock,
  Calendar,
  Timer,
  CheckCircle2,
  Circle,
  ListChecks,
  Star,
  Sparkles,
} from 'lucide-react';
import { positions } from '../data/positions';
import { formatDate } from '../utils/format-date';

export function RoleDetail() {
  const { id } = useParams();
  const position = positions.find((p) => p.id === id);
  const [checkedItems, setCheckedItems] = useState<Set<number>>(() => {
    if (!position?.checklist) return new Set();
    const initial = new Set<number>();
    position.checklist.forEach((item, i) => {
      if (item.completed) initial.add(i);
    });
    return initial;
  });

  if (!position) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1
            className="text-foreground mb-4"
            style={{ fontFamily: 'var(--font-heading)', fontSize: '1.375rem', fontWeight: 600 }}
          >
            Position Not Found
          </h1>
          <Link to="/roles" className="text-accent hover:underline text-sm">
            Back to Open Roles
          </Link>
        </div>
      </div>
    );
  }

  const isRole = position.type === 'role';
  const isTask = position.type === 'task';

  const toggleChecked = (index: number) => {
    setCheckedItems((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  const completedCount = checkedItems.size;
  const totalCount = position.checklist?.length ?? 0;

  return (
    <div className="min-h-screen">
      <div className="max-w-3xl mx-auto px-6 sm:px-8 py-16 md:py-20">
        {/* Back Link */}
        <Link
          to="/roles"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-accent mb-10 transition-colors"
          style={{ fontWeight: 500 }}
        >
          <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
          Open Roles
        </Link>

        {/* Content area with subtle background */}
        <div
          className="rounded-xl px-6 sm:px-10 md:px-12 py-10 md:py-14"
          style={{
            background: 'var(--card)',
            border: '1px solid var(--border)',
          }}
        >
          {/* Header */}
          <header className="mb-12" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '2rem' }}>
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <span
                className="status-badge"
                style={{
                  background:
                    isRole
                      ? 'var(--sky)'
                      : 'color-mix(in srgb, var(--gold) 12%, transparent)',
                  color: isRole ? 'var(--accent)' : 'var(--gold)',
                  border: `1px solid`,
                  borderColor:
                    isRole
                      ? 'color-mix(in srgb, var(--accent) 30%, transparent)'
                      : 'color-mix(in srgb, var(--gold) 30%, transparent)',
                }}
              >
                {isRole ? 'Role' : 'Task'}
              </span>
              <span
                className="status-badge"
                style={{
                  background:
                    position.compensation === 'paid'
                      ? 'color-mix(in srgb, var(--teal) 10%, transparent)'
                      : 'color-mix(in srgb, var(--sienna) 10%, transparent)',
                  color: position.compensation === 'paid' ? 'var(--teal)' : 'var(--sienna)',
                  border: `1px solid`,
                  borderColor:
                    position.compensation === 'paid'
                      ? 'color-mix(in srgb, var(--teal) 25%, transparent)'
                      : 'color-mix(in srgb, var(--sienna) 25%, transparent)',
                }}
              >
                {position.compensation}
              </span>
              <span
                className="status-badge"
                style={{
                  background: 'var(--secondary)',
                  color: 'var(--muted-foreground)',
                  border: '1px solid var(--border)',
                }}
              >
                {position.status === 'open' ? '● Open' : '● Filled'}
              </span>
            </div>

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
              {position.title}
            </h1>

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground mb-5">
              <span className="flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5" />
                {position.department}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                {position.location.charAt(0).toUpperCase() + position.location.slice(1)}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                Posted {formatDate(position.postedDate)}
              </span>
              {isRole && position.commitment && (
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {position.commitment}
                </span>
              )}
              {isTask && position.estimatedHours && (
                <span className="flex items-center gap-1.5">
                  <Timer className="w-3.5 h-3.5" />
                  {position.estimatedHours}
                </span>
              )}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              {position.tags.map((tag) => (
                <span key={tag} className="tag-pill">{tag}</span>
              ))}
            </div>

            {/* Duration / Deadline inline */}
            {((isRole && position.duration) || (isTask && position.deadline)) && (
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                {isRole && position.duration && (
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                    <span style={{ fontWeight: 500 }}>Duration:</span> {position.duration}
                  </span>
                )}
                {isTask && position.deadline && (
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" style={{ color: 'var(--destructive)' }} />
                    <span style={{ fontWeight: 500 }}>Deadline:</span> {formatDate(position.deadline)}
                  </span>
                )}
                {isTask && position.estimatedHours && (
                  <span className="flex items-center gap-1.5">
                    <Timer className="w-3.5 h-3.5" style={{ color: 'var(--gold)' }} />
                    <span style={{ fontWeight: 500 }}>Estimated:</span> {position.estimatedHours}
                  </span>
                )}
              </div>
            )}
          </header>

          {/* Document body */}
          <div className="space-y-10">
            {/* Summary / About */}
            <section>
              <h2
                className="text-foreground mb-4"
                style={{ fontFamily: 'var(--font-mono)', fontSize: '1.125rem', fontWeight: 600 }}
              >
                {isRole ? 'About This Role' : 'About This Task'}
              </h2>
              <p className="text-sm text-muted-foreground" style={{ lineHeight: 1.85 }}>
                {position.summary}
              </p>
            </section>

            {/* Task context */}
            {isTask && position.taskContext && (
              <section>
                <h2
                  className="text-foreground mb-4"
                  style={{ fontFamily: 'var(--font-mono)', fontSize: '1.125rem', fontWeight: 600 }}
                >
                  Context
                </h2>
                <p className="text-sm text-muted-foreground" style={{ lineHeight: 1.85 }}>
                  {position.taskContext}
                </p>
              </section>
            )}

            {/* ROLE-SPECIFIC SECTIONS */}
            {isRole && (
              <>
                {/* Responsibilities */}
                {position.responsibilities && position.responsibilities.length > 0 && (
                  <section>
                    <h2
                      className="text-foreground mb-4"
                      style={{ fontFamily: 'var(--font-mono)', fontSize: '1.125rem', fontWeight: 600 }}
                    >
                      Responsibilities
                    </h2>
                    <div className="space-y-2.5">
                      {position.responsibilities.map((item, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div
                            className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                            style={{ background: 'var(--accent)' }}
                          />
                          <p className="text-sm text-muted-foreground" style={{ lineHeight: 1.75 }}>
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Qualifications */}
                {position.qualifications && position.qualifications.length > 0 && (
                  <section>
                    <h2
                      className="text-foreground mb-4"
                      style={{ fontFamily: 'var(--font-mono)', fontSize: '1.125rem', fontWeight: 600 }}
                    >
                      <Star className="w-4 h-4 inline-block mr-2 -mt-0.5" style={{ color: 'var(--gold)' }} />
                      Qualifications
                    </h2>
                    <div className="space-y-2.5">
                      {position.qualifications.map((item, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div
                            className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                            style={{ background: 'var(--gold)' }}
                          />
                          <p className="text-sm text-muted-foreground" style={{ lineHeight: 1.75 }}>
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Nice to Have */}
                {position.niceToHave && position.niceToHave.length > 0 && (
                  <section>
                    <h2
                      className="text-foreground mb-4"
                      style={{ fontFamily: 'var(--font-mono)', fontSize: '1.125rem', fontWeight: 600 }}
                    >
                      <Sparkles className="w-4 h-4 inline-block mr-2 -mt-0.5" style={{ color: 'var(--sienna)' }} />
                      Nice to Have
                    </h2>
                    <div className="space-y-2.5">
                      {position.niceToHave.map((item, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div
                            className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                            style={{ background: 'var(--muted-foreground)', opacity: 0.4 }}
                          />
                          <p className="text-sm text-muted-foreground" style={{ lineHeight: 1.75 }}>
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </>
            )}

            {/* TASK-SPECIFIC SECTIONS */}
            {isTask && (
              <>
                {/* Deliverables */}
                {position.deliverables && position.deliverables.length > 0 && (
                  <section>
                    <h2
                      className="text-foreground mb-4"
                      style={{ fontFamily: 'var(--font-mono)', fontSize: '1.125rem', fontWeight: 600 }}
                    >
                      Deliverables
                    </h2>
                    <div className="space-y-5">
                      {position.deliverables.map((d, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <span
                            className="flex-shrink-0 text-xs mt-0.5"
                            style={{ color: 'var(--accent)', fontWeight: 600, fontFamily: 'var(--font-mono)' }}
                          >
                            {String(i + 1).padStart(2, '0')}.
                          </span>
                          <div className="flex-1 min-w-0">
                            <h3
                              className="text-foreground mb-1"
                              style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9375rem', fontWeight: 600 }}
                            >
                              {d.title}
                            </h3>
                            <p className="text-sm text-muted-foreground" style={{ lineHeight: 1.75 }}>
                              {d.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Checklist */}
                {position.checklist && position.checklist.length > 0 && (
                  <section>
                    <div className="flex items-center justify-between mb-4">
                      <h2
                        className="text-foreground"
                        style={{ fontFamily: 'var(--font-mono)', fontSize: '1.125rem', fontWeight: 600 }}
                      >
                        <ListChecks className="w-4 h-4 inline-block mr-2 -mt-0.5" style={{ color: 'var(--gold)' }} />
                        Checklist
                      </h2>
                      <span className="text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-mono)' }}>
                        <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{completedCount}</span>
                        <span className="opacity-40"> / </span>
                        {totalCount}
                      </span>
                    </div>

                    <div className="space-y-1">
                      {position.checklist.map((item, i) => {
                        const checked = checkedItems.has(i);
                        return (
                          <button
                            key={i}
                            onClick={() => toggleChecked(i)}
                            className="flex items-start gap-3 w-full text-left py-2 px-3 -mx-3 rounded-lg transition-colors cursor-pointer"
                            style={{
                              background: checked
                                ? 'color-mix(in srgb, var(--accent) 4%, transparent)'
                                : 'transparent',
                            }}
                            onMouseEnter={(e) => {
                              if (!checked) e.currentTarget.style.background = 'var(--secondary)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = checked
                                ? 'color-mix(in srgb, var(--accent) 4%, transparent)'
                                : 'transparent';
                            }}
                          >
                            {checked ? (
                              <CheckCircle2
                                className="w-4 h-4 flex-shrink-0 mt-0.5 transition-colors"
                                style={{ color: 'var(--accent)' }}
                              />
                            ) : (
                              <Circle
                                className="w-4 h-4 flex-shrink-0 mt-0.5 transition-colors"
                                style={{ color: 'var(--muted-foreground)', opacity: 0.35 }}
                              />
                            )}
                            <span
                              className="text-sm transition-all"
                              style={{
                                lineHeight: 1.75,
                                color: checked
                                  ? 'var(--muted-foreground)'
                                  : 'var(--foreground)',
                                textDecoration: checked ? 'line-through' : 'none',
                                opacity: checked ? 0.55 : 1,
                              }}
                            >
                              {item.item}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Progress bar */}
                    <div className="mt-5 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
                      <div
                        className="w-full h-1 rounded-full overflow-hidden"
                        style={{ background: 'var(--secondary)' }}
                      >
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%`,
                            background: completedCount === totalCount && totalCount > 0
                              ? 'var(--accent)'
                              : 'linear-gradient(to right, var(--accent), var(--gold))',
                          }}
                        />
                      </div>
                    </div>
                  </section>
                )}
              </>
            )}
          </div>
        </div>

        {/* Bottom nav */}
        <div className="mt-10 pt-8" style={{ borderTop: '1px solid var(--border)' }}>
          <Link
            to="/roles"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-accent transition-colors"
            style={{ fontWeight: 500 }}
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
            All Open Positions
          </Link>
        </div>
      </div>
    </div>
  );
}
