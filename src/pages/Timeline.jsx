import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Play, RotateCcw, StepForward } from 'lucide-react';
import {
  COMPANY,
  CUSTOMER_SCENARIOS,
  FEATURED_CUSTOMER_ID,
  LEADS,
  formatCurrency,
} from '../data/demo-data';
import TimelineList from '../components/timeline/TimelineList';
import PhoneMockup from '../components/timeline/PhoneMockup';

const STEP_DELAY_MS = 1500;

function usePrefersReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event) => setReducedMotion(event.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return reducedMotion;
}

function getVisibleMessages(steps, revealedCount, allMessages) {
  if (revealedCount <= 0) return [];
  const revealedSteps = steps.slice(0, revealedCount);

  const hasExplicitLinks = steps.some(
    (s) => s.messageId || Array.isArray(s.messageIds)
  );

  if (hasExplicitLinks) {
    const allowedIds = new Set();
    for (const step of revealedSteps) {
      if (step.messageId) allowedIds.add(step.messageId);
      if (Array.isArray(step.messageIds)) {
        for (const id of step.messageIds) allowedIds.add(id);
      }
    }
    return allMessages.filter((msg) => allowedIds.has(msg.id));
  }

  return allMessages.slice(0, Math.min(revealedCount, allMessages.length));
}

