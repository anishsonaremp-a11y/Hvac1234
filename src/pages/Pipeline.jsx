import { useEffect, useState } from 'react';
import {
  COMPANY,
  LEADS,
  formatCurrency,
  getLeadSourcesList,
  getPipelineColumns,
} from '../data/demo-data';
import PipelineColumn from '../components/pipeline/PipelineColumn';

const FOLLOW_UP_FILTERS = [
  { key: 'all', label: 'All leads' },
  { key: 'needs_follow_up', label: 'Needs follow-up' },
  { key: 'followed_up', label: 'Followed up' },
];

export default function Pipeline() {
  useEffect(() => {
    document.title = `Lead & Estimate Pipeline — ${COMPANY.name}`;
  }, []);

  const [followUpFilter, setFollowUpFilter] = useState('all');
  const [sourceFilter, setSourceFilter] = useState('all');

  const sources = getLeadSourcesList();
  const columns = getPipelineColumns({
    followUp: followUpFilter,
    source: sourceFilter,
  });

  const visibleCount = columns.reduce((sum, col) => sum + col.count, 0);
  const visibleValue = columns.reduce((sum, col) => sum + col.totalValue, 0);

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 flex-wrap mb-1">
          <span className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
            Screen 2 · {COMPANY.samplePeriod}
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-brand-soft text-brand border border-brand/20">
            Managed follow-up
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-amber-soft text-amber border border-amber/20">
            {COMPANY.sampleLabel}
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
          Lead and Estimate Pipeline
        </h1>
        <p className="text-sm text-ink-muted mt-1">
          Sample month inquiries and estimates for {COMPANY.name}. Filter by follow-up status or source, click any card for job notes, or open the highlighted card for the full timeline.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-surface border border-border rounded-[var(--radius-card)] p-4 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Follow-up status filter">
            {FOLLOW_UP_FILTERS.map((opt) => {
              const active = followUpFilter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFollowUpFilter(opt.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    active
                      ? 'bg-brand text-white'
                      : 'bg-surface-subtle text-ink-muted hover:text-ink border border-border'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="text-xs text-ink-muted tabular-nums">
            Showing <strong className="text-ink">{visibleCount}</strong> of{' '}
            <strong className="text-ink">{LEADS.length}</strong> leads ·{' '}
            <strong className="text-ink font-mono">
              {formatCurrency(visibleValue)}
            </strong>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-border/70" role="group" aria-label="Lead source filter">
          <span className="text-[11px] font-medium text-ink-subtle mr-1">
            Source:
          </span>
          <button
            type="button"
            aria-pressed={sourceFilter === 'all'}
            onClick={() => setSourceFilter('all')}
            className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
              sourceFilter === 'all'
                ? 'bg-brand-soft text-brand border border-brand/30'
                : 'bg-surface-subtle text-ink-muted hover:text-ink border border-border'
            }`}
          >
            All sources
          </button>
          {sources.map((src) => {
            const active = sourceFilter === src;
            return (
              <button
                key={src}
                type="button"
                aria-pressed={active}
                onClick={() => setSourceFilter(src)}
                className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                  active
                    ? 'bg-brand-soft text-brand border border-brand/30'
                    : 'bg-surface-subtle text-ink-muted hover:text-ink border border-border'
                }`}
              >
                {src}
              </button>
            );
          })}
        </div>
      </div>

      <div className="w-full overflow-x-auto pb-4">
        <div className="grid grid-flow-col auto-cols-[250px] xl:grid-flow-row xl:grid-cols-6 gap-3.5 items-start">
          {columns.map((stage) => (
            <PipelineColumn key={stage.key} stage={stage} />
          ))}
        </div>
      </div>
    </div>
  );
}
