import { Component, computed, inject, signal } from '@angular/core';
import { Patient } from '../../models/patient.model';
import { PrimeTemplate } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { Tag } from 'primeng/tag';
import { AuthService } from '../../core/services/auth';
import { PatientService } from '../../core/services/patient';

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
        <h1 class="text-xl font-semibold text-ink">Welcome {{this.username()}}</h1>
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
            [value]="filteredPatients()"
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
  private readonly auth = inject(AuthService);
  private readonly patientService = inject(PatientService);
  readonly currentUser = this.auth.currentUser;
  readonly patients = this.patientService.patients;
  
  readonly selectedPatient = signal<Patient | null>(null);

  readonly username = computed(() => this.currentUser()?.name ?? '');

  readonly filteredPatients = computed(() => {
    const userId = this.currentUser()?.id;
    const list = this.patients();

    if (!userId) {
      return [];
    }

    return list.filter((patient) => patient.assignedDoctorId === userId);
  });

  readonly summaryCards = computed<SummaryCard[]>(() => {
    const assignedPatients = this.filteredPatients();
    const criticalCount = assignedPatients.filter((p) => p.status === 'critical').length;
    const stableCount = assignedPatients.filter((p) => p.status === 'stable').length;

    return [
      { label: 'Active Patients', value: assignedPatients.length },
      { label: 'Critical Patients', value: criticalCount },
      { label: 'Stable Patients', value: stableCount },
    ];
 });

  ngOnInit(){
    this.patientService.fetchPatients();
  }
  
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

}
