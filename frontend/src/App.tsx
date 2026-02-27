import { createRootRoute, createRoute, createRouter, RouterProvider, Outlet } from '@tanstack/react-router';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { Orders } from './pages/Orders';
import { Menu } from './pages/Menu';
import { Tables } from './pages/Tables';
import { Analytics } from './pages/Analytics';
import { KitchenDisplay } from './pages/KitchenDisplay';
import { Settings } from './pages/Settings';
import { CustomerOrder } from './pages/CustomerOrder';

// ─── Admin root route (with Layout) ──────────────────────────────────────────
const rootRoute = createRootRoute({
  component: Layout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Dashboard,
});

const ordersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/orders',
  component: Orders,
});

const menuRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/menu',
  component: Menu,
});

const tablesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/tables',
  component: Tables,
});

const analyticsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/analytics',
  component: Analytics,
});

const kitchenRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/kitchen',
  component: KitchenDisplay,
});

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/settings',
  component: Settings,
});

// ─── Standalone customer route (no Layout) ────────────────────────────────────
const standaloneRoot = createRootRoute({
  component: () => <Outlet />,
});

const customerOrderRoute = createRoute({
  getParentRoute: () => standaloneRoot,
  path: '/order/$tableId',
  component: CustomerOrder,
});

// ─── Router ───────────────────────────────────────────────────────────────────
const adminRouteTree = rootRoute.addChildren([
  indexRoute,
  ordersRoute,
  menuRoute,
  tablesRoute,
  analyticsRoute,
  kitchenRoute,
  settingsRoute,
]);

// We use a single router with both trees by making customer route a sibling
// of the root layout using a flat structure trick:
// The customer route is added at the top-level root with its own no-layout parent.

const flatRoot = createRootRoute({
  component: () => <Outlet />,
});

const adminLayoutRoute = createRoute({
  getParentRoute: () => flatRoot,
  id: 'admin-layout',
  component: Layout,
});

const flatIndexRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: '/',
  component: Dashboard,
});

const flatOrdersRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: '/orders',
  component: Orders,
});

const flatMenuRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: '/menu',
  component: Menu,
});

const flatTablesRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: '/tables',
  component: Tables,
});

const flatAnalyticsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: '/analytics',
  component: Analytics,
});

const flatKitchenRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: '/kitchen',
  component: KitchenDisplay,
});

const flatSettingsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: '/settings',
  component: Settings,
});

const flatCustomerOrderRoute = createRoute({
  getParentRoute: () => flatRoot,
  path: '/order/$tableId',
  component: CustomerOrder,
});

const routeTree = flatRoot.addChildren([
  adminLayoutRoute.addChildren([
    flatIndexRoute,
    flatOrdersRoute,
    flatMenuRoute,
    flatTablesRoute,
    flatAnalyticsRoute,
    flatKitchenRoute,
    flatSettingsRoute,
  ]),
  flatCustomerOrderRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
