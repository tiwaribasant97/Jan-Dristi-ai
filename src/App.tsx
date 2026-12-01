import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Download,
  FileBarChart2,
  Info,
  Layers,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  DepartmentKey,
  InterventionRecord,
  NavSection,
  PreventiveRecommendation,
  RootCauseCluster,
  TimeRange,
} from './types/grievance';
import {
  DEMO_CLUSTER,
  DEMO_RECOMMENDATION,
  INITIAL_CLUSTERS,
  INITIAL_HOTSPOTS,
  INITIAL_INTERVENTIONS,
  INITIAL_RECOMMENDATIONS,
  generateTrendSeries,
} from './data/syntheticData';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { TrendChart } from './components/TrendChart';
import { ClusterDrawer } from './components/ClusterDrawer';
import { NewInterventionModal } from './components/NewInterventionModal';
import {
  ClusterCard,
  ClustersView,
  DepartmentIconTile,
  HotspotsView,
  ImpactMetricsView,
  InterventionsTablePanel,
  PreventiveActionsView,
  RecommendationCard,
  STATUS_META,
} from './components/Views';

const STORAGE_KEY = 'jandrishti_ai_state_v1';

interface PersistedState {
  demoActive: boolean;
  recommendations: PreventiveRecommendation[];
  interventions: InterventionRecord[];
}

function loadPersistedState(): PersistedState | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistedState;
    if (
      typeof parsed.demoActive === 'boolean' &&
      Array.isArray(parsed.recommendations) &&
      Array.isArray(parsed.interventions)
    ) {
      return parsed;
    }
  } catch {
    return null;
  }
  return null;
}

