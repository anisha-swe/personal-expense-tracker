import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { CurrencyConfig, MonthlyTotalPoint } from '../../types/expense';
import { formatCurrency } from '../../utils/format';

interface MonthlyBarChartProps {
  data: MonthlyTotalPoint[];
  currency: CurrencyConfig;
  height?: number;
}

export function MonthlyBarChart({
  data,
  currency,
  height = 280,
}: MonthlyBarChartProps) {
  return (
    <div style={{ height }} className="w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 10, right: 12, left: 0, bottom: 4 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#e2e8f0"
          />
          <XAxis
            dataKey="shortLabel"
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#64748b', fontSize: 12 }}
            dy={8}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            width={64}
            tick={{ fill: '#64748b', fontSize: 12 }}
            tickFormatter={(value: number) =>
              formatCurrency(value, currency, { compact: true })
            }
          />
          <Tooltip
            cursor={{ fill: '#f1f5f9' }}
            content={({ active, payload }) => {
              if (!active || !payload || !payload.length) return null;
              const point = payload[0].payload as MonthlyTotalPoint;
              return (
                <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 shadow-md">
                  <p className="text-xs font-medium text-slate-500">
                    {point.label}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900 tabular-nums">
                    {formatCurrency(point.total, currency)}
                  </p>
                  <p className="text-[11px] text-slate-500 tabular-nums">
                    {point.count} {point.count === 1 ? 'transaction' : 'transactions'}
                  </p>
                </div>
              );
            }}
          />
          <Bar
            dataKey="total"
            fill="#0f172a"
            radius={[6, 6, 0, 0]}
            maxBarSize={42}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
