import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { COMPANY } from '../data/demo-data';

export default function PlaceholderScreen({ title, screenNumber, description }) {
  return (
    <div className="bg-surface border border-border rounded-[var(--radius-card)] p-8 text-center max-w-xl mx-auto mt-8">
      <div className="inline-flex items-center gap-2 mb-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
          Screen {screenNumber}
        </span>
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-amber-soft text-amber border border-amber/20">
          {COMPANY.sampleLabel}
        </span>
      </div>
      <h1 className="text-xl font-bold text-ink">{title}</h1>
      <p className="text-sm text-ink-muted mt-2">{description}</p>
      <div className="mt-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-brand text-white hover:opacity-95 transition-opacity"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Revenue Leakage</span>
        </Link>
      </div>
    </div>
  );
}
