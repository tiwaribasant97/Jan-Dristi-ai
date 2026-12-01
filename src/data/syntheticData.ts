import {
  DepartmentKey,
  DistrictHotspot,
  InterventionRecord,
  PreventiveRecommendation,
  RootCauseCluster,
  TimeRange,
  TrendPoint,
} from '../types/grievance';

export const DEPARTMENT_LABELS: Record<DepartmentKey, string> = {
  all: 'All departments',
  water: 'Water supply',
  power: 'Electricity',
  roads: 'Roads',
  public_service: 'Public service',
};

export const INITIAL_HOTSPOTS: DistrictHotspot[] = [
  {
    id: 'hs-bhopal',
    district: 'Bhopal',
    department: 'water',
    departmentLabel: 'Water supply',
    primaryIssue: 'Low pressure',
    count: 428,
    changePct: 24,
    repeatRate: 24.8,
    openClusters: 7,
    activeInterventions: 4,
  },
  {
    id: 'hs-indore',
    district: 'Indore',
    department: 'power',
    departmentLabel: 'Electricity',
    primaryIssue: 'Frequent outage',
    count: 316,
    changePct: 18,
    repeatRate: 21.4,
    openClusters: 6,
    activeInterventions: 3,
  },
  {
    id: 'hs-jabalpur',
    district: 'Jabalpur',
    department: 'roads',
    departmentLabel: 'Roads',
    primaryIssue: 'Pothole recurrence',
    count: 209,
    changePct: 12,
    repeatRate: 17.9,
    openClusters: 4,
    activeInterventions: 3,
  },
  {
    id: 'hs-gwalior',
    district: 'Gwalior',
    department: 'public_service',
    departmentLabel: 'Public service',
    primaryIssue: 'Service delay',
    count: 184,
    changePct: 9,
    repeatRate: 15.2,
    openClusters: 4,
    activeInterventions: 2,
  },
  {
    id: 'hs-ujjain',
    district: 'Ujjain',
    department: 'water',
    departmentLabel: 'Water supply',
    primaryIssue: 'Irregular supply schedule',
    count: 162,
    changePct: 11,
    repeatRate: 16.5,
    openClusters: 3,
    activeInterventions: 2,
  },
  {
    id: 'hs-sagar',
    district: 'Sagar',
    department: 'power',
    departmentLabel: 'Electricity',
    primaryIssue: 'Transformer voltage drop',
    count: 147,
    changePct: 7,
    repeatRate: 14.1,
    openClusters: 3,
    activeInterventions: 1,
  },
  {
    id: 'hs-rewa',
    district: 'Rewa',
    department: 'roads',
    departmentLabel: 'Roads',
    primaryIssue: 'Waterlogging & shoulder erosion',
    count: 129,
    changePct: 14,
    repeatRate: 18.0,
    openClusters: 3,
    activeInterventions: 1,
  },
  {
    id: 'hs-satna',
    district: 'Satna',
    department: 'public_service',
    departmentLabel: 'Public service',
    primaryIssue: 'Certificate turnaround lag',
    count: 114,
    changePct: 5,
    repeatRate: 12.8,
    openClusters: 2,
    activeInterventions: 2,
  },
];

