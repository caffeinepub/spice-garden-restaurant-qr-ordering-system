import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { PEAK_HOURS_DATA } from '@/lib/sampleData';

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg shadow-elevated p-3 text-sm">
        <p className="font-semibold text-foreground">{label}</p>
        <p className="text-muted-foreground">
          Orders: <span className="font-bold text-foreground">{payload[0].value}</span>
        </p>
      </div>
    );
  }
  return null;
};

export function PeakHoursChart() {
  const maxOrders = Math.max(...PEAK_HOURS_DATA.map((d) => d.orders));

  return (
    <div className="bg-card rounded-xl border border-border shadow-card p-5">
      <div className="mb-4">
        <h3 className="font-semibold text-foreground">Peak Hours</h3>
        <p className="text-xs text-muted-foreground mt-0.5">Order volume by hour of day</p>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={PEAK_HOURS_DATA} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis
            dataKey="hour"
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(220,38,38,0.05)' }} />
          <Bar dataKey="orders" radius={[4, 4, 0, 0]} maxBarSize={24}>
            {PEAK_HOURS_DATA.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.orders >= maxOrders * 0.7 ? '#dc2626' : entry.orders >= maxOrders * 0.4 ? '#f97316' : '#fca5a5'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
