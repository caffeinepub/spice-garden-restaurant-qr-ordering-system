import { useState } from 'react';
import { Save, Upload, Bell, QrCode, Store } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { SimpleQRCode } from '@/components/tables/SimpleQRCode';

function SectionCard({
  title,
  description,
  icon: Icon,
  children,
}: {
  title: string;
  description: string;
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-card rounded-xl border border-border shadow-card p-6">
      <div className="flex items-start gap-3 mb-5 pb-5 border-b border-border">
        <div className="w-9 h-9 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0">
          <Icon size={18} className="text-primary-600" />
        </div>
        <div>
          <h2 className="font-semibold text-foreground">{title}</h2>
          <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

function RestaurantProfile() {
  const [form, setForm] = useState({
    name: 'Spice Garden Restaurant',
    address: '123 Curry Lane, Flavor Town, CA 90210',
    phone: '+1 (555) 123-4567',
    email: 'info@spicegarden.com',
    description: 'Authentic Indian cuisine with a modern twist. Serving the finest spices since 2010.',
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <SectionCard
      title="Restaurant Profile"
      description="Manage your restaurant's public information"
      icon={Store}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label className="text-sm font-medium">Restaurant Name</Label>
            <Input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="rounded-lg"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-sm font-medium">Phone Number</Label>
            <Input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="rounded-lg"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-sm font-medium">Email Address</Label>
            <Input
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="rounded-lg"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-sm font-medium">Address</Label>
            <Input
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="rounded-lg"
            />
          </div>
          <div className="col-span-full space-y-1.5">
            <Label className="text-sm font-medium">Description</Label>
            <Textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={3}
              className="rounded-lg resize-none"
            />
          </div>
        </div>

        {/* Logo Upload */}
        <div className="space-y-1.5">
          <Label className="text-sm font-medium">Restaurant Logo</Label>
          <div className="flex items-center gap-4">
            <img
              src="/assets/generated/restaurant-logo.dim_128x128.png"
              alt="Logo"
              className="w-16 h-16 rounded-xl object-cover border border-border"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src =
                  'https://placehold.co/64x64/f1f5f9/94a3b8?text=SG';
              }}
            />
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors">
              <Upload size={14} />
              Upload Logo
            </button>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-5 py-2 rounded-lg bg-primary-600 text-white text-sm font-semibold hover:bg-primary-700 transition-colors shadow-xs"
          >
            <Save size={14} />
            {saved ? 'Saved!' : 'Save Changes'}
          </button>
        </div>
      </div>
    </SectionCard>
  );
}

function NotificationPreferences() {
  const [prefs, setPrefs] = useState({
    soundAlerts: true,
    emailAlerts: false,
    newOrderAlert: true,
    orderReadyAlert: true,
    lowStockAlert: false,
    dailyReport: true,
  });

  const togglePref = (key: keyof typeof prefs) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const items = [
    { key: 'soundAlerts' as const, label: 'Sound Alerts', desc: 'Play a sound when new orders arrive' },
    { key: 'emailAlerts' as const, label: 'Email Alerts', desc: 'Receive order notifications via email' },
    { key: 'newOrderAlert' as const, label: 'New Order Notifications', desc: 'Alert when a new order is placed' },
    { key: 'orderReadyAlert' as const, label: 'Order Ready Notifications', desc: 'Alert when an order is marked ready' },
    { key: 'lowStockAlert' as const, label: 'Low Stock Alerts', desc: 'Notify when menu items run low' },
    { key: 'dailyReport' as const, label: 'Daily Summary Report', desc: 'Receive end-of-day sales summary' },
  ];

  return (
    <SectionCard
      title="Notification Preferences"
      description="Configure how and when you receive alerts"
      icon={Bell}
    >
      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.key}
            className="flex items-center justify-between py-3 px-4 rounded-lg bg-muted/40 hover:bg-muted/60 transition-colors"
          >
            <div>
              <p className="text-sm font-medium text-foreground">{item.label}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
            </div>
            <Switch
              checked={prefs[item.key]}
              onCheckedChange={() => togglePref(item.key)}
              className="data-[state=checked]:bg-primary-600 flex-shrink-0 ml-4"
            />
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function QRCustomization() {
  const [qrColor, setQrColor] = useState('#1e293b');
  const [qrBg, setQrBg] = useState('#ffffff');
  const previewValue = 'https://spicegarden.restaurant/order?table=1';

  const colorPresets = ['#1e293b', '#dc2626', '#16a34a', '#2563eb', '#7c3aed', '#ea580c'];

  return (
    <SectionCard
      title="QR Code Customization"
      description="Customize the appearance of your table QR codes"
      icon={QrCode}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-sm font-medium">QR Code Color</Label>
            <div className="flex items-center gap-2 flex-wrap">
              {colorPresets.map((color) => (
                <button
                  key={color}
                  onClick={() => setQrColor(color)}
                  className="w-8 h-8 rounded-lg border-2 transition-all"
                  style={{
                    background: color,
                    borderColor: qrColor === color ? '#dc2626' : 'transparent',
                    boxShadow: qrColor === color ? '0 0 0 2px rgba(220,38,38,0.3)' : 'none',
                  }}
                  title={color}
                />
              ))}
              <input
                type="color"
                value={qrColor}
                onChange={(e) => setQrColor(e.target.value)}
                className="w-8 h-8 rounded-lg border border-border cursor-pointer"
                title="Custom color"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium">Background Color</Label>
            <div className="flex items-center gap-2">
              {['#ffffff', '#f8fafc', '#fef2f2', '#f0fdf4'].map((color) => (
                <button
                  key={color}
                  onClick={() => setQrBg(color)}
                  className="w-8 h-8 rounded-lg border-2 transition-all"
                  style={{
                    background: color,
                    borderColor: qrBg === color ? '#dc2626' : '#e2e8f0',
                    boxShadow: qrBg === color ? '0 0 0 2px rgba(220,38,38,0.3)' : 'none',
                  }}
                  title={color}
                />
              ))}
              <input
                type="color"
                value={qrBg}
                onChange={(e) => setQrBg(e.target.value)}
                className="w-8 h-8 rounded-lg border border-border cursor-pointer"
                title="Custom background"
              />
            </div>
          </div>

          <div className="p-3 rounded-lg bg-muted/40 text-xs text-muted-foreground space-y-1">
            <p><span className="font-medium">Foreground:</span> {qrColor}</p>
            <p><span className="font-medium">Background:</span> {qrBg}</p>
          </div>
        </div>

        {/* Preview */}
        <div className="flex flex-col items-center gap-3">
          <p className="text-xs font-medium text-muted-foreground self-start">Preview</p>
          <div
            className="p-5 rounded-xl border border-border shadow-soft inline-block"
            style={{ background: qrBg }}
          >
            <SimpleQRCode value={previewValue} size={140} fgColor={qrColor} bgColor={qrBg} />
          </div>
          <p className="text-xs text-muted-foreground text-center">Table 01 QR Code</p>
        </div>
      </div>
    </SectionCard>
  );
}

export function Settings() {
  return (
    <div className="p-6 lg:p-8 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Manage your restaurant configuration and preferences
        </p>
      </div>

      <div className="space-y-5 max-w-3xl">
        <RestaurantProfile />
        <NotificationPreferences />
        <QRCustomization />
      </div>
    </div>
  );
}
