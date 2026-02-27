import { OrderStatus } from '../backend';

// ─── Sample Orders (augmented with UI-only fields) ────────────────────────────
export type UIOrder = {
  id: string;
  tableId: string;
  tableNumber: string;
  items: { id: string; name: string; price: number; quantity: number; available: boolean }[];
  status: 'new' | 'preparing' | 'ready' | 'served';
  backendStatus: OrderStatus;
  timestamp: Date;
  total: number;
};

export const SAMPLE_ORDERS: UIOrder[] = [
  {
    id: 'ord-001',
    tableId: 'T01',
    tableNumber: 'Table 01',
    items: [
      { id: '1', name: 'Butter Chicken', price: 18, quantity: 2, available: true },
      { id: '6', name: 'Garlic Naan', price: 4, quantity: 3, available: true },
    ],
    status: 'new',
    backendStatus: OrderStatus.pending,
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    total: 48,
  },
  {
    id: 'ord-002',
    tableId: 'T03',
    tableNumber: 'Table 03',
    items: [
      { id: '2', name: 'Margherita Pizza', price: 16, quantity: 1, available: true },
      { id: '5', name: 'Mango Lassi', price: 6, quantity: 2, available: true },
    ],
    status: 'preparing',
    backendStatus: OrderStatus.pending,
    timestamp: new Date(Date.now() - 12 * 60 * 1000),
    total: 28,
  },
  {
    id: 'ord-003',
    tableId: 'T05',
    tableNumber: 'Table 05',
    items: [
      { id: '4', name: 'Lamb Chops', price: 28, quantity: 1, available: true },
      { id: '3', name: 'Garden Salad', price: 10, quantity: 1, available: true },
    ],
    status: 'ready',
    backendStatus: OrderStatus.pending,
    timestamp: new Date(Date.now() - 20 * 60 * 1000),
    total: 38,
  },
  {
    id: 'ord-004',
    tableId: 'T07',
    tableNumber: 'Table 07',
    items: [
      { id: '8', name: 'Dal Makhani', price: 14, quantity: 2, available: true },
      { id: '6', name: 'Garlic Naan', price: 4, quantity: 4, available: true },
      { id: '7', name: 'Lava Cake', price: 9, quantity: 2, available: true },
    ],
    status: 'served',
    backendStatus: OrderStatus.served,
    timestamp: new Date(Date.now() - 45 * 60 * 1000),
    total: 62,
  },
  {
    id: 'ord-005',
    tableId: 'T02',
    tableNumber: 'Table 02',
    items: [
      { id: '2', name: 'Margherita Pizza', price: 16, quantity: 2, available: true },
      { id: '7', name: 'Lava Cake', price: 9, quantity: 2, available: true },
    ],
    status: 'new',
    backendStatus: OrderStatus.pending,
    timestamp: new Date(Date.now() - 3 * 60 * 1000),
    total: 50,
  },
  {
    id: 'ord-006',
    tableId: 'T09',
    tableNumber: 'Table 09',
    items: [
      { id: '1', name: 'Butter Chicken', price: 18, quantity: 1, available: true },
      { id: '8', name: 'Dal Makhani', price: 14, quantity: 1, available: true },
      { id: '5', name: 'Mango Lassi', price: 6, quantity: 3, available: true },
    ],
    status: 'preparing',
    backendStatus: OrderStatus.pending,
    timestamp: new Date(Date.now() - 8 * 60 * 1000),
    total: 50,
  },
];

// ─── Sample Menu Items ────────────────────────────────────────────────────────
export type UIMenuItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  imageFile: string;
  available: boolean;
};

export const SAMPLE_MENU_ITEMS: UIMenuItem[] = [
  {
    id: '1',
    name: 'Butter Chicken',
    category: 'Mains',
    price: 18,
    description: 'Tender chicken in a rich, creamy tomato-based sauce with aromatic spices.',
    imageFile: 'food-butter-chicken.dim_400x300.png',
    available: true,
  },
  {
    id: '2',
    name: 'Margherita Pizza',
    category: 'Mains',
    price: 16,
    description: 'Classic Italian pizza with fresh mozzarella, tomato sauce, and basil.',
    imageFile: 'food-margherita-pizza.dim_400x300.png',
    available: true,
  },
  {
    id: '3',
    name: 'Garden Salad',
    category: 'Appetizers',
    price: 10,
    description: 'Fresh seasonal vegetables with house vinaigrette dressing.',
    imageFile: 'food-garden-salad.dim_400x300.png',
    available: true,
  },
  {
    id: '4',
    name: 'Lamb Chops',
    category: 'Mains',
    price: 28,
    description: 'Grilled lamb chops with roasted vegetables and herb sauce.',
    imageFile: 'food-lamb-chops.dim_400x300.png',
    available: true,
  },
  {
    id: '5',
    name: 'Mango Lassi',
    category: 'Drinks',
    price: 6,
    description: 'Refreshing yogurt-based mango drink with a hint of cardamom.',
    imageFile: 'food-mango-lassi.dim_400x300.png',
    available: true,
  },
  {
    id: '6',
    name: 'Garlic Naan',
    category: 'Sides',
    price: 4,
    description: 'Soft leavened bread with garlic butter and fresh herbs.',
    imageFile: 'food-garlic-naan.dim_400x300.png',
    available: true,
  },
  {
    id: '7',
    name: 'Lava Cake',
    category: 'Desserts',
    price: 9,
    description: 'Warm chocolate cake with a molten center, served with vanilla ice cream.',
    imageFile: 'food-lava-cake.dim_400x300.png',
    available: true,
  },
  {
    id: '8',
    name: 'Dal Makhani',
    category: 'Mains',
    price: 14,
    description: 'Slow-cooked black lentils in a buttery tomato cream sauce.',
    imageFile: 'food-dal-makhani.dim_400x300.png',
    available: true,
  },
];

