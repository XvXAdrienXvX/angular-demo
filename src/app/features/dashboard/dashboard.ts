import { Component, signal } from '@angular/core';
import { Patient } from '../../models/patient.model';
import { PrimeTemplate } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { Tag } from 'primeng/tag';

type StatusSeverity = 'success' | 'warn' | 'danger';

type SummaryCard = {
  label: string;
  value: number;
};

@Component({
  selector: 'app-dashboard',
  imports: [TableModule, PrimeTemplate, Tag],
  template: `
    <div class="flex min-h-dvh flex-col gap-12 bg-page p-6">
      <!-- Header -->
      <div class="flex items-center gap-3">
        <div
          class="size-10 shrink-0 rounded-full border border-line bg-surface"
        ></div>
        <h1 class="text-xl font-semibold text-ink">Welcome Dr XXXX</h1>
      </div>

      <!-- Summary cards -->
      <div class="flex gap-4">
        @for (card of summaryCards(); track card.label) {
          <div
            class="flex h-50 min-w-0 flex-1 flex-col items-center justify-center gap-2 rounded-card border border-line bg-surface p-4 shadow-card"
          >
            <span class="text-sm text-ink-muted">{{ card.label }}</span>
            <span class="text-2xl font-bold text-ink">{{ card.value }}</span>
          </div>
        }
      </div>

      <!-- My patients -->
      <section class="flex flex-col gap-3">
        <h2 class="text-base font-medium text-ink">My Patients</h2>
        <div
          class="flex flex-col rounded-card border border-line bg-surface p-6 shadow-card"
        >
          <p-table
            [value]="patients()"
            dataKey="id"
            selectionMode="single"
            [selection]="selectedPatient()"
            (selectionChange)="selectedPatient.set($event)"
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
                [class.bg-brand-50]="selectedPatient()?.id === patient.id"
              >
                <td class="font-medium text-ink">{{ patient.name }}</td>
                <td>{{ patient.roomNumber }}</td>
                <td>{{ patient.condition }}</td>
                <td>
                  <p-tag
                    [value]="patient.status"
                    [severity]="severityFor(patient.status)"
                  />
                </td>
              </tr>
            </ng-template>
          </p-table>
        </div>
      </section>
    </div>
  `,
})
export class Dashboard {
  severityFor(status: Patient['status']): StatusSeverity {
    switch (status) {
      case 'stable':
        return 'success';
      case 'warning':
        return 'warn';
      case 'critical':
        return 'danger';
    }
  }

  readonly selectedPatient = signal<Patient | null>(null);

  // Hardcoded placeholder data - replace with service-backed signals later.
  readonly summaryCards = signal<SummaryCard[]>([
    { label: 'Active Patients', value: 2 },
    { label: 'Critical Alerts', value: 3 },
    { label: 'Stable Patients', value: 5 },
  ]);

  readonly patients = signal<Patient[]>([
    {
      id: '1',
      name: 'Patient One',
      age: 54,
      gender: 'Female',
      roomNumber: '101',
      condition: 'Post-op recovery',
      status: 'stable',
      assignedDoctor: 'Dr XXXX',
      vitals: {
        heartRate: 72,
        bloodPressure: '120/80',
        spo2: 98,
        temperature: 36.8,
        lastUpdated: '2026-12-09T08:00:00Z',
      },
    },
    {
      id: '2',
      name: 'Patient Two',
      age: 67,
      gender: 'Male',
      roomNumber: '104',
      condition: 'Pneumonia',
      status: 'critical',
      assignedDoctor: 'Dr XXXX',
      vitals: {
        heartRate: 128,
        bloodPressure: '90/60',
        spo2: 88,
        temperature: 39.2,
        lastUpdated: '2026-12-09T08:00:00Z',
      },
    },
    {
      id: '3',
      name: 'Patient Three',
      age: 41,
      gender: 'Male',
      roomNumber: '210',
      condition: 'Observation',
      status: 'warning',
      assignedDoctor: 'Dr XXXX',
      vitals: {
        heartRate: 96,
        bloodPressure: '135/88',
        spo2: 94,
        temperature: 37.6,
        lastUpdated: '2026-12-09T08:00:00Z',
      },
    },
  ]);
}
