import { Clock, ChevronRight } from 'lucide-react';
import { cn, formatTime, formatElapsed } from '@/lib/utils';
import { type UIOrder } from '@/lib/sampleData';

interface OrderCardProps {
  order: UIOrder;
  onStatusChange?: (orderId: string, status: UIOrder['status']) => void;
}

const STATUS_CONFIG = {
  new: {
    label: 'New',
    className: 'bg-red-50 text-red-700 border-red-200',
    dot: 'bg-red-500',
  },
  preparing: {
    label: 'Preparing',
    className: 'bg-amber-50 text-amber-700 border-amber-200',
    dot: 'bg-amber-500',
  },
  ready: {
    label: 'Ready',
    className: 'bg-green-50 text-green-700 border-green-200',
    dot: 'bg-green-500',
  },
  served: {
    label: 'Served',
    className: 'bg-slate-50 text-slate-600 border-slate-200',
    dot: 'bg-slate-400',
  },
};

export function OrderCard({ order }: OrderCardProps) {
  const statusCfg = STATUS_CONFIG[order.status];

  return (
    <div className="bg-card rounded-xl border border-border shadow-card hover:shadow-elevated transition-shadow p-5">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-base font-bold text-foreground">{order.tableNumber}</span>
            <span className="text-xs text-muted-foreground">#{order.id}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock size={11} className="text-muted-foreground/60" />
            <span className="text-xs text-muted-foreground">{formatElapsed(order.timestamp)}</span>
            <span className="text-muted-foreground/40">·</span>
            <span className="text-xs text-muted-foreground">{formatTime(order.timestamp)}</span>
          </div>
        </div>
        <div
          className={cn(
            'flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border',
            statusCfg.className
          )}
        >
          <span className={cn('w-1.5 h-1.5 rounded-full', statusCfg.dot)} />
          {statusCfg.label}
        </div>
      </div>

      {/* Items */}
      <div className="space-y-1.5 mb-4">
        {order.items.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground flex-shrink-0">
                {item.quantity}
              </span>
              <span className="text-foreground">{item.name}</span>
            </div>
            <span className="text-muted-foreground font-medium">${(item.price * item.quantity).toFixed(0)}</span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-border">
        <div>
          <span className="text-xs text-muted-foreground">Total</span>
          <span className="text-base font-bold text-foreground ml-2">${order.total}</span>
        </div>
        <button className="flex items-center gap-1 text-xs font-medium text-primary-600 hover:text-primary-700 transition-colors">
          Details <ChevronRight size={12} />
        </button>
      </div>
    </div>
  );
}
