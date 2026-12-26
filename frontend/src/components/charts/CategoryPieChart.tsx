import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import type { CategoryTotalPoint, CurrencyConfig } from '../../types/expense';
import { formatCurrency } from '../../utils/format';

interface CategoryPieChartProps {
  data: CategoryTotalPoint[];
  currency: CurrencyConfig;
  height?: number;
  showLegend?: boolean;
}

export function CategoryPieChart({
  data,
  currency,
  height = 240,
  showLegend = true,
}: CategoryPieChartProps) {
  if (data.length === 0) {
    return (
      <div
        style={{ height }}
        className="flex items-center justify-center text-sm text-slate-400"
      >
        No category data available yet.
      </div>
    );
  }

  return (
    <div className="w-full min-w-0">
      <div style={{ height }} className="w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="total"
              nameKey="category"
              cx="50%"
              cy="50%"
              innerRadius={58}
              outerRadius={88}
              paddingAngle={2}
              strokeWidth={0}
            >
              {data.map((entry) => (
                <Cell key={entry.category} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload || !payload.length) return null;
                const point = payload[0].payload as CategoryTotalPoint;
                return (
                  <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 shadow-md">
                    <p className="text-xs font-medium text-slate-500">
                      {point.category}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900 tabular-nums">
                      {formatCurrency(point.total, currency)}
                    </p>
                    <p className="text-[11px] text-slate-500 tabular-nums">
                      {point.percentage}% of total · {point.count}{' '}
                      {point.count === 1 ? 'entry' : 'entries'}
                    </p>
                  </div>
                );
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {showLegend && (
        <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
          {data.map((entry) => (
            <li
              key={entry.category}
              className="flex items-center justify-between gap-2 min-w-0"
            >
              <span className="flex items-center gap-2 text-slate-700 truncate">
                <span
                  className="w-2.5 h-2.5 rounded-[3px] shrink-0"
                  style={{ backgroundColor: entry.color }}
                  aria-hidden="true"
                />
                <span className="truncate">{entry.category}</span>
              </span>
              <span className="text-slate-500 tabular-nums shrink-0">
                {entry.percentage}%
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
