// Character space is anchored to the fox's soles and the chick's centre.
const ink='#242340', cream='#fff9de', pink='#ff8b89', sky='#39deff', blue='#3375f3'
const shapes=new Map()
function palette(c){
  c.lineJoin=c.lineCap='round'
  function paint(path,fill,w=5,line=ink){
    if(fill){c.fillStyle=fill;c.fill(path)}
    if(w){c.lineWidth=w;c.strokeStyle=line;c.stroke(path)}
  }
  function p(d,...style){
    if(!shapes.has(d)) shapes.set(d,new Path2D(d))
    paint(shapes.get(d),...style)
  }
  function e(x,y,a,b,f,w=0,r=0){
    const path=new Path2D()
    path.ellipse(x,y,a,b,r,0,Math.PI*2)
    paint(path,f,w)
  }
  function grad(y,b,...colors){
    const g=c.createLinearGradient(0,y,0,b)
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
    return g
  }
  function eye(x,y,s,shut){
    if(shut){e(x,y,s,2,ink);return}
    e(x,y,s,1.35*s,ink)
    e(x+1,y+.69*s,.64*s,.38*s,'#774457')
    e(x-.25*s,y-.57*s,.41*s,.41*s,'white')
    e(x+.4*s,y+.12*s,.18*s,.18*s,'white')
  }
  return {e,p,grad,eye}
}

export function fox(c,x,y,size,t=0,kick=0,gear=0){
  c.save()
  c.translate(x,y)
  c.scale(size/200,size/200)
  const {p,e,grad,eye}=palette(c)
  const k=kick, sway=Math.sin(t*4), bob=2*sway, shut=Math.sin(t*2.7)>.993
  const orange=grad(-190,-60,'#ffb541','#ff842d','#f4551d')
  const red='#ee5823'
  // Tail
  c.save()
  c.translate(-25,-30)
  c.rotate(.10*sway-.25*k)
  const tail='M4 13 Q-68 44 -92 -7 Q-99 -21 -99 -42 L-107 -40 Q-102 -62 -115 -80 Q-71 -81 -54 -53 L-54 -64 Q-19 -51 4 13Z'
  p(tail,grad(-76,24,'#ffcc42','#ff8823',red),0)
  p('M-115 -80 Q-72 -81 -54 -53 L-68 -52 L-55 -41 Q-80 -43 -94 -21 L-99 -42 L-107 -40 Q-102 -62 -115 -80Z',cream,0)
  p('M-80 -12 Q-56 14 -14 0 Q-50 30 -80 -12','#d63225',0)
  p(tail,null)
  c.restore()
  // Legs, changing the line of action around the hip
  p('M-28 -38 Q-42 -23 -40 -8 L-13 -6 L-1 -33Z',red)
  p('M-39 -22 Q-50 -15 -45 -5 Q-42 0 -12 -3 Q-4 -5 -10 -16 Q-17 -25 -39 -22Z',ink)
  e(-20,-15,6,2,'#645574',0,.35)
  c.save()
  c.translate(10,-35)
  c.rotate(-(gear?0:k)*1.83)
  c.scale(1,1+(gear?0:.94*k))
  p('M-13 0 L-8 26 L20 24 L16 -4Z','#ff8426')
  c.translate(0,23)
  c.scale(1+(gear?0:.25*k),1/(1+(gear?0:.55*k)))
  p('M-9 -7 Q-13 7 -8 9 Q1 13 24 9 Q32 8 28 0 Q25 -8 17 -8Z',ink)
  e(19,-2,6,2,'#695b79',0,.33)
  c.restore()
  c.translate(-14*k,bob-3*k)
  c.rotate(-k*.18)
  p('M12 -74 Q44 -74 40 -52 Q37 -41 22 -41 L10 -46',red)
  p('M-24 -77 C-37 -57 -52 -29 -26 -23 C-7 -18 19 -20 29 -32 Q35 -50 16 -74Z',grad(-75,-18,red,'#ffa539'))
  e(8,-45,16,20,cream)
  // Scarf
  c.save()
  c.translate(-27,-72)
  c.rotate(.1*Math.sin(6*t))
  p('M5 5 Q-17 42 -69 27 L-52 17 L-62 7 Q-35 15 -7 -8Z',blue)
  p('M-42 15 Q-17 14 -8 3 Q-15 17 -42 15',sky,0)
  c.restore()
  p('M-34 -80 Q-45 -67 -30 -59 Q-1 -46 29 -62 Q35 -66 29 -80Z',blue)
  p('M-27 -68 Q-11 -59 15 -65',null,4,sky)
  // Head, ears and cheek tufts
  c.save()
  c.translate(0,-100)
  c.rotate(-.06+sway*.022+.08*k)
  c.translate(0,100)
  const head='M-61 -127 Q-75 -165 -63 -194 Q-52 -200 -18 -167 Q3 -173 20 -166 Q43 -193 58 -192 Q69 -179 58 -128 Q60 -111 73 -104 L65 -100 L73 -92 Q55 -64 4 -64 Q-52 -63 -73 -89 L-65 -97 L-77 -101 Q-65 -110 -61 -127Z'
  p(head,orange,0)
  p('M-53 -143 Q-63 -166 -58 -179 Q-43 -173 -33 -156Z M32 -155 Q46 -175 53 -176 Q57 -158 51 -141Z','#8c3533',4)
  p('M-52 -149 L-54 -167 L-41 -157Z M41 -157 L51 -167 L49 -149Z',pink,0)
  p('M-69 -94 Q-45 -107 -15 -98 Q-4 -96 11 -107 Q22 -115 34 -105 Q42 -100 53 -102 L69 -97 L73 -92 Q55 -64 4 -64 Q-52 -63 -73 -89Z',cream,0)
  p(head,null)
  p('M-14 -165 Q-7 -178 5 -175 L2 -168 Q11 -174 17 -170 L13 -163', '#ffb542',4)
  // Knotted headband
  p('M-61 -139 Q-89 -171 -101 -148 Q-89 -132 -64 -131 Q-95 -134 -95 -111 Q-69 -110 -55 -132Z',blue)
  p('M-64 -146 Q-9 -160 59 -144 L60 -129 Q-7 -141 -63 -127Z',blue,4)
  p('M-58 -141 Q-17 -152 53 -141',null,4,sky)
  p('M17 -153 L13 -141 L20 -142 L16 -131 L31 -146 L24 -145 L28 -152Z','#fff292',0)
  e(-63,-136,8,10,sky,4)
  e(-32,-100,11,6,pink)
  e(55,-103,8,5,pink)
  eye(-13,-112,9,shut)
  eye(44,-114,7.8,shut)
  p('M-24 -129 L-10 -125 M38 -127 L48 -131',null,5)
  p('M7 -105 Q15 -110 24 -106 Q25 -100 17 -98 Q10 -98 7 -105',ink,2)
  p('M0 -93 Q14 -86 32 -96 Q26 -80 14 -80 Q5 -81 0 -93Z',ink,3)
  e(14,-84.7,7,3,pink)
  c.restore()
  // Front paw and collectible props
  c.save()
  c.translate(-25,-53)
  c.rotate(gear?1.9*k-.5:-.45*k)
  p('M10 -4 Q-4 -15 -19 0 Q-31 16 -15 21 Q-3 23 10 10','#ff872d')
  c.translate(-15,12)
  if(gear){
    c.rotate(-.53+1.12*k)
    p('M-5 10 L-5 -80 L5 -80 L5 10Z','#9a4c34',4)
    if(gear===1){
      p('M-5 -23 Q-21 -114 -10 -118 Q0 -123 10 -118 Q21 -114 5 -23Z','#ffc05b')
      p('M-6 -106 L-4 -61',null,4,cream)
    }else if(gear===2){
      p('M-30 -106 H30 V-59 H-30Z','#fd5359')
      for(const a of [-30,30]){c.save();c.translate(a,0);p('M-7 -109 H7 V-56 H-7Z','#ffcf4d',4);c.restore()}
    }else p('M0 -123 L11 -100 L37 -97 L18 -79 L23 -54 L0 -66 L-23 -54 L-18 -79 L-37 -97 L-11 -100Z','#ffe34f')
  }
  e(0,0,13,12,ink,4)
  e(-3,-5,6,2,'#645574',0,-.55)
  c.restore()
  c.restore()
}

