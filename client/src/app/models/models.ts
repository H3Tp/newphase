export type Role = 'SUPER' | 'GROUP_ADMIN' | 'USER';
export interface User { id:string; username:string; email:string; password:string; roles:Role[]; groups:string[]; }
export interface Group { id:string; name:string; ownerId:string; admins:string[]; channels:string[]; members:string[]; }
export interface Channel { id:string; groupId:string; name:string; members:string[]; }
export interface Session { userId:string; roles:Role[]; }
