import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-login',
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
              <button
                type="button"
                (click)="signIn(user)"
                class="flex w-full items-center gap-4 rounded-xl border border-line p-4 text-left transition hover:border-brand-500 hover:bg-brand-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                <span
                  class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white"
                >
                  {{ initials(user.name) }}
                </span>
                <span class="flex-1">
                  <span class="block font-medium text-ink">{{
                    user.name
                  }}</span>
                  <span class="block text-sm capitalize text-ink-muted">
                    {{ user.role }} · {{ user.specialty ?? user.ward }}
                  </span>
                </span>
              </button>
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

  protected initials(name: string): string {
    return name
      .split(' ')
      .map((part) => part[0])
      .slice(0, 2)
      .join('');
  }
}
