{ // light and parallax follow the mouse, a finger, or the tilt of the phone
const d=document.documentElement.style,c=n=>Math.max(-.6,Math.min(.6,n)).toFixed(3);let lit;
const at=(x,y,t)=>{d.setProperty('--mx',c(x/innerWidth-.5));d.setProperty('--my',c(y/innerHeight-.5));const e=t&&t.closest?t.closest('.lit'):null;if(lit&&lit!==e)lit.classList.remove('live');lit=e;if(e){const r=e.getBoundingClientRect();e.style.setProperty('--px',(x-r.left)/r.width*100+'%');e.style.setProperty('--py',(y-r.top)/r.height*100+'%');e.classList.add('live')}dispatchEvent(new CustomEvent('light',{detail:[x,y]}))};
addEventListener('pointermove',e=>{if(e.pointerType!=='touch')at(e.clientX,e.clientY,e.target)},{passive:true});
for(const k of['touchstart','touchmove'])addEventListener(k,e=>{const t=e.touches[0];at(t.clientX,t.clientY,document.elementFromPoint(t.clientX,t.clientY))},{passive:true});addEventListener('touchend',()=>{if(lit)lit.classList.remove('live');lit=null},{passive:true});
const O=self.DeviceOrientationEvent,m=document.getElementById('motion');let b0;const tilt=e=>{if(e.gamma==null)return;if(b0==null)b0=e.beta;b0+=(e.beta-b0)*.01;const x=Math.max(-1,Math.min(1,e.gamma/28)),y=Math.max(-1,Math.min(1,(e.beta-b0)/24));d.setProperty('--mx',c(x*.55));d.setProperty('--my',c(y*.55));dispatchEvent(new CustomEvent('light',{detail:[innerWidth*(.5+x*.45),innerHeight*(.5+y*.4)]}))};
if(O&&matchMedia('(pointer:coarse)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){if(O.requestPermission){if(m){m.classList.add('on');m.onclick=async()=>{try{if(await O.requestPermission()==='granted')addEventListener('deviceorientation',tilt)}catch{}m.classList.remove('on')}}}else addEventListener('deviceorientation',tilt)}}
{ // live black fabric behind the whole page: light and ripples follow the cursor
const cv=document.getElementById('gl'),gl=cv.getContext('webgl2',{antialias:false}),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const vs=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0,1);}`,fs=`#version 300 es
precision highp float;uniform vec2 R,M,V;uniform vec3 W;uniform float T,Y,Q;out vec4 o;const float Z=1.3;
float wave(vec2 p){float q=length(p-W.xy)-W.z*.85;return .034*sin(q*30.)*exp(-q*q*55.)*exp(-W.z*1.5);}
float H(vec2 p){vec2 q=p+.09*vec2(sin(p.y*4.1+T*.5),sin(p.x*3.7-T*.42));
float h=.5*sin(dot(q,vec2(5.2,3.1))+T*.75)+.32*sin(dot(q,vec2(-3.3,7.4))-T*.6)+.2*sin(dot(q,vec2(11.,6.))+T*1.05+2.*sin(q.y*3.));
vec2 d=p-M;float r=length(d)/Z;return h*.023*Q-.045*exp(-r*r*14.)*Q+.014*Q*sin(r*24.-T*5.)*exp(-r*4.)*(r*r/(r*r+.03))*min(1.,length(V)*7.)+wave(p);}
void main(){vec2 s=(gl_FragCoord.xy-.5*R)/R.y;s.y=-s.y;vec2 w=s*Z+vec2(0.,Y);float e=.004;
vec2 g=vec2(H(w+vec2(e,0))-H(w-vec2(e,0)),H(w+vec2(0,e))-H(w-vec2(0,e)))/(2.*e),k=(w-g*.045)*vec2(170.,200.);
float a=6.2832*(k.y+abs(fract(k.x)-.5)*1.5);vec2 cn=vec2(cos(3.1416*k.x)*sign(sin(3.1416*k.x)),.55*cos(a))*.16;
vec3 n=normalize(vec3(-g*2.3-cn,1.)),L=normalize(vec3(M+vec2(-.1,-.18)-w,.5)),L2=normalize(vec3(-.7,-.8,.75)),E=normalize(vec3(-s*.5,1.));
float d=max(dot(n,L),0.),d2=max(dot(n,L2),0.),t=1./(1.+dot(w-M,w-M)*2.6),p=pow(max(dot(n,normalize(L+E)),0.),20.)*t,p2=pow(max(dot(n,normalize(L2+E)),0.),14.);
vec3 c=vec3(.011,.011,.0122)*(.35+.9*d2)+vec3(.05)*d*t+vec3(.018)*p2+vec3(.045)*p;c+=pow(1.-n.z,2.)*.04;c*=.27;
c=pow(c,vec3(1./2.2));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)-.5)*.014;o=vec4(c,1.);}`;
try{const mk=(k,s)=>{const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x},pr=gl.createProgram();gl.attachShader(pr,mk(gl.VERTEX_SHADER,vs));gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
const u=Object.fromEntries([...'RMVTYQW'].map(n=>[n,gl.getUniformLocation(pr,n)]));let mx=0,my=0,tx=.2,ty=-.1,vx=0,vy=0,mv=-9e9;
let wx=0,wy=0,wt=-99;addEventListener('light',e=>{const [x,y]=e.detail;tx=(x-innerWidth/2)/innerHeight*1.3;ty=(y/innerHeight-.5)*1.3;mv=performance.now()});addEventListener('pointerdown',e=>{wx=(e.clientX-innerWidth/2)/innerHeight*1.3;wy=(e.clientY/innerHeight-.5)*1.3+scrollY/innerHeight*1.3%400;wt=performance.now()/1000},{passive:true});
const size=()=>{const d=Math.min(devicePixelRatio||1,1.25);cv.width=cv.clientWidth*d;cv.height=cv.clientHeight*d;gl.viewport(0,0,cv.width,cv.height)};addEventListener('resize',size);size();
const stage=document.getElementById('buy');
(function fr(now){requestAnimationFrame(fr);const T=(now||0)/1000;if(now-mv>2500){tx=.4*Math.sin(T*.5);ty=.3*Math.cos(T*.37)}
const ox=mx,oy=my;mx+=(tx-mx)*.08;my+=(ty-my)*.08;vx+=((mx-ox)*8-vx)*.1;vy+=((my-oy)*8-vy)*.1;const Y=scrollY/innerHeight*1.3%400;
gl.uniform2f(u.R,cv.width,cv.height);gl.uniform2f(u.M,mx,my+Y);gl.uniform2f(u.V,vx,vy);gl.uniform1f(u.T,calm?0:T);gl.uniform3f(u.W,wx,wy,calm?99:Math.min(99,T-wt));gl.uniform1f(u.Y,Y);gl.uniform1f(u.Q,calm?.4:1);gl.drawArrays(gl.TRIANGLES,0,3)})()}catch(e){console.warn(e);cv.remove();document.documentElement.style.background='#0b0b0c url('+(cv.dataset.fallback||'cloth.jpg')+') center/cover fixed'}}