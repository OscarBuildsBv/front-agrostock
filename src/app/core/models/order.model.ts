export type OrderStatus = 'PENDIENTE'|'CONFIRMADO'|'EN_PROCESO'|'ENVIADO'|'ENTREGADO'|'CANCELADO';
export interface OrderItem {
  productId: number; productName: string; quantity: number; price: number; subtotal: number;
}
export interface Order {
  id: number; userId: number; userName?: string; items: OrderItem[];
  total: number; status: OrderStatus; notes?: string; createdAt: string;
}
export interface DashboardStats {
  totalUsers: number; totalProducts: number; totalOrders: number;
  pendingOrders: number; totalRevenue: number;
}
