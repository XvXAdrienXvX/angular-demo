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
          <th>Name</th>
          <th>Room</th>
          <th>Condition</th>
          <th>Status</th>
        </tr>
      </ng-template>
      <ng-template pTemplate="body" let-patient>
        <tr
          [pSelectableRow]="patient"
          class="cursor-pointer hover:bg-brand-50"
          [class.bg-brand-50]="selected()?.id === patient.id"
        >
          <td class="font-medium text-ink">{{ patient.name }}</td>
          <td>{{ patient.roomNumber }}</td>
          <td>{{ patient.condition }}</td>
          <td>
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
