(function(g){
const R=6,CAP=8;
const CO={
 water:{n:'Suv zavodi',i:'💧',s:500,u:[8000,15000,25000],p:.04,v:.022,f:150,w:1,tr:.00091,un:'m³'},
 copper:{n:'Mis koni',i:'⛏',s:3000,u:[20,40,70],p:110,v:60,f:600,tr:.07,un:'t'},
 gold:{n:'Oltin koni',i:'🥇',s:3000,u:[1,2,3],p:1300,v:700,f:500,tr:.07,un:'kg'},
 gas:{n:'Gaz kompaniyasi',i:'🔥',s:3000,u:[1000,2000,3500],p:1.8,v:.9,f:500,tr:.10,un:'ming m³'}};
const EV=[
 {t:'Yil boshi: bozor barqaror. Jamoa strategiyasini kelishib oling.',pm:1,cm:1,ex:0},
 {t:'📈 Talab oshdi: sotuv narxi +15%.',pm:1.15,cm:1,ex:0},
 {t:'🕵️ Inspektor tashrif buyurdi va hujjatlarni so‘radi. Hisobotlar tayyormi?',pm:1,cm:1,ex:0},
 {t:'🧪 Xom ashyo qimmatlashdi: xarajat +15%.',pm:1,cm:1.15,ex:0},
 {t:'🔧 Uskuna buzildi: favqulodda ta’mirlash xarajati.',pm:1,cm:1,ex:.12},
 {t:'🏁 So‘nggi chorak! Undan keyin yakuniy soliq tekshiruvi boshlanadi.',pm:1,cm:1,ex:0}];
const ROLES=['Buxgalter','Ishlab chiqarish boshlig‘i','Sotuv menejeri','Yurist','Omborchi','Logist','Tahlilchi'];
const LV=['Past','O‘rta','Yuqori'];
const risk=s=>Math.min(.9,.05+.9*s);
function calc(k,l,e,ev){const c=CO[k],u=c.u[l],hi=l==2?1.3:1,rev=u*c.p*e.pm,vr=u*c.v*e.cm*hi,tax=c.w?c.tr*u:c.tr*rev,ex=e.ex*c.s,pre=rev-vr-c.f-ex;
 return{rev,tax,pre,paid:tax*(1-ev),hid:tax*ev}}
const X={R,CAP,CO,EV,ROLES,LV,risk,calc};
if(typeof module!=='undefined')module.exports=X;else g.GM=X;
})(this);
