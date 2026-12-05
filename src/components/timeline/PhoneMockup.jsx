import { MessageSquareText, Phone } from 'lucide-react';

export default function PhoneMockup({
  companyName,
  customer,
  messages,
  reducedMotion,
}) {
  return (
    <div className="bg-surface border border-border rounded-2xl shadow-sm overflow-hidden max-w-sm mx-auto lg:max-w-none">
      {/* Phone Top Bezel / Header */}
      <div className="bg-brand text-white px-4 py-3.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center shrink-0">
            <MessageSquareText className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate">
              {customer ? customer.customerName : companyName}
            </p>
            <p className="text-xs text-white/80 tabular-nums truncate">
              {customer?.phone || companyName}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-white/80 shrink-0">
          <Phone className="w-3.5 h-3.5" aria-hidden="true" />
          <span>SMS</span>
        </div>
      </div>

      {/* Message Thread */}
      <div
        className="p-4 bg-surface-subtle min-h-[360px] flex flex-col gap-3"
        aria-live="polite"
        aria-label="Text message conversation"
      >
        {messages.length === 0 ? (
          <div className="my-auto text-center px-4 py-8">
            <p className="text-xs font-medium text-ink-muted">
              No messages sent yet
            </p>
            <p className="text-xs text-ink-subtle mt-1">
              Text messages will appear here as each step plays.
            </p>
          </div>
        ) : (
          messages.map((msg) => {
            const isCustomer = msg.sender === 'customer';
            return (
              <div
                key={msg.id}
                className={`flex flex-col max-w-[85%] ${
                  isCustomer ? 'self-end items-end' : 'self-start items-start'
                } ${reducedMotion ? '' : 'transition-opacity duration-200'}`}
              >
                <span className="text-[11px] font-medium text-ink-subtle mb-1 px-1">
                  {isCustomer
                    ? customer?.customerName || 'Customer'
                    : companyName}
                </span>
                <div
                  className={`px-3.5 py-2.5 rounded-2xl text-sm leading-snug ${
                    isCustomer
                      ? 'bg-brand text-white rounded-br-sm'
                      : 'bg-surface text-ink border border-border rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>
                {msg.time && (
                  <span className="text-[11px] text-ink-subtle tabular-nums mt-1 px-1">
                    {msg.time}
                  </span>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Static Read-Only Footer */}
      <div className="bg-surface border-t border-border px-4 py-2.5 flex items-center justify-between text-xs text-ink-subtle">
        <span>Automated &amp; team SMS log</span>
        <span>Read-only demo</span>
      </div>
    </div>
  );
}