export const INITIAL_CLUSTERS: RootCauseCluster[] = [
  {
    id: 'cl-bhopal-water',
    title: 'Recurring low water pressure',
    department: 'water',
    departmentLabel: 'Water supply',
    district: 'Bhopal',
    severity: 'high',
    description:
      'Multiple complaints mention low pressure and interrupted supply in adjacent service areas. Possible shared infrastructure issue.',
    probableCause: 'Pipeline / pump',
    confidence: 84,
    complaintCount: 428,
    repeatShare: 41,
    recurrenceWindowDays: 14,
    affectedAreas: ['Kolar Road Zone 18', 'Arera Colony E-7', 'Shahpura Sector B'],
    evidenceSummary:
      '63% of 428 grievances cite insufficient morning pressure; 41% reopen or recur within 14 days along the same distribution feeder main.',
    sampleComplaints: [
      {
        id: 'CMH-181-90412',
        date: '2 days ago',
        ward: 'Ward 80 · Kolar Road',
        summary: 'Morning supply pressure drops to a trickle after 6:20 AM; second filing this month.',
        reopenedCount: 2,
      },
      {
        id: 'CMH-181-89941',
        date: '4 days ago',
        ward: 'Ward 46 · Arera E-7',
        summary: 'Tail-end residences receiving less than 15 minutes of supply despite valve scheduling.',
        reopenedCount: 3,
      },
      {
        id: 'CMH-181-89105',
        date: '7 days ago',
        ward: 'Ward 49 · Shahpura B',
        summary: 'Repeated low-pressure grievance marked resolved without pump head inspection.',
        reopenedCount: 2,
      },
    ],
  },
  {
    id: 'cl-indore-power',
    title: 'Repeated feeder outages',
    department: 'power',
    departmentLabel: 'Electricity',
    district: 'Indore',
    severity: 'needs_review',
    description:
      'Complaints recur after closure and cluster around similar time windows. Possible feeder-level reliability issue.',
    probableCause: 'Feeder fault',
    confidence: 78,
    complaintCount: 316,
    repeatShare: 36,
    recurrenceWindowDays: 10,
    affectedAreas: ['Vijay Nagar Feeder 11kV', 'Nipania Ring', 'Palasia Zone 4'],
    evidenceSummary:
      '316 complaints show sharp clustering between 19:00 and 22:30 peak load hours; 36% return within 10 days of ticket closure.',
    sampleComplaints: [
      {
        id: 'CMH-181-90288',
        date: '1 day ago',
        ward: 'Zone 8 · Vijay Nagar',
        summary: 'Evening tripping three times a week between 8 PM and 9:30 PM on 11kV feeder.',
        reopenedCount: 2,
      },
      {
        id: 'CMH-181-89620',
        date: '5 days ago',
        ward: 'Zone 11 · Nipania',
        summary: 'Frequent voltage fluctuation followed by 40-minute outage after previous ticket closure.',
        reopenedCount: 1,
      },
    ],
  },
  {
    id: 'cl-jabalpur-roads',
    title: 'Pothole repair recurrence',
    department: 'roads',
    departmentLabel: 'Roads',
    district: 'Jabalpur',
    severity: 'emerging',
    description:
      'Road damage complaints return after reported repairs. Possible drainage or repair-quality concern.',
    probableCause: 'Drainage / quality',
    confidence: 71,
    complaintCount: 209,
    repeatShare: 29,
    recurrenceWindowDays: 21,
    affectedAreas: ['Wright Town Arterial', 'Madan Mahal Link', 'Napier Town Ward 24'],
    evidenceSummary:
      '209 complaints reference surface breakdown within 3 weeks of patch completion, coinciding with blocked roadside storm drains.',
    sampleComplaints: [
      {
        id: 'CMH-181-90119',
        date: '3 days ago',
        ward: 'Ward 24 · Napier Town',
        summary: 'Patched road segment near storm culvert broke open again after standing water accumulated.',
        reopenedCount: 2,
      },
      {
        id: 'CMH-181-88914',
        date: '9 days ago',
        ward: 'Ward 31 · Wright Town',
        summary: 'Recurring carriageway depression at junction previously marked repaired last month.',
        reopenedCount: 1,
      },
    ],
  },
  {
    id: 'cl-gwalior-service',
    title: 'Lok Seva counter backlog delays',
    department: 'public_service',
    departmentLabel: 'Public service',
    district: 'Gwalior',
    severity: 'needs_review',
    description:
      'Citizens repeatedly escalate delayed income and domicile certificate verification across urban tehsil counters.',
    probableCause: 'Capacity / workflow',
    confidence: 74,
    complaintCount: 184,
    repeatShare: 27,
    recurrenceWindowDays: 12,
    affectedAreas: ['Lashkar Lok Seva Kendra', 'Morar Counter 2', 'City Centre Tehsil'],
    evidenceSummary:
      '184 complaints cite SLA breach beyond 7 working days; 58% stall at field patwari verification handoff.',
    sampleComplaints: [
      {
        id: 'CMH-181-89773',
        date: '2 days ago',
        ward: 'Lashkar Urban',
        summary: 'Domicile certificate pending verification for 14 days despite complete document upload.',
        reopenedCount: 1,
      },
    ],
  },
  {
    id: 'cl-ujjain-water',
    title: 'Tail-end irregular supply timing',
    department: 'water',
    departmentLabel: 'Water supply',
    district: 'Ujjain',
    severity: 'emerging',
    description:
      'Ward clusters report unannounced shifts in water release timings leading to missed household storage cycles.',
    probableCause: 'Valve scheduling',
    confidence: 69,
    complaintCount: 162,
    repeatShare: 24,
    recurrenceWindowDays: 16,
    affectedAreas: ['Freeganj South', 'Nanakheda Zone 3', 'Rishi Nagar'],
    evidenceSummary:
      '162 grievances mention inconsistent release windows differing by 90+ minutes from published ward timetables.',
    sampleComplaints: [
      {
        id: 'CMH-181-89410',
        date: '6 days ago',
        ward: 'Ward 38 · Nanakheda',
        summary: 'Water release shifted without notice twice this week; elderly households missed supply.',
        reopenedCount: 1,
      },
    ],
  },
  {
    id: 'cl-sagar-power',
    title: 'Distribution transformer voltage sag',
    department: 'power',
    departmentLabel: 'Electricity',
    district: 'Sagar',
    severity: 'emerging',
    description:
      'Agricultural and peri-urban feeders report low evening voltage causing pump tripping and repeat helpline calls.',
    probableCause: 'Transformer load imbalance',
    confidence: 67,
    complaintCount: 147,
    repeatShare: 22,
    recurrenceWindowDays: 18,
    affectedAreas: ['Makronia Belt', 'Civil Lines East', 'Tili Ward'],
    evidenceSummary:
      '147 grievances indicate single-phase imbalance on three 250 kVA distribution transformers during evening demand.',
    sampleComplaints: [
      {
        id: 'CMH-181-89008',
        date: '8 days ago',
        ward: 'Makronia Sector 2',
        summary: 'Low voltage every evening preventing domestic water motors from starting.',
        reopenedCount: 1,
      },
    ],
  },
];

