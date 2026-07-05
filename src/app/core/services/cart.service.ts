import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Cart } from '../models/cart.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private api = `${environment.apiUrl}/cart`;
  constructor(private http: HttpClient) {}

  getCart(): Observable<Cart> { return this.http.get<Cart>(this.api); }

  addItem(productId: number, quantity: number): Observable<Cart> {
    return this.http.post<Cart>(`${this.api}/items`, { productId, quantity });
  }

  updateItem(itemId: number, quantity: number): Observable<Cart> {
    return this.http.put<Cart>(`${this.api}/items/${itemId}`, null, { params: { quantity } });
  }

  removeItem(itemId: number): Observable<Cart> {
    return this.http.delete<Cart>(`${this.api}/items/${itemId}`);
  }

  clearCart(): Observable<void> { return this.http.delete<void>(this.api); }
}
