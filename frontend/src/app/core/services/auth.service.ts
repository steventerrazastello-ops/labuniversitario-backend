import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginRequest, LoginResponse, SesionUsuario } from '../models/api.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly storageKey = 'labuniversitario.session';
  private readonly sessionState = signal<SesionUsuario | null>(this.readSession());

  readonly session = this.sessionState.asReadonly();
  readonly authenticated = computed(() => this.sessionState() !== null);
  readonly accessToken = computed(() => this.sessionState()?.accessToken ?? null);

  login(request: LoginRequest) {
    return this.http.post<LoginResponse>(`${environment.apiUrl}/auth/login`, request).pipe(
      tap((response) => this.persistSession(response)),
    );
  }

  logout(): void {
    sessionStorage.removeItem(this.storageKey);
    this.sessionState.set(null);
  }

  private persistSession(session: SesionUsuario): void {
    sessionStorage.setItem(this.storageKey, JSON.stringify(session));
    this.sessionState.set(session);
  }

  private readSession(): SesionUsuario | null {
    try {
      const raw = sessionStorage.getItem(this.storageKey);
      if (!raw) return null;
      const session = JSON.parse(raw) as SesionUsuario;
      if (!session.accessToken || new Date(session.expiresAt).getTime() <= Date.now()) {
        sessionStorage.removeItem(this.storageKey);
        return null;
      }
      return session;
    } catch {
      sessionStorage.removeItem(this.storageKey);
      return null;
    }
  }
}
