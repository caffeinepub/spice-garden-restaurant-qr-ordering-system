import { Clock, ArrowRight } from 'lucide-react';
import { useListOrders } from '@/hooks/useQueries';
import { SAMPLE_ORDERS, type UIOrder } from '@/lib/sampleData';
import { formatTime, formatElapsed } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

const STATUS_CONFIG = {
  new: { label: 'New', className: 'bg-red-50 text-red-700 border-red-200' },
  preparing: { label: 'Preparing', className: 'bg-amber-50 text-amber-700 border-amber-200' },
  ready: { label: 'Ready', className: 'bg-green-50 text-green-700 border-green-200' },
  served: { label: 'Served', className: 'bg-slate-50 text-slate-600 border-slate-200' },
};

function OrderRow({ order }: { order: UIOrder }) {
  const statusCfg = STATUS_CONFIG[order.status];
  return (
    <div className="flex items-start gap-3 py-3 border-b border-border last:border-0">
      <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0 mt-0.5">
        <span className="text-xs font-bold text-primary-600">{String(order.tableId).replace('T', '')}</span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-sm font-semibold text-foreground">{order.tableNumber}</span>
          <span
            className={cn(
              'text-xs font-medium px-2 py-0.5 rounded-full border',
              statusCfg.className
            )}
          >
            {statusCfg.label}
          </span>
        </div>
        <p className="text-xs text-muted-foreground truncate">
          {order.items.map((i) => `${i.name} ×${i.quantity}`).join(', ')}
        </p>
        <div className="flex items-center gap-1 mt-1">
          <Clock size={10} className="text-muted-foreground/60" />
          <span className="text-xs text-muted-foreground/60">{formatElapsed(order.timestamp)}</span>
        </div>
      </div>
    </div>
  );
}

export function LiveOrdersPanel() {
  const { data: backendOrders } = useListOrders();
  const recentOrders = SAMPLE_ORDERS.filter((o) => o.status !== 'served').slice(0, 6);

  return (
    <div className="bg-card rounded-xl border border-border shadow-card p-5 flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-foreground">Live Orders</h3>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse-dot" />
            <span className="text-xs text-green-600 font-medium">Live</span>
          </span>
        </div>
        <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
          {recentOrders.length} active
        </span>
      </div>
      <ScrollArea className="flex-1 -mx-1 px-1">
        <div>
          {recentOrders.map((order) => (
            <OrderRow key={order.id} order={order} />
          ))}
        </div>
      </ScrollArea>
      <button className="mt-3 flex items-center justify-center gap-1.5 text-xs font-medium text-primary-600 hover:text-primary-700 transition-colors pt-3 border-t border-border">
        View all orders <ArrowRight size={12} />
      </button>
    </div>
  );
}
