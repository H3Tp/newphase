import { CanActivateFn, Router, ActivatedRouteSnapshot } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';
export const roleGuard: CanActivateFn = (route:ActivatedRouteSnapshot) => {
  const need = route.data?.['role'] as 'SUPER'|'GROUP_ADMIN'|'USER'|undefined;
  const auth = inject(AuthService), router=inject(Router);
  if(!need) return true;
  if(auth.isAuthed() && auth.hasRole(need)) return true;
  router.navigateByUrl('/'); return false;
};
