import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Product, ProductRequest, ProductType } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private api = `${environment.apiUrl}/products`;
  constructor(private http: HttpClient) {}

  getAll(type?: ProductType, categoryId?: number): Observable<Product[]> {
    let params = new HttpParams();
    if (type) params = params.set('type', type);
    if (categoryId) params = params.set('categoryId', categoryId);
    return this.http.get<Product[]>(this.api, { params });
  }

  search(q: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.api}/search`, { params: { q } });
  }

  getById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.api}/${id}`);
  }

  // Admin
  create(data: ProductRequest): Observable<Product> {
    return this.http.post<Product>(this.api, data);
  }

  update(id: number, data: ProductRequest): Observable<Product> {
    return this.http.put<Product>(`${this.api}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }
}
