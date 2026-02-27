import { cn } from '@/lib/utils';

type OrderStatus = 'all' | 'new' | 'preparing' | 'ready' | 'served';

interface OrderFiltersProps {
  active: OrderStatus;
  onChange: (status: OrderStatus) => void;
  counts: Record<OrderStatus, number>;
}

const FILTERS: { key: OrderStatus; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'new', label: 'New' },
  { key: 'preparing', label: 'Preparing' },
  { key: 'ready', label: 'Ready' },
  { key: 'served', label: 'Served' },
];

export function OrderFilters({ active, onChange, counts }: OrderFiltersProps) {
  return (
    <div className="flex items-center gap-1 bg-muted p-1 rounded-xl overflow-x-auto">
      {FILTERS.map((filter) => (
        <button
          key={filter.key}
          onClick={() => onChange(filter.key)}
          className={cn(
            'flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap',
            active === filter.key
              ? 'bg-card text-foreground shadow-xs'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          {filter.label}
          {counts[filter.key] > 0 && (
            <span
              className={cn(
                'text-xs px-1.5 py-0.5 rounded-full font-semibold min-w-[20px] text-center',
                active === filter.key
                  ? filter.key === 'new'
                    ? 'bg-red-100 text-red-700'
                    : filter.key === 'preparing'
                    ? 'bg-amber-100 text-amber-700'
                    : filter.key === 'ready'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-muted text-muted-foreground'
                  : 'bg-background/60 text-muted-foreground'
              )}
            >
              {counts[filter.key]}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
