import { useState } from 'react';
import { ShoppingBag, RefreshCw } from 'lucide-react';
import { OrderCard } from '@/components/orders/OrderCard';
import { OrderFilters } from '@/components/orders/OrderFilters';
import { SAMPLE_ORDERS, type UIOrder } from '@/lib/sampleData';
import { useListOrders } from '@/hooks/useQueries';

type OrderStatus = 'all' | 'new' | 'preparing' | 'ready' | 'served';

export function Orders() {
  const [activeFilter, setActiveFilter] = useState<OrderStatus>('all');
  const { refetch, isFetching } = useListOrders();

  const filtered = activeFilter === 'all'
    ? SAMPLE_ORDERS
    : SAMPLE_ORDERS.filter((o) => o.status === activeFilter);

  const counts: Record<OrderStatus, number> = {
    all: SAMPLE_ORDERS.length,
    new: SAMPLE_ORDERS.filter((o) => o.status === 'new').length,
    preparing: SAMPLE_ORDERS.filter((o) => o.status === 'preparing').length,
    ready: SAMPLE_ORDERS.filter((o) => o.status === 'ready').length,
    served: SAMPLE_ORDERS.filter((o) => o.status === 'served').length,
  };

  return (
    <div className="p-6 lg:p-8 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Orders</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Manage and track all restaurant orders
          </p>
        </div>
        <button
          onClick={() => refetch()}
          disabled={isFetching}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-card text-sm font-medium text-foreground hover:bg-muted transition-colors disabled:opacity-50"
        >
          <RefreshCw size={14} className={isFetching ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {/* Filters */}
      <div className="mb-6">
        <OrderFilters active={activeFilter} onChange={setActiveFilter} counts={counts} />
      </div>

      {/* Orders Grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
            <ShoppingBag size={28} className="text-muted-foreground/50" />
          </div>
          <p className="text-foreground font-medium">No orders found</p>
          <p className="text-muted-foreground text-sm mt-1">
            No {activeFilter !== 'all' ? activeFilter : ''} orders at the moment
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  );
}
