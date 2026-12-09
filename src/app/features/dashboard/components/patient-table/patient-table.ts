import { Component, input, output, signal } from '@angular/core';
import { PrimeTemplate } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { Patient } from '../../../../models/patient.model';
import { Modal } from '../../../../shared/components/modal/modal';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';
import { cn } from '../../../../shared/utils/cn';
import { PatientDetails } from '../patient-details/patient-details';

const HEADER_CELL =
  'border-b border-line bg-page px-5 py-3 text-left text-xs font-semibold tracking-wider text-ink-muted uppercase';
const BODY_CELL = 'border-b border-line px-5 py-3.5';

@Component({
  selector: 'app-patient-table',
  imports: [TableModule, PrimeTemplate, StatusBadge, Modal, PatientDetails],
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
          <th [class]="cells.header">Name</th>
          <th [class]="cells.header">Room</th>
          <th [class]="cells.header">Condition</th>
          <th [class]="cells.header">Status</th>
        </tr>
      </ng-template>
      <ng-template pTemplate="body" let-patient>
        <tr
          [pSelectableRow]="patient"
          [class]="rowClass(patient)"
          (click)="details.set(patient)"
        >
          <td [class]="cells.name">{{ patient.name }}</td>
          <td [class]="cells.room">{{ patient.roomNumber }}</td>
          <td [class]="cells.condition">{{ patient.condition }}</td>
          <td [class]="cells.status">
            <app-status-badge [status]="patient.status" />
          </td>
        </tr>
      </ng-template>
    </p-table>

    <app-modal
      [open]="details() !== null"
      [title]="details()?.name ?? ''"
      (closed)="details.set(null)"
    >
      @if (details(); as patient) {
        <app-patient-details [patient]="patient" />
      }
    </app-modal>
  `,
})
export class PatientTable {
  readonly patients = input.required<Patient[]>();
  readonly selected = input<Patient | null>(null);
  readonly selectedChange = output<Patient | null>();

  protected readonly details = signal<Patient | null>(null);

  protected readonly cells = {
    header: HEADER_CELL,
    name: cn(BODY_CELL, 'text-sm font-medium text-ink'),
    room: cn(BODY_CELL, 'text-sm text-ink-muted tabular-nums'),
    condition: cn(BODY_CELL, 'text-sm text-ink'),
    status: BODY_CELL,
  };

  protected rowClass(patient: Patient): string {
    return cn(
      'cursor-pointer transition-colors hover:bg-brand-50',
      this.selected()?.id === patient.id && 'bg-brand-50'
    );
  }
}
