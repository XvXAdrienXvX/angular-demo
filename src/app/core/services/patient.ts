import { inject, Injectable, signal } from '@angular/core';
import { ApiService } from './api.service';
import { Patient } from '../../models/patient.model';

@Injectable({ providedIn: 'root' })
export class PatientService {
  private api = inject(ApiService);

  readonly patients = signal<Patient[]>([]);

  fetchPatients = () => {
    this.api.get<Patient[]>('patients').subscribe({
      next: (data) => this.patients.set(data),
      error: (err) => console.error('Error fetching patients:', err),
    });
  };
}
