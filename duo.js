// Adapted from the supplied poses of Huang Xiao B's Bubu & Dudu.
// Local coordinates: feet at y=0, head pivot at the neckline.
const cocoa='#472620',milk='#fffafa',caramel='#d99f80'
function bear(c,white,t,{kick=0,gear=0,dance=false,flight=false}={}){
 const coat=white?milk:caramel
 const pulse=Math.sin(t*Math.PI*4),sway=Math.sin(t*Math.PI*2)
 const step=dance?Math.max(0,pulse):0, lean=dance?sway:0
 const clap=dance&&!white
 const blink=t%3.8>3.67
 c.lineJoin=c.lineCap='round'
 function ink(p,color,width=2){
  if(color){c.fillStyle=color;c.fill(p)}
  if(width){c.strokeStyle=cocoa;c.lineWidth=width;c.stroke(p)}
 }
 function oval(x,y,r,h,color,width=0){
  const p=new Path2D();p.ellipse(x,y,r,h,0,0,7);ink(p,color,width)
 }
 const path=(d,col,width)=>ink(new Path2D(d),col,width)
 c.save()
 c.translate(lean*5,-step*5)
 c.rotate(.115*lean-.12*kick)
 // Stepping feet
 for(const side of [-1,1]){
  c.save();c.translate(side*12,-12)
  c.rotate(-side*(.14+Math.max(0,side*lean)*.96+(flight?.4:0))-(side===1&&!gear?kick*1.52:0))
  const length=side===1&&!gear?kick*20:0
  oval(0,3+length/2,6,8+length/2,coat,2);c.restore()
 }
 oval(0,-23,21,17,coat,2)
 oval(0,-20,19,12,coat)
 if(white)for(const x of [-4,3])oval(x,-29,4.6,5.6,cocoa)
 const breath=Math.sin(t*3)*1.1
 c.save();c.translate(0,-35+breath+step*2);c.rotate(-lean*.23+.04*Math.sin(t*2))
 for(const i of [-1,1]){
  oval(i*29,-54,8.2,8.4,white?cocoa:coat,1.9)
  if(!white)oval(i*29,-54,5,5,cocoa)
 }
 path('M0 -61 C24 -61 39 -45 39 -20 Q40 3 0 3 Q-40 3 -39 -20 C-39 -45 -24 -61 0 -61Z',coat,2.1)
 for(const i of [-1,1]){
  const x=i*16+(dance?lean*3:2)
  oval(x+i*10,-12,6,5.8,white?'#f7b7ab':'#f9c183')
  if(blink||kick>.45)oval(x,-21,3.8,1,cocoa)
  else oval(x,-21,3,3.2,cocoa)
 }
 c.translate(dance?lean*3:2,-20)
 if(dance||flight||!white)path('M-3 0 Q-4 9 0 9 Q4 9 3 0Z','#f68784',1.45)
 path('M-4 -1 Q-3 2 0 0 Q3 2 4 -1',null,1.55)
 c.restore()
 // Arms alternate between outstretched, raised and across the chest.
 for(const side of [-1,1]){
  c.save();c.translate(side*15,-26);c.scale(side,1)
  const pose=Math.floor(t*4)%8
  let angle=flight?-.8:.92+.12*Math.sin(3*t)
  if(dance)angle=clap?2.45+.53*pulse:[0,-.8,0,-.8,2.9,-1,2.9,-1][(pose+(side<0?4:0))%8]+.16*sway
  if(kick)angle-=kick*1.4
  if(gear&&side===1&&!dance)angle=-.12+kick*.55
  c.rotate(angle)
  if(gear&&side===1&&!dance){
   c.save();c.translate(13,0);c.rotate(-.43+kick*1.86)
   path('M-2 6 L-3 -32 L3 -32 L2 6Z','#ca7845')
   if(gear===1)path('M-3 -12 Q-10 -52 -5 -56 Q0 -60 5 -56 Q10 -52 3 -12Z','#ffd28b')
   if(gear===2)path('M-15 -41 H15 V-22 H-15Z','#ee626e')
   if(gear===3)path('M0 -50 L5 -40 L16 -39 L8 -31 L10 -20 L0 -25 L-10 -20 L-8 -31 L-16 -39 L-5 -40Z','#ffde45')
   c.restore()
  }
  path('M0 -5 C24 -9 24 9 0 5',coat,1.8)
  c.restore()
 }
 c.restore()
}
export function bubu(c,x,y,size,t,kick,gear){
 c.save();c.translate(x,y);c.scale(size/100,size/100)
 bear(c,true,t,{kick,gear});c.restore()
}
export function dudu(c,x,y,size,t,spin,squash,flight){
 c.save();c.translate(x,y);c.rotate(spin)
 c.scale(size/100*(1+squash*.18),size/100*(1-squash*.22));c.translate(0,50)
 bear(c,false,t,{flight});c.restore()
}
export function celebration(canvas,time,sparks){
 const c=canvas.getContext('2d')
 c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,320,135)
 if(sparks)for(let i=0;i<36;i++){
  c.save();c.translate((i*73+time*8)%320,(i*31+time*60)%135);c.rotate(time*4+i)
  c.fillStyle=['#ec5577','#ffd233','#54c9ba','#8689ff'][i%4];c.fillRect(-2,-4,4,8);c.restore()
 }
 for(const x of [98,222]){
  c.save();c.translate(x,126);c.fillStyle='#edcfaf';c.beginPath();c.ellipse(0,0,32,5,0,0,7);c.fill()
  bear(c,x===98,time,{dance:true});c.restore()
 }
}
