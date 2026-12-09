import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth';
import { initials } from '../../utils/initials';

@Component({
  selector: 'app-header',
  template: `
    <header
      class="flex items-center justify-between gap-3 border-b border-line py-3"
    >
      <div class="flex items-center gap-3">
        <span
          class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white"
        >
          {{ initials() }}
        </span>
        <span class="font-medium text-ink">{{ name() }}</span>
      </div>

      <button
        type="button"
        (click)="logOut()"
        class="rounded-lg border border-line px-3 py-2 text-sm font-medium text-ink transition hover:border-brand-500 hover:bg-brand-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-focus"
      >
        Log out
      </button>
    </header>
  `,
})
export class Header {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly name = computed(() => this.auth.currentUser()?.name ?? '');
  protected readonly initials = computed(() => initials(this.name()));

  protected logOut(): void {
    this.auth.logout();
    void this.router.navigateByUrl('/login');
  }
}
