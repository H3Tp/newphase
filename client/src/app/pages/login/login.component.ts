import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/auth.service';
@Component({ selector:'app-login', standalone:true, imports:[FormsModule], template:`
<h2>Login</h2>
<form (ngSubmit)="go()">
  <input [(ngModel)]="u" name="u" placeholder="username"/>
  <input [(ngModel)]="p" name="p" type="password" placeholder="password"/>
  <button type="submit">Login</button>
  <p *ngIf="err" style="color:red">Invalid login</p>
</form>`})
export class LoginComponent{
  private auth=inject(AuthService); private router=inject(Router);
  u='super'; p='123'; err=false;
  go(){ this.err=!this.auth.login(this.u,this.p); if(!this.err) this.router.navigateByUrl('/'); }
}
