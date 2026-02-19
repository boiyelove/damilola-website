import { useState, useMemo } from 'react';
import { Link } from 'react-router';
import { Briefcase, MapPin, Clock, ChevronRight, Search, Users } from 'lucide-react';
import { positions, type Compensation, type LocationType, type PositionType } from '../data/positions';
import { formatDate } from '../utils/format-date';

type FilterValue<T> = T | 'all';

export function OpenRoles() {
  const [compensationFilter, setCompensationFilter] = useState<FilterValue<Compensation>>('all');
  const [locationFilter, setLocationFilter] = useState<FilterValue<LocationType>>('all');
  const [typeFilter, setTypeFilter] = useState<FilterValue<PositionType>>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    return positions.filter((pos) => {
      if (pos.status !== 'open') return false;
      if (compensationFilter !== 'all' && pos.compensation !== compensationFilter) return false;
      if (locationFilter !== 'all' && pos.location !== locationFilter) return false;
      if (typeFilter !== 'all' && pos.type !== typeFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          pos.title.toLowerCase().includes(q) ||
          pos.department.toLowerCase().includes(q) ||
          pos.tags.some((t) => t.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [compensationFilter, locationFilter, typeFilter, searchQuery]);

  const openCount = positions.filter((p) => p.status === 'open').length;

  const compensationOptions: { value: FilterValue<Compensation>; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'paid', label: 'Paid' },
    { value: 'volunteer', label: 'Volunteer' },
  ];

  const locationOptions: { value: FilterValue<LocationType>; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'remote', label: 'Remote' },
    { value: 'onsite', label: 'Onsite' },
    { value: 'hybrid', label: 'Hybrid' },
  ];

  const typeOptions: { value: FilterValue<PositionType>; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'role', label: 'Role' },
    { value: 'task', label: 'Task' },
  ];

  const hasActiveFilters =
    compensationFilter !== 'all' || locationFilter !== 'all' || typeFilter !== 'all' || searchQuery.trim() !== '';

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 py-16 md:py-20">
        {/* Header */}
        <header className="mb-14">
          <div className="flex items-center gap-2.5 mb-6">
            <div
              className="section-badge"
              style={{ background: 'var(--sky)', borderColor: 'var(--accent)' }}
            >
              <Users className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            </div>
            <span className="section-label">Open Positions</span>
          </div>
          <h1
            className="text-foreground mb-4"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              fontWeight: 600,
              lineHeight: 1.2,
              letterSpacing: '-0.01em',
            }}
          >
            Join the Mission
          </h1>
          <p
            className="text-muted-foreground max-w-2xl"
            style={{ fontSize: '1.0625rem', lineHeight: 1.75 }}
          >
            Whether you're looking for a role to grow into or a one-time task to contribute your
            skills, there's a place for you here.{' '}
            <span style={{ color: 'var(--accent)' }}>{openCount} positions</span> currently open.
          </p>
        </header>

        {/* Search */}
        <div className="mb-8">
          <div
            className="relative flex items-center rounded-lg overflow-hidden"
            style={{
              background: 'var(--card)',
              border: '1px solid var(--border)',
            }}
          >
            <Search className="w-4 h-4 text-muted-foreground absolute left-4" />
            <input
              type="text"
              placeholder="Search by title, department, or skill..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full py-3 pl-11 pr-4 bg-transparent text-foreground placeholder:text-muted-foreground text-sm outline-none"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="mb-10 space-y-5">
          {/* Compensation */}
          <FilterRow
            label="Compensation"
            options={compensationOptions}
            value={compensationFilter}
            onChange={(v) => setCompensationFilter(v as FilterValue<Compensation>)}
          />

          {/* Location */}
          <FilterRow
            label="Location"
            options={locationOptions}
            value={locationFilter}
            onChange={(v) => setLocationFilter(v as FilterValue<LocationType>)}
          />

          {/* Type */}
          <FilterRow
            label="Type"
            options={typeOptions}
            value={typeFilter}
            onChange={(v) => setTypeFilter(v as FilterValue<PositionType>)}
          />

          {hasActiveFilters && (
            <button
              onClick={() => {
                setCompensationFilter('all');
                setLocationFilter('all');
                setTypeFilter('all');
                setSearchQuery('');
              }}
              className="text-xs text-accent hover:underline transition-colors cursor-pointer"
              style={{ fontWeight: 500 }}
            >
              Clear all filters
            </button>
          )}
        </div>

        {/* Results */}
        <div className="space-y-4">
          {filtered.length === 0 ? (
            <div
              className="text-center py-20 rounded-xl"
              style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
            >
              <p className="text-muted-foreground text-sm mb-2">No positions match your filters.</p>
              <button
                onClick={() => {
                  setCompensationFilter('all');
                  setLocationFilter('all');
                  setTypeFilter('all');
                  setSearchQuery('');
                }}
                className="text-accent text-sm hover:underline cursor-pointer"
                style={{ fontWeight: 500 }}
              >
                Reset filters
              </button>
            </div>
          ) : (
            filtered.map((pos) => (
              <Link
                key={pos.id}
                to={`/roles/${pos.id}`}
                className="block modern-card p-5 sm:p-6 group"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    {/* Top meta row */}
                    <div className="flex flex-wrap items-center gap-2 mb-2.5">
                      <span
                        className="status-badge"
                        style={{
                          background:
                            pos.type === 'role'
                              ? 'var(--sky)'
                              : 'color-mix(in srgb, var(--gold) 12%, transparent)',
                          color: pos.type === 'role' ? 'var(--accent)' : 'var(--gold)',
                          border: `1px solid ${pos.type === 'role' ? 'var(--accent)' : 'var(--gold)'}`,
                          borderColor:
                            pos.type === 'role'
                              ? 'color-mix(in srgb, var(--accent) 30%, transparent)'
                              : 'color-mix(in srgb, var(--gold) 30%, transparent)',
                        }}
                      >
                        {pos.type === 'role' ? 'Role' : 'Task'}
                      </span>
                      <span
                        className="status-badge"
                        style={{
                          background:
                            pos.compensation === 'paid'
                              ? 'color-mix(in srgb, var(--teal) 10%, transparent)'
                              : 'color-mix(in srgb, var(--sienna) 10%, transparent)',
                          color: pos.compensation === 'paid' ? 'var(--teal)' : 'var(--sienna)',
                          border: `1px solid`,
                          borderColor:
                            pos.compensation === 'paid'
                              ? 'color-mix(in srgb, var(--teal) 25%, transparent)'
                              : 'color-mix(in srgb, var(--sienna) 25%, transparent)',
                        }}
                      >
                        {pos.compensation}
                      </span>
                    </div>

                    {/* Title */}
                    <h2
                      className="text-foreground mb-1.5 group-hover:text-accent transition-colors"
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.1875rem',
                        fontWeight: 600,
                        lineHeight: 1.3,
                      }}
                    >
                      {pos.title}
                    </h2>

                    {/* Meta */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground mb-3">
                      <span className="flex items-center gap-1">
                        <Briefcase className="w-3 h-3" />
                        {pos.department}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {pos.location.charAt(0).toUpperCase() + pos.location.slice(1)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatDate(pos.postedDate)}
                      </span>
                    </div>

                    {/* Summary */}
                    <p className="text-sm text-muted-foreground" style={{ lineHeight: 1.7 }}>
                      {pos.summary.length > 200
                        ? pos.summary.slice(0, 200).trim() + '...'
                        : pos.summary}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {pos.tags.map((tag) => (
                        <span key={tag} className="tag-pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Arrow */}
                  <div className="hidden sm:flex items-center pt-1">
                    <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>

        {/* Count */}
        {filtered.length > 0 && (
          <p className="text-xs text-muted-foreground mt-6 text-center">
            Showing {filtered.length} of {openCount} open position{openCount !== 1 ? 's' : ''}
          </p>
        )}
      </div>
    </div>
  );
}

function FilterRow({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
      <span
        className="text-xs text-muted-foreground shrink-0 w-28"
        style={{ fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' }}
      >
        {label}
      </span>
      <div className="flex flex-wrap gap-1.5">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className="px-3 py-1.5 rounded-md text-xs transition-all cursor-pointer"
            style={{
              fontWeight: 500,
              background: value === opt.value ? 'var(--accent)' : 'var(--secondary)',
              color: value === opt.value ? 'var(--accent-foreground)' : 'var(--muted-foreground)',
              border: `1px solid ${value === opt.value ? 'var(--accent)' : 'var(--border)'}`,
            }}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