// ─── Sample Tables ────────────────────────────────────────────────────────────
export type UITable = {
  id: string;
  number: number;
  label: string;
  status: 'available' | 'occupied' | 'reserved';
  guests: number;
  capacity: number;
};

export const SAMPLE_TABLES: UITable[] = [
  { id: 'T01', number: 1, label: 'Table 01', status: 'occupied', guests: 4, capacity: 4 },
  { id: 'T02', number: 2, label: 'Table 02', status: 'occupied', guests: 2, capacity: 4 },
  { id: 'T03', number: 3, label: 'Table 03', status: 'occupied', guests: 3, capacity: 6 },
  { id: 'T04', number: 4, label: 'Table 04', status: 'available', guests: 0, capacity: 4 },
  { id: 'T05', number: 5, label: 'Table 05', status: 'occupied', guests: 5, capacity: 6 },
  { id: 'T06', number: 6, label: 'Table 06', status: 'reserved', guests: 0, capacity: 4 },
  { id: 'T07', number: 7, label: 'Table 07', status: 'available', guests: 0, capacity: 2 },
  { id: 'T08', number: 8, label: 'Table 08', status: 'reserved', guests: 0, capacity: 6 },
  { id: 'T09', number: 9, label: 'Table 09', status: 'occupied', guests: 2, capacity: 4 },
  { id: 'T10', number: 10, label: 'Table 10', status: 'available', guests: 0, capacity: 4 },
  { id: 'T11', number: 11, label: 'Table 11', status: 'available', guests: 0, capacity: 6 },
  { id: 'T12', number: 12, label: 'Table 12', status: 'reserved', guests: 0, capacity: 4 },
];

// ─── Analytics Data ───────────────────────────────────────────────────────────
export const WEEKLY_REVENUE_DATA = [
  { day: 'Mon', revenue: 1240, orders: 32 },
  { day: 'Tue', revenue: 1580, orders: 41 },
  { day: 'Wed', revenue: 1320, orders: 35 },
  { day: 'Thu', revenue: 1890, orders: 48 },
  { day: 'Fri', revenue: 2340, orders: 62 },
  { day: 'Sat', revenue: 2780, orders: 74 },
  { day: 'Sun', revenue: 2150, orders: 58 },
];

export const DAILY_REVENUE_30 = Array.from({ length: 30 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (29 - i));
  const dayName = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const base = 1200 + Math.sin(i * 0.4) * 400;
  const noise = Math.random() * 600 - 300;
  return {
    date: dayName,
    revenue: Math.max(600, Math.round(base + noise)),
  };
});

export const ORDERS_BY_CATEGORY = [
  { name: 'Mains', value: 42, color: '#dc2626' },
  { name: 'Appetizers', value: 18, color: '#f97316' },
  { name: 'Desserts', value: 15, color: '#eab308' },
  { name: 'Drinks', value: 16, color: '#22c55e' },
  { name: 'Sides', value: 9, color: '#64748b' },
];

export const PEAK_HOURS_DATA = [
  { hour: '10am', orders: 8 },
  { hour: '11am', orders: 14 },
  { hour: '12pm', orders: 38 },
  { hour: '1pm', orders: 45 },
  { hour: '2pm', orders: 28 },
  { hour: '3pm', orders: 12 },
  { hour: '4pm', orders: 9 },
  { hour: '5pm', orders: 18 },
  { hour: '6pm', orders: 42 },
  { hour: '7pm', orders: 58 },
  { hour: '8pm', orders: 62 },
  { hour: '9pm', orders: 48 },
  { hour: '10pm', orders: 22 },
];

export const TOP_SELLING_ITEMS = [
  { name: 'Butter Chicken', orders: 124, revenue: 2232 },
  { name: 'Garlic Naan', orders: 118, revenue: 472 },
  { name: 'Margherita Pizza', orders: 96, revenue: 1536 },
  { name: 'Mango Lassi', orders: 88, revenue: 528 },
  { name: 'Dal Makhani', orders: 72, revenue: 1008 },
];
