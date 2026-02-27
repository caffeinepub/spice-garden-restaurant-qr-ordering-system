import { TOP_SELLING_ITEMS } from '@/lib/sampleData';
import { formatCurrency } from '@/lib/utils';
import { TrendingUp } from 'lucide-react';

export function TopSellingItems() {
  const maxOrders = Math.max(...TOP_SELLING_ITEMS.map((i) => i.orders));

  return (
    <div className="bg-card rounded-xl border border-border shadow-card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground">Top Selling Items</h3>
        <TrendingUp size={16} className="text-primary-600" />
      </div>
      <div className="space-y-3">
        {TOP_SELLING_ITEMS.map((item, idx) => (
          <div key={item.name} className="flex items-center gap-3">
            <span className="w-5 text-xs font-bold text-muted-foreground/60 flex-shrink-0">
              #{idx + 1}
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-foreground truncate">{item.name}</span>
                <span className="text-xs text-muted-foreground ml-2 flex-shrink-0">
                  {item.orders} orders
                </span>
              </div>
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary-600 transition-all duration-500"
                  style={{ width: `${(item.orders / maxOrders) * 100}%` }}
                />
              </div>
            </div>
            <span className="text-xs font-semibold text-foreground flex-shrink-0 w-16 text-right">
              {formatCurrency(item.revenue)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
