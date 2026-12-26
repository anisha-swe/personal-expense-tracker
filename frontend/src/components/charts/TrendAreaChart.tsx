import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { CurrencyConfig, MonthlyTotalPoint } from '../../types/expense';
import { formatCurrency } from '../../utils/format';

interface TrendAreaChartProps {
  data: MonthlyTotalPoint[];
  currency: CurrencyConfig;
  height?: number;
}

export function TrendAreaChart({
  data,
  currency,
  height = 280,
}: TrendAreaChartProps) {
  return (
    <div style={{ height }} className="w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 12, left: 0, bottom: 4 }}
        >
          <defs>
            <linearGradient id="emeraldTrendFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#059669" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#059669" stopOpacity={0.01} />
            </linearGradient>
          </defs>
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
            content={({ active, payload }) => {
              if (!active || !payload || !payload.length) return null;
              const point = payload[0].payload as MonthlyTotalPoint;
              return (
                <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 shadow-md">
                  <p className="text-xs font-medium text-slate-500">
                    {point.label}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-emerald-700 tabular-nums">
                    {formatCurrency(point.total, currency)}
                  </p>
                  <p className="text-[11px] text-slate-500 tabular-nums">
                    {point.count} {point.count === 1 ? 'transaction' : 'transactions'}
                  </p>
                </div>
              );
            }}
          />
          <Area
            type="monotone"
            dataKey="total"
            stroke="#059669"
            strokeWidth={2.2}
            fill="url(#emeraldTrendFill)"
            activeDot={{ r: 5, fill: '#059669', stroke: '#ffffff', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
