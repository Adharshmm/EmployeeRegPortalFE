import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { WorklogRequest } from '../../models/WorklogRequest';
import { LoginService } from '../login/login.service';
import { WorklogSummary } from '../../models/WorklogRow';

@Injectable({
  providedIn: 'root'
})
export class WorklogFormService {

  private http = inject(HttpClient);
  private logServ = inject(LoginService);
  baseUrl = "https://employeeregportalbe-1.onrender.com/api/WorklogForm";

  getProjects(){
    let employeeId = this.logServ.getUserId()
    return this.http.get<any[]>(`http://localhost:5049/api/ProjectDropdown/${employeeId}`);
  }

  getTasksByProject(projectId:number){
    return this.http.get<any[]>(`https://employeeregportalbe-1.onrender.com/api/TaskDropdown/byProject/${projectId}`);
  }

  addWorklog(worklog: WorklogRequest){
    let employeeId = this.logServ.getUserId()
    return this.http.post<boolean>(`${this.baseUrl}/${employeeId}`, worklog);
  }

  getWorklogs(date: string): Observable<WorklogSummary> {
    let employeeId = this.logServ.getUserId()
    return this.http.get<WorklogSummary>(`${this.baseUrl}/${employeeId}/${date}`);
  }

deleteWorklog(id: number): Observable<boolean> {
  return this.http.delete<boolean>(`${this.baseUrl}/${id}`);
}

  
}
