// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later
const $=id=>document.getElementById(id);
let rays=[],yaw=-.6,playing=false;
function compute(){
 setSurface($("S").value,+$("A").value);
 const n=+$("N").value,sp=S=="torus"?1.2:.7;
 rays=Array.from({length:n},(_,i)=>trace(-sp+2*sp*i/(n-1),+$("P").value,+$("L").value));
 draw()}
const wrap=a=>a-2*PI*Math.round(a/(2*PI));
function xyz(u,v){
 if(S=="torus"){const m=Rt+rt*Math.cos(u);return[m*Math.cos(v),m*Math.sin(v),rt*Math.sin(u)]}
 return[u,v,graph(u,v).h]}
function p3(u,v){const[x,y,z]=xyz(u,v),c=Math.cos(yaw),s=Math.sin(yaw),k=S=="torus"?92:62;
 return[300+k*(x*c-y*s),245-k*(.55*(x*s+y*c)+.83*z)]}
function p2(u,v){return S=="torus"?[300+wrap(v)*92,230-wrap(u)*70]:[300+u*60,230-v*60]}
const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n);
function line(c,P,pts,col,w=1,al=1){
 c.strokeStyle=col;c.lineWidth=w;c.globalAlpha=al;c.beginPath();let last;
 for(const q of pts){const a=P(q[0],q[1]);last&&Math.hypot(a[0]-last[0],a[1]-last[1])<150?c.lineTo(...a):c.moveTo(...a);last=a}
 c.stroke();c.globalAlpha=1}
function scene(id,P){
 const c=$(id).getContext("2d");c.clearRect(0,0,600,460);
 const tor=S=="torus",lu=tor?PI:4,lv=tor?PI:3.2,du=lu/16,dv=lv/16;
 for(const dir of[0,1])for(let i=0;i<=16;i++)for(let j=0;j<32;j++){
  const seg=[0,1].map(e=>{const a=-1+i/8,b=-1+(j+e)/16;return dir?[a*lu,b*lv]:[b*lu,a*lv]});
  const K=curv((seg[0][0]+seg[1][0])/2,(seg[0][1]+seg[1][1])/2);
  line(c,P,seg,css(K>0?"--pos":"--neg"),1,Math.min(.8,.2+Math.abs(K)))}
 rays.forEach(r=>line(c,P,r.pts,css("--ray"),1,.55));
 line(c,P,rays.map(r=>r.pts.at(-1)),css("--ink"),2.5);
 line(c,P,rays[sel()].pts,css("--hot"),2.5);
 c.fillStyle=css("--hot");
 for(const r of rays)for(const q of r.conj){c.beginPath();c.arc(...P(q[0],q[1]),3.5,0,7);c.fill()}
 c.fillStyle=css("--ink");c.beginPath();c.arc(...P(...rays[0].pts[0]),6,0,7);c.fill()}
const sel=()=>Math.round($("R").value*(rays.length-1));
function plot(id,vals){
 const c=$(id).getContext("2d"),m=Math.max(.1,...vals.map(Math.abs));c.clearRect(0,0,600,220);
 const P=(x,y)=>[10+x*580,110-y/m*95];
 line(c,P,[[0,0],[1,0]],css("--mut"));
 line(c,P,vals.map((v,i)=>[i/(vals.length-1),v]),css("--hot"),2);
 c.fillStyle=css("--mut");c.font="14px serif";c.fillText("±"+m.toFixed(2),10,14);c.fillText("s = "+(+$("L").value).toFixed(2),520,214)}
function draw(){scene("c3",p3);scene("c2",p2);const r=rays[sel()].pts;plot("cj",r.map(y=>y[4]));plot("ck",r.map(y=>curv(y[0],y[1])))}
function lang(){const t=T[$("lang").value];document.documentElement.lang=$("lang").value;
 document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t[e.dataset.t]);$("play").textContent=t[playing?"stop":"play"]}
["A","P","N","L"].forEach(i=>$(i).oninput=compute);
$("S").onchange=()=>{$("P").value=0;compute()};$("R").oninput=draw;$("lang").onchange=lang;
$("theme").onclick=()=>{const d=document.documentElement.dataset;d.theme=d.theme=="dark"?"light":"dark";draw()};
function tick(){if(!playing)return;const L=$("L");L.value=+L.value>=13.9?.1:+L.value+.08;compute();requestAnimationFrame(tick)}
$("play").onclick=()=>{playing=!playing;lang();tick()};
let drag=null;$("c3").onpointerdown=e=>{drag=e.clientX;e.target.setPointerCapture(e.pointerId)};
$("c3").onpointermove=e=>{if(drag!==null){yaw+=(e.clientX-drag)*.01;drag=e.clientX;draw()}};
$("c3").onpointerup=()=>drag=null;
lang();compute();
