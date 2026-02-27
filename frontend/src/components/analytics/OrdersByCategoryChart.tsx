import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { ORDERS_BY_CATEGORY } from '@/lib/sampleData';

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ name: string; value: number; payload: { color: string } }> }) => {
  if (active && payload && payload.length) {
    const total = ORDERS_BY_CATEGORY.reduce((s, i) => s + i.value, 0);
    return (
      <div className="bg-card border border-border rounded-lg shadow-elevated p-3 text-sm">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: payload[0].payload.color }} />
          <span className="font-semibold text-foreground">{payload[0].name}</span>
        </div>
        <p className="text-muted-foreground">
          {payload[0].value} orders ({Math.round((payload[0].value / total) * 100)}%)
        </p>
      </div>
    );
  }
  return null;
};

export function OrdersByCategoryChart() {
  return (
    <div className="bg-card rounded-xl border border-border shadow-card p-5">
      <div className="mb-4">
        <h3 className="font-semibold text-foreground">Orders by Category</h3>
        <p className="text-xs text-muted-foreground mt-0.5">Distribution this month</p>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={ORDERS_BY_CATEGORY}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={3}
            dataKey="value"
          >
            {ORDERS_BY_CATEGORY.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={8}
            formatter={(value) => (
              <span style={{ fontSize: '12px', color: '#64748b' }}>{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
