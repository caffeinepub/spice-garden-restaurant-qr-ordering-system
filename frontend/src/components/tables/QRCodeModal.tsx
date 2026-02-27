import { Download } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { type UITable } from '@/lib/sampleData';
import { SimpleQRCode } from './SimpleQRCode';

interface QRCodeModalProps {
  table: UITable | null;
  open: boolean;
  onClose: () => void;
}

function padNum(num: number): string {
  return String(num).padStart(2, '0');
}

export function QRCodeModal({ table, open, onClose }: QRCodeModalProps) {
  if (!table) return null;

  const paddedNum = padNum(table.number);
  const qrValue = `${window.location.origin}/order/${paddedNum}`;

  const handleDownload = () => {
    const svg = document.getElementById(`qr-modal-svg-${table.id}`);
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([svgData], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `qr-${table.label.replace(' ', '-').toLowerCase()}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-sm rounded-xl text-center">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold">{table.label} — QR Code</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col items-center gap-4 py-2">
          <div className="p-5 bg-white rounded-xl border border-border shadow-soft inline-block">
            <div id={`qr-modal-svg-${table.id}`}>
              <SimpleQRCode value={qrValue} size={200} />
            </div>
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-foreground">{table.label}</p>
            <p className="text-xs text-muted-foreground mt-0.5 font-mono break-all">{qrValue}</p>
          </div>
          <div className="flex gap-2 w-full">
            <button
              onClick={onClose}
              className="flex-1 py-2 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors"
            >
              Close
            </button>
            <button
              onClick={handleDownload}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-primary-600 text-white text-sm font-semibold hover:bg-primary-700 transition-colors"
            >
              <Download size={14} />
              Download
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
