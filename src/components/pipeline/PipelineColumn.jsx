import PipelineCard from './PipelineCard';
import { formatCurrency } from '../../data/demo-data';

export default function PipelineColumn({ stage }) {
  return (
    <section
      aria-label={stage.label}
      className="bg-surface-subtle border border-border rounded-[var(--radius-card)] p-3 flex flex-col w-full min-w-0"
    >
      <header className="pb-2.5 mb-2.5 border-b border-border flex items-center justify-between gap-1.5">
        <div className="flex items-center gap-1.5 min-w-0">
          <h2 className="text-xs font-semibold text-ink whitespace-nowrap">
            {stage.label}
          </h2>
          <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded-full text-[11px] font-mono tabular-nums font-medium bg-surface border border-border text-ink-muted shrink-0">
            {stage.count}
          </span>
        </div>
        <span className="font-mono tabular-nums text-xs font-semibold text-ink shrink-0">
          {formatCurrency(stage.totalValue)}
        </span>
      </header>

      <div className="space-y-3 flex-1">
        {stage.items.length === 0 ? (
          <p className="text-xs text-ink-subtle text-center py-6 px-2 border border-dashed border-border rounded-lg">
            No matching leads
          </p>
        ) : (
          stage.items.map((lead) => <PipelineCard key={lead.id} lead={lead} />)
        )}
      </div>
    </section>
  );
}
