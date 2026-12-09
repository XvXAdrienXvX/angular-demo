import { Component, computed, input } from '@angular/core';
import { Patient } from '../../../../models/patient.model';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';

type DetailField = { label: string; value: string };
type DetailGroup = { title: string; fields: DetailField[] };

@Component({
  selector: 'app-patient-details',
  imports: [StatusBadge],
  template: `
    <div class="flex flex-col gap-6">
      <div class="flex items-center gap-3">
        <app-status-badge [status]="patient().status" />
        <span class="text-sm font-medium text-ink capitalize">{{
          patient().status
        }}</span>
      </div>

      @for (group of groups(); track group.title) {
        <section class="flex flex-col gap-3 border-t border-line pt-5">
          <h3
            class="text-xs font-semibold tracking-wider text-ink-muted uppercase"
          >
            {{ group.title }}
          </h3>
          <dl class="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
            @for (field of group.fields; track field.label) {
              <div>
                <dt class="text-xs text-ink-muted">{{ field.label }}</dt>
                <dd class="mt-1 text-sm font-medium text-ink tabular-nums">
                  {{ field.value }}
                </dd>
              </div>
            }
          </dl>
        </section>
      }
    </div>
  `,
})
export class PatientDetails {
  readonly patient = input.required<Patient>();

  protected readonly groups = computed<DetailGroup[]>(() => {
    const p = this.patient();
    const v = p.vitals;
    return [
      {
        title: 'Patient',
        fields: [
          { label: 'Age', value: `${p.age}` },
          { label: 'Gender', value: p.gender },
          { label: 'Room', value: p.roomNumber },
        ],
      },
      {
        title: 'Clinical',
        fields: [
          { label: 'Condition', value: p.condition },
          { label: 'Assigned doctor', value: p.assignedDoctor },
        ],
      },
      {
        title: 'Vitals',
        fields: [
          { label: 'Heart rate', value: `${v.heartRate} bpm` },
          { label: 'Blood pressure', value: `${v.bloodPressure} mmHg` },
          { label: 'SpO₂', value: `${v.spo2}%` },
          { label: 'Temperature', value: `${v.temperature} °C` },
          {
            label: 'Last updated',
            value: new Date(v.lastUpdated).toLocaleString(),
          },
        ],
      },
    ];
  });
}
