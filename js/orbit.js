(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{
 const notice=document.getElementById('toast')
 try{await navigator.clipboard.writeText(b.dataset.copy);notice.textContent='Email address copied'}
 catch{const r=document.createRange();r.selectNodeContents(b.parentNode.querySelector('span').lastChild);getSelection().removeAllRanges();getSelection().addRange(r);notice.textContent='Address selected for copying'}
 notice.classList.add('show');clearTimeout(notice.timer);notice.timer=setTimeout(()=>notice.classList.remove('show'),2200)
})
const pi=Math.PI,tau=2*pi,C=Math.cos,S=Math.sin
function rot([x,y,z],a,b,c=0){
 const X=x*C(a)-z*S(a),Z=x*S(a)+z*C(a),Y=y*C(b)-Z*S(b)
 return [X*C(c)-Y*S(c),Y*C(c)+X*S(c),Z*C(b)+y*S(b)]
}
function geometry(kind){
 const faces=[]
 function mesh(m,n,point,tint=0){
  const rows=Array.from({length:m+1},(_,i)=>Array.from({length:n+1},(_,j)=>point(i/m,j/n)))
  for(let i=0;i<m;i++)for(let j=0;j<n;j++)faces.push({v:[rows[i][j],rows[i+1][j],rows[i+1][j+1],rows[i][j+1]],tint})
 }
 function tube(m,n,curve,warp,r,tint){
  mesh(m,n,(u,v)=>{
   const [x,y]=curve(u),[a,b]=curve(u+.0001),d=Math.atan2(b-y,a-x)
   return warp([x-r*S(d)*C(tau*v),y+r*C(d)*C(tau*v),r*S(tau*v)])
  },tint)
 }
 if(kind===0){
  let profile=[[0,.84],[.5,.84],[.51,.75],[.44,.69],[.4,.58],[.17,.54],[.1,.42],[.1,.23],[.18,.17],[.18,.1],[.31,.04],[.5,-.22],[.6,-.62],[.64,-.67],[.64,-.75],[.55,-.75],[.47,-.42],[0,-.28]]
  mesh(16,profile.length-1,(u,v)=>{let [r,y]=profile[Math.round(v*(profile.length-1))];return [r*C(tau*u),y,r*S(tau*u)]})
  for(const k of [-1,1])tube(20,7,t=>[.41+.46*S(pi*t)+.15*(1-t),-.585+.57*t-.105*S(t*tau)],([x,y,z])=>[k*x,y,z],.057,16)
 }else if(kind===1){
  for(let x of [-1,1])for(let y of [-1,1])for(let z of [-1,1]){
   let d=x===1&&y===-1&&z===1?.41:.326
   for(let i=0;i<3;i++)for(let side of [-1,1]){
    let verts=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{
     let v=[a,b,side];v.push(...v.splice(0,i));return v.map((q,j)=>q*.28+[x,y,z][j]*d)
    })
    faces.push({v:verts,tint:(x+y+z)*6})
   }
  }
 }else for(let i=0;i<3;i++)tube(44,9,t=>[.66*C(t*tau),.66*S(t*tau)],v=>rot(v,0,1.06,i*tau/3),.102,14*i-12)
 return faces
}
function paint(ctx,shape,kind,t,yaw,pitch){
 const a=kind===0?.3*S(t*.8):kind===1?.65+t*.23:t*.22
 const b=kind===0?.18:kind===1?.41:.2
 const projected=shape.map(f=>{
  const pts=f.v.map(v=>rot(v,a+yaw,b+pitch,kind===0?-.12:kind===1?-.18:t*.1))
  return {pts,z:pts.reduce((sum,p)=>sum+p[2],0),tint:f.tint}
 }).sort((a,b)=>a.z-b.z)
 ctx.translate(0,4*S(t*1.4+kind))
 const size=[94,84,108][kind]
 for(const {pts,z,tint} of projected){
  const [o,u,,v]=pts,[x,y,w]=u.map((n,i)=>n-o[i]),[l,m,n]=v.map((q,i)=>q-o[i])
  const A=y*n-w*m,B=w*l-x*n,D=x*m-y*l,L=Math.hypot(A,B,D)||1
  const light=Math.abs((-.45*A-.75*B+.48*D)/L)
  const gleam=Math.pow(Math.abs((.23*A-.44*B+.866*D)/L),13)
  const shine= .5+.5*C(8*(A+B*.65)/L+t*.6)
  const hue=[258,221,278][kind]+tint+20*(B/L)
  const brightness=21+36*light+16*shine+gleam*48+z*2
  const points=pts.map(([x,y,z])=>[x*size*5/(5-z),y*size*5/(5-z)])
  if(kind===2){
   ctx.fillStyle='hsl('+Math.round(hue)+' 92% '+Math.min(95,Math.round(brightness))+'%)'
   ctx.beginPath();for(const p of points)ctx.lineTo(...p);ctx.closePath()
   ctx.fill();ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=.62;ctx.stroke()
   continue
  }
  const g=ctx.createLinearGradient(...points[0],...points[2])
  g.addColorStop(0,'hsl('+hue+' 96% '+Math.min(98,brightness+15)+'%)')
  g.addColorStop(1,'hsl('+(hue+16)+' 84% '+Math.max(13,brightness-11)+'%)')
  ctx.beginPath();for(const p of points)ctx.lineTo(...p);ctx.closePath()
  ctx.fillStyle=g;ctx.fill();ctx.strokeStyle=kind===1?'#e7faffdd':kind===0?'#fff5':g;ctx.lineWidth=kind===1?1.25:.58;ctx.stroke()
 }
}
function globe(ctx,t){
 ctx.save();ctx.scale(2.28,2.28);ctx.rotate(-.33)
 const glow=ctx.createRadialGradient(0,0,30,0,0,98)
 glow.addColorStop(0,'#7034d80a');glow.addColorStop(.88,'#6838d855');glow.addColorStop(1,'#9684ff00')
 ctx.fillStyle=glow;ctx.fillRect(-100,-100,200,200)
 for(const front of [false,true]){
  ctx.beginPath();ctx.fillStyle=front?'#b79aff':'#9577ff50'
  for(let i=1;i<39;i++)for(let j=0;j<76;j++){
   const phase=t*.09+j*tau/76
   if((S(phase)>0)!==front)continue
   let angle=i*pi/39,r=S(angle)*90,x=r*C(phase),y=90*C(angle),z=S(phase)
   const rad=(i*j%113===4?1.6:.46)*(1+.34*z)
   ctx.moveTo(x+rad,y);ctx.arc(x,y,rad,0,tau)
  }
  ctx.fill()
 }
 ctx.strokeStyle='#a98affaa';ctx.lineWidth=.28
 for(const a of [-.2,.8]){ctx.beginPath();ctx.ellipse(0,0,114,33,a,0,tau);ctx.stroke()}
 ctx.restore()
}
document.querySelectorAll('.sculpture,#signal').forEach(canvas=>{
 const ctx=canvas.getContext('2d'),kind=Number(canvas.dataset.shape),isGlobe=canvas.id==='signal',shape=isGlobe?null:geometry(kind)
 let visible=false,last=-100,frame=0,x=0,y=0,X=0,Y=0
 const card=canvas.parentElement
 function draw(now){
  if(!visible)return
  if(!reduce)frame=requestAnimationFrame(draw)
  if(now-last<(isGlobe?65:40))return
  last=now
  let w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio,2)
  if(w===0||h===0)return
  if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height)
  const k=d*Math.min(w/(isGlobe?480:225),h/(isGlobe?480:220))
  ctx.setTransform(k,0,0,k,canvas.width*.5,canvas.height*.5)
  x+=(X-x)*.12;y+=(Y-y)*.12
  const t=reduce?0:now*.001
  if(isGlobe)globe(ctx,t);else paint(ctx,shape,kind,t,x,y)
 }
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;cancelAnimationFrame(frame);if(visible){last=-100;draw(performance.now())}}).observe(canvas)
 if(!isGlobe&&!reduce){
  card.onpointermove=e=>{
   if(e.pointerType==='touch')return
   const r=card.getBoundingClientRect(),u=(e.clientX-r.left)/r.width,v=(e.clientY-r.top)/r.height
   X=(.5-u)*1.3;Y=(.5-v)*.68
   for(const [key,val] of Object.entries({x:u*100+'%',y:v*100+'%',pitch:Y*10+'deg',yaw:-X*8+'deg'}))card.style.setProperty('--'+key,val)
  }
  card.onpointerleave=()=>{X=Y=0;card.removeAttribute('style')}
 }
})
})()
