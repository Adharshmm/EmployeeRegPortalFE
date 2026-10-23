import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { LoginService } from '../login/login.service';
import { EmployeeLog, ProjectLog } from '../../models/ProjectLog';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmployeeWorklogService {

  baseurl: string = "https://employeeregportalbe-1.onrender.com/api/EmployeeReports"

  constructor() { }

  private http = inject(HttpClient);
  private logServ = inject(LoginService);

  getProjectWorklogs(employeeId: number,startdate: string, enddate: string): Observable<ProjectLog[]> {
      let managerId = this.logServ.getUserId()
      return this.http.get<ProjectLog[]>(`${this.baseurl}/${managerId}/${employeeId}/${startdate}/${enddate}`);
  }

  getEmployeeWorklogs(startdate: string, enddate: string): Observable<EmployeeLog[]> {
      let managerId = this.logServ.getUserId()
      return this.http.get<EmployeeLog[]>(`${this.baseurl}/${managerId}/${startdate}/${enddate}`);
  }


}
