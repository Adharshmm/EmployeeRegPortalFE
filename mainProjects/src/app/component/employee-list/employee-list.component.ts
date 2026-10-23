import { Component, inject, OnInit, signal } from "@angular/core";
import { EmployeeCardComponent } from "../employee-card/employee-card.component";
import { EmployeeService } from "../../services/employee/employee.service";
import { Employee } from "../../models/employee";


@Component({
  selector: 'app-employee-list',
  imports: [EmployeeCardComponent],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css'
})
export class EmployeeListComponent implements OnInit {
  private service = inject(EmployeeService);

  employees = signal<Employee[]>([]);
  currentPage = signal(1);
  hasNext = signal(false);
  pageSize = 10;

  ngOnInit() {
    this.loadPage(1);
  }

  loadPage(page: number) {
    this.service.getPaged(this.pageSize, page).subscribe({
      next: data => {
        this.employees.set(data);
        this.currentPage.set(page);
        this.hasNext.set(data.length === this.pageSize);
      },
      error: err => console.error('Failed to load employees', err)
    });
  }

  next() { this.loadPage(this.currentPage() + 1); }
  prev() { if (this.currentPage() > 1) this.loadPage(this.currentPage() - 1); }

  onDelete(emp: Employee) {
  const confirmed = confirm(`Delete ${emp.firstName} ${emp.lastName}? This cannot be undone.`);
  if (!confirmed) return;

  this.service.delete(emp.employeeId).subscribe({
    next: () => {
      const wasLastOnPage = this.employees().length === 1;
      const page = wasLastOnPage && this.currentPage() > 1
        ? this.currentPage() - 1
        : this.currentPage();
      this.loadPage(page);
    },
    error: () => alert('Could not delete employee. Please try again.')
  });
}
}
