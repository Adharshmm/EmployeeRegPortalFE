import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  userObj: any = {
    name : '',
    email : '',
    matter : ''
  }
  formValue: any = {}
  onSave(){
    this.formValue = JSON.stringify(this.userObj);
  }
}