export function chick(c,x,y,size,t=0,spin=0,squash=0){
  c.save()
  c.translate(x,y)
  c.rotate(spin)
  c.scale(size/120*(1+.18*squash),size/120*(1-.22*squash))
  const {e,p,grad,eye}=palette(c)
  const gold='#ffb121', foot='#ff8526', red='#ff3e47'
  const wave=Math.sin(t*7)
  c.save()
  c.translate(-43,25)
  c.rotate(.14*wave)
  p('M-2 2 Q-25 -5 -55 9 L-47 -5 L-60 -14 Q-27 -28 6 -13Z',red,4)
  p('M-40 -13 L-34 -1 M-32 -15 L-26 -3',null,4,cream)
  c.restore()
  e(-17,51,14,7,foot,4,-.14)
  e(28,50,13,7,foot,4,.1)
  e(0,-2,56,54,grad(-56,50,'#fff479','#ffd837','#ff9e14'),4.5)
  p('M-21 -51 Q-42 -69 -23 -67 Q-12 -66 -6 -58 Q2 -76 11 -68 Q16 -61 6 -52','#ffe944',4)
  e(-28,-37,10,4,'#fffcc0',0,-.64)
  e(-40,-26,3,3,'#fffcc0')
  e(8,31,34,17,cream)
  p('M-50 7 Q-21 26 49 14 Q55 17 48 26 Q-4 42 -52 22Z',red,4)
  p('M-25 21 Q-12 25 6 24',null,3,'#ff9695')
  e(-47,16,9,9,red,4)
  e(-16,1,9,5,pink)
  e(46,-1,7,4.5,pink)
  const blink=Math.sin(t*2.8+1)>.994
  eye(-4,-10,7.5,blink)
  eye(37,-12,6.6,blink)
  p('M8 1 Q19 -14 33 -1 Q33 4 21 9 Q11 9 8 1Z',foot,3.8)
  p('M11 1 Q23 3 31 0',null,2.4)
  c.save()
  c.translate(-36,17)
  c.rotate(.24*wave)
  p('M4 8 Q-9 24 -32 7 Q-39 1 -31 -2 Q-40 -17 -19 -11 Q-6 -8 5 -2',gold,4)
  p('M-28 -6 L-18 -4',null,4,'#ffe352')
  c.restore()
  c.restore()
}
