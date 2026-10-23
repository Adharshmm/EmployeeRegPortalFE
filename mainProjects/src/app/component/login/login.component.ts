import { NgIf } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginService } from '../../services/login/login.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  userObj: any = {
  "userName": "",
  "password": ""
  }

  
  constructor(private logSrv : LoginService) {
    
  }
  router = inject(Router);

  onLogin(){
    this.logSrv.getLogin(this.userObj).subscribe((res:any)=>{
      this.logSrv.setSession(res);
      this.router.navigateByUrl("Home");
    },error=>{
      alert("Wrong Credentials")
    });
  }
}
