export type PatientVitals = {
  heartRate: number;
  bloodPressure: string;
  spo2: number;
  temperature: number;
  lastUpdated: string;
};

export type Patient = {
  id: string;
  name: string;
  age: number;
  gender: string;
  roomNumber: string;
  condition: string;
  status: 'stable' | 'warning' | 'critical';
  assignedDoctor: string;
  assignedDoctorId: string;
  vitals: PatientVitals;
};
