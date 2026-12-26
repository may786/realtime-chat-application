import {randomUUID} from 'node:crypto';
export class Rooms {
  constructor(){this.rooms=new Map()}
  join(room,user,socketId){if(!/^[a-z0-9-]{1,32}$/.test(room)||typeof user!=='string'||!user.trim()||user.length>40)throw Error('Invalid room or name');if(!this.rooms.has(room)){if(this.rooms.size>=100)throw Error('Room limit reached');this.rooms.set(room,{members:new Map(),messages:[]})}const state=this.rooms.get(room);state.members.set(socketId,user.trim());return this.snapshot(room)}
  leave(room,id){const state=this.rooms.get(room);if(!state)return;state.members.delete(id);if(!state.members.size)this.rooms.delete(room)}
  snapshot(room){const state=this.rooms.get(room);return state?{members:[...state.members.values()],messages:[...state.messages]}:{members:[],messages:[]}}
  send(room,id,text){const state=this.rooms.get(room),user=state?.members.get(id);if(!user)throw Error('Join first');if(typeof text!=='string'||!text.trim()||text.length>1000)throw Error('Message must be 1–1000 characters');const msg={id:randomUUID(),user,text:text.trim(),at:new Date().toISOString()};state.messages.push(msg);if(state.messages.length>100)state.messages.shift();return msg}
}
