import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import {
  CUSTOMER_SCENARIOS,
  FEATURED_CUSTOMER_ID,
  formatCurrency,
} from '../../data/demo-data';

const SCENARIO_IDS = new Set(CUSTOMER_SCENARIOS.map((s) => s.id));

export default function PipelineCard({ lead }) {
  const [expanded, setExpanded] = useState(false);
  const isFeatured = lead.id === FEATURED_CUSTOMER_ID;
  const hasScenario = SCENARIO_IDS.has(lead.id);

  const badge = lead.needsFollowUp
    ? {
        label: 'Needs follow-up',
        className: 'bg-risk-soft text-risk border border-risk/20',
      }
    : {
        label: 'Followed up',
        className: 'bg-brand-soft text-brand border border-brand/20',
      };

  const cardBody = (
    <div
      className={`bg-surface rounded-lg p-3 border transition-colors ${
        isFeatured
          ? 'border-copper ring-1 ring-copper/25 hover:bg-copper-soft/30'
          : 'border-border hover:border-border-strong'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-ink leading-snug">
            {lead.customerName}
          </p>
          <p className="text-xs text-ink-muted mt-1 leading-snug">
            {lead.jobCategory}
          </p>
        </div>
        <span className="font-mono tabular-nums text-sm font-semibold text-ink shrink-0">
          {formatCurrency(lead.estimatedValue)}
        </span>
      </div>

      <div className="mt-3.5 pt-2.5 border-t border-border/60 flex items-center justify-between gap-2 flex-wrap">
        <span className="text-[11px] font-medium text-ink-subtle">
          {lead.source}
        </span>
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium whitespace-nowrap ${badge.className}`}
        >
          {badge.label}
        </span>
      </div>

      {!isFeatured && expanded && (
        <div className="mt-3 pt-2.5 border-t border-border text-xs text-ink-muted space-y-1.5">
          <p className="font-medium text-ink">{lead.serviceType}</p>
          <p>{lead.neighborhood} · {lead.daysSinceLastFollowUp}d since follow-up</p>
          <p className="leading-snug">{lead.notes}</p>
          {hasScenario && (
            <Link
              to={`/timeline?customer=${lead.id}`}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 text-xs font-medium text-brand hover:underline pt-1"
            >
              <span>Replay automation story</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
          )}
        </div>
      )}

      {isFeatured && (
        <div className="mt-3 pt-2.5 border-t border-border flex items-center justify-between gap-2 text-xs font-medium text-copper">
          <span>Featured customer timeline</span>
          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
        </div>
      )}
    </div>
  );

  if (isFeatured) {
    return (
      <Link to="/timeline" className="block rounded-lg">
        {cardBody}
      </Link>
    );
  }

  return (
    <button
      type="button"
      aria-expanded={expanded}
      onClick={() => setExpanded((prev) => !prev)}
      className="block w-full text-left rounded-lg"
    >
      {cardBody}
    </button>
  );
}
