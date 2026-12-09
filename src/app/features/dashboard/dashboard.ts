import { Component, computed, inject, signal } from '@angular/core';
import { Patient } from '../../models/patient.model';
import { SummaryStat } from '../../models/summary-stat.model';
import { AuthService } from '../../core/services/auth';
import { PatientService } from '../../core/services/patient';
import { Header } from '../../shared/components/header/header';
import { SummaryCard } from '../../shared/components/summary-card/summary-card';
import { PatientTable } from './components/patient-table/patient-table';

@Component({
  selector: 'app-dashboard',
  imports: [Header, SummaryCard, PatientTable],
  template: `
    <div class="flex min-h-dvh flex-col gap-12 bg-page p-6">
      <app-header />

      <!-- Summary cards -->
      <div class="flex gap-4">
        @for (card of summaryCards(); track card.label) {
          <app-summary-card
            class="min-w-0 flex-1"
            [icon]="card.icon"
            [label]="card.label"
            [value]="card.value"
            [tone]="card.tone"
          />
        }
      </div>

      <!-- My patients -->
      <section class="flex flex-col gap-3">
        <h2 class="text-base font-medium text-ink">My Patients</h2>
        <div
          class="flex flex-col overflow-hidden rounded-card border border-line bg-surface shadow-sm"
        >
          <app-patient-table
            [patients]="filteredPatients()"
            [selected]="selectedPatient()"
            (selectedChange)="selectedPatient.set($event)"
          />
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

  readonly filteredPatients = computed(() => {
    const userId = this.currentUser()?.id;
    const list = this.patients();

    if (!userId) {
      return [];
    }

    return list.filter((patient) => patient.assignedDoctorId === userId);
  });

  readonly summaryCards = computed<SummaryStat[]>(() => {
    const assignedPatients = this.filteredPatients();
    const criticalCount = assignedPatients.filter(
      (p) => p.status === 'critical'
    ).length;
    const stableCount = assignedPatients.filter(
      (p) => p.status === 'stable'
    ).length;

    return [
      {
        label: 'Active Patients',
        value: assignedPatients.length,
        icon: 'pi pi-users',
        tone: 'active',
      },
      {
        label: 'Critical Patients',
        value: criticalCount,
        icon: 'pi pi-exclamation-triangle',
        tone: 'critical',
      },
      {
        label: 'Stable Patients',
        value: stableCount,
        icon: 'pi pi-check-circle',
        tone: 'stable',
      },
    ];
  });

  ngOnInit() {
    this.patientService.fetchPatients();
  }
}
