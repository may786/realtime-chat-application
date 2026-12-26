import test from 'node:test';
import assert from 'node:assert/strict';
import {Rooms} from '../rooms.js';
test('room isolation and presence',()=>{const r=new Rooms();r.join('a','A','1');r.join('b','B','2');r.send('a','1','hello');assert.equal(r.snapshot('a').messages.length,1);assert.equal(r.snapshot('b').messages.length,0);assert.deepEqual(r.snapshot('a').members,['A'])});
test('validation and member checks',()=>{const r=new Rooms();assert.throws(()=>r.join('bad room','A','1'));assert.throws(()=>r.send('a','1','x'));r.join('a','A','1');assert.throws(()=>r.send('a','1','  '))});
test('history capped and deleted on last leave',()=>{const r=new Rooms();r.join('a','A','1');for(let i=0;i<105;i++)r.send('a','1',String(i));assert.equal(r.snapshot('a').messages[0].text,'5');r.leave('a','1');assert.deepEqual(r.snapshot('a'),{members:[],messages:[]})});
