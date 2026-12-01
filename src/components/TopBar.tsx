import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu } from 'lucide-react';
import { NavSection, TimeRange } from '../types/grievance';

interface TopBarProps {
  activeSection: NavSection;
  timeRange: TimeRange;
  onChangeTimeRange: (range: TimeRange) => void;
  onOpenMobileMenu: () => void;
  demoActive: boolean;
  onResetAll: () => void;
}

const SECTION_TITLES: Record<NavSection, string> = {
  overview: 'Intelligence overview',
  clusters: 'Root-cause clusters',
  actions: 'Preventive actions',
  tracking: 'Intervention tracking',
  hotspots: 'District hotspots',
  metrics: 'Impact & metrics',
};

const RANGE_LABELS: Record<TimeRange, string> = {
  '7d': '7-day view',
  '30d': '30-day view',
  '90d': '90-day view',
};

export const TopBar: React.FC<TopBarProps> = ({
  activeSection,
  timeRange,
  onChangeTimeRange,
  onOpenMobileMenu,
  demoActive,
  onResetAll,
}) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    };
    if (profileOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [profileOpen]);

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between gap-6">
      {/* Zone 1: Contextual breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden p-2 -ml-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors shrink-0"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2 text-[13px] text-slate-500 min-w-0 truncate">
          <span className="whitespace-nowrap shrink-0">MP CM Helpline</span>
          <span aria-hidden="true" className="text-slate-300">/</span>
          <span className="font-semibold text-[#10283b] truncate whitespace-nowrap">
            {SECTION_TITLES[activeSection]}
          </span>
        </div>
      </div>

      {/* Zone 2 & 3: Quiet environment text + Timeframe selector + Officer profile */}
      <div className="flex items-center gap-4 sm:gap-5 shrink-0">
        <span className="hidden md:inline text-[12px] text-slate-500 whitespace-nowrap shrink-0">
          {demoActive ? 'Synthetic demo · Prevention scenario active' : 'Demo environment · Synthetic data'}
        </span>

        <div className="relative shrink-0">
          <label htmlFor="global-time-range" className="sr-only">
            Select analysis timeframe
          </label>
          <select
            id="global-time-range"
            value={timeRange}
            onChange={(e) => onChangeTimeRange(e.target.value as TimeRange)}
            className="appearance-none bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg pl-3 pr-8 py-1.5 text-[12.5px] font-medium text-slate-700 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 whitespace-nowrap"
          >
            {(Object.keys(RANGE_LABELS) as TimeRange[]).map((key) => (
              <option key={key} value={key}>
                {RANGE_LABELS[key]}
              </option>
            ))}
          </select>
          <ChevronDown
            className="w-3.5 h-3.5 text-slate-500 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
        </div>

        <div className="relative shrink-0" ref={popoverRef}>
          <button
            type="button"
            onClick={() => setProfileOpen((v) => !v)}
            aria-expanded={profileOpen}
            aria-label="Officer profile menu"
            className="w-9 h-9 rounded-full bg-[#dff3f0] text-[#0f766e] font-bold text-[12.5px] grid place-items-center hover:bg-[#cdece7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            PS
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-xl shadow-lg p-4 z-40">
              <div className="text-[13px] font-semibold text-[#10283b]">Principal Secretary Office</div>
              <div className="text-[12px] text-slate-500 mt-0.5">
                Public Service Management · Madhya Pradesh
              </div>
              <div className="my-3 border-t border-slate-100" />
              <div className="text-[11.5px] text-slate-500 leading-relaxed">
                Workspace operates on synthetic demonstration records. No live CM Helpline 181 feed is connected.
              </div>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setProfileOpen(false);
                }}
                className="mt-3 w-full px-3 py-2 text-[12px] font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors whitespace-nowrap"
              >
                Reset prototype workspace
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
