import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  tokenExpired$: Subject<boolean> = new Subject<boolean>();
  tokenReceived$: Subject<boolean> = new Subject<boolean>();
  private loggedIn = new BehaviorSubject<boolean>(!!this.getToken())
  isLoggedIn$ = this.loggedIn.asObservable();

  private vicePresident = new BehaviorSubject<boolean>(this.isVicePresident());
  isVicePresident$ = this.vicePresident.asObservable();

  designations: string[] = [
    'Vice President',
    'Project Manager',
  ];


  apiurl: string = "https://employeeregportalbe-1.onrender.com/api/Account/";
  //http://localhost:5049/api/Account/api/RefreshToken
  constructor(private http: HttpClient) {

  }

  getLogin(userObj: any) {
    return this.http.post(this.apiurl + "api/GetToken", userObj)
  }

  getRefreshToken(userObj: any) {
    return this.http.post(this.apiurl + "api/RefreshToken", userObj)
  }

  setSession(data: any) {
    localStorage.setItem('accountData', JSON.stringify(data));
    this.loggedIn.next(true);
    this.vicePresident.next(this.isVicePresident());
  }

  getAccountData() {
    const data = localStorage.getItem('accountData');
    return data ? JSON.parse(data) : null;
  }

  getToken(): string | null {
    return this.getAccountData()?.token ?? null;
  }

  getDesignation(): string | null {
    return this.getAccountData()?.designation ?? null;
  }
  getUserId():number|undefined{
    const data = JSON.parse(localStorage.getItem('accountData')!);
    return data.employeeId
  }
  isVicePresident(): boolean {
    return this.getDesignation()?.trim().toLowerCase() === 'vice president';
  }

  isProjectManager(): boolean {
    return this.designations.includes(this.getDesignation() ?? '');
  }

  clearSession() {
    localStorage.clear();
    this.loggedIn.next(false);
    this.vicePresident.next(false);
  }
}
