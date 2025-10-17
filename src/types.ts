export const OrderStatus = {
  Created: 'CREATED',
  InProgress: 'IN_PROGRESS',
  Review: 'REVIEW',
  Done: 'DONE',
} as const;
export type OrderStatus = typeof OrderStatus[keyof typeof OrderStatus];

export const orderStatusLabel: Record<OrderStatus, string> = {
  [OrderStatus.Created]: 'Создан',
  [OrderStatus.InProgress]: 'В работе',
  [OrderStatus.Review]: 'На проверке',
  [OrderStatus.Done]: 'Завершён',
};

export interface OrderHistoryEntry {
  id: string;
  status: OrderStatus;
  changedAt: string; // ISO string
  note?: string;
  reviewLink?: string; // optional link when on review
}

export interface OrderItem {
  id: string;
  title: string;
  createdAt: string; // ISO string
  status: OrderStatus;
}

export interface OrderDetails extends OrderItem {
  description: string;
  history: OrderHistoryEntry[];
  finalLink?: string; // set when DONE
}

export type UpdateStatusPayload = {
  orderId: string;
  nextStatus: OrderStatus;
};

export function formatDateShort(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString();
}

