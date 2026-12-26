import express from 'express';
import {createServer} from 'node:http';
import {Server} from 'socket.io';
import {fileURLToPath} from 'node:url';
import {Rooms} from './rooms.js';
const app=express(),server=createServer(app),io=new Server(server,{maxHttpBufferSize:8192});
const rooms=new Rooms();
app.use(express.static(fileURLToPath(new URL('./public',import.meta.url))));
app.get('/health',(_,res)=>res.json({status:'ok'}));
io.on('connection',socket=>{
  let room=null,last=0;
  const leave=()=>{if(room){const old=room;socket.leave(old);rooms.leave(old,socket.id);io.to(old).emit('presence',rooms.snapshot(old).members);room=null}};
  socket.on('join',(payload,ack)=>{try{if(!payload||typeof payload!=='object')throw Error('Invalid join payload');const {room:next,user}=payload;if(typeof next!=='string')throw Error('Invalid room');if(room===next){if(typeof user!=='string'||!user.trim()||user.length>40)throw Error('Invalid name');const state=rooms.join(next,user,socket.id);io.to(next).emit('presence',state.members);return typeof ack==='function'&&ack({ok:true,...state})}const state=rooms.join(next,user,socket.id);leave();room=next;socket.join(room);io.to(room).emit('presence',state.members);if(typeof ack==='function')ack({ok:true,...state})}catch(e){if(typeof ack==='function')ack({ok:false,error:e.message})}});
  socket.on('message',(text,ack)=>{try{if(Date.now()-last<400)throw Error('Please slow down');const msg=rooms.send(room,socket.id,text);last=Date.now();io.to(room).emit('message',msg);if(typeof ack==='function')ack({ok:true})}catch(e){if(typeof ack==='function')ack({ok:false,error:e.message})}});
  socket.on('disconnect',leave);
});
server.listen(Number(process.env.PORT||3000),'127.0.0.1',()=>console.log('Roomline ready at http://localhost:'+ (process.env.PORT||3000)));
