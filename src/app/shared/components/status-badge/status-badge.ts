import { Component, computed, input } from '@angular/core';
import { PatientStatus } from '../../../models/patient.model';

@Component({
  selector: 'app-status-badge',
  template: `
    <span
      role="img"
      [attr.aria-label]="status()"
      [attr.title]="status()"
      [class]="classes()"
      class="inline-flex h-7 w-12 items-center justify-center rounded-full text-base text-white shadow-sm"
    >
      <i [class]="icon()" aria-hidden="true"></i>
    </span>
  `,
})
export class StatusBadge {
  readonly status = input.required<PatientStatus>();

  protected readonly classes = computed(() => {
    switch (this.status()) {
      case 'stable':
        return 'bg-emerald-500';
      case 'warning':
        return 'bg-amber-500';
      case 'critical':
        return 'bg-red-600';
    }
  });

  protected readonly icon = computed(() => {
    switch (this.status()) {
      case 'stable':
        return 'pi pi-check-circle';
      case 'warning':
        return 'pi pi-exclamation-circle';
      case 'critical':
        return 'pi pi-exclamation-triangle';
    }
  });
}
