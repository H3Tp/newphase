import { Injectable, signal } from '@angular/core';
import { DataService } from './data.service';
import { Session, User } from '../models/models';
const K_SESSION='gc_session';
@Injectable({ providedIn:'root' })
export class AuthService {
  sessionSig = signal<Session|null>(null);
  constructor(private data:DataService){
    this.data.bootstrap();
    const raw=localStorage.getItem(K_SESSION); if(raw) this.sessionSig.set(JSON.parse(raw));
  }
  login(username:string,password:string):boolean{
    const u=this.data.users().find(x=>x.username===username && x.password===password);
    if(!u) return false;
    const sess:Session={ userId:u.id, roles:u.roles };
    localStorage.setItem(K_SESSION, JSON.stringify(sess)); this.sessionSig.set(sess); return true;
  }
  logout(){ localStorage.removeItem(K_SESSION); this.sessionSig.set(null); }
  me():User|undefined{ const s=this.sessionSig(); return s? this.data.users().find(u=>u.id===s.userId):undefined; }
  hasRole(r:'SUPER'|'GROUP_ADMIN'|'USER'){ const s=this.sessionSig(); return !!s && s.roles.includes(r); }
  isAuthed(){ return !!this.sessionSig(); }
}
