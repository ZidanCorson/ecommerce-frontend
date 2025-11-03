import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';

import { environment } from '../../../environments/environment';
import { LoginBody, LoginResponse, RegistrationBody, User } from '../models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser: Observable<User | null>;
  private readonly JWT_KEY = 'jwt_token';

  constructor(private http: HttpClient) {
    this.currentUserSubject = new BehaviorSubject<User | null>(null);
    this.currentUser = this.currentUserSubject.asObservable();
    
    // Check if user is already logged in
    if (this.getToken()) {
      this.loadCurrentUser();
    }
  }

  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  login(loginBody: LoginBody): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${environment.apiUrl}/auth/login`, loginBody)
      .pipe(
        tap(response => {
          if (response.success && response.jwt) {
            localStorage.setItem(this.JWT_KEY, response.jwt);
            this.loadCurrentUser();
          }
        })
      );
  }

  register(registrationBody: RegistrationBody): Observable<any> {
    return this.http.post(`${environment.apiUrl}/auth/register`, registrationBody);
  }

  logout(): void {
    localStorage.removeItem(this.JWT_KEY);
    this.currentUserSubject.next(null);
  }

  getToken(): string | null {
    return localStorage.getItem(this.JWT_KEY);
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    if (!token) {
      return false;
    }
    
    // Check if token is expired (basic check)
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp > Date.now() / 1000;
    } catch {
      return false;
    }
  }

  verifyEmail(token: string): Observable<any> {
    return this.http.post(`${environment.apiUrl}/auth/verify`, { token });
  }

  private loadCurrentUser(): void {
    if (this.isAuthenticated()) {
      this.http.get<User>(`${environment.apiUrl}/auth/me`)
        .subscribe({
          next: user => this.currentUserSubject.next(user),
          error: () => {
            this.logout();
          }
        });
    }
  }
}