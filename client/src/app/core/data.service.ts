import { Injectable } from '@angular/core';
import { Channel, Group, User } from '../models/models';
const K_USERS='gc_users', K_GROUPS='gc_groups', K_CHANNELS='gc_channels', K_BOOT='gc_boot';
@Injectable({ providedIn: 'root' })
export class DataService {
  private read<T>(k:string,f:T):T{ const r=localStorage.getItem(k); return r?JSON.parse(r) as T:f; }
  private write<T>(k:string,v:T){ localStorage.setItem(k, JSON.stringify(v)); }
  bootstrap():void{
    if(localStorage.getItem(K_BOOT)) return;
    const users:User[]=[
      {id:'u_super',username:'super',email:'super@local',password:'123',roles:['SUPER'],groups:['g_general']},
      {id:'u_alice',username:'alice',email:'alice@local',password:'alice',roles:['USER'],groups:['g_general']},
      {id:'u_bob',username:'bob',email:'bob@local',password:'bob',roles:['USER'],groups:['g_general']}
    ];
    const groups:Group[]=[{id:'g_general',name:'General',ownerId:'u_super',admins:['u_super'],channels:['c_main'],members:['u_super','u_alice','u_bob']}];
    const channels:Channel[]=[{id:'c_main',groupId:'g_general',name:'main',members:['u_super','u_alice','u_bob']}];
    this.write(K_USERS,users); this.write(K_GROUPS,groups); this.write(K_CHANNELS,channels);
    localStorage.setItem(K_BOOT,'1');
  }
  users():User[]{ return this.read<User[]>(K_USERS,[]); }
  groups():Group[]{ return this.read<Group[]>(K_GROUPS,[]); }
  channels():Channel[]{ return this.read<Channel[]>(K_CHANNELS,[]); }
  setUsers(v:User[]){ this.write(K_USERS,v); }
  setGroups(v:Group[]){ this.write(K_GROUPS,v); }
  setChannels(v:Channel[]){ this.write(K_CHANNELS,v); }
}
