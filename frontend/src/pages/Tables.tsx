import { useState } from 'react';
import { TableCard } from '@/components/tables/TableCard';
import { QRCodeModal } from '@/components/tables/QRCodeModal';
import { SAMPLE_TABLES, type UITable } from '@/lib/sampleData';

export function Tables() {
  const [selectedTable, setSelectedTable] = useState<UITable | null>(null);
  const [qrModalOpen, setQrModalOpen] = useState(false);

  const available = SAMPLE_TABLES.filter((t) => t.status === 'available').length;
  const occupied = SAMPLE_TABLES.filter((t) => t.status === 'occupied').length;
  const reserved = SAMPLE_TABLES.filter((t) => t.status === 'reserved').length;

  const handleViewQR = (table: UITable) => {
    setSelectedTable(table);
    setQrModalOpen(true);
  };

  return (
    <div className="p-6 lg:p-8 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Table Management</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {SAMPLE_TABLES.length} tables total
          </p>
        </div>
      </div>

      {/* Status Summary */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: 'Available', count: available, color: 'text-green-700', bg: 'bg-green-50', border: 'border-green-200' },
          { label: 'Occupied', count: occupied, color: 'text-red-700', bg: 'bg-red-50', border: 'border-red-200' },
          { label: 'Reserved', count: reserved, color: 'text-amber-700', bg: 'bg-amber-50', border: 'border-amber-200' },
        ].map((s) => (
          <div
            key={s.label}
            className={`${s.bg} ${s.border} border rounded-xl p-4 text-center`}
          >
            <p className={`text-2xl font-bold ${s.color}`}>{s.count}</p>
            <p className={`text-xs font-medium ${s.color} opacity-80 mt-0.5`}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Tables Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        {SAMPLE_TABLES.map((table) => (
          <TableCard key={table.id} table={table} onViewQR={handleViewQR} />
        ))}
      </div>

      <QRCodeModal
        table={selectedTable}
        open={qrModalOpen}
        onClose={() => setQrModalOpen(false)}
      />
    </div>
  );
}
