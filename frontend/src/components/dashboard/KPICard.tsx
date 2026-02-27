import { type LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface KPICardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  trend?: { value: number; label: string };
  accent?: boolean;
  iconColor?: string;
  iconBg?: string;
}

export function KPICard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  accent = false,
  iconColor,
  iconBg,
}: KPICardProps) {
  const isPositive = trend ? trend.value >= 0 : true;

  return (
    <div
      className={cn(
        'rounded-xl p-5 border transition-shadow hover:shadow-elevated',
        accent
          ? 'bg-primary/90 border-primary/80 text-white shadow-primary-glow'
          : 'bg-card border-border shadow-card'
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className={cn(
            'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0',
            accent ? 'bg-white/20' : iconBg || 'bg-primary-50'
          )}
        >
          <Icon
            size={20}
            className={cn(accent ? 'text-white' : iconColor || 'text-primary-600')}
          />
        </div>
        {trend && (
          <div
            className={cn(
              'flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full',
              accent
                ? 'bg-white/20 text-white'
                : isPositive
                ? 'bg-green-50 text-green-700'
                : 'bg-red-50 text-red-700'
            )}
          >
            {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {Math.abs(trend.value)}%
          </div>
        )}
      </div>
      <div>
        <p
          className={cn(
            'text-2xl font-bold tracking-tight mb-0.5',
            accent ? 'text-white' : 'text-foreground'
          )}
        >
          {value}
        </p>
        <p className={cn('text-sm font-medium', accent ? 'text-white/80' : 'text-muted-foreground')}>
          {title}
        </p>
        {subtitle && (
          <p className={cn('text-xs mt-1', accent ? 'text-white/60' : 'text-muted-foreground/70')}>
            {subtitle}
          </p>
        )}
        {trend && (
          <p className={cn('text-xs mt-1', accent ? 'text-white/60' : 'text-muted-foreground/70')}>
            {trend.label}
          </p>
        )}
      </div>
    </div>
  );
}
