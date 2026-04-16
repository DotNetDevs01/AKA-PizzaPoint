import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { map, tap } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { API_BASE_URL } from './api.constants';
import { ServiceResult } from '../models/api.models';
import { AuthPayload, LoginRequest, RegisterRequest, UserProfile } from '../models/auth.models';

const TOKEN_KEY = 'retail_token';
const USER_KEY = 'retail_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private readonly tokenSignal = signal<string | null>(localStorage.getItem(TOKEN_KEY));
  private readonly userSignal = signal<UserProfile | null>(this.readStoredUser());

  readonly token = this.tokenSignal.asReadonly();
  readonly user = this.userSignal.asReadonly();
  readonly isAuthenticated = computed(() => !!this.tokenSignal());
  readonly role = computed(() => this.userSignal()?.role ?? '');

  login(request: LoginRequest): Observable<UserProfile> {
    return this.http
      .post<ServiceResult<AuthPayload>>(`${API_BASE_URL}/auth/login`, request)
      .pipe(
        map((response) => response.data),
        tap((payload) => this.setSession(payload)),
        map((payload) => payload.user)
      );
  }

  register(request: RegisterRequest): Observable<UserProfile> {
    return this.http
      .post<ServiceResult<AuthPayload>>(`${API_BASE_URL}/auth/register`, request)
      .pipe(
        map((response) => response.data),
        tap((payload) => this.setSession(payload)),
        map((payload) => payload.user)
      );
  }

  fetchCurrentUser(): Observable<UserProfile> {
    return this.http.get<ServiceResult<UserProfile>>(`${API_BASE_URL}/auth/me`).pipe(
      map((response) => response.data),
      tap((user) => {
        this.userSignal.set(user);
        localStorage.setItem(USER_KEY, JSON.stringify(user));
      })
    );
  }

  logout(redirectToLogin = true): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.tokenSignal.set(null);
    this.userSignal.set(null);

    if (redirectToLogin) {
      this.router.navigate(['/login']);
    }
  }

  private setSession(payload: AuthPayload): void {
    localStorage.setItem(TOKEN_KEY, payload.token);
    localStorage.setItem(USER_KEY, JSON.stringify(payload.user));

    this.tokenSignal.set(payload.token);
    this.userSignal.set(payload.user);
  }

  private readStoredUser(): UserProfile | null {
    const stored = localStorage.getItem(USER_KEY);
    if (!stored) {
      return null;
    }

    try {
      return JSON.parse(stored) as UserProfile;
    } catch {
      return null;
    }
  }
}