export const DEMO_CLUSTER: RootCauseCluster = {
  id: 'cl-bhopal-kolar-demo',
  title: 'Booster valve pressure drop — Kolar Zone 18',
  department: 'water',
  departmentLabel: 'Water supply',
  district: 'Bhopal',
  severity: 'high',
  description:
    'Newly surfaced surge of 68 correlated low-pressure filings within 72 hours traced to a shared booster valve assembly.',
  probableCause: 'Booster valve seal wear',
  confidence: 89,
  complaintCount: 68,
  repeatShare: 52,
  recurrenceWindowDays: 7,
  affectedAreas: ['Kolar Sector C', 'Danish Kunj', 'Bairagarh Chichli'],
  evidenceSummary:
    'Synthetic prevention demo signal: 68 grievances in 72 hours share identical morning pressure-drop timestamps; field pressure gauge check recommended before escalation.',
  sampleComplaints: [
    {
      id: 'CMH-181-91004',
      date: 'Today · 07:40',
      ward: 'Ward 81 · Danish Kunj',
      summary: 'Zero pressure on first-floor lines since Tuesday morning; neighbours across street affected.',
      reopenedCount: 2,
    },
    {
      id: 'CMH-181-90988',
      date: 'Yesterday · 08:15',
      ward: 'Ward 80 · Kolar Sector C',
      summary: 'Water supply stops after 10 minutes despite overhead tank release schedule.',
      reopenedCount: 1,
    },
  ],
  isDemoFlagged: true,
};

