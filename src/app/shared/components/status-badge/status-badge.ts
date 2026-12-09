import { Component, computed, input } from '@angular/core';
import { Tag } from 'primeng/tag';
import { PatientStatus } from '../../../models/patient.model';

type StatusSeverity = 'success' | 'warn' | 'danger';

@Component({
  selector: 'app-status-badge',
  imports: [Tag],
  template: `<p-tag [value]="status()" [severity]="severity()" />`,
})
export class StatusBadge {
  readonly status = input.required<PatientStatus>();

  protected readonly severity = computed<StatusSeverity>(() => {
    switch (this.status()) {
      case 'stable':
        return 'success';
      case 'warning':
        return 'warn';
      case 'critical':
        return 'danger';
    }
  });
}
