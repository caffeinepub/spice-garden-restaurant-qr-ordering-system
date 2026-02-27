import { useState, useEffect } from 'react';
import { Clock, ChefHat, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { type UIOrder } from '@/lib/sampleData';

interface KitchenOrderCardProps {
  order: UIOrder;
  onStatusChange: (orderId: string, status: 'preparing' | 'ready') => void;
}

function useElapsedTime(timestamp: Date) {
  const [elapsed, setElapsed] = useState('');

  useEffect(() => {
    const update = () => {
      const diffMs = Date.now() - timestamp.getTime();
      const diffMins = Math.floor(diffMs / 60000);
      const diffSecs = Math.floor((diffMs % 60000) / 1000);
      if (diffMins === 0) setElapsed(`${diffSecs}s`);
      else setElapsed(`${diffMins}m ${diffSecs}s`);
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [timestamp]);

  return elapsed;
}

const STATUS_STYLES = {
  new: {
    card: 'bg-card border-border',
    header: 'bg-muted/50',
    badge: 'bg-red-50 text-red-700 border-red-200',
    badgeLabel: 'New Order',
  },
  preparing: {
    card: 'bg-amber-50 border-amber-200',
    header: 'bg-amber-100/60',
    badge: 'bg-amber-100 text-amber-800 border-amber-300',
    badgeLabel: 'Preparing',
  },
  ready: {
    card: 'bg-green-50 border-green-200',
    header: 'bg-green-100/60',
    badge: 'bg-green-100 text-green-800 border-green-300',
    badgeLabel: 'Ready',
  },
  served: {
    card: 'bg-slate-50 border-slate-200',
    header: 'bg-slate-100/60',
    badge: 'bg-slate-100 text-slate-600 border-slate-200',
    badgeLabel: 'Served',
  },
};

export function KitchenOrderCard({ order, onStatusChange }: KitchenOrderCardProps) {
  const elapsed = useElapsedTime(order.timestamp);
  const styles = STATUS_STYLES[order.status];
  const diffMins = Math.floor((Date.now() - order.timestamp.getTime()) / 60000);
  const isUrgent = diffMins >= 15 && order.status !== 'ready' && order.status !== 'served';

  return (
    <div
      className={cn(
        'rounded-xl border-2 shadow-card overflow-hidden transition-all duration-300',
        styles.card,
        isUrgent && 'border-red-400 shadow-[0_0_0_2px_rgba(220,38,38,0.2)]'
      )}
    >
      {/* Card Header */}
      <div className={cn('px-4 py-3 flex items-center justify-between', styles.header)}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
            <span className="text-white text-xs font-bold">
              {String(order.tableId).replace('T', '')}
            </span>
          </div>
          <div>
            <p className="font-bold text-foreground text-sm">{order.tableNumber}</p>
            <p className="text-xs text-muted-foreground">#{order.id}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isUrgent && (
            <span className="text-xs font-bold text-red-600 bg-red-50 border border-red-200 px-2 py-0.5 rounded-full animate-pulse">
              URGENT
            </span>
          )}
          <div
            className={cn(
              'flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border',
              styles.badge
            )}
          >
            {styles.badgeLabel}
          </div>
        </div>
      </div>

      {/* Timer */}
      <div className="px-4 py-2 flex items-center gap-1.5 border-b border-current/10">
        <Clock size={13} className={cn('flex-shrink-0', isUrgent ? 'text-red-500' : 'text-muted-foreground')} />
        <span className={cn('text-sm font-mono font-semibold', isUrgent ? 'text-red-600' : 'text-muted-foreground')}>
          {elapsed}
        </span>
        <span className="text-xs text-muted-foreground ml-1">elapsed</span>
      </div>

      {/* Items */}
      <div className="px-4 py-3 space-y-2">
        {order.items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-foreground/10 flex items-center justify-center text-xs font-bold text-foreground flex-shrink-0">
              {item.quantity}
            </span>
            <span className="text-sm font-medium text-foreground">{item.name}</span>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      {order.status !== 'served' && (
        <div className="px-4 pb-4 flex gap-2">
          {order.status !== 'preparing' && order.status !== 'ready' && (
            <button
              onClick={() => onStatusChange(order.id, 'preparing')}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold transition-colors shadow-xs"
            >
              <ChefHat size={14} />
              Preparing
            </button>
          )}
          {order.status === 'preparing' && (
            <button
              onClick={() => onStatusChange(order.id, 'preparing')}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold transition-colors shadow-xs"
              disabled
            >
              <ChefHat size={14} />
              Preparing...
            </button>
          )}
          <button
            onClick={() => onStatusChange(order.id, 'ready')}
            className={cn(
              'flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-white text-sm font-semibold transition-colors shadow-xs',
              order.status === 'ready'
                ? 'flex-1 bg-green-600 hover:bg-green-700'
                : 'px-4 bg-green-500 hover:bg-green-600'
            )}
          >
            <CheckCircle2 size={14} />
            {order.status === 'ready' ? 'Ready ✓' : 'Ready'}
          </button>
        </div>
      )}
    </div>
  );
}
