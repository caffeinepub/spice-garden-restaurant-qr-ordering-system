import { SummaryStats } from '@/components/analytics/SummaryStats';
import { DailyRevenueChart } from '@/components/analytics/DailyRevenueChart';
import { OrdersByCategoryChart } from '@/components/analytics/OrdersByCategoryChart';
import { PeakHoursChart } from '@/components/analytics/PeakHoursChart';

export function Analytics() {
  return (
    <div className="p-6 lg:p-8 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Performance insights for Spice Garden Restaurant
        </p>
      </div>

      {/* Summary Stats */}
      <div className="mb-6">
        <SummaryStats />
      </div>

      {/* Charts Row 1 */}
      <div className="mb-4">
        <DailyRevenueChart />
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <OrdersByCategoryChart />
        <PeakHoursChart />
      </div>
    </div>
  );
}
