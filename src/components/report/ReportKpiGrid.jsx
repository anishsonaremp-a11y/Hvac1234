import { formatCurrency } from '../../data/demo-data';

export default function ReportKpiGrid({ kpis }) {
  const cards = [
    {
      label: 'Leads in',
      value: String(kpis.totalLeads),
      sub: 'Total sample inquiries',
    },
    {
      label: 'Avg response time',
      value: `${kpis.avgResponseMinutes} min`,
      sub: 'Across contacted leads',
    },
    {
      label: 'Booking rate',
      value: `${kpis.bookingRate}%`,
      sub: `${kpis.bookedCount} of ${kpis.totalLeads} leads booked`,
    },
    {
      label: 'No-show rate',
      value: `${kpis.noShowRate}%`,
      sub: `${kpis.noShowCount} of ${kpis.bookedCount} appointments`,
    },
    {
      label: 'Estimates followed up',
      value: `${kpis.estimatesFollowedUpRate}%`,
      sub: `${kpis.estimatesFollowedUpCount} of ${kpis.totalEstimates} estimates`,
    },
    {
      label: 'Revenue recovered',
      value: formatCurrency(kpis.revenueRecovered),
      sub: `${kpis.wonCount} won jobs recorded`,
      highlight: true,
    },
  ];

  return (
    <section aria-label="Monthly KPIs" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="bg-surface border border-border rounded-[var(--radius-card)] p-4 flex flex-col justify-between"
        >
          <p className="text-xs font-medium text-ink-subtle">{card.label}</p>
          <p
            className={`mt-2 text-xl sm:text-2xl font-bold font-mono tabular-nums tracking-tight ${
              card.highlight ? 'text-brand' : 'text-ink'
            }`}
          >
            {card.value}
          </p>
          <p className="mt-1.5 text-[11px] text-ink-muted">{card.sub}</p>
        </div>
      ))}
    </section>
  );
}
