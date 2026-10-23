import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LoginService } from '../login/login.service';
import { ProjectLog, TaskWorkLog } from '../../models/ProjectLog';

@Injectable({
  providedIn: 'root'
})
export class ProjectWorklogService {
  baseurl: string = "http://localhost:5049/api/EmployeeManagementSystem";
  constructor(private http: HttpClient, private loginServ: LoginService) { }

  getProjectList(): Observable<any> {
    let id = this.loginServ.getUserId()
    return this.http.get<any>(`https://employeeregportalbe-1.onrender.com/api/ProjectDropdown/${id}`);
  }

  
  getTaskWorkHours(startDate: string, endDate: string, projectId?: number | null): Observable<TaskWorkLog[]> {
    let id = this.loginServ.getUserId()
    let params: any = { startDate, endDate }
    params.projectManagerId = id;
    if (projectId != null) {
      params.projectId = projectId;
    }
    return this.http.get<TaskWorkLog[]>('https://employeeregportalbe-1.onrender.com/api/ProjectReports/TaskWorkLog', { params })
  }
  getProjectBillableHours(startDate: string, endDate: string, projectId?: number | null): Observable<ProjectLog[]> {
    let id = this.loginServ.getUserId()
    let params: any = { startDate, endDate }
    params.projectManagerId = id;
    if (projectId != null) {
      params.projectId = projectId;
    }
    return this.http.get<ProjectLog[]>('https://employeeregportalbe-1.onrender.com/api/ProjectReports/ProjectBillableHours', { params })
  }
}
