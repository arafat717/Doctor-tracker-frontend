export interface IPatient {
  id: string;
  name: string;
  condition?: string | null;
  address?: string | null;
  phone?: string | null;
  doctorId: string;
  createdAt: string;
}

export interface IDoctor {
  id: string;
  name: string;
  specialization: string;
  hospital: string;
  phone: string;
  email: string;
  createdAt: string;
  updatedAt: string;
  _count?: { patients: number };
  patients?: IPatient[];
}

export interface IDoctorFilters {
  search?: string;
  specialization?: string;
  hospital?: string;
  startDate?: string;
  endDate?: string;
  page?: number;
  limit?: number;
}

export interface IMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface IListResponse<T> {
  meta: IMeta;
  data: T[];
}
