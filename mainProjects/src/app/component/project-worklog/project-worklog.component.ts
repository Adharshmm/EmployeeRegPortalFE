import { Component, inject, OnInit } from '@angular/core';
import { ProjectWorklogService } from '../../services/project-worklog/project-worklog.service';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { ProjectLog, TaskWorkLog } from '../../models/ProjectLog';


@Component({
  selector: 'app-project-worklog',
  imports: [ReactiveFormsModule],
  templateUrl: './project-worklog.component.html',
  styleUrl: './project-worklog.component.css'
})
export class ProjectWorklogComponent implements OnInit {

  private service = inject(ProjectWorklogService);
  private fb = inject(FormBuilder);
  private projectBillableService = inject(ProjectWorklogService)

  projectData: any;
  projectBillHoursData: ProjectLog[] = [];
  tasksBillHoursData: TaskWorkLog[] = [];
  expandedProjectId: number | null = null;
  today: string = new Date().toLocaleDateString('en-CA')

  ngOnInit(): void {
    this.service.getProjectList().subscribe({
      next: data => {
        this.projectData = data;

      }
    })
  }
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
    endDate: ['', [Validators.required, Validators.maxLength(50)]],
    projectId: [null as number | null]
  },
    { validators: this.dateRangeValidator }
  );


  onSubmit(): void {
    if (this.reportForm.invalid) {
      this.reportForm.markAllAsTouched();
      return;
    }
    const { startDate, endDate, projectId } = this.reportForm.getRawValue()
    this.projectBillableService.getProjectBillableHours(startDate, endDate, projectId).subscribe({
      next: data => {
        this.projectBillHoursData = data;
      }
    })
  }

  viewTaskInfo(projectId: number): void {
    if (this.expandedProjectId === projectId) {
      this.expandedProjectId = null;
      return
    }
    this.expandedProjectId = projectId
    const { startDate, endDate } = this.reportForm.getRawValue()
    this.projectBillableService.getTaskWorkHours(startDate, endDate, projectId).subscribe({
      next: data => {
        this.tasksBillHoursData = data
      }
    })
  }


}




