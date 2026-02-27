import { Plus, Minus } from 'lucide-react';
import { type MenuItem } from '@/backend';
import { formatCurrency } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface CustomerMenuItemProps {
  item: MenuItem;
  cartQuantity: number;
  onAdd: () => void;
}

// Map imageUrl field (which stores the filename) to the assets path
function resolveImage(imageUrl: string): string {
  if (!imageUrl) return '';
  // If it's already a full URL, use it directly
  if (imageUrl.startsWith('http')) return imageUrl;
  // Otherwise treat as a generated asset filename
  return `/assets/generated/${imageUrl}`;
}

export function CustomerMenuItem({ item, cartQuantity, onAdd }: CustomerMenuItemProps) {
  const imageSrc = resolveImage(item.imageUrl);
  const price = Number(item.price);

  return (
    <div className="bg-card rounded-2xl border border-border shadow-card overflow-hidden flex gap-0">
      {/* Image */}
      {imageSrc && (
        <div className="w-24 h-24 flex-shrink-0 relative">
          <img
            src={imageSrc}
            alt={item.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        </div>
      )}

      {/* Content */}
      <div className="flex-1 p-3 flex flex-col justify-between min-w-0">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-foreground text-sm leading-tight">{item.name}</h3>
            <span className="text-customer-primary font-bold text-sm whitespace-nowrap flex-shrink-0">
              {formatCurrency(price)}
            </span>
          </div>
          {item.description && (
            <p className="text-muted-foreground text-xs mt-1 line-clamp-2 leading-relaxed">
              {item.description}
            </p>
          )}
        </div>

        {/* Add button / quantity control */}
        <div className="flex justify-end mt-2">
          {cartQuantity === 0 ? (
            <button
              onClick={onAdd}
              className={cn(
                'flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold',
                'bg-customer-primary text-white active:scale-95 transition-transform'
              )}
            >
              <Plus size={12} />
              Add
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-customer-primary min-w-[1.25rem] text-center">
                {cartQuantity}
              </span>
              <button
                onClick={onAdd}
                className="w-7 h-7 rounded-full bg-customer-primary text-white flex items-center justify-center active:scale-95 transition-transform"
              >
                <Plus size={13} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
