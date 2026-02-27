import { useState } from 'react';
import { ShoppingCart, Plus, Minus, ChevronUp, ChevronDown, Loader2 } from 'lucide-react';
import { type CartItem } from '@/pages/CustomerOrder';
import { formatCurrency } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface CartPanelProps {
  cart: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onPlaceOrder: () => void;
  isPlacing: boolean;
  error: string | null;
}

export function CartPanel({ cart, onUpdateQuantity, onPlaceOrder, isPlacing, error }: CartPanelProps) {
  const [expanded, setExpanded] = useState(false);

  const totalItems = cart.reduce((sum, c) => sum + c.quantity, 0);
  const totalPrice = cart.reduce((sum, c) => sum + c.price * c.quantity, 0);

  if (totalItems === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 flex justify-center pointer-events-none">
      <div className="w-full max-w-[430px] pointer-events-auto">
        {/* Expanded cart items */}
        {expanded && (
          <div className="bg-card border-t border-x border-border rounded-t-2xl shadow-elevated mx-0 max-h-64 overflow-y-auto">
            <div className="p-4 space-y-3">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{item.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatCurrency(item.price)} each
                    </p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      className="w-7 h-7 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-muted active:scale-95 transition-transform"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="text-sm font-bold text-foreground w-5 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className="w-7 h-7 rounded-full bg-customer-primary text-white flex items-center justify-center active:scale-95 transition-transform"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                  <span className="text-sm font-semibold text-foreground w-14 text-right flex-shrink-0">
                    {formatCurrency(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom bar */}
        <div className="bg-customer-primary text-white px-4 py-3 shadow-elevated">
          {error && (
            <p className="text-xs text-red-200 mb-2 text-center">{error}</p>
          )}
          <div className="flex items-center gap-3">
            {/* Cart summary toggle */}
            <button
              onClick={() => setExpanded((e) => !e)}
              className="flex items-center gap-2 flex-1 min-w-0"
            >
              <div className="relative">
                <ShoppingCart size={20} />
                <span className="absolute -top-1.5 -right-1.5 bg-white text-customer-primary text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center leading-none">
                  {totalItems}
                </span>
              </div>
              <span className="text-sm font-semibold truncate">
                {totalItems} item{totalItems !== 1 ? 's' : ''}
              </span>
              {expanded ? <ChevronDown size={14} className="flex-shrink-0" /> : <ChevronUp size={14} className="flex-shrink-0" />}
            </button>

            {/* Total */}
            <span className="text-base font-bold flex-shrink-0">{formatCurrency(totalPrice)}</span>

            {/* Place Order */}
            <button
              onClick={onPlaceOrder}
              disabled={isPlacing}
              className={cn(
                'flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-customer-primary',
                'text-sm font-bold flex-shrink-0 active:scale-95 transition-transform',
                'disabled:opacity-70 disabled:cursor-not-allowed'
              )}
            >
              {isPlacing ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  Placing…
                </>
              ) : (
                'Place Order'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
