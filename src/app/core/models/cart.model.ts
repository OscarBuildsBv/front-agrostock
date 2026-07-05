export interface CartItem {
  itemId: number; productId: number; productName: string;
  productImageUrl?: string; price: number; quantity: number; subtotal: number;
}
export interface Cart { items: CartItem[]; total: number; }
