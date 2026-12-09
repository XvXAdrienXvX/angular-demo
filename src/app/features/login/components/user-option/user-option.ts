import { Component, computed, input, output } from '@angular/core';
import { User } from '../../../../models/user.model';
import { initials } from '../../../../shared/utils/initials';

@Component({
  selector: 'app-user-option',
  template: `
    <button
      type="button"
      (click)="selected.emit(user())"
      class="flex w-full items-center gap-4 rounded-xl border border-line p-4 text-left transition hover:border-brand-500 hover:bg-brand-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-focus"
    >
      <span
        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white"
      >
        {{ initials() }}
      </span>
      <span class="flex-1">
        <span class="block font-medium text-ink">{{ user().name }}</span>
        <span class="block text-sm capitalize text-ink-muted">
          {{ user().role }} · {{ user().specialty ?? user().ward }}
        </span>
      </span>
    </button>
  `,
})
export class UserOption {
  readonly user = input.required<User>();
  readonly selected = output<User>();

  protected readonly initials = computed(() => initials(this.user().name));
}
