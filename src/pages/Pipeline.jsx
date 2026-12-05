import { useEffect } from 'react';
import { COMPANY, getPipelineColumns } from '../data/demo-data';
import PipelineColumn from '../components/pipeline/PipelineColumn';

export default function Pipeline() {
  useEffect(() => {
    document.title = `Lead & Estimate Pipeline — ${COMPANY.name}`;
  }, []);

  const columns = getPipelineColumns();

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
          Sample month inquiries and estimates for {COMPANY.name}. Click the highlighted customer card to view their automation timeline.
        </p>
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
