import { inject, Injectable, signal } from '@angular/core';
import { User } from '../../models/user.model';
import { ApiService } from './api.service';

const CURRENT_USER_KEY = 'auth.currentUser';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = inject(ApiService);

  readonly users = signal<User[]>([]);

  private readonly currentUserSignal = signal<User | null>(
    this.loadStoredUser()
  );
  readonly currentUser = this.currentUserSignal.asReadonly();

  login(user: User): void {
    this.currentUserSignal.set(user);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  }

  logout(): void {
    this.currentUserSignal.set(null);
    localStorage.removeItem(CURRENT_USER_KEY);
  }

  private loadStoredUser(): User | null {
    const raw = localStorage.getItem(CURRENT_USER_KEY);
    if (!raw) {
      return null;
    }

    try {
      return JSON.parse(raw) as User;
    } catch {
      localStorage.removeItem(CURRENT_USER_KEY);
      return null;
    }
  }

  fetchUsers = () => {
    this.api.get<User[]>('users').subscribe({
      next: (data) => this.users.set(data),
      error: (err) => console.error('Error fetching users:', err),
    });
  };
}
