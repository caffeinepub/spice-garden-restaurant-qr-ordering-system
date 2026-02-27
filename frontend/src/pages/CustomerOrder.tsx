import { useState, useMemo } from 'react';
import { useParams } from '@tanstack/react-router';
import { useListMenuItems, usePlaceOrder } from '@/hooks/useQueries';
import { CustomerMenuItem } from '@/components/customer/CustomerMenuItem';
import { CartPanel } from '@/components/customer/CartPanel';
import { OrderConfirmation } from '@/components/customer/OrderConfirmation';
import { Skeleton } from '@/components/ui/skeleton';
import { UtensilsCrossed } from 'lucide-react';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imageFile?: string;
}

export function CustomerOrder() {
  const { tableId } = useParams({ from: '/order/$tableId' });
  const tableNumber = parseInt(tableId, 10);
  const displayTable = `Table ${String(tableNumber).padStart(2, '0')}`;

  const { data: menuItems = [], isLoading } = useListMenuItems();
  const placeOrderMutation = usePlaceOrder();

  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [placedItems, setPlacedItems] = useState<CartItem[]>([]);

  const availableItems = useMemo(
    () => menuItems.filter((item) => item.available),
    [menuItems]
  );

  const grouped = useMemo(() => {
    const map: Record<string, typeof availableItems> = {};
    for (const item of availableItems) {
      if (!map[item.category]) map[item.category] = [];
      map[item.category].push(item);
    }
    return map;
  }, [availableItems]);

  const categoryOrder = ['Appetizers', 'Mains', 'Sides', 'Drinks', 'Desserts'];
  const sortedCategories = Object.keys(grouped).sort((a, b) => {
    const ai = categoryOrder.indexOf(a);
    const bi = categoryOrder.indexOf(b);
    if (ai === -1 && bi === -1) return a.localeCompare(b);
    if (ai === -1) return 1;
    if (bi === -1) return -1;
    return ai - bi;
  });

  const addToCart = (item: { id: string; name: string; price: bigint; imageUrl: string }) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [
        ...prev,
        {
          id: item.id,
          name: item.name,
          price: Number(item.price),
          quantity: 1,
          imageFile: item.imageUrl,
        },
      ];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) => {
      const updated = prev
        .map((c) => (c.id === id ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0);
      return updated;
    });
  };

  const handlePlaceOrder = async () => {
    if (cart.length === 0) return;
    try {
      await placeOrderMutation.mutateAsync({
        tableNumber: String(tableNumber),
        items: cart.map((c) => ({
          id: c.id,
          name: c.name,
          quantity: c.quantity,
          price: c.price,
        })),
      });
      setPlacedItems([...cart]);
      setCart([]);
      setOrderPlaced(true);
    } catch (err) {
      // error handled in CartPanel via mutation state
    }
  };

  const handleNewOrder = () => {
    setOrderPlaced(false);
    setPlacedItems([]);
  };

  if (orderPlaced) {
    return (
      <OrderConfirmation
        tableLabel={displayTable}
        items={placedItems}
        onNewOrder={handleNewOrder}
      />
    );
  }

  return (
    <div className="min-h-screen bg-customer-bg flex flex-col">
      {/* Header */}
      <header className="bg-customer-header text-white sticky top-0 z-30 shadow-elevated">
        <div className="max-w-[430px] mx-auto px-4 py-3 flex items-center gap-3">
          <img
            src="/assets/generated/restaurant-logo.dim_128x128.png"
            alt="Spice Garden"
            className="w-10 h-10 rounded-full object-cover border-2 border-white/30"
          />
          <div className="flex-1 min-w-0">
            <h1 className="font-bold text-base leading-tight">Spice Garden</h1>
            <p className="text-xs text-white/70 leading-tight">Authentic Indian Cuisine</p>
          </div>
          <div className="bg-white/20 rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap">
            {displayTable}
          </div>
        </div>
      </header>

      {/* Menu Content */}
      <main className="flex-1 max-w-[430px] mx-auto w-full px-4 pt-4 pb-40">
        {isLoading ? (
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <div key={i}>
                <Skeleton className="h-5 w-28 mb-3 rounded-lg" />
                <div className="space-y-3">
                  {[1, 2].map((j) => (
                    <Skeleton key={j} className="h-28 w-full rounded-2xl" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : availableItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <UtensilsCrossed size={48} className="text-muted-foreground/40 mb-4" />
            <p className="text-muted-foreground font-medium">Menu not available</p>
            <p className="text-muted-foreground/60 text-sm mt-1">Please ask your server for assistance.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {sortedCategories.map((category) => (
              <section key={category}>
                <div className="flex items-center gap-2 mb-3">
                  <h2 className="text-sm font-bold text-foreground uppercase tracking-wider">
                    {category}
                  </h2>
                  <div className="flex-1 h-px bg-border" />
                </div>
                <div className="space-y-3">
                  {grouped[category].map((item) => (
                    <CustomerMenuItem
                      key={item.id}
                      item={item}
                      cartQuantity={cart.find((c) => c.id === item.id)?.quantity ?? 0}
                      onAdd={() => addToCart(item)}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>

      {/* Cart Panel */}
      <CartPanel
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onPlaceOrder={handlePlaceOrder}
        isPlacing={placeOrderMutation.isPending}
        error={placeOrderMutation.isError ? 'Failed to place order. Please try again.' : null}
      />
    </div>
  );
}
