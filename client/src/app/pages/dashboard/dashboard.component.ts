import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { DataService } from '../../core/data.service';
@Component({ selector:'app-dash', standalone:true, imports:[RouterLink], template:`
<header style="display:flex;gap:16px;align-items:center">
  <h2>Dashboard</h2>
  <span style="margin-left:auto">Hello, {{me?.username}}</span>
  <a routerLink="/groups">Groups</a>
  <a routerLink="/channels">Channels</a>
  <a routerLink="/users">Users</a>
  <a routerLink="/admin">Admin</a>
  <button (click)="logout()">Logout</button>
</header>
<section>
  <h3>Your Groups</h3>
  <ul><li *ngFor="let g of myGroups">{{g.name}}</li></ul>
</section>`})
export class DashboardComponent{
  private auth=inject(AuthService); private data=inject(DataService);
  me = computed(()=>this.auth.me());
  myGroups = this.data.groups().filter(g=>this.me()?.groups.includes(g.id));
  logout(){ this.auth.logout(); location.href='/login'; }
}
