export type NavSection =
  | 'overview'
  | 'clusters'
  | 'actions'
  | 'tracking'
  | 'hotspots'
  | 'metrics';

export type TimeRange = '7d' | '30d' | '90d';

export type DepartmentKey = 'all' | 'water' | 'power' | 'roads' | 'public_service';

export type SeverityLevel = 'high' | 'needs_review' | 'emerging';

export type InterventionStatus = 'review' | 'progress' | 'done';

export type RecommendationDecision = 'pending' | 'accepted' | 'evidence_requested';

export interface SampleComplaint {
  id: string;
  date: string;
  ward: string;
  summary: string;
  reopenedCount: number;
}

export interface RootCauseCluster {
  id: string;
  title: string;
  department: Exclude<DepartmentKey, 'all'>;
  departmentLabel: string;
  district: string;
  severity: SeverityLevel;
  description: string;
  probableCause: string;
  confidence: number;
  complaintCount: number;
  repeatShare: number;
  recurrenceWindowDays: number;
  affectedAreas: string[];
  evidenceSummary: string;
  sampleComplaints: SampleComplaint[];
  isDemoFlagged?: boolean;
}

export interface PreventiveRecommendation {
  id: string;
  clusterId: string;
  department: Exclude<DepartmentKey, 'all'>;
  departmentLabel: string;
  district: string;
  owner: string;
  confidence: number;
  title: string;
  evidence: string;
  expectedImpact: string;
  decision: RecommendationDecision;
  evidenceNote?: string;
  isDemoFlagged?: boolean;
}

export interface InterventionRecord {
  id: string;
  title: string;
  department: Exclude<DepartmentKey, 'all'>;
  departmentLabel: string;
  owner: string;
  district: string;
  status: InterventionStatus;
  repeatTrendLabel: string;
  repeatDeltaPct: number | null;
  updatedAt: string;
  notes: string;
  sourceClusterId?: string;
}

export interface DistrictHotspot {
  id: string;
  district: string;
  department: Exclude<DepartmentKey, 'all'>;
  departmentLabel: string;
  primaryIssue: string;
  count: number;
  changePct: number;
  repeatRate: number;
  openClusters: number;
  activeInterventions: number;
}

export interface TrendPoint {
  dayIndex: number;
  label: string;
  total: number;
  repeat: number;
}
