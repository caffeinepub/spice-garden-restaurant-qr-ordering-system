import { Link, useRouterState } from '@tanstack/react-router';
import {
  LayoutDashboard,
  ShoppingBag,
  UtensilsCrossed,
  Table2,
  BarChart3,
  ChefHat,
  Settings,
  Menu,
  X,
  Flame,
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { label: 'Orders', icon: ShoppingBag, path: '/orders' },
  { label: 'Menu', icon: UtensilsCrossed, path: '/menu' },
  { label: 'Tables', icon: Table2, path: '/tables' },
  { label: 'Analytics', icon: BarChart3, path: '/analytics' },
  { label: 'Kitchen Display', icon: ChefHat, path: '/kitchen' },
  { label: 'Settings', icon: Settings, path: '/settings' },
];

export function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo & Brand */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-sidebar-border">
        <div className="relative flex-shrink-0">
          <img
            src="/assets/generated/restaurant-logo.dim_128x128.png"
            alt="Spice Garden"
            className="w-10 h-10 rounded-xl object-cover"
            onError={(e) => {
              const target = e.currentTarget;
              target.style.display = 'none';
              const fallback = target.nextElementSibling as HTMLElement;
              if (fallback) fallback.style.display = 'flex';
            }}
          />
          <div
            className="w-10 h-10 rounded-xl items-center justify-center"
            style={{ background: 'oklch(0.52 0.22 25)', display: 'none' }}
          >
            <Flame className="w-5 h-5 text-white" />
          </div>
        </div>
        <div className="min-w-0">
          <p className="text-sidebar-foreground font-semibold text-sm leading-tight truncate">
            Spice Garden
          </p>
          <p className="text-sidebar-foreground/50 text-xs truncate">Restaurant</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto scrollbar-thin">
        <p className="text-sidebar-foreground/40 text-xs font-semibold uppercase tracking-wider px-3 mb-3">
          Main Menu
        </p>
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group',
                active
                  ? 'bg-primary/90 text-white shadow-sm'
                  : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground'
              )}
            >
              <item.icon
                className={cn(
                  'flex-shrink-0 transition-colors',
                  active
                    ? 'text-white'
                    : 'text-sidebar-foreground/50 group-hover:text-sidebar-foreground'
                )}
                size={18}
              />
              <span className="truncate">{item.label}</span>
              {active && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white/70 flex-shrink-0" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-bold text-primary-600">SG</span>
          </div>
          <div className="min-w-0">
            <p className="text-sidebar-foreground text-xs font-medium truncate">Admin</p>
            <p className="text-sidebar-foreground/40 text-xs truncate">admin@spicegarden.com</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 w-9 h-9 rounded-lg bg-sidebar flex items-center justify-center shadow-elevated border border-sidebar-border"
        aria-label="Toggle sidebar"
      >
        {mobileOpen ? (
          <X className="w-4 h-4 text-sidebar-foreground" />
        ) : (
          <Menu className="w-4 h-4 text-sidebar-foreground" />
        )}
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-60 bg-sidebar border-r border-sidebar-border h-screen sticky top-0 flex-shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <aside
        className={cn(
          'lg:hidden fixed left-0 top-0 z-50 flex flex-col w-64 bg-sidebar border-r border-sidebar-border h-screen transition-transform duration-300',
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <SidebarContent />
      </aside>
    </>
  );
}
