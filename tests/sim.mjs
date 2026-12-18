import {start,step,Hz,limit} from '../physics.js'
import assert from 'node:assert/strict'
let seed=39
const rand=()=> (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32
for(const [name,target] of Object.entries({passive:()=>-1,random:()=>rand()*1.25,novice:()=>rand()*.65,expert:()=>rand()*.18,perfect:()=>.04})){
 const scores=[],times=[]
 for(let i=0;i<2000;i++){
 const g=start(i*123457)
 let next=target(),frames=0
 while(!g.over){
 const press=g.left<=next
 if(press)next=-1
 const event=step(g,press)
 if(event)next=target()
 assert(++frames<=Hz*limit*2.6)
 }
 assert.equal(g.score,Math.floor(g.x)+g.bonus)
 if(name==='perfect')assert.equal(g.max,24)
 if(name==='passive')assert.equal(g.n,3)
 scores.push(g.score);times.push(frames/Hz)
 }
 for(const a of [scores,times])a.sort((a,b)=>a-b)
 console.log(name,...[100,1000,1900].map(i=>scores[i]),times[1000].toFixed(2),Math.max(...scores))
}
const g=start(3)
for(const hit of [true,false,true]){
 while(!step(g,hit&&g.left<.05)){}
}
assert.equal(g.bonus,200);assert.equal(g.max,1)