export default function App() {
  const initialSaved = useMemo(() => loadPersistedState(), []);

  const [activeSection, setActiveSection] = useState<NavSection>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [timeRange, setTimeRange] = useState<TimeRange>('30d');
  const [trendDept, setTrendDept] = useState<DepartmentKey>('all');

  const [demoActive, setDemoActive] = useState<boolean>(
    initialSaved?.demoActive ?? false
  );
  const [recommendations, setRecommendations] = useState<PreventiveRecommendation[]>(
    initialSaved?.recommendations ?? INITIAL_RECOMMENDATIONS
  );
  const [interventions, setInterventions] = useState<InterventionRecord[]>(
    initialSaved?.interventions ?? INITIAL_INTERVENTIONS
  );

  const [selectedCluster, setSelectedCluster] = useState<RootCauseCluster | null>(null);
  const [newModalOpen, setNewModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const payload: PersistedState = {
        demoActive,
        recommendations,
        interventions,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors in sandboxed iframes
    }
  }, [demoActive, recommendations, interventions]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => setToastMessage(msg);

  const clusters = useMemo(() => {
    return demoActive ? [DEMO_CLUSTER, ...INITIAL_CLUSTERS] : INITIAL_CLUSTERS;
  }, [demoActive]);

  const hotspots = useMemo(() => {
    if (!demoActive) return INITIAL_HOTSPOTS;
    return INITIAL_HOTSPOTS.map((h) =>
      h.id === 'hs-bhopal' ? { ...h, count: 496, changePct: 29, openClusters: 8 } : h
    );
  }, [demoActive]);

  const trendSeries = useMemo(
    () => generateTrendSeries(trendDept, timeRange, demoActive),
    [trendDept, timeRange, demoActive]
  );

  // Dynamic KPI computation matching nivaranx.netlify.app exact baseline & demo values
  const kpis = useMemo(() => {
    const rangeMultiplier = timeRange === '7d' ? 0.24 : timeRange === '90d' ? 2.86 : 1;
    const totalComplaints = Math.round(12840 * rangeMultiplier);

    const extraDone = interventions.filter((i) => i.status === 'done').length - 1;
    const baseClosed = demoActive ? 28 : 26;
    const baseTotal = demoActive ? 36 : 35;
    const closedCount = Math.max(0, baseClosed + extraDone);
    const totalCount = Math.max(closedCount, baseTotal + (interventions.length - 4));
    const closurePct = Math.round((closedCount / Math.max(1, totalCount)) * 100);

    const repeatRateBase = demoActive ? 16.5 : 18.6;
    const repeatRateAdjusted = Math.max(12.0, repeatRateBase - Math.max(0, extraDone) * 0.3);

    return {
      totalComplaints: totalComplaints.toLocaleString(),
      clusterCount: demoActive ? 39 : 36,
      highPriorityCount: demoActive ? 13 : 12,
      repeatRate: `${repeatRateAdjusted.toFixed(1)}%`,
      repeatDelta: demoActive ? '↓ 4.2 pts' : '↓ 2.1 pts',
      closurePct: `${closurePct}%`,
      closedFraction: `${closedCount} of ${totalCount}`,
      closedCount,
      totalCount,
    };
  }, [timeRange, demoActive, interventions]);

  const handleToggleDemo = () => {
    if (demoActive) {
      setDemoActive(false);
      setRecommendations((prev) => prev.filter((r) => !r.isDemoFlagged));
      showToast('Prevention demo scenario reset to baseline synthetic metrics.');
      return;
    }
    setDemoActive(true);
    setRecommendations((prev) => {
      if (prev.some((r) => r.id === DEMO_RECOMMENDATION.id)) return prev;
      return [DEMO_RECOMMENDATION, ...prev];
    });
    showToast(
      'Demo complete: a recurring water-supply pattern was flagged in Bhopal Kolar Zone 18. Suggested inspection is ready for officer review.'
    );
  };

  const handleResetAll = () => {
    setDemoActive(false);
    setRecommendations(INITIAL_RECOMMENDATIONS);
    setInterventions(INITIAL_INTERVENTIONS);
    setTimeRange('30d');
    setTrendDept('all');
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    showToast('Prototype workspace reset to initial synthetic state.');
  };

  const handleAcceptRecommendation = (rec: PreventiveRecommendation) => {
    setRecommendations((prev) =>
      prev.map((item) =>
        item.id === rec.id ? { ...item, decision: 'accepted' } : item
      )
    );

    setInterventions((prev) => {
      const exists = prev.some(
        (i) => i.title.toLowerCase() === rec.title.toLowerCase()
      );
      if (exists) return prev;
      const nextRecord: InterventionRecord = {
        id: `int-${Date.now()}`,
        title: rec.title,
        department: rec.department,
        departmentLabel: rec.departmentLabel,
        owner: rec.owner,
        district: rec.district,
        status: 'review',
        repeatTrendLabel: 'Pending',
        repeatDeltaPct: null,
        updatedAt: 'Just now',
        notes: `Accepted from officer review queue (${rec.confidence}% pattern match). Requires field validation.`,
        sourceClusterId: rec.clusterId,
      };
      return [nextRecord, ...prev];
    });

    showToast(
      `${rec.title} accepted for officer review and added to tracking. No automatic field action was triggered.`
    );
  };

  const handleRequestEvidence = (rec: PreventiveRecommendation) => {
    setRecommendations((prev) =>
      prev.map((item) =>
        item.id === rec.id
          ? {
              ...item,
              decision:
                item.decision === 'evidence_requested'
                  ? 'pending'
                  : 'evidence_requested',
            }
          : item
      )
    );
    showToast('Recommendation marked for further field evidence before approval.');
  };

  const handleAdvanceInterventionStatus = (id: string) => {
    setInterventions((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextStatus = STATUS_META[item.status].nextStatus;
        const nextTrend =
          nextStatus === 'done'
            ? { label: '↓ 18%*', delta: -18 }
            : nextStatus === 'progress'
              ? { label: 'Monitoring', delta: null }
              : { label: 'Pending', delta: null };
        return {
          ...item,
          status: nextStatus,
          repeatTrendLabel: nextTrend.label,
          repeatDeltaPct: nextTrend.delta,
          updatedAt: 'Just now',
        };
      })
    );
    showToast('Intervention status updated in synthetic tracking ledger.');
  };

  const handleCreateInterventionFromCluster = (cluster: RootCauseCluster) => {
    const newRec: InterventionRecord = {
      id: `int-${Date.now()}`,
      title: `Field verification: ${cluster.probableCause} (${cluster.district})`,
      department: cluster.department,
      departmentLabel: cluster.departmentLabel,
      owner: `${cluster.district} zone`,
      district: cluster.district,
      status: 'review',
      repeatTrendLabel: 'Pending',
      repeatDeltaPct: null,
      updatedAt: 'Just now',
      notes: `Initiated from cluster "${cluster.title}" (${cluster.complaintCount} filings, ${cluster.confidence}% match).`,
      sourceClusterId: cluster.id,
    };
    setInterventions((prev) => [newRec, ...prev]);
    setSelectedCluster(null);
    showToast(`Preventive intervention logged for ${cluster.district} (${cluster.departmentLabel}).`);
  };

  const handleAddCustomIntervention = (
    record: Omit<InterventionRecord, 'id' | 'updatedAt'>
  ) => {
    const next: InterventionRecord = {
      ...record,
      id: `int-${Date.now()}`,
      updatedAt: 'Just now',
    };
    setInterventions((prev) => [next, ...prev]);
    showToast(`Logged "${record.title}" under Intervention tracking.`);
  };

  const handleInspectClusterById = (clusterId: string) => {
    const found = clusters.find((c) => c.id === clusterId);
    if (found) {
      setSelectedCluster(found);
    }
  };

  const handleInspectDistrictCluster = (district: string) => {
    const found = clusters.find(
      (c) => c.district.toLowerCase() === district.toLowerCase()
    );
    if (found) {
      setSelectedCluster(found);
    } else {
      setActiveSection('clusters');
      showToast(`Showing active clusters for ${district}.`);
    }
  };

  const handleExportCSV = () => {
    const rows = [
      ['District', 'Department', 'Complaint count', 'Pattern', 'Probable cause', 'Status'],
      ...hotspots.map((h) => [
        h.district,
        h.departmentLabel,
        h.count,
        h.primaryIssue,
        'Requires field verification',
        `${h.openClusters} active clusters`,
      ]),
    ];
    const csv = rows
      .map((r) => r.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `jandrishti-synthetic-${timeRange}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    showToast(`Synthetic grievance intelligence CSV exported (${timeRange}).`);
  };

  const pendingActionsCount = recommendations.filter(
    (r) => r.decision !== 'accepted'
  ).length;

  return (
    <div className="min-h-screen flex bg-[#f6f8fa] text-[#10283b]">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        counts={{
          clusters: clusters.length,
          pendingActions: pendingActionsCount,
          activeInterventions: interventions.length,
        }}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar
          activeSection={activeSection}
          timeRange={timeRange}
          onChangeTimeRange={setTimeRange}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          demoActive={demoActive}
          onResetAll={handleResetAll}
        />

        <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-8 py-7 sm:py-8">
          {/* Synthetic data disclosure banner */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#eaf7f4] border border-[#c7ebe2] px-4 py-3 text-[13px] text-[#1d5e54]">
            <div className="flex items-start sm:items-center gap-2.5">
              <Info className="w-4 h-4 text-[#0f766e] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
              <p className="leading-snug">
                <strong className="font-semibold text-[#114a42]">
                  Prototype using synthetic data.
                </strong>{' '}
                No live CM Helpline 181 data is connected. Root causes shown are AI-style hypotheses for demonstration.
              </p>
            </div>
            <span className="text-[11.5px] font-semibold tracking-wide text-[#0f766e] whitespace-nowrap shrink-0">
              Synthetic dataset
            </span>
          </div>

          {activeSection === 'overview' && (
            <div className="space-y-7">
              {/* Hero header */}
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="text-[12px] font-semibold text-teal-700">
                    Public service intelligence · Madhya Pradesh
                  </div>
                  <h1 className="text-[28px] sm:text-[32px] font-bold text-[#10283b] tracking-tight mt-1 leading-tight">
                    Good morning, Officer.
                  </h1>
                  <p className="text-[14px] text-slate-600 mt-1.5 max-w-2xl">
                    Find the service-delivery issues behind recurring grievances — and prevent them from returning.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleExportCSV}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-[13px] font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                  >
                    <Download className="w-4 h-4 text-slate-500" />
                    <span>Export data</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleDemo}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 text-[13px] font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                      demoActive
                        ? 'bg-teal-700 hover:bg-teal-800 text-white'
                        : 'bg-[#0c3148] hover:bg-[#134260] text-white'
                    }`}
                  >
                    {demoActive ? (
                      <>
                        <RotateCcw className="w-4 h-4" />
                        <span>Reset demo</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>Run prevention demo</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* 4 KPI Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <div className="flex items-center justify-between text-[12.5px] font-medium text-slate-500">
                    <span>Complaints analysed</span>
                    <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 grid place-items-center" aria-hidden="true">
                      <FileBarChart2 className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="text-[28px] font-bold text-[#10283b] font-mono tabular-nums tracking-tight mt-3">
                    {kpis.totalComplaints}
                  </div>
                  <div className="text-[12px] text-slate-500 mt-1.5">
                    <span className="font-semibold text-teal-700 font-mono tabular-nums">↑ 8.4%</span>{' '}
                    vs previous period
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <div className="flex items-center justify-between text-[12.5px] font-medium text-slate-500">
                    <span>Recurring clusters</span>
                    <span className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 grid place-items-center" aria-hidden="true">
                      <Layers className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="text-[28px] font-bold text-[#10283b] font-mono tabular-nums tracking-tight mt-3">
                    {kpis.clusterCount}
                  </div>
                  <div className="text-[12px] text-slate-500 mt-1.5">
                    <span className="font-semibold text-amber-700 font-mono tabular-nums">
                      {kpis.highPriorityCount} high-priority
                    </span>{' '}
                    need review
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <div className="flex items-center justify-between text-[12.5px] font-medium text-slate-500">
                    <span>Repeat complaint rate</span>
                    <span className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 grid place-items-center" aria-hidden="true">
                      <RotateCcw className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="text-[28px] font-bold text-[#10283b] font-mono tabular-nums tracking-tight mt-3">
                    {kpis.repeatRate}
                  </div>
                  <div className="text-[12px] text-slate-500 mt-1.5">
                    <span className="font-semibold text-teal-700 font-mono tabular-nums">
                      {kpis.repeatDelta}
                    </span>{' '}
                    after tracked actions*
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <div className="flex items-center justify-between text-[12.5px] font-medium text-slate-500">
                    <span>Actions completed</span>
                    <span className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 grid place-items-center" aria-hidden="true">
                      <CheckCircle2 className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="text-[28px] font-bold text-[#10283b] font-mono tabular-nums tracking-tight mt-3">
                    {kpis.closurePct}
                  </div>
                  <div className="text-[12px] text-slate-500 mt-1.5">
                    <span className="font-semibold text-teal-700 font-mono tabular-nums">
                      {kpis.closedFraction}
                    </span>{' '}
                    interventions closed*
                  </div>
                </div>
              </div>

              {/* Trend Chart + District Hotspots 2-column grid */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
                <div className="xl:col-span-7 flex flex-col">
                  <TrendChart
                    data={trendSeries}
                    department={trendDept}
                    onChangeDepartment={setTrendDept}
                    timeRange={timeRange}
                    demoActive={demoActive}
                  />
                </div>

                <section className="xl:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div>
                        <h3 className="text-[15px] font-bold text-[#10283b]">
                          Emerging district hotspots
                        </h3>
                        <p className="text-[12.5px] text-slate-500 mt-0.5">
                          Highest recurring service issues
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveSection('hotspots')}
                        className="text-[12px] font-semibold text-teal-700 hover:text-teal-900 whitespace-nowrap shrink-0"
                      >
                        All 8 districts →
                      </button>
                    </div>

                    <div className="divide-y divide-slate-100">
                      {hotspots.slice(0, 4).map((spot) => (
                        <button
                          key={spot.id}
                          type="button"
                          onClick={() => handleInspectDistrictCluster(spot.district)}
                          className="w-full py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 -mx-2 px-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <DepartmentIconTile department={spot.department} />
                            <div className="min-w-0">
                              <div className="text-[13.5px] font-bold text-[#10283b] truncate">
                                {spot.district}
                              </div>
                              <div className="text-[12px] text-slate-500 truncate mt-0.5">
                                {spot.departmentLabel} · {spot.primaryIssue}
                              </div>
                            </div>
                          </div>

                          <div className="text-right shrink-0 font-mono tabular-nums">
                            <div className="text-[14px] font-bold text-[#10283b]">
                              {spot.count}
                            </div>
                            <div className="text-[11.5px] font-semibold text-amber-700 mt-0.5">
                              ↑ {spot.changePct}%
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 text-[12px] text-slate-500">
                    Select any district row to inspect supporting complaint evidence.
                  </div>
                </section>
              </div>

              {/* Root-cause intelligence */}
              <section className="space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <h2 className="text-[18px] font-bold text-[#10283b] tracking-tight">
                      Root-cause intelligence
                    </h2>
                    <p className="text-[13px] text-slate-500 mt-0.5">
                      Patterns detected across complaints — with evidence, not just labels.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveSection('clusters')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[12.5px] font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Review all clusters ({clusters.length})</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {clusters.slice(0, 3).map((cluster) => (
                    <ClusterCard
                      key={cluster.id}
                      cluster={cluster}
                      onInspect={setSelectedCluster}
                    />
                  ))}
                </div>
              </section>

              {/* Recommended preventive actions */}
              <section className="space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <h2 className="text-[18px] font-bold text-[#10283b] tracking-tight">
                      Recommended preventive actions
                    </h2>
                    <p className="text-[13px] text-slate-500 mt-0.5">
                      Evidence-backed next steps for department officers · Human review required.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveSection('actions')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[12.5px] font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Open review queue ({recommendations.length})</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {recommendations.slice(0, 2).map((rec) => (
                    <RecommendationCard
                      key={rec.id}
                      rec={rec}
                      onAccept={handleAcceptRecommendation}
                      onRequestEvidence={handleRequestEvidence}
                      onInspectCluster={handleInspectClusterById}
                    />
                  ))}
                </div>
              </section>

              {/* Intervention tracking */}
              <section className="space-y-4">
                <div>
                  <h2 className="text-[18px] font-bold text-[#10283b] tracking-tight">
                    Intervention tracking
                  </h2>
                  <p className="text-[13px] text-slate-500 mt-0.5">
                    Close the loop: measure whether actions prevent repeat grievances.
                  </p>
                </div>

                <InterventionsTablePanel
                  interventions={interventions}
                  onAdvanceStatus={handleAdvanceInterventionStatus}
                  onRefresh={() =>
                    showToast('Tracking view refreshed using synthetic demo records.')
                  }
                  onOpenNewModal={() => setNewModalOpen(true)}
                  compact
                />
              </section>
            </div>
          )}

          {activeSection === 'clusters' && (
            <ClustersView
              clusters={clusters}
              onInspectCluster={setSelectedCluster}
            />
          )}

          {activeSection === 'actions' && (
            <PreventiveActionsView
              recommendations={recommendations}
              onAccept={handleAcceptRecommendation}
              onRequestEvidence={handleRequestEvidence}
              onInspectCluster={handleInspectClusterById}
              onOpenNewModal={() => setNewModalOpen(true)}
            />
          )}

          {activeSection === 'tracking' && (
            <div className="space-y-6">
              <div>
                <div className="text-[12px] font-semibold text-teal-700">
                  Closed-loop accountability · Madhya Pradesh
                </div>
                <h2 className="text-[26px] font-bold text-[#10283b] tracking-tight mt-1">
                  Intervention tracking ledger
                </h2>
                <p className="text-[13.5px] text-slate-600 mt-1">
                  Advance intervention stages as field engineers verify root causes and complete repairs.
                </p>
              </div>

              <InterventionsTablePanel
                interventions={interventions}
                onAdvanceStatus={handleAdvanceInterventionStatus}
                onRefresh={() =>
                  showToast('Tracking ledger refreshed using synthetic demo records.')
                }
                onOpenNewModal={() => setNewModalOpen(true)}
              />
            </div>
          )}

          {activeSection === 'hotspots' && (
            <HotspotsView
              hotspots={hotspots}
              onInspectDistrictCluster={handleInspectDistrictCluster}
            />
          )}

          {activeSection === 'metrics' && (
            <ImpactMetricsView
              demoActive={demoActive}
              closedCount={kpis.closedCount}
              totalInterventions={kpis.totalCount}
            />
          )}

          <footer className="mt-10 pt-6 border-t border-slate-200/80 text-center text-[12px] text-slate-500">
            *Illustrative synthetic metrics for prototype demonstration only. Not official Madhya Pradesh government data. Root causes and actions require human verification.
          </footer>
        </main>
      </div>

      <ClusterDrawer
        cluster={selectedCluster}
        onClose={() => setSelectedCluster(null)}
        onCreateIntervention={handleCreateInterventionFromCluster}
        hasExistingIntervention={
          selectedCluster
            ? interventions.some((i) => i.sourceClusterId === selectedCluster.id)
            : false
        }
      />

      <NewInterventionModal
        open={newModalOpen}
        onClose={() => setNewModalOpen(false)}
        onSubmit={handleAddCustomIntervention}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 bottom-5 z-50 max-w-sm bg-[#071c2d] text-white text-[13px] leading-relaxed px-4 py-3 rounded-xl shadow-xl border border-[#1a4059]"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
