const $=id=>document.getElementById(id),c=$('model');let yaw=.62,pitch=.47,gap=5;
function draw(el,a,b,g,scale){
 const w=el.width=Math.round(el.clientWidth*scale),h=el.height=Math.round(el.clientHeight*scale);if(!w||!h)return;
 const ctx=el.getContext('2d'),im=ctx.createImageData(w,h),pix=im.data,zbuf=new Float32Array(w*h).fill(-1e6),s=Math.min(w/68,h/74),C=Math.cos(a),S=Math.sin(a),D=Math.cos(b),T=Math.sin(b)
 for(let k=0;k<2;k++){
 let v=mesh[k],p=new Float32Array(v.length);
 for(let i=0;i<v.length;i+=3){let x=v[i],y=v[i+1]-4+(k?-g:g),z=v[i+2]-10,u=S*x+C*z;
 p[i]=w*.5+s*(C*x-S*z);p[i+1]=h*.46-s*(D*y-T*u);p[i+2]=s*(T*y+D*u)}
 for(let i=0;i<p.length;i+=9){
 let X=p[i],Y=p[i+1],Z=p[i+2],u=p[i+3]-X,v=p[i+4]-Y,l=p[i+5]-Z,r=p[i+6]-X,t=p[i+7]-Y,m=p[i+8]-Z,N=u*t-r*v;
 if(N>=-.0001)continue;
 let nx=l*t-v*m,ny=u*m-l*r,nz=-N,L=Math.hypot(nx,ny,nz);nx/=L;ny/=L;nz/=L;
 let light=.26+.72*Math.max(0,-.49*nx-.75*ny+.43*nz)+.15*Math.max(0,nx),spec=78*Math.pow(Math.max(0,-.39*nx-.51*ny+.766*nz),14)+23*(1-nz)**3;
 let red=13+light*34+spec,green=24+light*77+spec,blue=72+light*183+spec;
 let x0=Math.max(0,Math.floor(X+Math.min(0,u,r))),x1=Math.min(w-1,X+Math.max(0,u,r)),y0=Math.max(0,Math.floor(Y+Math.min(0,v,t))),y1=Math.min(h-1,Y+Math.max(0,v,t));
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
 let A=((x-X)*t-(y-Y)*r)/N,B=((y-Y)*u-(x-X)*v)/N;if(A<-.00001||B<-.00001||A+B>1.00001)continue;
 let d=Z+A*l+B*m,j=y*w+x;if(zbuf[j]>=d)continue;zbuf[j]=d;j*=4;pix[j]=red;pix[j+1]=green;pix[j+2]=blue;pix[j+3]=255
 }
 }
 }
 ctx.putImageData(im,0,0)
}
let drag=null,frame=0;
function render(){cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>draw(c,yaw,pitch,gap,drag?1:2))}
function rotate(x,y){yaw-=x;pitch-=y;render()}
c.onpointerdown=e=>{drag=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)}
c.onpointermove=e=>{if(!drag)return;rotate((e.clientX-drag[0])*.012,(e.clientY-drag[1])*.012);drag=[e.clientX,e.clientY]}
c.onlostpointercapture=()=>{drag=null;render()}
c.onkeydown=e=>{let m={ArrowUp:[0,-.18],ArrowDown:[0,.18],ArrowLeft:[-.18,0],ArrowRight:[.18,0]}[e.key];if(m){e.preventDefault();rotate(...m)}}
function update(){ $('toggle').textContent=gap?'Assemble':'Explode';render()}
$('toggle').onclick=()=>{gap=gap?0:5;update()};$('reset').onclick=()=>{yaw=.62;pitch=.47;gap=5;update()}
function illustrations(id){
 let el=$(id),w=el.width=el.clientWidth*2,h=el.height=el.clientHeight*2,q=el.getContext('2d');q.translate(w/2,h/2);q.scale(h/250,h/250);
 function gear(x,y,angle,col){
 q.save();q.translate(x,y);q.rotate(angle);q.beginPath();
 for(let i=0;i<64;i++){let a=i*Math.PI/32,r=i%4<2?78:64;q.lineTo(r*Math.cos(a),r*Math.sin(a))}q.closePath();
 for(let i=0;i<6;i++){let a=i*Math.PI/3;q.moveTo(46*Math.cos(a)+10,46*Math.sin(a));q.arc(46*Math.cos(a),46*Math.sin(a),10,0,7)}
 q.moveTo(21,0);q.arc(0,0,21,0,Math.PI*2);q.fillStyle=col;q.fill('evenodd');q.restore()}
 if(id==='gear'){q.transform(.94,-.29,.29,.78,0,0);for(let y=14;y>=-5;y--){gear(-71,y,-.05,y===-5?'#4266ef':'#153da9');gear(71,y,.145,y===-5?'#566983':'#243952')}}
 else{
 q.rotate(-.24);q.lineCap='round';q.lineWidth=7;q.strokeStyle='#162d55';q.beginPath();q.moveTo(-8,-67);q.bezierCurveTo(-19,-132,81,-58,86,-145);q.stroke();
 function drum(y,w,h,co){q.fillStyle=co;q.fillRect(-w,y,2*w,h);q.beginPath();q.ellipse(0,y+h,w,w*.28,0,0,7);q.fill();q.fillStyle='#7385a1';q.beginPath();q.ellipse(0,y,w,w*.28,0,0,7);q.fill()}
 drum(14,67,12,'#142647');for(let y=7;y>=-56;y-=7)drum(y,54,6,'#234feb');drum(-64,67,12,'#203858');drum(-76,21,9,'#233758');
 for(let i of [-1,1]){q.save();q.translate(i*38,81);q.rotate(i*.64);q.lineWidth=4;q.strokeStyle='#425776';q.beginPath();q.moveTo(-11,5);q.lineTo(-11,-21);q.arc(0,-21,11,Math.PI,2*Math.PI);q.lineTo(11,22);q.arc(2,22,9,0,Math.PI);q.lineTo(-7,-12);q.arc(0,-12,7,Math.PI,2*Math.PI);q.lineTo(7,9);q.stroke();q.restore()}}
}
function resize(){render();}
window.addEventListener('resize',resize);resize()
