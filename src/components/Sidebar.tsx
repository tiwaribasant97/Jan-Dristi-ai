import React from 'react';
import {
  Activity,
  BarChart3,
  ClipboardCheck,
  Compass,
  Layers,
  LayoutGrid,
  ShieldCheck,
  X,
} from 'lucide-react';
import { NavSection } from '../types/grievance';

interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  counts: {
    clusters: number;
    pendingActions: number;
    activeInterventions: number;
  };
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onSelectSection,
  mobileOpen,
  onCloseMobile,
  counts,
}) => {
  const workspaceItems: Array<{
    id: NavSection;
    label: string;
    icon: React.ReactNode;
    count?: number;
  }> = [
    { id: 'overview', label: 'Overview', icon: <LayoutGrid className="w-4 h-4" /> },
    {
      id: 'clusters',
      label: 'Root-cause clusters',
      icon: <Layers className="w-4 h-4" />,
      count: counts.clusters,
    },
    {
      id: 'actions',
      label: 'Preventive actions',
      icon: <ShieldCheck className="w-4 h-4" />,
      count: counts.pendingActions,
    },
    {
      id: 'tracking',
      label: 'Intervention tracking',
      icon: <ClipboardCheck className="w-4 h-4" />,
      count: counts.activeInterventions,
    },
  ];

  const intelligenceItems: Array<{
    id: NavSection;
    label: string;
    icon: React.ReactNode;
  }> = [
    { id: 'hotspots', label: 'District hotspots', icon: <Compass className="w-4 h-4" /> },
    { id: 'metrics', label: 'Impact & metrics', icon: <BarChart3 className="w-4 h-4" /> },
  ];

  const handleNav = (id: NavSection) => {
    onSelectSection(id);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#071c2d] text-[#d9e6ef] px-4 py-6 select-none">
      <div className="flex items-center justify-between px-2 mb-8">
        <button
          type="button"
          onClick={() => handleNav('overview')}
          className="flex items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 rounded-lg"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#20cbb6] to-[#3b82f6] grid place-items-center text-white font-bold text-lg shadow-sm shrink-0">
            J
          </div>
          <div className="min-w-0">
            <div className="text-[16px] font-bold tracking-tight text-white leading-tight whitespace-nowrap">
              JanDrishti AI
            </div>
            <div className="text-[11px] text-[#8ba5b8] mt-0.5 whitespace-nowrap">
              Grievance intelligence
            </div>
          </div>
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden p-2 rounded-lg text-[#9db2c2] hover:text-white hover:bg-[#12364d] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-7 flex-1 overflow-y-auto">
        <div>
          <div className="px-3 mb-2 text-[11px] font-medium tracking-wide text-[#7392a8]">
            Workspace
          </div>
          <nav className="space-y-1" aria-label="Workspace navigation">
            {workspaceItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-[13.5px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
                    isActive
                      ? 'bg-[#12364d] text-white'
                      : 'text-[#9db2c2] hover:bg-[#0e2d42] hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span className={isActive ? 'text-[#20cbb6]' : 'text-[#7392a8]'}>
                      {item.icon}
                    </span>
                    <span className="truncate whitespace-nowrap">{item.label}</span>
                  </span>
                  {item.count !== undefined && (
                    <span
                      className={`text-[11px] font-mono tabular-nums ${
                        isActive ? 'text-[#8ce4d8]' : 'text-[#6c8ba1]'
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div>
          <div className="px-3 mb-2 text-[11px] font-medium tracking-wide text-[#7392a8]">
            Intelligence
          </div>
          <nav className="space-y-1" aria-label="Intelligence navigation">
            {intelligenceItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13.5px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
                    isActive
                      ? 'bg-[#12364d] text-white'
                      : 'text-[#9db2c2] hover:bg-[#0e2d42] hover:text-white'
                  }`}
                >
                  <span className={isActive ? 'text-[#20cbb6]' : 'text-[#7392a8]'}>
                    {item.icon}
                  </span>
                  <span className="truncate whitespace-nowrap">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="mt-6 rounded-xl bg-[#0c2a40] border border-[#1a4059] p-4">
        <div className="flex items-center gap-2 text-[12.5px] font-semibold text-[#e7f2f8]">
          <Activity className="w-3.5 h-3.5 text-[#20cbb6] shrink-0" />
          <span>Prevention-first intelligence</span>
        </div>
        <p className="mt-2 text-[12px] leading-relaxed text-[#93adc0]">
          Turn recurring citizen grievances into evidence-led service improvements across districts.
        </p>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-[252px] shrink-0 border-r border-[#0d2d44]">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#071c2d]/60 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 w-[272px] max-w-[85vw] h-full shadow-2xl">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