export const INITIAL_RECOMMENDATIONS: PreventiveRecommendation[] = [
  {
    id: 'rec-bhopal-pipeline',
    clusterId: 'cl-bhopal-water',
    department: 'water',
    departmentLabel: 'Water supply',
    district: 'Bhopal',
    owner: 'Bhopal zone',
    confidence: 84,
    title: 'Inspect shared pipeline and pump pressure',
    evidence:
      'Evidence: 428 complaints in the period; 63% mention low pressure; 41% recur within 14 days in nearby service areas. Hypothesis needs field verification.',
    expectedImpact: 'Projected −18% to −24% drop in repeat water grievances across Kolar & Arera wards.',
    decision: 'pending',
  },
  {
    id: 'rec-indore-feeder',
    clusterId: 'cl-indore-power',
    department: 'power',
    departmentLabel: 'Electricity',
    district: 'Indore',
    owner: 'Indore circle',
    confidence: 78,
    title: 'Review feeder-level outage logs',
    evidence:
      'Evidence: 316 complaints; repeated outage descriptions align within recurring time windows. Validate against feeder logs before assigning a cause.',
    expectedImpact: 'Projected −15% reduction in repeat peak-hour outage filings in Vijay Nagar circle.',
    decision: 'pending',
  },
  {
    id: 'rec-jabalpur-drainage',
    clusterId: 'cl-jabalpur-roads',
    department: 'roads',
    departmentLabel: 'Roads',
    district: 'Jabalpur',
    owner: 'Jabalpur ward',
    confidence: 71,
    title: 'Audit roadside storm drains prior to resurfacing',
    evidence:
      'Evidence: 209 complaints; 29% recur within 21 days of patch closure along uncleaned storm drainage stretches.',
    expectedImpact: 'Projected −20% drop in repeat pothole filings along arterial road segments.',
    decision: 'pending',
  },
  {
    id: 'rec-gwalior-staffing',
    clusterId: 'cl-gwalior-service',
    department: 'public_service',
    departmentLabel: 'Public service',
    district: 'Gwalior',
    owner: 'Gwalior district',
    confidence: 74,
    title: 'Rebalance Lok Seva verification queue handoffs',
    evidence:
      'Evidence: 184 complaints; 58% stall beyond 7 days at field verification handoff across Lashkar & Morar counters.',
    expectedImpact: 'Projected −16% reduction in SLA-breach escalation calls.',
    decision: 'pending',
  },
];

export const DEMO_RECOMMENDATION: PreventiveRecommendation = {
  id: 'rec-bhopal-booster-demo',
  clusterId: 'cl-bhopal-kolar-demo',
  department: 'water',
  departmentLabel: 'Water supply',
  district: 'Bhopal',
  owner: 'Bhopal Kolar subdivision',
  confidence: 89,
  title: 'Pressure-test Kolar Zone 18 booster valve assembly',
  evidence:
    'Demo evidence: 68 correlated low-pressure filings in 72 hours across adjacent wards; 52% repeat callers. Field engineer verification required before scheduling valve replacement.',
  expectedImpact: 'Estimated −31% drop in repeat calls in Kolar Zone 18 within 14 days.',
  decision: 'pending',
  isDemoFlagged: true,
};

export const INITIAL_INTERVENTIONS: InterventionRecord[] = [
  {
    id: 'int-01',
    title: 'Pipeline pressure inspection',
    department: 'water',
    departmentLabel: 'Water supply',
    owner: 'Bhopal zone',
    district: 'Bhopal',
    status: 'progress',
    repeatTrendLabel: '↓ 12%*',
    repeatDeltaPct: -12,
    updatedAt: 'Updated 2h ago',
    notes: 'Acoustic leak and pump discharge head tests underway along Kolar feeder.',
    sourceClusterId: 'cl-bhopal-water',
  },
  {
    id: 'int-02',
    title: 'Feeder outage validation',
    department: 'power',
    departmentLabel: 'Electricity',
    owner: 'Indore circle',
    district: 'Indore',
    status: 'review',
    repeatTrendLabel: 'Pending',
    repeatDeltaPct: null,
    updatedAt: 'Updated 5h ago',
    notes: 'Awaiting SCADA tripping log cross-check from 11kV Vijay Nagar substation.',
    sourceClusterId: 'cl-indore-power',
  },
  {
    id: 'int-03',
    title: 'Drainage clearance & road repair',
    department: 'roads',
    departmentLabel: 'Roads',
    owner: 'Jabalpur ward',
    district: 'Jabalpur',
    status: 'done',
    repeatTrendLabel: '↓ 21%*',
    repeatDeltaPct: -21,
    updatedAt: 'Completed 3d ago',
    notes: 'Culvert desilting completed prior to hot-mix resurfacing on Ward 24 corridor.',
    sourceClusterId: 'cl-jabalpur-roads',
  },
  {
    id: 'int-04',
    title: 'Service counter staffing review',
    department: 'public_service',
    departmentLabel: 'Public service',
    owner: 'Gwalior district',
    district: 'Gwalior',
    status: 'progress',
    repeatTrendLabel: 'Monitoring',
    repeatDeltaPct: null,
    updatedAt: 'Updated 1d ago',
    notes: 'Temporary verification desk deployed for Lashkar Lok Seva Kendra backlog.',
    sourceClusterId: 'cl-gwalior-service',
  },
];

