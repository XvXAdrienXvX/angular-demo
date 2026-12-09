import { Component, input, output } from '@angular/core';
import { PrimeTemplate } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { Patient } from '../../../../models/patient.model';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';

@Component({
  selector: 'app-patient-table',
  imports: [TableModule, PrimeTemplate, StatusBadge],
  template: `
    <p-table
      [value]="patients()"
      dataKey="id"
      selectionMode="single"
      [selection]="selected()"
      (selectionChange)="selectedChange.emit($event)"
    >
      <ng-template pTemplate="header">
        <tr>
          <th
            class="border-b border-line bg-page px-5 py-3 text-left text-xs font-semibold tracking-wider text-ink-muted uppercase"
          >
            Name
          </th>
          <th
            class="border-b border-line bg-page px-5 py-3 text-left text-xs font-semibold tracking-wider text-ink-muted uppercase"
          >
            Room
          </th>
          <th
            class="border-b border-line bg-page px-5 py-3 text-left text-xs font-semibold tracking-wider text-ink-muted uppercase"
          >
            Condition
          </th>
          <th
            class="border-b border-line bg-page px-5 py-3 text-left text-xs font-semibold tracking-wider text-ink-muted uppercase"
          >
            Status
          </th>
        </tr>
      </ng-template>
      <ng-template pTemplate="body" let-patient>
        <tr
          [pSelectableRow]="patient"
          class="cursor-pointer transition-colors hover:bg-brand-50"
          [class.bg-brand-50]="selected()?.id === patient.id"
        >
          <td
            class="border-b border-line px-5 py-3.5 text-sm font-medium text-ink"
          >
            {{ patient.name }}
          </td>
          <td
            class="border-b border-line px-5 py-3.5 text-sm text-ink-muted tabular-nums"
          >
            {{ patient.roomNumber }}
          </td>
          <td class="border-b border-line px-5 py-3.5 text-sm text-ink">
            {{ patient.condition }}
          </td>
          <td class="border-b border-line px-5 py-3.5">
            <app-status-badge [status]="patient.status" />
          </td>
        </tr>
      </ng-template>
    </p-table>
  `,
})
export class PatientTable {
  readonly patients = input.required<Patient[]>();
  readonly selected = input<Patient | null>(null);
  readonly selectedChange = output<Patient | null>();
}
