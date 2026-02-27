import { DollarSign, ShoppingBag, Table2, Users, Clock } from 'lucide-react';
import { KPICard } from '@/components/dashboard/KPICard';
import { RevenueChart } from '@/components/dashboard/RevenueChart';
import { LiveOrdersPanel } from '@/components/dashboard/LiveOrdersPanel';
import { TopSellingItems } from '@/components/dashboard/TopSellingItems';
import { SAMPLE_ORDERS, SAMPLE_TABLES } from '@/lib/sampleData';

export function Dashboard() {
  const activeOrders = SAMPLE_ORDERS.filter((o) => o.status !== 'served').length;
  const occupiedTables = SAMPLE_TABLES.filter((t) => t.status === 'occupied').length;
  const todayRevenue = SAMPLE_ORDERS.reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="p-6 lg:p-8 max-w-[1400px] mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-medium text-muted-foreground bg-muted px-2.5 py-1 rounded-full">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </span>
        </div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Welcome back! Here's what's happening at Spice Garden today.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KPICard
          title="Today's Revenue"
          value={`$${todayRevenue.toLocaleString()}`}
          icon={DollarSign}
          trend={{ value: 12.5, label: 'vs yesterday' }}
          accent
        />
        <KPICard
          title="Total Orders"
          value={String(SAMPLE_ORDERS.length)}
          subtitle="Today"
          icon={ShoppingBag}
          trend={{ value: 8.2, label: 'vs yesterday' }}
          iconColor="text-orange-600"
          iconBg="bg-orange-50"
        />
        <KPICard
          title="Active Tables"
          value={`${occupiedTables}/${SAMPLE_TABLES.length}`}
          subtitle="Currently occupied"
          icon={Table2}
          trend={{ value: 3, label: 'vs last hour' }}
          iconColor="text-blue-600"
          iconBg="bg-blue-50"
        />
        <KPICard
          title="Active Orders"
          value={String(activeOrders)}
          subtitle="In progress"
          icon={Clock}
          trend={{ value: -2, label: 'vs last hour' }}
          iconColor="text-purple-600"
          iconBg="bg-purple-50"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <div>
          <LiveOrdersPanel />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <TopSellingItems />
        {/* Quick Stats */}
        <div className="bg-card rounded-xl border border-border shadow-card p-5">
          <h3 className="font-semibold text-foreground mb-4">Quick Stats</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Avg. Order Value', value: '$42', icon: DollarSign, color: 'text-primary-600', bg: 'bg-primary-50' },
              { label: 'Table Turnover', value: '2.4x', icon: Table2, color: 'text-blue-600', bg: 'bg-blue-50' },
              { label: 'Avg. Wait Time', value: '18 min', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
              { label: 'Guests Today', value: '148', icon: Users, color: 'text-green-600', bg: 'bg-green-50' },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <div className={`w-9 h-9 rounded-lg ${stat.bg} flex items-center justify-center flex-shrink-0`}>
                  <stat.icon size={16} className={stat.color} />
                </div>
                <div>
                  <p className="text-lg font-bold text-foreground leading-tight">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
