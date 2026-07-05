import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Order, OrderStatus, DashboardStats } from '../models/order.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private api = `${environment.apiUrl}/orders`;
  constructor(private http: HttpClient) {}

  createOrder(notes?: string): Observable<Order> {
    return this.http.post<Order>(this.api, { notes });
  }

  getMyOrders(): Observable<Order[]> { return this.http.get<Order[]>(`${this.api}/my-orders`); }

  getById(id: number): Observable<Order> { return this.http.get<Order>(`${this.api}/${id}`); }

  // Admin
  getAllOrders(): Observable<Order[]> { return this.http.get<Order[]>(this.api); }

  updateStatus(id: number, status: OrderStatus): Observable<Order> {
    return this.http.patch<Order>(`${this.api}/${id}/status`, { status });
  }

  getDashboard(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${this.api}/dashboard`);
  }
}
