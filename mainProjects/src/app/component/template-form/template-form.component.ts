import { JsonPipe, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-template-form',
  imports: [FormsModule, NgIf, JsonPipe],
  templateUrl: './template-form.component.html',
  styleUrl: './template-form.component.css'
})
export class TemplateFormComponent {
  submittedData: any = null;
  designations = [
    'Vice President',
    'Project Manager',
    'Project Leader',
    'Team Leader',
    'Senior Software Engineer',
    'Software Engineer'
  ];
  userObj: any = {
    firstName: "",
    lastName: "",
    dateofBirth: "",
    personalEmail: "",
    mobileNumber: "",
    postalAddress: "",
    gender: "",
    country: "",
    city: "",
    designation: "",
    basicPay: null,
    needTransportation: false,
    username: "",
    password: "",
    confirmPassword: ""
  }

  countryCities: Record<string, string[]> = {
    'India': ['Mumbai', 'Delhi', 'Bengaluru', 'Kolkata', 'Chennai', 'Hyderabad', 'Jaipur', 'Agra', 'Udaipur', 'Varanasi', 'Kochi', 'Thiruvananthapuram', 'Kozhikode'],
    'United Kingdom': ['London', 'Edinburgh', 'Manchester', 'Birmingham', 'Glasgow', 'Liverpool', 'Bristol', 'Belfast', 'Leeds', 'Newcastle upon Tyne'],
    'United States': ['New York City', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Francisco']
  };

  get cities(): string[] {
    return this.countryCities[this.userObj.country] ?? [];
  }

  onSave(form : NgForm){
    if (form.invalid || !this.passwordsMatch()) {
    return;
  }
    this.submittedData = { ...this.userObj };
  }
  passwordsMatch(): boolean {
    return this.userObj.password === this.userObj.confirmPassword;
  }
}
