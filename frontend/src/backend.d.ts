import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface MenuItem {
    id: string;
    name: string;
    description: string;
    available: boolean;
    imageUrl: string;
    category: string;
    price: bigint;
}
export interface Order {
    id: string;
    status: OrderStatus;
    tableNumber: bigint;
    timestamp: bigint;
    items: Array<OrderItem>;
}
export interface Table {
    id: string;
    occupied: boolean;
    number: bigint;
}
export interface OrderItem {
    id: string;
    name: string;
    quantity: bigint;
    price: bigint;
}
export enum OrderStatus {
    new_ = "new",
    pending = "pending",
    served = "served"
}
export interface backendInterface {
    listMenuItems(): Promise<Array<MenuItem>>;
    listOrders(): Promise<Array<Order>>;
    listTables(): Promise<Array<Table>>;
    placeOrder(tableNumber: bigint, items: Array<OrderItem>): Promise<void>;
    toggleMenuItemAvailability(itemId: string): Promise<void>;
    updateOrderStatus(orderId: string, status: OrderStatus): Promise<void>;
    updateTableStatus(tableId: string, occupied: boolean): Promise<void>;
}
