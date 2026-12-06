import { useState } from 'react';
import { formatCurrency, getLeadsByOutcome } from '../../data/demo-data';

const OUTCOME_LABELS = {
  won: 'Won jobs',
  lost: 'Lost jobs',
  open: 'Still open',
};

export default function WonLostAndRecommendations({ wonLost, recommendations }) {
  const [selectedOutcome, setSelectedOutcome] = useState(null);
  const outcomeLeads = selectedOutcome ? getLeadsByOutcome(selectedOutcome) : [];

  return (
    <section className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      {/* Won / Lost Summary */}
      <div className="lg:col-span-2 bg-surface border border-border rounded-[var(--radius-card)] p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-ink">Won &amp; lost summary</h2>
            {selectedOutcome && (
              <button
                type="button"
                onClick={() => setSelectedOutcome(null)}
                className="text-xs font-medium text-brand hover:underline"
              >
                Hide list
              </button>
            )}
          </div>
          <p className="text-xs text-ink-subtle mt-0.5">
            Closed outcomes vs. still-open pipeline — click a row to see matching customers
          </p>
        </div>

        <div className="mt-5 space-y-3">
          <button
            type="button"
            aria-pressed={selectedOutcome === 'won'}
            onClick={() =>
              setSelectedOutcome((prev) => (prev === 'won' ? null : 'won'))
            }
            className={`w-full text-left p-3.5 rounded-lg bg-brand-soft border flex items-center justify-between transition-colors ${
              selectedOutcome === 'won'
                ? 'border-brand ring-1 ring-brand/25'
                : 'border-brand/15 hover:border-brand/40'
            }`}
          >
            <div>
              <p className="text-sm font-semibold text-ink">Won jobs</p>
              <p className="text-xs text-ink-muted">
                {wonLost.wonCount} completed or approved
              </p>
            </div>
            <span className="font-mono tabular-nums text-base font-bold text-brand">
              {formatCurrency(wonLost.wonValue)}
            </span>
          </button>

          <button
            type="button"
            aria-pressed={selectedOutcome === 'lost'}
            onClick={() =>
              setSelectedOutcome((prev) => (prev === 'lost' ? null : 'lost'))
            }
            className={`w-full text-left p-3.5 rounded-lg bg-risk-soft border flex items-center justify-between transition-colors ${
              selectedOutcome === 'lost'
                ? 'border-risk ring-1 ring-risk/25'
                : 'border-risk/15 hover:border-risk/40'
            }`}
          >
            <div>
              <p className="text-sm font-semibold text-ink">Lost jobs</p>
              <p className="text-xs text-ink-muted">
                {wonLost.lostCount} closed lost
              </p>
            </div>
            <span className="font-mono tabular-nums text-base font-bold text-risk">
              {formatCurrency(wonLost.lostValue)}
            </span>
          </button>

          <button
            type="button"
            aria-pressed={selectedOutcome === 'open'}
            onClick={() =>
              setSelectedOutcome((prev) => (prev === 'open' ? null : 'open'))
            }
            className={`w-full text-left p-3.5 rounded-lg bg-surface-subtle border flex items-center justify-between transition-colors ${
              selectedOutcome === 'open'
                ? 'border-brand ring-1 ring-brand/25'
                : 'border-border hover:border-border-strong'
            }`}
          >
            <div>
              <p className="text-sm font-semibold text-ink">Still open</p>
              <p className="text-xs text-ink-muted">
                {wonLost.openCount} active or waiting follow-up
              </p>
            </div>
            <span className="font-mono tabular-nums text-base font-bold text-ink">
              {formatCurrency(wonLost.openValue)}
            </span>
          </button>
        </div>

        {selectedOutcome && (
          <div className="mt-4 pt-3 border-t border-border">
            <p className="text-xs font-semibold text-ink mb-2">
              {OUTCOME_LABELS[selectedOutcome]} ({outcomeLeads.length})
            </p>
            <ul className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
              {outcomeLeads.map((lead) => (
                <li
                  key={lead.id}
                  className="flex items-center justify-between gap-2 text-xs py-1 border-b border-border/60 last:border-b-0"
                >
                  <span className="text-ink truncate">
                    {lead.customerName}{' '}
                    <span className="text-ink-subtle">· {lead.jobCategory}</span>
                  </span>
                  <span className="font-mono tabular-nums font-medium text-ink shrink-0">
                    {formatCurrency(lead.estimatedValue)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Recommendations Box */}
      <div className="lg:col-span-3 bg-surface border border-border rounded-[var(--radius-card)] p-6">
        <div className="mb-4">
          <h2 className="text-base font-semibold text-ink">Recommendations</h2>
          <p className="text-xs text-ink-subtle mt-0.5">
            Three plain-language priorities based on this month&apos;s sample records
          </p>
        </div>

        <ol className="space-y-3.5">
          {recommendations.map((rec, index) => (
            <li
              key={rec.id}
              className="p-3.5 rounded-lg bg-surface-subtle border border-border flex items-start gap-3"
            >
              <span className="w-6 h-6 rounded-full bg-brand text-white text-xs font-mono font-semibold flex items-center justify-center shrink-0 mt-0.5">
                {index + 1}
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">{rec.title}</p>
                <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                  {rec.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
