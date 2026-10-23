import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LoginService } from '../../services/login/login.service';


interface HomeCard {
  title: string;
  text: string;
  route: string;
  icon: string;
  loginRequired: boolean;
  designations?: string[];
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  cards: HomeCard[] = [
    {
      title: 'About Us', text: 'Know who we are and what we stand for.',
      route: '/AboutUs', icon: 'ℹ', loginRequired: false
    },
    {
      title: 'Contact', text: 'Get in touch with our team.',
      route: '/Contact', icon: '✉', loginRequired: false
    },

    {
      title: 'Employee List', text: 'Browse all employees.',
      route: '/employees', icon: '☺', loginRequired: true
    },

    {
      title: 'Worklog Entry', text: 'Log your billable and unbillable hours.',
      route: '/worklogform', icon: '✎', loginRequired: true
    },

    {
      title: 'Project Worklog Report', text: 'Hours per project with task breakup.',
      route: '/project-worklog', icon: '▤', loginRequired: true,
      designations: ['Vice President', 'Project Manager']
    },

    {
      title: 'Employee Worklog Report', text: 'Hours per employee across your projects.',
      route: '/employee-worklog', icon: '▦', loginRequired: true,
      designations: ['Vice President', 'Project Manager']
    },

    {
      title: 'Reactive Form', text: 'Reactive form practice page.',
      route: '/Reactive-Form', icon: '✐', loginRequired: true,
      designations: ['Vice President']
    },

    {
      title: 'Template Form', text: 'Template-driven form practice page.',
      route: '/tempelateform', icon: '✐', loginRequired: true,
      designations: ['Vice President']
    }
  ];

  constructor(private loginService: LoginService) { }

  get isLoggedIn(): boolean {
    return !!this.loginService.getToken();
  }

  get userDesignation(): string {
    return this.loginService.getDesignation() ?? '';
  }

  get visibleCards(): HomeCard[] {
    const role = this.userDesignation.trim().toLowerCase();

    return this.cards.filter(card => {
      if (!card.loginRequired) return true;
      if (!this.isLoggedIn) return false;
      if (!card.designations) return true;
      return card.designations
        .map(d => d.trim().toLowerCase())
        .includes(role);
    });
  }
}