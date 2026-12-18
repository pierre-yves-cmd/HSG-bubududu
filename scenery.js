// The horizon uses an 800-unit stage. Terrain tiles are baked once per scale.
let world
const wave = Math.sin
function gradient(c,y,z,...colors){
  const g=c.createLinearGradient(0,y,0,z)
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
  return g
}
function paint(c){
  function shape(color,d){
    c.fillStyle=color
    c.fill(new Path2D(d))
  }
  function dot(color,x,y,r,s=r,a=0){
    c.fillStyle=color
    c.beginPath()
    c.ellipse(x,y,r,s,a,0,Math.PI*2)
    c.fill()
  }
  function at(x,y,size,fn){
    c.save()
    c.translate(x,y)
    c.scale(size,size)
    fn()
    c.restore()
  }
  return {shape,dot,at}
}
function bake(width,height,scale,draw){
  const canvas=document.createElement('canvas')
  canvas.width=Math.ceil(width*scale)
  canvas.height=Math.ceil(height*scale)
  const c=canvas.getContext('2d')
  c.scale(canvas.width/width,canvas.height/height)
  draw(c,paint(c))
  return {width,height,canvas}
}
function cloud(c,{shape,dot}){
  shape('#dbf8fc','M4 132 Q2 100 48 101 C39 57 73 38 110 51 C128 -22 238 -9 239 70 Q291 52 302 101 Q359 96 367 136 Q337 154 294 145 C275 185 206 174 189 154 Q137 180 106 151 Q35 164 4 132')
  shape('#fffef3','M4 132 Q0 99 42 98 Q34 32 108 44 C143 -33 246 -1 243 65 Q295 51 300 99 Q354 90 367 136 Q335 104 294 128 Q269 104 241 115 Q190 147 140 116 Q111 143 83 126 Q48 139 4 132')
  dot('#fffef3',324,66,13,9)
  dot('#effffb',26,64,9,6)
  dot('#e5ffff',118,182,32,5)
  dot('#fff',162,182,6,3)
}
function terrain(scale){
  return {
    scale,
    cloud:bake(378,190,scale,cloud),
    hills:bake(1100,300,scale,(c,{shape,dot})=>{
      shape(gradient(c,20,280,'#89e9de','#dcfbda'),'M0 192 C118 192 92 42 207 42 S299 168 396 168 C563 168 524 12 681 12 C799 12 774 164 872 127 C1022 69 984 192 1100 192 V301 H0')
      shape('#bcf7dd','M120 111 Q163 16 244 50 Q185 43 161 105 Q144 138 120 111 M579 89 Q623 -9 710 15 Q646 18 623 90 Q598 128 579 89')
      for(let i=0;i<17;i++) dot('#cdf8dc',655+64*wave(i*8),75+(i*45)%88,3,7,-.3)
    }),
    woods:bake(880,210,scale,(c,{shape,dot})=>{
      shape(gradient(c,15,190,'#53d4be','#bcf5ab'),'M0 82 C132 82 195 177 322 98 Q405 54 470 62 C573 71 639 183 744 108 Q799 82 880 82 V211 H0')
      for(let i=0;i<40;i++){
        const x=15+i*22, y=157+wave(i*.31)*18+wave(i*7)*17
        dot('#49c5a2',x,y,20,29)
        dot('#86e38c',x-6,y-11,13,15)
      }
      shape('#36b899','M0 181 Q221 138 440 179 T880 181 V211 H0')
    }),
    grass:bake(690,262,scale,(c,{shape,dot,at})=>{
      c.fillStyle=gradient(c,70,260,'#bf6844','#834035','#63323b')
      c.fillRect(0,69,690,193)
      for(let i=0;i<72;i++){
        const x=(i*131)%690,y=116+i*41%148
        at(x,y,.4+.5*wave(i*29)**2,()=>{
          c.rotate(.45*wave(i))
          shape(i%3?'#52293a55':'#fca85f66','M-16 -2 L-6 -11 L12 -8 L17 2 L7 10 L-10 9Z')
        })
      }
      for(let i=0;i<2;i++) at(345*i,0,1,()=>{
        shape('#783d38','M0 60 H345 V113 Q293 105 283 130 Q273 159 257 141 L237 122 Q229 112 210 121 Q164 133 145 121 L103 110 Q77 108 69 122 Q52 142 30 121 Q17 112 0 113')
        shape('#238953','M0 56 H345 V109 Q310 96 294 105 Q276 111 268 130 Q263 137 253 120 Q239 100 222 108 Q177 123 135 108 Q96 92 71 111 Q50 130 29 111 Q18 104 0 109')
        shape('#6ecb3c','M0 52 H345 V90 Q295 76 274 104 Q262 120 246 100 C219 83 203 123 137 96 Q96 77 69 99 Q58 113 35 98 Q23 86 0 90')
      })
      c.fillStyle=gradient(c,70,96,'#dcff61','#90df39')
      c.fillRect(0,70,690,17)
      for(let i=0;i<56;i++){
        const x=8+i*12.2
        dot('#caff57',x,73,9,4)
        dot(i%2?'#eeff85':'#88d836',x,77+i%5,5,1.8)
        at(x,71, .35+.6*wave(i*13)**2,()=>{
          shape(i%2?'#9ae442':'#6dc53c','M-5 0 Q-16 -24 -2 -10 Q2 -32 5 -11 Q21 -25 8 0')
        })
      }
      for(let i=0;i<9;i++){
        at(20+i*79+20*wave(i*6.9),58-10*wave(i)**2,.55+.4*wave(i*7)**2,()=>{
          shape('#338c48','M0 30 Q-2 14 -5 0 L0 0 L4 29')
          dot('#58b73c',8,12,10,5,-.6)
          for(let j=0;j<5;j++) dot(i%3?'#fffde4':'#ffb0ac',7*wave(j*1.257),7*Math.cos(j*1.257),5)
          dot('#ffa92c',0,0,5)
        })
      }
    })
  }
}
function island(c,t,large){
  const {shape,dot,at}=paint(c)
  shape('#549d9e','M-102 0 Q-99 31 -68 32 L-42 61 Q-37 65 -24 63 Q6 119 27 68 Q48 71 63 42 Q94 41 102 0')
  shape('#87c5ac','M-92 7 L-64 8 L-40 54 L-60 32 L-76 25 M-54 21 L-20 27 L-3 78 L-24 48 L-34 51')
  dot('#66c594',-75,58,8,7)
  dot('#579ea1',41,89,6)
  for(const [x,s] of [[-65,.8],[-44,1],[63,.95],[82,.55]]) at(x,-3,s,()=>{
    dot('#249d81',0,-32,23,37)
    dot('#5bce77',-5,-43,18,24)
    dot('#99e85e',-10,-50,10,14,.32)
    shape('#277965','M-3 4 L-1 -39 L4 4')
  })
  if(large) at(5,0,1,()=>{
    shape('#fffcce','M-30 0 L-19 -73 H19 L30 0')
    shape('#edc186','M5 0 L8 -70 H19 L30 0')
    dot('#4a8790',0,-13,7,12)
    shape('#be5a49','M-30 -69 Q-29 -93 0 -107 Q28 -94 30 -69')
    shape('#fa8062','M-30 -69 Q-29 -93 0 -107 Q7 -100 7 -69')
    at(0,-69,1,()=>{
      c.rotate(t*.45+.64)
      for(let i=0;i<4;i++){
        c.rotate(Math.PI/2)
        shape('#926456','M-2 0 V-71 H2 V0')
        shape('#fffadf','M-1 -21 V-71 H-16 V-26')
      }
      dot('#fff0c1',0,0,9)
      dot('#975649',0,0,5)
    })
  })
  dot('#46bb75',0,2,104,17)
  dot('#acf168',0,-4,102,11)
  for(let i=0;i<14;i++) dot(i%3?'#fffbbb':'#ffc568',-91+14*i,-6+4*wave(i*4),2.6)
}
export function scenery(ctx,w,h,t,x){
  const c=ctx, unit=h/800, W=w/unit
  const scale=Math.min(2,Math.ceil(c.getTransform().a*unit*2)/2)
  if(world?.scale!==scale) world=terrain(scale)
  c.save()
  c.scale(unit,unit)
  c.fillStyle=gradient(c,0,600,'#35b9fc','#77dcff','#ccfff4','#fff4ba')
  c.fillRect(0,0,W,800)
  function repeat(period,offset,fn){
    for(let i=(offset%period+period)%period-period;i<W+period;i+=period)fn(i)
  }
  function tile(obj,y,offset){
    repeat(obj.width,-offset,i=>{
      if(i+obj.width>=0&&i<W)c.drawImage(obj.canvas,i,y,obj.width+.45,obj.height)
    })
  }
  const span=Math.min(W,1650)
  repeat(span,-t*3-x*.24,i=>{
    for(const [u,y,s] of [[-.135,140,.29],[.21,73,.105],[.75,220,.31],[.05,356,.21],[.54,393,.14]]){
      const size=Math.min(span,1280)*s
      c.drawImage(world.cloud.canvas,i+span*u,y,size,size*.5)
    }
  })
  tile(world.hills,344,x*.78)
  repeat(span,-x*1.7,i=>{
    for(const [u,y,s,big] of [[.147,396,.95,true],[.89,352,.58,false]]){
      const a=i+span*u
      if(a<-120||a>W+120)continue
      c.save()
      c.translate(a,y+5*wave(t+u*5))
      const z=s*Math.min(1,.32*span/210)
      c.scale(z,z)
      island(c,t,big)
      c.restore()
    }
  })
  tile(world.woods,417,x*3.3)
  tile(world.grass,538,x*9)
  c.restore()
}
