import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { EmployeeRequest } from '../../models/EmployeeRequest';
import { Observable } from 'rxjs';
import { Employee, EmployeeUpdateRequest } from '../../models/employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  apiurl: string = "https://employeeregportalbe-1.onrender.com/api/EmployeeManagementSystem";

  constructor(private http: HttpClient) { }

  addEmployee(employee: EmployeeRequest): Observable<boolean> {
    return this.http.post<boolean>(this.apiurl, employee);
  }

  getPaged(pageSize: number, page: number, sortBy = 'firstname', dir = 'asc') {
    return this.http.get<Employee[]>(
      `https://employeeregportalbe-1.onrender.com/api/EmployeeManagementSystem/paged/${pageSize}/${page}/${sortBy}/${dir}`
    );
  }

  getById(id: number) {
    return this.http.get<Employee>(`${this.apiurl}/${id}`);
  }

  update(id: number, body: EmployeeUpdateRequest) {
    return this.http.put<boolean>(`${this.apiurl}/${id}`, body);
  }

  delete(id: number) {
    return this.http.delete<boolean>(`${this.apiurl}/${id}`);
  }
  
}
