// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later
const H=.02,PI=Math.PI,Rt=2,rt=.8;
let S="bump",A=2.2;
function setSurface(s,a){S=s;A=a}
function graph(x,y){
 if(S=="saddle"){const a=A/6;return{h:a*(x*x-y*y)/2,x:a*x,y:-a*y,xx:a,xy:0,yy:-a}}
 const h=A*Math.exp(-(x*x+y*y)/2);
 return{h,x:-x*h,y:-y*h,xx:(x*x-1)*h,xy:x*y*h,yy:(y*y-1)*h}}
function curv(u,v){
 if(S=="torus")return Math.cos(u)/(rt*(Rt+rt*Math.cos(u)));
 const g=graph(u,v),w=1+g.x*g.x+g.y*g.y;return(g.xx*g.yy-g.xy*g.xy)/(w*w)}
function f([u,v,p,q,J,D]){
 let a,b;
 if(S=="torus"){const m=Rt+rt*Math.cos(u);a=-m*Math.sin(u)*q*q/rt;b=2*rt*Math.sin(u)*p*q/m}
 else{const g=graph(u,v),k=(g.xx*p*p+2*g.xy*p*q+g.yy*q*q)/(1+g.x*g.x+g.y*g.y);a=-g.x*k;b=-g.y*k}
 return[p,q,a,b,D,-curv(u,v)*J]}
function step(y){
 const add=(k,h)=>y.map((n,i)=>n+h*k[i]),a=f(y),b=f(add(a,H/2)),c=f(add(b,H/2)),d=f(add(c,H));
 return y.map((n,i)=>n+H*(a[i]+2*b[i]+2*c[i]+d[i])/6)}
function start(al,P){
 if(S=="torus"){const u=P*PI;return[u,0,Math.sin(al)/rt,Math.cos(al)/(Rt+rt*Math.cos(u)),0,1]}
 const x=-3,y=P*2,g=graph(x,y),E=1+g.x*g.x,F=g.x*g.y,G=1+g.y*g.y,n=Math.sqrt(G-F*F/E),s=Math.sin(al)/n;
 return[x,y,Math.cos(al)/Math.sqrt(E)-s*F/E,s,0,1]}
function trace(al,P,len){let y=start(al,P);const pts=[y],conj=[];
 for(let k=0,n=Math.round(len/H);k<n;k++){const z=step(y);
  if(k>2&&y[4]*z[4]<0){const t=y[4]/(y[4]-z[4]);conj.push(y.map((m,j)=>m+t*(z[j]-m)))}
  pts.push(y=z)}
 return{pts,conj}}
if(typeof module!=="undefined")module.exports={setSurface,graph,curv,trace};
