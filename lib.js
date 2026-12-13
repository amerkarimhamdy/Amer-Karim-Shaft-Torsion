(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.ShaftLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function positive(raw,label){const v=num(raw,label);if(v<=0)throw Error(label+' يجب أن يكون أكبر من صفر.');return v;}
function polar(dMetres){return Math.PI*Math.pow(dMetres,4)/32;}
function shear(torqueRaw,diameterRaw){
  const T=positive(torqueRaw,'عزم اللي (N·m)'),d=positive(diameterRaw,'قطر العمود (mm)');
  const r=d/2000,J=polar(d/1000);
  const tau=T*r/J;
  return {torque:T,diameter:d,radius:r,polar:J,tau,tauMPa:tau/1e6};
}
function diameter(torqueRaw,allowRaw){
  const T=positive(torqueRaw,'عزم اللي (N·m)'),tau=positive(allowRaw,'إجهاد القص المسموح (MPa)');
  const d=Math.cbrt(16*T/(Math.PI*tau*1e6));
  return {torque:T,allow:tau,diameter:d,millimetres:d*1000,polar:polar(d)};
}
function twist(torqueRaw,lengthRaw,diameterRaw,shearModRaw){
  const T=positive(torqueRaw,'عزم اللي (N·m)'),L=positive(lengthRaw,'طول العمود (m)'),d=positive(diameterRaw,'قطر العمود (mm)'),G=positive(shearModRaw,'معامل الصلادة (GPa)');
  const J=polar(d/1000);
  const theta=T*L/(G*1e9*J);
  return {torque:T,length:L,diameter:d,shearModulus:G,polar:J,radians:theta,degrees:theta*180/Math.PI};
}
return {shear,diameter,twist,fmt};
}));