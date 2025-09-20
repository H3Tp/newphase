import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';
export const routes: Routes = [
  { path:'login', loadComponent: ()=>import('./pages/login/login.component').then(m=>m.LoginComponent) },
  { path:'', loadComponent: ()=>import('./pages/dashboard/dashboard.component').then(m=>m.DashboardComponent), canActivate:[authGuard] },
  { path:'users', loadComponent: ()=>import('./pages/users/users.component').then(m=>m.UsersComponent), canActivate:[authGuard] },
  { path:'groups', loadComponent: ()=>import('./pages/groups/groups.component').then(m=>m.GroupsComponent), canActivate:[authGuard] },
  { path:'channels', loadComponent: ()=>import('./pages/channels/channels.component').then(m=>m.ChannelsComponent), canActivate:[authGuard] },
  { path:'admin', loadComponent: ()=>import('./pages/admin/admin.component').then(m=>m.AdminComponent), canActivate:[authGuard] },
  { path:'**', redirectTo:'' }
];
