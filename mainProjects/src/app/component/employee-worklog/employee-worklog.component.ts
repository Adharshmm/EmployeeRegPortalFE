import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { EmployeeLog, ProjectLog } from '../../models/ProjectLog';
import { EmployeeWorklogService } from '../../services/employee-worklog/employee-worklog.service';

@Component({
  selector: 'app-employee-worklog',
  imports: [ReactiveFormsModule],
  templateUrl: './employee-worklog.component.html',
  styleUrl: './employee-worklog.component.css'
})
export class EmployeeWorklogComponent {

  private fb = inject(FormBuilder);
  private employeeBillableService = inject(EmployeeWorklogService);

  employeeBillHoursData: EmployeeLog[] = [];
  projectBillHoursData: ProjectLog[] = [];

  expandedEmployeeId: number | null = null;
  today: string = new Date().toLocaleDateString('en-CA')


  dateRangeValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
    const startDate = control.get('startDate')?.value;
    const endDate = control.get('endDate')?.value;
    if (!startDate || !endDate) {
      return null
    }
    return endDate < startDate ? { dateRangeInvalid: true } : null;
  }

  reportForm = this.fb.nonNullable.group({
    startDate: ['', [Validators.required, Validators.maxLength(50)]],
    endDate: ['', [Validators.required, Validators.maxLength(50)]]
  },
    { validators: this.dateRangeValidator }
  );

  onSubmit(): void {
    if (this.reportForm.invalid) {
      this.reportForm.markAllAsTouched();
      return;
    }
    
    const { startDate, endDate } = this.reportForm.getRawValue()

    this.employeeBillableService.getEmployeeWorklogs(startDate, endDate).subscribe({
      next: data => {
        this.employeeBillHoursData = data;
      }
    })
    
  }

  viewProjectInfo(employeeId: number): void {
    if (this.expandedEmployeeId === employeeId) {
      this.expandedEmployeeId = null;
      return
    }
    this.expandedEmployeeId = employeeId
    const { startDate, endDate } = this.reportForm.getRawValue()
    this.employeeBillableService.getProjectWorklogs(employeeId, startDate, endDate).subscribe({
      next: data => {
        this.projectBillHoursData = data;
        console.log(data)
      }
    })
    
  }

}
