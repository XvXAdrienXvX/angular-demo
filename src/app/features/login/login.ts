import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth';
import { User } from '../../models/user.model';
import { UserOption } from './components/user-option/user-option';

@Component({
  selector: 'app-login',
  imports: [UserOption],
  template: `
    <main class="flex min-h-dvh items-center justify-center bg-page p-4">
      <section class="w-full max-w-md rounded-card bg-surface p-8 shadow-card">
        <h1 class="text-2xl font-semibold text-ink">Sign in</h1>
        <p class="mt-1 text-sm text-ink-muted">
          Choose a demo account to continue
        </p>

        <ul class="mt-6 space-y-3">
          @for (user of users(); track user.id) {
            <li>
              <app-user-option [user]="user" (selected)="signIn($event)" />
            </li>
          }
        </ul>
      </section>
    </main>
  `,
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly users = this.auth.users;

  ngOnInit(): void {
    this.auth.fetchUsers();
  }

  protected signIn(user: User): void {
    this.auth.login(user);
    void this.router.navigateByUrl('/dashboard');
  }
}
