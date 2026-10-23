import { Component, input, signal, OnDestroy, inject, output } from '@angular/core';
import { AsyncPipe, DatePipe } from '@angular/common';
import { Gender } from '../../models/gender';
import { RouterLink } from '@angular/router';
import { Employee } from '../../models/employee';
import { EmployeeService } from '../../services/employee/employee.service';
import { LoginService } from '../../services/login/login.service';


@Component({
  selector: 'app-employee-card',
  imports: [DatePipe, RouterLink,AsyncPipe],
  templateUrl: './employee-card.component.html',
  styleUrl: './employee-card.component.css'
})
export class EmployeeCardComponent implements OnDestroy {

  employee = input.required<Employee>();
  deleteRequested = output<Employee>();
  flipped = signal(false);
  hovering = signal(false);
  employeeService = inject(EmployeeService);
  loginService = inject(LoginService);  
  Gender = Gender;
  private timer?: ReturnType<typeof setTimeout>;

  onEnter() {
    this.hovering.set(true);
    this.timer = setTimeout(() => this.flipped.set(true), 5000);
  }
  onLeave() {
    clearTimeout(this.timer);
    this.hovering.set(false);
    this.flipped.set(false);
  }

  onDeleteClick() {
    this.deleteRequested.emit(this.employee());
  }

  ngOnDestroy() { clearTimeout(this.timer); }
}
