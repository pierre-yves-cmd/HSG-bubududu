import {scenery} from './scenery.js'
import {bubu,dudu,celebration} from './duo.js'
import {start,step,Hz,limit} from './physics.js'
import {mix,sound,unlock,track} from './audio.js'
import {translator} from './i18n.js'

const canvas=document.querySelector('canvas'),c=canvas.getContext('2d'),ui=document.querySelector('main')
const paths={
 play:'M5 2L22 12 5 22Z',pause:'M4 3H10V21H4ZM14 3H20V21H14Z',
 stats:'M5 2H19V4H23Q23 14 16 14L14 16V19H19V22H5V19H10V16L8 14Q1 14 1 4H5ZM5 7H4Q4 10 6 11ZM19 7L18 11Q20 10 20 7Z',
 sound:'M1 8H6L13 2V22L6 16H1ZM15 8Q20 12 15 16V8M17 5L19 3Q28 12 19 21L17 19Q24 12 17 5',
 mute:'M1 8H6L13 2V22L6 16H1ZM15 9L17 7L19 10L22 7L24 9L21 12L24 15L22 17L19 14L17 17L15 15L18 12Z',
 settings:'M9 1H15L16 4L19 5L22 5L24 10L21 12L22 16L19 20L16 19L14 23H9L8 20L5 19L2 19L0 14L3 12L2 8L5 4L8 5ZM12 7A5 5 0 1 0 12 17A5 5 0 1 0 12 7',
 daily:'M3 4H6V1H9V4H15V1H18V4H22V22H2V4ZM5 9V19H19V9ZM12 9L14 12L18 12L15 15L16 18L12 16L8 18L9 15L6 12L10 12Z'
}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path fill-rule="evenodd" d="'+paths[k]+'"/></svg>'
const defaults={lang:navigator.language.startsWith('fr')?'fr':'en',music:.45,fx:.8,sound:true,motion:matchMedia('(prefers-reduced-motion: reduce)').matches,impact:true,gear:0,max:0,games:0,top:[],date:'',today:0}
let s={...defaults},offline=false
try{
 const data=JSON.parse(localStorage.cloudKick||'{}')
 for(const k in defaults)if(typeof data[k]===typeof s[k]&&(typeof data[k]!=='number'||Number.isFinite(data[k])&&data[k]>=0))s[k]=data[k]
 if(!Array.isArray(s.top)||!s.top.every(Number.isSafeInteger))s.top=[]
 if(!['en','fr'].includes(s.lang))s.lang='en'
 if(![0,1,2,3].includes(s.gear))s.gear=0
}catch{}
const save=()=>{try{localStorage.cloudKick=JSON.stringify(s)}catch{offline=true}}
const volume=()=>mix(+s.sound,s.music,s.fx)
const date=()=>new Date().toISOString().slice(0,10)
let tr,mode='home',daily=false,g,previous,newGear,w,h,last=0,bank=0,t=0,pressed=false,flash='',ttl=0,particles=[],record=false,danceStart=0
const levels=[0,2,5,10],rank=()=>levels.filter(n=>n<=s.max).length-1
const best=()=>daily?(s.date===date()?s.today:0):s.top[0]||0
const button=(k,label=tr(k),cls='')=>`<button data-id="${k}" aria-label="${tr(k)??label}" class="${cls}">${label}</button>`
const circle=k=>button(k,icon(k==='sound'&&!s.sound?'mute':k),'icon')
const row=(...a)=>'<div class="row">'+a.join('')+'</div>'
const primary=k=>button(k,icon('play')+tr(k),'primary')
function show(m){
 pressed=false;mode=m;tr=translator(s.lang);document.documentElement.lang=s.lang
 track(m==='end'&&record?'dance':['play','pause','end'].includes(m)?m:'home',g?.combo||0)
 const gear=tr('gear').split(',')
 const panel=body=>'<div class="veil"><section class="panel">'+body+'</section></div>'
 const heading=k=>'<h2>'+tr(k)+'</h2>'
 const back=button('home')
 if(m==='home'){
 daily=false
 ui.innerHTML=`<nav>${button('stats',icon('stats')+(s.top[0]||0))}${row(button('daily',icon('daily')+tr('daily'),'daily'),circle('sound'),circle('settings'))}</nav>
 <div class="logo center">CLOUD<b><i>★</i>KICK<i>★</i></b></div>
 <div class="actions center">${primary('play')}</div>`
 }else if(m==='play'){
 ui.innerHTML=`<nav><div class="hud" id="score"></div><div class="hud" id="life"></div>${circle('pause')}</nav><div class="center toast"></div><div class="center prompt"></div>`
 }else if(m==='pause')ui.innerHTML=panel(heading(m)+primary('resume')+'<p>'+tr('hint')+'</p><small>'+tr('tip')+'</small>'+row(circle('sound'),back))
 else if(m==='settings')ui.innerHTML=panel(heading(m)+row(button('lang',s.lang==='fr'?'FR → EN':'EN → FR'),circle('sound'))+
 ['music','fx'].map(k=>`<label>${tr(k)}<input type="range" min="0" max="1" step=".05" data-key="${k}" value="${s[k]}"></label>`).join('')+
 ['motion','impact'].map(k=>`<div class="between">${tr(k)} ${button(k,tr(s[k]?'on':'off'))}</div>`).join('')+row(document.fullscreenEnabled?button('full'):'',back))
 else if(m==='stats')ui.innerHTML=panel(heading(m)+tr('games')+' '+s.games+' · '+tr('combo')+' ×'+s.max+
 '<p>'+tr('best')+' · '+tr('daily')+' '+(s.date===date()?s.today:0)+'</p>'+s.top.map((v,i)=>'#'+(i+1)+'  '+v).join('　')+
 heading('kit')+gear.map((name,i)=>i<=rank()?button('gear'+i,(s.gear===i?'✓ ':'')+name):'<p>'+name+' · '+tr('combo')+' ×'+levels[i]+'</p>').join('')+'<br>'+back)
 else if(m==='end')ui.innerHTML=panel(heading(record?'record':g.n===limit?'win':'end')+
 (record?'<canvas id="dance" width="640" height="270" aria-label="Bubu & Dudu"></canvas><div class="chant">♪ Dudi Dudi Dam Dam ♪</div>':'')+
 `<div class="gold">${g.score}</div>${tr('best')} ${best()} (${g.score>=previous?'+':''}${g.score-previous})<p>${Math.floor(g.x)} m + ${g.bonus} pts · ${tr('combo')} ×${g.max}</p>
 <small>${daily?g.day+' UTC · ':''}${g.n===limit?tr('win'):tr('loss')} ${newGear? ' · '+tr('unlock')+' '+gear[s.gear]:''}</small><p>${primary('retry')}</p>${row(back,button('share'))}${offline?tr('local'):''}`)
}
function launch(isDaily){
 daily=isDaily;previous=best()
 g=start(daily?Number(date().replaceAll('-','')):Math.random()*2**32>>>0)
 g.day=date();record=false;pressed=false;bank=0;ttl=0;particles=[]
 show('play');sound('launch')
}
function finish(){
 const before=rank()
 s.games++;s.max=Math.max(g.max,s.max)
 newGear=rank()>before
 if(newGear)s.gear=rank()
 if(daily){s.date=g.day;s.today=Math.max(previous,g.score)}
 else s.top=[...s.top,g.score].sort((a,b)=>b-a).slice(0,5)
 record=g.score>previous;danceStart=t;save();show('end');sound(record?'record':newGear?'unlock':'end')
}
ui.oninput=e=>{s[e.target.dataset.key]=+e.target.value;volume();save()}
ui.onclick=async e=>{
 const b=e.target.closest('button');if(!b)return
 unlock();const k=b.dataset.id
 if(k==='play'||k==='daily'||k==='retry')return launch(k==='daily'||k==='retry'&&daily)
 if(k==='share'){
 const text='Cloud Kick · '+(daily?g.day+' UTC':tr('classic'))+' · '+g.score+' pts · ×'+g.max+' '+location.href
 try{if(navigator.share)await navigator.share({text});else{await navigator.clipboard.writeText(text);b.textContent=tr('copied')}}catch(err){if(err.name!=='AbortError')prompt(tr('share'),text)}
 return
 }
 if(k==='full'){try{await(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())}catch{}return}
 if(k==='lang')s.lang=s.lang==='fr'?'en':'fr'
 else if(k.startsWith('gear'))s.gear=+k.slice(-1)
 else if(['sound','motion','impact'].includes(k))s[k]=!s[k]
 else {sound('click');show(k==='resume'?'play':k);return}
 volume();save();sound('click');show(mode)
}
ui.onpointerdown=e=>{if(mode==='play'&&!e.target.closest('button')&&e.isPrimary){e.preventDefault();pressed=true}}
onkeydown=e=>{
 if(e.repeat)return
 if(e.code==='Escape'||e.code==='KeyP'){if(mode==='play')show('pause');else if(mode==='pause')show('play');else show('home')}
 if(e.code==='Space'&&!e.target.closest('button,input')){
 e.preventDefault();unlock()
 if(mode==='play')pressed=true
 else if(mode==='home'||mode==='end')launch(mode==='end'&&daily)
 else if(mode==='pause')show('play')
 }
}
onblur=()=>{if(mode==='play')show('pause')}
document.onvisibilitychange=()=>{if(document.hidden)onblur()}
onresize=()=>{
 const d=Math.min(devicePixelRatio,2,2000/innerWidth)
 w=innerWidth;h=innerHeight;canvas.width=w*d;canvas.height=h*d;c.setTransform(d,0,0,d,0,0)
}
function tick(){
 const wasLocked=g.lock;const event=step(g,pressed);pressed=false
 if(!wasLocked&&g.lock)sound('click')
 if(event){
 sound(event);track('play',g.combo)
 flash=tr(event)+(g.combo?' ×'+g.combo:'');ttl=.8
 if(!s.motion&&s.impact)for(let i=0;i<20;i++)particles.push({x:0,y:0,vx:Math.random()*440-220,vy:-Math.random()*420,life:.55})
 if(g.over)finish()
 }
 if(!record&&g.score>previous){record=true;if(previous){flash=tr('record');ttl=1;sound('record')}}
}
function put(sel,str){let el=ui.querySelector(sel);if(el.textContent!==str)el.textContent=str}
function draw(dt){
 const playing=['play','pause','end'].includes(mode), ground=h*.76, size=Math.min(h*.245,w*.46),a=s.motion?0:t
 const X=playing?g.x:0
 scenery(c,w,h,a,X)
 const launchX=w*.5+size*.485, progress=Math.min(1,X/26)
 const x=launchX+(w*.34-launchX)*progress
 const r=size*(.49-.25*progress)
 const y=ground-r-(playing?g.height*h*.54:0)
 const shadow=(x,r)=>{c.fillStyle='#15394b55';c.beginPath();c.ellipse(x,ground,r,r*.18,0,0,7);c.fill()}
 const f=w*.5-size*.485-X*h*.01125
 if(f>-size){shadow(f,size*.47);bubu(c,f,ground,size,a,playing?Math.max(0,1-X/15):0,s.gear)}
 shadow(x,r*.92)
 if(playing){
 if(!s.motion){
 c.fillStyle=g.combo>=5&&s.impact?'#ffcd26':'#fff9'
 if(g.combo>=5&&s.impact){
 for(let i=0;i<16;i++){
 const x0=w*((i*.373-X*.005)%1+1)%w,y0=h*(.12+i*.037)
 c.fillRect(x0,y0,(1+i%4)*r*.85,3)
 }
}
 for(let i=1;i<=6;i++){
 const u=(g.time-i*3)/(Hz*g.duration)
 if(u<0)continue
 c.beginPath();c.arc(x-i*r*.46,ground-r-4*u*(1-u)*g.duration/2.5*h*.54,r*(7-i)*.085,0,7);c.fill()
 }}
 for(const p of particles){
 p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=740*dt
 c.fillStyle=p.vx>0?'#ffde28':'#fff';c.fillRect(x+p.x,ground-r+p.y,p.life*19,p.life*19)
 }
 particles=particles.filter(p=>p.life>0)
 }
 dudu(c,x,y,r*2,a,playing&&!s.motion?Math.PI*2*g.time/(Hz*g.duration):0,playing&&!s.motion?Math.max(0,1-g.time/15):0,playing)
 if(mode==='end'&&record)celebration(ui.querySelector('#dance'),s.motion?0:t-danceStart,s.impact&&!s.motion)
 if(mode!=='play')return
 put('#score',g.score+' · '+Math.floor(X)+' m')
 put('#life','♥'.repeat(g.life)+' '+g.n+'/'+limit)
 put('.toast',ttl>0?flash:g.combo?tr('combo')+' ×'+g.combo:daily?tr('daily'):'')
 const u=g.time/Hz/g.duration
 const hint=g.lock?tr(g.lock==='early'?'early':'locked'):u<.5?tr(g.n===1?'zones':g.n?'late':'hint'):g.left<=.4?tr('now'):tr('wait')
 put('.prompt',hint)
 const width=Math.min(w*.8,h*.68),left=(w-width)/2,top=h*.81
 function bar(x,y,width,height,color){c.fillStyle=color;c.beginPath();c.roundRect(x,y,width,height,9);c.fill()}
 bar(left-4,top-4,width+8,24,'#172e51')
 bar(left,top,width,16,'#fff9e7')
 const span=g.duration*.5
 bar(left+width*(1-.4/span),top,width*.4/span,16,'#48dc9c')
 bar(left+width*(1-g.window/span),top,width*g.window/span,16,'#ffc125')
 if(g.left<=.4&&!g.lock){
 c.beginPath();c.arc(x,y,r*1.22,0,Math.PI*2);c.strokeStyle=g.left<=g.window?'#ffe328':'#46ffad';c.lineWidth=5;c.stroke()
 }
 const cursor=left+width*Math.max(0,2*u-1)
 bar(cursor-8,top-9,16,34,'#172e51');bar(cursor-4,top-5,8,26,'#ff6560')
}
function frame(now){
 let dt=Math.min(.1,(now-last)/1000);last=now
 if(mode==='pause')dt=0
 t+=dt;ttl-=dt
 if(mode==='play'){
 bank+=dt
 while(bank>=1/Hz&&mode==='play'){tick();bank-=1/Hz}
 }
 draw(dt);requestAnimationFrame(frame)
}
volume();onresize();show('home');requestAnimationFrame(frame)
