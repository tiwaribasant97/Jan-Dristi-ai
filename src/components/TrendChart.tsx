import React, { useState } from 'react';
import { DepartmentKey, TimeRange, TrendPoint } from '../types/grievance';
import { DEPARTMENT_LABELS } from '../data/syntheticData';

interface TrendChartProps {
  data: TrendPoint[];
  department: DepartmentKey;
  onChangeDepartment: (dept: DepartmentKey) => void;
  timeRange: TimeRange;
  demoActive: boolean;
}

export const TrendChart: React.FC<TrendChartProps> = ({
  data,
  department,
  onChangeDepartment,
  timeRange,
  demoActive,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const W = 640;
  const H = 232;
  const L = 44;
  const R = 16;
  const T = 18;
  const B = 30;
  const iw = W - L - R;
  const ih = H - T - B;

  const maxVal = Math.max(800, ...data.map((d) => d.total));
  const yCeiling = Math.ceil(maxVal / 200) * 200;
  const yTicks = [0, yCeiling * 0.25, yCeiling * 0.5, yCeiling * 0.75, yCeiling];

  const getX = (i: number) =>
    data.length <= 1 ? L : L + (i * iw) / (data.length - 1);
  const getY = (val: number) => T + ih - (val / yCeiling) * ih;

  const totalPath = data
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(d.total).toFixed(1)}`)
    .join(' ');
  const repeatPath = data
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(d.repeat).toFixed(1)}`)
    .join(' ');
  const areaPath =
    data.length > 0
      ? `${totalPath} L ${getX(data.length - 1).toFixed(1)} ${(T + ih).toFixed(1)} L ${getX(0).toFixed(1)} ${(T + ih).toFixed(1)} Z`
      : '';

  const xTickIndices =
    data.length <= 7
      ? data.map((_, i) => i)
      : data.length <= 18
        ? [0, 3, 6, 9, 12, 15, data.length - 1]
        : [0, 5, 10, 15, 20, 25, data.length - 1];

  const demoMarkerIndex =
    timeRange === '7d' ? 3 : timeRange === '90d' ? 14 : 23;

  const hoveredPoint = hoveredIdx !== null ? data[hoveredIdx] : null;
  const periodSubtitle =
    timeRange === '7d'
      ? 'last 7 days'
      : timeRange === '90d'
        ? 'last 90 days'
        : 'last 30 days';

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 min-w-0 flex flex-col">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
        <div>
          <h3 className="text-[15px] font-bold text-[#10283b] tracking-tight">
            Grievance trend
          </h3>
          <p className="text-[12.5px] text-slate-500 mt-1">
            Complaints received vs recurring · {periodSubtitle}
          </p>
        </div>

        <div className="shrink-0">
          <label htmlFor="trend-dept-filter" className="sr-only">
            Filter trend by department
          </label>
          <select
            id="trend-dept-filter"
            value={department}
            onChange={(e) => onChangeDepartment(e.target.value as DepartmentKey)}
            className="bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg px-3 py-1.5 text-[12px] font-medium text-slate-700 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            {(Object.keys(DEPARTMENT_LABELS) as DepartmentKey[]).map((key) => (
              <option key={key} value={key}>
                {DEPARTMENT_LABELS[key]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="relative w-full h-[225px] select-none">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-full overflow-visible"
          role="img"
          aria-label="Complaint trend line chart comparing total and repeat grievances"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <defs>
            <linearGradient id="jdTealArea" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#0d9488" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#0d9488" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Horizontal grid lines */}
          {yTicks.map((tick) => {
            const yPos = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1={L}
                  y1={yPos}
                  x2={W - R}
                  y2={yPos}
                  stroke="#eef2f6"
                  strokeWidth="1"
                />
                <text
                  x={L - 10}
                  y={yPos + 4}
                  textAnchor="end"
                  fill="#94a3b8"
                  fontSize="10.5"
                  className="font-mono tabular-nums"
                >
                  {Math.round(tick)}
                </text>
              </g>
            );
          })}

          {/* Demo intervention vertical marker */}
          {demoActive && demoMarkerIndex < data.length && (
            <g>
              <line
                x1={getX(demoMarkerIndex)}
                y1={T}
                x2={getX(demoMarkerIndex)}
                y2={T + ih}
                stroke="#0d9488"
                strokeWidth="1.25"
                strokeDasharray="4 4"
              />
              <text
                x={Math.min(getX(demoMarkerIndex) + 6, W - 115)}
                y={T + 10}
                fill="#0f766e"
                fontSize="10"
                fontWeight="600"
              >
                Prevention applied
              </text>
            </g>
          )}

          {/* Area fill */}
          {areaPath && <path d={areaPath} fill="url(#jdTealArea)" />}

          {/* Curves */}
          {totalPath && (
            <path
              d={totalPath}
              fill="none"
              stroke="#0d9488"
              strokeWidth="2.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          {repeatPath && (
            <path
              d={repeatPath}
              fill="none"
              stroke="#2563eb"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Hover vertical guideline + dots */}
          {hoveredIdx !== null && hoveredPoint && (
            <g>
              <line
                x1={getX(hoveredIdx)}
                y1={T}
                x2={getX(hoveredIdx)}
                y2={T + ih}
                stroke="#cbd5e1"
                strokeWidth="1"
              />
              <circle
                cx={getX(hoveredIdx)}
                cy={getY(hoveredPoint.total)}
                r="4.5"
                fill="#0d9488"
                stroke="#ffffff"
                strokeWidth="2"
              />
              <circle
                cx={getX(hoveredIdx)}
                cy={getY(hoveredPoint.repeat)}
                r="4"
                fill="#2563eb"
                stroke="#ffffff"
                strokeWidth="2"
              />
            </g>
          )}

          {/* X-axis tick labels */}
          {xTickIndices.map((idx) => (
            <text
              key={idx}
              x={getX(idx)}
              y={H - 8}
              textAnchor="middle"
              fill="#94a3b8"
              fontSize="10.5"
              className="font-mono tabular-nums"
            >
              {data[idx]?.dayIndex}
            </text>
          ))}

          {/* Invisible interactive hit columns */}
          {data.map((_, idx) => {
            const colWidth = data.length > 1 ? iw / (data.length - 1) : iw;
            return (
              <rect
                key={idx}
                x={Math.max(L, getX(idx) - colWidth / 2)}
                y={T}
                width={colWidth}
                height={ih}
                fill="transparent"
                className="cursor-crosshair"
                onMouseEnter={() => setHoveredIdx(idx)}
                onFocus={() => setHoveredIdx(idx)}
              />
            );
          })}
        </svg>

        {/* Interactive tooltip */}
        {hoveredIdx !== null && hoveredPoint && (
          <div
            className="pointer-events-none absolute top-2 bg-[#071c2d] text-white rounded-lg px-3 py-2 text-[11.5px] shadow-lg z-10 min-w-[152px]"
            style={{
              left:
                hoveredIdx > data.length * 0.65
                  ? 'auto'
                  : `${Math.min(72, Math.max(8, (hoveredIdx / Math.max(1, data.length - 1)) * 100))}%`,
              right: hoveredIdx > data.length * 0.65 ? '16px' : 'auto',
            }}
          >
            <div className="font-semibold text-[#94b8cf] mb-1">
              {hoveredPoint.label} · {DEPARTMENT_LABELS[department]}
            </div>
            <div className="flex items-center justify-between gap-4 tabular-nums font-mono">
              <span className="text-teal-300">Total</span>
              <span className="font-semibold">{hoveredPoint.total.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between gap-4 tabular-nums font-mono mt-0.5">
              <span className="text-blue-300">Repeat</span>
              <span className="font-semibold">
                {hoveredPoint.repeat.toLocaleString()} (
                {((hoveredPoint.repeat / Math.max(1, hoveredPoint.total)) * 100).toFixed(1)}%)
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-3 border-t border-slate-100 text-[12px] text-slate-500">
        <div className="flex items-center gap-5">
          <span className="inline-flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-[3px] bg-[#0d9488]" aria-hidden="true" />
            <span>Total complaints</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-[3px] bg-[#2563eb]" aria-hidden="true" />
            <span>Repeat complaints</span>
          </span>
        </div>
        <span className="text-[11.5px] text-slate-400">
          Hover chart points to inspect daily repeat ratio
        </span>
      </div>
    </section>
  );
};
