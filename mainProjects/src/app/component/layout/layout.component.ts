import { Component, inject } from '@angular/core';
import { NavBarComponent } from '../nav-bar/nav-bar.component';
import { RouterOutlet } from '@angular/router';
import { LoginService } from '../../services/login/login.service';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet,NavBarComponent,FooterComponent],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {

  logService = inject(LoginService)
  constructor(){
    this.logService.tokenExpired$.subscribe((Res:boolean)=>{
      if(Res){
        const loggedData = localStorage.getItem("accountData");
        if (loggedData) {
          const loggedUser = JSON.parse(loggedData);
          const obj = {
            "refreshToken": loggedUser.refreshToken,
            "userName": loggedUser.userName,
            "accessToken": loggedUser.token
          };
          this.logService.getRefreshToken(obj).subscribe((res: any) => {
            localStorage.setItem("accountToken", res.token)
            localStorage.setItem("accountData", JSON.stringify(res))
            this.logService.tokenReceived$.next(true); 
          })
        }
        
      }
    })
  }

}
