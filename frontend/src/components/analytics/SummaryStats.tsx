import { DollarSign, ShoppingBag, TrendingUp, RefreshCw } from 'lucide-react';

const STATS = [
  {
    label: 'Avg. Order Value',
    value: '$42.50',
    icon: DollarSign,
    color: 'text-primary-600',
    bg: 'bg-primary-50',
    change: '+5.2%',
    positive: true,
  },
  {
    label: 'Orders Today',
    value: '74',
    icon: ShoppingBag,
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    change: '+12.1%',
    positive: true,
  },
  {
    label: 'Revenue Today',
    value: '$3,142',
    icon: TrendingUp,
    color: 'text-green-600',
    bg: 'bg-green-50',
    change: '+8.7%',
    positive: true,
  },
  {
    label: 'Table Turnover',
    value: '2.4x',
    icon: RefreshCw,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    change: '-0.3x',
    positive: false,
  },
];

export function SummaryStats() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {STATS.map((stat) => (
        <div
          key={stat.label}
          className="bg-card rounded-xl border border-border shadow-card p-5 hover:shadow-elevated transition-shadow"
        >
          <div className="flex items-center justify-between mb-3">
            <div className={`w-9 h-9 rounded-lg ${stat.bg} flex items-center justify-center`}>
              <stat.icon size={18} className={stat.color} />
            </div>
            <span
              className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                stat.positive ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
              }`}
            >
              {stat.change}
            </span>
          </div>
          <p className="text-2xl font-bold text-foreground">{stat.value}</p>
          <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
