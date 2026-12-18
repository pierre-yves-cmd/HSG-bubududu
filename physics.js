export const Hz=120, limit=24
export function start(seed){
 return {seed,x:0,speed:32,time:0,duration:2.2,height:0,combo:0,max:0,bonus:0,score:0,life:3,n:0,hits:0,perfect:0}
}
export function step(g,press=false){
 if(g.over)return
 const u=++g.time/(Hz*g.duration)
 g.height=Math.max(0,4*u*(1-u)*g.duration/2.5)
 g.x+=g.speed/Hz
 g.left=g.duration-g.time/Hz
 g.window=Math.max(.083,.155-g.n*.004)
 if(press && u>.5 && !g.lock)g.lock=g.left<=g.window? 'perfect':g.left<=.4?'good':'early'
 let event
 if(g.left<=0){
  event=g.lock||'miss'
  const perfect=event==='perfect',hit=perfect||event==='good'
  g.combo=perfect?g.combo+1:0
  g.max=Math.max(g.combo,g.max)
  if(hit){
   g.hits++
   g.perfect+=+perfect
   g.bonus+=perfect?100*Math.min(6,g.combo):25
  }else g.life--
  g.speed=hit?Math.min(62,g.speed+(perfect?5:1)):Math.max(20,g.speed*.7)
  g.n++
  g.over=!g.life||g.n===limit
  g.seed=(Math.imul(g.seed,1664525)+1013904223)>>>0
  g.duration=(1.74+.75*g.seed/4294967296-Math.min(.6,g.n*.035))*(hit?1:.82)
  g.time=0;g.lock=null;g.left=g.duration
 }
 g.score=Math.floor(g.x)+g.bonus
 return event
}
