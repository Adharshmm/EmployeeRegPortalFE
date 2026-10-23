import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { LoginService } from '../../services/login/login.service';
import { AsyncPipe } from '@angular/common';
import { map } from 'rxjs';

interface MenuItem {
  label: string;
  route?: string;
  loginRequired: boolean;
  designations?: string[];
  exact?: boolean;
  children?: MenuItem[];
}

@Component({
  selector: 'app-nav-bar',
  imports: [RouterLink, RouterLinkActive, AsyncPipe],
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.css'
})
export class NavBarComponent {

  loginService = inject(LoginService);
  router = inject(Router);
  menuItems: MenuItem[] = [
    { label: 'Home', route: '/Home', loginRequired: false, exact: true },
    { label: 'About Us', route: '/AboutUs', loginRequired: false },
    { label: 'Contact', route: '/Contact', loginRequired: false },
    { label: 'Employee List', route: '/employees', loginRequired: true },
    { label: 'Work Log Form', route: '/worklogform', loginRequired: true },
    {
      label: 'Reports', loginRequired: true,
      children: [
        { label: 'Project Worklog Report', route: '/project-worklog', loginRequired: true, designations: ['Vice President', 'Project Manager'] },
        { label: 'Employee Worklog Report', route: '/employee-worklog', loginRequired: true, designations: ['Vice President', 'Project Manager'] },
      ]
    },
    {
      label: 'Forms', loginRequired: true,
      children: [
        { label: 'Reactive-Form', route: '/Reactive-Form', loginRequired: true, designations: ['Vice President'] },
        { label: 'Tempelate-Form', route: '/tempelateform', loginRequired: true, designations: ['Vice President'] },
      ]
    },
  ];

  visibleMenu$ = this.loginService.isLoggedIn$.pipe(
    map(loggedIn =>
      this.menuItems
        .map(item => item.children
          ? { ...item, children: item.children.filter(c => this.canShow(c, loggedIn)) }
          : item)
        .filter(item => item.children
          ? item.children.length > 0
          : this.canShow(item, loggedIn))
    )
  );

  private canShow(item: MenuItem, loggedIn: boolean): boolean {
    if (!item.loginRequired) return true;
    if (!loggedIn) return false;
    if (!item.designations?.length) return true;
    const mine = this.loginService.getDesignation()?.trim().toLowerCase();
    return item.designations.some(d => d.toLowerCase() === mine);
  }

  get currentUser() {
  return {
    userData: this.loginService.getAccountData()
  };
}
getInitials(fullName: string):string{
  return fullName.trim().split(/\s+/).map(name=>name[0]).join("").toUpperCase();
}

  onLogoff() {
    this.loginService.clearSession();
    this.router.navigateByUrl("Login")
  }


}
