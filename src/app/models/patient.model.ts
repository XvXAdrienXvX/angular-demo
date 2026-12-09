export type PatientVitals = {
  heartRate: number;
  bloodPressure: string;
  spo2: number;
  temperature: number;
  lastUpdated: string;
};

export type PatientStatus = 'stable' | 'warning' | 'critical';

export type Patient = {
  id: string;
  name: string;
  age: number;
  gender: string;
  roomNumber: string;
  condition: string;
  status: PatientStatus;
  assignedDoctor: string;
  assignedDoctorId: string;
  vitals: PatientVitals;
};
