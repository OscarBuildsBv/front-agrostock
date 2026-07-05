import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthResponse, LoginRequest, RegisterRequest, User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  login(body: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.api}/auth/login`, body).pipe(
      tap(res => {
        localStorage.setItem('token', res.token);
        const user: User = { userId: res.userId, name: res.name, email: res.email, role: res.role as any };
        localStorage.setItem('user', JSON.stringify(user));
      })
    );
  }

  register(body: RegisterRequest): Observable<any> {
    return this.http.post(`${this.api}/auth/register`, body);
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  getToken(): string | null { return localStorage.getItem('token'); }

  getUser(): User | null {
    const u = localStorage.getItem('user');
    return u ? JSON.parse(u) : null;
  }

  isLoggedIn(): boolean { return !!this.getToken(); }

  isAdmin(): boolean { return this.getUser()?.role === 'ROLE_ADMIN'; }
}
