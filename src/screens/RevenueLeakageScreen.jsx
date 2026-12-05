import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';
import { ArrowRight, PhoneMissed, FileClock, CalendarX } from 'lucide-react';
import {
  COMPANY,
  LEAKAGE_CATEGORIES,
  LEAKAGE_CATEGORY_LABELS,
  getLeakageSummary,
  getTopNeglectedOpportunities,
  getOverallMetrics,
  formatCurrency,
} from '../data/demo-data';

const CATEGORY_META = {
  [LEAKAGE_CATEGORIES.UNCONTACTED]: {
    icon: PhoneMissed,
    barColor: '#b91c1c',
    badgeClass: 'bg-risk-soft text-risk',
    description: 'Inbound calls or web forms with no callback or text.',
  },
  [LEAKAGE_CATEGORIES.STALE_ESTIMATE]: {
    icon: FileClock,
    barColor: '#c2410c',
    badgeClass: 'bg-copper-soft text-copper',
    description: 'Sent quotes with no follow-up in 7 or more days.',
  },
  [LEAKAGE_CATEGORIES.UNREBOOKED_NOSHOW]: {
    icon: CalendarX,
    barColor: '#1e3a5f',
    badgeClass: 'bg-brand-soft text-brand',
    description: 'Missed appointments that were never rescheduled.',
  },
};

