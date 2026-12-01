import React from 'react';
import { ArrowRight, CheckCircle2, FileSearch, MapPin, X } from 'lucide-react';
import { RootCauseCluster } from '../types/grievance';

interface ClusterDrawerProps {
  cluster: RootCauseCluster | null;
  onClose: () => void;
  onCreateIntervention: (cluster: RootCauseCluster) => void;
  hasExistingIntervention: boolean;
}

const SEVERITY_COPY: Record<RootCauseCluster['severity'], { label: string; colorClass: string }> = {
  high: { label: 'High priority', colorClass: 'text-red-700' },
  needs_review: { label: 'Needs review', colorClass: 'text-amber-700' },
  emerging: { label: 'Emerging pattern', colorClass: 'text-slate-600' },
};

export const ClusterDrawer: React.FC<ClusterDrawerProps> = ({
  cluster,
  onClose,
  onCreateIntervention,
  hasExistingIntervention,
}) => {
  if (!cluster) return null;

  const sev = SEVERITY_COPY[cluster.severity];

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={cluster.title}>
      <div
        className="fixed inset-0 bg-[#071c2d]/45 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-xl bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col">
        <div className="px-6 py-5 border-b border-slate-200 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[12px] font-medium">
              <span className={`font-semibold ${sev.colorClass}`}>{sev.label}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-slate-600">{cluster.departmentLabel}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-slate-600">{cluster.district}</span>
            </div>
            <h2 className="text-[20px] font-bold text-[#10283b] mt-1.5 leading-snug">
              {cluster.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cluster evidence drawer"
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {/* Quantitative evidence summary */}
          <div className="grid grid-cols-3 gap-4 pb-6 border-b border-slate-200">
            <div>
              <div className="text-[12px] text-slate-500">Cluster volume</div>
              <div className="text-[22px] font-bold text-[#10283b] mt-1 font-mono tabular-nums">
                {cluster.complaintCount}
              </div>
              <div className="text-[11.5px] text-slate-500 mt-0.5">filings matched</div>
            </div>
            <div>
              <div className="text-[12px] text-slate-500">Repeat share</div>
              <div className="text-[22px] font-bold text-amber-700 mt-1 font-mono tabular-nums">
                {cluster.repeatShare}%
              </div>
              <div className="text-[11.5px] text-slate-500 mt-0.5">
                within {cluster.recurrenceWindowDays} days
              </div>
            </div>
            <div>
              <div className="text-[12px] text-slate-500">Pattern match</div>
              <div className="text-[22px] font-bold text-teal-700 mt-1 font-mono tabular-nums">
                {cluster.confidence}%
              </div>
              <div className="text-[11.5px] text-slate-500 mt-0.5">hypothesis score</div>
            </div>
          </div>

          {/* Hypothesis & Evidence */}
          <div>
            <div className="text-[12.5px] font-semibold text-[#10283b] mb-2">
              Probable root cause: {cluster.probableCause}
            </div>
            <p className="text-[13.5px] text-slate-600 leading-relaxed">
              {cluster.evidenceSummary}
            </p>
            <p className="mt-2.5 text-[12px] text-slate-500">
              Human verification required: AI pattern hypotheses must be cross-checked with field engineers before issuing formal orders.
            </p>
          </div>

          {/* Affected service areas */}
          <div className="pt-5 border-t border-slate-200">
            <div className="flex items-center gap-2 text-[12.5px] font-semibold text-[#10283b] mb-3">
              <MapPin className="w-4 h-4 text-teal-700" />
              <span>Affected wards & service zones</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] text-slate-700">
              {cluster.affectedAreas.map((area, idx) => (
                <React.Fragment key={area}>
                  <span>{area}</span>
                  {idx < cluster.affectedAreas.length - 1 && (
                    <span aria-hidden="true" className="text-slate-300">·</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Sample anonymised grievances */}
          <div className="pt-5 border-t border-slate-200">
            <div className="flex items-center gap-2 text-[12.5px] font-semibold text-[#10283b] mb-3">
              <FileSearch className="w-4 h-4 text-teal-700" />
              <span>Representative anonymised grievances (synthetic)</span>
            </div>
            <div className="divide-y divide-slate-100 border-t border-b border-slate-200">
              {cluster.sampleComplaints.map((item) => (
                <div key={item.id} className="py-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-slate-500">
                    <span className="font-mono font-medium text-slate-700 tabular-nums">
                      {item.id}
                    </span>
                    <span>
                      {item.ward} · {item.date} · Reopened {item.reopenedCount}×
                    </span>
                  </div>
                  <p className="text-[13px] text-slate-700 mt-1.5 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-[13px] font-medium text-slate-700 hover:text-slate-900 bg-white border border-slate-200 rounded-lg transition-colors whitespace-nowrap"
          >
            Close dossier
          </button>

          {hasExistingIntervention ? (
            <div className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-teal-700">
              <CheckCircle2 className="w-4 h-4" />
              <span>Intervention already tracked</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onCreateIntervention(cluster)}
              className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold text-white bg-[#0c3148] hover:bg-[#124260] rounded-lg transition-colors whitespace-nowrap"
            >
              <span>Log preventive intervention</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
