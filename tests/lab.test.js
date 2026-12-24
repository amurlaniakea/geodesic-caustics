// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later
const test=require("node:test"),assert=require("node:assert"),fs=require("fs");
const G=require("../js/geometry.js"),T=require("../js/i18n.js");
const fan=(s,a,P=0)=>{G.setSurface(s,a);return Array.from({length:41},(_,i)=>G.trace(-.7+1.4*i/40,P,8))};
const conj=r=>r.filter(x=>x.conj.length).length;
test("plano: J = s y sin puntos conjugados",()=>{const r=fan("bump",0);
 assert.ok(Math.abs(r[0].pts.at(-1)[4]-8)<1e-9);assert.strictEqual(conj(r),0)});
test("el relieve focaliza",()=>assert.ok(conj(fan("bump",2.2))>0));
test("silla: K<0 sin puntos conjugados",()=>{assert.strictEqual(conj(fan("saddle",2.2)),0);assert.ok(G.curv(1,1)<0)});
test("velocidad unitaria en el toro",()=>{G.setSurface("torus",0);
 const [u,,p,q]=G.trace(.4,.2,8).pts.at(-1);
 assert.ok(Math.abs(.64*p*p+(2+.8*Math.cos(u))**2*q*q-1)<1e-6)});
test("tres idiomas con las mismas claves",()=>{
 const html=fs.readFileSync("index.html","utf8"),keys=Object.keys(T.es);
 for(const l of ["en","fr"])assert.deepStrictEqual(Object.keys(T[l]),keys);
 for(const [,k] of html.matchAll(/data-t="(\w+)"/g))assert.ok(keys.includes(k),k)});
test("SPDX y autoría",()=>{for(const f of ["index.html","README.md","css/styles.css","js/app.js","js/geometry.js","js/i18n.js"]){
 const s=fs.readFileSync(f,"utf8");assert.match(s,/AGPL-3.0-or-later/);assert.match(s,/Pedro Sordo Martínez/)}});
