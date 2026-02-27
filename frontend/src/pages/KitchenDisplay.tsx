import { useState } from 'react';
import { ChefHat, RefreshCw } from 'lucide-react';
import { KitchenOrderCard } from '@/components/kitchen/KitchenOrderCard';
import { SAMPLE_ORDERS, type UIOrder } from '@/lib/sampleData';
import { useListOrders } from '@/hooks/useQueries';

export function KitchenDisplay() {
  const [orders, setOrders] = useState<UIOrder[]>(
    SAMPLE_ORDERS.filter((o) => o.status !== 'served')
  );
  const { refetch, isFetching } = useListOrders();

  const handleStatusChange = (orderId: string, status: 'preparing' | 'ready') => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const pendingCount = orders.filter((o) => o.status === 'new').length;
  const preparingCount = orders.filter((o) => o.status === 'preparing').length;
  const readyCount = orders.filter((o) => o.status === 'ready').length;

  return (
    <div className="p-6 lg:p-8 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center">
            <ChefHat size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Kitchen Display</h1>
            <p className="text-muted-foreground text-sm">Real-time order management</p>
          </div>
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

      {/* Status Summary Badges */}
      <div className="flex items-center gap-3 mb-6 flex-wrap">
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-50 border border-red-200">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse-dot" />
          <span className="text-sm font-semibold text-red-700">
            {pendingCount} New
          </span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-50 border border-amber-200">
          <span className="w-2 h-2 rounded-full bg-amber-500" />
          <span className="text-sm font-semibold text-amber-700">
            {preparingCount} Preparing
          </span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-green-50 border border-green-200">
          <span className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-sm font-semibold text-green-700">
            {readyCount} Ready
          </span>
        </div>
        <div className="ml-auto text-xs text-muted-foreground">
          {orders.length} total active orders
        </div>
      </div>

      {/* Orders Grid */}
      {orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
            <ChefHat size={28} className="text-muted-foreground/50" />
          </div>
          <p className="text-foreground font-medium">No active orders</p>
          <p className="text-muted-foreground text-sm mt-1">
            All orders have been served
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {orders.map((order) => (
            <KitchenOrderCard
              key={order.id}
              order={order}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}
    </div>
  );
}