export default function RevenueLeakageScreen() {
  useEffect(() => {
    document.title = `Revenue Leakage Summary — ${COMPANY.name}`;
  }, []);

  const summary = getLeakageSummary();
  const topOpportunities = getTopNeglectedOpportunities();
  const metrics = getOverallMetrics();

  const chartData = summary.categories.map((cat) => ({
    name: cat.label,
    amount: cat.amount,
    count: cat.count,
    key: cat.key,
  }));

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
              Screen 1 · {COMPANY.samplePeriod}
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-brand-soft text-brand border border-brand/20">
              Revenue leakage audit
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-amber-soft text-amber border border-amber/20">
              {COMPANY.sampleLabel}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            Revenue Leakage Summary
          </h1>
          <p className="text-sm text-ink-muted mt-1">
            Open opportunities from {COMPANY.name} that went quiet before booking or closing.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/pipeline"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-surface border border-border-strong text-ink hover:bg-surface-subtle transition-colors"
          >
            <span>View Pipeline</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Headline Card + Context Strip */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-surface border border-border rounded-[var(--radius-card)] p-6 flex flex-col justify-between">
          <div>
            <p className="text-sm font-medium text-ink-muted">
              Total estimated revenue at risk
            </p>
            <div className="mt-2 flex items-baseline gap-3 flex-wrap">
              <span className="text-4xl sm:text-5xl font-bold tracking-tight text-risk font-mono tabular-nums">
                {formatCurrency(summary.totalRevenueAtRisk)}
              </span>
              <span className="text-sm text-ink-muted">
                across{' '}
                <strong className="font-semibold text-ink tabular-nums">
                  {summary.totalLeakingCount}
                </strong>{' '}
                neglected opportunities
              </span>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-border grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-ink-subtle text-xs">Total sample leads</p>
              <p className="font-semibold text-ink font-mono tabular-nums mt-0.5">
                {metrics.totalLeads}
              </p>
            </div>
            <div>
              <p className="text-ink-subtle text-xs">Avg first response</p>
              <p className="font-semibold text-ink font-mono tabular-nums mt-0.5">
                {metrics.avgResponseMinutes} min
              </p>
            </div>
            <div>
              <p className="text-ink-subtle text-xs">Won revenue (month)</p>
              <p className="font-semibold text-ink font-mono tabular-nums mt-0.5">
                {formatCurrency(metrics.wonRevenue)}
              </p>
            </div>
          </div>
        </div>

        {/* Breakdown Cards */}
        <div className="bg-surface border border-border rounded-[var(--radius-card)] p-5 flex flex-col justify-between gap-3">
          <h2 className="text-sm font-semibold text-ink">
            Where revenue is leaking
          </h2>
          <div className="space-y-3">
            {summary.categories.map((cat) => {
              const meta = CATEGORY_META[cat.key];
              const Icon = meta.icon;
              return (
                <div
                  key={cat.key}
                  className="p-3 rounded-lg bg-surface-subtle border border-border flex items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5">
                    <div className={`p-1.5 rounded-md ${meta.badgeClass} shrink-0 mt-0.5`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-ink leading-snug">
                        {cat.label}
                      </p>
                      <p className="text-xs text-ink-subtle mt-0.5">
                        {cat.count} {cat.count === 1 ? 'record' : 'records'} · {cat.sharePercent}% of risk
                      </p>
                    </div>
                  </div>
                  <span className="font-mono tabular-nums text-sm font-semibold text-ink shrink-0">
                    {formatCurrency(cat.amount)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Chart + Top 5 Neglected Opportunities */}
      <section className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Bar Chart */}
        <div className="lg:col-span-2 bg-surface border border-border rounded-[var(--radius-card)] p-6 flex flex-col">
          <div className="mb-4">
            <h2 className="text-base font-semibold text-ink">
              Revenue at risk by category
            </h2>
            <p className="text-xs text-ink-subtle mt-0.5">
              Estimated job value of unworked leads and stale quotes
            </p>
          </div>
          <div
            className="flex-1 min-h-[260px]"
            role="img"
            aria-label={`Bar chart showing revenue at risk by category: ${chartData
              .map((c) => `${c.name} ${formatCurrency(c.amount)} (${c.count})`)
              .join(', ')}`}
          >
            <ResponsiveContainer width="100%" height={260}>
              <BarChart
                data={chartData}
                margin={{ top: 10, right: 12, left: 4, bottom: 16 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: '#475569', fontSize: 11 }}
                  tickLine={false}
                  axisLine={{ stroke: '#cbd5e1' }}
                  interval={0}
                  tickFormatter={(value) =>
                    value === 'Estimates with no follow-up'
                      ? 'Stale quotes'
                      : value === 'Uncontacted leads'
                        ? 'Uncontacted'
                        : 'No-shows'
                  }
                />
                <YAxis
                  tick={{ fill: '#475569', fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  formatter={(value) => [formatCurrency(value), 'At risk']}
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid #e2e8f0',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="amount" radius={[6, 6, 0, 0]} maxBarSize={56} isAnimationActive={false}>
                  {chartData.map((entry) => (
                    <Cell
                      key={entry.key}
                      fill={CATEGORY_META[entry.key].barColor}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top 5 Neglected Opportunities */}
        <div className="lg:col-span-3 bg-surface border border-border rounded-[var(--radius-card)] p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-base font-semibold text-ink">
                Top {topOpportunities.length} neglected opportunities
              </h2>
              <p className="text-xs text-ink-subtle mt-0.5">
                Highest-value leads and estimates waiting on follow-up
              </p>
            </div>
            <Link
              to="/timeline"
              className="text-xs font-medium text-brand hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <span>See customer timeline</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-border">
            {topOpportunities.map((item) => {
              const meta = CATEGORY_META[item.leakageCategory];
              return (
                <div
                  key={item.id}
                  className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-sm text-ink">
                        {item.customerName}
                      </span>
                      <span className="text-xs text-ink-subtle">
                        {item.neighborhood}
                      </span>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${meta.badgeClass}`}
                      >
                        {LEAKAGE_CATEGORY_LABELS[item.leakageCategory]}
                      </span>
                    </div>
                    <p className="text-xs text-ink-muted mt-1">
                      {item.serviceType} · {item.daysSinceLastFollowUp} days without follow-up
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                    <span className="font-mono tabular-nums font-semibold text-sm text-ink">
                      {formatCurrency(item.estimatedValue)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
