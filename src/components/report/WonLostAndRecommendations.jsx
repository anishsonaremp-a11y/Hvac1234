import { formatCurrency } from '../../data/demo-data';

export default function WonLostAndRecommendations({ wonLost, recommendations }) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      {/* Won / Lost Summary */}
      <div className="lg:col-span-2 bg-surface border border-border rounded-[var(--radius-card)] p-6 flex flex-col justify-between">
        <div>
          <h2 className="text-base font-semibold text-ink">Won &amp; lost summary</h2>
          <p className="text-xs text-ink-subtle mt-0.5">
            Closed outcomes vs. still-open pipeline for the sample month
          </p>
        </div>

        <div className="mt-5 space-y-3">
          <div className="p-3.5 rounded-lg bg-brand-soft border border-brand/15 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-ink">Won jobs</p>
              <p className="text-xs text-ink-muted">
                {wonLost.wonCount} completed or approved
              </p>
            </div>
            <span className="font-mono tabular-nums text-base font-bold text-brand">
              {formatCurrency(wonLost.wonValue)}
            </span>
          </div>

          <div className="p-3.5 rounded-lg bg-risk-soft border border-risk/15 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-ink">Lost jobs</p>
              <p className="text-xs text-ink-muted">
                {wonLost.lostCount} closed lost
              </p>
            </div>
            <span className="font-mono tabular-nums text-base font-bold text-risk">
              {formatCurrency(wonLost.lostValue)}
            </span>
          </div>

          <div className="p-3.5 rounded-lg bg-surface-subtle border border-border flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-ink">Still open</p>
              <p className="text-xs text-ink-muted">
                {wonLost.openCount} active or waiting follow-up
              </p>
            </div>
            <span className="font-mono tabular-nums text-base font-bold text-ink">
              {formatCurrency(wonLost.openValue)}
            </span>
          </div>
        </div>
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
