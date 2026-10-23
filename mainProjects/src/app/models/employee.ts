import { EmployeeRequest } from './EmployeeRequest';
import { Gender } from './gender';

export interface Employee {
  employeeId: number;
  firstName: string;
  lastName: string;
  dateofBirth: string;
  personalEmail: string;
  mobileNumber: string;
  postalAddress: string;
  gender: Gender;
  country: string;
  city: string;
  designation: string;
  basicPay: number;
  needTransportation: boolean;
  notes?: string;
  username: string;
  password: string;
}

export type EmployeeUpdateRequest = Omit<EmployeeRequest, 'username' | 'password'>;