const BASE_30D_TOTAL = [
  390, 420, 405, 460, 445, 490, 470, 520, 510, 480, 550, 530, 570, 560, 590,
  540, 610, 580, 620, 600, 640, 610, 660, 630, 690, 650, 710, 680, 730, 700,
];

const BASE_30D_REPEAT = [
  74, 79, 76, 88, 84, 92, 90, 97, 95, 89, 103, 99, 106, 104, 110,
  101, 114, 108, 116, 112, 120, 115, 123, 118, 129, 122, 133, 127, 136, 130,
];

export function generateTrendSeries(
  department: DepartmentKey,
  timeRange: TimeRange,
  demoActive: boolean
): TrendPoint[] {
  const mult =
    department === 'water'
      ? 1.12
      : department === 'power'
        ? 0.83
        : department === 'roads'
          ? 0.67
          : department === 'public_service'
            ? 0.56
            : 1;

  if (timeRange === '7d') {
    const sliceTotal = BASE_30D_TOTAL.slice(-7);
    const sliceRepeat = BASE_30D_REPEAT.slice(-7);
    return sliceTotal.map((v, i) => {
      const factorT = demoActive && i >= 3 ? 0.78 : 1;
      const factorR = demoActive && i >= 3 ? 0.61 : 1;
      return {
        dayIndex: i + 1,
        label: `Day ${i + 1}`,
        total: Math.round(v * mult * factorT),
        repeat: Math.round(sliceRepeat[i] * mult * factorR),
      };
    });
  }

  if (timeRange === '90d') {
    // 18 5-day intervals across 90 days
    return Array.from({ length: 18 }, (_, i) => {
      const baseIdx = Math.min(29, Math.floor((i / 17) * 29));
      const seasonalWave = 0.88 + 0.14 * Math.sin(i * 0.45);
      const factorT = demoActive && i >= 14 ? 0.79 : 1;
      const factorR = demoActive && i >= 14 ? 0.62 : 1;
      return {
        dayIndex: (i + 1) * 5,
        label: `Day ${(i + 1) * 5}`,
        total: Math.round(BASE_30D_TOTAL[baseIdx] * mult * seasonalWave * factorT),
        repeat: Math.round(BASE_30D_REPEAT[baseIdx] * mult * seasonalWave * factorR),
      };
    });
  }

  // Default 30d matching exact nivaranx.netlify.app profile
  return BASE_30D_TOTAL.map((v, i) => {
    const factorT = demoActive && i > 22 ? 0.78 : 1;
    const factorR = demoActive && i > 22 ? 0.61 : 1;
    return {
      dayIndex: i + 1,
      label: `Day ${i + 1}`,
      total: Math.round(v * mult * factorT),
      repeat: Math.round(BASE_30D_REPEAT[i] * mult * factorR),
    };
  });
}

export const DEPARTMENT_IMPACT_DATA = [
  {
    department: 'Water supply',
    baselineRepeat: 23.4,
    currentRepeat: 19.1,
    interventionsClosed: 9,
    avoidedEstimates: 412,
  },
  {
    department: 'Electricity',
    baselineRepeat: 20.8,
    currentRepeat: 18.2,
    interventionsClosed: 7,
    avoidedEstimates: 285,
  },
  {
    department: 'Roads',
    baselineRepeat: 19.5,
    currentRepeat: 15.8,
    interventionsClosed: 6,
    avoidedEstimates: 214,
  },
  {
    department: 'Public service',
    baselineRepeat: 16.9,
    currentRepeat: 14.6,
    interventionsClosed: 4,
    avoidedEstimates: 168,
  },
];
