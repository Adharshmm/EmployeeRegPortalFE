import { Routes } from '@angular/router';
import { HomeComponent } from './component/home/home.component';
import { AboutUsComponent } from './component/about-us/about-us.component';
import { ContactComponent } from './component/contact/contact.component';
import { LoginComponent } from './component/login/login.component';
import { ReactiveFormComponent } from './component/reactive-form/reactive-form.component';
import { LayoutComponent } from './component/layout/layout.component';
import { authGuard } from './guard/auth.guard';
import { TemplateFormComponent } from './component/template-form/template-form.component';
import { EmployeeListComponent } from './component/employee-list/employee-list.component';
import { vicePresidentGuard } from './guard/vice-president/vice-president.guard';
import { WorklogFormComponent } from './component/worklog-form/worklog-form.component';
import { ProjectWorklogComponent } from './component/project-worklog/project-worklog.component';
import { projectManagerGuard } from './guard/project-manager/project-manager.guard';
import { EmployeeWorklogComponent } from './component/employee-worklog/employee-worklog.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,          
    children: [
      { path: '', redirectTo: 'Home', pathMatch: 'full' },

      { path: 'Login', component: LoginComponent },
      { path: 'Home', component: HomeComponent },
      { path: 'AboutUs', component: AboutUsComponent },
      { path: 'Contact', component: ContactComponent },
      
      {
        path: '',
        canActivate: [authGuard],
        children: [
          { path: 'employees', component: EmployeeListComponent },
          { path:'worklogform', component: WorklogFormComponent },
          { path:'project-worklog', component: ProjectWorklogComponent,canActivate:[projectManagerGuard] },
          { path:'employee-worklog', component: EmployeeWorklogComponent,canActivate:[projectManagerGuard] },
          { path: 'tempelateform', component: TemplateFormComponent ,canActivate: [vicePresidentGuard]},
          { path: 'Reactive-Form', component: ReactiveFormComponent ,canActivate: [vicePresidentGuard]},
          { path: 'employees/edit/:id', component: ReactiveFormComponent ,canActivate: [vicePresidentGuard]}
        ]
      }
    ]
  },
  { path: '**', redirectTo: 'Login' }
];
