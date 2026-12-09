import { inject, Injectable, signal } from '@angular/core';
import { User } from '../../models/user.model';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = inject(ApiService)
  
  readonly users = signal<User[]>([]);

  private readonly currentUserSignal = signal<User | null>(null);
  readonly currentUser = this.currentUserSignal.asReadonly();

  login(user: User): void {
    this.currentUserSignal.set(user);
  }

  fetchUsers = () => {
    this.api.get<User[]>('users').subscribe({
        next: (data) => this.users.set(data),
        error: (err) => console.error('Error fetching users:', err)
    })
  }
}
