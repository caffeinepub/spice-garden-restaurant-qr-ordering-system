import { useState } from 'react';
import { Tag, DollarSign } from 'lucide-react';
import { cn } from '@/lib/utils';
import { type UIMenuItem } from '@/lib/sampleData';
import { useToggleMenuItemAvailability } from '@/hooks/useQueries';
import { Switch } from '@/components/ui/switch';

interface MenuItemCardProps {
  item: UIMenuItem;
  onToggle?: (id: string, available: boolean) => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  Mains: 'bg-red-50 text-red-700',
  Appetizers: 'bg-orange-50 text-orange-700',
  Desserts: 'bg-pink-50 text-pink-700',
  Drinks: 'bg-blue-50 text-blue-700',
  Sides: 'bg-green-50 text-green-700',
};

export function MenuItemCard({ item, onToggle }: MenuItemCardProps) {
  const [available, setAvailable] = useState(item.available);
  const toggleMutation = useToggleMenuItemAvailability();

  const handleToggle = async () => {
    const newVal = !available;
    setAvailable(newVal);
    onToggle?.(item.id, newVal);
    try {
      await toggleMutation.mutateAsync(item.id);
    } catch {
      setAvailable(!newVal);
    }
  };

  const categoryColor = CATEGORY_COLORS[item.category] || 'bg-slate-50 text-slate-700';

  return (
    <div
      className={cn(
        'bg-card rounded-xl border border-border shadow-card overflow-hidden transition-all duration-200 hover:shadow-elevated',
        !available && 'opacity-60'
      )}
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden bg-muted">
        <img
          src={`/assets/generated/${item.imageFile}`}
          alt={item.name}
          className={cn(
            'w-full h-full object-cover transition-all duration-300',
            !available && 'grayscale'
          )}
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src =
              `https://placehold.co/400x300/f1f5f9/94a3b8?text=${encodeURIComponent(item.name)}`;
          }}
        />
        {!available && (
          <div className="absolute inset-0 bg-background/40 flex items-center justify-center">
            <span className="bg-card/90 text-foreground text-xs font-semibold px-3 py-1.5 rounded-full border border-border shadow-xs">
              Unavailable
            </span>
          </div>
        )}
        <div className="absolute top-2.5 left-2.5">
          <span className={cn('text-xs font-semibold px-2.5 py-1 rounded-full', categoryColor)}>
            {item.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="font-semibold text-foreground text-sm leading-tight">{item.name}</h3>
          <span className="text-base font-bold text-primary-600 flex-shrink-0">${item.price}</span>
        </div>
        <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{item.description}</p>

        {/* Toggle */}
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <span className="text-xs font-medium text-muted-foreground">
            {available ? 'Available' : 'Unavailable'}
          </span>
          <Switch
            checked={available}
            onCheckedChange={handleToggle}
            disabled={toggleMutation.isPending}
            className="data-[state=checked]:bg-primary-600"
          />
        </div>
      </div>
    </div>
  );
}
