import { CommonModule, JsonPipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { passwordMatch } from '../../validators/password-match.validator';
import { EmployeeService } from '../../services/employee/employee.service';
import { ActivatedRoute, Router } from '@angular/router';
import { filter } from 'rxjs';
import { EmployeeRequest } from '../../models/EmployeeRequest';
import { GENDER_OPTIONS } from '../../models/gender';
import { EmployeeUpdateRequest } from '../../models/employee';

@Component({
  selector: 'app-reactive-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './reactive-form.component.html',
  styleUrl: './reactive-form.component.css'
})


export class ReactiveFormComponent implements OnInit {
  submittedData: any = null;
  cities: string[] = [];
  countries: string[] = ['United States of America', 'India', 'United Kingdom'];
  designations: string[] = [
    'Vice President',
    'Project Manager',
    'Project Leader',
    'Team Leader',
    'Senior Software Engineer',
    'Software Engineer'
  ];
  genderOptions = GENDER_OPTIONS;
  countryCities: Record<string, string[]> = {
    'India': ['Mumbai', 'Delhi', 'Bengaluru', 'Kolkata', 'Chennai', 'Hyderabad', 'Jaipur', 'Agra', 'Udaipur', 'Varanasi', 'Kochi', 'Thiruvananthapuram', 'Kozhikode'],
    'United Kingdom': ['London', 'Edinburgh', 'Manchester', 'Birmingham', 'Glasgow', 'Liverpool', 'Bristol', 'Belfast', 'Leeds', 'Newcastle upon Tyne'],
    'United States of America': ['New York City', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Francisco']
  };


  private fb = inject(FormBuilder);
  private employeeService = inject(EmployeeService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  isEdit = false;
  id = 0;

  isSubmitting = signal(false);
  message = signal<{ type: 'success' | 'error'; text: string } | null>(null);

  userForm = this.fb.nonNullable.group({
    firstName: ['', [Validators.required, Validators.maxLength(50)]],
    lastName: ['', [Validators.required, Validators.maxLength(50)]],
    dateOfBirth: ['', [Validators.required]],
    gender: [null as number | null, [Validators.required]],
    personalEmail: ['', [Validators.required, Validators.email, Validators.maxLength(100)]],
    mobileNumber: ['', [Validators.required, Validators.maxLength(20)]],
    postalAddress: ['', [Validators.required, Validators.maxLength(250)]],
    country: ['', [Validators.required]],
    city: ['', [Validators.required]],
    designation: ['', [Validators.required]],
    basicPay: [null as number | null, [Validators.required, Validators.min(5000), Validators.max(50000)]],
    needsTransportation: [false],
    username: ['', [Validators.required, Validators.maxLength(15)]],
    password: ['', [Validators.required, Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/)]],
    confirmPaswd: ['', [Validators.required]]
  }, { validators: passwordMatch });

  constructor() {
    this.userForm.get('country')!.valueChanges
      .pipe(filter(country => country !== null), takeUntilDestroyed())
      .subscribe(country => {
        this.cities = this.countryCities[country] ?? [];
        this.userForm.get('city')!.reset(''); 
      });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (!idParam) return;                       

    this.isEdit = true;
    this.id = Number(idParam);

    this.userForm.controls.password.disable();
    this.userForm.controls.confirmPaswd.disable();
    this.userForm.controls.username.disable();

    this.userForm.controls.basicPay.setValidators([Validators.required, Validators.min(1)]);
    this.userForm.controls.basicPay.updateValueAndValidity();

    this.loadEmployee();
  }

  private loadEmployee(): void {
    this.employeeService.getById(this.id).subscribe({
      next: emp => {
        this.cities = this.countryCities[emp.country] ?? [];
        if (emp.city && !this.cities.includes(emp.city)) {
          this.cities = [...this.cities, emp.city];
        }

        this.userForm.patchValue({
          firstName: emp.firstName,
          lastName: emp.lastName,
          dateOfBirth: emp.dateofBirth.slice(0, 10),
          gender: emp.gender,
          personalEmail: emp.personalEmail,
          mobileNumber: emp.mobileNumber,
          postalAddress: emp.postalAddress,
          country: emp.country,
          city: emp.city,
          designation: emp.designation,
          basicPay: emp.basicPay,
          needsTransportation: emp.needTransportation,
          username: emp.username
        }, { emitEvent: false });
      },
      error: () => {
        this.message.set({ type: 'error', text: 'Employee not found.' });
      }
    });
  }

  onSubmit(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    if (this.isEdit) {            
      this.updateEmployee();      
      return;                     
    }

    const { confirmPaswd, dateOfBirth, needsTransportation, ...rest } = this.userForm.getRawValue();

    const payload: EmployeeRequest = {
      ...rest,
      dateofBirth: dateOfBirth,
      needTransportation: needsTransportation,
      gender: Number(rest.gender),
      basicPay: Number(rest.basicPay),
      notes: ''
    };



    this.isSubmitting.set(true);
    this.message.set(null);

    this.employeeService.addEmployee(payload).subscribe({
      next: () => {
        this.message.set({ type: 'success', text: 'Employee registered successfully!' });
        setTimeout(() => this.router.navigate(['/employees']), 1500);
      },
      error: (err) => {
        const text = err.status === 0
          ? 'Cannot reach the server. Please try again later.'
          : err.status === 400
            ? 'Some of the details are invalid. Please check and try again.'
            : 'Something went wrong while saving. Please try again.';
        this.message.set({ type: 'error', text });
        this.isSubmitting.set(false);
      }
    });
  }

  private updateEmployee(): void {
    const v = this.userForm.getRawValue();

    const payload: EmployeeUpdateRequest = {
      firstName: v.firstName,
      lastName: v.lastName,
      dateofBirth: v.dateOfBirth,
      personalEmail: v.personalEmail,
      mobileNumber: v.mobileNumber,
      postalAddress: v.postalAddress,
      gender: Number(v.gender),
      country: v.country,
      city: v.city,
      designation: v.designation,
      basicPay: Number(v.basicPay),
      needTransportation: v.needsTransportation
    };

    this.isSubmitting.set(true);
    this.message.set(null);

    this.employeeService.update(this.id, payload).subscribe({
      next: () => {
        this.message.set({ type: 'success', text: 'Employee updated successfully!' });
        setTimeout(() => this.router.navigate(['/employees']), 1500);
      },
      error: () => {
        this.message.set({ type: 'error', text: 'Update failed. Please try again.' });
        this.isSubmitting.set(false);
      }
    });
  }

}
