import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private api = `${environment.apiUrl}/users`;
  constructor(private http: HttpClient) {}

  getMe(): Observable<User> { return this.http.get<User>(`${this.api}/me`); }
  updateMe(data: Partial<User>): Observable<User> { return this.http.put<User>(`${this.api}/me`, data); }
  changePassword(data: { currentPassword: string; newPassword: string }): Observable<void> {
    return this.http.patch<void>(`${this.api}/me/password`, data);
  }

  // Admin
  getAllUsers(): Observable<User[]> { return this.http.get<User[]>(this.api); }
  toggleActive(id: number): Observable<User> { return this.http.patch<User>(`${this.api}/${id}/toggle-active`, {}); }
}
