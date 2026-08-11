export interface IPatientDoctor {
  id: string;
  name: string;
  specialization: string;
  hospital: string;
}

export interface IPatient {
  id: string;
  name: string;
  condition?: string | null;
  address?: string | null;
  phone?: string | null;
  doctorId: string;
  doctor?: IPatientDoctor;
  createdAt: string;
  updatedAt: string;
}

export interface IPatientFilters {
  search?: string;
  condition?: string;
  startDate?: string;
  endDate?: string;
  page?: number;
  limit?: number;
}
