import { Users, Eye, Wifi } from 'lucide-react';
import { cn } from '@/lib/utils';
import { type UITable } from '@/lib/sampleData';
import { SimpleQRCode } from './SimpleQRCode';

interface TableCardProps {
  table: UITable;
  onViewQR: (table: UITable) => void;
}

const STATUS_CONFIG = {
  available: {
    label: 'Available',
    className: 'bg-green-50 text-green-700 border-green-200',
    dot: 'bg-green-500',
    cardBorder: 'border-green-100',
  },
  occupied: {
    label: 'Occupied',
    className: 'bg-red-50 text-red-700 border-red-200',
    dot: 'bg-red-500',
    cardBorder: 'border-red-100',
  },
  reserved: {
    label: 'Reserved',
    className: 'bg-amber-50 text-amber-700 border-amber-200',
    dot: 'bg-amber-500',
    cardBorder: 'border-amber-100',
  },
};

function padNum(num: number): string {
  return String(num).padStart(2, '0');
}

export function TableCard({ table, onViewQR }: TableCardProps) {
  const statusCfg = STATUS_CONFIG[table.status];
  const paddedNum = padNum(table.number);
  const qrValue = `${window.location.origin}/order/${paddedNum}`;

  return (
    <div
      className={cn(
        'bg-card rounded-xl border shadow-card hover:shadow-elevated transition-all p-4',
        statusCfg.cardBorder
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="font-bold text-foreground text-base">{table.label}</h3>
          <div className="flex items-center gap-1.5 mt-0.5">
            <Users size={11} className="text-muted-foreground/60" />
            <span className="text-xs text-muted-foreground">
              {table.status === 'occupied' ? `${table.guests}/${table.capacity}` : `Cap. ${table.capacity}`}
            </span>
          </div>
        </div>
        <div
          className={cn(
            'flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border',
            statusCfg.className
          )}
        >
          <span className={cn('w-1.5 h-1.5 rounded-full', statusCfg.dot)} />
          {statusCfg.label}
        </div>
      </div>

      {/* QR Code */}
      <div className="flex justify-center my-3 p-3 bg-muted/30 rounded-lg">
        <SimpleQRCode value={qrValue} size={100} />
      </div>

      {/* QR URL hint */}
      <div className="flex items-center gap-1.5 mb-3 px-2 py-1.5 bg-muted/40 rounded-lg">
        <Wifi size={10} className="text-muted-foreground/60 flex-shrink-0" />
        <span className="text-xs text-muted-foreground truncate">
          /order/{paddedNum}
        </span>
      </div>

      {/* Action */}
      <button
        onClick={() => onViewQR(table)}
        className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg border border-border text-xs font-semibold text-foreground hover:bg-muted transition-colors"
      >
        <Eye size={13} />
        View QR Code
      </button>
    </div>
  );
}
