import { NavLink, Outlet } from 'react-router-dom';
import {
  AlertTriangle,
  Kanban,
  MessageSquareText,
  BarChart3,
  Wind,
} from 'lucide-react';
import { COMPANY } from '../data/demo-data';

const NAV_ITEMS = [
  { to: '/', label: 'Revenue Leakage', icon: AlertTriangle, end: true },
  { to: '/pipeline', label: 'Pipeline', icon: Kanban },
  { to: '/timeline', label: 'Customer Timeline', icon: MessageSquareText },
  { to: '/report', label: 'Monthly Report', icon: BarChart3 },
];

export default function AppShell() {
  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      {/* Top Bar */}
      <header className="bg-surface border-b border-border sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-brand text-white flex items-center justify-center shrink-0">
              <Wind className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="font-semibold text-base tracking-tight text-ink whitespace-nowrap">
                  {COMPANY.name}
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-amber-soft text-amber border border-amber/20 whitespace-nowrap">
                  {COMPANY.sampleLabel}
                </span>
              </div>
              <p className="text-xs text-ink-subtle">
                {COMPANY.location} · {COMPANY.samplePeriod}
              </p>
            </div>
          </div>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-brand text-white'
                      : 'text-ink-muted hover:text-ink hover:bg-surface-subtle'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Mobile & tablet navigation */}
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-border px-4 py-2 flex items-center gap-1 overflow-x-auto"
        >
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-brand text-white'
                    : 'text-ink-muted hover:text-ink hover:bg-surface-subtle'
                }`
              }
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <Outlet />
      </main>
    </div>
  );
}
