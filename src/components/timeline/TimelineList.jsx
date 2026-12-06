import {
  Bell,
  CalendarCheck,
  CheckCircle2,
  Clock,
  FileText,
  MessageSquare,
  PhoneMissed,
  Tag,
  UserCheck,
} from 'lucide-react';

function getStepIcon(step) {
  const channel = (step.channel || '').toLowerCase();
  const title = (step.title || '').toLowerCase();

  if (channel.includes('missed') || title.includes('missed call')) {
    return PhoneMissed;
  }
  if (channel.includes('sms') || title.includes('text')) {
    return MessageSquare;
  }
  if (channel.includes('categ') || title.includes('categoris') || title.includes('categoriz')) {
    return Tag;
  }
  if (channel.includes('reminder') || title.includes('reminder')) {
    return Bell;
  }
  if (channel.includes('book') || title.includes('appointment')) {
    return CalendarCheck;
  }
  if (channel.includes('estimate') || title.includes('estimate')) {
    return FileText;
  }
  if (channel.includes('won') || title.includes('won')) {
    return CheckCircle2;
  }
  if ((step.handler || '').toLowerCase() === 'our team') {
    return UserCheck;
  }
  return Clock;
}

export default function TimelineList({
  steps,
  revealedCount,
  activeIndex,
  reducedMotion,
  onSelectStep,
}) {
  if (revealedCount === 0) {
    return (
      <div className="bg-surface border border-border rounded-[var(--radius-card)] p-6 text-center">
        <p className="text-sm font-medium text-ink">
          Ready to replay this customer&apos;s story
        </p>
        <p className="text-xs text-ink-subtle mt-1">
          Select &ldquo;Play story&rdquo; to step through each touchpoint and see the matching text messages.
        </p>
      </div>
    );
  }

  const visibleSteps = steps.slice(0, revealedCount);

  return (
    <ol className="relative space-y-3" aria-label="Customer automation timeline">
      {visibleSteps.map((step, index) => {
        const Icon = getStepIcon(step);
        const isCurrent = index === activeIndex;
        const handler = step.handler || null;
        const isTeam = handler === 'Our team';

        return (
          <li key={step.step ?? index}>
            <button
              type="button"
              onClick={() => onSelectStep?.(index)}
              aria-current={isCurrent ? 'step' : undefined}
              className={`w-full text-left relative flex gap-3.5 p-4 rounded-[var(--radius-card)] border bg-surface ${
                reducedMotion ? '' : 'transition-all duration-300'
              } ${
                isCurrent
                  ? 'border-brand ring-2 ring-brand/15 shadow-sm'
                  : 'border-border hover:border-border-strong'
              }`}
            >
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                isCurrent
                  ? 'bg-brand text-white'
                  : 'bg-brand-soft text-brand'
              }`}
              aria-hidden="true"
            >
              <Icon className="w-4 h-4" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-semibold tabular-nums text-ink-subtle">
                    Step {step.step ?? index + 1}
                  </span>
                  {step.time && (
                    <span className="text-xs font-medium tabular-nums text-ink-muted">
                      {step.time}
                    </span>
                  )}
                </div>

                {handler && (
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${
                      isTeam
                        ? 'bg-copper-soft text-copper border-copper/20'
                        : 'bg-brand-soft text-brand border-brand/20'
                    }`}
                  >
                    {handler}
                  </span>
                )}
              </div>

              <h3 className="text-sm font-semibold text-ink mt-1">
                {step.title}
              </h3>
              <p className="text-sm text-ink-muted mt-0.5 leading-snug">
                {step.detail}
              </p>
            </div>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
