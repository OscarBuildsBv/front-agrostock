export type ProductType = 'MAQUINARIA' | 'IMPLEMENTO' | 'REPUESTO';
export interface Product {
  id: number; name: string; description?: string;
  price: number; stock?: number; imageUrl?: string;
  type: ProductType; categoryId?: number; categoryName?: string; active?: boolean;
}
export interface ProductRequest {
  name: string; description?: string; price: number; stock: number;
  imageUrl?: string; type: ProductType; categoryId?: number;
}
