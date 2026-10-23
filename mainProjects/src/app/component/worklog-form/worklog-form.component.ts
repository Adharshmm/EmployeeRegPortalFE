import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { WorklogFormService } from '../../services/worklog-form/worklog-form.service';
import { WorklogRequest } from '../../models/WorklogRequest';
import { WorklogRow } from '../../models/WorklogRow';

function toDateString(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function daysAgo(n: number): Date {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
}

function dateRangeValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value as string;
  if (!value) return null;

  if (value < toDateString(daysAgo(7))) return { tooOld: true };
  if (value > toDateString(new Date())) return { futureDate: true };
  return null;
}

@Component({
  selector: 'app-worklog-form',
  imports: [ReactiveFormsModule],
  templateUrl: './worklog-form.component.html',
  styleUrl: './worklog-form.component.css'
})
export class WorklogFormComponent {

  private fb = inject(FormBuilder);
  private worklogService = inject(WorklogFormService);

  projects = signal<any[]>([]);
  tasks = signal<any[]>([]);

  worklogs = signal<WorklogRow[]>([]);
  billableTotal = signal(0);
  unbillableTotal = signal(0);

  minDate = toDateString(daysAgo(7));
  maxDate = toDateString(new Date());

  worklogForm = this.fb.nonNullable.group({
    WorkLogDate:[toDateString(new Date()), [Validators.required, dateRangeValidator]],
    ProjectID: [null as number | null, [Validators.required]],
    TaskID: [null as number | null, [Validators.required]],
    Details:['',[Validators.required]],
    Workhours:[null as number | null,[Validators.required, Validators.min(0.1), Validators.max(4)]],
    IsUnbillable: [null as number | null, [Validators.required]]
  })

  ngOnInit(){
    this.worklogService.getProjects().subscribe(data=>{
      this.projects.set(data);
    });
    this.loadWorklogs();
  }

  loadWorklogs(){
    const date = this.worklogForm.controls.WorkLogDate.value;

    this.worklogService.getWorklogs(date).subscribe({
      next: summary => {
        this.worklogs.set(summary.workLogs);
        this.billableTotal.set(summary.billableTotal);
        this.unbillableTotal.set(summary.unbillableTotal)
      },
      error: err => {
        console.log(err)
      }
    })
  }

  onDateChange(){
    if(this.worklogForm.controls.WorkLogDate.valid){
      this.loadWorklogs();
    }
  }

  onProjectChange(){
    const projectId = this.worklogForm.controls.ProjectID.value;

    this.worklogForm.controls.TaskID.setValue(null);
    this.tasks.set([]);

    if(projectId){
      this.worklogService.getTasksByProject(projectId).subscribe(data => {
        this.tasks.set(data);
      })
    }
  }

  onSubmit() {
    if (this.worklogForm.invalid) {
      this.worklogForm.markAllAsTouched();
      return;
    }
    
    const { ProjectID, TaskID, Workhours, ...rest } = this.worklogForm.getRawValue();

    const payload: WorklogRequest = {
      ...rest,                                   
      TaskID: Number(TaskID),                      
      Workhours: Number(Workhours),                  
      IsUnbillable: Number(rest.IsUnbillable) === 1   
    };

    this.worklogService.addWorklog(payload).subscribe({
      next: () => {
        const currentDate = this.worklogForm.controls.WorkLogDate.value;
        this.worklogForm.reset({ WorkLogDate: currentDate });
        this.tasks.set([]);
        this.loadWorklogs();
      },
      error: err => console.log(err)
    })    
  }

  onDelete(row: WorklogRow){
    if(!confirm(`Delete "${row.taskTitle}"`)) return;

    this.worklogService.deleteWorklog(row.workLogID).subscribe({
      next: () => this.loadWorklogs(),
      error: err => console.log(err)
    });
  }

}
