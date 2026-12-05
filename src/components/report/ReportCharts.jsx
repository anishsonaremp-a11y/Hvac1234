import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const SOURCE_COLORS = [
  '#1e3a5f',
  '#c2410c',
  '#475569',
  '#b45309',
  '#0f766e',
  '#94a3b8',
];

export default function ReportCharts({ leadsByWeek, leadSources }) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      {/* Leads by Week Bar Chart */}
      <div className="lg:col-span-3 bg-surface border border-border rounded-[var(--radius-card)] p-6">
        <div className="mb-4">
          <h2 className="text-base font-semibold text-ink">Leads by week</h2>
          <p className="text-xs text-ink-subtle mt-0.5">
            Weekly inquiry volume across the sample month
          </p>
        </div>
        <div
          className="h-[250px]"
          role="img"
          aria-label={`Bar chart showing weekly leads: ${leadsByWeek
            .map((w) => `${w.week}: ${w.leads} leads`)
            .join(', ')}`}
        >
          <ResponsiveContainer width="100%" height={250}>
            <BarChart
              data={leadsByWeek}
              margin={{ top: 10, right: 12, left: -12, bottom: 8 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis
                dataKey="week"
                tick={{ fill: '#475569', fontSize: 11 }}
                tickLine={false}
                axisLine={{ stroke: '#cbd5e1' }}
                interval={0}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fill: '#475569', fontSize: 12 }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                formatter={(value) => [value, 'Leads']}
                contentStyle={{
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  fontSize: '12px',
                }}
              />
              <Bar
                dataKey="leads"
                fill="#1e3a5f"
                radius={[6, 6, 0, 0]}
                maxBarSize={48}
                isAnimationActive={false}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Lead Sources Donut Chart */}
      <div className="lg:col-span-2 bg-surface border border-border rounded-[var(--radius-card)] p-6 flex flex-col">
        <div className="mb-3">
          <h2 className="text-base font-semibold text-ink">Lead sources</h2>
          <p className="text-xs text-ink-subtle mt-0.5">
            Where sample inquiries originated
          </p>
        </div>

        <div
          className="h-[190px]"
          role="img"
          aria-label={`Donut chart showing lead sources: ${leadSources
            .map((s) => `${s.source}: ${s.count} leads (${s.sharePercent}%)`)
            .join(', ')}`}
        >
          <ResponsiveContainer width="100%" height={190}>
            <PieChart>
              <Pie
                data={leadSources}
                dataKey="count"
                nameKey="source"
                innerRadius={52}
                outerRadius={78}
                paddingAngle={2}
                isAnimationActive={false}
              >
                {leadSources.map((entry, idx) => (
                  <Cell
                    key={entry.source}
                    fill={SOURCE_COLORS[idx % SOURCE_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value, name) => [`${value} leads`, name]}
                contentStyle={{
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  fontSize: '12px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
          {leadSources.map((entry, idx) => (
            <div key={entry.source} className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{
                    backgroundColor: SOURCE_COLORS[idx % SOURCE_COLORS.length],
                  }}
                />
                <span className="text-ink-muted truncate">{entry.source}</span>
              </div>
              <span className="font-mono tabular-nums font-medium text-ink shrink-0">
                {entry.count}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
