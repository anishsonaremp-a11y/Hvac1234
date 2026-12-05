import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { COMPANY, getMonthlyReportData } from '../data/demo-data';
import ReportKpiGrid from '../components/report/ReportKpiGrid';
import ReportCharts from '../components/report/ReportCharts';
import WonLostAndRecommendations from '../components/report/WonLostAndRecommendations';

export default function Report() {
  useEffect(() => {
    document.title = `Monthly Performance Report — ${COMPANY.name}`;
  }, []);

  const [showDemoTooltip, setShowDemoTooltip] = useState(false);
  const report = getMonthlyReportData();

  return (
    <div className="space-y-6">
      {/* Report Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
              Screen 4 · {COMPANY.samplePeriod}
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-brand-soft text-brand border border-brand/20">
              Performance and accountability
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-amber-soft text-amber border border-amber/20">
              {COMPANY.sampleLabel}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            Monthly Performance Report
          </h1>
          <p className="text-sm text-ink-muted mt-1">
            Recorded lead, booking, and estimate activity for {COMPANY.name} ({COMPANY.location}).
          </p>
        </div>

        {/* Download PDF button with Demo-only tooltip */}
        <div
          className="relative inline-block self-start sm:self-auto"
          onMouseEnter={() => setShowDemoTooltip(true)}
          onMouseLeave={() => setShowDemoTooltip(false)}
        >
          <button
            type="button"
            onClick={() => setShowDemoTooltip((prev) => !prev)}
            onFocus={() => setShowDemoTooltip(true)}
            onBlur={() => setShowDemoTooltip(false)}
            title="Demo only"
            aria-describedby={showDemoTooltip ? 'pdf-demo-tooltip' : undefined}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-surface border border-border-strong text-ink hover:bg-surface-subtle transition-colors cursor-default"
          >
            <Download className="w-4 h-4 text-ink-muted" />
            <span>Download PDF</span>
          </button>

          {showDemoTooltip && (
            <div
              id="pdf-demo-tooltip"
              role="tooltip"
              className="absolute left-0 sm:left-auto sm:right-0 mt-2 px-2.5 py-1 rounded-md bg-ink text-white text-xs font-medium whitespace-nowrap shadow-sm z-10"
            >
              Demo only
            </div>
          )}
        </div>
      </div>

      <ReportKpiGrid kpis={report.kpis} />
      <ReportCharts
        leadsByWeek={report.leadsByWeek}
        leadSources={report.leadSources}
      />
      <WonLostAndRecommendations
        wonLost={report.wonLost}
        recommendations={report.recommendations}
      />
    </div>
  );
}
