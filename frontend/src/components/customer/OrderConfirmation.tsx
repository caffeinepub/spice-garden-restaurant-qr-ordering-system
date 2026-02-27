import { CheckCircle2, UtensilsCrossed } from 'lucide-react';
import { type CartItem } from '@/pages/CustomerOrder';
import { formatCurrency } from '@/lib/utils';

interface OrderConfirmationProps {
  tableLabel: string;
  items: CartItem[];
  onNewOrder: () => void;
}

export function OrderConfirmation({ tableLabel, items, onNewOrder }: OrderConfirmationProps) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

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
            {tableLabel}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[430px] mx-auto w-full px-4 py-8 flex flex-col items-center">
        {/* Success icon */}
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-4">
          <CheckCircle2 size={44} className="text-green-600" />
        </div>

        <h2 className="text-2xl font-bold text-foreground mb-1">Order Placed!</h2>
        <p className="text-muted-foreground text-sm text-center mb-6">
          Your order has been sent to the kitchen. We'll have it ready soon!
        </p>

        {/* Order summary card */}
        <div className="w-full bg-card rounded-2xl border border-border shadow-card overflow-hidden mb-6">
          <div className="px-4 py-3 border-b border-border bg-muted/30">
            <div className="flex items-center gap-2">
              <UtensilsCrossed size={15} className="text-muted-foreground" />
              <span className="text-sm font-semibold text-foreground">Order Summary</span>
              <span className="ml-auto text-xs text-muted-foreground">{tableLabel}</span>
            </div>
          </div>
          <div className="divide-y divide-border">
            {items.map((item) => (
              <div key={item.id} className="flex items-center px-4 py-3 gap-3">
                <span className="w-6 h-6 rounded-full bg-customer-primary/10 text-customer-primary text-xs font-bold flex items-center justify-center flex-shrink-0">
                  {item.quantity}
                </span>
                <span className="flex-1 text-sm text-foreground">{item.name}</span>
                <span className="text-sm font-semibold text-foreground">
                  {formatCurrency(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>
          <div className="px-4 py-3 border-t border-border bg-muted/20 flex items-center justify-between">
            <span className="text-sm font-bold text-foreground">Total</span>
            <span className="text-base font-bold text-customer-primary">{formatCurrency(total)}</span>
          </div>
        </div>

        <p className="text-muted-foreground text-xs text-center mb-8">
          Please wait at your table. Your server will bring your order shortly.
        </p>

        <button
          onClick={onNewOrder}
          className="w-full py-3 rounded-full bg-customer-primary text-white font-bold text-sm active:scale-95 transition-transform"
        >
          Order More Items
        </button>
      </main>
    </div>
  );
}
