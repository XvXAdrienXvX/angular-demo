import { Component, computed, input } from '@angular/core';
import { PatientStatus } from '../../../models/patient.model';
import { cn } from '../../utils/cn';

const BADGE_BASE =
  'inline-flex h-7 w-12 items-center justify-center rounded-full text-base text-white shadow-sm';

const STATUS_STYLES: Record<PatientStatus, { color: string; icon: string }> = {
  stable: { color: 'bg-emerald-500', icon: 'pi pi-check-circle' },
  warning: { color: 'bg-amber-500', icon: 'pi pi-exclamation-circle' },
  critical: { color: 'bg-red-600', icon: 'pi pi-exclamation-triangle' },
};

@Component({
  selector: 'app-status-badge',
  template: `
    <span
      role="img"
      [attr.aria-label]="status()"
      [attr.title]="status()"
      [class]="badgeClass()"
    >
      <i [class]="style().icon" aria-hidden="true"></i>
    </span>
  `,
})
export class StatusBadge {
  readonly status = input.required<PatientStatus>();

  protected readonly style = computed(() => STATUS_STYLES[this.status()]);
  protected readonly badgeClass = computed(() =>
    cn(BADGE_BASE, this.style().color)
  );
}
