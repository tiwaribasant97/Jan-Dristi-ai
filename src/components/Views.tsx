import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Droplets,
  FileText,
  Plus,
  RefreshCw,
  Route,
  Search,
  Zap,
} from 'lucide-react';
import {
  DepartmentKey,
  DistrictHotspot,
  InterventionRecord,
  InterventionStatus,
  PreventiveRecommendation,
  RootCauseCluster,
  SeverityLevel,
} from '../types/grievance';
import { DEPARTMENT_IMPACT_DATA, DEPARTMENT_LABELS } from '../data/syntheticData';

export const SEVERITY_META: Record<SeverityLevel, { label: string; textClass: string }> = {
  high: { label: 'High priority', textClass: 'text-red-700' },
  needs_review: { label: 'Needs review', textClass: 'text-amber-700' },
  emerging: { label: 'Emerging', textClass: 'text-slate-600' },
};

export const STATUS_META: Record<
  InterventionStatus,
  { label: string; textClass: string; nextLabel: string; nextStatus: InterventionStatus }
> = {
  review: {
    label: 'Under review',
    textClass: 'text-blue-700',
    nextLabel: 'Start field work',
    nextStatus: 'progress',
  },
  progress: {
    label: 'In progress',
    textClass: 'text-amber-700',
    nextLabel: 'Mark completed',
    nextStatus: 'done',
  },
  done: {
    label: 'Completed',
    textClass: 'text-teal-700',
    nextLabel: 'Reopen review',
    nextStatus: 'review',
  },
};

export function DepartmentIcon({
  department,
  className = 'w-4 h-4',
}: {
  department: Exclude<DepartmentKey, 'all'>;
  className?: string;
}) {
  switch (department) {
    case 'water':
      return <Droplets className={className} />;
    case 'power':
      return <Zap className={className} />;
    case 'roads':
      return <Route className={className} />;
    case 'public_service':
      return <Building2 className={className} />;
  }
}

export function DepartmentIconTile({
  department,
}: {
  department: Exclude<DepartmentKey, 'all'>;
}) {
  const styles: Record<Exclude<DepartmentKey, 'all'>, string> = {
    water: 'bg-teal-50 text-teal-700',
    power: 'bg-blue-50 text-blue-700',
    roads: 'bg-amber-50 text-amber-700',
    public_service: 'bg-slate-100 text-slate-700',
  };
  return (
    <div
      className={`w-9 h-9 rounded-lg grid place-items-center shrink-0 ${styles[department]}`}
      aria-hidden="true"
    >
      <DepartmentIcon department={department} className="w-4 h-4" />
    </div>
  );
}

/* ---------- Reusable Cluster Card (Zero-Pill Clean Hierarchy) ---------- */
export const ClusterCard: React.FC<{
  cluster: RootCauseCluster;
  onInspect: (cluster: RootCauseCluster) => void;
}> = ({ cluster, onInspect }) => {
  const sev = SEVERITY_META[cluster.severity];
  return (
    <article className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between transition-colors duration-150 hover:border-slate-300">
      <div>
        <div className="flex items-center justify-between gap-2 text-[12px]">
          <span className={`font-semibold ${sev.textClass}`}>{sev.label}</span>
          <span className="text-slate-500">
            {cluster.departmentLabel} · {cluster.district}
          </span>
        </div>

        <h4 className="text-[15.5px] font-bold text-[#10283b] mt-3 leading-snug">
          {cluster.title}
        </h4>

        <p className="text-[13px] text-slate-600 leading-relaxed mt-2">
          {cluster.description}
        </p>
      </div>

      <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2 text-[12px]">
        <div className="text-slate-500 truncate">
          Probable cause · <strong className="font-semibold text-[#10283b]">{cluster.probableCause}</strong>
        </div>
        <button
          type="button"
          onClick={() => onInspect(cluster)}
          className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:text-teal-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded"
        >
          <span className="font-mono tabular-nums">{cluster.confidence}% match</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </article>
  );
};

