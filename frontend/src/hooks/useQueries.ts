import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { type MenuItem, type Order, type Table, type OrderItem, OrderStatus } from '../backend';

// ─── Menu Items ───────────────────────────────────────────────────────────────

export function useListMenuItems() {
  const { actor, isFetching } = useActor();
  return useQuery<MenuItem[]>({
    queryKey: ['menuItems'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMenuItems();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useToggleMenuItemAvailability() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (itemId: string) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.toggleMenuItemAvailability(itemId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menuItems'] });
    },
  });
}

// ─── Orders ───────────────────────────────────────────────────────────────────

export function useListOrders() {
  const { actor, isFetching } = useActor();
  return useQuery<Order[]>({
    queryKey: ['orders'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listOrders();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 10000,
  });
}

export function useUpdateOrderStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ orderId, status }: { orderId: string; status: OrderStatus }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.updateOrderStatus(orderId, status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}

export function usePlaceOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      tableNumber,
      items,
    }: {
      tableNumber: string;
      items: Array<{ id: string; name: string; quantity: number; price: number }>;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      const tableNum = BigInt(parseInt(tableNumber, 10));
      const orderItems: OrderItem[] = items.map((item) => ({
        id: item.id,
        name: item.name,
        quantity: BigInt(item.quantity),
        price: BigInt(item.price),
      }));
      return actor.placeOrder(tableNum, orderItems);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}

// ─── Tables ───────────────────────────────────────────────────────────────────

export function useListTables() {
  const { actor, isFetching } = useActor();
  return useQuery<Table[]>({
    queryKey: ['tables'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listTables();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateTableStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ tableId, occupied }: { tableId: string; occupied: boolean }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.updateTableStatus(tableId, occupied);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tables'] });
    },
  });
}
