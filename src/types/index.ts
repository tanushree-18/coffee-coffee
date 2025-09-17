export interface Employer {
  id: string;
  name: string;
  businessName: string;
  address: string;
  phone: string;
  email: string;
  kycStatus: 'pending' | 'verified' | 'rejected';
  gstNumber?: string;
  registrationDate: Date;
}

export interface Employee {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  skills: string[];
  registrationDate: Date;
}

export interface Job {
  id: string;
  employerId: string;
  domain: string;
  title: string;
  description: string;
  dateTime: string;
  address: string;
  payAmount: number;
  payType: 'per-day' | 'per-month' | 'per-hour' | 'fixed';
  status: 'open' | 'closed';
  createdAt: Date;
}

export interface JobApplication {
  id: string;
  jobId: string;
  employeeId: string;
  employerId: string;
  status: 'applied' | 'accepted' | 'rejected';
  appliedAt: Date;
}

export interface JobDomain {
  id: string;
  name: string;
  icon: string;
  skills: string[];
}