/* ---------- Reusable Preventive Recommendation Card ---------- */
export const RecommendationCard: React.FC<{
  rec: PreventiveRecommendation;
  onAccept: (rec: PreventiveRecommendation) => void;
  onRequestEvidence: (rec: PreventiveRecommendation) => void;
  onInspectCluster: (clusterId: string) => void;
}> = ({ rec, onAccept, onRequestEvidence, onInspectCluster }) => {
  const isAccepted = rec.decision === 'accepted';
  const isEvidenceRequested = rec.decision === 'evidence_requested';

  return (
    <article className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
          <span className="font-semibold text-teal-700">
            {rec.departmentLabel} · {rec.district}
          </span>
          <span className="font-mono tabular-nums font-semibold text-slate-600">
            {rec.confidence}% pattern confidence
          </span>
        </div>

        <h4 className="text-[15.5px] font-bold text-[#10283b] mt-2.5 leading-snug">
          {rec.title}
        </h4>

        <p className="text-[13px] text-slate-600 leading-relaxed mt-2">
          {rec.evidence}
        </p>

        <div className="mt-3 text-[12px] text-slate-500">
          {rec.expectedImpact}
        </div>
      </div>

      <div className="mt-5 pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={isAccepted}
            onClick={() => onAccept(rec)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[12.5px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
              isAccepted
                ? 'bg-teal-50 text-teal-800 border border-teal-200 cursor-default'
                : 'bg-[#0e9384] hover:bg-[#0b7a6d] text-white'
            }`}
          >
            <Check className="w-3.5 h-3.5" />
            <span>{isAccepted ? 'Accepted for review' : 'Accept for review'}</span>
          </button>

          <button
            type="button"
            onClick={() => onRequestEvidence(rec)}
            className={`px-3.5 py-2 rounded-lg text-[12.5px] font-medium border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
              isEvidenceRequested
                ? 'bg-amber-50 border-amber-200 text-amber-800'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {isEvidenceRequested ? 'Evidence requested' : 'Request evidence'}
          </button>
        </div>

        <button
          type="button"
          onClick={() => onInspectCluster(rec.clusterId)}
          className="inline-flex items-center gap-1 text-[12px] font-medium text-slate-500 hover:text-[#10283b] transition-colors whitespace-nowrap shrink-0"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Inspect cluster</span>
        </button>
      </div>
    </article>
  );
};

/* ---------- Reusable Interventions Table Panel ---------- */
export const InterventionsTablePanel: React.FC<{
  interventions: InterventionRecord[];
  onAdvanceStatus: (id: string) => void;
  onRefresh: () => void;
  onOpenNewModal: () => void;
  compact?: boolean;
}> = ({ interventions, onAdvanceStatus, onRefresh, onOpenNewModal, compact = false }) => {
  const [statusFilter, setStatusFilter] = useState<'all' | InterventionStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    return interventions.filter((row) => {
      const matchesStatus = statusFilter === 'all' || row.status === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        row.title.toLowerCase().includes(q) ||
        row.departmentLabel.toLowerCase().includes(q) ||
        row.owner.toLowerCase().includes(q) ||
        row.district.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [interventions, statusFilter, searchQuery]);

  return (
    <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="p-5 sm:px-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200">
        <div>
          <h3 className="text-[15px] font-bold text-[#10283b]">
            Active preventive interventions
          </h3>
          <p className="text-[12.5px] text-slate-500 mt-0.5">
            Illustrative records · synthetic demonstration · {filtered.length} shown
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {!compact && (
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search intervention or zone..."
                className="pl-8 pr-3 py-1.5 text-[12.5px] bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-teal-600 focus:outline-none w-52"
              />
            </div>
          )}

          <select
            aria-label="Filter interventions by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | InterventionStatus)}
            className="bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg px-3 py-1.5 text-[12.5px] font-medium text-slate-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            <option value="all">All statuses</option>
            <option value="review">Under review</option>
            <option value="progress">In progress</option>
            <option value="done">Completed</option>
          </select>

          <button
            type="button"
            onClick={onRefresh}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12.5px] font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh</span>
          </button>

          <button
            type="button"
            onClick={onOpenNewModal}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12.5px] font-semibold text-white bg-[#0c3148] hover:bg-[#124260] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Log action</span>
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="p-10 text-center">
          <p className="text-[14px] font-medium text-slate-700">
            No interventions match the current filter.
          </p>
          <p className="text-[12.5px] text-slate-500 mt-1">
            Try clearing your search or switching back to all statuses.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter('all');
              setSearchQuery('');
            }}
            className="mt-4 px-4 py-2 text-[12.5px] font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-[12px] font-semibold text-slate-500">
                <th className="py-3 px-5">Intervention</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">Owner</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Repeat trend</th>
                <th className="py-3 px-5 text-right">Workflow</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[13px]">
              {filtered.map((row) => {
                const st = STATUS_META[row.status];
                return (
                  <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-5">
                      <div className="font-semibold text-[#10283b]">{row.title}</div>
                      {!compact && (
                        <div className="text-[12px] text-slate-500 mt-0.5 max-w-md">
                          {row.notes}
                        </div>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                      {row.departmentLabel}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                      {row.owner}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className={`font-semibold text-[12.5px] ${st.textClass}`}>
                        {st.label}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums whitespace-nowrap">
                      <span
                        className={
                          row.repeatDeltaPct !== null && row.repeatDeltaPct < 0
                            ? 'font-semibold text-teal-700'
                            : 'text-slate-500'
                        }
                      >
                        {row.repeatTrendLabel}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onAdvanceStatus(row.id)}
                        className="text-[12px] font-semibold text-[#0c3148] hover:text-teal-700 underline-offset-4 hover:underline transition-colors"
                      >
                        {st.nextLabel}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

/* ---------- Dedicated Sub-View: Root-Cause Clusters ---------- */
export const ClustersView: React.FC<{
  clusters: RootCauseCluster[];
  onInspectCluster: (cluster: RootCauseCluster) => void;
}> = ({ clusters, onInspectCluster }) => {
  const [deptFilter, setDeptFilter] = useState<DepartmentKey>('all');
  const [sevFilter, setSevFilter] = useState<'all' | SeverityLevel>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return clusters.filter((c) => {
      const okDept = deptFilter === 'all' || c.department === deptFilter;
      const okSev = sevFilter === 'all' || c.severity === sevFilter;
      const q = query.trim().toLowerCase();
      const okQ =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.district.toLowerCase().includes(q) ||
        c.probableCause.toLowerCase().includes(q);
      return okDept && okSev && okQ;
    });
  }, [clusters, deptFilter, sevFilter, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[12px] font-semibold text-teal-700">
            Root-cause intelligence · Madhya Pradesh
          </div>
          <h2 className="text-[26px] font-bold text-[#10283b] tracking-tight mt-1">
            Detected grievance clusters
          </h2>
          <p className="text-[13.5px] text-slate-600 mt-1">
            Recurring patterns grouped by service zone, time window, and probable infrastructure factor.
          </p>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by district or cause..."
            className="pl-9 pr-3.5 py-2 text-[13px] bg-white border border-slate-200 rounded-lg text-slate-800 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none w-64"
          />
        </div>
      </div>

      {/* Interactive segmented filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
          {(Object.keys(DEPARTMENT_LABELS) as DepartmentKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setDeptFilter(key)}
              className={`px-3 py-1.5 text-[12.5px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                deptFilter === key
                  ? 'bg-white text-[#10283b] shadow-xs'
                  : 'text-slate-600 hover:text-[#10283b]'
              }`}
            >
              {DEPARTMENT_LABELS[key]}
            </button>
          ))}
        </div>

        <select
          aria-label="Filter by priority level"
          value={sevFilter}
          onChange={(e) => setSevFilter(e.target.value as 'all' | SeverityLevel)}
          className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-[12.5px] font-medium text-slate-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
        >
          <option value="all">All priorities</option>
          <option value="high">High priority</option>
          <option value="needs_review">Needs review</option>
          <option value="emerging">Emerging</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
          <p className="text-[14px] font-semibold text-slate-700">
            No root-cause clusters match your filter criteria.
          </p>
          <button
            type="button"
            onClick={() => {
              setDeptFilter('all');
              setSevFilter('all');
              setQuery('');
            }}
            className="mt-4 px-4 py-2 text-[12.5px] font-semibold text-white bg-[#0c3148] hover:bg-[#124260] rounded-lg transition-colors"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((cluster) => (
            <ClusterCard key={cluster.id} cluster={cluster} onInspect={onInspectCluster} />
          ))}
        </div>
      )}
    </div>
  );
};

/* ---------- Dedicated Sub-View: Preventive Actions ---------- */
export const PreventiveActionsView: React.FC<{
  recommendations: PreventiveRecommendation[];
  onAccept: (rec: PreventiveRecommendation) => void;
  onRequestEvidence: (rec: PreventiveRecommendation) => void;
  onInspectCluster: (clusterId: string) => void;
  onOpenNewModal: () => void;
}> = ({
  recommendations,
  onAccept,
  onRequestEvidence,
  onInspectCluster,
  onOpenNewModal,
}) => {
  const [filterDecision, setFilterDecision] = useState<'all' | 'pending' | 'accepted'>('all');

  const filtered = recommendations.filter((r) => {
    if (filterDecision === 'pending') return r.decision !== 'accepted';
    if (filterDecision === 'accepted') return r.decision === 'accepted';
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[12px] font-semibold text-teal-700">
            Human-in-the-loop review · No auto-dispatch
          </div>
          <h2 className="text-[26px] font-bold text-[#10283b] tracking-tight mt-1">
            Recommended preventive actions
          </h2>
          <p className="text-[13.5px] text-slate-600 mt-1">
            Accepting a recommendation promotes it to Intervention tracking for officer verification.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenNewModal}
          className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold text-white bg-[#0c3148] hover:bg-[#124260] rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Log custom intervention</span>
        </button>
      </div>

      <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
        {(
          [
            { id: 'all', label: `All (${recommendations.length})` },
            {
              id: 'pending',
              label: `Pending officer review (${recommendations.filter((r) => r.decision !== 'accepted').length})`,
            },
            {
              id: 'accepted',
              label: `Accepted (${recommendations.filter((r) => r.decision === 'accepted').length})`,
            },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilterDecision(tab.id)}
            className={`px-3.5 py-1.5 text-[12.5px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              filterDecision === tab.id
                ? 'bg-white text-[#10283b] shadow-xs'
                : 'text-slate-600 hover:text-[#10283b]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((rec) => (
          <RecommendationCard
            key={rec.id}
            rec={rec}
            onAccept={onAccept}
            onRequestEvidence={onRequestEvidence}
            onInspectCluster={onInspectCluster}
          />
        ))}
      </div>
    </div>
  );
};

/* ---------- Dedicated Sub-View: District Hotspots ---------- */
export const HotspotsView: React.FC<{
  hotspots: DistrictHotspot[];
  onInspectDistrictCluster: (district: string) => void;
}> = ({ hotspots, onInspectDistrictCluster }) => {
  const maxCount = Math.max(...hotspots.map((h) => h.count));

  return (
    <div className="space-y-6">
      <div>
        <div className="text-[12px] font-semibold text-teal-700">
          Geographic concentration · Madhya Pradesh
        </div>
        <h2 className="text-[26px] font-bold text-[#10283b] tracking-tight mt-1">
          Emerging district hotspots
        </h2>
        <p className="text-[13.5px] text-slate-600 mt-1">
          Districts ranked by recurring service-delivery grievance concentration over the selected window.
        </p>
      </div>

      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-[12px] font-semibold text-slate-500">
                <th className="py-3 px-5">District</th>
                <th className="py-3 px-4">Leading issue</th>
                <th className="py-3 px-4 text-right">Recurring filings</th>
                <th className="py-3 px-4 text-right">30-day delta</th>
                <th className="py-3 px-4 text-right">Repeat rate</th>
                <th className="py-3 px-5 text-right">Cluster drill-down</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[13px]">
              {hotspots.map((spot) => (
                <tr key={spot.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-4 px-5">
                    <div className="flex items-center gap-3">
                      <DepartmentIconTile department={spot.department} />
                      <div>
                        <div className="font-bold text-[#10283b]">{spot.district}</div>
                        <div className="text-[12px] text-slate-500">
                          {spot.openClusters} clusters · {spot.activeInterventions} active actions
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="font-medium text-slate-800">{spot.departmentLabel}</div>
                    <div className="text-[12px] text-slate-500">{spot.primaryIssue}</div>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="font-mono font-bold text-[#10283b] tabular-nums">
                      {spot.count.toLocaleString()}
                    </div>
                    <div className="w-28 ml-auto mt-1.5 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-teal-600 rounded-full"
                        style={{ width: `${Math.round((spot.count / maxCount) * 100)}%` }}
                      />
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right font-mono tabular-nums font-semibold text-amber-700">
                    ↑ {spot.changePct}%
                  </td>
                  <td className="py-4 px-4 text-right font-mono tabular-nums text-slate-700">
                    {spot.repeatRate.toFixed(1)}%
                  </td>
                  <td className="py-4 px-5 text-right">
                    <button
                      type="button"
                      onClick={() => onInspectDistrictCluster(spot.district)}
                      className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-teal-700 hover:text-teal-900 whitespace-nowrap"
                    >
                      <span>View evidence</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

/* ---------- Dedicated Sub-View: Impact & Metrics ---------- */
export const ImpactMetricsView: React.FC<{
  demoActive: boolean;
  closedCount: number;
  totalInterventions: number;
}> = ({ demoActive, closedCount, totalInterventions }) => {
  return (
    <div className="space-y-6">
      <div>
        <div className="text-[12px] font-semibold text-teal-700">
          Prevention outcomes · Illustrative synthetic model
        </div>
        <h2 className="text-[26px] font-bold text-[#10283b] tracking-tight mt-1">
          Impact & repeat-rate metrics
        </h2>
        <p className="text-[13.5px] text-slate-600 mt-1">
          Comparison of baseline repeat complaint rates against post-intervention periods across core departments.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-[12.5px] font-medium text-slate-500">
            Estimated repeat filings avoided*
          </div>
          <div className="text-[28px] font-bold text-[#10283b] font-mono tabular-nums mt-2">
            {demoActive ? '1,248' : '1,079'}
          </div>
          <div className="text-[12px] text-teal-700 font-medium mt-1">
            Across 4 priority departments · last 30 days
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-[12.5px] font-medium text-slate-500">
            Median verification turnaround
          </div>
          <div className="text-[28px] font-bold text-[#10283b] font-mono tabular-nums mt-2">
            {demoActive ? '3.4 days' : '4.1 days'}
          </div>
          <div className="text-[12px] text-slate-500 mt-1">
            From pattern alert to officer inspection sign-off
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-[12.5px] font-medium text-slate-500">
            Tracked ledger closure
          </div>
          <div className="text-[28px] font-bold text-[#10283b] font-mono tabular-nums mt-2">
            {Math.round((closedCount / Math.max(1, totalInterventions)) * 100)}%
          </div>
          <div className="text-[12px] text-slate-500 mt-1">
            {closedCount} of {totalInterventions} tracked interventions completed
          </div>
        </div>
      </div>

      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="mb-5">
          <h3 className="text-[15px] font-bold text-[#10283b]">
            Department repeat-rate reduction (baseline vs. current)
          </h3>
          <p className="text-[12.5px] text-slate-500 mt-0.5">
            Synthetic prototype comparison illustrating post-action recurrence shifts.
          </p>
        </div>

        <div className="space-y-5">
          {DEPARTMENT_IMPACT_DATA.map((row) => {
            const current = demoActive && row.department === 'Water supply' ? 16.4 : row.currentRepeat;
            const diff = (row.baselineRepeat - current).toFixed(1);
            return (
              <div key={row.department} className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
                  <span className="font-semibold text-[#10283b]">{row.department}</span>
                  <div className="flex items-center gap-4 font-mono tabular-nums text-[12px]">
                    <span className="text-slate-500">Baseline {row.baselineRepeat}%</span>
                    <span className="font-semibold text-[#10283b]">Current {current}%</span>
                    <span className="font-semibold text-teal-700">↓ {diff} pts*</span>
                  </div>
                </div>
                <div className="relative h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-slate-300 rounded-full"
                    style={{ width: `${Math.min(100, row.baselineRepeat * 3.5)}%` }}
                  />
                  <div
                    className="absolute inset-y-0 left-0 bg-teal-600 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(100, current * 3.5)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
