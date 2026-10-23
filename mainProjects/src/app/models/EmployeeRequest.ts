import { Gender } from './gender';

export interface EmployeeRequest {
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