export default function Timeline() {
  useEffect(() => {
    document.title = `Customer Automation Timeline — ${COMPANY.name}`;
  }, []);

  const [searchParams, setSearchParams] = useSearchParams();
  const requestedId = searchParams.get('customer');
  const initialScenarioId = CUSTOMER_SCENARIOS.some((s) => s.id === requestedId)
    ? requestedId
    : FEATURED_CUSTOMER_ID;

  const [selectedScenarioId, setSelectedScenarioId] = useState(initialScenarioId);
  const reducedMotion = usePrefersReducedMotion();
  const [revealedCount, setRevealedCount] = useState(0);
  const [selectedStepIndex, setSelectedStepIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (requestedId && CUSTOMER_SCENARIOS.some((s) => s.id === requestedId)) {
      setSelectedScenarioId(requestedId);
      setIsPlaying(false);
      setRevealedCount(0);
      setSelectedStepIndex(null);
    }
  }, [requestedId]);

  const activeScenario = useMemo(
    () =>
      CUSTOMER_SCENARIOS.find((s) => s.id === selectedScenarioId) ||
      CUSTOMER_SCENARIOS[0],
    [selectedScenarioId]
  );

  const featuredCustomer = useMemo(
    () => LEADS.find((lead) => lead.id === activeScenario.id) || null,
    [activeScenario.id]
  );

  const steps = activeScenario.steps;
  const messages = activeScenario.messages;
  const totalSteps = steps.length;
  const activeIndex =
    selectedStepIndex != null && selectedStepIndex < revealedCount
      ? selectedStepIndex
      : revealedCount > 0
      ? revealedCount - 1
      : -1;

  const messageStepCount =
    activeIndex >= 0 ? activeIndex + 1 : revealedCount;

  const visibleMessages = useMemo(
    () => getVisibleMessages(steps, messageStepCount, messages),
    [steps, messageStepCount, messages]
  );

  useEffect(() => {
    if (!isPlaying) return undefined;

    if (revealedCount >= totalSteps) {
      setIsPlaying(false);
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setRevealedCount((prev) => {
        const next = Math.min(prev + 1, totalSteps);
        if (next >= totalSteps) {
          setIsPlaying(false);
        }
        return next;
      });
    }, STEP_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [isPlaying, revealedCount, totalSteps]);

  function handlePlay() {
    if (isPlaying || totalSteps === 0) return;
    setSelectedStepIndex(null);

    if (reducedMotion) {
      setIsPlaying(false);
      setRevealedCount(totalSteps);
      return;
    }

    if (revealedCount >= totalSteps) {
      setRevealedCount(1);
    } else if (revealedCount === 0) {
      setRevealedCount(1);
    }
    setIsPlaying(true);
  }

  function handleNextStep() {
    if (isPlaying || revealedCount >= totalSteps) return;
    setSelectedStepIndex(null);
    setRevealedCount((prev) => Math.min(prev + 1, totalSteps));
  }

  function handleReset() {
    setIsPlaying(false);
    setSelectedStepIndex(null);
    setRevealedCount(0);
  }

  function handleSelectScenario(id) {
    setIsPlaying(false);
    setSelectedStepIndex(null);
    setRevealedCount(0);
    setSelectedScenarioId(id);
    setSearchParams(id === FEATURED_CUSTOMER_ID ? {} : { customer: id });
  }

  const responseSummary =
    featuredCustomer?.firstResponseSeconds != null
      ? `Time to first response: ${featuredCustomer.firstResponseSeconds} ${
          featuredCustomer.firstResponseSeconds === 1 ? 'second' : 'seconds'
        }`
      : featuredCustomer?.firstResponseMinutes != null
      ? `Time to first response: ${featuredCustomer.firstResponseMinutes} ${
          featuredCustomer.firstResponseMinutes === 1 ? 'minute' : 'minutes'
        }`
      : null;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
              Screen 3 · {COMPANY.samplePeriod}
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-brand-soft text-brand border border-brand/20">
              Managed follow-up
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-amber-soft text-amber border border-amber/20">
              {COMPANY.sampleLabel}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            Automation Timeline for One Customer
          </h1>

          <p className="text-sm text-ink-muted mt-1">
            {featuredCustomer
              ? `${featuredCustomer.customerName} · ${featuredCustomer.serviceType} (${featuredCustomer.neighborhood})`
              : COMPANY.name}
            {responseSummary ? ` — ${responseSummary}` : ''}
          </p>
        </div>

        {/* Playback Controls */}
        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={handlePlay}
            disabled={isPlaying || totalSteps === 0}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap bg-brand text-white hover:bg-brand/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{isPlaying ? 'Playing…' : 'Play story'}</span>
          </button>

          <button
            type="button"
            onClick={handleNextStep}
            disabled={isPlaying || revealedCount >= totalSteps}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap bg-surface border border-border-strong text-ink hover:bg-surface-subtle disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <StepForward className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
            <span>Next step</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            disabled={revealedCount === 0 && !isPlaying}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap bg-surface border border-border-strong text-ink hover:bg-surface-subtle disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <RotateCcw className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Scenario Switcher */}
      <div
        className="bg-surface border border-border rounded-[var(--radius-card)] p-3 flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Sample customer scenarios"
      >
        <span className="text-xs font-medium text-ink-subtle px-1">
          Sample story:
        </span>
        {CUSTOMER_SCENARIOS.map((scenario) => {
          const customer = LEADS.find((l) => l.id === scenario.id);
          const isSelected = scenario.id === activeScenario.id;
          return (
            <button
              key={scenario.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleSelectScenario(scenario.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                isSelected
                  ? 'bg-brand text-white'
                  : 'bg-surface-subtle text-ink-muted hover:text-ink border border-border'
              }`}
            >
              {customer ? `${customer.customerName} · ` : ''}
              {scenario.label}
              {customer ? ` (${formatCurrency(customer.estimatedValue)})` : ''}
            </button>
          );
        })}
      </div>

      {/* Two-Column Layout on Desktop, Stacked on Mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section
          aria-label="Customer story timeline"
          className="lg:col-span-7 space-y-3"
        >
          <div className="flex items-center justify-between text-xs text-ink-subtle px-1">
            <span>
              Steps shown: <strong className="text-ink tabular-nums">{revealedCount}</strong> of{' '}
              <strong className="text-ink tabular-nums">{totalSteps}</strong>
            </span>
            {reducedMotion && (
              <span>Reduced motion enabled</span>
            )}
          </div>

          <TimelineList
            steps={steps}
            revealedCount={revealedCount}
            activeIndex={activeIndex}
            reducedMotion={reducedMotion}
            onSelectStep={(idx) => {
              setIsPlaying(false);
              setSelectedStepIndex(idx);
            }}
          />
        </section>

        <aside
          aria-label="Phone text conversation"
          className="lg:col-span-5 lg:sticky lg:top-24"
        >
          <PhoneMockup
            companyName={COMPANY.name}
            customer={featuredCustomer}
            messages={visibleMessages}
            reducedMotion={reducedMotion}
          />
        </aside>
      </div>
    </div>
  );
}
