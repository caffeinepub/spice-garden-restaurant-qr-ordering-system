import { Outlet } from '@tanstack/react-router';
import { Sidebar } from './Sidebar';

export function Layout() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 lg:ml-0">
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
        <footer className="border-t border-border bg-card px-6 py-4">
          <p className="text-xs text-muted-foreground text-center">
            © {new Date().getFullYear()} Spice Garden Restaurant &nbsp;·&nbsp; Built with{' '}
            <span className="text-primary-600">♥</span> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.hostname : 'spice-garden-qr'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary-600 hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
