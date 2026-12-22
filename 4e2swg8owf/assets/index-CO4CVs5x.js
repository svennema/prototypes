const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./pruefung-DPWAUn5Q.js","./bau-DN7A7Pno.js"])))=>i.map(i=>d[i]);
import{$ as e,$r as t,A as n,Ar as r,At as i,B as a,Bt as o,C as s,Cn as c,Cr as l,Ct as u,D as d,Dn as f,Dt as p,E as m,En as h,Er as g,Et as _,F as v,Fr as y,Ft as b,G as x,Gr as S,Gt as C,H as w,Hr as ee,Ht as T,I as E,Ir as D,It as O,J as k,Jr as A,Jt as te,K as j,Kr as M,Kt as ne,L as re,Lr as ie,Lt as ae,M as oe,Mr as N,Mt as se,N as ce,Nn as le,Nr as ue,Nt as de,O as fe,Or as pe,Ot as me,P as he,Pn as ge,Pr as _e,Pt as et,Q as P,Qr as tt,Qt as nt,R as rt,Rt as it,S as at,Sn as ot,Sr as st,St as ct,T as lt,Tn as ut,Tr as dt,Tt as ft,U as F,Ur as pt,Ut as mt,V as I,Vr as ht,Vt as gt,W as _t,Wr as en,Wt as tn,X as L,Xr as nn,Xt as R,Y as z,Yr as rn,Yt as an,Z as on,Zr as sn,Zt as cn,_ as ln,_i as un,_n as dn,_t as fn,a as pn,ai as mn,an as hn,at as B,b as gn,bn as _n,bt as er,c as tr,ci as nr,cn as rr,ct as V,d as ir,di as H,dn as ar,dr as or,ei as sr,en as cr,et as U,f as lr,fi as W,fn as ur,fr as dr,ft as fr,g as pr,gi as mr,gn as hr,gr,gt as _r,h as ei,hi as ti,hn as ni,hr as ri,ht as ii,i as ai,ii as oi,in as si,it as G,j as ci,jr as li,jt as ui,k as di,kn as fi,kr as pi,kt as mi,l as hi,li as gi,ln as _i,lt as ea,mi as ta,mn as na,mr as ra,mt as ia,n as aa,ni as oa,nn as sa,nt as ca,o as la,oi as ua,on as da,ot as fa,p as pa,pi as ma,pn as ha,pt as ga,q as _a,qr as eo,r as to,ri as no,rn as ro,rt as io,s as ao,si as oo,sn as so,st as K,t as co,ti as lo,tn as uo,tt as fo,u as po,ui as mo,un as ho,ur as go,ut as _o,v as es,vn as ts,w as ns,wn as q,wr as rs,wt as is,x as as,xn as os,xr as ss,xt as cs,y as ls,yn as us,yt as ds,z as fs,zr as ps,zt as ms}from"./bau-DN7A7Pno.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var hs=`0.2.0`,gs=[{id:`pfoten`,name:`Pfoten-Cup`,satz:`Fünf Etappen: Rumänien, Spanien, Türkei`,strecken:[`dorf`,`bardenas`,`wald`,`basar`,`kueste`]}],_s=[`gold`,`silber`,`bronze`],ec={gold:`Gold`,silber:`Silber`,bronze:`Bronze`},tc={mira:{art:`sterne`,zahl:3},chili:{art:`sterne`,zahl:6},scotty:{art:`sterne`,zahl:9},pruna:{art:`sterne`,zahl:12},lavanda:{art:`sterne`,zahl:18},thymi:{art:`sterne`,zahl:24},kiki:{art:`pokal`,cup:`pfoten`,mindestens:`bronze`,abStufe:0},figo:{art:`pokal`,cup:`pfoten`,mindestens:`silber`,abStufe:0},fjord:{art:`pokal`,cup:`pfoten`,mindestens:`gold`,abStufe:0},umbra:{art:`pokal`,cup:`pfoten`,mindestens:`bronze`,abStufe:1},indigo:{art:`pokal`,cup:`pfoten`,mindestens:`gold`,abStufe:1}},nc=[`dorf`,`bardenas`],rc=[{name:`Leicht`,satz:`Ruhiges Tempo, viel Hilfe`,tempo:.8,gegner:.93,bremst:.16,zulegen:.045,wunsch:[34,18,4,-12,-28,-46,-64],rueckenwind:.08,koennen:.35,zoegern:5,storchDauer:1.7,storchVor:14,lenkhilfe:!0,autoGas:!0},{name:`Mittel`,satz:`Flott, mit Lenkhilfe`,tempo:.9,gegner:.965,bremst:.1,zulegen:.04,wunsch:[34,20,8,-6,-20,-34,-48],rueckenwind:.05,koennen:.62,zoegern:3,storchDauer:2.1,storchVor:8,lenkhilfe:!0,autoGas:!1},{name:`Schwer`,satz:`Volles Tempo, keine Hilfen`,tempo:1,gegner:.99,bremst:.035,zulegen:.03,wunsch:[40,28,16,4,-10,-24,-40],rueckenwind:.03,koennen:.92,zoegern:1.6,storchDauer:2.5,storchVor:4,lenkhilfe:!1,autoGas:!1}],ic=1.035,ac=[10,8,6,5,4,3,2,1],oc=[3,2,2,1,1,1,0,0],sc={schritt:.02,grenze:.04,schlechtAb:7,vorsprung:6},cc={hoechst:10,jeStueck:.0055,verlust:3,dose:3},lc={jeRennen:5},uc=[`dorf`,`bardenas`,`wald`,`basar`,`kueste`],dc={dorf:{name:`Dorfrunde in Rumänien`,punkte:[[0,0,0,5.4],[0,62,0],[6,122,1],[42,168,3],[98,180,6.5],[150,162,9],[174,118,9,5.4],[160,74,6],[126,46,3.5],[110,6,3],[132,-32,5],[180,-48,8],[228,-72,7],[246,-122,3],[208,-164,1,5.3],[152,-168,0],[104,-142,0],[58,-148,.8],[18,-138,.5],[0,-92,0],[0,-42,0,5.4]],ueberhoehung:[{von:4.4,bis:7.2,grad:-11}],schanzen:[{bei:11.45,laenge:7,hoehe:1.35,breite:3.1}],abkuerzung:{punkte:[[158,72,6],[160,46,5.5],[163,14,6],[166,-16,7],[178,-46,8]],halb:2.9},abgrund:[],rand:3.2,turbofelder:[{bei:.065,q:-2.3},{bei:.29,q:1.8},{bei:.605,q:-1.6},{bei:.716,q:0},{bei:.905,q:2}],abschnitte:[{von:.925,bis:.155,art:`kern`,name:`Dorfkern mit Kirche`},{von:.155,bis:.36,art:`feld`,name:`Feldweg mit Sonnenblumen`},{von:.36,bis:.63,art:`wald`,name:`Eichenwald und Weiler`},{von:.63,bis:.775,art:`hof`,name:`Bauernhof mit Scheune`},{von:.775,bis:.925,art:`bach`,name:`Bach mit Holzbrücke`}],bach:{bei:.85,laenge:13},massstab:1.17},bardenas:{name:`Tafelberge der Bardenas`,punkte:[[0,0,0,5.4],[0,66,1],[-10,126,5],[-52,168,10],[-112,176,14],[-160,146,14,5.4],[-168,98,10],[-134,62,6],[-94,38,4],[-74,-4,5],[-98,-44,9],[-146,-58,12],[-192,-84,10],[-198,-138,5],[-156,-170,2,5.3],[-104,-150,1],[-60,-168,1],[-18,-146,.5],[0,-98,0],[0,-46,0,5.4]],ueberhoehung:[{von:12,bis:14.6,grad:10}],schanzen:[{bei:10.55,laenge:7,hoehe:1.4,breite:3.1}],abkuerzung:{punkte:[[-140,66,6.5],[-133,38,6],[-126,6,7],[-122,-26,9],[-132,-56,11]],halb:2.9},abgrund:[{von:3.1,bis:5.7,seite:1}],rand:3.2,turbofelder:[{bei:.07,q:2.3},{bei:.255,q:-2},{bei:.468,q:1.8},{bei:.655,q:0},{bei:.872,q:-2}],abschnitte:[{von:.905,bis:.165,art:`ebene`,name:`Ebene mit Felsnadeln`},{von:.165,bis:.345,art:`kante`,name:`Aussichtskante`},{von:.345,bis:.575,art:`schaefer`,name:`Schäferhütte mit Ziehbrunnen`},{von:.575,bis:.745,art:`schlucht`,name:`Schlucht mit Felsentor`},{von:.745,bis:.905,art:`fluss`,name:`Trockenes Flussbett`}],massstab:1.17},wald:{name:`Karpatenwald in Rumänien`,punkte:[[0,0,6,5.2],[0,50,6,5],[-14,96,5,4.5],[-46,118,3,4.4],[-58,160,0,4.4],[-28,196,-1,4.6],[18,200,-1.5,4.5],[48,168,-1,4.4],[44,124,1,4.4],[64,86,4,4.5],[104,78,8,4.5],[136,104,11,4.5],[140,152,12,4.6],[172,184,12,4.7],[214,172,10.5,4.6],[226,128,8.5,4.5],[200,92,7,4.5],[188,48,6,4.6],[208,6,4,4.6],[190,-38,2,4.6],[144,-48,1,4.5],[112,-20,2,4.5],[72,-28,3.5,4.5],[52,-66,5,4.6],[10,-82,6,4.7],[-8,-44,6,5]],ueberhoehung:[{von:11.4,bis:14.6,grad:7}],schanzen:[{bei:1.35,laenge:5.5,hoehe:1.15,breite:3},{bei:16.6,laenge:6,hoehe:1.35,breite:2.9}],abkuerzung:{punkte:[[203,22,5],[193,8,4.5],[168,1,4.5],[140,-3,4],[116,-12,3],[97,-27,2.8]],halb:2.7},abgrund:[],rand:2.4,turbofelder:[{bei:.115,q:1.6},{bei:.33,q:-1.5},{bei:.535,q:0},{bei:.79,q:1.5},{bei:.955,q:-1.8}],flecken:[{bei:.205,q:-1.9,laenge:3.4,breite:1.7,art:`pfuetze`},{bei:.262,q:1.8,laenge:3.2,breite:1.6,art:`pfuetze`},{bei:.71,q:1.7,laenge:3.2,breite:1.6,art:`pfuetze`},{bei:.455,q:2.1,laenge:6,breite:1.6,art:`schotter`}],kisten:[.095,.3,.5,.75,.9],abschnitte:[{von:.93,bis:.09,art:`lichtung`,name:`Holzplatz auf der Lichtung`},{von:.09,bis:.325,art:`senke`,name:`Nebelsenke mit Holzbrücke`},{von:.325,bis:.455,art:`hang`,name:`Moosfelsen am Hang`},{von:.455,bis:.675,art:`hochwald`,name:`Hochwald mit Lichtflecken`},{von:.675,bis:.82,art:`klamm`,name:`Klamm mit Bohlenweg`},{von:.82,bis:.93,art:`schonung`,name:`Birken und Farn`}],bach:{bei:.225,laenge:12},massstab:1.17},basar:{name:`Basarviertel in der Türkei`,punkte:function(e,t){let n=e.length,r=[];return e.forEach((i,a)=>{let o=e[(a-1+n)%n],s=e[(a+1)%n],c=Math.hypot(o[0]-i[0],o[1]-i[1]),l=Math.hypot(s[0]-i[0],s[1]-i[1]),u=(o[0]-i[0])/c,d=(o[1]-i[1])/c,f=(s[0]-i[0])/l,p=(s[1]-i[1])/l;if(u*f+d*p<-.95){r.push(i);return}let m=(e,t,n)=>i[2]+(t[2]-i[2])*(e/n);r.push([i[0]+u*t,i[1]+d*t,m(t,o,c),i[3]],[i[0]+(u+f)*t*.3,i[1]+(d+p)*t*.3,i[2],(i[3]??4.9)+.5],[i[0]+f*t,i[1]+p*t,m(t,s,l),i[3]])}),r}([[0,0,0,5.4],[0,90,1,5],[70,90,3.5,4.8],[70,150,6,4.8],[150,150,8,5],[150,84,6.5,4.8],[216,84,5,4.8],[216,-10,2,5],[140,-10,1,5],[140,-80,0,5],[0,-80,0,5.2]],17),ueberhoehung:[],schanzen:[{bei:27.4,laenge:6.5,hoehe:1.35,breite:2.9}],abkuerzung:{punkte:[[177,84,5.8],[189,73,7.6],[191,50,8.6],[178,28,8.6],[181,6,6.6],[173,-10,1.6]],halb:2.8,boden:`holz`,tempo:.8},abgrund:[],rand:1.6,turbofelder:[{bei:.035,q:2},{bei:.235,q:-1.6},{bei:.44,q:1.6},{bei:.625,q:0},{bei:.93,q:-2}],flecken:[{bei:.665,q:2.4,laenge:3.6,breite:1.6,art:`pfuetze`},{bei:.36,q:-2.2,laenge:3.4,breite:1.5,art:`pfuetze`}],kisten:[.06,.255,.42,.6,.78,.9],abschnitte:[{von:.93,bis:.085,art:`platz`,name:`Platz mit Brunnen`},{von:.085,bis:.235,art:`stoffe`,name:`Gasse der Tuchhändler`},{von:.235,bis:.42,art:`treppen`,name:`Oberstadt mit Treppen`},{von:.42,bis:.63,art:`daecher`,name:`Dachterrassen`},{von:.63,bis:.755,art:`hof`,name:`Hof der Töpfer`},{von:.755,bis:.93,art:`gewuerze`,name:`Gewürzmarkt`}],massstab:1.48},kueste:{name:`Küstenstraße in Andalusien`,punkte:[[0,0,2.5,5.5],[2,58,2.5,5.2],[-2,110,3.5],[-30,146,5.5],[-76,152,8],[-114,140,10],[-116,112,11.5,5.4],[-82,104,13],[-54,101,14.2,5.2],[-38,95,14.9,5.4],[-32,81,15.4,5.5],[-38,67,15.9,5.4],[-54,61,16.4,5.2],[-84,60,17.5],[-128,68,19],[-172,64,20],[-204,34,20],[-208,-10,19],[-180,-44,18],[-142,-58,17,4.7],[-128,-92,15.5,4.7],[-150,-126,13.5,4.7],[-138,-160,11,4.8],[-94,-172,8.5,5],[-50,-160,6],[-16,-130,4],[-2,-88,2.5],[0,-44,2.5,5.5]],ueberhoehung:[{von:15.3,bis:18,grad:7}],schanzen:[{bei:26.15,laenge:7,hoehe:1.4,breite:3.1}],abkuerzung:{punkte:[[-180,60,20],[-188,43,20.4],[-186,18,20.6],[-178,-8,20],[-170,-32,19],[-155,-54,17.6]],halb:2.8},abgrund:[{von:24.15,bis:25.7,seite:1}],rand:2.8,turbofelder:[{bei:.05,q:-2.2},{bei:.2,q:1.6},{bei:.42,q:-1.8},{bei:.8,q:0},{bei:.935,q:2}],flecken:[{bei:.445,q:2.3,laenge:6,breite:1.7,art:`schotter`},{bei:.3,q:-2.2,laenge:5,breite:1.6,art:`schotter`}],abschnitte:[{von:.93,bis:.12,art:`zentrum`,name:`Uferstraße am Tierschutzzentrum`},{von:.12,bis:.38,art:`serpentinen`,name:`Serpentinen mit Meerblick`},{von:.38,bis:.565,art:`oliven`,name:`Olivenhain`},{von:.565,bis:.715,art:`dorfweiss`,name:`Weißes Dorf`},{von:.715,bis:.82,art:`tunnel`,name:`Tunnel`},{von:.82,bis:.93,art:`klippe`,name:`Klippenstraße`}],massstab:1.17}},fc=e=>ac[e-1]??0,pc=e=>oc[e-1]??0;function mc(e){return e.feld.map((t,n)=>e.plaetze.reduce((e,t)=>e+fc(t[n]),0))}function hc(e){let t=mc(e),n=e.feld.map((t,n)=>e.plaetze.map(e=>e[n]).sort((e,t)=>e-t)),r=e.plaetze[e.plaetze.length-1];return e.feld.map((e,t)=>t).sort((e,i)=>{if(t[e]!==t[i])return t[i]-t[e];for(let t=0;t<n[e].length;t++)if(n[e][t]!==n[i][t])return n[e][t]-n[i][t];return r?r[e]-r[i]:e-i})}function gc(e){let t=0,n=0,r=0;return e.plaetze.forEach((i,a)=>{n=i[0]>=sc.schlechtAb?n+1:0,r=i[0]===1&&(e.vorsprung[a]??0)>=sc.vorsprung?r+1:0,n>=2&&(t-=sc.schritt),r>=2&&(t+=sc.schritt)}),Math.max(-sc.grenze,Math.min(sc.grenze,t))}function _c(e,t,n){return{...e,plaetze:[...e.plaetze,t],vorsprung:[...e.vorsprung,n]}}var el=e=>Object.values(e.rennen).reduce((e,t)=>e+t.sterne,0),tl=(e,t)=>!t||_s.indexOf(e)<_s.indexOf(t);function nl(e,t){if(t.art===`sterne`)return el(e)>=t.zahl;for(let n=t.abStufe;n<rc.length;n++){let r=e.pokale[`${t.cup}/${n}`];if(r&&_s.indexOf(r)<=_s.indexOf(t.mindestens))return!0}return!1}var rl=(e,t)=>!tc[t]||e.fahrer.includes(t)||nl(e,tc[t]),il=(e,t)=>nc.includes(t)||e.strecken.includes(t),al=e=>gs.some(t=>!!e.pokale[`${t.id}/1`]||!!e.pokale[`${t.id}/2`]);function ol(e,t){let n=tc[t];if(!n)return``;if(n.art===`sterne`)return`Kommt dazu mit ${n.zahl} Sternen. Du hast ${el(e)}.`;let r=gs.find(e=>e.id===n.cup).name;return`${n.mindestens===`gold`?`Hol den goldenen Pokal`:n.mindestens===`silber`?`Hol mindestens den silbernen Pokal`:`Hol einen Pokal`} im ${r}${n.abStufe?` ab der Stufe „${rc[n.abStufe].name}“`:``}.`}function sl(e){let t=un.filter(t=>tc[t.id]&&!e.fahrer.includes(t.id)&&nl(e,tc[t.id])).map(e=>e.id);return e.fahrer.push(...t),t}function cl(e,t,n,r,i,a){let o=`${t}/${n}/${r}`,s=e.rennen[o],c=pc(i);return e.rennen[o]={sterne:Math.max(c,s?.sterne??0),platz:Math.min(i,s?.platz??8),zeit:Math.min(a,s?.zeit??1/0)},e.strecken.includes(r)||e.strecken.push(r),{sterne:c,mehr:Math.max(0,c-(s?.sterne??0)),fahrer:sl(e)}}function ll(e,t){let n=al(e),r=hc(t).indexOf(0)+1,i=function(e){return _s[e-1]??null}(r),a=`${t.cup}/${t.stufe}`,o=!!i&&tl(i,e.pokale[a]);return i&&o&&(e.pokale[a]=i),e.laufenderCup=null,{rang:r,pokal:i,neu:o,fahrer:sl(e),schwerNeu:!n&&al(e)}}function ul(e,t,n,r){let i=`${t}/${n}`,a=!(e.bestzeiten[i]<=r);return a&&(e.bestzeiten[i]=r),a}var dl={gas:0,bremse:0,lenk:0,drift:!1,extra:!1,zurueck:!1},fl=[0,.7,1.15,1.7],pl=[.55,1.3,2.2],ml=class{nr;daten;x=0;y=0;z=0;w=0;v=0;vy=0;sx=0;sz=0;alt={x:0,y:0,z:0,w:0,quer:0,dreh:0};lenk=0;quer=0;dreh=0;ort;luft=0;amBoden=!0;drift=0;driftZeit=0;driftStufe=0;driftWarte=!1;turbo=0;turboKraft=0;schleuder=0;schleuderDauer=1;rutsch=0;rutschSeite=1;blase=0;zoomies=0;wolle=0;trick=!1;driftAlt=!1;maxStufe=3;storchGesamt=2.5;transporter=0;transporterZiel=0;storch=0;storchZiel=0;schatten=0;schutz=0;futter=0;extra=null;anzahl=0;auslosen=0;runde=0;weg=0;platz=1;fertig=!1;endzeit=0;rundenzeiten=[];haengt=0;faktor=1;gasIst=0;bremseIst=0;ax=0;vorGas=0;vmax;beschl;wende;masse;radius;constructor(e,t){this.nr=e,this.daten=t,this.vmax=(23.2+t.tempo*1.9)*(t.eigen.hoechst??1),this.beschl=(9.5+t.beschl*10)*(t.eigen.beschl??1),this.wende=1.42+t.lenkung*.62,this.masse=(.55+t.gewicht*1.6)*(t.eigen.masse??1),this.radius=.72+t.gewicht*.14}setze(e,t,n){let r=e.punkt(t,n);this.x=r.x,this.y=r.y,this.z=r.z,this.w=r.w,this.v=this.vy=this.sx=this.sz=0,this.quer=this.dreh=this.drift=this.lenk=0,this.schleuder=this.rutsch=this.turbo=this.wolle=0,this.ort=e.orte(r.x,r.z),this.amBoden=!0,this.merke()}merke(){let e=this.alt;e.x=this.x,e.y=this.y,e.z=this.z,e.w=this.w,e.quer=this.quer,e.dreh=this.dreh}get geschuetzt(){return this.schutz>0||this.zoomies>0||this.transporter>0||this.storch>0}get hilflos(){return this.schleuder>0||this.storch>0||this.transporter>0}gibTurbo(e,t){this.turbo=Math.max(this.turbo,e),this.turboKraft=t,this.v=Math.max(this.v,this.vmax*(1+t*.55))}triff(e){e*=this.daten.eigen.treffer??1,this.wolle=0,this.schleuder=this.schleuderDauer=e,this.drift=0,this.driftZeit=0,this.driftStufe=0,this.turbo=0,this.v*=.35,this.schutz=e+1.6}hoechst(){let e=1+Math.min(cc.hoechst,this.futter)*cc.jeStueck+this.schatten*.05*(this.daten.eigen.windschatten??1),t=this.vmax*e*this.faktor;return this.turbo>0&&(t*=1+this.turboKraft),this.zoomies>0?t*=1.38:this.amBoden&&(this.ort.boden===`neben`?t*=this.turbo>0?.92:Math.min(.9,.56*(this.daten.eigen.neben??1)):this.ort.tempo<1&&(t*=this.turbo>0?1:Math.min(1,this.ort.tempo*(1+((this.daten.eigen.neben??1)-1)*.4)))),this.wolle>0&&this.zoomies<=0&&(t*=mr.wolle.tempo),t}schritt(e,t,n,r){this.merke();let i=t=>Math.max(0,t-e),a=this.v;for(let e of[`turbo`,`schutz`,`zoomies`,`rutsch`])this[e]=i(this[e]);this.wolle>0&&(this.wolle=this.zoomies>0?0:i(this.wolle),this.wolle===0&&r({art:`entwirrt`,kart:this.nr})),t.drift&&!this.driftAlt&&!this.amBoden&&this.sprung&&this.luft<.3&&!this.trick&&(this.trick=!0,r({art:`kunststueck`,kart:this.nr})),this.driftAlt=t.drift,this.blase>0&&(this.blase=i(this.blase),this.blase===0&&r({art:`blaseweg`,kart:this.nr}));let{gas:o,bremse:s,lenk:c}=t;if(this.schleuder>0){this.schleuder=i(this.schleuder);let t=1-this.schleuder/this.schleuderDauer;this.dreh=Math.PI*2*Math.round(this.schleuderDauer*1.6)*(1-(1-t)**2.2)*(this.nr%2?1:-1),s=c=o=0,this.schleuder===0&&(this.dreh=0),this.v*=Math.exp(-e*1.9)}this.rutsch>0&&(c=c*.25+this.rutschSeite*Math.sin(this.rutsch*7)*.8,o*=.6),this.gasIst=o,this.bremseIst=s;let l=Math.abs(c)>Math.abs(this.lenk)?9:12;this.lenk+=W(c-this.lenk,-l*e,l*e);let u=this.v>9&&this.schleuder<=0;if(t.drift&&!this.driftWarte&&this.drift===0&&u&&this.amBoden&&Math.abs(this.lenk)>.25&&(this.drift=Math.sign(this.lenk),this.driftZeit=0,this.driftStufe=0,this.vy=2.1,this.amBoden=!1,r({art:`huepfer`,kart:this.nr})),this.drift!==0){if(!t.drift||!u||this.v<8)this.driftStufe>0&&this.schleuder<=0&&(this.gibTurbo(fl[this.driftStufe],.24+this.driftStufe*.03),r({art:`turbo`,kart:this.nr,wert:this.driftStufe})),this.drift=0,this.driftStufe=0,this.driftZeit=0;else if(this.amBoden){let t=this.lenk*this.drift;this.driftZeit+=e/(this.daten.eigen.funken??1)*(.85+.3*W(t,-.5,1));let n=this.driftZeit>pl[2]?3:this.driftZeit>pl[1]?2:+(this.driftZeit>pl[0]);this.driftStufe=Math.max(this.driftStufe,Math.min(n,this.maxStufe))}}let d=this.drift===0?0:this.drift*(.42+.16*this.lenk*this.drift);this.quer+=(d-this.quer)*(1-Math.exp(-e*(this.drift?9:7)));let f=H(0,7,Math.abs(this.v))*(1-.3*H(14,36,this.v)),p;p=this.drift===0?this.lenk*this.wende*f*(this.v<-.5?-1:1):this.drift*(.44+.5*this.lenk*this.drift)*this.wende*.9,this.amBoden||(p*=.45),this.w-=p*e;let m=this.hoechst();if(s>.05&&this.v>.3)this.v-=s*27*e;else if(s>.05)this.v=Math.max(-7,this.v-s*9*e);else if(o>.02){if(this.v<m){let t=this.turbo>0||this.zoomies>0?3:1;this.v=Math.min(m,this.v+this.beschl*t*o*Math.max(.09,1-(Math.max(0,this.v)/m)**1.7)*e)}}else this.v-=W(this.v,-1,1)*5.5*e;this.v>m&&(this.v+=(m-this.v)*(1-Math.exp(-e*(this.amBoden&&this.ort.boden===`neben`?3.2:1.7)))),this.v-=Math.abs(this.lenk)*(this.drift?.6:1.7)*H(10,24,this.v)*e,this.ax=(this.v-a)/e;let h=Math.exp(-e*5);this.sx*=h,this.sz*=h,this.x+=(Math.sin(this.w)*this.v+this.sx)*e,this.z+=(Math.cos(this.w)*this.v+this.sz)*e;let g=this.ort,_=n.orte(this.x,this.z,g);if(_.raus>-this.radius*.7&&!_.leer&&_.raus>-.9){let e=_.raus+this.radius*.7,t=-Math.sign(_.q),i=Math.cos(_.w)*t,a=-Math.sin(_.w)*t;if(!(_.bahn===1&&(_.i<=1||_.i>=n.ast.n-2))){this.x+=i*Math.min(e,1.2),this.z+=a*Math.min(e,1.2);let t=-(Math.sin(this.w)*i+Math.cos(this.w)*a)*this.v;if(t>.4){let e=Math.min(9,t*.75+1.5);this.sx+=i*e,this.sz+=a*e,this.v*=1-W(t/34,.02,.5);let n=Math.abs(ma(this.w,_.w))<Math.PI/2?_.w:_.w+Math.PI;this.w+=ma(n,this.w)*.35,t>3&&r({art:`bande`,kart:this.nr,wert:t}),t>7&&(this.drift=0,this.driftZeit=0,this.driftStufe=0)}_=n.orte(this.x,this.z,g)}}this.ort=_;let v=_.y;if(this.amBoden){let t=(v-this.y)/e;this.y-v>.12&&this.v>6?(this.amBoden=!1,this.luft=0,this.vy=Math.max(this.vy,W(this.vyBoden,-4,9)*(this.vyBoden>2.2?this.daten.eigen.sprungweite??1:1)),this.sprung=this.vyBoden>2.2,this.vyBoden>2.2&&r({art:`absprung`,kart:this.nr,wert:this.vyBoden})):(this.y=v,this.vyBoden=this.vyBoden*.6+W(t,-12,12)*.4)}if(!this.amBoden&&(this.luft+=e,this.vy-=24*e,this.y+=this.vy*e,this.y<=v)){let e=-this.vy;this.y=v,this.amBoden=!0,this.vy=0,this.vyBoden=0,this.luft>.3&&(r({art:`landung`,kart:this.nr,wert:e}),this.luft>(this.daten.eigen.landung??.55)&&this.schleuder<=0&&(this.gibTurbo((this.trick?1.15:.55)+(this.daten.eigen.sprungschub??0),this.trick?.3:.24),r({art:`turbo`,kart:this.nr,wert:1}))),this.luft=0,this.trick=!1,this.sprung=!1}}vyBoden=0;sprung=!1},hl=class e{kart;rnd;versatz=0;versatzZiel=0;wechsel=0;warte=0;driftWill=0;driftBis=0;driftPause=0;koennen;abk=!1;abkGeprueft=!1;zoegern;constructor(e,t,n){this.kart=e,this.rnd=t,this.koennen=rc[n].koennen+(t()-.5)*.16,this.zoegern=rc[n].zoegern}static lenkeZu(e,t,n){let r=Math.atan2(t-e.x,n-e.z);return W(-ma(r,e.w)*2.9,-1,1)}steuere(t,n){let r=this.kart,i=n.strecke,a={gas:1,bremse:0,lenk:0,drift:!1,extra:!1,zurueck:!1},o=r.ort.s,s=i.laenge;this.wechsel-=t,this.wechsel<=0&&(this.wechsel=1.5+this.rnd()*3,this.versatzZiel=(this.rnd()-.5)*(1.4+(1-this.koennen)*5));let c=this.versatzZiel;for(let e of n.dinge){if(e.art!==`haeufchen`&&e.art!==`napf`)continue;let t=((e.s-o)%s+s)%s;t>2&&t<22&&Math.abs(e.q-r.ort.q)<2&&this.koennen>.3&&(c+=e.q>r.ort.q?-2.6:2.6)}for(let e of i.flecken){let t=((e.s-o)%s+s)%s;t>1&&t<24&&Math.abs(e.q-r.ort.q)<e.breite+1.2&&this.koennen>.3&&(c+=e.q>r.ort.q?-2.4:2.4)}for(let e of n.karts){if(e===r||e.storch>0)continue;let t=((e.ort.s-o)%s+s)%s;t>.5&&t<9&&Math.abs(e.ort.q-r.ort.q)<1.6&&e.v<r.v+1&&(c+=e.ort.q>r.ort.q?-1.9:1.9)}if(!r.extra&&r.auslosen<=0){let e=34;for(let t of n.kisten){let n=((t.s-o)%s+s)%s;t.weg<=0&&n>3&&n<e&&Math.abs(t.q-r.ort.q)<3.4&&(e=n,c=t.q-i.linieAn(t.s))}}this.versatz+=W(c-this.versatz,-4.5*t,4.5*t);let l=o+(5.5+r.v*.42),u=i.haupt,d=i.mische(u,u.halb,l)-1.25,f=W(i.linieAn(l)+this.versatz-this.driftWill*.9,-d,d);for(let e of i.schanzen)l>e.s-14&&l<e.s+e.laenge+12&&(f=W(f,-1.7,1.7));let p=i.punkt(l,f);if(o>i.astVon-25&&o<i.astVon-5?this.abkGeprueft||(this.abkGeprueft=!0,this.abk=((i.plan.abkuerzung.tempo??.78)>=.9||r.turbo>.4||r.zoomies>1.5||r.extra===`knochen`)&&this.rnd()<this.koennen*.85):(o>i.astBis+5||o<i.astVon-30)&&(this.abkGeprueft=!1,this.abk=!1),r.ort.bahn===0&&o>i.astVon+16&&o<i.astBis&&(this.abk=!1),r.ort.bahn===1||this.abk&&o>i.astVon-14&&o<i.astBis-12){let e=i.naechste(i.ast,r.x,r.z),t=Math.min(i.ast.laenge,e.s+7+r.v*.2);t<i.ast.laenge-1?p={x:i.mische(i.ast,i.ast.x,t),z:i.mische(i.ast,i.ast.z,t)}:(l=i.astBis+9,p=i.punkt(l,i.linieAn(l)*.5)),a.extra=r.extra===`knochen`&&r.ort.bahn===1}a.lenk=e.lenkeZu(r,p.x,p.z);let m=0,h=0,g=Math.sign(i.kruemmung(o+9));for(let e=4;e<60;e+=4){let t=i.kruemmung(o+e);if(e<28&&(m=Math.max(m,Math.abs(t))),Math.sign(t)===g&&Math.abs(t)>.0085)h+=4;else if(e>12)break}if(this.driftWill===0)this.driftPause-=t,this.driftPause<=0&&Math.sign(i.kruemmung(o+4))===g&&m>.0125&&h>26&&r.v>15&&r.amBoden&&r.ort.bahn===0&&Math.abs(i.kruemmung(o+5))>.0085&&this.rnd()<this.koennen*t*14&&(this.driftWill=-g,this.driftBis=4);else{this.driftBis-=t;let e=-i.kruemmung(o+7)*this.driftWill,n=Math.abs(r.ort.q)-d;!(4-this.driftBis<.8)&&e<(r.driftStufe?.005:.001)||this.driftBis<0||n>2.1||r.schleuder>0||r.driftStufe>=2&&this.rnd()<t*.9||r.driftStufe===3?(this.driftWill=0,this.driftPause=.9):(a.drift=!0,a.lenk=r.drift===0?this.driftWill*Math.max(.4,Math.abs(a.lenk)):W(a.lenk*1.5+this.driftWill*.1,-1,1))}if(m>.045&&r.v>23&&!a.drift&&(a.gas=.35),Math.abs(ma(r.w,r.ort.w))>1.9&&(a.lenk=Math.sign(a.lenk||1),r.haengt>.8&&(a.gas=0,a.bremse=1,a.lenk*=-1)),r.extra&&r.auslosen<=0){if(this.warte-=t,this.warte<=0){let e=n.karts.find(e=>e.platz===r.platz-1),t=n.karts.find(e=>e.platz===r.platz+1),s=e=>e?Math.abs(e.weg-r.weg):999,c=Math.abs(i.kruemmung(o+10))<.012,l=n.dinge.some(e=>!e.weg&&(e.ziel===r.nr||e.art===`ball`)&&e.von!==r.nr&&e.art!==`haeufchen`&&e.art!==`napf`&&Math.hypot(e.x-r.x,e.z-r.z)<16),u=n.karts.filter(e=>e!==r&&Math.hypot(e.x-r.x,e.z-r.z)<8).length;((r.extra===`blase`?l||this.koennen<.5:r.extra===`bellen`?l||u>1:r.extra===`dose`||r.extra===`roboter`||r.extra===`transporter`||(r.extra===`knochen`||r.extra===`zoomies`?c||r.ort.boden===`schotter`:r.extra===`haeufchen`||r.extra===`napf`?s(t)<26:r.extra===`ball`?s(e)<24&&c:r.extra!==`frisbee`&&r.extra!==`wolle`||s(e)<70))||this.warte<-9)&&(a.extra=!0,r.anzahl>1&&(this.warte=1.2+this.rnd()*this.zoegern))}}else this.warte=.6+(.4+this.rnd())*this.zoegern;return a}},gl={laenge:3.4,breite:2.6};function _l(e,t,n,r){let i=e.length,a=n=>t?e[(n%i+i)%i]:e[W(n,0,i-1)],o=[],s=[],c=t?i:i-1;for(let e=0;e<c;e++){let r=[a(e-1),a(e),a(e+1),a(e+2)].map(e=>[e[0],e[1],e[2],e[3]??n]);!t&&e===0&&(r[0]=r[1].map((e,t)=>2*e-r[2][t])),!t&&e===c-1&&(r[3]=r[2].map((e,t)=>2*e-r[1][t]));let i=(e,t)=>(Math.hypot(e[0]-t[0],e[1]-t[1])||.001)**.5,l=i(r[0],r[1]),u=l+i(r[1],r[2]),d=u+i(r[2],r[3]);s.push(o.length);for(let e=0;e<80;e++){let t=l+(u-l)*e/80,n=(e,n,r,i)=>e.map((e,a)=>(e*(i-t)+n[a]*(t-r))/(i-r)),i=n(r[0],r[1],0,l),a=n(r[1],r[2],l,u),s=n(r[2],r[3],u,d);o.push(n(n(i,a,0,u),n(a,s,l,d),l,u))}}if(!t){s.push(o.length);let e=a(i-1);o.push([e[0],e[1],e[2],e[3]??n])}let l=o.length,u=[0];for(let e=1;e<=(t?l:l-1);e++){let t=o[e-1],n=o[e%l];u.push(u[e-1]+Math.hypot(t[0]-n[0],t[1]-n[1]))}let d=u[u.length-1],f=Math.round(d/r),p=()=>new Float32Array(t?f:f+1),m={n:t?f:f+1,laenge:d,schritt:d/f,x:p(),y:p(),z:p(),w:p(),k:p(),halb:p(),neig:p()},h=0;for(let e=0;e<m.n;e++){let t=e*m.schritt;for(;h<u.length-2&&u[h+1]<t;)h++;let n=(t-u[h])/Math.max(1e-6,u[h+1]-u[h]),r=o[h%l],i=o[(h+1)%l];m.x[e]=r[0]+(i[0]-r[0])*n,m.z[e]=r[1]+(i[1]-r[1])*n,m.y[e]=r[2]+(i[2]-r[2])*n,m.halb[e]=r[3]+(i[3]-r[3])*n}let g=e=>t?(e%m.n+m.n)%m.n:W(e,0,m.n-1);for(let e=0;e<60;e++){let e=m.y.slice();for(let n=0;n<m.n;n++)(t||n>0&&n<m.n-1)&&(m.y[n]=(e[g(n-1)]+2*e[n]+e[g(n+1)])/4)}for(let e=0;e<m.n;e++)m.w[e]=Math.atan2(m.x[g(e+1)]-m.x[g(e-1)],m.z[g(e+1)]-m.z[g(e-1)]);for(let e=0;e<m.n;e++)m.k[e]=ma(m.w[g(e+2)],m.w[g(e-2)])/(4*m.schritt);for(let e=0;e<6;e++){let e=m.k.slice();for(let t=0;t<m.n;t++)m.k[t]=(e[g(t-1)]+2*e[t]+e[g(t+1)])/4}return{bahn:m,anPunkt:s.map(e=>u[e])}}var eu=class{plan;haupt;ast;laenge;rand;schanzen;abgrund;turbofelder;flecken;linie;astVon;astBis;constructor(e){let t=e.massstab,n=this.plan={...e,punkte:e.punkte.map(([e,n,r,i])=>[e*t,n*t,r,i]),abkuerzung:{...e.abkuerzung,punkte:e.abkuerzung.punkte.map(([e,n,r])=>[e*t,n*t,r])}},{bahn:r,anPunkt:i}=_l(n.punkte,!0,4.9,1);this.haupt=r,this.laenge=r.laenge,this.rand=n.rand;let a=e=>{let t=Math.floor(e)%i.length,n=i[t];return n+((t+1<i.length?i[t+1]:this.laenge)-n)*(e-Math.floor(e))};for(let e of n.ueberhoehung){let t=a(e.von),n=a(e.bis);for(let i=0;i<r.n;i++){let a=i*r.schritt,o=Math.min(W((a-t)/22,0,1),W((n-a)/22,0,1));r.neig[i]=r.neig[i]+Math.tan(e.grad*Math.PI/180)*o*o*(3-2*o)}}this.schanzen=n.schanzen.map(e=>({s:a(e.bei),laenge:e.laenge,hoehe:e.hoehe,breite:e.breite})),this.turbofelder=n.turbofelder.map(e=>({s:e.bei*this.laenge,q:e.q})),this.flecken=(n.flecken??[]).map(e=>({s:e.bei*this.laenge,q:e.q,laenge:e.laenge,breite:e.breite,art:e.art})),this.abgrund=n.abgrund.map(e=>({von:a(e.von),bis:a(e.bis),seite:e.seite})),this.ast=_l(n.abkuerzung.punkte,!1,n.abkuerzung.halb,1).bahn;let o=this.ast.n-1;this.astVon=this.naechste(r,this.ast.x[0],this.ast.z[0]).s,this.astBis=this.naechste(r,this.ast.x[o],this.ast.z[o]).s;let s=this.hoeheHaupt(this.astVon,0),c=this.hoeheHaupt(this.astBis,0),l=s-this.ast.y[0],u=c-this.ast.y[o];for(let e=0;e<=o;e++){let t=e/o;this.ast.y[e]=this.ast.y[e]+l*(1-t)**3+u*t**3}this.linie=this.baueLinie()}naechste(e,t,n,r=-1,i=14){let a=0,o=1/0,s=e===this.haupt,c=r=>{let i=t-e.x[r],s=n-e.z[r],c=i*i+s*s;c<o&&(o=c,a=r)};if(r>=0)for(let t=-i;t<=i;t++){let n=r+t;s?c((n%e.n+e.n)%e.n):n>=0&&n<e.n&&c(n)}else for(let t=0;t<e.n;t++)c(t);let l=e.w[a],u=t-e.x[a],d=n-e.z[a],f=u*Math.sin(l)+d*Math.cos(l);return{i:a,s:a*e.schritt+W(f,-e.schritt,e.schritt),q:u*Math.cos(l)-d*Math.sin(l),d2:o}}anteil(e,t){let n=t/e.schritt;if(e===this.haupt){n=(n%e.n+e.n)%e.n;let t=Math.floor(n)%e.n;return[t,(t+1)%e.n,n-Math.floor(n)]}n=W(n,0,e.n-1);let r=Math.min(e.n-2,Math.floor(n));return[r,r+1,n-r]}mische(e,t,n){let[r,i,a]=this.anteil(e,n);return t[r]+(t[i]-t[r])*a}schanzeAn(e,t){for(let n of this.schanzen){let r=e-n.s;if(r>=0&&r<=n.laenge&&Math.abs(t)<n.breite){let e=r/n.laenge;return n.hoehe*e*e*(1.6-.6*e)}}return 0}hoeheHaupt(e,t){let n=this.haupt,r=this.mische(n,n.halb,e)+1.5;return this.mische(n,n.y,e)+W(t,-r,r)*this.mische(n,n.neig,e)}abschnitt(e){let t=(e/this.laenge%1+1)%1;for(let e of this.plan.abschnitte)if(e.von<=e.bis?t>=e.von&&t<e.bis:t>=e.von||t<e.bis)return e.art;return``}istAbgrund(e,t){for(let n of this.abgrund)if(e>n.von&&e<n.bis&&t*n.seite>0)return!0;return!1}orte(e,t,n){let r=this.haupt,i=this.ast,a=this.naechste(r,e,t,n&&n.bahn===0?n.i:n?Math.round(n.s/r.schritt):-1,n?n.bahn===1?60:16:0),o=this.mische(r,r.halb,a.s),s=Math.abs(a.q)-(o+this.rand);if(!n||a.s>this.astVon-30&&a.s<this.astBis+30){let r=this.naechste(i,e,t),c=this.plan.abkuerzung.halb,l=Math.abs(r.q)<c&&r.d2<(c+1.5)*(c+1.5)?Math.abs(r.q)-c:Math.sqrt(r.d2)-c;if(Math.abs(a.q)>o+.6&&l<s&&(l<=0||n?.bahn===1)){let e=r.s/i.laenge;return{bahn:1,i:r.i,s:this.astVon+(this.astBis-this.astVon)*e,q:r.q,y:this.mische(i,i.y,r.s),boden:this.plan.abkuerzung.boden??`schotter`,tempo:this.plan.abkuerzung.tempo??.78,raus:l,leer:!1,w:i.w[r.i]}}}let c=Math.abs(a.q),l=this.schanzeAn(a.s,a.q),u=this.istAbgrund(a.s,a.q),d=u&&c>o+1,f=l>0?`schanze`:c<o-.55?`asphalt`:c<o+.25?`randstein`:`neben`,p=f===`asphalt`&&this.fleckAn(a.s,a.q)?.art===`schotter`;return{bahn:0,i:a.i,s:a.s,q:a.q,y:this.hoeheHaupt(a.s,a.q)+l-(d?40:0),boden:p?`schotter`:f,tempo:p?.8:1,raus:u?-1:s,leer:d,w:this.mischeWinkel(a.s)}}fleckAn(e,t){for(let n of this.flecken){let r=(e-n.s)/n.laenge,i=(t-n.q)/n.breite;if(r*r+i*i<1)return n}}mischeWinkel(e){let[t,n,r]=this.anteil(this.haupt,e);return this.haupt.w[t]+ma(this.haupt.w[n],this.haupt.w[t])*r}punkt(e,t){let n=this.haupt,r=this.mischeWinkel(e);return{x:this.mische(n,n.x,e)+Math.cos(r)*t,z:this.mische(n,n.z,e)-Math.sin(r)*t,y:this.hoeheHaupt(e,t),w:r}}linieAn(e){return this.mische(this.haupt,this.linie,e)}kruemmung(e){return this.mische(this.haupt,this.haupt.k,e)}baueLinie(){let e=this.haupt,t=Math.floor(e.n/5),n=new Float32Array(t),r=(t,n)=>e.x[t*5]+Math.cos(e.w[t*5])*n,i=(t,n)=>e.z[t*5]-Math.sin(e.w[t*5])*n;for(let a=0;a<700;a++)for(let a=0;a<t;a++){let o=(a-1+t)%t,s=(a+1)%t,c=(r(o,n[o])+r(s,n[s]))/2,l=(i(o,n[o])+i(s,n[s]))/2,u=e.w[a*5],d=(c-e.x[a*5])*Math.cos(u)-(l-e.z[a*5])*Math.sin(u),f=e.halb[a*5]-1.7;n[a]=W(n[a]+(d-n[a])*.9,-f,f)}let a=new Float32Array(e.n);for(let r=0;r<e.n;r++){let e=r/5%t,i=Math.floor(e)%t;a[r]=n[i]+(n[(i+1)%t]-n[i])*(e-Math.floor(e))}return a}},tu=1/120,nu=class{strecke;wahl;karts;feld;piloten;kisten=[];futter=[];dinge=[];turbofelder;turboZeit;phase=`warten`;zeit=0;countdown=3.99;ereignisse=[];reihenfolge=[];rnd;naechsteId=1;altExtra=!1;altPlatz;gasSeit=-1;letzteZahl=4;stufe;wunsch;constructor(e,t){this.strecke=e,this.wahl=t,this.rnd=ta(t.saat),this.stufe=rc[t.stufe],this.feld=[t.spieler,...t.allein?[]:t.gegner??this.lose()],this.karts=this.feld.map((e,t)=>new ml(t,un[e]));let n=[0,1,2,3,4,6,7];this.karts.filter(e=>e.nr!==0).sort(()=>this.rnd()-.5).forEach((e,t)=>this.aufstellen(e,n[t])),this.aufstellen(this.karts[0],t.allein?0:5);let r=ta(t.rangSaat??t.saat+7),i=this.karts.map(()=>r()+this.rnd()*.45),a=this.karts.slice(1).map(e=>e.nr).sort((e,t)=>i[e]-i[t]);this.wunsch=this.karts.map(e=>e.nr?this.stufe.wunsch[a.indexOf(e.nr)]:0);for(let e of this.karts)e.storchGesamt=this.stufe.storchDauer*(e.daten.eigen.storch??1);t.lenkhilfe&&(this.karts[0].maxStufe=2),this.piloten=this.karts.map(e=>new hl(e,this.rnd,t.stufe)),this.baueKisten(),this.turbofelder=e.turbofelder,this.turboZeit=this.karts.map(()=>0),this.ordne(),this.altPlatz=this.karts.map(e=>e.platz)}get spieler(){return this.karts[0]}lose(){let e=un.map((e,t)=>t).filter(e=>e!==this.wahl.spieler);for(let t=e.length-1;t>0;t--){let n=Math.floor(this.rnd()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e.slice(0,7)}aufstellen(e,t){let n=this.strecke.laenge-5-t*3.1;e.setze(this.strecke,n,t%2?-2.1:2.1),e.runde=-1,e.weg=n-this.strecke.laenge}baueKisten(){let e=this.strecke.laenge;if(!this.wahl.allein)for(let t of this.strecke.plan.kisten??[.115,.33,.565,.8]){let n=t*e,r=this.strecke.mische(this.strecke.haupt,this.strecke.haupt.halb,n)-1.7;for(let e of[-r,-r*.34,r*.34,r]){let t=this.strecke.punkt(n,e);this.kisten.push({s:n,q:e,x:t.x,y:t.y+.95,z:t.z,weg:0})}}for(let[t,n,r,i]of[[.055,6,-2.4,0],[.19,7,2.5,-.7],[.27,6,1.8,.2],[.42,6,-1.8,.5],[.5,5,0,0],[.64,7,-2.6,.75],[.72,6,2,0],[.88,7,2.4,-.75],[.95,5,-1,0]])for(let a=0;a<n;a++){let n=t*e+a*2.6,o=W(r+i*a,-3.4,3.4),s=this.strecke.punkt(n,o);this.futter.push({x:s.x,y:s.y+.45,z:s.z,s:n,weg:0})}}melde=e=>{this.ereignisse.length<400&&this.ereignisse.push(e)};starteCountdown(){this.phase=`countdown`,this.countdown=3.99,this.letzteZahl=4}schritt(e){let t=tu;if(this.phase===`warten`){for(let e of this.karts)e.merke();return}if(this.phase===`countdown`){this.countdown-=t;let n=Math.ceil(this.countdown-.99);n!==this.letzteZahl&&n>=0&&(this.letzteZahl=n,this.melde({art:`countdown`,kart:0,wert:n})),e.gas>.5?this.gasSeit<0&&(this.gasSeit=this.countdown):this.gasSeit=-1;for(let t of this.karts)t.merke(),t.gasIst=t===this.spieler&&!this.wahl.autopilot?e.gas:+(this.countdown<1.9-t.nr*.05),t.lenk+=((t===this.spieler?e.lenk:0)-t.lenk)*.08;if(this.countdown<=.99){this.phase=`rennen`;for(let e of this.karts){let t=e===this.spieler&&!this.wahl.autopilot?this.gasSeit-.99:.3+this.rnd()*1.9;t>.05&&t<.9*(e.daten.eigen.start??1)?(e.gibTurbo(1,.3),e.v=9,this.melde({art:`startturbo`,kart:e.nr})):t>=2.2&&e===this.spieler&&(e.rutsch=.7,this.melde({art:`fehlstart`,kart:e.nr}))}}return}this.zeit+=t;let n=this.spieler,r=this.stufe;for(let e of this.karts)if(e===n){let t=this.reihenfolge.find(e=>!e.fertig)??e;e.faktor=r.tempo*(1+W((t.weg-e.weg-25)/900,0,r.rueckenwind))}else{let t=n.fertig?0:e.weg-n.weg-this.wunsch[e.nr],i=r.gegner*(1+(this.wahl.gegnerTempo??0)+W(-t/260,-r.bremst,r.zulegen));e.faktor=r.tempo*Math.min(ic,i)}for(let r of this.karts){let i;if(r===n&&!r.fertig&&!this.wahl.autopilot){if(i={...e},this.wahl.autoDrift){let e=this.piloten[0].steuere(t,this);e.drift&&Math.sign(e.lenk)===Math.sign(i.lenk||e.lenk)&&(i.drift=!0,r.drift||(i.lenk=W(i.lenk+e.lenk*.6,-1,1)))}this.wahl.lenkhilfe&&r.v>6&&this.hilf(r,i)}else i=this.piloten[r.nr].steuere(t,this),r.fertig&&(i.gas=.62,i.extra=!1,i.drift=!1);this.einKart(r,i,t)}this.altExtra=e.extra,this.rempeln(),this.sammeln(t),this.turboFelder(t),this.dingeWeiter(t),this.windschatten(t),this.ordne();for(let e of this.karts){let t=this.altPlatz[e.nr];e.platz<t&&this.zeit>2&&this.melde({art:`ueberholt`,kart:e.nr}),e.platz>t&&this.zeit>2&&this.melde({art:`ueberholtworden`,kart:e.nr}),this.altPlatz[e.nr]=e.platz}this.phase===`rennen`&&(n.fertig||this.wahl.autopilot)&&(this.karts.every(e=>e.fertig)||n.fertig&&this.zeit>n.endzeit+25)&&(this.phase=`ende`)}hilf(e,t){let n=this.strecke;if(e.ort.bahn===1)return;let r=e.ort.s+6+e.v*.42,i=n.mische(n.haupt,n.haupt.halb,r),a=n.punkt(r,W(e.ort.q*.85,-i*.7,i*.7)),o=hl.lenkeZu(e,a.x,a.z),s=W((Math.abs(e.ort.q)-i*.45)/(i*.5),0,1),c=n.istAbgrund(r,1)?1:n.istAbgrund(r,-1)?-1:0;if(c&&e.ort.q*c>-i*.2){let a=n.punkt(r,-c*i*.3);t.lenk=W(t.lenk*.35+hl.lenkeZu(e,a.x,a.z)*.9,-1,1);return}let l=(.3+.35*(1-this.wahl.stufe/2)+.4*s)*(e.drift?.45:1);t.lenk=W(t.lenk*(1-l*.45)+o*l,-1,1)}einKart(e,t,n){let r=this.strecke,i=e.ort.s;if(e.auslosen>0&&(e.auslosen-=n,e.auslosen<=0)){e.auslosen=0;let t=this.reihenfolge.find(e=>!e.fertig)??e,n=mo(t.weg-e.weg,e.platz,this.karts.length,this.rnd(),this.dinge.some(e=>e.art===`roboter`));e.extra=n.extra,e.anzahl=n.anzahl}e.storch>0?this.storchFlug(e,n):e.transporter>0?this.huckepack(e,n):((e===this.spieler&&!this.wahl.autopilot?t.extra&&!this.altExtra:t.extra)&&e.extra&&e.auslosen<=0&&!e.hilflos&&!e.fertig&&this.setzeEin(e),e.schritt(n,t,r,this.melde),e.amBoden&&e.ort.bahn===0&&e.rutsch<=0&&!e.geschuetzt&&e.v>8&&r.flecken.length&&r.fleckAn(e.ort.s,e.ort.q)?.art===`pfuetze`&&(e.rutsch=.75*(e.daten.eigen.rutsch??1),e.rutschSeite=this.rnd()<.5?-1:1,e.v*=.94,this.melde({art:`pfuetze`,kart:e.nr})),e.haengt=Math.abs(e.v)<1.6&&e.gasIst+e.bremseIst>.3&&e.schleuder<=0?e.haengt+n:Math.max(0,e.haengt-n*2),(e.ort.leer&&e.y<r.hoeheHaupt(e.ort.s,0)-5||e.haengt>2.4||t.zurueck&&e.storch<=0||e.ort.raus>6)&&this.rufeStorch(e));let a=e.ort.s-i;if(a<-r.laenge/2?e.runde++:a>r.laenge/2&&e.runde--,e.weg=e.runde*r.laenge+e.ort.s,!e.fertig&&e.runde>e.rundenzeiten.length){let t=e.rundenzeiten.reduce((e,t)=>e+t,0);e.rundenzeiten.push(this.zeit-t),e.runde>=this.wahl.runden?(e.fertig=!0,e.endzeit=this.zeit,this.melde({art:`ziel`,kart:e.nr,wert:e.platz})):this.melde({art:`runde`,kart:e.nr,wert:e.runde})}}rufeStorch(e){if(!(e.storch>0)){e.storch=e.storchGesamt,e.storchZiel=W(e.ort.s,0,this.strecke.laenge-1)+this.stufe.storchVor,e.storchZiel=Math.min(e.storchZiel,this.strecke.laenge-6);for(let t of this.strecke.schanzen)e.storchZiel+4>t.s-12&&e.storchZiel+4<t.s+t.laenge&&(e.storchZiel=t.s+t.laenge+6);e.wolle=0,e.drift=0,e.driftStufe=0,e.driftZeit=0,e.turbo=0,e.schleuder=0,e.dreh=0,e.haengt=0,e.v=0,e.sx=e.sz=0,this.melde({art:`storch`,kart:e.nr})}}storchFlug(e,t){e.merke();let n=e.storchGesamt,r=e.storch;e.storch=Math.max(0,e.storch-t);let i=1-e.storch/n,a=this.strecke,o=a.punkt(e.storchZiel+4,W(a.linieAn(e.storchZiel+4),-2,2));if(r>n*.72)e.vy=0,e.storch<=n*.72&&(e.x=o.x,e.z=o.z,e.w=o.w,e.y=o.y+7,e.merke(),e.ort=a.orte(o.x,o.z));else{let t=W((i-.28)/.6,0,1);e.x=o.x,e.z=o.z,e.w=o.w,e.y=o.y+7*(1-t)**1.6}e.lenk*=.9,e.quer=0,e.storch===0&&(e.y=o.y,e.vy=0,e.amBoden=!0,e.schutz=1.6,e.ort=a.orte(e.x,e.z),this.melde({art:`storchab`,kart:e.nr}))}huckepack(e,t){let n=this.strecke;e.merke(),e.transporter=Math.max(0,e.transporter-t),e.v+=(36-e.v)*(1-Math.exp(-t*3));let r=e.ort.s+e.v*t,i=1-Math.exp(-t*2.5),a=e.ort.bahn===0?e.ort.q+(n.linieAn(r)*.8-e.ort.q)*i:0,o=n.punkt(r,a);e.x=o.x,e.z=o.z,e.y=o.y,e.lenk=W(-n.kruemmung(r+5)*22,-1,1),e.w=o.w,e.quer*=.9,e.ort=n.orte(o.x,o.z,{...e.ort,bahn:0,s:r%n.laenge}),e.y=e.ort.y,e.amBoden=!0;for(let t of this.karts)t!==e&&!t.geschuetzt&&Math.hypot(t.x-e.x,t.z-e.z)<1.9&&(t.sx+=Math.cos(e.w)*(t.ort.q>e.ort.q?7:-7),t.sz-=Math.sin(e.w)*(t.ort.q>e.ort.q?7:-7));(e.platz<=e.transporterZiel&&e.transporter<4||e.transporter===0||e.fertig)&&(e.transporter=0,e.schutz=1.4,e.vy=4.5,e.amBoden=!1,e.gibTurbo(.8,.2),this.melde({art:`transporterab`,kart:e.nr}))}setzeEin(e,t=e.extra){t===e.extra&&--e.anzahl>0||(e.extra=null,e.anzahl=0);let n=mr,r=Math.sin(e.w),i=Math.cos(e.w),a=(t,n,a)=>{let o=e.x+r*n,s=e.z+i*n,c=this.strecke.orte(o,s,e.ort),l={id:this.naechsteId++,art:t,von:e.nr,x:o,y:c.y,z:s,vx:r*a,vz:i*a,s:c.s,q:c.q,t:0,ziel:-1,weg:!1,ort:c,stufe:0,zielQ:0};return this.dinge.push(l),l};switch(t){case`knochen`:e.gibTurbo(n.knochen.dauer,n.knochen.kraft),this.melde({art:`turbo`,kart:e.nr,wert:4});break;case`haeufchen`:a(`haeufchen`,-1.9,0),this.melde({art:`ablegen`,kart:e.nr,was:t});break;case`napf`:a(`napf`,-2.8,0),this.melde({art:`ablegen`,kart:e.nr,was:t});break;case`ball`:a(`ball`,1.7,Math.max(20,e.v)+13),this.melde({art:`werfen`,kart:e.nr,was:t});break;case`frisbee`:{let n=a(`frisbee`,1.7,Math.max(20,e.v)+9);n.ziel=this.karts.find(t=>t.platz===e.platz-1)?.nr??-1,this.melde({art:`werfen`,kart:e.nr,was:t});break}case`wolle`:{let n=a(`wolle`,1.7,Math.max(18,e.v)+8);n.ziel=this.karts.find(t=>t.platz===e.platz-1)?.nr??-1,this.melde({art:`werfen`,kart:e.nr,was:t});break}case`roboter`:{let n=a(`roboter`,2.4,Math.max(24,e.v)+8);n.ziel=this.reihenfolge.find(t=>!t.fertig&&t!==e)?.nr??-1,this.melde({art:`ablegen`,kart:e.nr,was:t});break}case`dose`:e.futter=Math.min(cc.hoechst,e.futter+cc.dose),this.melde({art:`dose`,kart:e.nr});break;case`bellen`:this.belle(e);break;case`blase`:e.blase=n.blase.dauer,this.melde({art:`blase`,kart:e.nr});break;case`zoomies`:e.zoomies=n.zoomies.dauer,e.wolle=0,e.schleuder=0,e.dreh=0,this.melde({art:`zoomies`,kart:e.nr});break;case`transporter`:e.transporter=n.transporter.dauer,e.wolle=0,e.transporterZiel=Math.max(2,e.platz-n.transporter.plaetze),e.drift=0,this.melde({art:`transporter`,kart:e.nr})}}belle(e){let{weite:t,stoss:n}=mr.bellen;this.melde({art:`bellen`,kart:e.nr});for(let n of this.dinge){let r=n.x-e.x,i=n.z-e.z,a=Math.hypot(r,i);if(!(n.weg||a>t)){if(n.art===`ball`||n.art===`frisbee`||n.art===`wolle`){let t=Math.hypot(n.vx,n.vz)*.8;n.vx=r/(a||1)*t,n.vz=i/(a||1)*t,n.ziel=-1,n.von=e.nr,n.t=0}else n.weg=!0,this.melde({art:`puff`,kart:e.nr,x:n.x,y:n.y+.3,z:n.z,was:n.art})}}for(let r of this.karts){let i=r.x-e.x,a=r.z-e.z,o=Math.hypot(i,a)||1;if(r===e||o>t||r.geschuetzt||r.fertig)continue;if(r.blase>0){r.blase=0,r.schutz=.8,this.melde({art:`blaseweg`,kart:r.nr,wert:1});continue}let s=Math.sign(r.ort.q-e.ort.q)||(this.rnd()<.5?-1:1),c=n*(1.25-o/t)/Math.sqrt(.6+r.daten.gewicht*.8);r.sx+=Math.cos(r.ort.w)*s*c,r.sz-=Math.sin(r.ort.w)*s*c,r.v*=.82,r.drift=0,r.driftStufe=0,r.driftZeit=0,this.melde({art:`geschubst`,kart:r.nr})}}treffer(e,t,n){if(e.geschuetzt||e.fertig)return!1;if(e.blase>0)return e.blase=0,e.schutz=.8,this.melde({art:`blaseweg`,kart:e.nr,wert:1}),!0;e.triff(n);let r=e.daten.eigen.futterfest?0:Math.min(cc.verlust,e.futter);e.futter-=r;for(let t=0;t<r;t++){let t=this.rnd()*Math.PI*2;this.futter.push({x:e.x,y:e.y+.8,z:e.z,s:e.ort.s,weg:0,rollt:{vx:Math.sin(t)*5,vz:Math.cos(t)*5,vy:5+this.rnd()*2,t:0}})}return this.melde({art:`treffer`,kart:e.nr,durch:t}),!0}dingeWeiter(e){let t=this.strecke;for(let n of this.dinge){if(n.t+=e,n.art===`haeufchen`||n.art===`napf`){let e=n.art===`napf`?1.75:1.05;for(let t of this.karts)n.weg||t.nr===n.von&&n.t<1.2||!t.amBoden||t.storch>0||Math.hypot(t.x-n.x,t.z-n.z)>e||(n.art===`haeufchen`?(this.treffer(t,`haeufchen`,mr.haeufchen.schleudern)||t.zoomies>0)&&(n.weg=!0,this.melde({art:`puff`,kart:t.nr,x:n.x,y:n.y,z:n.z,was:`haeufchen`})):!t.geschuetzt&&t.rutsch<=0&&(t.blase>0?(t.blase=0,t.schutz=.8,this.melde({art:`blaseweg`,kart:t.nr,wert:1})):(t.rutsch=mr.napf.rutschen*(t.daten.eigen.rutsch??1),t.rutschSeite=this.rnd()<.5?-1:1,t.drift=0,t.driftStufe=0,t.v*=.86,this.melde({art:`rutschen`,kart:t.nr}))));n.t>(n.art===`napf`?22:60)&&(n.weg=!0);continue}if(n.art===`roboter`){this.rolleRoboter(n,e);continue}for(let e of this.dinge)!e.weg&&e.art===`haeufchen`&&e.t>.4&&Math.hypot(e.x-n.x,e.z-n.z)<1.1&&(e.weg=n.weg=!0,this.melde({art:`puff`,kart:-1,x:e.x,y:e.y,z:e.z,was:`haeufchen`}));if(n.weg)continue;if(n.art!==`ball`&&n.ziel>=0){let r=this.karts[n.ziel],i=Math.hypot(n.vx,n.vz),a=Math.hypot(r.x-n.x,r.z-n.z),o=r.x,s=r.z;if(a>13){let e=n.s+9,r=t.punkt(e,t.linieAn(e)*.6);o=r.x,s=r.z}let c=Math.atan2(o-n.x,s-n.z),l=Math.min(1,e*(a>13?7:12));n.vx+=(Math.sin(c)*i-n.vx)*l,n.vz+=(Math.cos(c)*i-n.vz)*l;let u=Math.hypot(n.vx,n.vz)||1,d=Math.max(i,r.v+(n.art===`wolle`?8:10));n.vx*=d/u,n.vz*=d/u}n.art!==`ball`&&n.t>9&&(n.weg=!0),n.x+=n.vx*e,n.z+=n.vz*e;let r=t.orte(n.x,n.z,n.ort);if(r.raus>-.3&&!r.leer){let e=-Math.sign(r.q),t=Math.cos(r.w)*e,i=-Math.sin(r.w)*e,a=n.vx*t+n.vz*i;a<0&&(n.vx-=2*a*t,n.vz-=2*a*i,n.ziel=n.art===`ball`?n.ziel-1:n.ziel,n.art===`ball`&&n.ziel<-7&&(n.weg=!0),this.melde({art:`puff`,kart:-1,x:n.x,y:n.y+.4,z:n.z,was:`blase`})),n.x+=t*.35,n.z+=i*.35}(r.leer||r.raus>3)&&(n.weg=!0),n.ort=r,n.s=r.s,n.q=r.q,n.y=r.y,n.art===`ball`&&n.t>6&&(n.weg=!0);for(let e of this.karts)n.weg||e.nr===n.von&&n.t<.5||e.storch>0||Math.hypot(e.x-n.x,e.z-n.z)<1.25&&Math.abs(e.y-n.y)<2&&(n.art===`wolle`?this.wickle(e):this.treffer(e,n.art,mr[n.art].schleudern),n.weg=!0,this.melde({art:`puff`,kart:e.nr,x:n.x,y:n.y+.5,z:n.z,was:n.art}))}for(let e=this.dinge.length-1;e>=0;e--)this.dinge[e].weg&&this.dinge.splice(e,1)}wickle(e){e.geschuetzt||e.fertig||(e.blase>0?(e.blase=0,e.schutz=.8,this.melde({art:`blaseweg`,kart:e.nr,wert:1})):(e.wolle=mr.wolle.dauer*(e.daten.eigen.treffer??1),e.turbo=0,e.drift=0,e.driftStufe=0,e.driftZeit=0,this.melde({art:`umwickelt`,kart:e.nr})))}rolleRoboter(e,t){let n=this.strecke,r=n.laenge,i=mr.roboter,a=this.reihenfolge.find(t=>!t.fertig&&t.nr!==e.von);e.stufe===0&&a&&(e.ziel=a.nr);let o=this.karts[e.ziel];if(!o||e.t>i.dauer||o.fertig){e.weg=!0,this.melde({art:`puff`,kart:-1,x:e.x,y:e.y+.3,z:e.z,was:`roboter`});return}let s=(o.ort.s-e.s+r*1.5)%r-r/2,c=Math.hypot(e.vx,e.vz);if(e.stufe===0)c+=(W(Math.max(o.v+9,34),0,46)-c)*Math.min(1,t*2),e.zielQ=s<45?o.ort.q:n.linieAn(e.s+6)*.8,s>0&&s<i.zielt&&o.ort.bahn===0&&(e.stufe=1,e.zielQ=o.ort.q,e.t=i.dauer-4,this.melde({art:`zielt`,kart:o.nr}));else if(c+=(o.v+9-c)*Math.min(1,t*3),s<-7){e.weg=!0,this.melde({art:`puff`,kart:-1,x:e.x,y:e.y+.3,z:e.z,was:`roboter`});return}e.q+=W(e.zielQ-e.q,-6*t,6*t),e.s=(e.s+c*t)%r;let l=n.punkt(e.s,e.q);e.x=l.x,e.y=l.y,e.z=l.z,e.vx=Math.sin(l.w)*c,e.vz=Math.cos(l.w)*c;for(let t of this.karts){if(t.nr===e.von&&e.t<1||t.storch>0||t.transporter>0||Math.abs(t.y-e.y)>1.2||Math.hypot(t.x-e.x,t.z-e.z)>1.3)continue;let n=Math.sign(t.ort.q-e.q)||1;if(t.nr===e.ziel){let r=!t.geschuetzt&&t.blase<=0;this.treffer(t,`roboter`,i.schleudern),r&&(t.sx+=Math.cos(l.w)*n*i.stoss,t.sz-=Math.sin(l.w)*n*i.stoss),e.weg=!0,this.melde({art:`puff`,kart:t.nr,x:e.x,y:e.y+.4,z:e.z,was:`roboter`});return}!t.geschuetzt&&Math.hypot(t.sx,t.sz)<3&&(t.sx+=Math.cos(l.w)*n*5,t.sz-=Math.sin(l.w)*n*5,this.melde({art:`geschubst`,kart:t.nr}))}}turboFelder(e){let t=this.strecke.laenge;for(let n of this.karts)if(!((this.turboZeit[n.nr]=Math.max(0,this.turboZeit[n.nr]-e))>0||!n.amBoden||n.ort.bahn!==0||n.hilflos))for(let e of this.turbofelder){let r=(n.ort.s-e.s+t*1.5)%t-t/2;if(!(Math.abs(r)>gl.laenge/2||Math.abs(n.ort.q-e.q)>gl.breite/2+.35)){n.gibTurbo(.85*(n.daten.eigen.feld??1),.3),this.turboZeit[n.nr]=1.2,this.melde({art:`turbofeld`,kart:n.nr});break}}}sammeln(e){for(let t of this.kisten)if(t.weg>0)t.weg-=e;else for(let e of this.karts)if(!(e.storch>0||e.transporter>0||Math.hypot(e.x-t.x,e.z-t.z)>1.5||Math.abs(e.y-t.y)>2.4)){t.weg=2.6,this.melde({art:`kiste`,kart:e.nr}),this.melde({art:`puff`,kart:e.nr,x:t.x,y:t.y,z:t.z,was:`knochen`}),!e.extra&&e.auslosen<=0&&!e.fertig&&(e.auslosen=1.5*(e.daten.eigen.kiste??1));break}for(let t=this.futter.length-1;t>=0;t--){let n=this.futter[t];if(n.weg>0)n.weg-=e;else{if(n.rollt){let r=n.rollt;r.t+=e,r.vy-=18*e,n.x+=r.vx*e,n.z+=r.vz*e,n.y+=r.vy*e;let i=this.strecke.orte(n.x,n.z);if(n.y<i.y+.3&&(n.y=i.y+.3,r.vy=Math.abs(r.vy)*.45,r.vx*=.7,r.vz*=.7),r.t>7){this.futter.splice(t,1);continue}if(r.t<.8)continue}for(let e of this.karts)if(!(e.storch>0||e.transporter>0||Math.hypot(e.x-n.x,e.z-n.z)>1.15||Math.abs(e.y-n.y)>1.8)){e.futter<cc.hoechst&&e.futter++,this.melde({art:`futter`,kart:e.nr,wert:n.s,x:n.x,y:n.y,z:n.z}),n.rollt?this.futter.splice(t,1):n.weg=9;break}}}}rempeln(){let e=this.karts;for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++){let r=e[t],i=e[n];if(r.storch>0||i.storch>0||r.transporter>0||i.transporter>0||Math.abs(r.y-i.y)>1.4)continue;let a=i.x-r.x,o=i.z-r.z,s=Math.hypot(a,o)||.01,c=r.radius+i.radius;if(s>=c)continue;a/=s,o/=s;let l=r.masse*(r.zoomies>0?6:1),u=i.masse*(i.zoomies>0?6:1),d=u/(l+u),f=l/(l+u),p=(c-s)*.6;r.x-=a*p*d,r.z-=o*p*d,i.x+=a*p*f,i.z+=o*p*f;let m=[Math.sin(r.w)*r.v+r.sx,Math.cos(r.w)*r.v+r.sz],h=[Math.sin(i.w)*i.v+i.sx,Math.cos(i.w)*i.v+i.sz],g=(m[0]-h[0])*a+(m[1]-h[1])*o;if(r.zoomies>0&&!i.geschuetzt&&this.treffer(i,`zoomies`,1),i.zoomies>0&&!r.geschuetzt&&this.treffer(r,`zoomies`,1),g<=0)continue;let _=Math.min(11,g*.9+2.2);r.sx-=a*_*d,r.sz-=o*_*d,i.sx+=a*_*f,i.sz+=o*_*f,g>1.2&&this.melde({art:`rempler`,kart:r.nr,mit:i.nr,wert:g})}}windschatten(e){for(let t of this.karts){let n=!1;if(t.v>15&&t.amBoden)for(let e of this.karts){if(e===t)continue;let r=e.x-t.x,i=e.z-t.z,a=r*Math.sin(t.w)+i*Math.cos(t.w),o=r*Math.cos(t.w)-i*Math.sin(t.w);if(a>2&&a<13&&Math.abs(o)<1.3&&e.v>12){n=!0;break}}t.schatten=W(t.schatten+(n?e/1.1:-e*1.5),0,1)}}ordne(){this.reihenfolge=[...this.karts].sort((e,t)=>e.fertig&&t.fertig?e.endzeit-t.endzeit:e.fertig?-1:t.fertig?1:t.weg-e.weg),this.reihenfolge.forEach((e,t)=>e.platz=t+1)}static LEER=dl},ru=4711,iu=20,au=e=>{let t=Math.round(e.gas*5),n=Math.round(e.bremse*5);return(((Math.round((e.lenk+1)*iu)*6+t)*6+n)*2+ +!!e.drift)*2+ +!!e.zurueck},ou=e=>{let t=e%2==1;e=Math.floor(e/2);let n=e%2==1;e=Math.floor(e/2);let r=e%6;e=Math.floor(e/6);let i=e%6;return e=Math.floor(e/6),{gas:i/5,bremse:r/5,lenk:e/iu-1,drift:n,extra:!1,zurueck:t}},su=e=>ou(au(e)),cu=class{folge=[];nimm(e){let t=au(e),n=this.folge;n.length&&n[n.length-2]===t?n[n.length-1]++:n.push(t,1)}},lu=(e,t)=>({spieler:t,runden:e.runden,stufe:e.stufe,saat:ru,lenkhilfe:e.lenkhilfe,autoDrift:e.autoDrift,allein:!0}),uu=class e{daten;rennen;i=0;rest;e;constructor(e,t,n){this.daten=t,this.rennen=new nu(e,lu(t,n)),this.rest=t.folge[1]??0,this.e=t.folge.length?ou(t.folge[0]):dl,this.rennen.starteCountdown()}schritt(){if(this.rennen.phase!==`ende`){for(;this.rest<=0&&this.i+2<this.daten.folge.length;)this.i+=2,this.e=ou(this.daten.folge[this.i]),this.rest=this.daten.folge[this.i+1];this.rest--,this.rennen.schritt(this.e),this.rennen.ereignisse.length=0}}static probe(t,n,r){let i=new e(t,n,r),a=0;for(let e=1;e<n.folge.length;e+=2)a+=n.folge[e];for(;a-->0&&!i.rennen.spieler.fertig;)i.schritt();return i.rennen.spieler.endzeit}};function du(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function fu(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var pu={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},J={common:{diffuse:{value:new u(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new ho},alphaMap:{value:null},alphaMapTransform:{value:new ho},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ho}},envmap:{envMap:{value:null},envMapRotation:{value:new ho},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ho}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ho}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ho},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ho},normalScale:{value:new S(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ho},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ho}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ho}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ho}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new u(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new u(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ho},alphaTest:{value:0},uvTransform:{value:new ho}},sprite:{diffuse:{value:new u(0xffffff)},opacity:{value:1},center:{value:new S(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ho},alphaMap:{value:null},alphaMapTransform:{value:new ho},alphaTest:{value:0}}},mu={basic:{uniforms:mn([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:pu.meshbasic_vert,fragmentShader:pu.meshbasic_frag},lambert:{uniforms:mn([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new u(0)},envMapIntensity:{value:1}}]),vertexShader:pu.meshlambert_vert,fragmentShader:pu.meshlambert_frag},phong:{uniforms:mn([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new u(0)},specular:{value:new u(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pu.meshphong_vert,fragmentShader:pu.meshphong_frag},standard:{uniforms:mn([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new u(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pu.meshphysical_vert,fragmentShader:pu.meshphysical_frag},toon:{uniforms:mn([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new u(0)}}]),vertexShader:pu.meshtoon_vert,fragmentShader:pu.meshtoon_frag},matcap:{uniforms:mn([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:pu.meshmatcap_vert,fragmentShader:pu.meshmatcap_frag},points:{uniforms:mn([J.points,J.fog]),vertexShader:pu.points_vert,fragmentShader:pu.points_frag},dashed:{uniforms:mn([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pu.linedashed_vert,fragmentShader:pu.linedashed_frag},depth:{uniforms:mn([J.common,J.displacementmap]),vertexShader:pu.depth_vert,fragmentShader:pu.depth_frag},normal:{uniforms:mn([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:pu.meshnormal_vert,fragmentShader:pu.meshnormal_frag},sprite:{uniforms:mn([J.sprite,J.fog]),vertexShader:pu.sprite_vert,fragmentShader:pu.sprite_frag},background:{uniforms:{uvTransform:{value:new ho},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pu.background_vert,fragmentShader:pu.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ho}},vertexShader:pu.backgroundCube_vert,fragmentShader:pu.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pu.cube_vert,fragmentShader:pu.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pu.equirect_vert,fragmentShader:pu.equirect_frag},distance:{uniforms:mn([J.common,J.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pu.distance_vert,fragmentShader:pu.distance_frag},shadow:{uniforms:mn([J.lights,J.fog,{color:{value:new u(0)},opacity:{value:1}}]),vertexShader:pu.shadow_vert,fragmentShader:pu.shadow_frag}};mu.physical={uniforms:mn([mu.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ho},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ho},clearcoatNormalScale:{value:new S(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ho},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ho},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ho},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ho},sheen:{value:0},sheenColor:{value:new u(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ho},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ho},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ho},transmissionSamplerSize:{value:new S},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ho},attenuationDistance:{value:0},attenuationColor:{value:new u(0)},specularColor:{value:new u(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ho},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ho},anisotropyVector:{value:new S},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ho}}]),vertexShader:pu.meshphysical_vert,fragmentShader:pu.meshphysical_frag};var hu={r:0,b:0,g:0},gu=new ar,_u=new ho;_u.set(-1,0,0,0,1,0,0,0,1);function ed(e,t,n,r,i,a){let o=new u(0),s=i===!0?0:1,c,l,d=null,f=0,p=null;function m(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function h(t,r){t.getRGB(hu,no(e)),n.buffers.color.setClear(hu.r,hu.g,hu.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,h(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,h(o,s)},render:function(t){let r=!1,i=m(t);i===null?h(o,s):i&&i.isColor&&(h(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=m(n);i&&i.isCubeTexture?(l===void 0&&(l=new ur(new ii(1,1,1),new rs({name:`BackgroundCubeMaterial`,uniforms:sn(mu.backgroundCube.uniforms),vertexShader:mu.backgroundCube.vertexShader,fragmentShader:mu.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gu.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_u),l.material.toneMapped=is.getTransfer(i.colorSpace)!==st,(d!==i||f!==i.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ur(new q(2,2),new rs({name:`BackgroundMaterial`,uniforms:sn(mu.background.uniforms),vertexShader:mu.background.vertexShader,fragmentShader:mu.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=is.getTransfer(i.colorSpace)!==st,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(d!==i||f!==i.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function td(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function nd(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function rd(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(oo(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&oo(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&oo(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function id(e){let t=this,n=null,r=0,i=!1,a=!1,o=new c,s=new ho,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(o,s,c){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?u(null):(l.value!==n&&(l.value=n,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;l.value=i,i=u(d,s,t,c);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function u(e,n,r,i){let a=e===null?0:e.length,c=null;if(a!==0){if(c=l.value,i!==!0||c===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(c===null||c.length<t)&&(c=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(c,n),c[n+3]=o.constant}l.value=c,l.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,c}}var ad=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new me(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ii(5,5,5),i=new rs({name:`CubemapFromEquirect`,uniforms:sn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ur(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=si),new _(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},od=256,sd=3,cd=20,ld=256,ud=16,dd=3,fd=new M,pd=new u,md=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _(1,10,null),this._boxMesh=new ur(new ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=fd}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(pd));let h=new _(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(od,lo(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?od:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hd(e,!1,!1),n=Math.log2(e)-sd;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_d(),this._integrationMaterial=ef());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ud);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-dd)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ld*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=tf());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function hd(e,t,n){return new ad(e,{minFilter:hn,generateMipmaps:t,type:an,colorSpace:so,depthBuffer:n})}function gd(e,t,n){return new rs({name:e,uniforms:t,vertexShader:pu.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function _d(){return gd(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ld}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ef(){return gd(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ud}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function tf(){return gd(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cd}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function nf(){return gd(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function rf(){return gd(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function af(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ad(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new md(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new md(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function of(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&nr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function sf(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?y:_e)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function cf(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function lf(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:sr(`WebGLInfo: Unknown draw mode:`,r)}}}}function uf(e,t,n){let r=new WeakMap,i=new eo;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ui(h,p,m,u);g.type=mt,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new S(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function df(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ff={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function pf(e,t,n,r,i,a){let o=new rn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new fn;u.setAttribute(`position`,new T([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new T([0,2,0,0,2,0],2));let d=new dr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ur(u,d),p=new os(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],x=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,x=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new rn(t,n,{type:an,depthBuffer:!1,stencilBuffer:!1}),c=new rn(t,n,{type:an,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new b(t,n),a===!0&&(l.format=et,l.type=ps)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},is.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ff[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var mf=new li,hf=new b(1,1),gf=new p(1),_f=new ui,ep=new i,tp=new me,np=[],rp=[],ip=new Float32Array(16),ap=new Float32Array(9),op=new Float32Array(4);function sp(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=np[i];if(a===void 0&&(a=new Float32Array(i),np[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function cp(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function lp(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function up(e,t){let n=rp[t];n===void 0&&(n=new Int32Array(t),rp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function dp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function fp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cp(n,t))return;e.uniform2fv(this.addr,t),lp(n,t)}}function pp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(cp(n,t))return;e.uniform3fv(this.addr,t),lp(n,t)}}function mp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cp(n,t))return;e.uniform4fv(this.addr,t),lp(n,t)}}function hp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cp(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),lp(n,t)}else{if(cp(n,r))return;op.set(r),e.uniformMatrix2fv(this.addr,!1,op),lp(n,r)}}function gp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cp(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),lp(n,t)}else{if(cp(n,r))return;ap.set(r),e.uniformMatrix3fv(this.addr,!1,ap),lp(n,r)}}function _p(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cp(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),lp(n,t)}else{if(cp(n,r))return;ip.set(r),e.uniformMatrix4fv(this.addr,!1,ip),lp(n,r)}}function em(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function tm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cp(n,t))return;e.uniform2iv(this.addr,t),lp(n,t)}}function nm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(cp(n,t))return;e.uniform3iv(this.addr,t),lp(n,t)}}function rm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cp(n,t))return;e.uniform4iv(this.addr,t),lp(n,t)}}function im(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function am(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cp(n,t))return;e.uniform2uiv(this.addr,t),lp(n,t)}}function om(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(cp(n,t))return;e.uniform3uiv(this.addr,t),lp(n,t)}}function sm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cp(n,t))return;e.uniform4uiv(this.addr,t),lp(n,t)}}function cm(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function lm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?cm(hf):mf,n.setTexture2D(t||a,i)}function um(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ep,i)}function dm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?cm(gf):tp,n.setTextureCube(t||a,i)}function fm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||_f,i)}function pm(e){switch(e){case 5126:return dp;case 35664:return fp;case 35665:return pp;case 35666:return mp;case 35674:return hp;case 35675:return gp;case 35676:return _p;case 5124:case 35670:return em;case 35667:case 35671:return tm;case 35668:case 35672:return nm;case 35669:case 35673:return rm;case 5125:return im;case 36294:return am;case 36295:return om;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return lm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return dm;case 36289:case 36303:case 36311:case 36292:return fm}}function mm(e,t){e.uniform1fv(this.addr,t)}function hm(e,t){let n=sp(t,this.size,2);e.uniform2fv(this.addr,n)}function gm(e,t){let n=sp(t,this.size,3);e.uniform3fv(this.addr,n)}function _m(e,t){let n=sp(t,this.size,4);e.uniform4fv(this.addr,n)}function eh(e,t){let n=sp(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function th(e,t){let n=sp(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function nh(e,t){let n=sp(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function rh(e,t){e.uniform1iv(this.addr,t)}function ih(e,t){e.uniform2iv(this.addr,t)}function ah(e,t){e.uniform3iv(this.addr,t)}function oh(e,t){e.uniform4iv(this.addr,t)}function sh(e,t){e.uniform1uiv(this.addr,t)}function ch(e,t){e.uniform2uiv(this.addr,t)}function lh(e,t){e.uniform3uiv(this.addr,t)}function uh(e,t){e.uniform4uiv(this.addr,t)}function dh(e,t,n){let r=this.cache,i=t.length,a=up(n,i),o;cp(r,a)||(e.uniform1iv(this.addr,a),lp(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?cm(hf):mf;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function fh(e,t,n){let r=this.cache,i=t.length,a=up(n,i);cp(r,a)||(e.uniform1iv(this.addr,a),lp(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ep,a[e])}function ph(e,t,n){let r=this.cache,i=t.length,a=up(n,i),o;cp(r,a)||(e.uniform1iv(this.addr,a),lp(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?cm(gf):tp;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function mh(e,t,n){let r=this.cache,i=t.length,a=up(n,i);cp(r,a)||(e.uniform1iv(this.addr,a),lp(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||_f,a[e])}function hh(e){switch(e){case 5126:return mm;case 35664:return hm;case 35665:return gm;case 35666:return _m;case 35674:return eh;case 35675:return th;case 35676:return nh;case 5124:case 35670:return rh;case 35667:case 35671:return ih;case 35668:case 35672:return ah;case 35669:case 35673:return oh;case 5125:return sh;case 36294:return ch;case 36295:return lh;case 36296:return uh;case 35678:case 36198:case 36298:case 36306:case 35682:return dh;case 35679:case 36299:case 36307:return fh;case 35680:case 36300:case 36308:case 36293:return ph;case 36289:case 36303:case 36311:case 36292:return mh}}var gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pm(t.type)}},_h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hh(t.type)}},eg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},tg=/(\w+)(\])?(\[|\.)?/g;function ng(e,t){e.seq.push(t),e.map[t.id]=t}function rg(e,t,n){let r=e.name,i=r.length;for(tg.lastIndex=0;;){let a=tg.exec(r),o=tg.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ng(n,l===void 0?new gh(s,e,t):new _h(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new eg(s),ng(n,e)),n=e}}}var ig=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);rg(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ag(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var og=37297,sg=0;function cg(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var lg=new ho;function ug(e){is._getMatrix(lg,is.workingColorSpace,e);let t=`mat3( ${lg.elements.map(e=>e.toFixed(4))} )`;switch(is.getTransfer(e)){case rr:return[t,`LinearTransferOETF`];case st:return[t,`sRGBTransferOETF`];default:return oo(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function dg(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+cg(e.getShaderSource(t),r)}return i}var fg={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},pg=new M;function mg(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function hg(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function gg(e){return e!==``}function _g(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function e_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var t_=/^[ \t]*#include +<([\w\d./]+)>/gm;function n_(e){return e.replace(t_,r_)}function r_(e,t){let n=pu[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return n_(n)}var i_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function a_(e){return e.replace(i_,o_)}function o_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function s_(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var c_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},l_={302:`ENVMAP_MODE_REFRACTION`},u_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function d_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return c_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:l_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:u_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(gg).join(`
`),p=mg(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(gg).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(gg).join(`
`)).length>0&&(g+=`
`)):(h=[s_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(gg).join(`
`),g=[s_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:pu.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=fg[t];return n===void 0?(oo(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,pu.colorspace_pars_fragment,function(e,t){let n=ug(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(is.getLuminanceCoefficients(pg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${pg.x.toFixed(4)}, ${pg.y.toFixed(4)}, ${pg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(gg).join(`
`)),o=n_(o),o=_g(o,n),o=e_(o,n),s=n_(s),s=_g(s,n),s=e_(s,n),o=a_(o),s=a_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ag(i,i.VERTEX_SHADER,v),x=ag(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=dg(i,b,`vertex`),n=dg(i,x,`fragment`);sr(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):oo(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ig(i,m),w=hg(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let ee=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ee===!1&&(ee=i.getProgramParameter(m,og)),ee},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=sg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var f_=0,p_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new m_(e),t.set(e,n)),n}},m_=class{constructor(e){this.id=f_++,this.code=e,this.usedTimes=0}};function h_(e,t,n,r,i,a){let o=new cr,s=new p_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&oo(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,ee=w===void 0?0:w.length,T=0,E,D,O,k;if(v.morphAttributes.position!==void 0&&(T=1),v.morphAttributes.normal!==void 0&&(T=2),v.morphAttributes.color!==void 0&&(T=3),S){let e=mu[S];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,N=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,et=i.iridescence>0,P=i.sheen>0,tt=i.transmission>0,nt=pe&&!!i.anisotropyMap,rt=me&&!!i.clearcoatMap,it=me&&!!i.clearcoatNormalMap,at=me&&!!i.clearcoatRoughnessMap,ot=he&&!!i.diffuseRoughnessMap,st=et&&!!i.iridescenceMap,ct=et&&!!i.iridescenceThicknessMap,lt=P&&!!i.sheenColorMap,ut=P&&!!i.sheenRoughnessMap,dt=!!i.specularMap,ft=!!i.specularColorMap,F=!!i.specularIntensityMap,pt=tt&&!!i.transmissionMap,mt=tt&&!!i.thicknessMap,I=!!i.gradientMap,ht=!!i.alphaMap,gt=i.alphaTest>0,_t=!!i.alphaHash,en=!!i.extensions,tn=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(tn=e.toneMapping);let L=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,nn={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:is.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?L.length-1:null,envMapSize:ae?L[0].width:null,aoMap:oe,lightMap:N,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:nt,clearcoat:me,clearcoatMap:rt,clearcoatNormalMap:it,clearcoatRoughnessMap:at,diffuseRoughness:he,diffuseRoughnessMap:ot,dispersion:ge,retroreflection:_e,iridescence:et,iridescenceMap:st,iridescenceThicknessMap:ct,sheen:P,sheenColorMap:lt,sheenRoughnessMap:ut,specularMap:dt,specularColorMap:ft,specularIntensityMap:F,transmission:tt,transmissionMap:pt,thicknessMap:mt,gradientMap:I,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ht,alphaTest:gt,alphaHash:_t,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:N&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:nt&&p(i.anisotropyMap.channel),clearcoatMapUv:rt&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:it&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:st&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ut&&p(i.sheenRoughnessMap.channel),specularMapUv:dt&&p(i.specularMap.channel),specularColorMapUv:ft&&p(i.specularColorMap.channel),specularIntensityMapUv:F&&p(i.specularIntensityMap.channel),transmissionMapUv:pt&&p(i.transmissionMap.channel),thicknessMapUv:mt&&p(i.thicknessMap.channel),alphaMapUv:ht&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||ht),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:tn,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&is.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&is.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:en&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(en&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return nn.vertexUv1s=c.has(1),nn.vertexUv2s=c.has(2),nn.vertexUv3s=c.has(3),c.clear(),nn},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=mu[t];n=D.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new d_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function g_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function __(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function e1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function t1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||__),r.length>1&&r.sort(t||e1),i.length>1&&i.sort(t||e1)}}}function n1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new t1,e.set(t,[i])):n>=r.length?(i=new t1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function r1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new M,color:new u};break;case`SpotLight`:n={position:new M,direction:new M,color:new u,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new M,color:new u,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new M,skyColor:new u,groundColor:new u};break;case`RectAreaLight`:n={color:new u,position:new M,halfWidth:new M,halfHeight:new M}}return e[t.id]=n,n}}}function i1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new S};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new S,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var a1=0;function o1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function s1(e){let t=new r1,n=i1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new M);let i=new M,a=new ar,o=new ar;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(o1);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,ee=S.distance,T=null;if(S.shadow&&S.shadow.map&&(T=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=ee,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=a1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function c1(e){let t=new s1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function l1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new c1(e),t.set(n,[a])):r>=i.length?(a=new c1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var u1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,f1=[new M(1,0,0),new M(-1,0,0),new M(0,1,0),new M(0,-1,0),new M(0,0,1),new M(0,0,-1)],p1=[new M(0,-1,0),new M(0,-1,0),new M(0,0,1),new M(0,0,-1),new M(0,-1,0),new M(0,-1,0)],m1=new ar,h1=new M,g1=new M;function _1(e,t,n){let r=new C,i=new S,a=new S,o=new eo,s=new na,c=new ni,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new rs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new S},radius:{value:4}},vertexShader:u1,fragmentShader:d1}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let h=new fn;h.setAttribute(`position`,new _r(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ur(h,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,s){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;this.type===2&&(oo(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let m=v!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){oo(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=g,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){oo(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new rn(i.x,i.y,{format:go,type:an,minFilter:si,magFilter:si,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new b(i.x,i.y,mt),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=de,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ts,d.map.depthTexture.magFilter=ts}else l.isPointLight?(d.map=new ad(i.x),d.map.depthTexture=new p(i.x,ht)):(d.map=new rn(i.x,i.y),d.map.depthTexture=new b(i.x,i.y,ht)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=de,this.type===1?(d.map.depthTexture.compareFunction=g?518:515,d.map.depthTexture.minFilter=si,d.map.depthTexture.magFilter=si):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ts,d.map.depthTexture.magFilter=ts);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let _=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let v=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<_;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),h1.setFromMatrixPosition(l.matrixWorld),e.position.copy(h1),g1.copy(e.position),g1.add(f1[t]),e.up.copy(p1[t]),e.lookAt(g1),e.updateMatrixWorld(),n.makeTranslation(-h1.x,-h1.y,-h1.z),m1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(m1,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),w(n,s,i,l,v,this.type)}d.isPointLightShadow!==!0&&this.type===3&&y(d,s),d.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(c,l,d)};function y(n,r){let a=t.update(g);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new rn(i.x,i.y,{format:go,type:an}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,g,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,ee)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function ee(e){e.target.removeEventListener(`dispose`,ee);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function e0(e,t){let n=new function(){let t=!1,n=new eo,r=null,i=new eo(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=gr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new u(0,0,0),C=0,w=!1,ee=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,te=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),A=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(j)[1]),A=te>=1);let M=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new eo().fromArray(re),oe=new eo().fromArray(ie);function N(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=N(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=N(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=N(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=N(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)m===!0&&(le(e.BLEND),m=!1);else if(m===!1&&(ce(e.BLEND),m=!0),t!==5){if(t!==h||u!==w){if((g!==100||y!==100)&&(e.blendEquation(e.FUNC_ADD),g=100,y=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:sr(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:sr(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:sr(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:sr(`WebGLState: Invalid blending: `,t)}_=null,v=null,b=null,x=null,S.set(0,0,0),C=0,h=t,w=u}}else a||=n,o||=r,s||=i,(n!==g||a!==y)&&(e.blendEquationSeparate(ue[n],ue[a]),g=n,y=a),(r!==_||i!==v||o!==b||s!==x)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),_=r,v=i,b=o,x=s),(c.equals(S)===!1||l!==C)&&(e.blendColor(c.r,c.g,c.b,l),S.copy(c),C=l),h=t,w=!1}function pe(t){ee!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),ee=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=f,i=!1;if(t){(r=d.get(n))===void 0&&(r=[],d.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return p!==t&&(e.useProgram(t),p=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ne[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){sr(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){sr(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){sr(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){sr(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){sr(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){sr(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){sr(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){sr(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){sr(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){sr(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,ne={},l={},a={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new u(0,0,0),C=0,w=!1,ee=null,T=null,E=null,D=null,O=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function t0(e,n,r,i,a,o,s){let c=n.has(`WEBGL_multisampled_render_to_texture`)?n.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new S,d=new WeakMap,f=new Set,p,m=new WeakMap,h=new Set,g=new FinalizationRegistry(e=>h.delete(e)),_=!1;try{_=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function v(e,n){return _?new OffscreenCanvas(e,n):t(`canvas`)}function y(e,t,n){let r=1,i=at(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=v(n,a));let o=t?v(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),oo(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&oo(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function b(e){return e.generateMipmaps}function x(t){e.generateMipmap(t)}function C(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(t,r,i,a,o,s=!1){if(t!==null){if(e[t]!==void 0)return e[t];oo(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let c;a&&((c=n.get(`EXT_texture_norm16`))||oo(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?rr:is.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&n.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,oo(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function T(e,t){return b(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function E(e){let t=new WeakRef(e);i.get(e).__ref=t,h.add(t),g.register(e,t,t)}function D(e){let t=i.get(e).__ref;t!==void 0&&(h.delete(t),g.unregister(t))}function O(e){A(e.target)}function k(e){te(e.target)}function A(e){e.removeEventListener(`dispose`,O),D(e),j(e),e.isVideoTexture&&d.delete(e),e.isHTMLTexture&&f.delete(e)}function te(e){e.removeEventListener(`dispose`,k),D(e),ne(e)}function j(e){let t=i.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=m.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&M(e),Object.keys(r).length===0&&m.delete(n)}i.remove(e)}function M(t){let n=i.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,a=m.get(r);delete a[n.__cacheKey],s.memory.textures--}function ne(t){let n=i.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&A(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=i.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),i.remove(a[t])}i.remove(t)}let re=0;function ie(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ae(t,n){let a=i.get(t);if(t.isVideoTexture&&function(e){let t=s.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)oo(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)oo(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,n);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+n)}function oe(t,n){let a=i.get(t);t.version>0&&a.__version!==t.version?me(a,t,n):r.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+n)}let N={[ri]:e.REPEAT,[ct]:e.CLAMP_TO_EDGE,[dn]:e.MIRRORED_REPEAT},se={[ts]:e.NEAREST,[_n]:e.NEAREST_MIPMAP_NEAREST,[us]:e.NEAREST_MIPMAP_LINEAR,[si]:e.LINEAR,[da]:e.LINEAR_MIPMAP_NEAREST,[hn]:e.LINEAR_MIPMAP_LINEAR},ce={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function le(t,r){if(r.type===1015&&n.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&oo(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,N[r.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,N[r.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,N[r.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,se[r.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,se[r.minFilter]),r.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,ce[r.compareFunction])),n.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&n.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||i.get(r).__currentAnisotropy){let o=n.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,a.getMaxAnisotropy())),i.get(r).__currentAnisotropy=r.anisotropy}}}function ue(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,O),E(n));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let o=ie(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,n,i,a){let o=t.updateRanges;if(o.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,i,a,n.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],r=o[e],i=t.start+t.count,a=de(r.start,n.width,4),c=de(t.start,n.width,4);r.start<=i+1&&a===c&&de(r.start+r.count-1,n.width,4)===a?t.count=Math.max(t.count,r.start+r.count-t.start):(++s,o[s]=r)}o.length=s+1;let c=r.getParameter(e.UNPACK_ROW_LENGTH),l=r.getParameter(e.UNPACK_SKIP_PIXELS),u=r.getParameter(e.UNPACK_SKIP_ROWS);r.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%n.width,d=Math.floor(c/n.width),f=l;r.pixelStorei(e.UNPACK_SKIP_PIXELS,u),r.pixelStorei(e.UNPACK_SKIP_ROWS,d),r.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,n.data)}t.clearUpdateRanges(),r.pixelStorei(e.UNPACK_ROW_LENGTH,c),r.pixelStorei(e.UNPACK_SKIP_PIXELS,l),r.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function pe(t,n,s){let c=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(c=e.TEXTURE_3D);let l=ue(t,n),u=n.source;r.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=i.get(u);if(u.version!==d.__version||l===!0){if(r.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=is.getPrimaries(is.workingColorSpace),i=n.colorSpace===``?null:is.getPrimaries(n.colorSpace),a=n.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}r.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=y(n.image,!1,a.maxTextureSize);t=it(n,t);let i=o.convert(n.format,n.colorSpace),p=o.convert(n.type),m=w(n.internalFormat,i,p,n.normalized,n.colorSpace,n.isVideoTexture);le(c,n);let h,g=n.mipmaps,_=n.isVideoTexture!==!0,v=d.__version===void 0||l===!0,S=u.dataReady,C=T(n,t);if(n.isDepthTexture)m=ee(n.format===et,n.type),v&&(_?r.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):r.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,i,p,null));else if(n.isDataTexture){if(g.length>0){_&&v&&r.texStorage2D(e.TEXTURE_2D,C,m,g[0].width,g[0].height);for(let t=0,n=g.length;t<n;t++)h=g[t],_?S&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,i,p,h.data):r.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,i,p,h.data);n.generateMipmaps=!1}else _?(v&&r.texStorage2D(e.TEXTURE_2D,C,m,t.width,t.height),S&&fe(n,t,i,p)):r.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,i,p,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){_&&v&&r.texStorage3D(e.TEXTURE_2D_ARRAY,C,m,g[0].width,g[0].height,t.depth);for(let a=0,o=g.length;a<o;a++)if(h=g[a],n.format!==1023){if(i!==null){if(_){if(S){if(n.layerUpdates.size>0){let t=oa(h.width,h.height,n.format,n.type);for(let o of n.layerUpdates){let n=h.data.subarray(o*t/h.data.BYTES_PER_ELEMENT,(o+1)*t/h.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,h.width,h.height,1,i,n)}}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,h.width,h.height,t.depth,i,h.data)}}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,m,h.width,h.height,t.depth,0,h.data,0,0)}else oo(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?S&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,h.width,h.height,t.depth,i,p,h.data):r.texImage3D(e.TEXTURE_2D_ARRAY,a,m,h.width,h.height,t.depth,0,i,p,h.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{_&&v&&r.texStorage2D(e.TEXTURE_2D,C,m,g[0].width,g[0].height);for(let t=0,a=g.length;t<a;t++)h=g[t],n.format===1023?_?S&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,i,p,h.data):r.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,i,p,h.data):i===null?oo(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?S&&r.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,i,h.data):r.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(n.isDataArrayTexture){if(_){if(v&&r.texStorage3D(e.TEXTURE_2D_ARRAY,C,m,t.width,t.height,t.depth),S){if(n.layerUpdates.size>0){let a=oa(t.width,t.height,n.format,n.type);for(let o of n.layerUpdates){let n=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,i,p,n)}n.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,i,p,t.data)}}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,i,p,t.data)}else if(n.isData3DTexture)_?(v&&r.texStorage3D(e.TEXTURE_3D,C,m,t.width,t.height,t.depth),S&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,i,p,t.data)):r.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,i,p,t.data);else if(n.isFramebufferTexture){if(v){if(_)r.texStorage2D(e.TEXTURE_2D,C,m,t.width,t.height);else{let n=t.width,a=t.height;for(let t=0;t<C;t++)r.texImage2D(e.TEXTURE_2D,t,m,n,a,0,i,p,null),n>>=1,a>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),f.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=at(g[0]);r.texStorage2D(e.TEXTURE_2D,C,m,t.width,t.height)}for(let t=0,n=g.length;t<n;t++)h=g[t],_?S&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,i,p,h):r.texImage2D(e.TEXTURE_2D,t,m,i,p,h);n.generateMipmaps=!1}else if(_){if(v){let n=at(t);r.texStorage2D(e.TEXTURE_2D,C,m,n.width,n.height)}S&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,i,p,t)}else r.texImage2D(e.TEXTURE_2D,0,m,i,p,t);b(n)&&n.mipmapsAutoUpdate===!0&&x(c),d.__version=u.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function me(t,n,s){if(n.image.length!==6)return;let c=ue(t,n),l=n.source;r.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=i.get(l);if(l.version!==u.__version||c===!0){r.activeTexture(e.TEXTURE0+s);let t=is.getPrimaries(is.workingColorSpace),i=n.colorSpace===``?null:is.getPrimaries(n.colorSpace),d=n.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),r.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=n.isCompressedTexture||n.image[0].isCompressedTexture,p=n.image[0]&&n.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=y(n.image[e],!0,a.maxCubemapSize):m[e]=p?n.image[e].image:n.image[e],m[e]=it(n,m[e]);let h=m[0],g=o.convert(n.format,n.colorSpace),_=o.convert(n.type),v=w(n.internalFormat,g,_,n.normalized,n.colorSpace),S=n.isVideoTexture!==!0,C=u.__version===void 0||c===!0,E=l.dataReady,D=T(n,h),O;if(le(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(v=ee(n.format===et,n.type),C){if(S)r.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){S&&C&&r.texStorage2D(e.TEXTURE_CUBE_MAP,D,v,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let i=0;i<O.length;i++){let a=O[i];n.format===1023?S?E&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,_,a.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,g,_,a.data):g===null?oo(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):S?E&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,a.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,a.data)}}}else{if(O=n.mipmaps,S&&C){O.length>0&&D++;let t=at(m[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,D,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){S?E&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let n=0;n<O.length;n++){let i=O[n].image[t].image;S?E&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,i.width,i.height,g,_,i.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,i.width,i.height,0,g,_,i.data)}}else{S?E&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let n=0;n<O.length;n++){let i=O[n];S?E&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,i.image[t]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,i.image[t])}}}b(n)&&n.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),u.__version=l.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function he(t,n,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=w(a.internalFormat,d,f,a.normalized,a.colorSpace),m=i.get(n),h=i.get(a);if(h.__renderTarget=n,!m.__hasExternalTextures){let t=Math.max(1,n.width>>u),i=Math.max(1,n.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?r.texImage3D(l,u,p,t,i,n.depth,0,d,f,null):r.texImage2D(l,u,p,t,i,0,d,f,null)}r.bindFramebuffer(e.FRAMEBUFFER,t),rt(n)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,nt(n)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),r.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;rt(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=w(a.internalFormat,s,l,a.normalized,a.colorSpace);rt(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,n,a){let o=n.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=i.get(n.depthTexture);s.__renderTarget=n;let l=o?n.depthTexture.image[0]:n.depthTexture.image;s.__webglTexture&&l.width===n.width&&l.height===n.height||(l.width=n.width,l.height=n.height,n.depthTexture.needsUpdate=!0),o?oe(n.depthTexture,0):ae(n.depthTexture,0);let u=s.__webglTexture,d=nt(n),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)rt(n)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(n.depthTexture.format===1027)rt(n)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function P(t){let n=i.get(t),a=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(n.__webglFramebuffer[0],t,0):_e(n.__webglFramebuffer,t,0)}else if(a){n.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[i]),n.__webglDepthbuffer[i]===void 0)n.__webglDepthbuffer[i]=e.createRenderbuffer(),ge(n.__webglDepthbuffer[i],t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),ge(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}r.bindFramebuffer(e.FRAMEBUFFER,null)}let tt=[];function nt(e){return Math.min(a.maxSamples,e.samples)}function rt(e){let t=i.get(e);return e.samples>0&&n.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function it(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(is.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&oo(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):sr(`WebGLTextures: Unsupported texture color space:`,n)),t}function at(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=function(){let e=re;return e>=a.maxTextures&&oo(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+a.maxTextures),re+=1,e},this.resetTextureUnits=function(){re=0},this.getTextureUnits=function(){return re},this.setTextureUnits=function(e){re=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,n){let a=i.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,n):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),r.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let a=i.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,n):r.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=oe,this.rebindTextures=function(t,n,r){let a=i.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&P(t)},this.setupRenderTarget=function(t){let n=t.texture,a=i.get(t),c=i.get(n);t.addEventListener(`dispose`,k),E(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=n.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let r=0;r<n.mipmaps.length;r++)a.__webglFramebuffer[t][r]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=i.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&rt(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=w(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=nt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(a.__webglDepthRenderbuffer,t,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){r.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),le(e.TEXTURE_CUBE_MAP,n);for(let r=0;r<6;r++)if(n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)he(a.__webglFramebuffer[r][i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else he(a.__webglFramebuffer[r],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);b(n)?x(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),r.unbindTexture()}else if(d){for(let n=0,o=l.length;n<o;n++){let o=l[n],s=i.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(c,s.__webglTexture),le(c,o),he(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+n,c,0),b(o)&&x(c)}r.unbindTexture()}else{let i=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(i=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(i,c.__webglTexture),le(i,n),n.mipmaps.length>0)for(let r=0;r<n.mipmaps.length;r++)he(a.__webglFramebuffer[r],t,n,e.COLOR_ATTACHMENT0,i,r);else he(a.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,i,0);b(n)?x(i):n.mipmaps.length>0&&e.texParameteri(i,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),r.unbindTexture()}t.depthBuffer&&P(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,a=t.length;n<a;n++){let a=t[n];if(b(a)&&a.mipmapsAutoUpdate===!0){let t=C(e),n=i.get(a).__webglTexture;r.bindTexture(t,n),x(t),r.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(rt(t)===!1){let n=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=i.get(t),d=n.length>1;if(d)for(let t=0;t<n.length;t++)r.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let r=0;r<n.length;r++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[r]);let t=i.get(n[r]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(tt.length=0,tt.push(e.COLOR_ATTACHMENT0+r),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&tt.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,tt))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<n.length;t++){r.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=i.get(n[t]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=P,this.setupFrameBufferTexture=he,this.useMultisampledRTT=rt,this.dispose=function(){for(let e of h){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?te(t):A(t))}h.clear(),f.clear()}}function n0(e,t){return{convert:function(n,r=``){let i,a=is.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var r0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,a0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new o(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rs({vertexShader:r0,fragmentShader:i0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ur(new q(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},o0=class extends ms{constructor(e,t){super();let n=this,r=null,i=1,a=null,s=`local-floor`,c=1,l=null,u=null,d=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new a0,_={},v=t.getContextAttributes(),y=null,x=null,C=[],w=[],ee=new S,T=null,E=null,D=new ot;D.viewport=new eo;let O=new ot;O.viewport=new eo;let k=[D,O],A=new ga,te=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new nn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new nn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new nn,C[e]=t),t.getHandSpace()};function M(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}te=null,j=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(y),p=null,f=null,d=null,r=null,x=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(ee.width,ee.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&oo(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&oo(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(o){if((r=o)!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,re),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(ee),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?et:de,a=v.stencil?ps:ht);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new rn(f.textureWidth,f.textureHeight,{format:le,type:ie,depthTexture:new b(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new rn(p.framebufferWidth,p.framebufferHeight,{format:le,type:ie,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(s),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),A.near=O.near=D.near=t,A.far=O.far=D.far=n,(te!==A.near||j!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),te=A.near,j=A.far),A.layers.mask=e.layers.mask|6,D.layers.mask=A.layers.mask&-5,O.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ae(A,i);for(let e=0;e<a.length;e++)ae(a[e],i);A.projectionMatrix.copy(D.projectionMatrix),A.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,A,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=fi*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return c},this.setFoveation=function(e){c=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(e){return _[e]};let N=null,se=new du;se.setAnimationLoop(function(t,i){if(u=i.getViewerPose(l||a),m=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=k[n];o===void 0&&(o=new ot,o.layers.enable(n),o.viewport=new eo,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new o,_[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,l||a)}N&&N(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){N=e},this.dispose=function(){}}},s0=new ar,c0=new ho;c0.set(-1,0,0,0,1,0,0,0,1);function l0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(s0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(c0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,no(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function u0(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?oo(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):oo(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var d0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),f0=null;function p0(){return f0===null&&(f0=new se(d0,16,16,go,an),f0.name=`DFG_LUT`,f0.minFilter=si,f0.magFilter=si,f0.wrapS=ct,f0.wrapT=ct,f0.generateMipmaps=!1,f0.needsUpdate=!0),f0}var m0=class{constructor(e={}){let{canvas:t=tt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ie}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let h=p,g=new Set([ge,or,ra]),_=new Set([ie,ht,en,ps,ee,pt]),v=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},x=null,S=null,w=[],T=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,O=!1,k=null,te=null,j=null,re=null;this._outputColorSpace=ss;let ae=0,oe=0,N=null,se=-1,ce=null,le=new eo,ue=new eo,de=null,fe=new u(0),pe=0,me=t.width,he=t.height,_e=1,et=null,P=null,nt=new eo(0,0,me,he),rt=new eo(0,0,me,he),it=!1,at=new C,ot=new ne,st=!1,ct=!1,lt=new ar,ut=new M,dt=new eo,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},F=!1;function mt(){return N===null?_e:1}let I=n;function gt(e,n){return t.getContext(e,n)}let _t,tn,L,nn,R,z,on,sn,cn,ln,un,dn,fn,pn,mn,B,gn,_n,er,tr,nr,rr,V;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,cr,!1),t.addEventListener(`webglcontextrestored`,U,!1),t.addEventListener(`webglcontextcreationerror`,lr,!1),I===null){let t=`webgl2`;if((I=gt(t,e))===null)throw gt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ir()}catch(e){throw t.removeEventListener(`webglcontextlost`,cr,!1),t.removeEventListener(`webglcontextrestored`,U,!1),t.removeEventListener(`webglcontextcreationerror`,lr,!1),sr(`WebGLRenderer: `+e.message),e}function ir(){_t=new of(I),_t.init(),nr=new n0(I,_t),tn=new rd(I,_t,e,nr),L=new e0(I,_t),tn.reversedDepthBuffer&&f&&L.buffers.depth.setReversed(!0),te=I.createFramebuffer(),j=I.createFramebuffer(),re=I.createFramebuffer(),nn=new lf(I),R=new g_,z=new t0(I,_t,L,R,tn,nr,nn),on=new af(D),sn=new fu(I),rr=new td(I,sn),cn=new sf(I,sn,nn,rr),ln=new df(I,cn,sn,rr,nn),_n=new uf(I,tn,z),mn=new id(R),un=new h_(D,on,_t,tn,rr,mn),dn=new l0(D,R),fn=new n1,pn=new l1(_t),gn=new ed(D,on,L,ln,m,s),B=new _1(D,ln,tn),V=new u0(I,nn,tn,L),er=new nd(I,_t,nn),tr=new cf(I,_t,nn),nn.programs=un.programs,D.capabilities=tn,D.extensions=_t,D.properties=R,D.renderLists=fn,D.shadowMap=B,D.state=L,D.info=nn}h!==1009&&(E=new pf(h,t.width,t.height,o,r,i));let H=new o0(D,I);this.xr=H,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=_t.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=_t.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&(_e=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,n,r=!0){H.isPresenting?oo(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,he=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*_e,he*_e).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,he=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(h===1009)sr(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){oo(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}E.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(nt)},this.setViewport=function(e,t,n,r){e.isVector4?nt.set(e.x,e.y,e.z,e.w):nt.set(e,t,n,r),L.viewport(le.copy(nt).multiplyScalar(mt()).round())},this.getScissor=function(e){return e.copy(rt)},this.setScissor=function(e,t,n,r){e.isVector4?rt.set(e.x,e.y,e.z,e.w):rt.set(e,t,n,r),L.scissor(ue.copy(rt).multiplyScalar(mt()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(e){L.setScissorTest(it=e)},this.setOpaqueSort=function(e){et=e},this.setTransparentSort=function(e){P=e},this.getClearColor=function(e){return e.copy(gn.getClearColor())},this.setClearColor=function(){gn.setClearColor(...arguments)},this.getClearAlpha=function(){return gn.getClearAlpha()},this.setClearAlpha=function(){gn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=g.has(t)}if(e){let e=N.texture.type,t=_.has(e),n=gn.getClearColor(),r=gn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferuiv(I.COLOR,0,v)):(y[0]=i,y[1]=a,y[2]=o,y[3]=r,I.clearBufferiv(I.COLOR,0,y))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),k=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,cr,!1),t.removeEventListener(`webglcontextrestored`,U,!1),t.removeEventListener(`webglcontextcreationerror`,lr,!1),gn.dispose(),fn.dispose(),pn.dispose(),z.dispose(),R.dispose(),on.dispose(),ln.dispose(),cn.dispose(),rr.dispose(),V.dispose(),un.dispose(),H.dispose(),H.removeEventListener(`sessionstart`,fr),H.removeEventListener(`sessionend`,pr),mr.stop()};function cr(e){e.preventDefault(),oi(`WebGLRenderer: Context Lost.`),O=!0}function U(){oi(`WebGLRenderer: Context Restored.`),O=!1;let e=nn.autoReset,t=B.enabled,n=B.autoUpdate,r=B.needsUpdate,i=B.type;ir(),nn.autoReset=e,B.enabled=t,B.autoUpdate=n,B.needsUpdate=r,B.type=i}function lr(e){sr(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function W(e){let t=e.target;t.removeEventListener(`dispose`,W),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){un.releaseProgram(e)}),e.isShaderMaterial&&un.releaseShaderCache(e))})(e),R.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ft);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=G(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=cn.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rr.setup(i,r,s,n,c);let h,g=er;if(c!==null&&(h=sn.get(c),(g=tr).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*mt()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*mt()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(_t.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?sn.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ur(e,t,n,r){k!==null&&e.isNodeMaterial&&k.setObject(r,e),st===!0&&mn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ri(e,t,r),e.side=0,e.needsUpdate=!0,ri(e,t,r),e.side=2):ri(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),k!==null&&k.renderStart(e,t,n),S=pn.get(n),S.init(t),T.push(S),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(S.pushLight(e),e.castShadow&&S.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(S.pushLight(e),e.castShadow&&S.pushShadow(e))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),ct=this.localClippingEnabled,(st=mn.init(this.clippingPlanes,ct))===!0&&mn.setGlobalState(this.clippingPlanes,t),k!==null&&B.render(S.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ur(o,n,t,e),r.add(o)}else ur(i,n,t,e),r.add(i)}}),S=T.pop(),k!==null&&k.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}_t.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dr=null;function fr(){mr.stop()}function pr(){mr.start()}let mr=new du;mr.setAnimationLoop(function(e){dr&&dr(e)}),typeof self<`u`&&mr.setContext(self),this.setAnimationLoop=function(e){dr=e,H.setAnimationLoop(e),e===null?mr.stop():mr.start()},H.addEventListener(`sessionstart`,fr),H.addEventListener(`sessionend`,pr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){sr(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(O===!0)return;k!==null&&k.renderStart(e,t);let n=H.enabled===!0&&H.isPresenting===!0,r=E!==null&&(N===null||n)&&E.begin(D,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(H.cameraAutoUpdate===!0&&H.updateCamera(t),t=H.getCamera()),e.isScene===!0&&e.onBeforeRender(D,e,t,N),S=pn.get(e,T.length),S.init(t),S.state.textureUnits=z.getTextureUnits(),T.push(S),lt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ot.setFromArrayCamera(t):at.setFromProjectionMatrix(lt,A,t.reversedDepth),ct=this.localClippingEnabled,st=mn.init(this.clippingPlanes,ct),x=fn.get(e,w.length),x.init(),w.push(x),this.info.render.frame++,H.enabled===!0&&H.isPresenting===!0){let e=D.xr.getDepthSensingMesh();e!==null&&hr(e,t,-1/0,D.sortObjects)}hr(e,t,0,D.sortObjects),x.finish(),k!==null&&k.updateLights(S.state.lightsArray),D.sortObjects===!0&&x.sort(et,P),(F=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1)&&gn.addToRenderList(x,e),this.info.autoReset===!0&&this.info.reset(),st===!0&&mn.beginShadows();let i=S.state.shadowsArray;if(B.render(i,e,t),st===!0&&mn.endShadows(),(r&&E.hasRenderPass())===!1){let n=x.opaque,r=x.transmissive;if(S.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_r(n,r,e,i[t]);F&&gn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gr(x,e,n,n.viewport)}}else r.length>0&&_r(n,r,e,t),F&&gn.render(e),gr(x,e,t)}N!==null&&oe===0&&(z.updateMultisampleRenderTarget(N),z.updateRenderTargetMipmap(N)),r&&E.end(D),e.isScene===!0&&e.onAfterRender(D,e,t),rr.resetDefaultState(),se=-1,ce=null,T.pop(),T.length>0?(S=T[T.length-1],z.setTextureUnits(S.state.textureUnits),st===!0&&mn.setGlobalState(D.clippingPlanes,S.state.camera)):S=null,w.pop(),x=w.length>0?w[w.length-1]:null,k!==null&&k.renderEnd()};function hr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)S.pushLight(e),e.castShadow&&S.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ot:at;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&dt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(lt);let i=ln.update(e),a=e.material;a.visible&&x.push(e,i,a,n,dt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ot:at;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ln.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),dt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),dt.copy(e.boundingSphere.center)),dt.applyMatrix4(e.matrixWorld).applyMatrix4(lt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&x.push(e,i,c,n,dt.z,s,t)}}else a.visible&&x.push(e,i,a,n,dt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)hr(i[e],t,n,r)}function gr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;S.setupLightsView(n),st===!0&&mn.setGlobalState(D.clippingPlanes,n),r&&L.viewport(le.copy(r)),i.length>0&&ei(i,t,n),a.length>0&&ei(a,t,n),o.length>0&&ei(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function _r(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[r.id]===void 0){let e=_t.has(`EXT_color_buffer_half_float`)||_t.has(`EXT_color_buffer_float`);S.state.transmissionRenderTarget[r.id]=new rn(1,1,{generateMipmaps:!0,type:e?an:ie,minFilter:hn,samples:Math.max(4,tn.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:is.workingColorSpace})}let a=S.state.transmissionRenderTarget[r.id],o=r.viewport||le;a.setSize(o.z*D.transmissionResolutionScale,o.w*D.transmissionResolutionScale);let s=D.getRenderTarget(),c=D.getActiveCubeFace(),l=D.getActiveMipmapLevel();D.setRenderTarget(a),D.getClearColor(fe),(pe=D.getClearAlpha())<1&&D.setClearColor(0xffffff,.5),D.clear(),F&&gn.render(n);let u=D.toneMapping;D.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),S.setupLightsView(r),st===!0&&mn.setGlobalState(D.clippingPlanes,r),ei(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),_t.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ti(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}D.setRenderTarget(s,c,l),D.setClearColor(fe,pe),d!==void 0&&(r.viewport=d),D.toneMapping=u}function ei(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ti(o,t,n,s,l,c)}}function ti(e,t,n,r,i,a){k!==null&&i.isNodeMaterial&&k.setObject(e,i),e.onBeforeRender(D,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(D,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,D.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,D.renderBufferDirect(n,t,r,i,e,a),i.side=2):D.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(D,t,n,r,i,a)}function ni(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ri(e,t,n){t.isScene!==!0&&(t=ft);let r=R.get(e),i=S.state.lights,a=S.state.shadowsArray,o=i.state.version,s=un.getParameters(e,i.state,a,t,n,S.state.lightProbeGridArray),c=un.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=on.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,W),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return si(e,s),d}else s.uniforms=un.getUniforms(e),k!==null&&e.isNodeMaterial&&k.build(e,n,s),e.onBeforeCompile(s,D),d=un.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=mn.uniform),si(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ni(S.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ii(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ri(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ai(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ig.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function si(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function G(e,t,n,r,i){t.isScene!==!0&&(t=ft),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?D.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:is.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=on.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=D.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),y=S.state.lights;if(st===!0&&(ct===!0||e!==ce)){let t=e===ce&&r.id===se;mn.setState(r,e,t)}let x=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?x=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==mn.numPlanes||v.numIntersection!==mn.numIntersection)?x=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ni(S.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):x=!0:x=!0:(x=!0,v.__version=r.version);let w=v.currentProgram;(x===!0||C===!0)&&(w=C===!0?ii(r,t,i,s,h):ri(r,t,i),k&&r.isNodeMaterial&&k.onUpdateProgram(r,w,v));let ee=!1,T=!1,E=!1,O=w.getUniforms(),A=v.uniforms;if(L.useProgram(w.program)&&(E=T=ee=!0),r.id!==se&&(se=r.id,T=!0),ee||ce!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(I,`projectionMatrix`,e.projectionMatrix),O.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(I,ut.setFromMatrixPosition(e.matrixWorld)),tn.logarithmicDepthBuffer&&O.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,E=T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(I,`sunShadowMap`,y.state.sunShadowMap,z),y.state.directionalShadowMap.length>0&&O.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,z),y.state.spotShadowMap.length>0&&O.setValue(I,`spotShadowMap`,y.state.spotShadowMap,z),y.state.pointShadowMap.length>0&&O.setValue(I,`pointShadowMap`,y.state.pointShadowMap,z)),i.isSkinnedMesh){O.setOptional(I,i,`bindMatrix`),O.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(I,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(O.setOptional(I,i,`batchingTexture`),O.setValue(I,`batchingTexture`,i._matricesTexture,z),O.setOptional(I,i,`batchingIdTexture`),O.setValue(I,`batchingIdTexture`,i._indirectTexture,z),O.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(I,`batchingColorTexture`,i._colorsTexture,z));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&_n.update(i,n,w),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=p0()),T){if(O.setValue(I,`toneMappingExposure`,D.toneMappingExposure),v.needsLights&&ci(A,E),a&&r.fog===!0&&dn.refreshFogUniforms(A,a),dn.refreshMaterialUniforms(A,r,_e,he,S.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=b,t=0;for(let n of S.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution}ig.upload(I,ai(v),A,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ig.upload(I,ai(v),A,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(I,`center`,i.center),O.setValue(I,`modelViewMatrix`,i.modelViewMatrix),O.setValue(I,`normalMatrix`,i.normalMatrix),O.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];V.update(n,w),V.bind(n,w)}}return w}function ci(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,L.viewport(le),L.scissor(ue),L.setScissorTest(de),se=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else le.copy(nt).multiplyScalar(_e).floor(),ue.copy(rt).multiplyScalar(_e).floor(),de=it;if(n!==0&&(r=te),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(le),L.scissor(ue),L.setScissorTest(de),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}se=-1};function li(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=tn.textureFormatReadable(e.format),t.__typeReadable=tn.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){sr(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=li(o);if(u.__formatReadable===!1){sr(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){sr(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,nr.convert(c),nr.convert(l),a)}finally{let e=N===null?null:R.get(N).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=li(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,nr.convert(l),nr.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=N===null?null:R.get(N).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await ua(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=nr.convert(t.format),_=nr.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,ee=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,j),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),ee?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?ee?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ee?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){ae=0,oe=0,N=null,L.reset(),rr.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return A}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=is._getDrawingBufferColorSpace(e),t.unpackColorSpace=is._getUnpackColorSpace()}},h0=e=>`./bilder/symbole/fahrer_${un[e].id}.webp`,g0=e=>`./bilder/symbole/extra_${e}.webp`,_0=(e=`napf`)=>`./bilder/symbole/futter_${e}.webp`,ev=e=>`./bilder/ort_${e}.webp`,tv=e=>Math.max(0,un.findIndex(t=>t.id===e)),nv={cup:`World Cup`,einzel:`Einzelrennen`,zeit:`Zeitfahren`},rv=class{s;d;klang;st;stand;ein;bild=`laden`;art=`cup`;fahrer=0;ort=`dorf`;stufe=0;cup=gs[0];schnell=!1;lauf=null;constructor(e,t,n,r){this.s=e,this.d=t,this.klang=n,this.st=r,e.beiPause=()=>this.pausiere(!0),document.addEventListener(`visibilitychange`,()=>{this.klang.ruhe(document.hidden),document.hidden&&this.s.wo===`rennen`&&!this.s.pause&&!this.s.halt&&this.pausiere(!0)})}async lade(){let e=co(`#laden u`),t=t=>{e.style.width=`${Math.round(t*100)}%`};[this.stand,this.ein]=await Promise.all([this.d.spielstand.lade(),this.d.einstellungen.lade()]),this.fahrer=tv(this.stand.letzterFahrer),rl(this.stand,un[this.fahrer].id)||(this.fahrer=0),this.lauf=this.stand.laufenderCup,this.wende(),await Promise.all([`700 40px Poppins`,`600 14px Poppins`,`italic 700 40px Poppins`].map(e=>document.fonts.load(e))),await this.s.ladeRacer(e=>t(e*.55));for(let e of un.map((e,t)=>h0(t)).concat(_0()))new Image().src=e;await this.s.ladeWelt(this.lauf?this.cup.strecken[Math.min(4,this.lauf.plaetze.length)]:`dorf`,e=>t(.55+e*.43)),t(1),this.start(),this.s.starte(),co(`#laden`).classList.add(`weg`),setTimeout(()=>co(`#laden`)?.remove(),700)}sichere(){this.d.spielstand.speichere(this.stand).catch(e=>this.d.fehler.melde(String(e))),this.d.rangliste.melde(`sterne`,el(this.stand)).catch(()=>{})}wende(){let e=this.ein,t=new URLSearchParams(location.search).get(`guete`);this.klang.setzeLaut(e.ton,e.musik),this.s.verfolger.ruhig=e.ruhig,document.body.classList.toggle(`ruhig`,e.ruhig),this.st.art=e.touch;let n=t===`hoch`||t===`mittel`||t===`niedrig`?t:e.guete;this.s.autoGuete=n===`auto`,n===`auto`?this.s.wo===`leer`&&matchMedia(`(pointer: coarse)`).matches&&(this.s.guete=`mittel`):this.s.guete!==n&&this.s.setzeGuete(n),this.setzeGas()}setzeGas(e=this.stufe){this.st.autoGas=this.ein.autoGas??(this.st.touch||rc[e].autoGas)}get hilfe(){return this.ein.lenkhilfe??rc[this.stufe].lenkhilfe}zeige(e,t){this.bild=e,po.innerHTML=t}fokus(){this.st.touch||co(`.knopf.gold:not([disabled])`,po)?.focus({preventScroll:!0})}start(){this.klang.spiele(`menue`),this.s.zeigeVorfuehrung(this.fahrer,Math.floor(this.d.uhr.jetzt()%1e9));let e=this.lauf,t=!!e,n=e&&e.plaetze.length>=this.cup.strecken.length;this.zeige(`start`,`<div class="start"><div class="titel"><img class="logo" data-ersatz src="./marke/logo.webp" alt="VETO-RACE"><div class="ersatz"><img src="./bilder/veto-games.webp" alt="VETO-GAMES"><h1>VETO-RACE</h1></div></div>
      <div class="unten"><div class="kapsel">${tr(1,1)}<b>${el(this.stand)}</b></div><div class="knoepfe${t?` drei`:``}">${t?`<button class="knopf gold" data-a="weiter">${n?`Zur Siegerehrung`:`Cup fortsetzen<small>Rennen ${e.plaetze.length+1} von ${this.cup.strecken.length}</small>`}</button>`:``}<button class="knopf${t?``:` gold`}" data-a="spielen">Spielen</button><button class="knopf" data-a="optionen">Einstellungen</button></div><div class="version">Version ${hs}</div></div></div>`),aa(po),ai({weiter:()=>{this.art=`cup`,this.stufe=e.stufe,this.fahrer=tv(e.feld[0]),n?this.siegerehrung():this.cupRennen()},spielen:()=>this.spielart(),optionen:()=>this.optionen()}),this.fokus()}spielart(){this.s.wo!==`vorfuehrung`&&this.s.zeigeVorfuehrung(this.fahrer,77);let e=(e,t,n,r)=>`<button class="ort" data-a="${e}"><img src="${ev(t)}" alt=""><b>${hi(n)}${nv[e]}</b><span>${r}</span></button>`;this.zeige(`spielart`,`<div class="mitte"><div class="tafel"><h2>Was möchtest du fahren?</h2><div class="orte drei">${e(`cup`,`kueste`,`pokal`,`Fünf Rennen nacheinander, Punkte und ein Pokal`)}${e(`einzel`,`dorf`,`flagge`,`Eine Strecke, sieben Gegner`)}${e(`zeit`,`wald`,`geist`,`Allein gegen deine Bestzeit und deinen Geist`)}</div><div class="fuss einzeln"><button class="knopf" data-a="zurueck">Zurück</button></div></div></div>`);let t=e=>()=>{this.art=e,this.fahrerwahl()};ai({cup:t(`cup`),einzel:t(`einzel`),zeit:t(`zeit`),zurueck:()=>this.start()})}fahrerwahl(){this.s.zeigeBuehne(this.fahrer);let e=e=>rl(this.stand,un[e].id);this.zeige(`fahrer`,`<div class="kopf"><button class="knopf" data-a="zurueck">Zurück</button><h2>Wähle deinen Racer</h2><span class="platzhalter"></span></div><div class="steck tafel"></div>
      <div class="wahl">${un.map((t,n)=>`<button class="karte${e(n)?``:` zu`}" data-i="${n}" aria-label="${t.name}${e(n)?``:`, noch nicht dabei`}"><img src="${h0(n)}" alt=""><b>${t.name}</b>${e(n)?``:hi(`schloss`)}</button>`).join(``)}</div>`);let t=this.fahrer,n=n=>{let r=un[t],i=e(t),a=[[`Tempo`,r.tempo],[`Beschleunigung`,r.beschl],[`Lenkung`,r.lenkung],[`Gewicht`,r.gewicht]];if(co(`.steck`).innerHTML=`<h3>${r.name}</h3><div class="art">${r.art}</div><div class="fz">${r.fahrzeug}</div><p class="satz">${r.satz}</p>${a.map(([e,t])=>`<div class="wert"><span>${e}</span><i><u data-w="${Math.round(12+t*88)}"></u></i></div>`).join(``)}<p class="eigen">${r.eigenart}</p>${i?``:`<p class="hinweis">${hi(`schloss`)}<span>${ol(this.stand,r.id)}</span></p>`}<button class="knopf gold" data-a="weiter"${i?``:` disabled`}>${i?`Weiter`:`Noch nicht dabei`}</button>`,ai({weiter:()=>{this.fahrer=t,this.stand.letzterFahrer=r.id,this.sichere(),this.streckenwahl()}},co(`.steck`)),po.querySelectorAll(`.karte`).forEach((e,n)=>{e.classList.toggle(`an`,n===t),n===t&&e.scrollIntoView({behavior:`smooth`,inline:`center`,block:`nearest`})}),n){let e=this.s.buehne;e.zeige(this.s.karts[t]),e.spiele(ei.warten,`warten`),i&&e.spaeter(.25,()=>e.karte.bew.mache(`jubel`))}};n(!1),po.querySelectorAll(`.karte`).forEach(e=>e.addEventListener(`click`,()=>{t=Number(e.dataset.i),n(!0)})),this.blaettern=e=>{t=(t+e+un.length)%un.length,n(!0)},ai({zurueck:()=>this.spielart()},co(`.kopf`))}blaettern=()=>{};streckenwahl(){let e=this.art===`cup`,t=this.cup,n=this.stand,r=al(n);this.stufe===2&&!r&&(this.stufe=1),!e&&!il(n,this.ort)&&(this.ort=t.strecken[0]);let i=(r,i)=>{let a=e||il(n,r),o=n.rennen[`${t.id}/${this.stufe}/${r}`],s=n.bestzeiten[`${r}/${this.stufe}`],[,c,l]=/^(\S+) (.+)$/.exec(dc[r].name);return`<${e?`div`:`button`} class="ort klein${!e&&r===this.ort?` an`:``}${a?``:` zu`}" data-o="${r}"${a?``:` disabled`}>${e?`<i class="nr">${i+1}</i>`:``}<img src="${ev(r)}" alt="">${a?``:hi(`schloss`)}<b>${c}</b><span>${l??``}</span>${a?this.art===`zeit`?`<span class="leise">${s?lr(s):`Noch keine Zeit`}</span>`:tr(o?.sterne??0):`<span class="leise">Fahr sie zuerst im Cup</span>`}</${e?`div`:`button`}>`};this.s.wo!==`buehne`&&this.s.zeigeBuehne(this.fahrer);let a=n.pokale[`${t.id}/${this.stufe}`];this.zeige(`strecke`,`<div class="mitte"><div class="tafel breit"><h2>${e?`${la(a)}${t.name}`:this.art===`zeit`?`Zeitfahren: Wähle eine Strecke`:`Wähle eine Strecke`}</h2>${e?`<p class="unter">${a?`Pokal auf dieser Stufe: ${ec[a]}`:t.satz}</p>`:``}<div class="orte fuenf">${t.strecken.map(i).join(``)}</div><div class="stufen"></div><div class="reihe fuss"><button class="knopf" data-a="zurueck">Zurück</button><button class="knopf gold" data-a="los">${e?`Cup starten`:`Rennen starten`}</button></div></div></div>`);let o=ir(`Stufe`,rc.map((e,t)=>({text:e.name,an:t===this.stufe,zu:t===2&&!r,tu:()=>{this.stufe=t}})),()=>this.streckenwahl()),s=document.createElement(`p`);s.className=`unter`,s.textContent=rc[this.stufe].satz+(r?``:`. „Schwer“ kommt mit einem Pokal auf „Mittel“ dazu.`),co(`.stufen`).append(o,s),e||po.querySelectorAll(`button[data-o]`).forEach(e=>e.addEventListener(`click`,()=>{this.ort=e.dataset.o,this.streckenwahl()})),ai({zurueck:()=>this.fahrerwahl(),los:()=>{e?this.lauf?to(`Neuen Cup beginnen?`,`Der angefangene Cup wird dann nicht fortgesetzt.`,`Neu beginnen`,`Zurück`,()=>this.neuerCup()):this.neuerCup():this.art===`zeit`?this.zeitfahren():this.einzelrennen()}}),this.fokus()}optionen(e=()=>{}){let t=this.ein,n=pn(`einstellungen`,`<div class="tafel"><h2>Einstellungen</h2><div class="spalten"></div><p class="tasten">Lenken: Pfeile oder A/D · Gas: Pfeil hoch oder W · Bremse: Pfeil runter oder S<br>Drift: Leertaste oder Umschalt halten · Extra: E oder Strg · Rückblick: B · Kamera: C · Zurücksetzen: R · Pause: Esc</p><div class="reihe fuss"><button class="knopf" data-a="hilfe">So fährst du</button><button class="knopf gold" data-a="zu">Fertig</button></div></div>`),r=[`auto`,`hoch`,`mittel`,`niedrig`],i=()=>{this.wende(),this.d.einstellungen.speichere(t),s()},a=(e,n)=>ir(e,[[`Wie Stufe`,null],[`An`,!0],[`Aus`,!1]].map(([e,r])=>({text:e,an:t[n]===r,tu:()=>{t[n]=r}})),i),o=(e,n)=>ir(e,[[`An`,!0],[`Aus`,!1]].map(([e,r])=>({text:e,an:t[n]===r,tu:()=>{t[n]=r}})),i),s=()=>{co(`.spalten`,n).replaceChildren(ao(`Geräusche`,t.ton,e=>{t.ton=e,this.klang.setzeStumm(!1),this.wende(),this.d.einstellungen.speichere(t)}),a(`Lenkhilfe`,`lenkhilfe`),ao(`Musik`,t.musik,e=>{t.musik=e,this.wende(),this.d.einstellungen.speichere(t)}),a(`Auto-Gas`,`autoGas`),ir(`Grafik`,r.map(e=>({text:{auto:`Auto`,hoch:`Hoch`,mittel:`Mittel`,niedrig:`Niedrig`}[e],an:t.guete===e,tu:()=>{t.guete=e}})),i),o(`Auto-Drift`,`autoDrift`),o(`Weniger Bewegung`,`ruhig`),ir(`Lenken am Handy`,[[`Tasten`,`tasten`],[`Schieber`,`schieber`]].map(([e,n])=>({text:e,an:t.touch===n,tu:()=>{t.touch=n}})),i))};s(),ai({zu:()=>{n.remove(),e()},hilfe:()=>this.einfuehrung(()=>{})},n)}einfuehrung(e){let t=this.st.touch,n=(...e)=>`<div class="tastenbild">${e.map(e=>`<kbd>${e}</kbd>`).join(``)}</div>`,r=e=>`<div class="tastenbild"><i class="tf ${e}"></i></div>`,i=[[`Gas geben`,t?`Du fährst von selbst. Rechts unten ist die Bremse. Drück beim Countdown bei „1“ auf die Drift-Fläche und halte sie: Das gibt einen Startturbo.`:`Pfeil hoch oder W ist Gas, Pfeil runter oder S bremst. Drück Gas erst bei „1“: Das gibt einen Startturbo.`,t?r(`gas`):n(`W`,`↑`)],[`Lenken`,t?`Die beiden Flächen links lenken. In den Einstellungen gibt es auch einen Schieber.`:`Mit A und D oder den Pfeiltasten. Die Lenkhilfe hält dich auf der Strecke.`,t?r(`lenk`):n(`A`,`D`,`←`,`→`)],[`Driften`,`Halte in der Kurve ${t?`die Drift-Fläche`:`die Leertaste`}. Die Funken werden blau, orange, violett. Beim Loslassen gibt es Schub. Beim Absprung gedrückt wird es ein Kunststück.`,t?r(`drift`):n(`Leertaste`)],[`Extras`,`Fahr durch die Holzkisten. Mit ${t?`der goldenen Fläche`:`E oder Strg`} setzt du ein, was drin war. Futter auf der Strecke macht dich etwas schneller.`,`<div class="tastenbild extras">${[`knochen`,`blase`,`wolle`,`roboter`].map(e=>`<img src="${g0(e)}" alt="">`).join(``)}</div>`]],a=0,o=pn(`einfuehrung`,`<div class="tafel schmal"></div>`),s=()=>{o.remove(),e()},c=()=>{let[e,t,n]=i[a];co(`.tafel`,o).innerHTML=`<h2>${e}</h2>${n}<p>${t}</p><div class="punkte">${i.map((e,t)=>`<i class="${t===a?`an`:``}"></i>`).join(``)}</div><div class="reihe fuss"><button class="knopf" data-a="weg">Überspringen</button><button class="knopf gold" data-a="weiter">${a<i.length-1?`Weiter`:`Alles klar`}</button></div>`,ai({weg:s,weiter:()=>{++a<i.length?c():s()}},o),this.fokusIn(o)};c()}fokusIn(e){this.st.touch||e.querySelector(`.knopf.gold`)?.focus({preventScroll:!0})}async fahre(e,t=!0){this.setzeGas(e.wahl.stufe),this.st.art=this.ein.touch,this.zeige(`aufbau`,`<div class="aufbau"><img src="${ev(e.ort)}" alt=""><div class="lade-unten"><small>${e.titel}</small><b>${dc[e.ort].name}</b><i><u></u></i></div></div>`);let n=co(`.aufbau u`);n.style.width=`6%`,await new Promise(e=>setTimeout(e,60)),await this.s.ladeWelt(e.ort,e=>{n.style.width=`${Math.round(10+e*85)}%`}),this.klang.spiele(e.ort),await this.s.bereite({ort:e.ort,wahl:e.wahl,best:e.best,geist:e.geist,flug:t&&!this.schnell,nachZiel:e.nach}),this.bild=`rennen`,this.nochmal=()=>void this.fahre(e,!1),this.d.energie.verbrauche(lc.jeRennen).catch(()=>{}),this.d.haeppchen.melde({art:`rennen_begonnen`,strecke:e.ort,stufe:e.wahl.stufe,spielart:this.art}).catch(()=>{}),!this.stand.einfuehrungGesehen&&!this.schnell?this.einfuehrung(()=>{this.stand.einfuehrungGesehen=!0,this.sichere(),this.s.los()}):this.s.los()}nochmal=()=>{};saat(){return Math.floor(this.d.uhr.jetzt()*7.31)%1e9}neuerCup(){let e=ta(this.saat()),t=un.map(e=>e.id).filter(e=>e!==un[this.fahrer].id);for(let n=t.length-1;n>0;n--){let r=Math.floor(e()*(n+1));[t[n],t[r]]=[t[r],t[n]]}this.lauf={cup:this.cup.id,stufe:this.stufe,feld:[un[this.fahrer].id,...t.slice(0,7)],plaetze:[],vorsprung:[],saat:this.saat()},this.stand.laufenderCup=this.lauf,this.sichere(),this.cupRennen()}async cupRennen(){let e=this.lauf,t=e.plaetze.length,n=this.cup.strecken[t];this.art=`cup`,this.stufe=e.stufe,this.ort=n,await this.fahre({ort:n,titel:`${this.cup.name} · Rennen ${t+1} von ${this.cup.strecken.length}`,nach:e=>this.ergebnis(e),wahl:{spieler:tv(e.feld[0]),gegner:e.feld.slice(1).map(tv),runden:3,stufe:e.stufe,saat:e.saat+t*101+this.saat()%97,lenkhilfe:this.hilfe,autoDrift:this.ein.autoDrift,gegnerTempo:gc(e),rangSaat:e.saat}})}async einzelrennen(){await this.fahre({ort:this.ort,titel:nv.einzel,nach:e=>this.ergebnis(e),wahl:{spieler:this.fahrer,runden:3,stufe:this.stufe,saat:this.saat(),lenkhilfe:this.hilfe,autoDrift:this.ein.autoDrift}})}async zeitfahren(){let e=`${this.ort}/${this.stufe}`,t=await this.d.geister.lade(e).catch(()=>null);await this.fahre({ort:this.ort,titel:nv.zeit,best:this.stand.bestzeiten[e],geist:t&&t.stand===1&&t.strecke===this.ort?t:null,nach:(e,t)=>this.zeitErgebnis(e,t),wahl:{spieler:this.fahrer,runden:3,stufe:this.stufe,saat:ru,lenkhilfe:this.hilfe,autoDrift:this.ein.autoDrift,allein:!0}})}pausiere(e){let t=this.s;if(t.wo!==`rennen`||e===t.pause||(t.pause=e,document.querySelector(`.pausebox`)?.remove(),this.st.loslassen(),!e))return;this.klang.fahrt(!1,0,0,0,!1);let n=pn(`pausebox`,`<div class="tafel schmal"><h2>Pause</h2><div class="stapel"><button class="knopf gold" data-a="weiter">Weiterfahren</button>${this.art===`cup`?``:`<button class="knopf" data-a="neu">Neu starten</button>`}<button class="knopf" data-a="opt">Einstellungen</button><button class="knopf" data-a="ende">Beenden</button></div></div>`);ai({weiter:()=>this.pausiere(!1),neu:()=>this.nochmal(),opt:()=>this.optionen(),ende:()=>to(`Rennen beenden?`,this.art===`cup`?`Dieses Rennen zählt dann nicht. Den Cup kannst du später an dieser Stelle fortsetzen.`:`Dieses Rennen zählt dann nicht.`,`Beenden`,`Weiterfahren`,()=>this.start())},n),this.fokusIn(n)}zeile(e,t,n,r,i=``){return`<div class="zeile${n?` ich`:``} ${i}"><b>${e}</b><img src="${h0(t)}" alt=""><span>${un[t].name}</span>${r}</div>`}ergebnis(e){let t=this.art===`cup`,n=e.spieler.platz,r=tr(n===1?3:n<=3?2:+(n<=6)),i=()=>e.reihenfolge.map((n,r)=>this.zeile(r+1,e.feld[n.nr],n===e.spieler,`<time>${n.fertig?lr(n.endzeit):`…`}</time>${t?`<em>+${fc(r+1)}</em>`:``}`)).join(``);this.zeige(`ergebnis`,`<div class="ergebnis tafel"><h2>${n===1?`Gewonnen!`:n<=3?`Platz ${n}, stark gefahren!`:n<=6?`Platz ${n}, gut gemacht!`:`Platz ${n}, gleich noch einmal?`}</h2><div class="sternreihe">${r}</div><div class="liste">${i()}</div><div class="reihe fuss">${t?n>=7?`<button class="knopf" data-a="noch">Noch einmal</button>`:``:`<button class="knopf" data-a="ende">Beenden</button><button class="knopf" data-a="noch">Noch einmal</button>`}<button class="knopf gold" data-a="weiter">Weiter</button></div></div>`);let a=setInterval(()=>{let t=document.querySelector(`.ergebnis .liste`);if(!t||this.s.rennen!==e)return clearInterval(a);t.innerHTML=i(),e.karts.every(e=>e.fertig)&&clearInterval(a)},700),o=!1,s=()=>{if(o)return{neu:[]};o=!0,clearInterval(a),this.s.fahreZuEnde();let n=this.stand,r=cl(n,this.cup.id,this.stufe,this.ort,e.spieler.platz,e.spieler.endzeit);if(this.d.haeppchen.melde({art:`level_geschafft`,level:this.ort,stufe:this.stufe,sterne:r.sterne,platz:e.spieler.platz}).catch(()=>{}),t){let t=e.reihenfolge[1];this.lauf=_c(this.lauf,e.karts.map(e=>e.platz),e.spieler.platz===1?t.endzeit-e.spieler.endzeit:0),n.laufenderCup=this.lauf}return this.sichere(),{neu:r.fahrer}};ai({noch:()=>{if(t)this.nochmal();else{let{neu:e}=s();this.neueRacer(e,()=>this.nochmal())}},ende:()=>{let{neu:e}=s();this.neueRacer(e,()=>this.start())},weiter:()=>{let{neu:e}=s();this.neueRacer(e,()=>t?this.zwischenstand():this.streckenwahl())}}),this.fokus()}zeitErgebnis(e,t){let n=`${this.ort}/${this.stufe}`,r=e.spieler.endzeit,i=this.stand.bestzeiten[n],a=ul(this.stand,this.ort,this.stufe,r);if(this.stand.strecken.includes(this.ort)||this.stand.strecken.push(this.ort),this.sichere(),a){let i={stand:1,strecke:this.ort,stufe:this.stufe,fahrer:un[this.fahrer].id,lenkhilfe:e.wahl.lenkhilfe,autoDrift:!!e.wahl.autoDrift,runden:e.wahl.runden,zeit:r,folge:t.folge};setTimeout(()=>{let t=uu.probe(e.strecke,i,this.fahrer);Math.abs(t-r)<1e-6?this.d.geister.speichere(n,i).catch(()=>{}):this.d.fehler.melde(`Geist weicht ab: ${t} statt ${r}`)},30)}let o=i?a?`${lr(i-r)} schneller als bisher. Dieser Lauf fährt jetzt als Geist mit.`:`Bestzeit: ${lr(i)}. Es fehlen ${lr(r-i)}.`:`Dein erster Lauf auf dieser Stufe. Beim nächsten Mal fährt er als Geist mit.`;this.zeige(`zeitergebnis`,`<div class="ergebnis tafel"><h2>${a?`Neue Bestzeit!`:`Im Ziel`}</h2><div class="grosszeit">${lr(r)}</div><p class="unter">${o}</p><div class="reihe fuss"><button class="knopf" data-a="ende">Beenden</button><button class="knopf" data-a="strecke">Strecken</button><button class="knopf gold" data-a="noch">Noch einmal</button></div></div>`),a&&this.klang.mache(`stern`),ai({ende:()=>this.start(),strecke:()=>this.streckenwahl(),noch:()=>void this.zeitfahren()}),this.fokus()}zwischenstand(){let e=this.lauf,t=mc(e),n=hc(e),r=e.plaetze.length,i=this.cup.strecken.length,a=e.plaetze[r-1],o=r>1?hc({...e,plaetze:e.plaetze.slice(0,-1)}):null,s=r>=i;this.zeige(`zwischenstand`,`<div class="mitte"><div class="tafel stand"><h2>${s?`Endstand`:`Zwischenstand`}</h2><p class="unter">${this.cup.name} · ${r} von ${i} Rennen</p><div class="liste">${n.map((n,r)=>{let i=o?o.indexOf(n)-r:0;return this.zeile(r+1,tv(e.feld[n]),n===0,`<em class="${i>0?`auf`:i<0?`ab`:``}">${i>0?`▲ ${i}`:i<0?`▼ ${-i}`:``}</em><em>+${fc(a[n])}</em><strong>${t[n]}</strong>`)}).join(``)}</div><div class="reihe fuss">${s?``:`<button class="knopf" data-a="ende">Pause machen</button>`}<button class="knopf gold" data-a="weiter">${s?`Zur Siegerehrung`:`Nächstes Rennen`}</button></div></div></div>`),ai({ende:()=>this.start(),weiter:()=>{s?this.siegerehrung():this.cupRennen()}}),this.fokus()}siegerehrung(){let e=this.lauf,t=hc(e),n=mc(e),r=ll(this.stand,e);this.lauf=null,this.sichere(),this.d.haeppchen.melde({art:`cup_beendet`,cup:e.cup,stufe:e.stufe,rang:r.rang}).catch(()=>{}),this.klang.spiele(`feier`),this.klang.mache(`ziel`),this.s.zeigeEhrung(t.map(t=>tv(e.feld[t])),t.indexOf(0),r.pokal),this.zeige(`ehrung`,`<div class="ergebnis tafel"><h2>${r.pokal?`${la(r.pokal)}${ec[r.pokal]} im ${this.cup.name}!`:`${this.cup.name} geschafft!`}</h2><p class="unter">${r.pokal?``:`Platz ${r.rang}. `}Für alle gibt es einen vollen Napf.${r.schwerNeu?` Die Stufe „Schwer“ ist jetzt frei.`:``}</p><div class="liste">${t.map((t,r)=>this.zeile(r+1,tv(e.feld[t]),t===0,`<strong>${n[t]}</strong>`)).join(``)}</div><div class="fuss einzeln"><button class="knopf gold" data-a="weiter">Weiter</button></div></div>`),ai({weiter:()=>this.neueRacer(r.fahrer,()=>this.start())}),this.fokus()}neueRacer(e,t){let n=e[0];if(!n)return t();let r=tv(n),i=un[r];this.s.zeigeBuehne(r,{weit:innerHeight<480?8.4:7,x:0,y:innerHeight<480?-.2:-.04}),this.s.buehne.spiele(ei.sieg,`sieg`),this.klang.mache(`runde`),this.zeige(`neu`,`<div class="neu"><span class="marke">Neu dabei</span><h2>${i.name}</h2><p>${i.art} · ${i.fahrzeug}</p><button class="knopf gold" data-a="weiter">Weiter</button></div>`),ai({weiter:()=>this.neueRacer(e.slice(1),t)}),this.fokus()}taste(e){if(e===`KeyM`&&this.klang.setzeStumm(!this.klang.stumm),this.s.wo===`rennen`&&!document.querySelector(`.einfuehrung`)){let t=document.querySelector(`.frage, .einstellungen`);if((e===`Escape`||e===`KeyP`)&&this.s.rennen&&!this.s.rennen.spieler.fertig){t?t.remove():this.pausiere(!this.s.pause);return}if(e===`KeyC`&&(this.s.verfolger.nah=1-this.s.verfolger.nah),this.s.flug>=0&&!this.s.pause&&(e===`Enter`||e===`Space`)&&(this.s.flug=99),!this.s.pause)return}else if(this.bild===`fahrer`&&(e===`ArrowLeft`||e===`ArrowRight`))return this.blaettern(e===`ArrowRight`?1:-1);if(e===`Escape`){(po.lastElementChild?.querySelector(`[data-a="nein"], [data-a="zu"], [data-a="weg"]`)??po.querySelector(`[data-a="zurueck"]`))?.click();return}let t={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e];if(!t||document.activeElement instanceof HTMLInputElement)return;let n=[...([...po.children].reverse().find(e=>e.classList.contains(`mitte`))??po).querySelectorAll(`button:not([disabled])`)].filter(e=>e.offsetParent);n.length&&n[(n.indexOf(document.activeElement)+t+n.length)%n.length].focus()}},iv=e=>!!e&&typeof e==`object`&&!Array.isArray(e),av=(e,t,n)=>typeof e==`number`&&Number.isFinite(e)&&e>=t&&e<=n?e:null,ov=(e,t,n)=>{let r=av(e,t,n);return r!==null&&Number.isInteger(r)?r:null},sv=e=>typeof e==`string`&&un.some(t=>t.id===e),cv=e=>typeof e==`string`&&Object.hasOwn(dc,e),lv=()=>({version:1,rennen:{},pokale:{},bestzeiten:{},fahrer:[],strecken:[],laufenderCup:null,letzterFahrer:`pepa`,einfuehrungGesehen:!1}),uv=()=>({version:1,ton:.8,musik:.6,guete:`auto`,lenkhilfe:null,autoGas:null,autoDrift:!1,ruhig:!1,touch:`tasten`}),dv=[e=>({...e,version:1})];function fv(e){if(!iv(e))return null;let t=gs.find(t=>t.id===e.cup),n=ov(e.stufe,0,2),r=av(e.saat,0,0xffffffff);if(!t||n===null||r===null||!Array.isArray(e.feld)||e.feld.length!==8||!e.feld.every(sv)||new Set(e.feld).size!==8||!Array.isArray(e.plaetze)||e.plaetze.length>t.strecken.length)return null;for(let t of e.plaetze)if(!Array.isArray(t)||t.length!==8||[...t].sort((e,t)=>e-t).some((e,t)=>e!==t+1))return null;let i=Array.isArray(e.vorsprung)?e.vorsprung:[];return{cup:t.id,stufe:n,feld:e.feld,plaetze:e.plaetze,vorsprung:e.plaetze.map((e,t)=>av(i[t],0,999)??0),saat:r}}function pv(e){let t=lv();if(!iv(e))return t;let n=e,r=ov(n.version,0,9999)??0;for(;r<1;)n=dv[r](n),r++;if(iv(n.rennen))for(let[e,r]of Object.entries(n.rennen)){let[n,i,a]=e.split(`/`);if(!gs.some(e=>e.id===n)||!/^[012]$/.test(i??``)||!cv(a)||!iv(r))continue;let o=ov(r.sterne,0,3),s=ov(r.platz,1,8),c=av(r.zeit,1,36e3);o!==null&&s!==null&&c!==null&&(t.rennen[e]={sterne:o,platz:s,zeit:c})}if(iv(n.pokale))for(let[e,r]of Object.entries(n.pokale)){let[n,i]=e.split(`/`);gs.some(e=>e.id===n)&&/^[012]$/.test(i??``)&&_s.includes(r)&&(t.pokale[e]=r)}if(iv(n.bestzeiten))for(let[e,r]of Object.entries(n.bestzeiten)){let[n,i]=e.split(`/`),a=av(r,1,36e3);cv(n)&&/^[012]$/.test(i??``)&&a!==null&&(t.bestzeiten[e]=a)}return Array.isArray(n.fahrer)&&(t.fahrer=[...new Set(n.fahrer.filter(sv))]),Array.isArray(n.strecken)&&(t.strecken=[...new Set(n.strecken.filter(cv))]),t.laufenderCup=fv(n.laufenderCup),sv(n.letzterFahrer)&&(t.letzterFahrer=n.letzterFahrer),t.einfuehrungGesehen=n.einfuehrungGesehen===!0,t}function mv(e){let t=uv();if(!iv(e))return t;t.ton=av(e.ton,0,1)??t.ton,t.musik=av(e.musik,0,1)??t.musik,[`auto`,`hoch`,`mittel`,`niedrig`].includes(e.guete)&&(t.guete=e.guete);for(let n of[`lenkhilfe`,`autoGas`])typeof e[n]==`boolean`&&(t[n]=e[n]);for(let n of[`autoDrift`,`ruhig`])typeof e[n]==`boolean`&&(t[n]=e[n]);return e.touch===`schieber`&&(t.touch=`schieber`),t}function hv(e){if(!iv(e)||e.stand!==1||!cv(e.strecke)||!sv(e.fahrer))return null;let t=ov(e.stufe,0,2),n=ov(e.runden,1,9),r=av(e.zeit,1,36e3);return t===null||n===null||r===null||!Array.isArray(e.folge)||e.folge.length%2||!e.folge.every(e=>ov(e,0,1e6)!==null)?null:{stand:1,strecke:e.strecke,stufe:t,fahrer:e.fahrer,lenkhilfe:e.lenkhilfe===!0,autoDrift:e.autoDrift===!0,runden:n,zeit:r,folge:e.folge}}var gv=`veto-race.`,_v=()=>{let e=new Map;return{getItem:t=>e.get(t)??null,setItem:(t,n)=>void e.set(t,n)}};function ey(){try{let e=globalThis.localStorage;return e.setItem(gv+`probe`,`1`),e}catch{return _v()}}var ty={hoechstens:50,jePunktMs:36e4},ny=class{c=null;aus;motor=null;reifen=null;wind=null;rausch;musik=null;stueck=``;lautTon=.8;lautMusik=.6;stumm=!1;leiter=0;leiterZeit=-9;zuletzt=new Map;wecke(){if(this.c){this.c.state===`suspended`&&this.c.resume();return}let e=this.c=new AudioContext;this.aus=e.createGain(),this.aus.gain.value=this.stumm?0:this.lautTon*.7;let t=e.createDynamicsCompressor();this.aus.connect(t).connect(e.destination),this.rausch=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let n=this.rausch.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;let r=e.createBiquadFilter();r.type=`lowpass`,r.frequency.value=300,r.Q.value=1.2;let i=e.createGain();i.gain.value=0,r.connect(i).connect(this.aus);let a=[`triangle`,`sawtooth`,`sine`].map((t,n)=>{let i=e.createOscillator();i.type=t;let a=e.createGain();return a.gain.value=[.5,.16,.5][n],i.connect(a).connect(r),i.start(),i});this.motor={o:a,g:i,f:r};let o=(t,n,r)=>{let i=e.createBufferSource();i.buffer=this.rausch,i.loop=!0;let a=e.createBiquadFilter();a.type=t,a.frequency.value=n,a.Q.value=r;let o=e.createGain();return o.gain.value=0,i.connect(a).connect(o).connect(this.aus),i.start(),{g:o,f:a}};this.reifen=o(`bandpass`,1500,5),this.wind=o(`lowpass`,500,.6),this.stueck&&this.spiele(this.stueck)}setzeStumm(e){this.stumm=e,this.c&&this.aus.gain.setTargetAtTime(e?0:this.lautTon*.7,this.c.currentTime,.05),this.musik&&(this.musik.volume=this.musikLaut(),this.lautMusik>0&&this.musik.paused&&!this.ruht&&this.musik.play().catch(()=>{}))}musikLaut(){return this.stumm?0:this.lautMusik*.34}ruht=!1;setzeLaut(e,t){this.lautTon=e,this.lautMusik=t,this.setzeStumm(this.stumm)}ruhe(e){this.ruht=e,this.musik&&(e?this.musik.pause():this.musik.play().catch(()=>{}))}spiele(e){if(this.stueck=e,!this.c||this.musik?.dataset.n===e)return;this.musik?.pause();let t=this.musik=new Audio(`./musik/${e}.ogg`);t.dataset.n=e,t.loop=!0,t.volume=this.musikLaut(),t.play().catch(()=>{})}fahrt(e,t,n,r,i){if(!this.c||!this.motor)return;let a=this.c.currentTime,o=this.motor,s=52+(t<.34?t/.34:t<.7?.35+(t-.34)/.55:.5+(t-.7)/.6)*62+t*26+(i?26:0);o.o.forEach((e,t)=>e.frequency.setTargetAtTime(s*[1,1.005,.5][t],a,.06)),o.f.frequency.setTargetAtTime(240+t*520+n*220,a,.08),o.g.gain.setTargetAtTime(e?.055+n*.03+t*.02:0,a,.12),this.reifen.g.gain.setTargetAtTime(e&&r?.045:0,a,.05),this.reifen.f.frequency.setTargetAtTime(1150+t*500,a,.1),this.wind.g.gain.setTargetAtTime(e?Math.max(0,t-.5)*.12+(i?.06:0):0,a,.15)}ton(e,t,n,r,i=`sine`,a=0){let o=this.c,s=o.currentTime+a,c=o.createOscillator(),l=o.createGain();c.type=i,c.frequency.setValueAtTime(e,s),c.frequency.exponentialRampToValueAtTime(Math.max(20,t),s+n),l.gain.setValueAtTime(0,s),l.gain.linearRampToValueAtTime(r,s+.012),l.gain.exponentialRampToValueAtTime(8e-4,s+n),c.connect(l).connect(this.aus),c.start(s),c.stop(s+n+.02)}zisch(e,t,n,r,i=1,a=0){let o=this.c,s=o.currentTime+a,c=o.createBufferSource();c.buffer=this.rausch,c.loop=!0;let l=o.createBiquadFilter();l.type=`bandpass`,l.Q.value=i,l.frequency.setValueAtTime(e,s),l.frequency.exponentialRampToValueAtTime(t,s+n);let u=o.createGain();u.gain.setValueAtTime(0,s),u.gain.linearRampToValueAtTime(r,s+.03),u.gain.exponentialRampToValueAtTime(8e-4,s+n),c.connect(l).connect(u).connect(this.aus),c.start(s,Math.random()),c.stop(s+n+.02)}mache(e,t=1){if(!this.c||this.stumm)return;let n=this.c.currentTime;if(n-(this.zuletzt.get(e)??-9)<.05)return;this.zuletzt.set(e,n);let r=(e,n,r,i,a,o)=>this.ton(e,n,r,i*t,a,o),i=(e,n,r,i,a,o)=>this.zisch(e,n,r,i*t,a,o);switch(e){case`turbo`:i(500,3200,.55,.34,.8),r(170,520,.4,.12,`triangle`);break;case`kiste`:r(660,670,.12,.14,`triangle`),r(880,890,.14,.14,`triangle`,.07),r(1175,1180,.22,.14,`triangle`,.14);break;case`futter`:{let e=this.c.currentTime;this.leiter=e-this.leiterZeit<.9?Math.min(7,this.leiter+1):0,this.leiterZeit=e;let t=784*2**([0,2,4,7,9,12,14,16][this.leiter]/12);r(t,t*1.02,.16,.1,`triangle`),r(t*2,t*2,.1,.035,`sine`,.03),i(2600,1500,.05,.12,1.4),i(3100,1700,.04,.09,1.4,.05);break}case`kistenknack`:i(1200,500,.09,.3,.8),i(2400,900,.12,.14,1,.04),[659,880,1175].forEach((e,t)=>r(e,e,.18,.08,`triangle`,.05+t*.06));break;case`turbofeld`:i(500,3800,.35,.24,1.2),r(300,1200,.3,.12,`triangle`),r(600,1800,.24,.05,`triangle`,.05);break;case`treffer`:r(900,160,.75,.16,`triangle`),i(900,200,.3,.22,.7);break;case`huepfer`:r(210,330,.09,.09,`triangle`);break;case`landung`:r(130,60,.18,.28),i(300,120,.16,.2,.8);break;case`rempler`:r(190,80,.13,.26,`triangle`),i(700,260,.1,.16,.8);break;case`zahl`:r(440,440,.2,.18,`triangle`);break;case`los`:r(880,880,.5,.2,`triangle`),r(1320,1320,.5,.1,`triangle`);break;case`werfen`:i(500,1900,.25,.24,1.5);break;case`ablegen`:r(300,110,.2,.2,`sine`),r(240,90,.2,.14,`sine`,.09);break;case`rutschen`:i(1900,600,.6,.18,1.2),r(700,380,.5,.06);break;case`blase`:r(420,980,.3,.12);break;case`blaseweg`:r(1300,2300,.07,.16),i(3e3,5e3,.08,.1);break;case`zoomies`:for(let e=0;e<6;e++)r(520*1.12**e,560*1.12**e,.13,.1,`triangle`,e*.06);break;case`storch`:i(260,420,.18,.2,1,0),i(260,420,.18,.2,1,.33),i(260,420,.18,.2,1,.66);break;case`runde`:r(784,784,.16,.13,`triangle`),r(1047,1047,.3,.13,`triangle`,.13);break;case`ziel`:[523,659,784,1047,1319].forEach((e,t)=>r(e,e,.42,.13,`triangle`,t*.11));break;case`klick`:r(520,430,.05,.1,`triangle`);break;case`los_rad`:r(740,700,.03,.05,`square`);break;case`stufe`:r(620,1e3,.12,.08,`triangle`);break;case`bellen`:for(let[e,t]of[[0,1],[.2,.9]])r(330*t,120*t,.17,.3,`sawtooth`,e),r(165*t,70*t,.2,.34,`triangle`,e),i(900,300,.15,.3,.9,e);i(300,1400,.5,.12,.6,.22);break;case`wolle`:for(let e=0;e<5;e++)r(300+e*70,420+e*70,.08,.1,`triangle`,e*.05);i(1400,500,.35,.1,1.4);break;case`entwirrt`:r(500,1100,.12,.12,`triangle`),i(2200,3400,.1,.1);break;case`dose`:i(4200,2e3,.09,.26,2.5),r(1500,700,.1,.08,`triangle`,.02);for(let e=0;e<5;e++)i(2600,1400,.05,.13,1.4,.16+e*.07);r(784,790,.2,.1,`triangle`,.3),r(988,990,.24,.1,`triangle`,.4);break;case`roboter`:r(180,420,.5,.07,`sawtooth`),i(700,1500,.6,.12,1.5),r(1200,1200,.07,.09,`square`,.1),r(1600,1600,.07,.09,`square`,.22);break;case`warnung`:for(let e=0;e<4;e++)r(e%2?1400:1050,e%2?1400:1050,.09,.1,`square`,e*.13);break;case`platsch`:i(900,260,.28,.26,.7),i(3200,1200,.16,.1,1,.04);break;case`kunst`:r(880,1320,.16,.1,`triangle`),r(1320,1760,.18,.08,`triangle`,.09);break;case`stern`:r(1047,1050,.3,.12,`triangle`),r(1568,1570,.4,.08,`triangle`,.06);break;case`hupe`:r(330,325,.22,.1,`square`)}}};function ry(e,t=!1){e.traverse(e=>{let n=e;if(n.geometry?.dispose(),e.isInstancedMesh&&e.dispose(),t)for(let e of[n.material??[]].flat())for(let t of[...Object.values(e),...Object.values(e.uniforms??{}).map(e=>e.value)])t?.isTexture&&!t.isCubeTexture&&!t.isRenderTargetTexture&&t.dispose()})}var iy=Math.PI;function ay(t,n){let r=new w;for(let i of[-.52,.52])for(let a of[-.72,.72])for(let o=0;o<t;o++)r.dazu(G(.36,.15,22).rotateX(iy/2),o%3==1?e(n===1?`#f2b632`:n===2?`#dfe5e8`:`#c97a3d`,.6):k,{x:i+Math.sin(o*2.1+n)*.03,z:a+Math.cos(o*1.7)*.03,y:.15+o*.28});let i=t*.28+.06;for(let e=0;e<6;e++)r.dazu(L(.36,.09,2.6,.02,1),z([`#c98f56`,`#b67c45`,`#d9a468`][e%3]),{x:-.93+e*.372,y:i});return r.dazu(L(.86,.46,.05,.02,1),z(`#8d5c38`),{y:i*.5,z:1.13}).dazu(new q(.4,.4),U(`#fff`),{y:i*.5,z:1.165},F[[`nr1`,`nr2`,`nr3`][n-1]]),r}function oy(e){let t={farbe:{gold:`#f5b92e`,silber:`#dbe4ea`,bronze:`#c9793c`}[e],rau:.18,metall:.9},n=new w;n.dazu(L(.5,.14,.5,.03),z(`#5a3a22`),{y:.07}).dazu(L(.4,.12,.4,.03),z(`#7a5030`),{y:.2}).dazu(j([[.17,.26],[.1,.32],[.05,.42],[.09,.5],[.26,.62],[.34,.86],[.355,1.06],[.32,1.06],[.29,.86],[.05,.66]],32),t);for(let e of[-1,1])n.dazu(new N(.17,.035,8,20,iy).rotateZ(-e*iy/2),t,{x:e*.33,y:.85});n.dazu(new q(.26,.26),U(`#fff`),{y:.84,z:.35,rx:-.12},F.pfoteHell);for(let e=0;e<12;e++)n.dazu(P(.075,9,6),U([`#a5623a`,`#e07a3a`,`#7fae45`,`#d9a24a`][e%4],.8),{x:Math.sin(e*2.4)*.2*Math.sqrt(e/12),z:Math.cos(e*2.4)*.2*Math.sqrt(e/12),y:1.08+(1-e/12)*.08});return n}var sy=class{welt;ich;gruppe=new te;fx=new lt;plaetze=[];mitte=new M;w;pokal=null;basis;zeit=0;constructor(e,t,n,r,i){this.welt=e,this.ich=n;let a=e.strecke,o=a.punkt(24,0);this.w=o.w,this.mitte.set(o.x,o.y,o.z);let s=new nt(E(`napf`),_t(),t.length);s.castShadow=s.receiveShadow=!0,this.gruppe.add(s);let c=[[0,0,5],[2.75,.2,3],[-2.75,.2,2],[5.5,-.3,0],[-5.5,-.3,0],[5.7,3,0],[-3.3,4.4,0],[3,4.6,0]];t.forEach((e,t)=>{let[n,r,i]=c[t],o=a.punkt(24+r,n),l=gn(),u=i?i*.28+.105:0;if(l.x=o.x,l.z=o.z,l.y=o.y+u,l.w=o.w-n*.05,l.lage.ende=`sieg`,e.zurueck(),e.fzg.stufe(!0,!0),e.gruppe.visible=!0,this.gruppe.add(e.gruppe),this.plaetze.push({k:e,s:l,a:t*.7}),i){let e=ay(i,t+1).netz();e.position.set(o.x,o.y,o.z),e.rotation.y=l.w,this.gruppe.add(e)}let d=a.punkt(24+r+1.75,n*1.02);s.setMatrixAt(t,new ar().compose(new M(d.x,d.y+.32,d.z),new f,new M(1.5,1.5,1.5)))});let l=new w;for(let e of[-10.4,10.4]){let t=a.punkt(25,e);l.dazu(K([t.x,t.y-.4,t.z],[t.x,t.y+6,t.z],.09,8),z(`#e2c08a`))}this.gruppe.add(l.netz(),this.fx.netz);let u=this.plaetze[n].s;this.basis={x:u.x,y:u.y,z:u.z},r&&(this.pokal=oy(r).netz(),this.pokal.castShadow=!0,this.gruppe.add(this.pokal)),i.add(this.gruppe)}schritt(e,t){this.zeit+=e;let n=this.zeit;for(let t of this.plaetze)t.s.lage.ende=`sieg`,t.k.schritt(e,n+t.a,t.s,this.fx,null,!1),Math.random()<e*.3&&t.k.bew.mache(`jubel`);if(Math.random()<e*22){let e=[`#e23b2c`,`#f3b52e`,`#2f7fd6`,`#3aa35a`,`#fff4dc`,`#c65cff`],t=(Math.random()-.5)*18,n=Math.random()*8-1;this.fx.neu({x:this.mitte.x+Math.cos(this.w)*t+Math.sin(this.w)*n,y:this.mitte.y+6+Math.random()*2,z:this.mitte.z-Math.sin(this.w)*t+Math.cos(this.w)*n,vx:Math.random()-.5,vz:Math.random()-.5,schwer:1.1,brems:.7,dauer:4.5,gr:.14,farbe:e[Math.floor(Math.random()*6)],bild:s.kruemel,vdreh:7})}if(this.pokal){let e=H(.8,2,n);this.pokal.visible=e>.01;let t=this.plaetze[this.ich].k.fzg.fahrer.masse.hoehe;this.pokal.position.set(this.basis.x+Math.sin(this.w)*.1,this.basis.y+1.25+t+(1-e)*2.4+Math.sin(n*1.8)*.06,this.basis.z+Math.cos(this.w)*.1),this.pokal.rotation.y=this.w+Math.sin(n*.9)*.6,this.pokal.scale.setScalar(.85*e+.001)}this.fx.schritt(e);let r=this.w+Math.sin(n*.22)*.14,i=t.aspect<1.6?1.6/t.aspect:1,a=(15.4-1.2*H(0,4,n))*i;t.position.set(this.mitte.x+Math.sin(this.w)*3+Math.sin(r)*a,this.mitte.y+3.5,this.mitte.z+Math.cos(this.w)*3+Math.cos(r)*a),t.up.set(0,1,0),t.lookAt(this.mitte.x+Math.sin(this.w)*1,this.mitte.y+1.55,this.mitte.z+Math.cos(this.w)*1),t.fov!==46&&(t.fov=46),t.view={enabled:!0,fullWidth:1e3,fullHeight:1e3,offsetX:-140,offsetY:0,width:1e3,height:1e3},t.updateProjectionMatrix(),this.welt.schritt(n,t,this.mitte)}freigeben(e){for(let e of this.plaetze)this.gruppe.remove(e.k.gruppe);e.remove(this.gruppe),ry(this.gruppe,!0)}},Y=Math.PI,X=x(`#dfe6ea`,.16),cy=x(`#9aa4ab`,.34),ly=U(`#34393e`,.6),uy=U(`#15120f`),dy=x(`#e2b75a`,.2),fy=U(`#a35a30`,.95),py={farbe:`#fff6cf`,rau:.08,metall:0};function my(t,n){let r={rz:Y/2},i=e=>{e(1),e(-1)},a=e=>({rz:e>0?-Y/2:Y/2});switch(t){case`mofa`:n.dazu(new N(.88,.12,_a()<.6?5:9,_a()<.6?14:30),k,{ry:Y/2,sz:3.6}),i(t=>n.dazu(G(.86,.035,26),e(`#f7f1df`,.5),{ry:Y/2,x:t*.36})),n.dazu(V(.77,.77,.5,26),X,r),n.dazu(V(.24,.24,1,14),X,r);for(let e=0;e<9;e++)i(t=>{let r=e/9*Y*2;n.dazu(K([t*.4,Math.cos(r)*.2,Math.sin(r)*.2],[t*.27,Math.cos(r+.35)*.76,Math.sin(r+.35)*.76],.018,4),x(`#f4f6f7`,.2))});break;case`skate`:n.dazu(j([[.2,-.46],[.86,-.5],[1,-.34],[1,.34],[.86,.5],[.2,.46]],20),e(`#ffb52e`,.35),r),i(e=>{n.dazu(V(.42,.42,.06,14),X,{x:e*.48,rz:Y/2}),n.dazu(V(.17,.17,.12,8),ly,{x:e*.52,rz:Y/2})});break;case`schlauch`:n.dazu(j([[.5,-.4],[.72,-.5],[.92,-.44],[1,-.2],[1.005,0],[1,.2],[.92,.44],[.72,.5],[.5,.4]],26),k,r);for(let e=0;e<12;e++){let t=e/12*Y*2;n.dazu(L(.66,.05,.09,.01,1),k,{y:Math.cos(t)*.995,z:Math.sin(t)*.995,rx:t})}i(t=>{n.dazu(j([[.001,.26],[.24,.3],[.4,.22],[.52,.42]],22),e(`#ffd23c`,.3),a(t));for(let e=0;e<4;e++){let r=e/4*Y*2;n.dazu(P(.06,7,5),X,{x:t*.3,y:Math.cos(r)*.32,z:Math.sin(r)*.32})}});break;case`boller`:n.dazu(V(1,1,.8,26),x(`#6d767c`,.45),r),n.dazu(V(.93,.93,.92,24),z(`#c98f56`),r),i(e=>{for(let t=0;t<3;t++)n.dazu(L(.04,1.72-Math.abs(t-1)*.22,.5,.01,1),z(t===1?`#dba567`:`#cf9559`),{x:e*.47,z:(t-1)*.54});n.dazu(L(.06,.24,1.5,.01,1),z(`#9b6536`),{x:e*.52,rx:.6}),n.dazu(V(.2,.24,.26,12),cy,{x:e*.58,rz:Y/2})});break;case`blume`:n.dazu(j([[.62,-.4],[.9,-.5],[1,-.2],[1,.2],[.9,.5],[.62,.4]],26),U(`#4d4458`,.85),r),i(t=>{n.dazu(j([[.001,.3],[.64,.36]],22),e(`#6b4bb0`,.35),a(t));for(let r=0;r<6;r++){let i=r/6*Y*2;n.dazu(P(.2,10,7),e(`#fff6ea`,.4),{x:t*.38,y:Math.cos(i)*.36,z:Math.sin(i)*.36,sx:.4})}n.dazu(P(.2,12,8),e(`#ffc93a`,.35),{x:t*.42,sx:.6})});break;case`hotrod`:n.dazu(j([[.58,-.46],[.86,-.5],[.97,-.42],[1,-.25],[1,.25],[.97,.42],[.86,.5],[.58,.46]],32),k,r),i(t=>{n.dazu(G(.74,.035,30),e(`#f6efdc`,.5),{ry:Y/2,x:t*.49}),n.dazu(j([[.001,.2],[.2,.22],[.5,.12],[.55,.42],[.62,.48]],26),X,a(t));for(let r=0;r<5;r++){let i=r/5*Y*2;n.dazu(L(.08,.38,.14,.03,1),e(`#d8412f`,.3),{x:t*.24,y:Math.cos(i)*.32,z:Math.sin(i)*.32,rx:i})}n.dazu(P(.15,10,7),X,{x:t*.3,sx:.7})});break;case`pram`:n.dazu(new N(.93,.07,_a()<.6?4:8,_a()<.6?14:32),e(`#f7f3e8`,.6),{ry:Y/2,sz:4.6}),n.dazu(G(.84,.04,30),X,{ry:Y/2,sz:4});for(let e=0;e<12;e++){let t=e/12*Y*2;n.dazu(K([e%2?.28:-.28,Math.cos(t)*.12,Math.sin(t)*.12],[0,Math.cos(t)*.84,Math.sin(t)*.84],.016,4),X)}n.dazu(V(.14,.14,.95,12),X,r),i(t=>n.dazu(P(.15,10,7),e(`#16857f`,.3),{x:t*.46,sx:.6}));break;case`karre`:n.dazu(j([[.5,-.4],[.76,-.5],[.94,-.36],[1,0],[.94,.36],[.76,.5],[.5,.4]],26),k,r);for(let e=0;e<14;e++)i(t=>{let r=(e+(t>0?.5:0))/14*Y*2;n.dazu(L(.36,.06,.1,.01,1),k,{x:t*.2,y:Math.cos(r)*.97,z:Math.sin(r)*.97,rx:r})});i(t=>{n.dazu(j([[.001,.34],[.16,.36],[.3,.2],[.52,.4]],22),e(`#e23b2c`,.35),a(t)),n.dazu(P(.1,8,6),X,{x:t*.38})})}}function hy(e,t,n,r,i,a,o,s,c=3,l=0){let u=Math.cos(l),d=Math.sin(l),f=a/c,p=(e,i,a,o=0)=>({x:t+e*u+a*d,y:n+i,z:r-e*d+a*u,ry:l+o});e.dazu(L(i,.03,o,.01,1),s[1],p(0,.015,0));for(let t=0;t<c;t++){let n=s[t%s.length],r=f*(t+.5);for(let t of[-1,1])e.dazu(L(.028,f*.8,o,.01,1),n,p(t*i*.5,r,0)),e.dazu(L(i,f*.8,.028,.01,1),n,p(0,r,t*o*.5))}for(let t of[-1,1])for(let n of[-1,1]){e.dazu(L(.05,a,.05,.01,1),s[1],p(t*(i*.5-.035),a/2,n*(o*.5-.035)));for(let r=0;r<c;r++)e.dazu(P(.01,6,4),cy,p(t*(i*.5+.016),f*(r+.5),n*(o*.5-.035)))}}var gy=(e,t,n,r)=>new mi(e,e,t,_a()<.6?7:16,1,!0,n,r).rotateZ(Y/2),_y=(e,t,n,r=.05,i=.014)=>{e.dazu(B([t,[(t[0]+n[0])/2,(t[1]+n[1])/2-r,(t[2]+n[2])/2],n],i,8,5),U(`#e2cf9e`,.95))},e2={mango:()=>({sitz:[.68,-.2],raeder:[{x:.12,z:.78,r:.28,b:.12,lenkt:!0},{x:.12,z:-.62,r:.28,b:.13,lenkt:!1},{x:-.86,z:-.12,r:.22,b:.11,lenkt:!1}],radArt:`mofa`,auspuff:[[.32,.3,-.98]],lenkradFarbe:e(`#22262c`),lenker:!0,aufbau:(t,n,r)=>{let i=e(`#1f8a86`,.24),a=e(`#fff4dc`,.3),o=e(`#f4ead2`,.28),s=.06;t.dazu(B([[0,.86,.5],[s,.6,.38],[s,.42,.16],[s,.4,-.16],[s,.52,-.4],[s,.6,-.55]],.05,26,10),i),t.dazu(L(.17,.2,.46,.08),i,{x:s,y:.47,z:-.04}),t.paar(()=>K([.085,.58,-.46],[.1,.28,-.62],.022),cy,{x:0}),t.dazu(ca(.105,.24,14),o,{x:s,y:.63,z:.24,rx:Y/2-.75}).dazu(V(.035,.035,.03,10),X,{x:s,y:.745,z:.29,rx:.6});for(let e=0;e<5;e++)t.dazu(L(.19,.018,.17,.006,1),x(`#aeb7bc`,.4),{x:s,y:.24+e*.03,z:.06});t.dazu(V(.1,.1,.2,16),cy,{x:s,y:.24,z:-.1,rz:Y/2}).dazu(L(.02,.05,.52,.01,1),ly,{x:.16,y:.27,z:-.36}),t.dazu(K([-.07,.25,-.1],[.24,.25,-.1],.014),X).dazu(L(.1,.03,.07,.01,1),k,{x:.26,y:.25,z:-.1}),t.dazu(K([.02,.28,.78],[-.05,.92,.47],.024),X).dazu(K([.22,.28,.78],[.13,.92,.47],.024),X),t.dazu(gy(.32,.17,.2,2.1),i,{x:.12,y:.28,z:.78}).dazu(gy(.32,.18,-2,2.3),i,{x:.12,y:.28,z:-.62}),t.dazu(j([[.001,-.12],[.07,-.09],[.105,0],[.115,.02],[.095,.03]],20),i,{x:.05,y:.86,z:.62,rx:Y/2}).dazu(P(.094,14,9),py,{x:.05,y:.86,z:.63,sz:.5}),t.dazu(fa(.12),U(`#fff`),{x:.05,y:.66,z:.62,rx:-.35},F.nr9).dazu(V(.127,.127,.014,22),i,{x:.05,y:.658,z:.61,rx:Y/2-.35}),t.dazu(L(.32,.1,.52,.05),U(`#7a4326`,.7),{x:.02,y:.62,z:-.26}).dazu(new q(.16,.16),U(`#fff`),{x:.05,y:.673,z:-.42,rx:-Y/2},F.flicken);for(let e of[-.03,.15])t.dazu(K([e,.6,-.5],[e,.62,-.98],.014),X);t.dazu(K([-.05,.62,-.96],[.17,.62,-.96],.014),X),t.dazu(L(.3,.17,.28,.02),U(`#c99a62`,.9),{x:.06,y:.72,z:-.82}).dazu(L(.31,.175,.03,.01,1),U(`#d8412f`),{x:.06,y:.72,z:-.82}).dazu(L(.03,.175,.29,.01,1),U(`#d8412f`),{x:.06,y:.72,z:-.82}),t.dazu(new q(.26,.12),e(`#fff`,.4),{x:.06,y:.5,z:-.96,ry:Y,rx:-.12},F.veto).dazu(P(.04,10,7),e(`#ff3b2a`,.15),{x:.06,y:.6,z:-.98,sz:.6}),s2(t,.32,.27,-.98,.7,X);let c=[z(`#d9a566`),z(`#b67c48`),z(`#e3b77c`)];for(let e of[.24,-.4])t.dazu(K([.04,.4,e],[-.62,.36,e],.026),cy);t.dazu(K([-.38,.33,.36],[-.38,.33,-.5],.022),cy).dazu(K([-.66,.24,-.12],[-.86,.22,-.12],.024),cy),hy(t,-.52,.37,-.06,.46,.3,.86,c),t.dazu(L(.4,.08,.4,.04),U(`#3f7fbf`,.95),{x:-.52,y:.44,z:-.24});for(let[n,r,i,a]of[[-.62,.24,.55,`#d8352a`],[-.44,.27,.56,`#e2583a`],[-.53,.12,.57,`#a9c23a`],[-.64,.06,.53,`#d8352a`],[-.4,.1,.54,`#c9d044`],[-.52,.24,.66,`#d8352a`]])t.dazu(P(.085,12,9),e(a,.3),{x:n,y:i,z:r,sy:.92}).dazu(K([n,i+.06,r],[n+.015,i+.11,r],.007,4),z(`#6b4326`));t.dazu(new q(.5,.19),U(`#fff`),{x:-.768,y:.52,z:-.06,ry:-Y/2},F.pfoteHell),t.dazu(gy(.26,.15,-.9,1.9),o,{x:-.86,y:.22,z:-.12}),t.dazu(j([[.001,-.06],[.05,-.04],[.062,.02]],14),a,{x:-.52,y:.6,z:.41,rx:Y/2}).dazu(P(.052,10,7),py,{x:-.52,y:.6,z:.425,sz:.5}),t.dazu(B([[0,r.y,r.z],[0,.92,.49]],.024,3,8),X)},wackel:{fuss:[-.72,.62,-.44],bau:t=>{t.dazu(V(.007,.011,.95,5),X,{y:.47}),t.dazu(io([[0,0],[-.3,.06],[0,.17]],.008,.003,!1),U(`#e2352a`),{y:.76,ry:-Y/2}).dazu(P(.03,8,6),e(`#ffd23c`),{y:.96})}}}),kiki:()=>{let t=[];for(let[e,n]of[[.5,!0],[-.46,!1]])for(let r of[.11,-.11])t.push({x:.45,z:e+r,r:.105,b:.12,lenkt:n},{x:-.45,z:e+r,r:.105,b:.12,lenkt:n});return{sitz:[.52,-.18],raeder:t,radArt:`skate`,auspuff:[[.22,.36,-.78],[-.22,.36,-.78]],lenkradFarbe:e(`#2f9c93`),aufbau:(t,n,r)=>{let i=U(`#a4632f`,.55),a=U(`#6e3d1c`,.6),o=U(`#e9cfa0`,.95),s=e(`#e0402f`,.35),c=e(`#fff4dc`,.45);t.dazu(ea([[.94,.27],[.995,.29],[1,.33],[1,.62]],.45,.72,9,.04,44),i),t.dazu(ea([[.9,.33],[.9,.6]],.45,.72,9,.02,32),o),t.dazu(ea([[1,.595],[1.03,.6],[1.035,.63],[1,.645]],.45,.72,9,.06,40,void 0,!0),dy);let l=1.02,u=(e,t,n,r=!1)=>({x:e,y:.6+Math.cos(l)*t+Math.sin(l)*n,z:-.76-Math.sin(l)*t+Math.cos(l)*n,rx:r?l:-1.02,...r?{ry:Y}:{}});t.dazu(L(.88,.64,.13,.06),i,u(0,.32,0)).dazu(L(.8,.56,.02,.01,1),o,u(0,.32,.066)).dazu(L(.5,.18,.03,.012,1),U(`#d9b27a`,.95),u(0,.18,.08));let d=(e,n,r,i)=>{t.dazu(new q(i,i),U(`#fff`,.7),u(e,n,-.068,!0),r)};d(.24,.44,F.reise1,.25),d(-.2,.42,F.reise2,.3),d(.1,.17,F.reise3,.24),d(-.26,.16,F.veto,.2);for(let e of[-.41,.41])for(let n of[.05,.6])t.dazu(P(.075,10,7),dy,u(e,n,0));for(let e of[-.24,.24])t.dazu(L(.075,.36,.02,.008,1),a,{x:e,y:.46,z:.73}).dazu(L(.1,.09,.03,.012,1),dy,{x:e,y:.55,z:.742});for(let e of[-1,1])for(let n of[-1,1])t.dazu(P(.1,12,8),dy,{x:e*.415,y:.33,z:n*.68,sy:.8});t.dazu(B([[-.13,.5,.73],[-.12,.51,.84],[0,.51,.87],[.12,.51,.84],[.13,.5,.73]],.026,18,8),a),t.dazu(fa(.115),U(`#fff`),{y:.38,z:.74},F.nr10),t.paar(()=>new q(.24,.24),U(`#fff`,.7),{x:.463,y:.46,z:.14,ry:Y/2},F.reise3),t.dazu(new q(.26,.26),U(`#fff`,.7),{x:.463,y:.45,z:-.24,ry:Y/2},F.reise1).dazu(new q(.28,.28),U(`#fff`,.7),{x:-.463,y:.45,z:-.24,ry:-Y/2},F.reise2);for(let n of[-.45,.45])for(let r of[.5,-.46]){t.dazu(L(.17,.035,.42,.012,1),cy,{x:n,y:.185,z:r}).dazu(L(.19,.05,.44,.02,1),c,{x:n,y:.225,z:r}),t.dazu(P(.115,14,9),s,{x:n,y:.28,z:r+.11,sx:.88,sy:.72,sz:1.05}).dazu(L(.185,.13,.24,.05),s,{x:n,y:.29,z:r-.08}).dazu(V(.09,.1,.2,14),s,{x:n,y:.4,z:r-.09}).dazu(V(.1,.1,.045,14),c,{x:n,y:.5,z:r-.09});for(let e=0;e<3;e++)t.dazu(L(.12,.014,.02,.005,1),c,{x:n,y:.37+e*.045-(e?0:.01),z:r+.04-e*.008-(e?.02:0),rx:.5});t.dazu(P(.045,8,6),e(`#2f9c93`,.4),{x:n,y:.15,z:r+.24});for(let e of[.11,-.11])t.dazu(V(.022,.022,.17,7),cy,{x:n,y:.105,z:r+e,rz:Y/2})}t.dazu(L(.6,.12,.5,.055),U(`#2f9c93`,.95),{y:.4,z:-.24}),t.dazu(V(.075,.075,.56,14),U(`#f2c14e`,.95),{y:.64,z:.55,rz:Y/2}).dazu(V(.077,.077,.08,14),U(`#fff4dc`,.95),{x:.14,y:.64,z:.55,rz:Y/2}).dazu(V(.077,.077,.08,14),U(`#fff4dc`,.95),{x:-.14,y:.64,z:.55,rz:Y/2}),o2(t,.34,.68,.66,.06,dy),s2(t,.22,.33,-.78,.1),s2(t,-.22,.33,-.78,.1),a2(t,r,.42,.44)},wackel:{fuss:[.4,.92,-1.26],bau:t=>{t.dazu(V(.006,.006,.42,5),X,{y:.21}).dazu(L(.02,.2,.13,.01,1),e(`#ffb52e`,.4),{y:.46}).paar(()=>new q(.12,.12),U(`#fff`),{x:.012,y:.46,ry:Y/2},F.pfoteHell)}}}},rosso:()=>{let t=[...c2.vorn(.6,.88,.23,.19),...c2.hinten(.62,-.6,.29,.26)];return{sitz:[.46,-.3],raeder:t,radArt:`schlauch`,auspuff:[[.2,.55,-.98]],lenkradFarbe:e(`#22262c`),aufbau:(n,r,i)=>{let a=e(`#e8431f`,.22),o=e(`#ffd23c`,.28),s=U(`#23262b`,.45);i2(n,t,cy),n.paar(()=>B([[.14,.3,1.18],[.24,.27,.9],[.33,.25,.4],[.36,.25,-.2],[.33,.29,-.62],[.3,.34,-.84]],.036,30,10),a,{});for(let[e,t]of[[.62,.29],[.1,.35],[-.42,.35],[-.84,.3]])n.dazu(K([-t,e<-.8?.34:.255,e],[t,e<-.8?.34:.255,e],.028,8),a);n.dazu(B([[.3,.3,-.62],[.31,.74,-.74],[.2,.96,-.78],[0,1,-.79],[-.2,.96,-.78],[-.31,.74,-.74],[-.3,.3,-.62]],.034,34,10),a),n.paar(()=>K([.29,.66,-.72],[.31,.3,-.98],.022),a,{}),n.dazu(B([[-.34,.24,1],[-.33,.24,1.22],[-.2,.25,1.32],[.2,.25,1.32],[.33,.24,1.22],[.34,.24,1]],.032,30,9),X),n.dazu(j([[.001,.05],[.15,.045],[.21,.01],[.225,0],[.21,-.012]],26),X,{y:.52,z:1.1,rx:Y/2-.35}).dazu(fa(.155),U(`#fff`),{y:.543,z:1.154,rx:-.35},F.nr11).dazu(K([0,.32,1.1],[0,.5,1.08],.02),cy);for(let e of[-1,1]){n.dazu(L(.16,.2,.72,.06),o,{x:e*.5,y:.27,z:.14}).dazu(L(.165,.05,.725,.01,1),s,{x:e*.5,y:.24,z:.14}),n.dazu(new q(.34,.17),U(`#fff`,.5),{x:e*.584,y:.3,z:.2,ry:e*Y/2},F.veto);for(let t of[-.15,.43])n.dazu(P(.016,7,5),X,{x:e*.583,y:.33,z:t});for(let t of[.3,-.06])n.dazu(K([e*.34,.26,t],[e*.46,.27,t],.02),cy)}n.dazu(L(.5,.07,.5,.03),s,{y:.31,z:-.3}).dazu(L(.5,.42,.07,.035),s,{y:.52,z:-.6,rx:-.22}).paar(()=>L(.06,.22,.42,.03),s,{x:.25,y:.4,z:-.36}).dazu(new q(.24,.24),U(`#fff`),{y:.55,z:-.648,ry:Y,rx:.22},F.flicken),n.dazu(V(.05,.05,.03,12),cy,{x:.41,y:.29,z:-.6,rz:Y/2});for(let e of[1,-1])n.dazu(K([.41,.36+e*.1,.62],[.41,.29+e*.052,-.6],.012,4),U(`#4b4640`,.5));n.dazu(ca(.1,.34,16),e(`#d2281e`,.2),{x:.16,y:.5,z:-.86,rx:Y/2-.12}).dazu(V(.045,.05,.09,12),ly,{x:.18,y:.55,z:-1,rx:Y/2}).dazu(new q(.14,.14),U(`#fff`),{x:.262,y:.5,z:-.86,ry:Y/2},F.stern);for(let e of[-.78,-.92])n.dazu(G(.108,.014,18),U(`#e2cf9e`,.95),{x:.16,y:.5,z:e});n.dazu(L(.26,.14,.02,.01,1),e(`#13372d`,.4),{x:-.14,y:.42,z:-.87}).dazu(new q(.25,.13),U(`#fff`,.5),{x:-.14,y:.42,z:-.882,ry:Y},F.veto),o2(n,.22,.42,1.2,.055,X),a2(n,i,.32,.72,cy)},dreht:{ort:[0,.36,.62],tempo:5,achse:`x`,bau:e=>{e.dazu(V(.018,.018,.8,8),X,{rz:Y/2}).dazu(G(.1,.016,20),cy,{x:.41,ry:Y/2});for(let t=0;t<4;t++)e.dazu(L(.014,.2,.02,.004,1),cy,{x:.41,rx:t*Y/4});for(let t of[-1,1])e.dazu(L(.022,.18,.03,.008,1),X,{x:t*.2,y:t*.08}).dazu(L(.13,.03,.09,.012,1),k,{x:t*.27,y:t*.17})}},wackel:{fuss:[-.31,.72,-.76],bau:t=>{t.dazu(V(.006,.01,.95,5),ly,{y:.47}).dazu(io([[0,0],[-.34,0],[-.26,.09],[-.34,.18],[0,.18]],.008,.003,!1),U(`#ffd23c`),{y:.76,ry:-Y/2}).dazu(P(.026,8,6),e(`#e8431f`),{y:.96})}}}},fjord:()=>{let t=[...c2.vorn(.6,.62,.28,.13),...c2.hinten(.62,-.58,.32,.14)];return{sitz:[.72,-.18],raeder:t,radArt:`boller`,auspuff:[[.26,.42,-.96],[-.26,.42,-.96]],lenkradFarbe:z(`#8a5530`),aufbau:(n,r,i)=>{let a=z(`#d8a566`),o=z(`#b67b45`),s=z(`#4fa8d8`,.5),c=z(`#eef4f6`,.5);i2(n,t,cy),n.dazu(L(.86,.06,1.5,.02),o,{y:.44});for(let e of[.62,-.58])n.dazu(L(.9,.12,.12,.03,1),o,{y:.35,z:e});for(let e of[-1,1]){for(let t=0;t<7;t++)n.dazu(L(.035,.44,.075,.012,1),t%2?c:s,{x:e*.475,y:.67,z:-.66+t*.22,rz:-e*.2});for(let[t,r]of[[.53,.47],[.84,.535]])n.dazu(L(.04,.07,1.5,.015,1),a,{x:e*r,y:t,z:0,rz:-e*.2});for(let t of[-.66,0,.66])n.dazu(P(.014,7,5),X,{x:e*.56,y:.84,z:t})}for(let e of[-1,1]){for(let t=0;t<4;t++)n.dazu(L(.11,.34,.035,.012,1),t%2?s:c,{x:-.3+t*.2,y:.63,z:e*.75,rx:e*.1});n.dazu(L(1,.07,.04,.015,1),a,{y:.8,z:e*.77})}n.paar(()=>B([[.36,.25,-.9],[.36,.17,-.7],[.36,.15,0],[.36,.16,.75],[.36,.26,1.06],[.36,.46,1.2],[.36,.6,1.12],[.36,.6,1.02]],.034,40,8),s,{}),n.dazu(K([-.36,.5,1.19],[.36,.5,1.19],.026),a);for(let e of[-.4,.3])n.paar(()=>K([.36,.16,e],[.36,.42,e],.022),cy,{});n.dazu(K([0,.36,.86],[0,.6,1.34],.026),o).dazu(ca(.03,.26,10),a,{y:.61,z:1.36,rz:Y/2}).dazu(L(.1,.09,.12,.02,1),cy,{y:.36,z:.84}),n.dazu(V(.15,.15,.025,24),s,{y:.63,z:.785,rx:Y/2+.1}).dazu(fa(.135),U(`#fff`),{y:.63,z:.802,rx:.1},F.nr12),n.dazu(L(.66,.15,.62,.06),U(`#e24b3a`,.95),{y:.55,z:-.24});for(let e of[-.2,0,.2])n.dazu(L(.05,.153,.625,.02,1),U(`#fff1d8`,.95),{x:e,y:.55,z:-.24});n.dazu(V(.1,.1,.74,16),U(`#7fa858`,.95),{y:.93,z:-.68,rz:Y/2});for(let e of[-.24,.24])n.dazu(G(.104,.014,16),U(`#8a5a2a`),{x:e,y:.93,z:-.68,ry:Y/2});for(let[e,t]of[[.42,.72],[-.42,.72]])n.dazu(j([[.05,0],[.056,.02],[.05,.12],[.03,.16]],12),py,{x:e,y:.86,z:t}).dazu(V(.06,.06,.02,12),ly,{x:e,y:.86,z:t}).dazu(j([[.001,.06],[.05,.02],[.06,0]],12),ly,{x:e,y:1.01,z:t}).dazu(G(.035,.007,12),ly,{x:e,y:1.09,z:t});_y(n,[.54,.86,.6],[.54,.86,-.1],.18),_y(n,[-.54,.86,.6],[-.54,.86,-.1],.18),n.paar(()=>new q(.3,.13),U(`#fff`,.5),{x:.503,y:.68,z:-.4,ry:Y/2,rx:-.2},F.veto),n.dazu(K([0,.46,-.84],[0,.72,-.98],.035),cy).dazu(V(.09,.1,.2,14),e(`#e8f0f2`,.3),{y:.76,z:-.93,rx:Y/2});for(let e of[-1.02,-1.16])n.dazu(G(.31,.014,30),X,{y:.76,z:e});for(let e=0;e<12;e++){let t=e/12*Y*2;n.dazu(B([[Math.cos(t)*.05,.76+Math.sin(t)*.05,-1.19],[Math.cos(t)*.24,.76+Math.sin(t)*.24,-1.19],[Math.cos(t)*.31,.76+Math.sin(t)*.31,-1.12],[Math.cos(t)*.31,.76+Math.sin(t)*.31,-1.02]],.006,5,4),X)}s2(n,.26,.39,-.96,.2),s2(n,-.26,.39,-.96,.2),a2(n,i,.5,.56,z(`#8a5530`))},dreht:{ort:[0,.76,-1.08],tempo:9,bau:t=>{t.dazu(P(.06,12,8),e(`#4fa8d8`),{sz:.8});for(let n=0;n<4;n++)t.dazu(io([[.03,-.03],[.2,-.11],[.27,-.03],[.22,.07],[.03,.03]],.008,.003),e(`#ff9a2b`,.3),{rz:n*Y/2,rx:.35})}},wackel:{fuss:[-.52,.86,-.7],bau:e=>{e.dazu(V(.012,.016,.85,6),z(`#e2b071`),{y:.42}).dazu(io([[0,0],[-.36,0],[-.36,.22],[0,.22]],.008,.003,!1),U(`#4fa8d8`),{y:.62,ry:-Y/2}).dazu(L(.014,.05,.36,.004,1),U(`#fff`),{y:.73,z:-.18})}}}},lavanda:()=>{let t=[...c2.vorn(.56,.64,.2,.15),...c2.hinten(.58,-.58,.25,.17)];return{sitz:[.54,-.14],raeder:t,radArt:`blume`,auspuff:[[.18,.34,-.84],[-.18,.34,-.84]],lenkradFarbe:z(`#a8683c`),aufbau:(n,r,i)=>{let a=e(`#7d5cc0`,.42),o=e(`#f3ecff`,.45);i2(n,t,cy);let s=_a()<.6?2:6,c=_a()<.6?3:7,l=(e,t,n)=>{let r=Math.sin(n*Y*.5)*(1-.09*t*n*n),i=.3+(1-Math.cos(n*Y*.5))*.44-.055*t*n*n*n;return[Math.cos(e)*r*.62,i,Math.sin(e)*r*1.02]};for(let e=0;e<8;e++){let t=new fn,r=[],i=[];for(let t=0;t<=c;t++)for(let n=0;n<=s;n++){let a=n/s;if(r.push(...l((e+a)/8*Y*2,Math.sin(a*Y),t/c)),t&&n){let e=(t-1)*(s+1)+n-1,r=e+s+1;i.push(e,e+1,r,r,e+1,r+1)}}t.setAttribute(`position`,new T(r,3)),t.setIndex(i),t.computeVertexNormals(),n.dazu(t,e%2?o:a);let u=e/8*Y*2,d=[.12,.35,.6,.82,1].map(e=>{let t=l(u,0,e);return[t[0]*1.012,t[1]-.012,t[2]*1.012]});n.dazu(B(d,.013,10,5),X).dazu(P(.032,9,7),dy,{x:d[4][0]*1.02,y:d[4][1]+.02,z:d[4][2]*1.02});let f=l(u,0,.5);f[2]>-.75&&n.dazu(K([f[0],f[1]+.01,f[2]],[f[0]*.35,.3,f[2]*.35],.009,4),X)}n.dazu(j([[.001,-.16],[.02,-.14],[.03,0]],10),dy,{y:.31}).dazu(K([0,.27,.72],[0,.27,-.66],.034),z(`#8a5530`));for(let e of[.64,-.58])n.paar(()=>B([[0,.27,e],[.2,.24,e],[.42,e>0?.2:.25,e]],.026,8,7),cy,{});n.dazu(L(.62,.13,.52,.06),U(`#ffd98a`,.95),{y:.42,z:-.2}).dazu(new q(.22,.22),U(`#fff`),{x:.14,y:.487,z:-.02,rx:-Y/2,ry:.3},F.flicken),n.dazu(V(.145,.145,.02,24),dy,{y:.63,z:.93,rx:Y/2-.5}).dazu(fa(.128),U(`#fff`),{y:.637,z:.943,rx:-.5},F.nr13),o2(n,.26,.7,.8,.06,dy);for(let e=0;e<7;e++){let t=-.05+(e-3)*.018,r=.16+e%3*.03;n.dazu(K([-.02,.7,.86],[t*1.8,.7+r,.84-e%2*.03],.005,3),U(`#6d8f4a`)).dazu(P(.018,6,5),U(`#8c68d8`,.8),{x:t*1.8,y:.72+r,z:.84-e%2*.03,sy:2.4})}n.dazu(L(.36,.16,.02,.01,1),e(`#13372d`,.4),{y:.46,z:-.99,rx:-.5}).dazu(new q(.34,.15),U(`#fff`,.5),{y:.462,z:-1.002,ry:Y,rx:.5},F.veto),s2(n,.18,.31,-.84,.24,dy),s2(n,-.18,.31,-.84,.24,dy),_y(n,[0,1.72,-.66],[.52,.74,-.7],-.02,.008),_y(n,[0,1.72,-.66],[-.52,.74,-.7],-.02,.008),a2(n,i,.36,.42,z(`#8a5530`))},wackel:{fuss:[0,.36,-.64],bau:e=>{e.dazu(V(.022,.026,1.4,9),z(`#a8683c`),{y:.7}).dazu(B([[0,1.36,0],[0,1.52,0],[0,1.6,-.08],[0,1.56,-.18],[0,1.45,-.2]],.028,16,8),z(`#8a5530`)),e.dazu(io([[-.02,.42],[-.02,1.36],[-.2,1.1],[-.46,.66],[-.56,.42],[-.3,.38]],.012,.004),U(`#fff1dc`,.95),{ry:-Y/2}),e.dazu(K([0,.42,0],[0,.4,-.6],.014),z(`#a8683c`)),e.paar(()=>new q(.2,.2),U(`#fff`),{x:.013,y:.6,z:-.2,ry:Y/2},F.flicken).paar(()=>new q(.17,.17),U(`#fff`),{x:.013,y:.92,z:-.13,ry:Y/2},F.pfoteHell)}}}},umbra:()=>{let t=[...c2.vorn(.62,.98,.27,.16),...c2.hinten(.74,-.62,.47,.36)];return{sitz:[.72,-.24],raeder:t,radArt:`hotrod`,auspuff:[[.56,.5,-.72],[-.56,.5,-.72]],lenkradFarbe:e(`#7a2018`),aufbau:(n,r,i)=>{let a=e(`#2f6f8f`,.38),o=e(`#f2b705`,.35),s=.62,c=.43;i2(n,t,cy);let l=_a()<.6?10:26,u=(e,t,r,i=0,o=Y*2,c=a)=>{n.dazu(new mi(e,e,Math.abs(r-t),o<6?Math.max(3,Math.round(l*o/6.28)):l,1,!0,i,o).rotateX(Y/2),c,{y:s,z:(t+r)/2})};u(c,.34,1),u(c,-.92,-.6),u(c,-.6,.34,-Y*.62,Y*1.24),u(.4,-.6,.34,-Y*.62,Y*1.24,U(`#5b4a3c`,.95));for(let e of[.36,.68,.98,-.62,-.9])n.dazu(G(.436,.022,30),e===.68?o:a,{y:s,z:e});u(.434,.44,.6,0,Y*2,o);for(let[e,t,n,r]of[[.84,.9,.5,.13],[-.2,1.45,.4,.2],[.1,-1.3,.35,.16],[-.76,-.8,.6,.12],[.86,-1.5,.3,.1]])u(.435,e-r/2,e+r/2,t,n,fy);n.dazu(B([[.4,.79,.34],[.41,.79,-.1],[.4,.79,-.58],[.2,1,-.62],[-.2,1,-.62],[-.4,.79,-.58],[-.41,.79,-.1],[-.4,.79,.34],[-.2,1,.36],[.2,1,.36]],.032,60,7,!0),U(`#6e3d1c`,.7)),n.dazu(new cs(.42,l),a,{y:s,z:.97}).dazu(new cs(.42,l),a,{y:s,z:-.89,ry:Y});for(let e=-3;e<=3;e++)n.dazu(L(.024,.52-Math.abs(e)*.055,.03,.008,1),X,{x:e*.09,y:.6,z:.99});n.dazu(G(.33,.026,28),X,{y:.6,z:.99}).dazu(V(.145,.145,.02,24),o,{y:.6,z:1.015,rx:Y/2}).dazu(fa(.13),U(`#fff`),{y:.6,z:1.028},F.nr14),n.dazu(new q(.4,.19),U(`#fff`,.5),{y:.6,z:-.905,ry:Y},F.veto).dazu(V(.05,.05,.05,10),dy,{x:.2,y:.86,z:-.92,rx:Y/2}),n.paar(()=>new q(.24,.24),U(`#fff`,.6),{x:.437,y:s,z:-.42,ry:Y/2},F.stern),n.dazu(L(.3,.14,.44,.03),cy,{y:1.03,z:.74}),n.paar(()=>L(.13,.12,.42,.035),e(`#d8412f`,.25),{x:.17,y:1.05,z:.74,rz:-.6});for(let e=0;e<3;e++){let t=.61+e*.13;n.dazu(j([[.03,0],[.034,.08],[.06,.14],[.052,.14]],12),X,{y:1.07,z:t,sy:.75}).dazu(fa(.05),uy,{y:1.17,z:t,rx:-Y/2}),n.paar(()=>B([[.2,1,t],[.36,.98,t-.02],[.47,.9,t-.06],[.52,.74,t-.16]],.028,12,7),X,{})}n.dazu(G(.09,.012,16),k,{y:1.02,z:.97});for(let e of[-1,1]){n.dazu(B([[e*.52,.74,.44],[e*.56,.52,.2],[e*.56,.48,-.2],[e*.56,.5,-.72]],.052,24,10),X).dazu(fa(.046),uy,{x:e*.56,y:.5,z:-.725,ry:Y});for(let t=0;t<4;t++)n.dazu(L(.02,.06,.05,.006,1),ly,{x:e*.612,y:.49,z:.05-t*.1})}n.paar(()=>B([[.2,.36,.86],[.36,.3,.96],[.56,.27,.98]],.034,10,8),cy,{}),o2(n,.4,.86,1,.1,X),n.paar(()=>K([.3,.7,.92],[.4,.82,.96],.018),X,{}),n.dazu(L(.66,.16,.56,.07),U(`#b23a2a`,.95),{y:.5,z:-.26}).dazu(new q(.22,.22),U(`#fff`),{x:-.12,y:.582,z:-.08,rx:-Y/2},F.flicken),a2(n,i,.72,.36,X)},wackel:{fuss:[0,1.03,-.76],bau:t=>{t.dazu(B([[0,0,0],[.012,.05,0],[-.012,.09,0],[.012,.13,0],[0,.17,0]],.009,18,5),X).dazu(on(.16,.034),e(`#fff3e2`,.3),{y:.22})}}}},figo:()=>{let t=[...c2.vorn(.52,.78,.29,.09),...c2.hinten(.56,-.56,.38,.1)];return{sitz:[.72,-.16],raeder:t,radArt:`pram`,auspuff:[[-.44,1.18,-.42]],lenkradFarbe:z(`#6b4326`),aufbau:(n,i,a)=>{let o=[z(`#b99a72`),z(`#94744e`),z(`#c9ad85`)],s=z(`#6f5233`),c=e(`#16857f`,.4),l=U(`#1f9a94`,.8);i2(n,t,X),n.dazu(L(.3,.07,1.9,.02),s,{y:.37,z:.06});for(let e of[.78,-.56])n.dazu(L(.86,.08,.12,.02,1),s,{y:.34,z:e});hy(n,0,.41,-.2,.78,.36,.86,o),hy(n,.02,.41,.6,.56,.28,.52,[z(`#d2a468`),z(`#a9763f`),z(`#c98f56`)],2,.05),n.dazu(L(.6,.03,.54,.01,1),z(`#c98f56`),{x:.02,y:.705,z:.6,ry:.05,rx:.02}).dazu(new q(.32,.32),U(`#fff`),{x:.02,y:.724,z:.62,rx:-Y/2+.02,ry:0},F.blume),n.dazu(V(.14,.14,.02,22),c,{x:.02,y:.55,z:.885,rx:Y/2}).dazu(fa(.125),U(`#fff`),{x:.02,y:.55,z:.897},F.nr15),n.dazu(L(.03,.07,.62,.01,1),z(`#dcb67c`),{x:.415,y:.6,z:-.18,rx:.42}).dazu(L(.016,.17,.2,.006,1),x(`#aab3b8`,.4),{x:-.412,y:.6,z:-.36,rx:.1});for(let[e,t]of[[.54,-.28],[.66,-.44],[.67,-.29],[.53,-.43]])n.dazu(P(.011,6,4),X,{x:-.423,y:e,z:t});n.dazu(new q(.26,.24),U(`#fff`,.95),{x:-.41,y:.59,z:.02,ry:-Y/2,rx:.06},F.zeitung).dazu(new q(.34,.14),U(`#fff`,.5),{x:.412,y:.7,z:.02,ry:Y/2},F.veto);let u=_a()<.6?5:14;n.dazu(new r(.46,u,_a()<.6?3:8,0,Y,0,Y*.62),l,{y:.76,z:-.52,ry:Y,sx:.92,sy:.86,sz:.72,rx:.2});for(let e of[.06,.5,.95])n.dazu(G(.467,.014,22,Y),X,{y:.76,z:-.52,rx:-e,sx:.92,sy:.88});n.paar(()=>P(.035,9,7),X,{x:.43,y:.77,z:-.52}),n.dazu(B([[-.36,.5,-.42],[-.46,.55,-.42],[-.46,.7,-.42],[-.46,1.08,-.42]],.05,16,10),ly).dazu(j([[.001,.1],[.085,.045],[.09,.035],[.001,.05]],14),ly,{x:-.46,y:1.1,z:-.42});for(let e of[0,2.1,4.2])n.dazu(K([-.46+Math.cos(e)*.045,1.07,-.42+Math.sin(e)*.045],[-.46+Math.cos(e)*.06,1.14,-.42+Math.sin(e)*.06],.006,3),ly);_y(n,[.08,a.y-.06,a.z],[.4,.4,.78],.03),_y(n,[-.08,a.y-.06,a.z],[-.4,.4,.78],.03),o2(n,.25,.8,.8,.065,dy),n.paar(()=>K([.25,.71,.76],[.25,.78,.78],.014),dy,{}),n.dazu(L(.62,.17,.52,.07),U(`#d99a3a`,.95),{y:.54,z:-.22}).dazu(P(.028,8,6),U(`#fff4dc`),{y:.63,z:-.02}),n.dazu(L(.62,.06,.06,.02,1),s,{y:.4,z:1}).dazu(G(.075,.018,16,Y*1.4),x(`#8b949a`,.4),{y:.4,z:1.04,rz:-.6}),a2(n,a,.5,.42,z(`#6b4326`))},wackel:{fuss:[.24,.72,.44],bau:t=>{t.dazu(V(.01,.012,.5,6),z(`#e2b071`),{y:.25});for(let n=0;n<4;n++)t.dazu(io([[0,0],[.13,.02],[.13,.11],[.02,.04]],.006,.002,!1),e(n%2?`#ffd23c`:`#e2483a`,.4),{y:.5,z:.02,rz:n*Y/2});t.dazu(P(.02,8,6),X,{y:.5,z:.035})}}}},pruna:()=>({sitz:[.7,-.06],raeder:[{x:0,z:.94,r:.3,b:.2,lenkt:!0},...c2.hinten(.5,-.5,.2,.14)],radArt:`karre`,auspuff:[[.34,.56,-.86]],lenkradFarbe:e(`#e23b2c`),aufbau:(t,n,r)=>{let i=e(`#5fa845`,.4),a=U(`#4b7d3a`,.7),o=z(`#c98f56`),s=e(`#e23b2c`,.24),c=(e,t)=>e>.5?Math.max(0,t)*.16:0;t.dazu(ea([[.6,.42],[.74,.45],[.9,.62],[1,.82]],.5,.78,3.4,.04,44,c),i),t.dazu(ea([[.99,.8],[1.04,.81],[1.045,.845],[1,.855]],.5,.78,3.4,.07,44,c,!0),a);for(let[e,n,r]of[[.44,.3,.5],[-.45,-.2,.9],[.4,-.45,.2]])t.dazu(P(.07,10,6),fy,{x:e,y:.66,z:n,sx:.32,sy:.8+r*.4});t.paar(()=>B([[.1,.32,1.02],[.16,.36,.7],[.32,.4,.2],[.42,.44,-.4],[.46,.6,-.86],[.47,.72,-1.16]],.036,34,9),o,{}),t.paar(()=>ca(.047,.18,12),U(`#22262c`,.6),{x:.47,y:.75,z:-1.22,rx:Y/2-.38}),t.dazu(K([-.12,.3,.94],[.12,.3,.94],.03),cy).dazu(B([[-.12,.32,1],[-.13,.5,1.26],[0,.56,1.32],[.13,.5,1.26],[.12,.32,1]],.022,18,7),cy),t.dazu(gy(.35,.25,-.3,1.5),a,{y:.3,z:.94});for(let e of[-1,1])t.dazu(B([[e*.4,.43,-.3],[e*.42,.26,-.46],[e*.42,.2,-.5]],.028,10,7),cy).dazu(K([e*.42,.24,-.5],[e*.43,.44,-.62],.022),cy);t.dazu(K([-.46,.2,-.5],[.46,.2,-.5],.024),cy),t.dazu(V(.14,.14,.02,22),s,{y:.74,z:.79,rx:Y/2-.35}).dazu(fa(.125),U(`#fff`),{y:.745,z:.803,rx:-.35},F.nr16),t.dazu(L(.86,.05,.42,.015,1),o,{y:.53,z:-.86}),t.dazu(V(.21,.23,.17,22),s,{y:.64,z:-.86}).dazu(j([[.001,.09],[.1,.085],[.17,.05],[.21,0]],22),s,{y:.725,z:-.86});for(let e=0;e<5;e++)t.dazu(L(.17,.014,.15,.004,1),x(`#aeb7bc`,.4),{x:-.27,y:.585+e*.028,z:-.86});t.dazu(L(.17,.13,.24,.045),e(`#fff4dc`,.3),{x:.28,y:.67,z:-.76}).dazu(V(.032,.032,.035,10),ly,{x:.28,y:.75,z:-.76}).dazu(B([[-.36,.68,-.86],[-.42,.74,-.82],[-.3,.8,-.76],[-.16,.74,-.76]],.012,14,5),ly),t.dazu(new q(.34,.15),U(`#fff`,.5),{y:.63,z:-1.096,ry:Y,rx:-.06},F.veto).dazu(L(.36,.17,.02,.008,1),e(`#13372d`,.4),{y:.63,z:-1.084}),s2(t,.34,.53,-.86,.12,cy),t.dazu(L(.1,.09,.18,.03,1),cy,{x:.36,y:.5,z:-.7}),t.dazu(L(.62,.16,.5,.07),U(`#f2a33a`,.95),{y:.52,z:-.1}).dazu(new q(.2,.2),U(`#fff`),{x:.16,y:.603,z:.05,rx:-Y/2},F.flicken),t.dazu(K([-.4,.92,.62],[-.52,.86,-.7],.018),z(`#e2b071`)).dazu(L(.3,.03,.035,.01,1),cy,{x:-.39,y:.94,z:.66,rz:.1});for(let e=0;e<5;e++)t.dazu(K([-.51+e*.06,.93+e*.006,.66],[-.51+e*.06,.86+e*.006,.7],.008,4),cy);o2(t,.24,.93,.66,.062,s),t.paar(()=>new q(.2,.2),U(`#fff`,.6),{x:.494,y:.7,z:.1,ry:Y/2,rx:.34},F.pfoteHell),a2(t,r,.56,.44)},dreht:{ort:[0,.82,-.86],tempo:11,achse:`y`,bau:e=>{e.dazu(V(.11,.11,.02,18),ly).dazu(G(.1,.012,18).rotateX(Y/2),X,{y:.012});for(let t=0;t<3;t++)e.dazu(L(.2,.012,.03,.004,1),X,{y:.014,ry:t*Y/3})}},wackel:{fuss:[.34,.86,.52],bau:e=>{e.dazu(B([[0,0,0],[.01,.16,0],[-.01,.32,.01]],.008,8,4),U(`#6d9a3f`));for(let t=0;t<9;t++){let n=t/9*Y*2;e.dazu(P(.026,6,5),U(`#ffc91f`,.7),{x:-.01+Math.cos(n)*.036,y:.335,z:.01+Math.sin(n)*.036,sy:.6})}e.dazu(P(.035,8,6),U(`#ffdc4a`,.7),{x:-.01,y:.345,z:.01,sy:.7}),e.dazu(io([[0,0],[.08,.02],[.13,.05],[.06,.06]],.006,.002,!1),U(`#5f8f38`),{y:.1})}}})};function t2(t){let n=new w,r={rz:Math.PI/2},i=(e,t=k,i=.12)=>{n.dazu(j([[e,-.42],[.9,-.5],[.985,-.36],[1+i*.1,0],[.985,.36],[.9,.5],[e,.42]],30),t,r),n.dazu(j([[e,.42],[e,-.42]],30),t,r)},a=(e,t=.16,i=.66)=>{n.dazu(V(t,t,i*2*.55,14),e,r)};switch(t){case`holz`:i(.8),n.dazu(G(.76,.075,28),e(`#d8412f`),{ry:Math.PI/2,sz:3});for(let e=0;e<8;e++)n.dazu(L(.3,1.5,.12,.03),z(`#e2b071`),{rx:e/8*Math.PI*2/2});a(e(`#f0b33a`),.2);break;case`deckel`:i(.72);for(let e of[-1,1])n.dazu(j([[.001,.36],[.2,.36],[.24,.42],[.3,.36],[.46,.36],[.5,.42],[.56,.36],[.7,.36],[.76,.46],[.8,.34]],26),x(`#e6ebee`,.2),{rz:e>0?-Math.PI/2:Math.PI/2});break;case`klein`:i(.6,k,.3);for(let t of[-1,1])n.dazu(j([[.001,.5],[.34,.47],[.6,.38]],22),e(`#ffd34a`),{rz:t>0?-Math.PI/2:Math.PI/2});for(let t of[-1,1])n.dazu(P(.17,12,8),e(`#e8467f`),{x:t*.48,sx:.7});break;case`traktor`:n.dazu(j([[.52,-.42],[.84,-.5],[.9,-.36],[.92,0],[.9,.36],[.84,.5],[.52,.42]],30),k,r);for(let e=0;e<12;e++)for(let t of[-1,1]){let r=(e+(t>0?.5:0))/12*Math.PI*2;n.dazu(L(.52,.13,.12,.03,1),k,{x:t*.24,y:Math.cos(r)*.93,z:Math.sin(r)*.93,rx:r,rz:0,ry:0})}for(let t of[-1,1])n.dazu(j([[.001,.2],[.2,.22],[.26,.34],[.44,.3],[.54,.43]],24),e(`#e9b32c`),{rz:t>0?-Math.PI/2:Math.PI/2});for(let e=0;e<6;e++)for(let t of[-1,1]){let r=e/6*Math.PI*2;n.dazu(P(.045,8,6),x(),{x:t*.33,y:Math.cos(r)*.33,z:Math.sin(r)*.33})}break;case`speichen`:n.dazu(new N(.93,.075,10,36),k,{ry:Math.PI/2,sz:4.4}),n.dazu(new N(.84,.035,8,36),x(`#e8c27a`,.2),{ry:Math.PI/2,sz:5});for(let e=0;e<14;e++)n.dazu(V(.018,.018,.84,5),x(`#f2e6cc`,.3),{rx:e/14*Math.PI*2,y:Math.cos(e/14*Math.PI*2)*.42,z:Math.sin(e/14*Math.PI*2)*.42});a(x(`#e8c27a`,.2),.13,.8);break;case`dick`:i(.56,k,.4);for(let t of[-1,1]){n.dazu(j([[.001,.44],[.3,.42],[.56,.36]],24),e(`#f4f1e6`),{rz:t>0?-Math.PI/2:Math.PI/2});for(let r=0;r<5;r++){let i=r/5*Math.PI*2;n.dazu(P(.11,10,8),e(`#5fae3a`),{x:t*.41,y:Math.cos(i)*.32,z:Math.sin(i)*.32,sx:.5})}}break;case`wagen`:i(.62,U(`#3b3f45`),.3);for(let t of[-1,1])n.dazu(j([[.001,.4],[.3,.44],[.62,.4]],22),e(`#d8412f`),{rz:t>0?-Math.PI/2:Math.PI/2});for(let e of[-1,1])n.dazu(P(.14,10,8),x(),{x:e*.46,sx:.6});break;case`roller`:i(.6,k,.35),n.dazu(G(.72,.05,28),e(`#f7f1df`),{ry:Math.PI/2,x:.47}),n.dazu(G(.72,.05,28),e(`#f7f1df`),{ry:Math.PI/2,x:-.47});for(let e of[-1,1])n.dazu(j([[.001,.36],[.26,.42],[.6,.38]],24),x(`#dfe6ea`,.18),{rz:e>0?-Math.PI/2:Math.PI/2});break;default:my(t,n)}return n.geometrie()}var Z=Math.PI,n2=x(`#c9d2d8`,.25),r2=U(`#3a4046`,.6);function i2(e,t,n=x(`#9aa4ab`,.35)){let r=new Set;for(let i of t){if(r.has(i.z))continue;r.add(i.z);let a=Math.max(...t.filter(e=>e.z===i.z).map(e=>Math.abs(e.x)));a>.1&&e.dazu(V(.032,.032,a*2,10),n,{y:i.r,z:i.z,rz:Z/2})}}function a2(e,t,n,r,i=x(`#8f999f`,.35)){e.dazu(B([[0,t.y-.01,t.z+.02],[0,(t.y+n)/2-.02,(t.z+r)/2+.03],[0,n,r]],.026,8,8),i)}var o2=(e,t,n,r,i,a)=>{e.paar(()=>j([[.001,-i*1.1],[i*.6,-i*.8],[i,0],[i*1.08,i*.12],[i*.9,i*.14]],20),a,{x:t,y:n,z:r,rx:Z/2}),e.paar(()=>P(i*.88,16,10),{farbe:`#fff6cf`,rau:.08,metall:0},{x:t,y:n,z:r+i*.02,sz:.55})},s2=(e,t,n,r,i=.34,a=x(`#b9a77f`,.3))=>{e.dazu(B([[t*.6,n-.08,r+i],[t,n-.05,r+i*.6],[t,n,r+i*.2],[t,n+.03,r]],.045,14,10),a),e.dazu(G(.05,.014,16),a,{x:t,y:n+.031,z:r-.004}),e.dazu(fa(.042),U(`#15120f`),{x:t,y:n+.031,z:r-.002,ry:Z})},c2={vorn:(e,t,n,r)=>[{x:e,z:t,r:n,b:r,lenkt:!0},{x:-e,z:t,r:n,b:r,lenkt:!0}],hinten:(e,t,n,r)=>[{x:e,z:t,r:n,b:r,lenkt:!1},{x:-e,z:t,r:n,b:r,lenkt:!1}]},l2={pepa:()=>{let t=[...c2.vorn(.58,.72,.24,.13),...c2.hinten(.62,-.58,.34,.14)];return{sitz:[.62,-.2],raeder:t,radArt:`holz`,auspuff:[[.24,.5,-.92],[-.24,.5,-.92]],lenkradFarbe:z(`#8a5530`),aufbau:(n,r,i)=>{i2(n,t,z(`#8a5530`));let a=z(`#d9a05e`),o=z(`#b9793f`),s=z(`#2f9c93`,.5);n.dazu(L(.74,.05,1.62,.015),o,{y:.3,z:.05});for(let e of[-1,1]){for(let t=0;t<3;t++)n.dazu(L(.032,.115,1.06+(t===1?.05:0),.012),t===1?s:a,{x:e*.38,y:.39+t*.128,z:-.12,rx:(t-1)*.008*e});for(let t of[-.6,-.12,.36]){n.dazu(L(.045,.44,.07,.012),o,{x:e*.352,y:.51,z:t});for(let r=0;r<3;r++)n.dazu(P(.012,7,5),x(),{x:e*.4,y:.39+r*.128,z:t})}}for(let e=0;e<3;e++)n.dazu(L(.76,.115,.032,.012),e===1?s:a,{y:.39+e*.128,z:-.66});for(let e=-3;e<=3;e++){let t=e*.3;n.dazu(L(.115,.03,.66,.012),e%2?s:a,{x:Math.sin(t)*.34,y:.42+Math.cos(t)*.24,z:.66,rz:-t,rx:.12})}n.dazu(G(.335,.022,24,Z),x(`#c9a45a`,.3),{y:.42,z:.95,sy:.66}),n.dazu(G(.36,.02,24,Z),x(`#c9a45a`,.3),{y:.46,z:.4,sy:.68}),n.dazu(io([[-.33,0],[.33,0],[.3,.12],[.17,.2],[0,.225],[-.17,.2],[-.3,.12]],.02),o,{y:.38,z:.94}),n.dazu(fa(.125),U(`#fff`),{y:.49,z:.968},F.nr1),n.dazu(L(.92,.07,.07,.02),o,{y:.3,z:.98}),n.paar(()=>G(.1,.034,20),k,{x:.36,y:.3,z:1.03});for(let t of[-1,1])n.dazu(j([[.001,-.07],[.055,-.07],[.062,-.05],[.062,.04],[.045,.06]],16),{farbe:`#fff0b8`,rau:.08,metall:0},{x:t*.33,y:.68,z:.86}),n.dazu(V(.05,.05,.03,16),e(`#d8412f`),{x:t*.33,y:.755,z:.86});n.dazu(L(.5,.1,.42,.05),U(`#c8432f`),{y:.38,z:-.24}),n.dazu(L(.3,.19,.012,.01),e(`#1f7a5a`,.5),{y:.46,z:-.684,ry:Z},F.pfote),s2(n,.24,.47,-.92),s2(n,-.24,.47,-.92);for(let t of[-1,1])n.dazu(L(.012,.13,.36,.01),e(`#13372d`,.5),{x:t*.4,y:.518,z:.1,ry:0});n.paar(()=>new q(.3,.12),e(`#fff`,.5),{x:.408,y:.518,z:.1,ry:Z/2},F.veto),a2(n,i,.45,.5,z(`#8a5530`))},wackel:{fuss:[-.3,.62,-.62],bau:t=>{t.dazu(V(.016,.02,1.15,8),z(`#e2b071`),{y:.57}),t.dazu(io([[0,0],[-.42,.13],[0,.26]],.008,.004,!1),U(`#e23b2c`),{x:0,y:.86,ry:-Z/2}),t.dazu(P(.032,10,8),e(`#f0b33a`),{y:1.16})}}}},minu:()=>{let t=[...c2.vorn(.6,.62,.21,.19),...c2.hinten(.6,-.6,.24,.23)];return{sitz:[.52,-.2],raeder:t,radArt:`deckel`,auspuff:[[.3,.36,-.98],[-.3,.36,-.98]],lenkradFarbe:e(`#22262c`),aufbau:(n,r,i)=>{i2(n,t);let a=x(`#dfe6ea`,.2),o=e(`#2c74d6`,.22),s=e(`#f5c33b`,.25);n.dazu(ea([[.9,.2],[.98,.23],[1,.27],[1,.52],[1.035,.55],[1.035,.575]],.47,.98,3.2),a),n.dazu(ea([[1.008,.29],[1.012,.3],[1.012,.49],[1.008,.5]],.47,.98,3.2,.004,40,void 0,!0),o),n.paar(()=>new q(.34,.2),o,{x:.487,y:.395,z:.12,ry:Z/2},F.fisch),n.paar(()=>new q(.34,.2),o,{x:.487,y:.395,z:-.28,ry:Z/2},F.fisch),n.dazu(fa(.11),U(`#fff`),{y:.4,z:.998},F.nr2);let c=[];for(let e=0;e<=26;e++){let t=-Z*.5-e*.42,n=.115-e*.0031;c.push([0,.7+Math.sin(t)*n,.56+Math.cos(t)*n])}c.unshift([0,.585,.94],[0,.584,.78]);let l=new fn,u=[],d=[];c.forEach(([,e,t],n)=>{let r=n<2?n?.44:.33:.44;if(u.push(-r,e,t,r,e,t),n){let e=n*2;d.push(e-2,e,e-1,e-1,e,e+1,e-2,e-1,e,e-1,e+1,e)}}),l.setAttribute(`position`,new T(u,3)),l.setIndex(d);{let e=l.toNonIndexed();e.computeVertexNormals(),n.dazu(e,x(`#eef3f5`,.22))}n.dazu(L(.62,.12,.5,.06),U(`#7a2f9c`),{y:.31,z:-.26});let f=[[0,.02],[-.1,.16],[-.34,.42],[-.3,.44],[-.05,.36],[.12,.2],[.2,.04]];n.paar(()=>io(f,.03,.012),s,{x:.33,y:.55,z:-.8,ry:-Z/2,rz:-.18}),n.paar(()=>io(f.map(([e,t])=>[e*.62-.03,t*.62+.05]),.045,.008),o,{x:.33,y:.55,z:-.8,ry:-Z/2,rz:-.18}),o2(n,.3,.6,.83,.085,a),n.paar(()=>P(.035,10,8),U(`#14110f`),{x:.3,y:.6,z:.885,sz:.5}),n.dazu(B([[-.2,.33,.93],[-.1,.27,.985],[0,.255,.995],[.1,.27,.985],[.2,.33,.93]],.014,16,6),U(`#1b1f26`)),s2(n,.3,.33,-.98,.2),s2(n,-.3,.33,-.98,.2),n.paar(()=>L(.13,.03,1,.014),s,{x:.52,y:.24,z:0}),a2(n,i,.4,.46)},dreht:{ort:[0,.42,-1.04],tempo:2.2,bau:e=>{e.dazu(V(.022,.022,.16,10),x(`#e8c27a`,.22),{rx:Z/2});for(let t of[-1,1])e.dazu(G(.075,.022,20),x(`#e8c27a`,.22),{x:t*.085,z:-.09})}}}},mira:()=>{let t=[...c2.vorn(.47,.42,.18,.17),...c2.hinten(.5,-.42,.21,.2)];return{sitz:[.52,-.12],raeder:t,radArt:`klein`,auspuff:[[0,.44,-.86]],lenkradFarbe:e(`#ffd34a`),aufbau:(n,r,i)=>{i2(n,t);let a=e(`#ef4f8a`,.2),o=e(`#fff3e2`,.25),s=x(`#e4eaee`,.15);n.dazu(j([[.001,.19],[.5,.19],[.585,.21],[.6,.25],[.52,.5],[.505,.56],[.49,.585],[.46,.575]],40),a,{sx:.88}),n.dazu(j([[.46,.575],[.44,.52],[.4,.34],[.34,.28],[.001,.27]],36),s,{sx:.88}),n.dazu(j([[.525,.485],[.535,.475],[.548,.43],[.543,.42]],40),o,{sx:.885}),n.dazu(on(.5,.055),o,{y:.27,z:.66}),n.paar(()=>V(.02,.02,.16,8),s,{x:.13,y:.27,z:.58,rx:Z/2}),n.paar(()=>on(.15,.028),o,{x:.497,y:.35,z:0,ry:Z/2,rx:0,rz:0}),n.dazu(fa(.1),U(`#fff`),{y:.36,z:.567,rx:-.3},F.nr3),n.dazu(L(.46,.13,.36,.06),U(`#ffd34a`),{y:.31,z:-.14}),o2(n,.24,.575,.43,.062,e(`#ffd34a`)),n.paar(()=>B([[.16,.48,-.44],[.17,.7,-.6],[.17,.86,-.7]],.017,10,7),s,{x:0}),n.dazu(j([[.001,0],[.09,.012],[.15,.04],[.165,.055]],24),s,{x:.42,y:.86,z:-.72,sz:.72}),n.dazu(ca(.024,.62,8),s,{x:-.05,y:.885,z:-.72,rz:Z/2}),n.dazu(P(.045,10,8),e(`#ffd34a`),{x:-.4,y:.885,z:-.72}),n.dazu(V(.115,.115,.26,22),s,{y:.41,z:-.68,rx:Z/2}),n.dazu(V(.118,.118,.16,22),e(`#2f9c93`),{y:.41,z:-.68,rx:Z/2});for(let e of[-.56,-.8])n.dazu(G(.115,.012,22),s,{y:.41,z:e});n.dazu(fa(.105),U(`#15120f`),{y:.41,z:-.812,ry:Z}),a2(n,i,.32,.3)},wackel:{fuss:[.2,.55,-.44],bau:t=>{t.dazu(B([[0,0,0],[.015,.05,0],[-.015,.09,0],[.015,.13,0],[-.015,.17,0],[0,.22,0],[0,.5,0]],.009,40,6),n2),t.dazu(on(.1,.024),e(`#fff3e2`),{y:.54})}}}},codru:()=>{let t=[...c2.vorn(.66,.78,.3,.26),...c2.hinten(.72,-.66,.46,.34)];return{sitz:[.8,-.22],raeder:t,radArt:`traktor`,auspuff:[[.42,1.18,-.98]],lenkradFarbe:e(`#a5642c`),aufbau:(n,r,i)=>{i2(n,t,x(`#6e777c`,.45));let a=e(`#f7f2e4`,.14),o=x(`#e2b75a`,.18),s=e(`#2b8a5b`,.24),c=(e,t)=>e>.5?Math.max(0,-t-.25)*.2:0;n.dazu(ea([[.55,.38],[.78,.4],[.9,.48],[.97,.64],[1,.82]],.5,1.05,2.3,.05,44,c),a),n.dazu(ea([[.985,.8],[1.06,.815],[1.09,.845],[1.06,.875],[1,.87]],.5,1.05,2.3,.1,44,c,!0),a),n.dazu(ea([[.93,.545],[.985,.655],[.995,.69]],.503,1.056,2.3,.01,44,void 0,!0),s);for(let e of[.72,-.62])n.paar(()=>B([[.38,.5,0],[.47,.42,0],[.43,.32,0],[.5,.27,0]],.045,12,8),o,{z:e});n.dazu(B([[0,.84,.98],[0,1.02,.98],[0,1.08,1.06],[0,1.03,1.16],[0,.96,1.17]],.04,18,10),o),n.dazu(L(.3,.05,.05,.02),o,{y:.96,z:.98}),n.paar(()=>P(.05,12,8),s,{x:.17,y:.96,z:.98}),n.dazu(fa(.14),U(`#fff`),{y:.66,z:1.062,rx:.1},F.nr4),o2(n,.32,.7,.98,.09,o),n.dazu(L(1.02,.1,.1,.04),x(`#6e777c`,.45),{y:.36,z:1.14}),n.paar(()=>V(.03,.03,.4,8),x(`#6e777c`,.45),{x:.3,y:.34,z:.95,rx:Z/2}),n.paar(()=>new mi(.52,.52,.32,22,1,!0,-.9,1.9).rotateZ(Z/2).rotateX(-Z/2),s,{x:.72,y:.47,z:-.66}),n.dazu(L(.66,.16,.6,.07),U(`#d9a441`),{y:.53,z:-.26}),n.dazu(B([[.3,.62,-.9],[.42,.66,-1.02],[.42,.9,-1.04],[.42,1.16,-1]],.042,20,10),o),n.dazu(j([[.03,0],[.05,.03],[.11,.07],[.115,.1],[.001,.105]],20),o,{x:.42,y:1.15,z:-1,rx:-.3});for(let[e,t,r]of[[-.46,.5,.08],[-.5,.38,.06],[-.42,.6,.055],[-.47,.27,.045],[.45,.58,.07],[.49,.46,.05],[-.4,.68,.045],[.4,.68,.04]])n.dazu(P(r,12,8),{farbe:`#ffffff`,rau:.35,metall:0},{x:e,y:.9+r*.3,z:t});n.paar(()=>new q(.34,.15),e(`#fff`,.4),{x:.522,y:.62,z:.12,ry:Z/2,rx:.16},F.veto),a2(n,i,.6,.62,o)},wackel:{fuss:[.2,.9,.86],bau:t=>{let n=e(`#ffcf2e`,.22);t.dazu(P(.1,16,12),n,{y:.07,sz:1.25,sy:.85}),t.dazu(P(.068,14,10),n,{y:.19,z:.06}),t.dazu(io([[0,0],[.07,.02],[.05,.08],[-.01,.05]],.05,.01),n,{y:.09,z:-.12,ry:Z/2}),t.dazu(P(.032,10,8),e(`#f0742a`),{y:.18,z:.13,sy:.45,sx:1.2}),t.paar(()=>P(.012,8,6),U(`#14110f`),{x:.035,y:.21,z:.115})}}}},indigo:()=>{let t=[...c2.vorn(.62,.98,.3,.09),...c2.hinten(.62,-.72,.36,.1)];return{sitz:[.5,-.34],raeder:t,radArt:`speichen`,auspuff:[[.33,.4,-1.2],[-.33,.4,-1.2]],lenkradFarbe:e(`#2a2018`),aufbau:(n,r,i)=>{i2(n,t,x(`#e8c27a`,.25));let a=x(`#c9713f`,.26),o=e(`#6a49c0`,.2),s=e(`#f2ecff`,.25),c=(e,t)=>e>.3?t>.55?-(t-.55)*.1:t<-.6?(-t-.6)*.16:0:t>.6?(t-.6)*.09:0;n.dazu(ea([[.42,.2],[.72,.24],[.93,.36],[1,.52]],.36,1.34,1.75,.04,48,c),o),n.dazu(ea([[1,.5],[1.09,.51],[1.11,.54],[1.05,.565],[1,.55]],.36,1.34,1.75,.1,48,c,!0),a),n.dazu(new mi(.17,.31,.62,26,1,!0,-Z/2,Z).rotateX(Z/2),o,{y:.49,z:.72,sy:.82}),n.dazu(j([[.001,.3],[.03,.28],[.075,.12],[.15,0],[.17,-.06],[.16,-.09]],26),a,{y:.45,z:1.22,rx:Z/2});for(let e of[.46,.98])n.dazu(G(e<.6?.315:.2,.017,26,Z),a,{y:.49,z:e,sy:.84});n.dazu(new cs(.31,26,0,Z),o,{y:.49,z:.415,sy:.82,ry:Z}),n.dazu(L(.05,.012,.6,.004),s,{y:.715,z:.72,rx:.19}),n.dazu(fa(.1),U(`#fff`),{y:.66,z:.62,rx:-Z/2+.26,x:0},F.nr5),n.paar(()=>fa(.12),U(`#fff`),{x:.352,y:.4,z:-.05,ry:Z/2,rx:.2},F.nr5);for(let e of[-1,1]){n.dazu(B([[e*.3,.44,.4],[e*.43,.44,.28],[e*.44,.38,0],[e*.44,.35,-.7],[e*.36,.37,-1],[e*.33,.4,-1.2]],.05,34,12),a);for(let[t,r,i]of[[.44,.368,-.2],[.44,.352,-.56],[.335,.397,-1.18]])n.dazu(G(.054,.015,16),x(`#e8c27a`,.22),{x:e*t,y:r,z:i});n.dazu(fa(.044),U(`#15120f`),{x:e*.33,y:.401,z:-1.203,ry:Z})}n.dazu(L(.42,.1,.5,.05),U(`#efe3c4`),{y:.31,z:-.38}),n.dazu(io([[.1,0],[-.05,.22],[-.3,.36],[-.36,.34],[-.3,.12],[-.28,0]],.022),a,{y:.56,z:-.94,ry:-Z/2}),o2(n,.2,.62,.98,.062,a),a2(n,i,.42,.44,x(`#e8c27a`,.22))},wackel:{fuss:[0,.9,-1.26],bau:e=>{e.dazu(io([[0,0],[-.2,.05],[-.42,.02],[-.44,-.05],[-.2,-.05]],.006,.003),U(`#ffcf4a`),{ry:-Z/2,y:.02})}}}},scotty:()=>{let t=[...c2.vorn(.52,.56,.2,.2),...c2.hinten(.54,-.52,.25,.25)];return{sitz:[.6,-.2],raeder:t,radArt:`dick`,auspuff:[[.2,.36,-.86],[-.2,.36,-.86]],lenkradFarbe:e(`#22262c`),aufbau:(n,r,i)=>{i2(n,t);let a=e(`#6cc13f`,.32),o=e(`#eef0ea`,.35),s=U(`#3a4046`,.6),c=x(`#cfd6da`,.25);n.dazu(ea([[.92,.22],[.98,.25],[1,.3],[1,.62]],.41,.8,5,.05),a),n.dazu(ea([[1,.6],[1.07,.61],[1.085,.645],[1.06,.68],[1,.67]],.41,.8,5,.1,40,void 0,!0),o);for(let e of[-1,1])for(let t=0;t<5;t++)n.dazu(L(.014,.17,.045,.02),s,{x:e*.413,y:.47,z:-.42+t*.1});n.paar(()=>fa(.12),U(`#fff`),{x:.417,y:.45,z:.26,ry:Z/2},F.nr6),n.dazu(L(.56,.4,.03,.05),s,{y:.44,z:.8});for(let e=-3;e<=3;e++)n.dazu(V(.011,.011,.36,7),c,{x:e*.075,y:.44,z:.826});for(let e=-1;e<=1;e++)n.dazu(V(.011,.011,.52,7),c,{y:.44+e*.12,z:.832,rz:Z/2});n.dazu(L(.08,.07,.04,.015),e(`#f0b33a`),{x:.2,y:.44,z:.845}),n.dazu(ea([[1.02,.67],[.98,.76],[.86,.815],[.6,.835]],.4,.26,4,.05),o,{z:.53}),n.dazu(L(.46,.04,.3,.02),o,{y:.825,z:.53}),o2(n,.27,.75,.76,.07,a),n.dazu(B([[.36,.66,-.66],[.36,.92,-.7],[.26,1.06,-.72],[0,1.09,-.72],[-.26,1.06,-.72],[-.36,.92,-.7],[-.36,.66,-.66]],.034,34,10),s),n.dazu(ca(.05,.24,12),e(`#f0b33a`),{y:1.09,z:-.72,rz:Z/2}),n.dazu(L(.6,.14,.5,.06),U(`#e9d9b8`),{y:.36,z:-.22});for(let t of[-1,1])n.dazu(L(.06,.12,.08,.02),e(`#f0b33a`),{x:t*.44,y:.64,z:.02});n.dazu(new q(.4,.19),e(`#fff`,.4),{y:.47,z:-.803,ry:Z},F.veto),s2(n,.2,.33,-.86,.12),s2(n,-.2,.33,-.86,.12),a2(n,i,.5,.46)},wackel:{fuss:[-.36,.68,-.6],bau:t=>{t.dazu(V(.008,.011,.75,6),r2,{y:.37}),t.dazu(P(.055,14,10),e(`#d7e84a`,.7),{y:.77})}}}},chili:()=>{let t=[...c2.vorn(.5,.66,.19,.17),...c2.hinten(.56,-.6,.27,.22)];return{sitz:[.7,-.2],raeder:t,radArt:`wagen`,auspuff:[[.26,.44,-.86],[-.26,.44,-.86]],lenkradFarbe:e(`#d8412f`),aufbau:(n,r,i)=>{i2(n,t);let a=x(`#d5dde2`,.18),o=e(`#e23b2c`,.25),s=U(`#c99a62`,.9),c=e=>{let t=.36+e*.1;return[t,t*.8,-.62-e*.1,.8+e*.16]},l=.38,u=.86;for(let e=0;e<=5;e++){let t=e/5,[r,i,s,u]=c(t),d=l+.48*t;n.dazu(B([[r,d,s],[i,d,u],[-i,d,u],[-r,d,s]].flatMap((e,t,n)=>{let r=n[(t+1)%4];return[.06,.5,.94].map(t=>[e[0]+(r[0]-e[0])*t,e[1],e[2]+(r[2]-e[2])*t])}),e===5?.024:.009,60,e===5?9:6,!0),e===5?o:a)}let[d,f,p,m]=c(0),[h,g,_,v]=c(1),y=(e,t)=>{n.dazu(new ue(new sa(new M(...e),new M(...t)),1,.008,6),a)};for(let e=0;e<=9;e++)for(let t of[-1,1]){let n=e/9;y([t*(d+(f-d)*n),l,p+(m-p)*n],[t*(h+(g-h)*n),u,_+(v-_)*n])}for(let e=1;e<=5;e++){let t=e/6;y([f*(1-2*t),l,m],[g*(1-2*t),u,v]),y([d*(1-2*t),l,p],[h*(1-2*t),u,_])}n.dazu(ea([[1,.4],[1,.78]],.34,.6,9,.03),s,{z:-.02}),n.paar(()=>L(.02,.16,.8,.008),s,{x:.38,y:.83,z:-.05,rz:-.75}),n.dazu(L(.5,.02,.17,.008),s,{y:.79,z:.65,rx:.4}),n.dazu(L(.6,.14,.54,.06),U(`#4aa3d8`),{y:.45,z:-.22}),n.paar(()=>B([[.36,.38,-.62],[.4,.26,-.56],[.36,.24,0],[.32,.26,.68],[.3,.38,.8]],.024,24,8),a,{}),n.paar(()=>B([[.44,.84,-.7],[.45,1,-.82],[.44,1.1,-.94]],.022,12,8),a,{}),n.dazu(ca(.045,.88,12),o,{y:1.11,z:-.95,rz:Z/2}),n.dazu(L(.24,.12,.05,.02),e(`#f0b33a`),{y:1.11,z:-.95}),n.dazu(L(.36,.24,.02,.02),o,{y:.62,z:.93,rx:.32}),n.dazu(fa(.12),U(`#fff`),{y:.625,z:.945,rx:.32},F.nr7),n.paar(()=>new q(.42,.19),e(`#fff`,.5),{x:.45,y:.63,z:-.12,ry:Z/2,rx:.2},F.knochen),o2(n,.24,.42,.87,.07,o),s2(n,.26,.41,-.86,.2),s2(n,-.26,.41,-.86,.2),n.dazu(V(.05,.05,.6,16),s,{x:.2,y:.78,z:.76,rz:-.35,rx:.25}),a2(n,i,.6,.5)},wackel:{fuss:[.4,1.05,-.9],bau:e=>{e.dazu(V(.009,.012,.7,6),n2,{y:.35}),e.dazu(io([[0,0],[-.3,.02],[-.24,.1],[-.3,.2],[0,.2]],.008,.004,!1),U(`#ffcf2e`),{y:.48,ry:-Z/2})}}}},thymi:()=>{let t=[{x:0,z:.92,r:.27,b:.17,lenkt:!0},...c2.hinten(.58,-.5,.29,.19)];return{sitz:[.64,-.24],raeder:t,radArt:`roller`,auspuff:[[.4,.3,-.96]],lenkradFarbe:e(`#22262c`),lenker:!0,aufbau:(n,i,a)=>{i2(n,t);let o=e(`#e8892b`,.2),s=e(`#fbf3dc`,.25),c=x(`#dfe6ea`,.16),l=U(`#c08a4c`,.75),u=U(`#9c6a34`,.75);for(let e=0;e<8;e++){let t=e/7,r=.4+.1*Math.sin(t*1.9),i=.36+t*.36,a=[];for(let n=0;n<40;n++){let o=n/40*Z*2,s=r+(n%2==e%2?.014:-.014);a.push([Math.cos(o)*s,i+(Math.sin(o)<-.3?.03*t:0),Math.sin(o)*s*1.18-.2])}n.dazu(B(a,.028,120,6,!0),e%2?l:u)}for(let e=0;e<20;e++){let t=e/20*Z*2+.08;n.dazu(B([[Math.cos(t)*.4,.34,Math.sin(t)*.47-.2],[Math.cos(t)*.475,.54,Math.sin(t)*.56-.2],[Math.cos(t)*.5,.74,Math.sin(t)*.59-.2]],.014,6,5),l)}{let e=[];for(let t=0;t<24;t++){let n=t/24*Z*2;e.push([Math.cos(n)*.505,.75+(Math.sin(n)<-.3?.03:0),Math.sin(n)*.595-.2])}n.dazu(B(e,.042,90,9,!0),u)}n.dazu(j([[.001,.36],[.43,.36],[.46,.5],[.4,.54],[.001,.5]],30),U(`#3f7fbf`,.95),{z:-.2,sz:1.16}),n.dazu(io([[-.2,0],[.2,0],[.22,-.3],[.08,-.27],[-.06,-.31],[-.2,-.27]],.018),U(`#d8485a`,.95),{x:.545,y:.8,z:-.24,ry:Z/2});for(let[e,t]of[[-.08,-.1],[.09,-.18]])n.dazu(fa(.035),U(`#ffe08a`),{x:.578,y:.8+t,z:-.24+e,ry:Z/2});n.dazu(L(.6,.06,.95,.03),o,{y:.31,z:-.14}),n.dazu(io([[-.2,0],[.2,0],[.27,.26],[.24,.5],[.12,.58],[-.12,.58],[-.24,.5],[-.27,.26]],.03,.018),o,{y:.33,z:.56,rx:-.2}),n.dazu(L(.34,.05,.36,.024),o,{y:.31,z:.4}),n.dazu(new r(.33,26,12,0,Z*2,0,Z*.42),o,{y:.27,z:.92,sx:.5,rx:-.1}),n.dazu(new N(.325,.014,8,24,Z*.72),c,{y:.275,z:.92,ry:Z/2,rz:0,rx:.4}),n.paar(()=>B([[.12,.27,.92],[.12,.5,.82],[.09,.74,.7],[.04,.86,.64]],.024,14,8),c,{}),n.dazu(j([[.001,-.13],[.07,-.1],[.11,0],[.12,.02],[.1,.03]],22),o,{y:.92,z:.68,rx:Z/2}),n.dazu(P(.098,16,10),{farbe:`#fff6cf`,rau:.06,metall:0},{y:.92,z:.69,sz:.5}),n.dazu(fa(.13),U(`#fff`),{y:.6,z:.535+.045,rx:-.2},F.nr8),n.dazu(L(.3,.04,.012,.01),s,{y:.44,z:.612,rx:-.2}),n.dazu(new q(.34,.15),e(`#fff`,.4),{y:.5,z:-.875,ry:Z,rx:.1},F.veto),s2(n,.4,.27,-.96,.5,c),n.dazu(B([[0,a.y,a.z],[0,.9,.62]],.022,4,8),c)},wackel:{fuss:[-.14,.93,.6],bau:e=>{e.dazu(j([[.012,-.02],[.016,.06],[.03,.12],[.062,.17]],18),x(`#e8c27a`,.18),{y:.05,rx:Z/2}),e.dazu(P(.045,12,8),U(`#22262c`,.5),{y:.05,z:-.06})}}}}};function u2(t,n,r){let i=new w;if(r)i.dazu(B([[-t*1.12,.02,0],[-t*.8,.02,.01],[-t*.35,-.03,.05],[t*.35,-.03,.05],[t*.8,.02,.01],[t*1.12,.02,0]],.018,26,8),x(`#dfe6ea`,.16)),i.paar(()=>ca(.028,.09,10),n,{x:t,y:.02,z:0,rz:Z/2});else{i.dazu(G(t,.024,30),n);for(let e of[0,2.2,-2.2])i.dazu(L(.032,t,.012,.005),x(`#c9d2d8`,.3),{x:Math.sin(e)*t*-.5,y:Math.cos(e)*t*-.5,rz:-e});i.dazu(V(.042,.05,.03,16),e(`#f0b33a`),{rx:Z/2})}return i.geometrie()}var d2=new Map,f2=new ar,p2=new f,m2=new it,h2=new M,g2=new M,_2=class{name;fahrer;gruppe=new te;aufbau=new te;plan;raeder;lenkrad;sitz=new te;wackel=null;dreht=null;raederFern;nahTeile;fernTeile;schatten;wk={x:0,z:0,vx:0,vz:0};roll=0;stand=``;constructor(e,t){this.name=e,this.fahrer=t;let n=d2.get(e);if(!n){let r=(l2[e]??e2[e])(),i=new M(0,r.sitz[0],r.sitz[1]).add(t.rad.mitte),a=e=>{if(!e)return;let t=new w;return e.bau(t),t.geometrie()},o=new w;r.aufbau(o,t,i);let s=fo(.32,()=>{let e=new w;return r.aufbau(e,t,i),e.geometrie()});n={plan:r,aufbau:o.geometrie(),rad:t2(r.radArt),lenkrad:u2(t.rad.r,r.lenkradFarbe,!!r.lenker),wackel:a(r.wackel),dreht:a(r.dreht),fern:s,radFern:fo(.32,()=>t2(r.radArt))},d2.set(e,n)}this.plan=n.plan;let r=_t(),i=e=>{let t=new ur(e,r);return t.castShadow=!1,t.receiveShadow=!0,t};this.gruppe.add(this.aufbau);let a=i(n.aufbau),o=i(n.fern);this.aufbau.add(a,o),this.sitz.position.set(0,n.plan.sitz[0],n.plan.sitz[1]),this.aufbau.add(this.sitz),this.sitz.add(t.gruppe),this.lenkrad=i(n.lenkrad),this.lenkrad.position.copy(t.rad.mitte),this.sitz.add(this.lenkrad),n.wackel&&(this.wackel=i(n.wackel),this.wackel.position.set(...n.plan.wackel.fuss),this.wackel.castShadow=!0,this.aufbau.add(this.wackel)),n.dreht&&(this.dreht=i(n.dreht),this.dreht.position.set(...n.plan.dreht.ort),this.aufbau.add(this.dreht));let s=e=>{let t=new nt(e,r,n.plan.raeder.length);return t.receiveShadow=!0,t.frustumCulled=!1,this.gruppe.add(t),t};this.raeder=s(n.rad),this.raederFern=s(n.radFern);let c=pr(new ur(n.fern,r)),l=pr(new nt(n.radFern,r,n.plan.raeder.length));l.instanceMatrix=this.raederFern.instanceMatrix,l.frustumCulled=!1,this.aufbau.add(c),this.gruppe.add(l),this.nahTeile=[a,this.raeder,this.lenkrad,...this.dreht?[this.dreht]:[]],this.fernTeile=[o,this.raederFern],this.schatten=[c,l],this.stufe(!0,!0),this.stelleRaeder(0,0,0)}stufe(e,t){let n=`${e}${t}`;if(n!==this.stand){this.stand=n;for(let t of this.nahTeile)t.visible=e;for(let t of this.fernTeile)t.visible=!e;for(let e of this.schatten)e.userData.schatten=t;this.wackel&&(this.wackel.castShadow=e&&t),this.fahrer.stufe(e,t)}}stelleRaeder(e,t,n){this.roll+=e,this.plan.raeder.forEach((e,r)=>{p2.setFromEuler(m2.set(this.roll/e.r,e.lenkt?t:0,0,`YXZ`)),f2.compose(h2.set(e.x,e.r-n*.09,e.z),p2,g2.set(e.b,e.r,e.r)),this.raeder.setMatrixAt(r,f2),this.raederFern.setMatrixAt(r,f2)}),this.raeder.instanceMatrix.needsUpdate=this.raederFern.instanceMatrix.needsUpdate=!0}schritt(e,t,n,r,i){if(this.lenkrad.rotation.set(this.fahrer.rad.neigung,0,0),this.lenkrad.rotateZ(this.plan.lenker?0:t),this.plan.lenker&&this.lenkrad.rotateY(-t*.5),this.wackel){let t=this.wk,a=Math.max(1,Math.ceil(e/.008)),o=Math.min(.05,e)/a;for(let e=0;e<a;e++)t.vx+=(-420*(t.x+r*.16+i*.1)-5.5*t.vx)*o,t.x+=t.vx*o,t.vz+=(-420*(t.z-n*.2)-5.5*t.vz)*o,t.z+=t.vz*o;this.wackel.rotation.set(_i.clamp(t.x,-.7,.7),0,_i.clamp(t.z,-.7,.7))}this.dreht&&(this.dreht.rotation[this.plan.dreht.achse??`z`]+=e*this.plan.dreht.tempo*(.6+3*i))}freigeben(){this.raeder.dispose(),this.raederFern.dispose(),this.fahrer.freigeben()}},e4=class{w=0;y=0;weit=0;aus=0;fov=60;neig=0;rueck=0;neu=!0;blick=new M;nah=0;ruhig=!1;springe(){this.neu=!0}schritt(e,t,n,r,i){let a=t=>this.neu?1:1-Math.exp(-e*t),o=n.lage;this.w+=ma(n.w,this.w)*a(o.schleuder?2.5:6.5),this.y+=(n.y-this.y)*a(n.amBoden?13:5),this.neig+=(n.steig-this.neig)*a(3.5);let s=o.turbo||o.zoomies||o.transporter?1:0;this.weit+=(W(o.v,0,1.4)*.55+s*.75-this.weit)*a(s?3.2:2),this.aus+=(-o.drift*(this.ruhig?.2:.62)-this.aus)*a(2.6);let c=t.aspect<1?14:0;this.fov+=(57+(this.ruhig?4:W(o.v,0,1)*7+s*9)+c-this.fov)*a(s?4.5:2.2),this.rueck=+!!i;let l=([4.9,6.6][this.nah]??4.9)+this.weit+(o.transporter?2.2:0),u=([2.4,3.2][this.nah]??2.4)+ +!!o.transporter,d=this.w+(this.rueck?Math.PI:0)+this.aus*.13,f=Math.sin(d),p=Math.cos(d),m=Math.cos(this.w),h=-Math.sin(this.w);t.position.set(n.x-f*l+m*this.aus,this.y+u-Math.sin(this.neig)*l*(this.rueck?-1:1)*.85,n.z-p*l+h*this.aus);let g=r.orte(t.position.x,t.position.z);g.leer||(t.position.y=Math.max(t.position.y,g.y+.9)),this.blick.set(n.x+f*3.4,this.y+1.05+Math.sin(this.neig)*3.4*(this.rueck?-1:1)*.8,n.z+p*3.4),t.up.set(0,1,0),t.lookAt(this.blick),this.ruhig||t.rotateZ(this.aus*.02),Math.abs(t.fov-this.fov)>.01&&(t.fov=this.fov,t.updateProjectionMatrix()),this.neu=!1}};function t4(e,t,n=5.4){let r=t.orte(e.position.x,e.position.z);if(r.bahn!==0||Math.abs(r.q)<=n)return;let i=t.punkt(r.s,Math.sign(r.q)*n);e.position.x=i.x,e.position.z=i.z}var n4=7.2;function r4(e,t,n){let r=n4/3,i=Math.floor(e/r),a=e%r/r,o=a*.8+.2*H(0,1,a),s=n.laenge,c=[s*.12,(n.schanzen[0]?.s??s*.5)-34,s-52][Math.min(2,i)],l=[{l:46,h:[13,7],q:[-5.4,-3],v:34},{l:30,h:[3.4,7.5],q:[4,5.4],v:30},{l:24,h:[9,4.4],q:[5.4,.6],v:26}][Math.min(2,i)],u=c+o*l.l,d=n.punkt(u,l.q[0]+(l.q[1]-l.q[0])*o),f=n.punkt(u+l.v,0);return t.position.set(d.x,d.y+l.h[0]+(l.h[1]-l.h[0])*o,d.z),t.up.set(0,1,0),t.lookAt(f.x,f.y+1,f.z),t.fov!==56&&(t.fov=56,t.updateProjectionMatrix()),e<n4}function i4(e,t,n,r,i,a){a.neu&&=(a.w=i.w,a.y=i.y,!1),a.w+=ma(i.w,a.w)*(1-Math.exp(-t*3)),a.y+=(i.y-a.y)*(1-Math.exp(-t*6));let o=a.w+.5+Math.sin(e*.32)*.55,s=4.3+H(0,2.5,e)*.5;n.position.set(i.x+Math.sin(o)*s,a.y+1.35,i.z+Math.cos(o)*s),t4(n,r),n.up.set(0,1,0),n.lookAt(i.x,a.y+.95,i.z),n.fov!==48&&(n.fov=48,n.updateProjectionMatrix())}var a4=class{t=99;art=-1;wen=0;fest=new M;w=0;y=0;schritt(e,t,n,r){if(this.t+=e,this.t>6.5){this.t=0,this.art=(this.art+1)%3,this.wen=Math.floor(Math.random()*n.length);let e=n[this.wen];this.w=e.w,this.y=e.y;let t=r.orte(e.x,e.z),i=r.punkt(t.s+42,t.q>0?-5.4:5.4);this.fest.set(i.x,i.y+1.5,i.z)}let i=n[this.wen];this.w+=ma(i.w,this.w)*(1-Math.exp(-e*3)),this.y+=(i.y-this.y)*(1-Math.exp(-e*6)),t.up.set(0,1,0);let a=50;if(this.art===0)t.position.set(i.x+Math.sin(this.w+.55)*5.6,this.y+1.5,i.z+Math.cos(this.w+.55)*5.6),t.lookAt(i.x,this.y+.8,i.z);else if(this.art===1){t.position.copy(this.fest),t.lookAt(i.x,this.y+.8,i.z);let e=t.position.distanceTo(new M(i.x,i.y,i.z));a=W(62-e*.9,24,60),this.t>3.6&&(this.t=9)}else t.position.set(i.x-Math.sin(this.w-.4)*7,this.y+3.4,i.z-Math.cos(this.w-.4)*7),t.lookAt(i.x+Math.sin(this.w)*4,this.y+.7,i.z+Math.cos(this.w)*4);if(this.art!==1){let e=t.position.clone();t4(t,r),e.equals(t.position)||t.lookAt(i.x,this.y+.8,i.z)}Math.abs(t.fov-a)>.05&&(t.fov=a,t.updateProjectionMatrix())}},o4={abend:{sonneFarbe:new u(`#ffbe7a`),sonneStaerke:4.1,sonneRichtung:new M(.75,.62,.42).normalize(),himmelOben:new u(`#6f8fc8`),himmelHorizont:new u(`#ffc58a`),boden:new u(`#5a3a22`),umgebungStaerke:.42,belichtung:1,kulisse:new u(`#ffe6cc`),kulisseHell:1,grund:new u(`#7a4f2c`),hemiOben:new u(`#ffd9b0`),hemiUnten:new u(`#6b4426`),hemiStaerke:.16},mittag:{sonneFarbe:new u(`#f3f7ff`),sonneStaerke:3.5,sonneRichtung:new M(.66,.68,.32).normalize(),himmelOben:new u(`#4f93ea`),himmelHorizont:new u(`#cfe2f4`),boden:new u(`#5f6a58`),umgebungStaerke:.4,belichtung:.98,kulisse:new u(`#f4f8ff`),kulisseHell:1,grund:new u(`#5e6e4e`),hemiOben:new u(`#dcebff`),hemiUnten:new u(`#5d6446`),hemiStaerke:.15},morgen:{sonneFarbe:new u(`#ffc98a`),sonneStaerke:3.9,sonneRichtung:new M(-.72,.5,.48).normalize(),himmelOben:new u(`#8fb0d8`),himmelHorizont:new u(`#ffd8a8`),boden:new u(`#5f4a36`),umgebungStaerke:.42,belichtung:1,kulisse:new u(`#fff0de`),kulisseHell:1,grund:new u(`#7a5a3a`),hemiOben:new u(`#ffe8cc`),hemiUnten:new u(`#6a4c34`),hemiStaerke:.16,dunst:.16,dunstFarbe:new u(`#ffe2bd`)},nacht:{sonneFarbe:new u(`#c9d8ff`),sonneStaerke:3.1,sonneRichtung:new M(.5,.7,.5).normalize(),himmelOben:new u(`#3a4f8c`),himmelHorizont:new u(`#7c8fc8`),boden:new u(`#2a2420`),umgebungStaerke:.62,belichtung:1.08,kulisse:new u(`#dfe6ff`),kulisseHell:1.05,grund:new u(`#30283a`),hemiOben:new u(`#8fa6e0`),hemiUnten:new u(`#3a2c24`),hemiStaerke:.42}};function s4(e,t){let n=new l,i=new ur(new r(50,48,24),new rs({side:1,depthWrite:!1,uniforms:{oben:{value:t.himmelOben.clone().multiplyScalar(1.2)},horizont:{value:t.himmelHorizont.clone().multiplyScalar(1.5)},boden:{value:t.boden}},vertexShader:`varying vec3 vR; void main(){ vR = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,fragmentShader:`uniform vec3 oben; uniform vec3 horizont; uniform vec3 boden; varying vec3 vR;
        void main(){ float h = vR.y; vec3 c = h > 0.0 ? mix(horizont, oben, pow(h, 0.6)) : mix(horizont*0.7, boden, pow(-h, 0.4));
        gl_FragColor = vec4(c, 1.0); }`}));n.add(i);let a=(e,t,r,i,a)=>{let o=new ur(new q(e,t),new ha({color:i.clone().multiplyScalar(r),side:1}));o.position.copy(a),o.lookAt(0,0,0),o.rotateY(Math.PI),n.add(o)},o=new u(1,.97,.92);a(14,8,2.4,o,new M(-14,22,18)),a(4,12,1.8,o,new M(24,10,10)),a(30,4,1.1,t.himmelHorizont,new M(0,6,-30));let s=t.sonneRichtung.clone().multiplyScalar(40);a(5,5,18,t.sonneFarbe,s);let c=new md(e),d=c.fromScene(n,.02);return c.dispose(),n.traverse(e=>{let t=e;t.isMesh&&(t.geometry.dispose(),t.material.dispose())}),d.texture}var c4={dorf:{stimmung:`mittag`,sonne:{von:[.55,.72,-.42],farbe:`#fff0d6`,staerke:3.5},hemi:{unten:`#7d8a4c`,staerke:.75},umgebung:.45,himmel:{o:`#2f7fd6`,h:`#cfe8f6`,w:`#ffffff`,ws:`#a9c2d8`,s:`#fff1c8`,b1:`#8fb3a8`,b2:`#6d9a78`,tafel:0},nebel:[`#cfe3ee`,90,420],boden:{g1:`#5b8236`,g2:`#9aa74a`,e1:`#a07a50`,e2:`#c49a68`,st:`#94908a`,r1:`#d23a2b`,r2:`#f3ecdf`},grund:0,belag:{feld:1,kern:2,hof:5},ast:0,bogen:`#1f6b52`,wimpel:[`#e23b2c`,`#f3b52e`,`#2f7fd6`,`#3aa35a`,`#fff4dc`],gras:{n:12e3,unten:`#6d8f3a`,oben:`#c2cf6a`,blumen:!0,weit:15},vogel:`#2c2a30`},bardenas:{stimmung:`abend`,sonne:{von:[.8,.42,.42],farbe:`#ffd3a0`,staerke:3.9},hemi:{unten:`#b08a5c`,staerke:.7},umgebung:.45,himmel:{o:`#3f7fc4`,h:`#ffdfb0`,w:`#fff4e2`,ws:`#dcae9c`,s:`#ffcf85`,b1:`#cfae9c`,b2:`#c39a78`,tafel:1},nebel:[`#f3d9b6`,90,420],boden:{g1:`#84894a`,g2:`#a3a05e`,e1:`#c39f72`,e2:`#dcc196`,st:`#c9bba4`,r1:`#b5532c`,r2:`#f1e2c4`},grund:1,belag:{fluss:4,schlucht:6,ebene:6},ast:0,bogen:`#8a3f26`,wimpel:[`#c2452a`,`#f0a93a`,`#f7e3b8`,`#7a3f86`,`#2f8a86`],gras:{n:5e3,unten:`#8a7434`,oben:`#dcc474`,blumen:!1,weit:15},vogel:`#5a3a24`},wald:{stimmung:`morgen`,sonne:{von:[-.62,.66,-.42],farbe:`#ffe2ae`,staerke:4.3},hemi:{unten:`#4c5a30`,staerke:.62},umgebung:.4,himmel:{o:`#4a8fcf`,h:`#f3ead0`,w:`#fffaf0`,ws:`#b9c4c4`,s:`#ffe9b0`,b1:`#8fae9c`,b2:`#4f7a5c`,tafel:0},nebel:[`#d3dfd2`,40,250],boden:{g1:`#456b2a`,g2:`#7f9440`,e1:`#6d4a2b`,e2:`#9a6d42`,st:`#8d867c`,r1:`#c9622c`,r2:`#efe3c8`},grund:2,belag:{lichtung:5,senke:8,hang:4,hochwald:8,klamm:8,schonung:1},ast:0,bogen:`#7a4a26`,wimpel:[`#d9542f`,`#f0b437`,`#f6ead0`,`#4f8f4a`,`#3f7fa8`],gras:{n:9e3,unten:`#4f7a2c`,oben:`#a4c455`,blumen:!0,weit:13},vogel:`#33302c`},basar:{stimmung:`abend`,sonne:{von:[.5,.74,.45],farbe:`#ffe3b8`,staerke:3.7},hemi:{unten:`#b98f66`,staerke:.95},umgebung:.6,himmel:{o:`#2f86cf`,h:`#ffe9c8`,w:`#fffaf0`,ws:`#d8bfb0`,s:`#ffe0a0`,b1:`#c0aca4`,b2:`#a98f80`,tafel:0},nebel:[`#f2dfc2`,80,360],boden:{g1:`#8f8f50`,g2:`#aeaa66`,e1:`#b48d62`,e2:`#d3b084`,st:`#a59a8a`,r1:`#1f7f8c`,r2:`#f4e6c8`},grund:3,belag:{platz:7,stoffe:2,treppen:7,daecher:2,hof:4,gewuerze:2},ast:1,bogen:`#1d5f78`,wimpel:[`#c8372d`,`#f0a92f`,`#1f8a8c`,`#7a3f86`,`#fff2d8`],gras:{n:700,unten:`#7a8a3a`,oben:`#c0c468`,blumen:!1,weit:3},vogel:`#5a5660`},kueste:{stimmung:`mittag`,sonne:{von:[.72,.62,-.32],farbe:`#fff2d8`,staerke:3.9},hemi:{unten:`#b5a272`,staerke:.75},umgebung:.5,himmel:{o:`#1f7fdc`,h:`#dcf0f6`,w:`#ffffff`,ws:`#b4cbdc`,s:`#fff3cf`,b1:`#a9b9b4`,b2:`#94a08a`,tafel:0},nebel:[`#d6e8ee`,130,620],boden:{g1:`#778940`,g2:`#b0a55a`,e1:`#c29a68`,e2:`#e2c595`,st:`#a09c96`,r1:`#1f63b0`,r2:`#fbf6ea`},grund:4,belag:{oliven:1,dorfweiss:7,klippe:6},ast:0,bogen:`#1b5fa8`,wimpel:[`#1f6fc0`,`#ffffff`,`#f2b632`,`#e2503c`,`#2aa198`],gras:{n:7e3,unten:`#8a8a3c`,oben:`#d8cc7a`,blumen:!0,weit:15},vogel:`#f4f4f2`}},l4=new M(0,1,0),u4=new ar,d4=new f,f4=new it,p4=new M,m4=new M,h4=class{rennen;bilder;gruppe=new te;fx=new lt;spuren=new ns;sicht;kisten;futter;futterFern;wurf;lichter=new oe;kNorm;fNorm;fBoden;kGr;kDreh;dinge=new Map;zeit=0;feinWeit=1;verfolgt=!1;verdeckt=[];nah=[];wollen=[];constructor(e,t){this.rennen=e,this.bilder=t,this.sicht=e.karts.map(gn);let n=e.kisten.length;this.kisten=[re(),fo(.3,re)].map(e=>new nt(e,_t(),n)),this.futter=ci.map(e=>new nt(E(e),_t(),50)),this.futterFern=ci.map(e=>new nt(fo(.3,()=>E(e)),_t(),50)),this.wurf=pr(new nt(new ii(.98,.98,.98),_t(),n)),this.wurf.frustumCulled=!1,this.gruppe.add(this.wurf);let r=e.strecke,i=new M,o=(e,t)=>{let n=r.orte(e,t).y,a=.6,o=r.orte(e+a,t).y-r.orte(e-a,t).y,s=r.orte(e,t+a).y-r.orte(e,t-a).y;return i.set(-o,2*a,-s).normalize(),{n:Math.abs(i.y)>.7?i.clone():new M(0,1,0),y:n}};this.kNorm=e.kisten.map(e=>o(e.x,e.z).n);let s=e.futter.map(e=>o(e.x,e.z));this.fNorm=s.map(e=>e.n),this.fBoden=s.map(e=>e.y);for(let t of e.turbofelder){let e=r.punkt(t.s,t.q),n=a(gl.breite,gl.laenge,(n,i)=>r.punkt(t.s+i,t.q+n).y-e.y);n.position.set(e.x,e.y,e.z),n.rotation.y=e.w,this.gruppe.add(n)}for(let e of r.flecken){let t=r.punkt(e.s,e.q),n=v(e.art,e.laenge,e.breite,(n,i)=>r.punkt(e.s+i,e.q+n).y-t.y);n.position.set(t.x,t.y,t.z),n.rotation.y=t.w,this.gruppe.add(n)}this.gruppe.add(this.lichter.netz);for(let e of[...this.kisten,...this.futter,...this.futterFern])e.castShadow=this.futterFern.includes(e),e.receiveShadow=!0,e.frustumCulled=!1,this.gruppe.add(e);this.kGr=e.kisten.map(()=>1),this.kDreh=e.kisten.map(e=>r.orte(e.x,e.z).w);for(let e of t)e.zurueck(),e.gruppe.visible=!0,this.gruppe.add(e.gruppe);this.gruppe.add(this.fx.netz,this.spuren.netz)}zuSicht(e,t,n,r=this.rennen){let i=r.strecke,a=e.alt,o=Math.hypot(e.x-a.x,e.z-a.z)>2?1:n;t.x=a.x+(e.x-a.x)*o,t.y=a.y+(e.y-a.y)*o,t.z=a.z+(e.z-a.z)*o,t.w=a.w+ma(e.w,a.w)*o,t.quer=a.quer+(e.quer-a.quer)*o,t.dreh=Math.abs(e.dreh-a.dreh)>1?e.dreh:a.dreh+(e.dreh-a.dreh)*o,t.v=e.v,t.vy=e.vy,t.amBoden=e.amBoden||e.transporter>0,t.boden=e.ort.boden,t.schutz=e.schutz;let s=ma(e.w,e.ort.w),c=Math.cos(s),l=Math.sin(s);if(e.ort.bahn===0){let n=(t,n)=>i.hoeheHaupt(e.ort.s+t,e.ort.q+n)+i.schanzeAn(e.ort.s+t,e.ort.q+n);t.steig=W(Math.atan((n(c*.7,l*.7)-n(-c*.7,-l*.7))/1.4),-.5,.5),t.schraeg=W(Math.atan((n(-l*.5,c*.5)-n(l*.5,-c*.5))/1),-.4,.4)}else{let n=i.ast,r=e.ort.i;t.steig=Math.atan((n.y[Math.min(n.n-1,r+1)]-n.y[Math.max(0,r-1)])/2)*c,t.schraeg=0}let u=t.lage;if(u.lenk=e.lenk,u.gas=e.gasIst,u.bremse=e.bremseIst,u.v=e.v/e.vmax,u.ax=e.ax,u.drift=e.drift,u.stufe=e.driftStufe,u.turbo=e.turbo>0,u.luft=e.amBoden?0:e.luft,u.schleuder=e.schleuder>0,u.rutsch=e.rutsch>0,u.zoomies=e.zoomies>0,u.transporter=e.transporter>0,u.storch=e.storch>0,u.blase=e.blase>0,u.wartet=r.phase===`warten`||r.phase===`countdown`,u.ende=e.fertig?e.platz<=3?`sieg`:`froh`:``,u.voraus=e.ort.bahn===0?i.kruemmung(e.ort.s+7+e.v*.35):0,e.storch>0){let n=1-e.storch/(e.storchGesamt||2.6);n<.28&&(t.y=Math.max(t.y,i.hoeheHaupt(e.ort.s,e.ort.q)-4)+n*20)}}schritt(e,t,n){this.zeit+=e;let r=this.zeit,i=this.rennen,a=this.sicht[0],o=a.x-n.x,s=a.z-n.z,c=Math.hypot(o,s);fs(r),i.karts.forEach((a,l)=>{let u=this.sicht[l];this.zuSicht(a,u,t);let d=Math.hypot(u.x-n.x,u.z-n.z),f=this.bilder[l];f.schritt(e,r,u,this.fx,this.spuren,d<75);let p=c>.1?((u.x-n.x)*o+(u.z-n.z)*s)/c:99,m=i.karts[0].fertig?this.verdeckt[l]?1.02:.94:this.verdeckt[l]?.86:.76;this.verdeckt[l]=this.verfolgt&&l!==0&&p<c*m&&d<c+3&&Math.abs(u.y-n.y)<4;let h=l===0||d<(this.nah[l]?24:20)*this.feinWeit;this.nah[l]=h,f.fzg.stufe(h,d<46),f.gruppe.visible=!this.verdeckt[l];let g=this.wollen[l];if(a.wolle>0){g||(g=this.wollen[l]=I(),this.gruppe.add(g));let e=W(a.wolle/.35,.05,1);g.position.set(u.x,u.y+.02,u.z),g.rotation.y=u.w+r*3.4,g.scale.set(1.08/e**.4,e,1.08/e**.4),g.visible=!this.verdeckt[l]}else g&&(g.visible=!1)});let l=this.lichter;l.beginne(r);let u=[0,0],d=0;i.kisten.forEach((t,i)=>{let a=+(t.weg<=0),o=this.kGr[i]=this.kGr[i]+(a-this.kGr[i])*(1-Math.exp(-e*(a?7:22))),s=Math.sin(r*2.6+i)*.12,c=Math.hypot(t.x-n.x,t.z-n.z);if(u4.compose(p4.set(t.x,t.y+.08+s,t.z),d4.setFromEuler(f4.set(Math.sin(r*1.3+i)*.1,this.kDreh[i]+Math.sin(r*1.15+i*.9)*.75,Math.cos(r*1.1+i)*.1)),m4.setScalar(Math.max(.001,(1.25+.4*_i.smoothstep(c,12,38))*o*(1+.04*Math.sin(r*5.2+i))))),c>120||o<.05)return;let f=+(c>13);this.kisten[f].setMatrixAt(u[f]++,u4),c<40&&this.wurf.setMatrixAt(d++,u4);let p=this.kNorm[i],m=t.y-.78;l.dazu(t.x+p.x*.05,m+.06,t.z+p.z*.05,1.9*o,`#ffc23a`,i,p),l.dazu(t.x,t.y+.1+s,t.z,3.1*o,`#ffb52e`,i*1.7,null),c<45&&Math.random()<e*1.6&&this.glitzer(t.x,t.y+.1,t.z,.7)}),this.kisten.forEach((e,t)=>{e.count=u[t],e.instanceMatrix.needsUpdate=!0}),this.wurf.count=d,this.wurf.instanceMatrix.needsUpdate=!0;let f=this.futter.map(()=>0),p=this.futter.map(()=>0);i.futter.forEach((t,i)=>{let a=Math.hypot(t.x-n.x,t.z-n.z);if(t.weg>0||a>110)return;let o=t.rollt?0:i%5==2?2:Math.floor(i/5)%2,s=a>14?p:f,c=(a>14?this.futterFern:this.futter)[o],u=s[o];if(u>=50)return;let d=t.rollt?0:.12+Math.sin(r*3+i*.7)*.08;u4.compose(p4.set(t.x,t.y+d,t.z),d4.setFromEuler(f4.set(t.rollt?t.rollt.t*9:o===2?Math.sin(r*2+i)*.12:0,r*1.9+i*.5,0)),m4.setScalar(1.3+.75*_i.smoothstep(a,9,34)+.05*Math.sin(r*4+i))),c.setMatrixAt(u,u4),s[o]=u+1,!t.rollt&&a<70&&this.fNorm[i]&&l.dazu(t.x,this.fBoden[i]+.06,t.z,.95,o===2?`#5fe0c4`:`#ffd873`,i*.8,this.fNorm[i]),a<30&&Math.random()<e*.5&&this.glitzer(t.x,t.y+.15,t.z,.3)}),this.futter.forEach((e,t)=>{e.count=f[t],e.instanceMatrix.needsUpdate=!0}),this.futterFern.forEach((e,t)=>{e.count=p[t],e.instanceMatrix.needsUpdate=!0});for(let e of i.dinge)Math.hypot(e.x-n.x,e.z-n.z)<80&&l.dazu(e.x,e.y+.08,e.z,e.art===`napf`?4:1.9,e.art===`napf`?`#4fc0ff`:e.art===`haeufchen`?`#a6d64a`:e.art===`ball`?`#e6ff4a`:e.art===`wolle`?`#ff7ab0`:`#ff6a4a`,e.id,l4);l.fertig(),this.zeigeDinge(r,e),this.fx.schritt(e),this.spuren.schritt(r)}zeigeDinge(e,t){let n=new Set;for(let r of this.rennen.dinge){n.add(r.id);let i=this.dinge.get(r.id);i||(i=r.art===`napf`?rt():he(r.art),i.scale.setScalar(.01),this.dinge.set(r.id,i),this.gruppe.add(i),r.art===`haeufchen`&&(i.rotation.y=Math.random()*6)),r.art===`haeufchen`&&i.children.forEach((t,n)=>{if(t.name===`fliege`){let r=e*(3.2+n)+n*2.1;t.position.set(Math.cos(r)*.5,.75+.14*Math.sin(r*1.7)+n*.08,Math.sin(r)*.5),t.rotation.y=-r}});let a=r.art===`haeufchen`||r.art===`ball`?1.25:r.art===`frisbee`?1.4:r.art===`wolle`?1.35:r.art===`roboter`?1.5:1,o=W(r.t/.28,0,1);i.scale.setScalar(a*(o<1?o*(1+.5*Math.sin(o*Math.PI)):1));let c=this.rennen.strecke;if(r.art===`haeufchen`||r.art===`napf`){let n=c.mischeWinkel(r.s),a=Math.atan(c.mische(c.haupt,c.haupt.neig,r.s));if(i.position.set(r.x,r.y+(r.t<.3?(.3-r.t)*1.5:0),r.z),r.art===`napf`)i.rotation.set(-Math.atan((c.hoeheHaupt(r.s+1,r.q)-c.hoeheHaupt(r.s-1,r.q))/2),n,a,`YXZ`);else{let n=1+Math.sin(e*6)*.03;i.scale.y*=n,Math.random()<t*5&&this.fx.neu({x:r.x+(Math.random()-.5)*.5,y:r.y+.7,z:r.z+(Math.random()-.5)*.5,vy:.55,dauer:1.1,gr:.18,gr2:.42,farbe:`#a9c25a`,deck:.4,bild:s.wolke})}}else r.art===`ball`?(i.position.set(r.x,r.y+.4+Math.abs(Math.sin(r.t*8.5))*.55,r.z),i.rotation.set(r.t*15,Math.atan2(r.vx,r.vz),0,`YXZ`)):r.art===`wolle`?(i.position.set(r.x,r.y+.5+Math.abs(Math.sin(r.t*6))*.2,r.z),i.rotation.set(r.t*11,Math.atan2(r.vx,r.vz),0,`YXZ`),Math.random()<t*60&&this.fx.neu({x:r.x,y:r.y+.12,z:r.z,dauer:.9,gr:.1,gr2:.07,farbe:`#f0659a`,bild:s.kruemel})):r.art===`roboter`?(i.position.set(r.x,r.y+.02+Math.abs(Math.sin(e*24))*.015,r.z),i.rotation.set(0,c.mischeWinkel(r.s)+Math.sin(e*5)*.12+(r.stufe?Math.sin(e*20)*.06:0),0),i.children.forEach((t,n)=>{t.name===`buerste`&&(t.rotation.y=e*(n%2?16:-16))}),Math.random()<t*22&&this.fx.neu({x:r.x+(Math.random()-.5)*.8,y:r.y+.15,z:r.z+(Math.random()-.5)*.8,vy:.5,dauer:.5,gr:.2,gr2:.5,farbe:`#e8dcc4`,deck:.45,bild:s.wolke}),r.stufe&&Math.random()<t*12&&this.fx.neu({x:r.x,y:r.y+.7,z:r.z,dauer:.3,gr:.4,gr2:1.7,farbe:`#ff5a3a`,bild:s.ring,leucht:.8})):(i.position.set(r.x,r.y+.75+Math.sin(r.t*5)*.07,r.z),i.rotation.set(.12*Math.sin(r.t*6),r.t*20,.14,`ZXY`));(r.art===`ball`||r.art===`frisbee`)&&this.fx.neu({x:r.x,y:i.position.y,z:r.z,dauer:.25,gr:.4,gr2:.1,farbe:r.art===`ball`?`#e6f56a`:`#ffb39a`,deck:.35,bild:s.funke,leucht:.6})}for(let[e,t]of this.dinge)n.has(e)||(this.gruppe.remove(t),this.dinge.delete(e))}ereignis(e){let t=e.kart>=0?this.bilder[e.kart]:void 0,n=e.kart>=0?this.rennen.karts[e.kart]:void 0,r=e.kart>=0?this.sicht[e.kart]:void 0;switch(e.art){case`ueberholt`:t.bew.mache(`jubel`);break;case`ueberholtworden`:{let e=0,r=9;for(let t of this.rennen.karts)if(t!==n&&t.platz<n.platz){let i=t.x-n.x,a=t.z-n.z,o=Math.hypot(i,a);o<r&&(r=o,e=i*Math.cos(n.w)-a*Math.sin(n.w))}r<9&&t.bew.mache(e>0?`umschauenL`:`umschauenR`);break}case`turbo`:t.stoss(-.4),(e.wert??0)>=2&&t.bew.mache(`jubel`),this.ringe(r,(e.wert??0)===3?`#c06bff`:`#ffb347`);break;case`startturbo`:t.bew.mache(`jubel`);break;case`kiste`:t.bew.mache(`kiste`);break;case`werfen`:t.bew.mache(`werfen`);break;case`ablegen`:t.bew.mache(`ablegen`);break;case`rempler`:if(e.wert>1.6){t.bew.mache(`rempler`),t.stoss(.35),this.bilder[e.mit].bew.mache(`rempler`),this.bilder[e.mit].stoss(.35);let n=this.sicht[e.mit];this.funken((r.x+n.x)/2,r.y+.6,(r.z+n.z)/2,r,7,`#fff2b8`)}break;case`bande`:t.bew.mache(`rempler`),t.stoss(.5),this.funken(r.x,r.y+.5,r.z,r,6,`#e8d9bd`);break;case`treffer`:case`fehlstart`:t.stoss(.9);for(let e=0;e<10;e++)this.fx.neu({x:r.x,y:r.y+.8,z:r.z,vx:Math.sin(e)*4,vz:Math.cos(e)*4,vy:3+Math.random()*2,schwer:8,dauer:.7,gr:.34,gr2:.12,farbe:e%2?`#ffd83d`:`#ffffff`,bild:s.stern,vdreh:6});break;case`puff`:this.puff(e);break;case`blaseweg`:for(let e=0;e<16;e++){let t=e*.8;this.fx.neu({x:r.x+Math.cos(t)*1.1,y:r.y+.9+Math.sin(e*1.7)*.9,z:r.z+Math.sin(t)*1.1,vx:Math.cos(t)*2.5+Math.sin(r.w)*r.v*.8,vz:Math.sin(t)*2.5+Math.cos(r.w)*r.v*.8,vy:1,schwer:5,dauer:.5,gr:.14,farbe:[`#bfeaff`,`#ffd3f3`,`#e7ffd6`][e%3],bild:s.tropfen})}break;case`ziel`:(e.wert===1||n.nr===0)&&this.konfetti(r);break;case`futter`:this.zuNah(r)&&this.futterWeg(e,r);break;case`bellen`:t.bew.mache(`jubel`),t.stoss(-.3);for(let e=0;e<4;e++)this.fx.neu({x:r.x,y:r.y+.5+e*.22,z:r.z,vx:Math.sin(r.w)*r.v*.9,vz:Math.cos(r.w)*r.v*.9,dauer:.4+e*.13,gr:.6,gr2:5.4+e*1.5,farbe:[`#fff3b0`,`#ffd45c`,`#ff9a3a`,`#fff3b0`][e],deck:.5-e*.06,bild:s.ring,leucht:.35});for(let e=0;e<20;e++){let t=e*.314;this.fx.neu({x:r.x+Math.sin(t)*1.4,y:r.y+.25,z:r.z+Math.cos(t)*1.4,vx:Math.sin(t)*15+Math.sin(r.w)*r.v,vz:Math.cos(t)*15+Math.cos(r.w)*r.v,brems:2,dauer:.5,gr:.5,gr2:1.3,farbe:`#f1e4c8`,deck:.55,bild:s.wolke})}break;case`geschubst`:t.bew.mache(`rempler`),t.stoss(.6);break;case`umwickelt`:t.bew.mache(`rempler`),t.stoss(.4);break;case`entwirrt`:for(let e=0;e<14;e++){let t=e*.45;this.fx.neu({x:r.x+Math.sin(t),y:r.y+.4+e%4*.25,z:r.z+Math.cos(t),vx:Math.sin(t)*3+Math.sin(r.w)*r.v*.7,vz:Math.cos(t)*3+Math.cos(r.w)*r.v*.7,vy:2,schwer:7,dauer:.7,gr:.16,farbe:e%2?`#e8407a`:`#ff9ac0`,bild:s.kruemel,vdreh:9})}break;case`dose`:t.bew.mache(`kiste`),this.ringe(r,`#ffd45c`);for(let e=0;e<16;e++){let t=e*.4;this.fx.neu({x:r.x,y:r.y+1.5,z:r.z,vx:Math.sin(t)*1.8+Math.sin(r.w)*r.v,vz:Math.cos(t)*1.8+Math.cos(r.w)*r.v,vy:3+e%4*.6,schwer:9,dauer:.75,gr:.17,farbe:[`#a5623a`,`#e07a3a`,`#7fae45`,`#ffd45c`][e%4],bild:s.kruemel,vdreh:8})}break;case`kunststueck`:t.bew.mache(`jubel`),this.ringe(r,`#8fe0ff`);for(let e=0;e<8;e++)this.glitzer(r.x,r.y+.8,r.z,1);break;case`pfuetze`:for(let e=0;e<16;e++){let t=(Math.random()-.5)*2.4+(e%2?1.57:-1.57);this.fx.neu({x:r.x,y:r.y+.1,z:r.z,vx:Math.sin(r.w+t)*4+Math.sin(r.w)*r.v*.6,vz:Math.cos(r.w+t)*4+Math.cos(r.w)*r.v*.6,vy:2.5+Math.random()*2,schwer:12,dauer:.5,gr:.18,gr2:.08,farbe:e%3?`#8fdcff`:`#e9f8ff`,bild:s.tropfen})}break;case`turbofeld`:t.stoss(-.45),this.ringe(r,`#ffb52e`),this.ringe(r,`#4fd0ff`,.09),n.nr===0&&t.bew.mache(`jubel`)}}zuNah(e){let t=this.sicht[0];return Math.hypot(e.x-t.x,e.z-t.z)<45}glitzer(e,t,n,r){this.fx.neu({x:e+(Math.random()-.5)*2*r,y:t+(Math.random()-.3)*1.6*r,z:n+(Math.random()-.5)*2*r,vy:.35,dauer:.7,gr:.05,gr2:.34,farbe:`#fffbe0`,bild:s.glanz,leucht:.9})}futterWeg(e,t){let n=Math.sin(t.w)*t.v,r=Math.cos(t.w)*t.v;this.fx.neu({x:e.x,y:e.y+.1,z:e.z,vx:n*.7,vz:r*.7,dauer:.32,gr:.3,gr2:2,farbe:`#ffd873`,bild:s.ring,leucht:.9,deck:.9});for(let t=0;t<9;t++){let i=t*.7,a=t%3==0;this.fx.neu({x:e.x,y:e.y+.1,z:e.z,vx:n*.92+Math.cos(i)*2.6,vz:r*.92+Math.sin(i)*2.6,vy:1.6+Math.random()*2,schwer:7,dauer:.5,gr:a?.34:.12,gr2:.06,farbe:a?`#fff3b0`:[`#e2592f`,`#f0a63c`,`#8fbf45`][t%3],bild:a?s.glanz:s.kruemel,leucht:a?.8:0,vdreh:8})}}ringe(e,t,n=0){this.fx.neu({x:e.x,y:e.y+.6+n,z:e.z,vx:Math.sin(e.w)*e.v*.75,vz:Math.cos(e.w)*e.v*.75,dauer:.35,gr:.6,gr2:3.4,farbe:t,deck:.7,bild:s.ring,leucht:.8})}funken(e,t,n,r,i,a){for(let o=0;o<i;o++)this.fx.neu({x:e,y:t,z:n,vx:Math.sin(r.w)*r.v*.7+(Math.random()-.5)*6,vz:Math.cos(r.w)*r.v*.7+(Math.random()-.5)*6,vy:1+Math.random()*2.5,schwer:11,dauer:.35,gr:.09,farbe:a,bild:s.funke,leucht:.9,lang:.04})}puff(e){let t=e.was===`haeufchen`,n=e.was===`knochen`?[`#d99a4e`,`#8a5328`,`#ffd34a`,`#e6ad62`]:t?[`#7a4a26`,`#8f5b32`]:e.was===`ball`?[`#d5e83a`,`#ffffff`]:e.was===`frisbee`?[`#e2453a`,`#fff2d2`]:e.was===`wolle`?[`#e8407a`,`#ff9ac0`]:e.was===`roboter`?[`#f3f5f2`,`#2fb7a4`,`#ffb52e`,`#2a3b3f`]:[`#e9dcc4`];if(e.was===`knochen`){this.fx.neu({x:e.x,y:e.y,z:e.z,dauer:.4,gr:.6,gr2:4.6,farbe:`#ffc23a`,bild:s.ring,leucht:.9}),this.fx.neu({x:e.x,y:e.y,z:e.z,dauer:.22,gr:3.2,gr2:1,farbe:`#fff3c0`,bild:s.funke,leucht:.9});for(let t=0;t<12;t++){let n=t*.53,r=3+Math.random()*3;this.fx.neu({x:e.x,y:e.y,z:e.z,vx:Math.sin(n)*r,vz:Math.cos(n)*r,vy:2+Math.random()*3,schwer:9,dauer:.7,gr:t%2?.5:.26,gr2:.08,farbe:t%2?`#fff0a0`:`#ff8a3a`,bild:t%2?s.glanz:s.stern,leucht:.5,vdreh:5})}}let r=e.was===`blase`?5:16;for(let i=0;i<r;i++){let a=i/r*6.28,o=2.5+Math.random()*3;this.fx.neu({x:e.x,y:e.y,z:e.z,vx:Math.sin(a)*o,vz:Math.cos(a)*o,vy:1.5+Math.random()*3.5,schwer:12,dauer:.6,gr:.2,gr2:.12,farbe:n[i%n.length],bild:t?s.tropfen:s.kruemel,dreh:a,vdreh:8})}for(let t=0;t<4;t++)this.fx.neu({x:e.x+Math.random()-.5,y:e.y,z:e.z+Math.random()-.5,vy:.8,dauer:.4,gr:.4,gr2:1.1,farbe:`#ffffff`,deck:.4,bild:s.wolke,dreh:t})}konfetti(e,t=70){let n=[`#e23b2c`,`#f3b52e`,`#2f7fd6`,`#3aa35a`,`#fff4dc`,`#c65cff`];for(let r=0;r<t;r++){let t=Math.random()*6.28,i=Math.random()*5;this.fx.neu({x:e.x+Math.sin(t)*i,y:e.y+2.5+Math.random()*3.5,z:e.z+Math.cos(t)*i,vx:Math.random()*2-1,vz:Math.random()*2-1,vy:1-Math.random(),schwer:1.4,brems:.6,dauer:2.2+Math.random()*1.4,gr:.14,farbe:n[r%n.length],bild:s.kruemel,vdreh:(Math.random()-.5)*16})}}freigeben(){es(this.wurf);for(let e of[this.wurf,...this.kisten,...this.futter,...this.futterFern])e.dispose();this.lichter.freigeben(),this.fx.netz.geometry.dispose(),this.fx.netz.material.dispose(),this.spuren.netz.geometry.dispose(),ry(this.gruppe,!0)}},g4=new WeakSet;function _4(e,t){e.updateMatrixWorld(!0);let n=t.knochen.map(e=>e.getWorldPosition(new M)),r=[...Object.values(t.beine).map(e=>e.idx),t.rute].filter(e=>e.length>1),i=new Map;r.forEach((e,t)=>e.forEach(e=>i.set(e,t)));let{vl:a,vr:o,hl:s,hr:c}=t.beine,l=.13*(a.laenge+o.laenge+s.laenge+c.laenge)/4,u=new M,d=new M,f=(e,t)=>{let r=1/0,i=e[0];for(let a=0;a<e.length-1;a++){let o=n[e[a]];u.copy(n[e[a+1]]).sub(o),d.copy(t).sub(o);let s=Math.min(1,Math.max(0,d.dot(u)/Math.max(1e-9,u.lengthSq()))),c=d.addScaledVector(u,-s).length();c<r&&(r=c,i=s>.98?e[a+1]:e[a])}return{d:r,i}},p=0,m=new M;return e.traverse(e=>{let n=e;if(!n.isSkinnedMesh||g4.has(n.geometry))return;g4.add(n.geometry);let a=n.geometry.attributes.skinIndex,o=n.geometry.attributes.skinWeight;if(!a||!o)return;let s=n.skeleton.bones.map(e=>t.knochen.indexOf(e)),c=new Map(s.map((e,t)=>[e,t])),u=0;for(let e=0;e<a.count;e++){let t=null;for(let d=0;d<4;d++){if(o.getComponent(e,d)<.004)continue;let p=i.get(s[a.getComponent(e,d)]);if(p===void 0)continue;t||(n.getVertexPosition(e,m).applyMatrix4(n.matrixWorld),r.forEach((e,n)=>{let r=f(e,m);(!t||r.d<t.d)&&(t={...r,j:n})}));let h=t;if(h.j===p)continue;let g=f(r[p],m).d,_=c.get(h.i);g>l&&g>1.5*h.d&&_!==void 0&&(a.setComponent(e,d,_),u++)}}u&&(a.needsUpdate=!0),p+=u}),p}var e3={mira:{augeL:[.0855,.2918,-.3136],augeR:[-.0377,.2957,-.3589],massL:[.0288,.0307],massR:[.0345,.0326],mundL:[.0861,.2228,-.3315],mundR:[-.0426,.2228,-.3705],mundM:[.0512,.2304,-.4356],lidL:[.9422,.698,.3431],lidR:[.9343,.6912,.3333],ruheWinkel:.13,kiefer:{gelenk:[.0163,.2228,-.3362],oben:4.1,unten:-38.3}},scotty:{augeL:[.0752,.2841,-.3706],augeR:[-.0562,.2822,-.3777],massL:[.0251,.0251],massR:[.0243,.024],mundL:[.0732,.2003,-.3829],mundR:[-.0531,.1991,-.3866],mundM:[.0114,.1991,-.4788],lidL:[.4882,.4696,.4382],lidR:[.5657,.5441,.5118]},hund:{augeL:[-.1401,.3117,-.2714],augeR:[-.2435,.3117,-.2663],massL:[.0266,.0258],massR:[.0278,.0258],mundL:[-.1408,.2294,-.3018],mundR:[-.2469,.2294,-.2888],mundM:[-.1961,.2237,-.3992],lidL:[.7451,.5373,.2137],lidR:[.7549,.5412,.2353],laecheln:.1},soare:{augeL:[.3601,.3684,-.1493],augeR:[.3199,.3684,-.2605],massL:[.0304,.0304],massR:[.0304,.0312],mundL:[.3679,.2733,-.1455],mundR:[.3115,.279,-.2898],mundM:[.4492,.2619,-.2566],lidL:[.8882,.7637,.5451],lidR:[.9049,.7882,.5912],laecheln:.1},mango:{augeL:[.3468,.2233,-.108],augeR:[.3079,.2226,-.2262],massL:[.0279,.0286],massR:[.0303,.03],mundL:[.337,.1481,-.0612],mundR:[.2705,.153,-.2593],mundM:[.4422,.1216,-.2101],lidL:[.8667,.6392,.1853],lidR:[.8108,.5941,.1549],laecheln:.1},kiki:{augeL:[.0728,.2439,-.3783],augeR:[-.022,.2439,-.3983],massL:[.0229,.0232],massR:[.0312,.0229],mundL:[.0806,.1919,-.3702],mundR:[-.039,.1919,-.3948],mundM:[.0326,.1746,-.4305],lidL:[.8255,.6539,.3608],lidR:[.899,.7706,.5343],streng:.11,laecheln:.1},hund_rot:{augeL:[.3058,.3156,-.2376],augeR:[.2311,.326,-.3431],massL:[.0309,.0263],massR:[.0251,.0267],mundL:[.3119,.2406,-.2433],mundR:[.2235,.2507,-.3561],mundM:[.3509,.2205,-.3649],lidL:[.7843,.5039,.1961],lidR:[.8167,.5225,.2069],laecheln:.1},jar:{augeL:[.0673,.2983,-.3556],augeR:[-.0429,.2964,-.3738],massL:[.0247,.0216],massR:[.0258,.0213],mundL:[.0684,.209,-.3591],mundR:[-.0474,.2109,-.373],mundM:[.0247,.2185,-.4707],lidL:[.4284,.2373,.1078],lidR:[.4706,.2235,.0657],streng:.1},rosso:{augeL:[.0213,.2862,-.3262],augeR:[-.0674,.2874,-.3413],massL:[.0259,.0247],massR:[.0266,.0243],mundL:[.0254,.2156,-.2948],mundR:[-.0813,.2295,-.3425],mundM:[-.0055,.209,-.4515],lidL:[.7196,.4618,.1225],lidR:[.7686,.501,.1627]},chili:{augeL:[.0578,.2587,-.3985],augeR:[-.0663,.2594,-.4145],massL:[.0297,.0219],massR:[.0319,.0219],mundL:[.0673,.1864,-.407],mundR:[-.087,.1879,-.4292],mundM:[-.0012,.1953,-.4733],lidL:[.7471,.4216,.1137],lidR:[.8167,.5137,.1882]},katze_blau:{augeL:[.0524,.2609,-.3969],augeR:[-.0625,.2616,-.4044],massL:[.0286,.0236],massR:[.0321,.0239],mundL:[.063,.1866,-.3979],mundR:[-.0821,.1884,-.4023],mundM:[-.0058,.1855,-.4442],lidL:[.4549,.4529,.4598],lidR:[.5353,.5324,.5431]},ploaie:{augeL:[.008,.2678,-.4102],augeR:[-.1156,.2693,-.4112],massL:[.0286,.0263],massR:[.035,.0263],mundL:[.0204,.1971,-.4074],mundR:[-.1252,.2001,-.4155],mundM:[-.0548,.1941,-.4672],lidL:[.3255,.3392,.3804],lidR:[.4284,.4373,.4775]},fjord:{augeL:[.2128,.2887,-.3254],augeR:[.1548,.2829,-.4019],massL:[.0281,.0212],massR:[.0262,.0216],mundL:[.2269,.2135,-.3301],mundR:[.1623,.2112,-.4048],mundM:[.2768,.2096,-.4219],lidL:[.8275,.7941,.7667],lidR:[.7902,.7637,.7235],streng:.12},indigo:{augeL:[.2261,.4139,-.316],augeR:[.1763,.4146,-.3862],massL:[.0194,.0225],massR:[.0155,.0217],mundL:[.2231,.3543,-.3179],mundR:[.1765,.355,-.3836],mundM:[.3121,.3171,-.4448],lidL:[.3716,.3637,.3569],lidR:[.4451,.4363,.4343]},hund_gruen:{augeL:[.0785,.2905,-.3649],augeR:[-.0223,.2911,-.3766],massL:[.0239,.0229],massR:[.0256,.0222],mundL:[.0848,.2098,-.3864],mundR:[-.028,.2119,-.3783],mundM:[.0385,.2037,-.464],lidL:[.6471,.5078,.3147],lidR:[.7157,.5618,.3529]},mugur:{augeL:[-.0269,.2837,-.288],augeR:[-.1398,.2833,-.2828],massL:[.027,.0255],massR:[.0294,.0267],mundL:[-.0121,.218,-.2992],mundR:[-.148,.218,-.3019],mundM:[-.08,.2014,-.409],lidL:[.5392,.3735,.1549],lidR:[.6196,.4422,.2284],laecheln:.1},olive:{augeL:[.0733,.2519,-.3897],augeR:[-.0518,.255,-.4101],massL:[.0319,.0266],massR:[.0361,.0248],mundL:[.0823,.1927,-.3835],mundR:[-.0599,.1927,-.4104],mundM:[.0123,.1789,-.4532],lidL:[.749,.65,.4686],lidR:[.8039,.6931,.5157]},basil:{augeL:[.0919,.2867,-.3557],augeR:[-.0047,.2864,-.3903],massL:[.0249,.0238],massR:[.0276,.0242],mundL:[.113,.2066,-.4243],mundR:[-.0115,.2108,-.3983],mundM:[.0705,.2055,-.4756],lidL:[.6529,.4706,.2118],lidR:[.6559,.4559,.2039],streng:.11},katze:{augeL:[.0685,.2276,-.4161],augeR:[-.026,.2283,-.4263],massL:[.0281,.0239],massR:[.0281,.0236],mundL:[.0755,.1618,-.4154],mundR:[-.035,.1618,-.4377],mundM:[.0213,.1565,-.4672],lidL:[.9265,.8039,.649],lidR:[.9471,.8471,.7196]},viorea:{augeL:[.0831,.2678,-.4038],augeR:[-.0495,.2671,-.4178],massL:[.0241,.0219],massR:[.0274,.0212],mundL:[.0713,.2109,-.437],mundR:[-.0269,.2109,-.4533],mundM:[.0227,.205,-.4697],lidL:[.2118,.2049,.2333],lidR:[.249,.2373,.2794]},lavanda:{augeL:[-.1274,.2524,-.3959],augeR:[-.2452,.2524,-.3648],massL:[.0281,.0273],massR:[.0391,.0265],mundL:[-.1155,.1826,-.4],mundR:[-.2519,.1826,-.3646],mundM:[-.199,.1731,-.4363],lidL:[.6725,.598,.6304],lidR:[.648,.5725,.6059]},figo:{augeL:[.0057,.3103,-.363],augeR:[-.1073,.3091,-.3585],massL:[.0233,.0245],massR:[.0264,.0264],mundL:[.0108,.2451,-.4359],mundR:[-.1124,.2432,-.3609],mundM:[-.0517,.2286,-.4775],lidL:[.4588,.2794,.2265],lidR:[.45,.2667,.2098],laecheln:.1},pepa:{augeL:[.0563,.2791,-.3597],augeR:[-.048,.2784,-.3635],massL:[.0262,.0221],massR:[.0239,.0217],mundL:[.0579,.2111,-.3701],mundR:[-.0575,.2133,-.3688],mundM:[.0026,.1972,-.462],lidL:[.7824,.5363,.1824],lidR:[.9147,.7059,.148]},kuku:{augeL:[-.0021,.2581,-.3735],augeR:[-.1258,.2599,-.3735],massL:[.0267,.0246],massR:[.0321,.0246],mundL:[.0058,.1865,-.3679],mundR:[-.1309,.1882,-.3841],mundM:[-.0619,.1825,-.4259],lidL:[.6725,.5716,.4618],lidR:[.7216,.6314,.5216]},dukat:{augeL:[.342,.3532,-.3008],augeR:[.2674,.3536,-.3957],massL:[.0241,.0223],massR:[.0266,.0223],mundL:[.3886,.2554,-.3415],mundR:[.2727,.2731,-.399],mundM:[.3902,.266,-.4135],lidL:[.8343,.5882,.2186],lidR:[.8833,.6392,.2814]},miele:{augeL:[.1998,.2505,-.363],augeR:[.1052,.2514,-.4021],massL:[.0256,.0228],massR:[.0194,.0228],mundL:[.1901,.1903,-.3657],mundR:[.1032,.1857,-.424],mundM:[.1482,.1832,-.4404],lidL:[.8676,.7216,.5069],lidR:[.8775,.749,.5647]},safran:{augeL:[.0362,.3582,-.3951],augeR:[-.0747,.3582,-.3817],massL:[.0207,.0166],massR:[.0172,.0162],mundL:[.0309,.2617,-.3812],mundR:[-.0642,.2617,-.3719],mundM:[-.0157,.2792,-.4829],lidL:[.7333,.5804,.3108],lidR:[.7637,.6069,.349]},aurel:{augeL:[.0541,.3474,-.3776],augeR:[-.0259,.3457,-.3948],massL:[.0167,.0107],massR:[.0174,.0107],mundL:[.0636,.2588,-.4378],mundR:[-.0261,.2612,-.4004],mundM:[.0348,.2705,-.4736],lidL:[.8667,.6461,.3696],lidR:[.8471,.6167,.3265]},rubin:{augeL:[.3544,.3653,-.2981],augeR:[.2816,.3634,-.4111],massL:[.029,.0301],massR:[.0305,.0305],mundL:[.3665,.2811,-.2897],mundR:[.2904,.2811,-.422],mundM:[.4308,.2598,-.4072],lidL:[.6725,.3833,.1196],lidR:[.6667,.3618,.1275],laecheln:.1},paprika:{augeL:[.2283,.3048,-.3439],augeR:[.1395,.3041,-.4221],massL:[.0263,.0249],massR:[.0322,.0252],mundL:[.2472,.2364,-.3545],mundR:[.148,.2312,-.4328],mundM:[.2299,.2312,-.4288],lidL:[.799,.4873,.3216],lidR:[.8137,.449,.2755]},flacara:{augeL:[.0603,.2827,-.3849],augeR:[-.034,.2827,-.3954],massL:[.0226,.0219],massR:[.0201,.0216],mundL:[.0501,.2155,-.3919],mundR:[-.0299,.2198,-.4053],mundM:[.0196,.208,-.4774],lidL:[.8529,.5549,.2078],lidR:[.8422,.5118,.1725]},delta:{augeL:[.328,.3674,-.2831],augeR:[.2659,.3712,-.3655],massL:[.0223,.0254],massR:[.0231,.0254],mundL:[.3344,.273,-.2591],mundR:[.3356,.273,-.4346],mundM:[.3928,.275,-.4026],lidL:[.4941,.4971,.5039],lidR:[.5088,.5167,.5206]},azur:{augeL:[.079,.2697,-.394],augeR:[-.016,.2747,-.3968],massL:[.0256,.0243],massR:[.0253,.0246],mundL:[.0853,.2029,-.399],mundR:[-.0356,.2056,-.3727],mundM:[.0261,.1956,-.4379],lidL:[.5098,.5029,.5078],lidR:[.5275,.5245,.5304]},bora:{augeL:[.157,.3061,-.3483],augeR:[.0951,.3061,-.3917],massL:[.0185,.0233],massR:[.0192,.0233],mundL:[.1906,.234,-.4002],mundR:[.1254,.2375,-.4364],mundM:[.1832,.2319,-.4533],lidL:[.8392,.6108,.3235],lidR:[.8353,.6088,.3324]},stella:{augeL:[.3219,.291,-.2928],augeR:[.2473,.291,-.3663],massL:[.0225,.0138],massR:[.0311,.0138],mundL:[.3334,.2443,-.2966],mundR:[.258,.2419,-.3749],mundM:[.3264,.2409,-.3687],lidL:[.8039,.798,.7696],lidR:[.8176,.8039,.7775],zu:!0},linde:{augeL:[.2405,.3138,-.441],augeR:[.0985,.3138,-.4476],massL:[.0284,.0296],massR:[.0262,.0296],mundL:[.2487,.1962,-.4247],mundR:[.0948,.1962,-.5037],mundM:[.1723,.1947,-.5175],lidL:[.8676,.6686,.3706],lidR:[.8392,.6324,.3196]},salvia:{augeL:[-.0418,.2382,-.4244],augeR:[-.1309,.2411,-.4102],massL:[.0232,.0209],massR:[.0255,.0197],mundL:[-.0429,.1782,-.4276],mundR:[-.1337,.1782,-.4146],mundM:[-.0988,.1745,-.4606],lidL:[.648,.5549,.3853],lidR:[.6108,.5225,.348]},thymi:{augeL:[.3169,.4274,-.3331],augeR:[.2551,.427,-.4159],massL:[.0205,.0205],massR:[.017,.0201],mundL:[.326,.3469,-.3494],mundR:[.2736,.3465,-.4194],mundM:[.3814,.3259,-.4528],lidL:[.6118,.3539,.0775],lidR:[.6382,.3657,.0902]},pinar:{augeL:[.1089,.2517,-.4438],augeR:[-.0076,.2529,-.4463],massL:[.0235,.021],massR:[.0244,.021],mundL:[.1008,.1871,-.4572],mundR:[-.0045,.1871,-.4539],mundM:[.0504,.1831,-.4939],lidL:[.2608,.1961,.1157],lidR:[.4382,.3255,.1578]},mora:{augeL:[.3913,.3743,-.3282],augeR:[.3072,.3758,-.3983],massL:[.0238,.0211],massR:[.0268,.0211],mundL:[.4329,.2975,-.3328],mundR:[.3128,.291,-.4574],mundM:[.4201,.2937,-.4514],lidL:[.1686,.1637,.1686],lidR:[.1402,.1412,.15]},iris:{augeL:[.2589,.4245,-.3503],augeR:[.1924,.4245,-.4142],massL:[.0193,.0166],massR:[.0158,.0162],mundL:[.2602,.3596,-.3568],mundR:[.1988,.3596,-.4158],mundM:[.3041,.3334,-.46],lidL:[.6382,.5618,.4892],lidR:[.651,.5931,.5157]},umbra:{augeL:[.1552,.3557,-.3905],augeR:[.0653,.3591,-.3946],massL:[.0167,.0137],massR:[.0144,.0116],mundL:[.1611,.276,-.4037],mundR:[.0614,.2736,-.4437],mundM:[.111,.2788,-.4853],lidL:[.5441,.5176,.5059],lidR:[.4471,.4147,.4069]}},t3={neutral:{oben:.06,schraeg:0,unten:0,winkel:0,mitte:0,breit:0,innen:0,aussen:0,maul:0},freudig:{oben:0,schraeg:0,unten:.42,winkel:.15,mitte:-.04,breit:.07,innen:.05,aussen:.07,maul:1},traurig:{oben:.3,schraeg:-.42,unten:.04,winkel:-.19,mitte:.07,breit:-.03,innen:.14,aussen:-.08,maul:0},sauer:{oben:.36,schraeg:.5,unten:.3,winkel:-.14,mitte:.05,breit:.02,innen:-.15,aussen:.06,maul:0}},n3=e3,r3=`
uniform vec3 mQuer, mHoch, mVorn, mAugeL, mAugeR, mMundL, mMundR, mMundM, mGelenk;
uniform vec2 mMassL, mMassR;
uniform vec3 mMund;
uniform vec2 mBraue;
uniform vec3 mKiefer;
uniform float mAbstand, mRuf;
varying vec3 vGesicht;
float mNah(vec3 p, vec3 c, float r) { vec3 d = (p - c) / r; return exp(-dot(d, d)); }
`,i3=`
vGesicht = position;
{
  vec3 p = position;
  float E = mAbstand;
  if (distance(p, 0.5 * (mAugeL + mAugeR)) < 4.0 * E) {
    if (mKiefer.z > 0.001) {
      vec3 d = p - mGelenk;
      float a = dot(d, mVorn), b = dot(d, mHoch);
      float w = atan(b, a), r = length(vec2(a, b));
      float spanne = mKiefer.x - mKiefer.y;
      // zwischen Ober- und Unterlippe auf die Oberlippe falten, darunter mitdrehen, zum Hals hin ausklingen
      float dreh = w > mKiefer.y ? max(0.0, mKiefer.x - w) : spanne * smoothstep(mKiefer.y - 1.25, mKiefer.y - 0.45, w);
      dreh *= mKiefer.z * step(-1.7, w) * smoothstep(0.0, 0.25 * E, a);
      float c = cos(dreh), s = sin(dreh);
      p += mVorn * (a * c - b * s - a) + mHoch * (a * s + b * c - b);
    }
    float l = mNah(position, mMundL, 0.36 * E), re = mNah(position, mMundR, 0.36 * E), m = mNah(position, mMundM, 0.3 * E);
    p += mHoch * E * (mMund.x * (l + re) + mMund.y * m) + mQuer * E * mMund.z * (re - l);
    // Maul auf: alles unter der Mundlinie klappt herunter, zum Hals hin ausklingend
    if (mRuf > 0.001) {
      vec3 d = position - mMundM;
      float tief = smoothstep(0.02, 0.16, -dot(d, mHoch) / E) * (1.0 - smoothstep(0.55, 1.0, length(d) / E));
      p -= (mHoch * 0.3 + mVorn * 0.06) * E * mRuf * tief;
    }
    vec3 zL = mQuer * mMassL.x, zR = mQuer * mMassR.x;
    vec3 oL = mAugeL + mHoch * mMassL.y * 1.55, oR = mAugeR + mHoch * mMassR.y * 1.55;
    float br = 0.2 * E;
    p += mHoch * E * mBraue.x * (mNah(position, oL + zL * 0.75, br) + mNah(position, oR - zR * 0.75, br));
    p += mHoch * E * mBraue.y * (mNah(position, oL - zL * 0.75, br) + mNah(position, oR + zR * 0.75, br));
  }
  transformed = p;
}
`,a3=`
uniform vec3 mQuer, mHoch, mVorn, mAugeL, mAugeR, mLidL, mLidR;
uniform vec2 mMassL, mMassR;
uniform vec4 mLid;
uniform vec3 mMundL, mMundR, mMundM;
uniform float mAbstand, mRuf;
varying vec3 vGesicht;
float mDeckung = 0.0;
// offenes Maul: dunkler Rachen mit Zunge, auf die Schnauze gezeichnet (die Modelle haben keine Mundhöhle)
void mMaul(inout vec3 farbe) {
  if (mRuf < 0.02) return;
  vec3 d = vGesicht - mMundM;
  if (abs(dot(d, mVorn)) > 0.6 * mAbstand) return;
  float b = clamp(0.36 * length(mMundR - mMundL), 0.16 * mAbstand, 0.34 * mAbstand);
  float h = (0.03 + 0.12 * mRuf) * mAbstand;
  vec2 u = vec2(dot(d, mQuer) / b, (dot(d, mHoch) + h * 0.95) / h);
  float e = length(u);
  float w = max(fwidth(e), 0.04);
  float innen = (1.0 - smoothstep(1.0 - w, 1.0 + w, e)) * smoothstep(0.02, 0.2, mRuf);
  float zunge = 1.0 - smoothstep(0.82, 1.0, length((u - vec2(0.0, -0.75)) / vec2(0.62, 0.8)));
  farbe = mix(farbe, mix(vec3(0.045, 0.008, 0.01), vec3(0.62, 0.17, 0.17), zunge), innen);
  mDeckung = max(mDeckung, innen);
}
void mLider(inout vec3 farbe, vec3 auge, vec2 mass, float seite, vec3 fell) {
  vec3 d = vGesicht - auge;
  // nur die Haut am Auge: nach vorn (Schnauze) eng, nach hinten (Schläfe) weiter
  float t = dot(d, mVorn) / mass.x;
  if (t > 1.1 || t < -2.6) return;
  // u.x: −1 innen .. +1 außen, u.y: −1 unten .. +1 oben
  vec2 u = vec2(dot(d, mQuer) * seite, dot(d, mHoch)) / mass;
  float e = length(u);
  float innerhalb = (1.0 - smoothstep(1.02, 1.24, e)) * (1.0 - smoothstep(0.55, 1.0, t));
  if (innerhalb <= 0.0) return;
  float weich = max(fwidth(u.y), 0.03);
  float bogen = u.x * u.x;
  float oben = mix(1.3, -0.62, mLid.x) + mLid.y * u.x - 0.3 * bogen * (1.0 - 1.5 * mLid.x);
  float unten = mix(-1.35, 0.35, mLid.z) - 0.38 * bogen;
  float o = smoothstep(oben - weich, oben + weich, u.y) * step(0.002, mLid.x + abs(mLid.y));
  float n = (1.0 - smoothstep(unten - weich, unten + weich, u.y)) * step(0.002, mLid.z);
  float rand = max(o * (1.0 - smoothstep(0.1, 0.24, u.y - oben)), n * 0.6 * (1.0 - smoothstep(0.05, 0.16, unten - u.y)));
  rand *= 1.0 - smoothstep(0.86, 1.06, e);
  // Falte über dem Lid, damit die Fläche nicht flach wirkt
  float form = 0.86 + 0.2 * smoothstep(-0.8, 1.0, u.y) - 0.12 * smoothstep(0.75, 1.05, e);
  vec3 lid = mix(fell * form, vec3(0.012, 0.008, 0.006), rand * 0.9);
  float dek = max(o, n) * innerhalb;
  farbe = mix(farbe, lid, dek);
  mDeckung = max(mDeckung, dek);
}
`;function o3(e,t){let n=n3[t];if(!n)return null;let r=new Map,i=[new M(...n.augeL),new M(...n.augeR)],a=i[0].distanceTo(i[1])*.5,o=new M;return e.traverse(e=>{let t=e;if(!t.isSkinnedMesh)return;let{position:n,skinIndex:s,skinWeight:c}=t.geometry.attributes;for(let e=0;e<n.count;e++)if(o.fromBufferAttribute(n,e),!i.every(e=>o.distanceTo(e)>a))for(let n=0;n<4;n++){let i=t.skeleton.bones[s.getComponent(e,n)];i&&r.set(i,(r.get(i)??0)+c.getComponent(e,n))}}),[...r].sort((e,t)=>t[1]-e[1])[0]?.[0]??null}var s3=9,c3=class{kraft;stoffe=[];ist={...t3.neutral};ziel=t3.neutral;grund=`neutral`;kurz=null;blinz=1+Math.random()*4;daten;u={mLid:{value:new eo},mMund:{value:new M},mBraue:{value:new S},mKiefer:{value:new M},mRuf:{value:0}};ruf=0;constructor(e,t,n=1){this.kraft=n,this.daten=n3[t]??null;let r=this.daten;if(!r)return;let i=new M(...r.augeL),a=new M(...r.augeR),o=a.clone().sub(i),s=o.length();o.normalize();let c=new M(0,1,0).addScaledVector(o,-o.y).normalize(),l=o.clone().cross(c).normalize(),d=Math.PI/180;r.kiefer&&this.u.mKiefer.value.set(r.kiefer.oben*d,r.kiefer.unten*d,0);let f={mQuer:{value:o},mHoch:{value:c},mVorn:{value:l},mAugeL:{value:i},mAugeR:{value:a},mMassL:{value:new S(...r.massL)},mMassR:{value:new S(...r.massR)},mMundL:{value:new M(...r.mundL)},mMundR:{value:new M(...r.mundR)},mMundM:{value:new M(...r.mundM)},mGelenk:{value:new M(...r.kiefer?.gelenk??[0,0,0])},mAbstand:{value:s},mLidL:{value:new u().setRGB(...r.lidL,`srgb`)},mLidR:{value:new u().setRGB(...r.lidR,`srgb`)}};e.traverse(e=>{let t=e;if(!t.isMesh)return;let n=[].concat(t.material).map(e=>{let t=e.clone();return t.onBeforeCompile=e=>{Object.assign(e.uniforms,f,this.u),e.vertexShader=e.vertexShader.replace(`void main() {`,`${r3}void main() {`).replace(`#include <begin_vertex>`,`#include <begin_vertex>${i3}`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`${a3}void main() {`).replace(`#include <map_fragment>`,`#include <map_fragment>
mLider(diffuseColor.rgb, mAugeL, mMassL, -1.0, mLidL);
mLider(diffuseColor.rgb, mAugeR, mMassR, 1.0, mLidR);
mMaul(diffuseColor.rgb);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.85, mDeckung);`)},t.customProgramCacheKey=()=>`mimik`,t.userData.mimik=!0,this.stoffe.push(t),t});t.material=Array.isArray(t.material)?n:n[0]}),this.uebernehmen(0)}get stimmung(){return this.kurz?.s??this.grund}setze(e,t=0){t>0?this.kurz={s:e,t}:(this.grund=e,this.kurz=null),this.ziel=t3[this.stimmung]}dauerhaft(e){e!==this.grund&&(this.grund=e,this.kurz||(this.ziel=t3[e]))}sofort(e){this.setze(e),Object.assign(this.ist,this.ziel),this.blinz=3,this.uebernehmen(0)}schritt(e){if(!this.daten)return;this.kurz&&(this.kurz.t-=e)<=0&&(this.kurz=null,this.ziel=t3[this.grund]);let t=1-Math.exp(-e*s3);for(let e of Object.keys(this.ist))this.ist[e]+=(this.ziel[e]-this.ist[e])*t;this.blinz-=e,this.blinz<-.16&&(this.blinz=2.2+Math.random()*4.5),this.uebernehmen(this.blinz<0?Math.sin(-this.blinz/.16*Math.PI):0)}uebernehmen(e){let t=this.daten,n=this.kraft,r=this.ist,i={...r,oben:r.oben*(1+(n-1)*.3),schraeg:r.schraeg*n,unten:r.unten*(1+(n-1)*.3),winkel:r.winkel*n,innen:r.innen*n,aussen:r.aussen*n},a=+!t.zu;this.u.mLid.value.set((i.oben+(1-i.oben)*e)*a,i.schraeg*(1-e)*a,i.unten*a,0);let o=Math.min(1,Math.max(0,1+i.innen/.15)),s=Math.max(0,1-Math.abs(i.winkel)/.12)*(1-i.maul);this.u.mMund.value.set(i.winkel+(t.ruheWinkel??0)*s+(t.laecheln??0)*Math.min(0,i.winkel/.17),i.mitte,i.breit),this.u.mBraue.value.set(i.innen+(t.streng??0)*o,i.aussen),this.u.mKiefer.value.z=t.kiefer?(1-i.maul)*(1-Math.min(1,this.ruf*1.4)):0,this.u.mRuf.value=t.kiefer?0:this.ruf}freigeben(){for(let e of this.stoffe)e.dispose()}},l3=64;function u3(e,t,n={}){let r=[];e.traverse(e=>{e.isBone&&r.push(e)});let i=r.length;if(i<8)return null;let a=new Map;r.forEach((e,t)=>a.set(e,t));let o=new Int16Array(i).fill(-1),s=r.map(()=>[]);r.forEach((e,t)=>{let n=e.parent;n&&a.has(n)&&(o[t]=a.get(n),s[o[t]].push(t))});let c=r.map((e,t)=>{let n=0;for(let e=o[t];e>=0;e=o[e])n++;return n}),l=r.map(e=>e.quaternion.clone()),u=r.map(e=>e.position.clone()),d=r.map(e=>e.scale.clone());e.updateMatrixWorld(!0);let p=new ar().copy(e.matrixWorld).invert(),m=new ar,h=(e,t)=>t.setFromMatrixPosition(m.multiplyMatrices(p,e.matrixWorld)),g=r.map(e=>h(e,new M)),_=r.map((e,t)=>{let n=new f;return o[t]<0&&e.parent&&(m.multiplyMatrices(p,e.parent.matrixWorld),m.decompose(new M,n,new M)),n}),v=new fr(e),y=v.clipAction(t);y.play();let b=[],x=new f,S=[];for(let n=0;n<l3;n++)v.setTime(t.duration*n/l3),e.updateMatrixWorld(!0),b.push(r.map(e=>h(e,new M))),S.push(r.map(e=>new ar().multiplyMatrices(p,e.matrixWorld)));y.stop(),v.uncacheRoot(e),r.forEach((e,t)=>{e.quaternion.copy(l[t]),e.position.copy(u[t]),e.scale.copy(d[t])}),e.updateMatrixWorld(!0);let C=r.map((e,t)=>t).filter(e=>s[e].length===0);if(C.length<4)return null;let w=e=>Math.min(g[e].y,...b.map(t=>t[e].y)),ee=d3(C.map(e=>[w(e),e]).sort((e,t)=>e[0]-t[0]).map(e=>e[1]),g),T=(e,t)=>{for(;c[e]>c[t];)e=o[e];for(;c[t]>c[e];)t=o[t];for(;e!==t;)if(e=o[e],t=o[t],e<0||t<0)return-1;return e},[E,D,O,k]=ee,A=[[E,D,O,k],[E,O,D,k],[E,k,D,O]],te=A[0],j=-1/0;for(let e of A){let t=T(e[0],e[1]),n=T(e[2],e[3]);if(t<0||n<0)continue;let r=g[e[0]].clone().add(g[e[1]]).multiplyScalar(.5),i=g[e[2]].clone().add(g[e[3]]).multiplyScalar(.5),a=c[t]+c[n]+.01*Math.hypot(r.x-i.x,r.z-i.z);a>j&&(j=a,te=e)}let ne=T(te[0],te[1]),re=T(te[2],te[3]),ie=[te[0],te[1]],ae=[te[2],te[3]],oe=new M(g[re].x-g[ne].x,0,g[re].z-g[ne].z);oe.length()<1e-4&&oe.set((g[ae[0]].x+g[ae[1]].x-g[ie[0]].x-g[ie[1]].x)/2,0,(g[ae[0]].z+g[ae[1]].z-g[ie[0]].z-g[ie[1]].z)/2),oe.normalize();let N=e=>{let t=0;for(let n of e){let e=b.map(e=>e[n].y),r=Math.min(...e),i=Math.max(...e),a=r+Math.max(.004,.15*(i-r));for(let r=0;r<l3;r++){let i=(r+1)%l3;e[r]<=a&&e[i]<=a&&(t+=(b[i][n].x-b[r][n].x)*oe.x+(b[i][n].z-b[r][n].z)*oe.z)}}return t},se=N(ie),ce=N(ae),le=se*ce>0&&Math.min(Math.abs(se),Math.abs(ce))>.25*Math.max(Math.abs(se),Math.abs(ce)),ue=(le?se+ce>0:oe.z>0)?oe.clone().negate():oe.clone();n.umgedreht&&ue.negate();let de=le?`Füße am Boden`:`Annahme „Modell schaut nach −Z“ (Füße uneinig)`,fe=new M(0,1,0),pe=new M().crossVectors(ue,fe).normalize(),me=e=>e.x*ue.x+e.z*ue.z,he=e=>-(e.x*pe.x+e.z*pe.z);me(g[ne])>me(g[re])&&([ne,re]=[re,ne],[ie,ae]=[ae,ie]);let ge=ne,_e=re,et=Math.max(.001,me(g[_e])-me(g[ge])),P=T(ge,_e),tt=[];for(let e=ge;e!==P&&e>=0;e=o[e])tt.push(e);let nt=[];for(let e=_e;e!==P&&e>=0;e=o[e])nt.push(e);let rt=[],it=[];for(let e of tt)rt.push(e),it.push(-1);for(let e of nt.reverse())rt.push(e),it.push(1);let at=new Set([P,...tt,...nt]),ot=new Set;for(let e=P;e>=0;e=o[e])ot.add(e);let st=(e,t)=>{let n=[];for(let r=e;r!==t&&r>=0;r=o[r])n.push(r);return n.reverse()},ct=new Set,lt=(e,t,n,r)=>{let i=st(e,t);i.forEach(e=>ct.add(e));let a=he(g[e].clone().sub(g[t])),o=he(g[r].clone().sub(g[t])),s=a===o?a>0:a>o,c=0;for(let e=1;e<i.length;e++)c+=g[i[e]].distanceTo(g[i[e-1]]);return{name:(n?`v`:`h`)+(s?`l`:`r`),idx:i,vorn:n,links:s,laenge:c,laengs:me(g[i[0]]),beugung:f3(i.map(e=>g[e]),me)}},ut=lt(ae[0],_e,!0,ae[1]),dt=lt(ae[1],_e,!0,ae[0]),ft=lt(ie[0],ge,!1,ie[1]),F=lt(ie[1],ge,!1,ie[0]),pt=ut.links?ut:dt,mt=ut.links?dt:ut,I=ft.links?ft:F,ht=ft.links?F:ft,gt=e=>{let t=[],n=[e];for(;n.length;){let e=n.pop();t.push(e),n.push(...s[e])}return t},_t=[];for(let e=0;e<i;e++){let t=o[e];t<0||at.has(e)||ot.has(e)||ct.has(e)||(at.has(t)||ot.has(t))&&_t.push(e)}let en=e=>{let t=0;for(let n of gt(e))t=Math.max(t,g[n].distanceTo(g[e]));return t},tn=e=>{let t=[e],n=e;for(;s[n].length;){let e=s[n][0],r=-1;for(let t of s[n]){let i=en(t)+g[t].distanceTo(g[n]);i>r&&(r=i,e=t)}n=e,t.push(n)}return t},L=-1,nn=.1*et,R=-1,z=.1*et;for(let e of _t){let t=gt(e),n=Math.max(...t.map(e=>me(g[e])-me(g[_e])));n>nn&&(nn=n,L=e)}for(let e of _t){if(e===L)continue;let t=gt(e),n=Math.max(...t.map(e=>me(g[ge])-me(g[e])));n>z&&(z=n,R=e)}let rn=[],an=-1,on=[];if(L>=0){let e=[L],t=L;for(;;){let n=s[t];if(!n.length)break;if(n.length>=2){let e=[];for(let r=0;r<n.length;r++)for(let i=r+1;i<n.length;i++){let a=n[r],o=n[i],s=he(g[a].clone().sub(g[t])),c=he(g[o].clone().sub(g[t])),l=g[a].y>g[t].y&&g[o].y>g[t].y,u=Math.min(Math.abs(s),Math.abs(c))>.02*et;s*c<0&&l&&u&&Math.abs(g[a].y-g[o].y)<.15*et&&e.push([a,o])}if(e.length){for(let t of e[0])on.push(tn(t));an=t;break}}let r=n[0],i=-1;for(let e of n){let n=en(e)+g[e].distanceTo(g[t]);n>i&&(i=n,r=e)}t=r,e.push(t)}an<0&&(an=e.length>=2?e[e.length-2]:e[0]),rn=e.slice(0,e.indexOf(an))}let sn=n.kopf?a.get(n.kopf)??-1:-1;if(sn>=0){let e=[];for(let t=sn;t>=0&&!at.has(t)&&!ot.has(t);t=o[t])e.unshift(t);e.length&&!e.includes(an)&&(an=sn,rn=e.slice(0,-1),on.length=0,e[0]===R&&(R=-1))}let cn=R>=0?tn(R):[],ln=r.map(()=>new f(0,0,0,0));{let e=new M,t=new M,n=r.map(()=>new f);for(let r=0;r<l3;r++)for(let a=0;a<i;a++){S[r][a].decompose(e,x,t),r===0&&n[a].copy(x);let i=n[a].dot(x)<0?-1:1,o=ln[a];o.set(o.x+x.x*i,o.y+x.y*i,o.z+x.z*i,o.w+x.w*i)}for(let e of ln)e.normalize()}let un=o.indexOf(-1),{abdruck:dn,aufsetzen:fn}=p3(b,[pt,mt],[I,ht],ue),pn=[pt,mt,I,ht].map(e=>e.idx[e.idx.length-1]),mn=new Float32Array(l3);for(let e=0;e<l3;e++)mn[e]=Math.min(...pn.map(t=>b[e][t].y));let hn=e=>r[e]?.name??`–`,B=[`vorn (Modell) ${ue.toArray().map(e=>e.toFixed(2)).join(` `)} nach ${de} · Becken ${hn(ge)} · Schulter ${hn(_e)} · Rumpf ${et.toFixed(3)}`,`Wirbelsäule (gebogen): ${rt.map((e,t)=>`${hn(e)}${it[t]>0?``:`(hinten)`}`).join(` → `)}`,`Hals: ${rn.map(hn).join(` → `)||`–`} · Kopf: ${hn(an)}`,`Ohren: ${on.length?on.map(e=>e.map(hn).join(`→`)).join(` | `):`keine erkannt`}`,`Rute: ${cn.map(hn).join(` → `)||`–`}`,...[pt,mt,I,ht].map(e=>`Bein ${e.name}: ${e.idx.map(hn).join(` → `)} (Länge ${e.laenge.toFixed(3)}, Beugung bis ${e.beugung.verkuerzung[e.beugung.schritte-1].toFixed(3)})`),`Laufschleife: Abdruck hinten bei Phase ${dn.toFixed(3)}, Aufsetzen vorn bei ${fn.toFixed(3)}`];return{knochen:r,eltern:o,basis:_,ruhe:l,ruhePos:u,vorn:ue,rechts:pe,oben:fe,wirbel:rt,wirbelVorz:it,hals:rn,kopf:an,ohren:on,rute:cn,beine:{vl:pt,vr:mt,hl:I,hr:ht},rumpf:et,abdruck:dn,aufsetzen:fn,mittel:ln,wurzel:un,pfoten:pn,pfotenTief:mn,bericht:B}}function d3(e,t){let n=e.slice(0,4),r=e=>{let n=-1/0;for(let[r,i,a,o]of[[0,1,2,3],[0,2,1,3],[0,3,1,2]]){let s=t[e[r]].clone().add(t[e[i]]).multiplyScalar(.5),c=t[e[a]].clone().add(t[e[o]]).multiplyScalar(.5).clone().sub(s).setY(0),l=c.length();if(l<1e-4)continue;c.divideScalar(l);let u=t[e[r]].clone().sub(t[e[i]]).setY(0),d=t[e[a]].clone().sub(t[e[o]]).setY(0),f=Math.abs(u.dot(c)),p=Math.abs(d.dot(c)),m=Math.sqrt(Math.max(0,u.lengthSq()-f*f)),h=Math.sqrt(Math.max(0,d.lengthSq()-p*p)),g=e.map(e=>t[e].y);n=Math.max(n,1-(f+p+Math.abs(m-h)+2*(Math.max(...g)-Math.min(...g)))/l-(Math.min(m,h)<.08*l))}return n};if(r(n)>0)return n;let i=Math.min(7,e.length),a=n,o=r(n);for(let t=0;t<i;t++)for(let n=t+1;n<i;n++)for(let s=n+1;s<i;s++)for(let c=s+1;c<i;c++){let i=[e[t],e[n],e[s],e[c]],l=r(i);l>o&&(o=l,a=i)}return a}function f3(e,t){let n=e.length,r=-.3,i=[];for(let r=0;r<n-1;r++)i.push({x:t(e[r+1])-t(e[r]),y:e[r+1].y-e[r].y});let a=i.map(e=>Math.hypot(e.x,e.y)),o=Math.max(...a,1e-6),s=new Float32Array(n),c=-1;for(let e=1;e<n-1;e++){let t=i[e-1],n=i[e],r=a[e-1],l=a[e];if(r<.25*o||l<.25*o){s[e]=0;continue}let u=(t.x*n.y-t.y*n.x)/(r*l),d=Math.abs(u)<Math.sin(6*Math.PI/180)?-c:Math.sign(u);s[e]=d,c=d}let l=new Float32Array(31*n),u=new Float32Array(31),d=i.reduce((e,t)=>e+t.x,0),f=i.reduce((e,t)=>e+t.y,0),p=(e,t)=>{let r=e,a=0,o=0;for(let e=0;e<n-1;e++){e>0&&(r+=s[e]*t);let n=Math.cos(r),c=Math.sin(r);a+=i[e].x*n-i[e].y*c,o+=i[e].x*c+i[e].y*n}return{x:a,y:o}};for(let e=0;e<31;e++){let t=r+1.5*e/30,i=-1.6,a=1.6,o=e=>p(e,t).x-d,c=o(i);for(let e=0;e<40;e++){let e=(i+a)/2,t=o(e);Math.sign(t)===Math.sign(c)?(i=e,c=t):a=e}let m=(i+a)/2;l[e*n]=m;for(let r=1;r<n-1;r++)l[e*n+r]=s[r]*t;u[e]=p(m,t).y-f}return{kMin:r,kMax:1.2,schritte:31,winkel:l,verkuerzung:u,vorz:s}}function p3(e,t,n,r){let i=e=>e.x*r.x+e.z*r.z,a=e=>e.idx[e.idx.length-1],o=t=>{let n=a(t),r=e.map(e=>e[n].y),i=Math.min(...r)+Math.max(.006,.06*t.laenge);return r.map(e=>e<=i)},s=t.map(o),c=n.map(o),l=e=>s.some(t=>t[e%l3]),u=e=>c.some(t=>t[e%l3]),d=r=>{let o=e[r%l3];return t.reduce((e,t)=>e+i(o[a(t)]),0)/t.length-n.reduce((e,t)=>e+i(o[a(t)]),0)/n.length},f=-1;for(let e=0;e<l3;e++)l(e)&&!l(e+1)&&(f=e+1);if(f<0)return{abdruck:.85,aufsetzen:.12};let p=-1/0,m={abdruck:.85,aufsetzen:.12};for(let e=f;e<f+l3;){if(l(e)){e++;continue}let t=e;for(;!l(t)&&t<e+l3;)t++;let n=e;for(let r=e;r<t;r++)u(r)&&(n=r+1);let r=0,i=0;for(let e=n;e<t;e++)r+=d(e),i++;let a=i?r/i:d(e)-1;a>p&&t>e&&(p=a,m={abdruck:(i?n:e)%l3/l3,aufsetzen:t%l3/l3}),e=t}return m}var m3=(e,t,n)=>e+(t-e)*n,h3={nick:[11,.6],roll:[11,.62],gier:[11,.7],hoch:[17,.42],beuge:[11,.65],vor:[12,.65],kGier:[12,.72],kNick:[12,.62],kRoll:[12,.62],lenk:[17,.75],pL:[13,.68],pLx:[13,.68],pLy:[13,.62],pLz:[13,.68],pR:[13,.68],pRx:[13,.68],pRy:[13,.62],pRz:[13,.68],ohr:[15,.32],ohrBreit:[15,.38],rNick:[9,.45],rGier:[9,.4]},g3=class{gruppe=new te;mimik;masse;rad={mitte:new M,r:.2,neigung:.5};bau={schulterHoehe:0,breite:0,kopfHoehe:0,beckenBreite:0};ist={...at};tempo={...at};bericht;sk;szene;s;n;G=[];P=[];D=[];R=[];H=[];fest=[];vorneK;hintenK;ohren=[];ruteLage;mEltern=new ar;mElternInv=new ar;becken=new M;zusatz=new Map;zeit=Math.random()*10;a=new f;b=new f;v=new M;w=new M;ziel=new M;achse=new M;kl=Array.from({length:12},()=>new M);constructor(e,t,r,i){this.masse=r;let a=this.szene=n(e);a.traverse(e=>{let t=e;if(t.isMesh&&(t.castShadow=!i,t.receiveShadow=!0,t.frustumCulled=!1,r.farbton))for(let e of[].concat(t.material))e.color?.set(r.farbton)}),this.mimik=new c3(a,r.modell,1.5);let o=o3(a,r.modell),s=u3(a,t.find(e=>e.name===`run`)??t[0],{kopf:o,umgedreht:!!r.umgedreht});if(!s)throw Error(`Skelett von ${r.modell} nicht erkannt`);this.sk=s,_4(a,s),i&&this.baueEinfach(i);let c=o?s.knochen.indexOf(o):-1;if(c>=0&&c!==s.kopf){let e=[];for(let t=c;t>=0&&!s.wirbel.includes(t)&&t!==s.wurzel;t=s.eltern[t])e.unshift(t);e.includes(s.kopf)&&(s.hals=e.slice(0,-1),s.kopf=c)}a.updateMatrixWorld(!0);let l=new ia().setFromObject(a,!0);this.s=r.hoehe/(l.max.y-l.min.y);let u=this.n=s.knochen.length;for(let e=0;e<u;e++)this.G.push(s.knochen[e].getWorldQuaternion(new f)),this.P.push(s.knochen[e].getWorldPosition(new M)),this.D.push(new f),this.R.push(new M),this.H.push(new f),this.fest.push(!1);let d=s.knochen[s.wurzel].parent;d&&this.mEltern.copy(d.matrixWorld),this.mElternInv.copy(this.mEltern).invert();let{vl:p,vr:m,hl:h,hr:g}=s.beine;this.vorneK=[this.baueKette(p,m),this.baueKette(m,p)],this.hintenK=[this.baueKette(h,g),this.baueKette(g,h)],this.becken.copy(this.P[this.hintenK[0].idx[0]]).add(this.P[this.hintenK[1].idx[0]]).multiplyScalar(.5),this.findeOhren(),this.ruteLage=s.rute.map(()=>({g:0,n:0,vg:0,vn:0}));let _=new te;_.add(a),_.scale.setScalar(this.s),_.rotation.y=-Math.atan2(s.vorn.x,s.vorn.z),this.gruppe.add(_),this.stelle();let v=this.sitz(this.v.copy(this.R[this.vorneK[0].idx[0]]).add(this.R[this.vorneK[1].idx[0]]).multiplyScalar(.5),new M),y=this.kettenMass(this.vorneK[0])*this.s;this.rad.mitte.set(0,v.y+(r.radHoch??-.12)*y,v.z+(r.radVor??.74)*y),this.rad.r=Math.min(.2,(r.radGroesse??.3)*y);let b=this.sitz(this.R[this.vorneK[0].idx[0]],new M),x=this.sitz(this.R[s.kopf],new M);this.bau.schulterHoehe=v.y,this.bau.breite=Math.abs(b.x)*2,this.bau.kopfHoehe=x.y,this.bau.beckenBreite=Math.abs(this.sitz(this.R[this.hintenK[0].idx[0]],new M).x)*2,this.stelle(),this.bericht=[...s.bericht,`Ohren (eigene Suche): ${this.ohren.map(e=>e.kette.map(e=>s.knochen[e].name).join(`→`)).join(` | `)||`keine`}`]}nahT=[];fernT=[];schattenT=[];baueEinfach(e){let t=[];this.szene.traverse(e=>{e.isSkinnedMesh?t.push(e):e.isMesh&&this.nahT.push(e)});let n=t[0];if(!n)return;this.nahT.push(...t);let r=e=>{let t=new fn;for(let[e,r]of Object.entries(n.geometry.attributes))t.setAttribute(e,r);t.setIndex(new _r(e,1)),t.boundingSphere=n.geometry.boundingSphere,t.boundingBox=n.geometry.boundingBox;let r=new pe(t,n.material);return r.bindMode=n.bindMode,r.bind(n.skeleton,n.bindMatrix),r.position.copy(n.position),r.quaternion.copy(n.quaternion),r.scale.copy(n.scale),r.frustumCulled=!1,r.receiveShadow=!0,r},i=r(e.fern),a=pr(r(e.schatten));i.visible=!1,n.parent.add(i,a),this.fernT.push(i),this.schattenT.push(a)}stufe(e,t){for(let t of this.nahT)t.visible=e||!this.fernT.length;for(let t of this.fernT)t.visible=!e;for(let e of this.schattenT)e.userData.schatten=t}baueKette(e,t){let n=e=>this.P[e],r=0,i=this.v.copy(n(e.idx[1])).sub(n(e.idx[0]));e.idx.length>=5&&Math.hypot(i.x,i.z)>Math.abs(i.y)&&(e.idx.length>t.idx.length||n(e.idx[0]).distanceTo(n(t.idx[0]))<.1*e.laenge)&&(r=1);let a=e.idx.slice(r),o=a.length,s=o>=4?o-2:o-1,c=a.slice(0,s+1).map((t,n)=>n>0&&n<s?e.beugung.vorz[n+r]:0);return!c.some(e=>e!==0)&&s>=2&&(c[1]=e.vorn?1:-1),s>=3&&(c[s-1]*=.35),{bein:e,idx:a.slice(0,s+1),fuss:a.slice(s),vorz:c}}kettenMass(e){let t=0;for(let n=1;n<e.idx.length;n++)t+=this.P[e.idx[n]].distanceTo(this.P[e.idx[n-1]]);return t}findeOhren(){let{sk:e,P:t}=this,n=this.n,r=Array.from({length:n},()=>[]);for(let t=0;t<n;t++)e.eltern[t]>=0&&r[e.eltern[t]].push(t);let i=t[e.kopf],a=(n,o)=>{let s=[...o,n];if(r[n].length===0){let r=this.v.copy(t[n]).sub(i),a=-(r.x*e.rechts.x+r.z*e.rechts.z),o=r.dot(e.vorn);Math.abs(a)>.035&&o<.09&&r.y>-.12&&this.ohren.push({kette:s,links:a>0})}else for(let e of r[n])a(e,s)};for(let t of r[e.kopf])a(t,[]);for(let e of[!0,!1]){let n=this.ohren.filter(t=>t.links===e).sort((e,n)=>t[n.kette.at(-1)].distanceTo(i)-t[e.kette.at(-1)].distanceTo(i));for(let e of n.slice(1))this.ohren.splice(this.ohren.indexOf(e),1)}}sitz(e,t){let{vorn:n,rechts:r}=this.sk,i=this.w.copy(e).sub(this.becken);return t.set(-(i.x*r.x+i.z*r.z)*this.s,i.y*this.s,(i.x*n.x+i.z*n.z)*this.s)}modell(e,t,n,r){let{vorn:i,rechts:a}=this.sk;return r.copy(this.becken).addScaledVector(a,-e/this.s).addScaledVector(i,n/this.s).setY(this.becken.y+t/this.s)}dreh(e,t,n){if(Math.abs(n)<1e-6)return;let r=this.zusatz.get(e);r||this.zusatz.set(e,r=new f),r.multiply(this.a.setFromAxisAngle(t,n))}verteile(e){let{eltern:t}=this.sk;for(let n=0;n<this.n;n++){let r=t[n],i=this.zusatz.get(n);r<0?(i?this.D[n].copy(i):this.D[n].identity(),this.R[n].copy(this.P[n]),e&&this.R[n].add(e)):(this.fest[n]||(this.D[n].copy(this.D[r]),i&&this.D[n].multiply(i)),this.R[n].copy(this.P[n]).sub(this.P[r]).applyQuaternion(this.D[r]).add(this.R[r]))}}sofort(e){for(let t of as)this.ist[t]=e[t]??0,this.tempo[t]=0}schritt(e,t,n,r){let i=Math.min(.05,e);this.zeit+=i;let a=Math.max(1,Math.ceil(i/.008)),o=i/a;for(let e of as){let[n,r]=h3[e],i=this.ist[e],s=this.tempo[e],c=t[e];for(let e=0;e<a;e++)s+=(n*n*(c-i)-2*r*n*s)*o,i+=s*o;this.ist[e]=i,this.tempo[e]=s}let s=this.ist.rGier-r*.9,c=this.ist.rNick,l=this.ruteLage.length;for(let e=0;e<l;e++){let t=this.ruteLage[e],r=13-e/Math.max(1,l)*4.5,i=Math.sin(this.zeit*(6+9*n)-e*.9)*(.05+.16*n),u=Math.sin(this.zeit*(4.3+7*n)-e*.8+1)*(.03+.1*n);for(let e=0;e<a;e++)t.vg+=(r*r*(s+i-t.g)-.72*r*t.vg)*o,t.g+=t.vg*o,t.vn+=(r*r*(c+u-t.n)-.8*r*t.vn)*o,t.n+=t.vn*o;s=t.g,c=t.n}this.stelle(n),this.mimik.schritt(i)}stelle(e=0){let{sk:t}=this,{oben:n,rechts:r,vorn:i}=t,a=this.ist,o=Math.PI/180;this.zusatz.clear(),this.fest.fill(!1);let s=this.masse.sitz*o,c=t.wurzel,l=t.wirbel.length,u=t.wirbel.filter((e,n)=>t.wirbelVorz[n]>0),d=t.wirbel.filter((e,n)=>t.wirbelVorz[n]<0);this.dreh(c,n,a.gier*.4),this.dreh(c,i,a.roll*.6),this.dreh(c,r,s+a.nick);for(let e of u)this.dreh(e,n,-a.roll*.4/u.length),this.dreh(e,i,a.gier*-.6/u.length),this.dreh(e,r,a.beuge/u.length);if(!u.length)for(let e of d)this.dreh(e,r,-a.beuge/l);this.verteile();let p=new f().setFromAxisAngle(n,a.kGier).multiply(this.a.setFromAxisAngle(r,a.kNick)).multiply(this.b.setFromAxisAngle(i,a.kRoll)),m=t.hals.length?t.eltern[t.hals[0]]:t.eltern[t.kopf],h=m>=0?this.D[m].clone():new f,g=t.hals.length,_=this.masse.hals??.75;t.hals.forEach((e,t)=>{this.D[e].copy(h).slerp(p,_*(t+1)/g),this.fest[e]=!0}),this.D[t.kopf].copy(h).slerp(p,1),this.fest[t.kopf]=!0;for(let t of this.ohren){let n=t.links?1:-1,o=Math.sin(this.zeit*(17+9*e)+(t.links?0:1.7))*.13*e*e;t.kette.forEach((e,s)=>{let c=(.55+.45*s)/t.kette.length;this.dreh(e,r,(a.ohr+o*(s+1))*c),this.dreh(e,i,-n*a.ohrBreit*c)})}let v=(this.masse.rute??0)*o;t.rute.forEach((e,i)=>{let o=this.ruteLage[i],c=1/Math.max(3,t.rute.length);i===0&&this.dreh(e,r,-(s+a.nick)*.85+v),this.dreh(e,n,o.g*c*1.6),this.dreh(e,r,o.n*c*1.6)}),this.verteile();let y=new M().copy(this.R[this.hintenK[0].idx[0]]).add(this.R[this.hintenK[1].idx[0]]).multiplyScalar(-.5).add(this.becken);y.addScaledVector(n,a.hoch/this.s).addScaledVector(i,a.vor/this.s);for(let e of this.R)e.add(y);for(let e of this.hintenK){let t=this.kettenMass(e)*this.s,n=e.bein.links?1:-1,r=this.sitz(this.R[e.idx[0]],this.v);this.modell(r.x*1.15+n*.02,r.y-(this.masse.fusstief??.33)*t-Math.min(0,a.hoch)*.8,r.z+.55*t,this.ziel),this.loese(e,.35)}let{mitte:b,r:x,neigung:S}=this.rad;for(let e of this.vorneK){let t=e.bein.links,n=t?1:-1,r=a.lenk,i=this.masse.stange,o=Math.cos(i?r*.5:r)*n*x,s=i?0:Math.sin(r)*n*x,c=i?Math.sin(r*.5)*n*x:0,l=t?a.pL:a.pR,u=m3(b.x+o,t?a.pLx:a.pRx,l),d=m3(b.y+s*Math.cos(S)+(this.masse.griff?.[0]??.05)*this.masse.hoehe,t?a.pLy:a.pRy,l),f=m3(b.z+c+s*Math.sin(S)-(this.masse.griff?.[1]??.03)*this.masse.hoehe,t?a.pLz:a.pRz,l);this.modell(u,d,f,this.ziel),this.loese(e,m3(.15,.9,l),i?0:r*(1-l))}this.verteile(y);let C=t.knochen;for(let e=0;e<this.n;e++){let n=t.eltern[e];this.H[e].copy(this.D[e]).multiply(this.G[e]),n<0?C[e].quaternion.copy(this.a.copy(t.basis[e]).invert()).multiply(this.H[e]).normalize():C[e].quaternion.copy(this.a.copy(this.H[n]).invert()).multiply(this.H[e]).normalize()}C[c].position.copy(this.R[c]).applyMatrix4(this.mElternInv),this.szene.position.copy(this.becken).negate()}loese(e,t,n=0){let{R:r,D:i}=this,{rechts:a,vorn:o}=this.sk,s=e.idx.length,c=e.idx[s-1],l=r[e.idx[0]],u=this.ziel.distanceTo(l),d=this.a.copy(i[this.sk.eltern[e.idx[0]]]).clone();this.achse.copy(a).applyQuaternion(d);let p=t=>{this.kl[0].copy(l);let n=0;for(let i=1;i<s;i++)n+=e.vorz[i-1]*t,this.kl[i].copy(r[e.idx[i]]).sub(r[e.idx[i-1]]).applyAxisAngle(this.achse,n).add(this.kl[i-1]);return this.kl[s-1].distanceTo(l)},m=-.8,h=.8;for(let e=0;e<12;e++){let e=(h-m)/3;p(m+e)<p(h-e)?m+=e:h-=e}let g=(m+h)/2,_=p(g),v=.04,y=u/_,b=_*(y>.96?1-v*Math.exp((.96-y)/v):y);m=g,h=2.1;for(let e=0;e<14;e++){let e=(m+h)/2;p(e)>b?m=e:h=e}let x=(m+h)/2;p(x);let S=this.v.copy(this.kl[s-1]).sub(l).normalize(),C=new f().setFromUnitVectors(S,this.w.copy(this.ziel).sub(l).normalize()),w=0;for(let t=0;t<s-1;t++)w+=e.vorz[t]*x,i[e.idx[t]].setFromAxisAngle(this.achse,w).multiply(d).premultiply(C),this.fest[e.idx[t]]=!0;let ee=i[c];ee.identity().slerp(i[e.idx[s-2]],t),n&&ee.premultiply(this.b.setFromAxisAngle(o,-n*.7)),this.fest[c]=!0;for(let t=1;t<e.fuss.length;t++)i[e.fuss[t]].copy(ee),this.fest[e.fuss[t]]=!0}kopfLage(e){return this.sitz(this.R[this.sk.kopf],e)}freigeben(){this.mimik.freigeben()}},_3=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function e6(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r;i=i*i*(3-2*i),a=a*a*(3-2*a);let o=_3(n,r),s=_3(n+1,r),c=_3(n,r+1),l=_3(n+1,r+1);return o+(s-o)*i+(c-o)*a+(o-s-c+l)*i*a}var t6=(e,t,n=4)=>{let r=0,i=.5,a=0;for(let o=0;o<n;o++)r+=i*e6(e,t),a+=i,i*=.5,e=e*2.03+17.1,t=t*2.03+9.7;return r/a},n6=class e{st;art;px=[];pz=[];py=[];pr=[];constructor(e,t){this.st=e,this.art=t;let n=e.haupt;for(let t=0;t<n.n;t+=3)this.px.push(n.x[t]),this.pz.push(n.z[t]),this.py.push(n.y[t]),this.pr.push(n.halb[t]+e.rand);let r=e.ast;this.dach=t===`basar`,this.nh=this.px.length;for(let t=0;t<r.n;t+=3)this.px.push(r.x[t]),this.pz.push(r.z[t]),this.py.push(r.y[t]),this.pr.push(e.plan.abkuerzung.halb);if(e.plan.bach){let t=e.punkt(e.plan.bach.bei*e.laenge,0);this.bach={x:t.x,z:t.z,w:t.w,y:t.y-2.5}}}dach;nh;static land(e,t){return Math.min(40-e,137-(.6*e-.8*t))+(t6(e*.02+3,t*.02+5,3)-.5)*20}bach=null;bachOrt(e){let t=this.bach,n=-this.bogen(e),r=Math.cos(t.w),i=Math.sin(t.w);return{x:t.x+r*e+i*n,z:t.z-i*e+r*n}}bogen(e){return(7*Math.sin(e*.045)+3*Math.sin(e*.11))*H(12,40,Math.abs(e))}bachAb(e,t){let n=this.bach;if(!n)return 99;let r=e-n.x,i=t-n.z,a=r*Math.cos(n.w)-i*Math.sin(n.w),o=r*Math.sin(n.w)+i*Math.cos(n.w);return Math.abs(o+this.bogen(a))+Math.max(0,Math.abs(a)-125)*.5}nah(e,t){let n=1e9,r=0,i=0;for(let a=0;a<this.px.length;a++){let o=e-this.px[a],s=t-this.pz[a],c=o*o+s*s,l=Math.sqrt(c)-this.pr[a];if(l<n&&(n=l),this.dach&&a>=this.nh)continue;let u=1/(c*c+1);r+=u,i+=u*this.py[a]}return{d:n,y:i/r}}hoehe(t,n,r=!1){let i=this.nah(t,n),a=this.st,o=i.d,s=i.y;if(o<16){let e=a.naechste(a.haupt,t,n),r=Math.abs(e.q)-a.mische(a.haupt,a.haupt.halb,e.s)-a.rand,i=a.naechste(a.ast,t,n),o=Math.sqrt(i.d2)-a.plan.abkuerzung.halb;s+=(a.hoeheHaupt(e.s,e.q)-s)*(1-H(2,16,r))*(this.dach?1:H(-3,3,o-Math.max(0,r)))}if(this.art===`dorf`)s+=(t6(t*.018,n*.018)-.45)*9*H(6,60,o)+H(45,170,o)*(6+22*t6(t*.009+5,n*.009,3));else if(this.art===`wald`){if(s+=(t6(t*.022+9,n*.022)-.45)*9*H(4,40,o)+H(35,170,o)*(14+34*t6(t*.008+2,n*.008+7,3)),o>.5&&o<60){let e=a.naechste(a.haupt,t,n),r=e.s/a.laenge,i=H(.68,.705,r)*(1-H(.79,.82,r)),c=H(.33,.36,r)*(1-H(.43,.46,r))*(e.q>0);s+=Math.max(i,c)*H(1.2,8,o)*(7+3*e6(t*.12,n*.12))*(1-H(30,60,o))}}else if(this.art===`basar`)s+=(t6(t*.02,n*.02)-.45)*3*H(14,60,o)+H(70,190,o)*(4+30*t6(t*.008+1,n*.008+4,3));else if(this.art===`kueste`){let r=e.land(t,n);if(s+=((t6(t*.02+4,n*.02+1)-.42)*8*H(5,45,o)+H(45,190,o)*(6+38*t6(t*.008+6,n*.008+2,3)))*H(10,60,r),o>0&&o<90){let e=a.naechste(a.haupt,t,n).s/a.laenge,r=H(.728,.745,e)*(1-H(.802,.818,e));s+=r*(H(1.4,5.5,o)*9.4+H(8,40,o)*7)*(1-H(45,90,o))}let c=-4+3*H(-14,4,r),l=1-H(2,16+i.y*1.1,r),u=H(1.2,5,o);s+=(Math.min(s,c+Math.max(0,r+8)*.12)-s)*Math.max(l*u,1-H(-6,2,r));for(let e of a.abgrund){let r=a.naechste(a.haupt,t,n),i=r.q*e.seite;if(i<=0||i>90)continue;let o=Math.min(H(e.von-3,e.von+10,r.s),1-H(e.bis-10,e.bis+3,r.s)),c=a.mische(a.haupt,a.haupt.halb,r.s),l=H(c+.9,c+6.5,i);s+=(Math.min(s,-1.2-i*.05)-s)*l*o}}else{let e=t6(t*.016+3,n*.016+8,4),r=H(.5,.545,e)*5.5+H(.585,.62,e)*6+H(.66,.69,e)*7,c=Math.abs(e6(t*.05,n*.05)-.5)*2;if(s+=(r-1.5+(c-.6)*1.8)*H(9,34,o)+(t6(t*.05,n*.05,3)-.5)*2.4*H(3,16,o),a.abgrund.length){let e=a.naechste(a.haupt,t,n);for(let r of a.abgrund){let o=e.q*r.seite;if(o<=0)continue;let c=Math.min(H(r.von-3,r.von+12,e.s),1-H(r.bis-12,r.bis+3,e.s)),l=a.mische(a.haupt,a.haupt.halb,e.s),u=H(l+.9,l+6,o)*(1-H(75,130,o)),d=30+5*e6(t*.09,n*.09);s=_i.lerp(s,i.y-d,u*c)}}}if(this.bach){let e=this.bachAb(t,n);e<13&&(s=Math.min(s,_i.lerp(this.bach.y-1.1,s,H(2.4,11,e))))}return r&&(s-=.75*(1-H(.6,3.4,o))),s}},r6=`
varying vec3 vWelt; varying vec4 vBahn; varying vec2 vExtra;
uniform sampler2D tStrasse, tSeite, tErde, tStrasseN, tErdeN;
uniform vec3 fGras1, fGras2, fErde1, fErde2, fStrasse, fRand1, fRand2;
uniform float uWueste, uLaenge, uGrund, uAst; uniform vec4 uStueck[7];
float inStueck(float s, vec4 a, float r){ float d = a.x <= a.y ? min(s - a.x, a.y - s) : max(s - a.x, a.y - s); return smoothstep(-a.w, a.w, d + r); }
float bh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float bn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(bh(i),bh(i+vec2(1,0)),f.x), mix(bh(i+vec2(0,1)),bh(i+vec2(1,1)),f.x), f.y); }
float bf(vec2 p){ return bn(p)*0.5 + bn(p*2.1+7.3)*0.3 + bn(p*4.3+1.9)*0.2; }
vec3 zwei(sampler2D t, vec2 u){ vec2 v = mat2(0.8,-0.6,0.6,0.8) * u * 0.37 + 0.31; return mix(texture2D(t,u).rgb, texture2D(t,v).rgb, 0.45); }
float lum(vec3 c){ return dot(c, vec3(0.3,0.59,0.11)); }
vec2 kiesel(vec2 p){ vec2 i = floor(p), f = fract(p); float m = 9.0, id = 0.0; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(float(x), float(y)); vec2 o = vec2(bh(i + g), bh(i + g + 17.3)) * 0.8 + 0.1; float d = length(g + o - f); if (d < m) { m = d; id = bh(i + g + 4.4); } } return vec2(m, id); }
float gRau; vec3 gNorm;
`,i6=`
{
  vec2 w = vWelt.xz;
  float gross = bf(w * 0.035), mittel = bf(w * 0.16), fein = bn(w * 1.3);
  vec3 g = zwei(tSeite, w * 0.21), e = zwei(tErde, w * 0.19);
  vec3 gras = mix(fGras1, fGras2, smoothstep(0.3, 0.7, gross + (mittel-0.5)*0.5)) * (0.45 + 3.6 * lum(g)) ;
  vec3 erde = mix(fErde1, fErde2, smoothstep(0.3, 0.72, mittel)) * (0.5 + 3.0 * lum(e));
  float steil = 1.0 - normalize(cross(dFdx(vWelt), dFdy(vWelt))).y * sign(normalize(cross(dFdx(vWelt), dFdy(vWelt))).y);
  vec3 c; float nk = 0.8; gRau = 0.94;
  float art = vBahn.w;            // 0 Gelände, 1 Hauptbahn, 2 Abkürzung
  float aq = abs(vBahn.x), halb = vBahn.z;
  float franse = (bn(w * 2.3) - 0.5) * 0.5 + (bn(w * 0.7) - 0.5) * 0.7;
  float lichtfleck = 1.0;
  if (uGrund > 1.5 && uGrund < 2.5) {
    // Waldboden: Nadeln, Laub, Moospolster, dazwischen helle Flecken, wo die Sonne durchkommt
    float nadel = bn(vec2(w.x * 11.0 + w.y * 4.0, w.y * 2.2)) * 0.5 + bn(vec2(w.x * 2.4, w.y * 12.0 - w.x * 5.0)) * 0.5;
    vec3 streu = erde * (0.72 + 0.55 * nadel); vec2 bl = kiesel(w * 3.1); streu = mix(streu, mix(vec3(0.62,0.33,0.10), vec3(0.80,0.58,0.20), bl.y), (1.0 - smoothstep(0.14, 0.2, bl.x)) * step(0.62, bl.y) * 0.8);
    float moos = smoothstep(0.42, 0.62, gross * 0.5 + mittel * 0.5 + (fein - 0.5) * 0.18);
    c = mix(streu, gras * vec3(0.92, 1.02, 0.8), moos * (art > 0.5 ? smoothstep(-0.2, 1.4, aq - halb) : 1.0));
    c = mix(c, vec3(0.42, 0.40, 0.35) * (0.6 + 1.6 * lum(e)), smoothstep(0.34, 0.55, steil));
    c = mix(c, vec3(0.30, 0.42, 0.18), smoothstep(0.34, 0.55, steil) * smoothstep(0.45, 0.65, bn(w * 0.7 + vWelt.y)) * 0.7);
    lichtfleck = mix(0.70, 1.42, smoothstep(0.50, 0.70, bn(w * 0.21 + 3.0) * 0.6 + bn(w * 0.55 + 8.0) * 0.4));
  } else if (uGrund > 2.5 && uGrund < 3.5) {
    // Stadt: unregelmäßige Steinplatten, nach außen hin trockenes Land
    vec2 pz = w / vec2(1.05, 0.78); pz.x += 0.5 * mod(floor(pz.y), 2.0); vec2 pi = floor(pz), pf = abs(fract(pz) - 0.5);
    float fu = 1.0 - smoothstep(0.445, 0.49, max(pf.x, pf.y) + (fein - 0.5) * 0.03);
    vec3 pl = mix(vec3(0.58, 0.48, 0.37), vec3(0.78, 0.67, 0.52), bh(pi)) * (0.74 + 0.9 * lum(e)); pl = mix(pl, vec3(0.66, 0.42, 0.32), step(0.88, bh(pi + 2.0)) * 0.5);
    pl = mix(vec3(0.36, 0.30, 0.22), pl, fu);
    float land = art > 0.5 ? 0.0 : smoothstep(38.0, 60.0, vExtra.x + (gross - 0.5) * 24.0);
    vec3 hang = mix(gras, erde, smoothstep(0.42, 0.62, mittel * 0.6 + gross * 0.4)); c = mix(mix(pl, erde, smoothstep(0.6, 0.8, mittel) * 0.35), hang, land);
  } else if (uGrund > 3.5) {
    // Küste: Trockengras, rötliche Erde, heller Kalkfels, unten Sand
    float kahl = smoothstep(0.50, 0.68, mittel * 0.55 + gross * 0.45 + (fein - 0.5) * 0.2);
    if (art > 0.5) kahl = max(kahl, 1.0 - smoothstep(0.2, 2.1, aq - halb + franse * 1.3));
    c = mix(gras, erde, kahl);
    float h = vWelt.y + (bn(w * 0.1) - 0.5) * 1.4; vec3 fels = mix(vec3(0.66,0.47,0.29), vec3(0.88,0.72,0.50), smoothstep(0.3, 0.7, bn(vec2(h * 0.9, w.x * 0.12)))) * (0.62 + 1.7 * lum(e));
    c = mix(c, fels, smoothstep(0.16, 0.36, steil + (fein - 0.5) * 0.08));
    vec3 sand = mix(vec3(0.88,0.74,0.52), vec3(0.96,0.86,0.66), mittel) * (0.86 + 0.5 * lum(e)); sand *= 1.0 - 0.10 * smoothstep(0.4, 0.6, sin((w.x + bn(w * 0.3) * 6.0) * 2.4) * 0.5 + 0.5);
    c = mix(sand, c, smoothstep(1.3, 2.2, vWelt.y + (mittel - 0.5) * 1.2)); c *= mix(0.68, 1.0, smoothstep(0.02, 0.42, vWelt.y + (fein - 0.5) * 0.15));
  } else if (uWueste > 0.5) {
    // Lehm und Kalk in Schichten
    float h = vWelt.y + (bn(w * 0.08) - 0.5) * 1.6;
    float band = smoothstep(0.35, 0.65, bn(vec2(h * 0.85, 3.0))) ;
    float band2 = smoothstep(0.55, 0.7, bn(vec2(h * 2.7, 9.0)));
    vec3 fels = mix(vec3(0.60,0.44,0.29), vec3(0.84,0.74,0.56), band);
    fels = mix(fels, vec3(0.56,0.33,0.21), band2 * 0.5) * (0.6 + 2.2 * lum(e));
    c = mix(erde, fels, smoothstep(0.12, 0.42, steil));
    c = mix(c, gras, smoothstep(0.62, 0.78, gross + (fein-0.5)*0.35) * (1.0 - smoothstep(0.05,0.2,steil)) * 0.55);
  } else {
    float kahl = smoothstep(0.60, 0.74, mittel * 0.6 + gross * 0.4 + (fein - 0.5) * 0.2);
    if (art > 0.5) kahl = max(kahl, 1.0 - smoothstep(0.2, 2.1, aq - halb + franse * 1.3));
    c = mix(gras, erde, clamp(kahl + smoothstep(0.35,0.6,steil), 0.0, 1.0));
  }
  if (art > 1.5) {
    // Abkürzung: Schotter mit zwei Fahrspuren
    float m = 1.0 - smoothstep(-0.7, 0.1, aq - halb + franse);
    float spur = exp(-pow((aq - 0.75) / 0.34, 2.0));
    vec3 s = mix(fErde2, fErde1, 0.5) * (0.42 + 3.4 * lum(texture2D(tErde, w * 0.42).rgb)) * (1.06 - 0.3 * spur);
    if (uAst > 0.5) {
      // Dachterrasse: Tonfliesen, ausgelegte Läufer
      vec2 fz = vec2(vBahn.x, vBahn.y) / 0.42, fi = floor(fz), ff = abs(fract(fz) - 0.5); vec3 f = mix(vec3(0.70, 0.36, 0.22), vec3(0.88, 0.56, 0.36), bh(fi)) * (0.8 + 0.35 * bn(w * 1.7)); f = mix(vec3(0.80, 0.70, 0.56), f, 1.0 - smoothstep(0.44, 0.48, max(ff.x, ff.y)));
      float lz = floor(vBahn.y / 15.0), ll = fract(vBahn.y / 15.0) * 15.0, tx = vBahn.x - (bh(vec2(lz, 4.0)) - 0.5) * 1.4, imT = step(abs(tx), 1.15) * step(2.0, ll) * step(ll, 8.5) * step(0.4, bh(vec2(lz, 9.0)));
      vec3 t1 = mix(vec3(0.62, 0.08, 0.07), vec3(0.07, 0.24, 0.42), step(0.5, bh(vec2(lz, 1.0)))), t2 = vec3(0.92, 0.70, 0.30); float ra = max(abs(tx) / 1.15, abs(ll - 5.25) / 3.25);
      float mu = step(0.5, fract((abs(tx) + abs(fract(ll / 1.3) - 0.5) * 1.3) * 2.6)); vec3 tp = mix(t1, t2, mu * 0.75); tp = mix(tp, vec3(0.95, 0.88, 0.72), step(0.80, ra) * step(ra, 0.86)); tp = mix(tp, t1 * 0.7, step(0.86, ra)); f = mix(f, tp * (0.8 + 0.3 * bn(w * 6.0)), imT); c = mix(c, f, m);
    } else c = mix(c, s, m);
  } else if (art > 0.5) {
    float s = vBahn.y;
    float strasse = 1.0 - smoothstep(-0.12, 0.1, aq - halb + franse * 0.42);
    vec3 a = zwei(tStrasse, w * 0.16);
    vec3 b = fStrasse * (0.35 + 4.6 * lum(a)) * (0.84 + 0.32 * bf(w * 0.09));
    // Flicken: unregelmäßige Rechtecke im Asphalt
    vec2 z = vec2(s / 7.0, vBahn.x / 3.1 + 0.5); vec2 zi = floor(z); vec2 zf = fract(z) - 0.5; float zz = bh(zi + 3.1);
    vec2 gr = vec2(0.18 + 0.2 * bh(zi + 7.7), 0.2 + 0.18 * bh(zi + 1.3));
    vec2 rd = abs(zf - (vec2(bh(zi+5.0), bh(zi+6.0)) - 0.5) * 0.24) - gr;
    float fl = (1.0 - smoothstep(-0.015, 0.012, max(rd.x, rd.y) + (fein - 0.5) * 0.03)) * step(0.62, zz) * (1.0 - uWueste);
    float fuge = smoothstep(-0.05, -0.005, max(rd.x, rd.y)) * fl;
    b = mix(b, fStrasse * (0.55 + 2.6 * lum(a)) * mix(0.62, 1.35, bh(zi + 2.2)), fl * 0.75) * (1.0 - 0.35 * fuge);
    // Reifenspuren auf der Ideallinie, in Kurven kräftiger
    float l = vBahn.x - vExtra.x;
    float spur = exp(-pow((abs(l) - 0.6) / 0.2, 2.0)) * (0.35 + 0.65 * bn(vec2(s * 0.09, 2.0))) * (0.3 + 0.7 * vExtra.y);
    float spur2 = exp(-pow((abs(l + 1.7) - 0.6) / 0.16, 2.0)) * smoothstep(0.55, 0.8, bn(vec2(s * 0.045, 7.0)));
    b *= 1.0 - (uWueste > 0.5 ? 0.34 : 0.46) * clamp(spur + spur2 * 0.7, 0.0, 1.0);
    // Staub und Laub vom Rand
    b = mix(b, erde * 0.9, smoothstep(1.7, 0.0, halb - aq + franse * 1.2) * (0.35 + 0.1 * uWueste));
    // Mittelstriche, abgefahren
    float strich = (1.0 - smoothstep(0.055, 0.085, abs(vBahn.x))) * step(fract(s / 5.0), 0.42) * smoothstep(0.3, 0.62, bn(w * 2.0) * 0.6 + bn(w * 7.0) * 0.4 + 0.12);
    b = mix(b, vec3(0.78, 0.75, 0.66), strich * (1.0 - uWueste) * 0.8);
    // Abschnitte: eigener Belag je Gegend (1 Feldweg, 2 Kopfstein, 3 Bohlen, 4 Kies, 5 Hof mit Stroh, 6 Sandwehen)
    for (int i = 0; i < 7; i++) {
      vec4 a = uStueck[i]; if (a.z < 0.5) continue; float m = inStueck(s, a, (bn(w * 0.6) - 0.5) * a.w * 1.6); if (m < 0.004) continue;
      if (a.z < 1.5) {
        vec3 f = erde * (0.86 + 0.3 * bn(w * 0.9)); float rinne = exp(-pow((abs(vBahn.x) - 1.5) / 0.62, 2.0)); f *= 1.0 - 0.26 * rinne;
        float gr = (1.0 - smoothstep(0.25, 0.75, abs(vBahn.x) + (fein - 0.5) * 0.7)) + smoothstep(halb - 1.3, halb - 0.3, aq + (fein - 0.5) * 1.2); f = mix(f, gras * 1.05, clamp(gr, 0.0, 1.0) * 0.85);
        float nass = smoothstep(0.7, 0.78, bn(vec2(s * 0.12, vBahn.x * 0.4 + 3.0))) * rinne; f = mix(f, vec3(0.20, 0.17, 0.13), nass * 0.7);
        b = mix(b, f, m);
      } else if (a.z < 2.5) {
        float zeile = floor(s / 0.25 + sin(vBahn.x * 0.9) * 0.5); vec2 k = vec2(vBahn.x / 0.3 + 0.5 * mod(zeile, 2.0), s / 0.25 + sin(vBahn.x * 0.9) * 0.5); vec2 kf = abs(fract(k) - 0.5), ki = floor(k);
        float st = 1.0 - smoothstep(0.36, 0.47, max(kf.x * 0.98, kf.y)); vec3 f = mix(vec3(0.36, 0.33, 0.29), vec3(0.60, 0.54, 0.46), bh(ki)) * (0.72 + 0.34 * bf(w * 0.4)); f = mix(f, vec3(0.62, 0.42, 0.33), step(0.9, bh(ki + 3.0)) * 0.6);
        f = mix(vec3(0.24, 0.23, 0.16), f, st) * (1.0 - 0.18 * clamp(spur, 0.0, 1.0)); b = mix(b, f, m * smoothstep(-0.2, 0.25, halb - aq + 0.1));
      } else if (a.z < 3.5) {
        float n = floor(s / 0.46), q = abs(fract(s / 0.46) - 0.5); vec3 f = mix(vec3(0.50, 0.33, 0.19), vec3(0.76, 0.55, 0.34), bh(vec2(n, 2.0))) * (0.84 + 0.3 * bn(vec2(vBahn.x * 0.9 + n * 5.0, s * 9.0))) ;
        f *= 1.0 - 0.75 * smoothstep(0.44, 0.48, q); f *= 1.0 - 0.5 * (1.0 - smoothstep(0.03, 0.05, length(vec2(abs(aq - halb * 0.82), (q - 0.22) * 0.46)))); f *= 1.0 - 0.2 * clamp(spur, 0.0, 1.0); b = mix(b, f, m); strasse = max(strasse, m * step(aq, halb + 3.3));
      } else if (a.z < 4.5) {
        vec2 k = kiesel(w * 1.9), k2 = kiesel(w * 4.7 + 3.0); vec3 f = erde * 0.92; f = mix(f, mix(vec3(0.62, 0.56, 0.48), vec3(0.90, 0.84, 0.74), k2.y), (1.0 - smoothstep(0.2, 0.42, k2.x)) * (uGrund > 1.5 && uGrund < 2.5 ? 0.3 : 0.75));
        f = mix(f, mix(vec3(0.50, 0.46, 0.42), vec3(0.86, 0.76, 0.64), k.y) * (1.12 - k.x * 0.7), (1.0 - smoothstep(0.28, 0.4, k.x)) * step(uGrund > 1.5 && uGrund < 2.5 ? 0.72 : 0.45, k.y) * (uGrund > 1.5 && uGrund < 2.5 ? 0.6 : 1.0)); f *= 1.0 - 0.16 * exp(-pow((abs(vBahn.x) - 1.4) / 0.7, 2.0)); b = mix(b, f, m * 0.92);
      } else if (a.z < 5.5) {
        float halm = smoothstep(0.75, 0.82, bn(vec2(w.x * 14.0 + w.y * 5.0, w.y * 4.0))) + smoothstep(0.78, 0.84, bn(vec2(w.x * 4.0, w.y * 14.0 - w.x * 6.0))); vec3 f = mix(b, erde * 0.95, 0.72); f = mix(f, vec3(0.86, 0.68, 0.32), clamp(halm, 0.0, 1.0) * smoothstep(0.35, 0.65, mittel) * 0.85); b = mix(b, f, m);
      } else if (a.z > 6.5 && a.z < 7.5) {
        // große Steinplatten, alle paar Meter eine helle Stufenkante
        vec2 k = vec2(vBahn.x / 0.95 + 0.5 * mod(floor(s / 0.7), 2.0), s / 0.7), ki = floor(k), kf = abs(fract(k) - 0.5); float st = 1.0 - smoothstep(0.44, 0.485, max(kf.x, kf.y));
        vec3 f = mix(vec3(0.66, 0.57, 0.45), vec3(0.86, 0.77, 0.62), bh(ki)) * (0.76 + 0.32 * bf(w * 0.5)); f = mix(vec3(0.40, 0.33, 0.25), f, st); f *= 1.0 - 0.16 * clamp(spur, 0.0, 1.0);
        float kante = 1.0 - smoothstep(0.10, 0.16, abs(fract(s / 4.2) - 0.5) * 4.2); f = mix(f, vec3(0.93, 0.87, 0.74), kante * 0.65); f *= 1.0 - 0.4 * smoothstep(0.16, 0.2, abs(fract(s / 4.2) - 0.5) * 4.2) * (1.0 - smoothstep(0.2, 0.36, abs(fract(s / 4.2) - 0.5) * 4.2)); b = mix(b, f, m);
      } else if (a.z > 7.5) {
        // Waldweg: festgefahrene Erde, zwei Spurrinnen, Wurzeln quer über den Weg
        float nadel = bn(vec2(w.x * 11.0 + w.y * 4.0, w.y * 2.2)); vec3 f = mix(fErde1, fErde2, 0.62 + 0.3 * bn(w * 0.5)) * (0.62 + 2.3 * lum(e)) * (0.86 + 0.28 * nadel); float rinne = exp(-pow((abs(vBahn.x) - 1.5) / 0.55, 2.0)); f *= 1.0 - 0.24 * rinne;
        float wu = abs(bn(vec2(s * 0.55, vBahn.x * 0.35 + 5.0)) - 0.5); f = mix(f, vec3(0.36, 0.24, 0.14), (1.0 - smoothstep(0.012, 0.035, wu)) * step(0.55, bn(vec2(s * 0.13, 8.0))) * 0.8);
        f = mix(f, gras * 0.95, smoothstep(halb - 1.5, halb - 0.2, aq + (fein - 0.5) * 1.3) * 0.8); vec2 bl = kiesel(w * 2.7); f = mix(f, mix(vec3(0.66,0.36,0.12), vec3(0.84,0.62,0.22), bl.y), (1.0 - smoothstep(0.13, 0.19, bl.x)) * step(0.86, bl.y) * 0.6); b = mix(b, f, m);
      } else b = mix(b, erde * (0.95 + 0.12 * sin(s * 2.1 + vBahn.x * 1.3 + bn(w) * 4.0)), m * smoothstep(0.42, 0.62, bn(w * 0.22) * 0.65 + 0.35 * bn(w * 0.7)) * 0.85);
    }
    c = mix(c, b, strasse); nk = mix(nk, 0.55, strasse); gRau = mix(gRau, 0.86, strasse);
    // Randsteine in Kurven
    float ks = smoothstep(0.35, 0.5, vExtra.y);
    float kr = smoothstep(halb - 0.62, halb - 0.58, aq) * (1.0 - smoothstep(halb + 0.16, halb + 0.2, aq)) * ks;
    float stein = step(0.5, fract(s / 2.4));
    vec3 kc = mix(fRand1, fRand2, stein) * (0.72 + 0.4 * bn(w * 3.0)) * (0.8 + 0.2 * smoothstep(0.0, 0.05, abs(fract(s / 1.2 + 0.5) - 0.5)));
    kc = mix(kc, erde * 0.8, smoothstep(0.6, 0.85, bn(w * 5.0)) * 0.5);
    c = mix(c, kc, kr); nk = mix(nk, 0.15, kr); gRau = mix(gRau, 0.6, kr);
    // Start- und Ziellinie
    float sl = min(s, uLaenge - s) ;
    float zl = (1.0 - step(1.05, sl)) * step(aq, halb - 0.1);
    float sg = s > uLaenge * 0.5 ? s - uLaenge : s;
    float karo = mod(floor(sg / 0.525 + 40.0) + floor(vBahn.x / 0.525 + 40.0), 2.0);
    c = mix(c, mix(vec3(0.03), vec3(0.86, 0.84, 0.78), karo) * (0.8 + 0.3 * fein), zl * 0.94);
  }
  // Nähe: feine Helligkeit, damit nichts flach wirkt
  c *= (0.9 + 0.2 * bf(w * 0.5)) * mix(1.0, lichtfleck, art > 0.5 && aq < halb ? 0.75 : 1.0);
  diffuseColor.rgb = c;
  vec3 nt = (art > 0.5 && aq < halb && art < 1.5 ? texture2D(tStrasseN, w * 0.16).xyz : texture2D(tErdeN, w * 0.19).xyz) * 2.0 - 1.0;
  gNorm = vec3(nt.x, 0.0, -nt.y) * nk;
}
`;async function a6(e,t){let[n,r,i,a,o]=await Promise.all([d(`texturen/boden_asphalt.webp`),d(`texturen/boden_asphalt_normal.webp`,!1),d(`texturen/boden_gras.webp`),d(`texturen/boden_schotter.webp`),d(`texturen/boden_schotter_normal.webp`,!1)]),s=c4[e],c=s.boden,l=s.belag,f=t.laenge,p=t.plan.abschnitte.filter(e=>l[e.art]).slice(0,6).map(e=>new eo(e.von*f,e.bis*f,l[e.art],4));if(t.plan.bach){let e=t.plan.bach;p.push(new eo(e.bei*f-e.laenge/2,e.bei*f+e.laenge/2,3,.03))}for(;p.length<7;)p.push(new eo);let m=new hr({roughness:1,metalness:0}),h=e=>({value:new u(e)});return m.onBeforeCompile=e=>{Object.assign(e.uniforms,{tStrasse:{value:n},tStrasseN:{value:r},tSeite:{value:i},tErde:{value:a},tErdeN:{value:o},fGras1:h(c.g1),fGras2:h(c.g2),fErde1:h(c.e1),fErde2:h(c.e2),fStrasse:h(c.st),fRand1:h(c.r1),fRand2:h(c.r2),uWueste:{value:+(s.grund===1)},uGrund:{value:s.grund},uAst:{value:s.ast},uLaenge:{value:f},uStueck:{value:p}}),e.vertexShader=e.vertexShader.replace(`void main() {`,`attribute vec4 bahn; attribute vec2 extra; varying vec3 vWelt; varying vec4 vBahn; varying vec2 vExtra;
void main() {`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vWelt = (modelMatrix * vec4(position, 1.0)).xyz; vBahn = bahn; vExtra = extra;`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,r6+`void main() {`).replace(`#include <map_fragment>`,i6).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = gRau;`).replace(`#include <normal_fragment_maps>`,`normal = normalize(normal + (viewMatrix * vec4(gNorm, 0.0)).xyz);`)},m}function o6(e){let t=e.haupt,n=e.laenge,r=Math.round(n),i=[],a=[],o=[],s=[],c=0;for(let l=0;l<=r;l++){let u=l/r*n,d=u%n,f=e.mische(t,t.halb,d),p=W((Math.abs(e.kruemmung(d))-.012)*90,0,1),m=e.linieAn(d),h=e.istAbgrund(d,-1),g=e.istAbgrund(d,1),_=e.rand,v=[],y=!!e.plan.bach&&Math.abs(d-e.plan.bach.bei*n)<e.plan.bach.laenge/2+2.5,b=e=>y?[[f+_+.62,-3.4],[f+_+.6,-.05],[f+_*.55,0],[f+.25,0]]:e?[[f+3.2,-6],[f+1.35,-.5],[f+1,0],[f+.6,0]]:[[f+_+3.2,-1.3],[f+_+1.3,-.12],[f+_*.55,0],[f+.25,0]];for(let[e,t]of b(h))v.push([-e,t]);v.push([-(f-.15),p*.05],[-(f-.65),0],[-f*.5,0],[0,0],[f*.5,0],[f-.65,0],[f-.15,p*.05]);for(let[e,t]of b(g).reverse())v.push([e,t]);c=v.length;let x=e.mischeWinkel(d),S=e.mische(t,t.x,d),C=e.mische(t,t.z,d);for(let[t,n]of v)i.push(S+Math.cos(x)*t,e.hoeheHaupt(d,t)+n,C-Math.sin(x)*t),a.push(t,u,f,1),o.push(m,p);if(l)for(let e=0;e<c-1;e++){let t=(l-1)*c+e,n=t+c;s.push(t,n,t+1,t+1,n,n+1)}}return u6(i,a,o,s)}function s6(e){let t=e.ast,n=e.plan.abkuerzung.halb,r=[],i=[],a=[],o=[],s=e.plan.abkuerzung.boden===`holz`?[[-n-.95,0],[-n,0],[-n*.4,0],[n*.4,0],[n,0],[n+.95,0]]:[[-n-3.4,-1.4],[-n-1.2,-.1],[-n,0],[-n*.4,0],[n*.4,0],[n,0],[n+1.2,-.1],[n+3.4,-1.4]];for(let c=0;c<t.n;c++){let l=t.w[c];for(let[o,u]of s){let s=t.x[c]+Math.cos(l)*o,d=t.z[c]-Math.sin(l)*o,f=e.naechste(e.haupt,s,d),p=e.mische(e.haupt,e.haupt.halb,f.s),m=Math.abs(f.q),h=1-H(p-.4,p+.8,m),g=1-H(p+1.5,p+e.rand+2.5,m),_=t.y[c]+u;_=_+(e.hoeheHaupt(f.s,f.q)+.035+Math.max(u,-.3)-_)*g-h*.35,r.push(s,_,d),i.push(o,c,n,2),a.push(0,0)}if(c)for(let e=0;e<s.length-1;e++){let t=(c-1)*s.length+e,n=t+s.length;o.push(t,n,t+1,t+1,n,n+1)}}return u6(r,i,a,o)}function c6(e,t){let n=e.art,r=e.st.haupt,i=1e9,a=-1e9,o=1e9,s=-1e9;for(let e=0;e<r.n;e++)i=Math.min(i,r.x[e]),a=Math.max(a,r.x[e]),o=Math.min(o,r.z[e]),s=Math.max(s,r.z[e]);i-=190,a+=190,o-=190,s+=190;let c=[],l=[],u=[],d=[],f=t,p=Math.round(t*(s-o)/(a-i));for(let t=0;t<=p;t++)for(let r=0;r<=f;r++){let m=i+(a-i)*r/f,h=o+(s-o)*t/p;if(c.push(m,e.hoehe(m,h,!0),h),l.push(99,0,1,0),u.push(n===`basar`?e.nah(m,h).d:0,0),r&&t){let e=(t-1)*(f+1)+r-1,n=e+f+1;d.push(e,n,e+1,e+1,n,n+1)}}return u6(c,l,u,d)}function l6(e,t){let n=e.attributes.position,r=e.index;e.computeBoundingBox();let i=e.boundingBox,a=(i.max.x-i.min.x)/t+.001,o=(i.max.z-i.min.z)/t+.001,s=new Map;for(let e=0;e<r.count;e+=3){let t=r.getX(e),c=r.getX(e+1),l=r.getX(e+2),u=(n.getX(t)+n.getX(c)+n.getX(l))/3,d=(n.getZ(t)+n.getZ(c)+n.getZ(l))/3,f=Math.floor((u-i.min.x)/a)*100+Math.floor((d-i.min.z)/o),p=s.get(f);p||s.set(f,p=[]),p.push(t,c,l)}let c=new M;return[...s.values()].map(t=>{let r=new fn;for(let[t,n]of Object.entries(e.attributes))r.setAttribute(t,n);r.setIndex(t);let i=new ia;for(let e of t)i.expandByPoint(c.fromBufferAttribute(n,e));return r.boundingBox=i,r.boundingSphere=i.getBoundingSphere(new pi),r})}function u6(e,t,n,r){let i=new fn;return i.setAttribute(`position`,new T(e,3)),i.setAttribute(`bahn`,new T(t,4)),i.setAttribute(`extra`,new T(n,2)),i.setIndex(r),i.computeVertexNormals(),i}function d6(e,t){let n=c4[e].himmel,i={uT:{value:0},uS:{value:t},uTafel:{value:n.tafel},o:{value:new u(n.o)},h:{value:new u(n.h)},w:{value:new u(n.w)},ws:{value:new u(n.ws)},s:{value:new u(n.s)},b1:{value:new u(n.b1)},b2:{value:new u(n.b2)}},a=new rs({side:1,depthWrite:!1,fog:!1,uniforms:i,vertexShader:`varying vec3 vR; void main(){ vR = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vR; uniform float uT, uTafel; uniform vec3 uS, o, h, w, ws, s, b1, b2;
    float r2(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
    float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(r2(i),r2(i+vec2(1,0)),f.x), mix(r2(i+vec2(0,1)),r2(i+vec2(1,1)),f.x), f.y); }
    float f5(vec2 p){ float a=.5,v=0.; for(int i=0;i<5;i++){ v+=a*n(p); p=p*2.03+vec2(11.3,4.7); a*=.5; } return v; }
    void main(){
      vec3 d = normalize(vR); float y = max(d.y, 0.0);
      vec3 c = mix(h, o, 1.0 - exp(-y * 4.2));
      float so = max(dot(d, uS), 0.0);
      c += s * (pow(so, 7.0) * 0.28 + pow(so, 60.0) * 0.35 + smoothstep(0.9988, 0.9994, so) * 2.0);
      vec2 p = d.xz / (d.y + 0.16) * 1.15 + uT * 0.004;
      float dichte = f5(p), l = f5(p + uS.xz * 0.16);
      float wolke = smoothstep(0.47, 0.66, dichte) * smoothstep(0.02, 0.16, d.y);
      vec3 wf = mix(ws, w, clamp(0.72 + (dichte - l) * 3.4, 0.0, 1.0)); wf = mix(wf, s, pow(so, 6.0) * 0.45);
      c = mix(c, wf, wolke * 0.92);
      float a = atan(d.x, d.z);
      for (int i = 0; i < 3; i++) {
        float fi = float(i); vec2 q = vec2(a * (3.0 + fi * 2.4) + fi * 9.0, fi);
        float hoch = n(q) * 0.6 + n(q * 3.1) * 0.25 + n(q * 7.3) * 0.12;
        float tf = hoch * 3.4; tf = (floor(tf) + smoothstep(0.3, 0.62, fract(tf))) / 3.4; hoch = mix(hoch, tf * 0.9 + n(q * 9.0) * 0.03, uTafel);
        float k = 0.035 + hoch * (0.15 - fi * 0.045) - fi * 0.011 + (fi > 1.5 ? (n(vec2(a * 95.0, 1.0)) * 0.007 + n(vec2(a * 210.0, 4.0)) * 0.004) * (1.0 - uTafel) : 0.0);
        // Naht bei ±π schließen
        k *= smoothstep(0.0, 0.25, 3.14159 - abs(a));
        c = mix(c, mix(mix(b1, b2 * (fi > 1.5 ? 0.86 : 1.0), min(fi, 1.0)), h, clamp(0.55 - d.y * 3.0, 0.0, 0.8)), smoothstep(0.003, -0.003, d.y - k));
      }
      gl_FragColor = vec4(c, 1.0);
      #include <colorspace_fragment>
    }`}),o=new ur(new r(1,48,32),a);return o.frustumCulled=!1,o.renderOrder=-10,{netz:o,schritt:e=>{i.uT.value=e}}}var f6=new pi,p6=new ar,m6=new u(1,1,1),h6=44,g6=class{plaetze;w;gruppe=new te;stufen=[];wurf;x;constructor(e,t,n){this.plaetze=t,this.w=n;let r=Math.min(n.hoechst??1e9,Math.max(1,t.length)),i=t.some(e=>e.farbe),a=e=>e.map(({geo:e,mat:t})=>{let n=new nt(e,t,r);return n.receiveShadow=!0,n.frustumCulled=!1,n.count=0,i&&n.setColorAt(0,m6),this.gruppe.add(n),n});this.stufen.push({netze:a(e),ab:0,n:0}),n.fern&&this.stufen.push({netze:a(n.fern),ab:n.fernAb??40,n:0}),n.weiter&&this.stufen.push({netze:a(n.weiter),ab:n.weiterAb??80,n:0}),this.wurf=n.schatten===!1?[]:(n.fern??e).map(({geo:e,mat:t})=>{let n=pr(new nt(e,t,Math.min(r,160)));return n.frustumCulled=!1,n.count=0,this.gruppe.add(n),n});let o=0;for(let t of e)t.geo.computeBoundingSphere(),o=Math.max(o,t.geo.boundingSphere.center.length()+t.geo.boundingSphere.radius);this.x=new Float32Array(t.length*4);let s=new M,c=new f,l=new M;t.forEach((e,t)=>{e.m.decompose(s,c,l),this.x.set([s.x,s.y,s.z,Math.max(l.x,l.y,l.z)*o],t*4)})}schritt(e,t,n=1,r=0){let i=this.w.weit*n,a=this.stufen,o=this.wurf,s=a[0].netze[0]?.instanceMatrix.count??0,c=o[0]?.instanceMatrix.count??0,l=0;for(let e of a)e.n=0;for(let u=0;u<this.plaetze.length;u++){let d=this.x[u*4],f=this.x[u*4+1],p=this.x[u*4+2],m=this.x[u*4+3],h=Math.hypot(d-e.x,p-e.z)-m;if(h>i)continue;f6.center.set(d,f,p),f6.radius=m;let g=t.intersectsSphere(f6),_=h<h6*n&&l<c;if(!g&&!_)continue;let v=this.plaetze[u],y=v.m;if(v.hopst!==void 0){let e=Math.max(0,Math.sin(r*(6+v.hopst%1*3)+v.hopst*9))*(.05+.2*Math.max(0,1-h/45));p6.copy(v.m),p6.elements[13]+=e,y=p6}if(_){for(let e of o)e.setMatrixAt(l,y);l++}if(!g)continue;let b=a.length-1;for(;b>0&&h<a[b].ab*n;)b--;let x=a[b];if(!(x.n>=s)){for(let e of x.netze)e.setMatrixAt(x.n,y),e.instanceColor&&e.setColorAt(x.n,v.farbe??m6);x.n++}}let u=(e,t)=>{e.count=t,t&&(e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,t*16),e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.clearUpdateRanges(),e.instanceColor.addUpdateRange(0,t*3),e.instanceColor.needsUpdate=!0))};for(let e of a)for(let t of e.netze)u(t,e.n),t.visible=e.n>0;for(let e of o)u(e,l),e.userData.schatten=l>0}freigeben(){for(let e of this.stufen)for(let t of e.netze)t.dispose();for(let e of this.wurf)es(e),e.dispose()}},_6=Math.PI,eb=e=>{let t=Math.sin(e*127.1+11.7)*43758.5453;return t-Math.floor(t)},tb=U(`#2a241e`,.95),nb=U(`#4a4d50`,.6),rb=(e,t,n,r,i,a,o=`#ffd23c`,s=-_6/2)=>{e.dazu(new cs(i,7),U(a,.8),{x:t,y:n,z:r,rx:s}).dazu(P(i*.4,5,3),U(o),{x:t,y:n,z:r})};function ib(t,n){let r=new w,i=5.6,a=[z(`#a8623a`),z(`#955230`),z(`#b87046`),z(`#8a4a2c`)],o=z(`#6b4326`),s=z(`#efe6d2`,.8);for(let e of[-1,1]){let c=Math.round(n/.62);for(let o=0;o<c;o++)eb(o*3+e)>.06&&r.dazu(L(.1,i-eb(o+e)*.25,.54,.01,1),a[Math.floor(eb(o*7+e)*4)],{x:e*(t+.35),y:i/2,z:-n/2+(o+.5)*(n/c)});for(let a=0;a<=4;a++){let s=-n/2+.2+a/4*(n-.4);r.dazu(L(.34,5.8,.34,.03,1),o,{x:e*(t+.1),y:i/2,z:s}).dazu(K([e*(t+.1),3.8999999999999995,s],[e*(t-1.8),5.75,s],.12,5),o)}r.dazu(L(.3,.3,n,.02,1),o,{x:e*(t+.1),y:5.699999999999999});let l=Math.atan2(4.6,t+.9),u=Math.hypot(4.6,t+.9)+.5;for(let i=0;i<9;i++){let a=(i+.5)/9;r.dazu(L(u/9+.1,.13,n+1.4,.02,1),U([`#b5583a`,`#a84f34`,`#c06545`][i%3],.9),{x:e*(t+.9)*(1-a)+e*.1,y:5.6499999999999995+4.6*a+.1,z:0,rz:-e*l})}for(let i of[-1,1]){for(let o=0;o<15;o++){let s=(o+.5)/15*(t+.6),c=4.6*(1-s/(t+.9));c>.3&&r.dazu(L((t+.6)/15-.03,c,.1,.01,1),a[(o+ +(i>0))%4],{x:e*s,y:5.85+c/2,z:i*(n/2+.05)})}r.dazu(K([0,10.5,i*(n/2+.2)],[e*(t+1.2),5.5,i*(n/2+.2)],.17,5),s);let o=t*.52,c=e*(t+.5+o*.32),l=i*(n/2+o*.46),u=i*e*1;r.dazu(L(o,4.8999999999999995,.1,.02,1),a[1],{x:c,y:2.55,z:l,ry:u}).dazu(L(o,.26,.16,.02,1),s,{x:c,y:4.6,z:l,ry:u}).dazu(L(o,.26,.16,.02,1),s,{x:c,y:.45,z:l,ry:u}).dazu(L(Math.hypot(o,4.199999999999999)*.94,.22,.15,.02,1),s,{x:c,y:2.55,z:l,ry:u,rz:Math.atan2(4.199999999999999,o)})}}for(let e=0;e<=4;e++){let i=-n/2+.2+e/4*(n-.4);r.dazu(L(t*2+.4,.32,.28,.02,1),o,{y:5.72,z:i}).dazu(L(.24,4.6,.24,.02,1),o,{y:7.8999999999999995,z:i})}for(let i of[-1,1]){r.dazu(L(t*2+1.6,.5,.2,.03,1),s,{y:5.699999999999999,z:i*(n/2+.16)}),r.dazu(L(2.1,2.1,.14,.04,1),s,{y:7.8,z:i*(n/2+.16)}).dazu(new q(1.8,1.8),U(`#fff`,.8),{y:7.8,z:i*(n/2+.24),ry:i>0?0:_6},F.pfoteHell);for(let a of[-t*.45,t*.45])r.dazu(K([a,5.699999999999999,i*n*.25],[a,4.949999999999999,i*n*.25],.02,4),nb).dazu(V(.17,.2,.4,8),e(`#ffdf8a`,.1),{x:a,y:4.75,z:i*n*.25}).dazu(V(.05,.24,.14,8),nb,{x:a,y:5,z:i*n*.25})}for(let e=0;e<9;e++)r.dazu(L(1.1,.55,.7,.06,1),{farbe:[`#e0b757`,`#d4a948`,`#ecc76a`][e%3],rau:.95,holz:1},{x:(e%2?1:-1)*(t-.8-e%3*.6),y:6.1499999999999995+(e%4==0?.5:0),z:-n*.32+e/9*n*.66,ry:eb(e)*.5});return r}function ab(e,t,n,r){let i=new w,a=[`#b9ad98`,`#a89a84`,`#c8bda8`,`#978a76`].map(e=>U(e,.95));for(let o of[-1,1]){let s=o*(e+.75),c=r(o*e,0)-.12,l=c-n+1.2,u=Math.min(3.1,l-1.7),d=new dt;d.moveTo(-t/2-3,c),d.lineTo(t/2+3,c),d.lineTo(t/2+3,n-1.2),d.lineTo(u,n-1.2),d.lineTo(u,n+.25),d.absarc(0,n+.25,u,0,_6,!1),d.lineTo(-u,n-1.2),d.lineTo(-t/2-3,n-1.2),d.closePath(),i.dazu(new gt(d,{depth:.6,bevelEnabled:!1,curveSegments:10}).translate(0,0,-.3).rotateY(_6/2),a[0],{x:s}),i.dazu(new q(u*2.2,u+1.8),tb,{x:s-o*1.9,y:n+u/2,ry:o*_6/2});for(let e=0;e<11;e++){let t=e/10*_6;i.dazu(L(.75,.52,.62,.05,1),a[1+e%3],{x:s,y:n+.25+Math.sin(t)*(u+.2),z:Math.cos(t)*(u+.2),rx:_6/2-t})}for(let e=0;e<46;e++){let r=(eb(e)-.5)*(t+5),o=n+eb(e+50)*(c-n-.4);Math.hypot(r,o-n-.25)<u+.75||i.dazu(L(.68,.24+eb(e+9)*.16,.5+eb(e+5)*.35,.05,1),a[e%4],{x:s,y:o,z:r})}for(let n=0;n<=8;n++){let a=(n/8-.5)*(t+2);if(i.dazu(L(.2,1.35,.2,.03,1),z(`#8d5e35`),{x:o*(e+.5),y:r(o*e,a)+.6,z:a}).dazu(P(.14,7,5),z(`#a8733f`),{x:o*(e+.5),y:r(o*e,a)+1.32,z:a}),n){let s=((n-1)/8-.5)*(t+2);for(let t of[.5,1.05])i.dazu(K([o*(e+.5),r(o*e,s)+t,s],[o*(e+.5),r(o*e,a)+t,a],t>1?.09:.06,6),z(t>1?`#c98f56`:`#b67c48`))}}{let n=o*(e+.5),a=r(o*e,0),s=[[n,a+.1,-t/2],[n,a+3.3,-t/4],[n,a+3.3,t/4],[n,a+.1,t/2]];for(let e=0;e<3;e++)i.dazu(K(s[e],s[e+1],.17,6),z(`#a8623a`));for(let e of[-t/4,0,t/4])i.dazu(L(.24,3.3,.24,.03,1),z(`#955230`),{x:n,y:a+1.65,z:e});for(let e of[-1,1])i.dazu(K([n,a+.3,0],[n,a+3.2,e*t/4],.1,5),z(`#b87046`))}for(let n of[-t/2-1,t/2+1]){i.dazu(L(.62,1.9,.62,.06),a[2],{x:o*(e+.55),y:r(o*e,n)+.6,z:n}).dazu(L(.8,.18,.8,.05),a[1],{x:o*(e+.55),y:r(o*e,n)+1.6,z:n}).dazu(V(.26,.19,.3,9),U(`#b5583a`),{x:o*(e+.55),y:r(o*e,n)+1.84,z:n});for(let t=0;t<6;t++)rb(i,o*(e+.55)+Math.cos(t*1.05)*.2,r(o*e,n)+2.06+t%2*.1,n+Math.sin(t*1.05)*.2,.12,t%2?`#e8503c`:`#ff9ac2`)}}let o=r(0,0);for(let n of[-t/4,t/4]){i.dazu(L(e*2+1.6,.26,.24,.03,1),z(`#955230`),{y:o+5,z:n});for(let t of[-1,1])i.dazu(L(.24,1.8,.24,.03,1),z(`#955230`),{x:t*(e+.5),y:o+4.15,z:n}).dazu(K([t*(e+.5),o+4,n],[t*(e-.7),o+4.95,n],.09,5),z(`#b87046`))}i.dazu(L(2.6,.8,.12,.05,1),z(`#efe6d2`,.8),{y:o+5,z:-t/4-.2}).dazu(new q(.62,.62),U(`#fff`),{y:o+5,z:-t/4-.27,ry:_6},F.pfoteHell);for(let e of[-1,1])i.dazu(new q(.62,.62),U(`#fff`),{x:e*.8,y:o+5,z:-t/4-.27,ry:_6},F.knochen);return i}function ob(){let t=new w;t.dazu(j([[2.7,0],[2.6,.5],[1.7,7.6],[1.75,7.8]],18),U(`#f4ecdc`,.9)).dazu(j([[2.78,0],[2.68,.75],[2.6,.75]],18),U(`#a3917a`,.95)).dazu(j([[2,7.7],[1.95,7.95],[1.4,9.2],[.001,10.1]],14),z(`#8a4a2c`)),t.dazu(L(1.2,2.1,.3,.04),z(`#6b4326`),{y:1.05,z:2.45}).dazu(L(1.44,.2,.36,.03,1),z(`#c98f56`),{y:2.2,z:2.42});for(let[n,r,i]of[[3.6,2.2,0],[5.6,1.93,0],[4.4,2.12,1.7],[4.4,2.12,-1.7]])t.dazu(L(.66,.86,.14,.03,1),U(`#2f6f8f`),{x:Math.sin(i)*r,y:n,z:Math.cos(i)*r,ry:i}).dazu(L(.5,.7,.18,.02,1),e(`#bfe3f2`,.1),{x:Math.sin(i)*r,y:n,z:Math.cos(i)*r,ry:i});return t.dazu(V(.16,.16,1.3,8),z(`#5d3a22`),{y:8.3,z:1.9,rx:_6/2}),t}function sb(){let e=new w;e.dazu(P(.34,10,7),z(`#6b4326`));for(let t=0;t<4;t++){let n=t*_6/2+.3,r=Math.cos(n),i=Math.sin(n),a=(e,t)=>[r*t-i*e,i*t+r*e,0];e.dazu(K(a(0,0),a(0,5.4),.09,5),z(`#6b4326`)).dazu(L(1.15,3.9,.04,.01,1),U(`#fff6e2`,.95),{x:a(.66,3.3)[0],y:a(.66,3.3)[1],rz:n-_6/2});for(let t=0;t<6;t++)e.dazu(L(1.3,.07,.09,.01,1),z(`#8d5e35`),{x:a(.6,1.5+t*.72)[0],y:a(.6,1.5+t*.72)[1],rz:n-_6/2})}return e}function cb(){let e=new w,t=U(`#5f8f34`,.9);e.dazu(new ue(new er([new M,new M(.03,.8,0),new M(0,1.55,.06)]),3,.035,4),t);for(let[n,r]of[[.5,.4],[.8,2.6],[1.1,4.6]])e.dazu(io([[0,0],[.18,.12],[.44,.02],[.18,-.12]],.004,.001,!1),t,{y:n,ry:r,rx:-1.1});let n=new dt;for(let e=0;e<22;e++){let t=e/22*_6*2,r=e%2?.2:.36;e?n.lineTo(Math.cos(t)*r,Math.sin(t)*r):n.moveTo(r,0)}return e.dazu(new g(n,1),U(`#ffc61f`,.75),{y:1.62,z:.1,rx:-.35}).dazu(new g(n,1),U(`#e59a14`,.8),{y:1.62,z:.085,rx:-.35,rz:.14}).dazu(new g(n,1),t,{y:1.62,z:.08,rx:-.35,ry:_6}),e.dazu(P(.165,9,5),U(`#5a3416`,.95),{y:1.62,z:.1,rx:-.35,sz:.4}),e}function lb(t){let n=new w;n.dazu(V(.07,.09,2.3,7),z(`#8d5e35`),{y:1.1}).dazu(P(.1,7,5),e(t),{y:2.3});for(let[e,t,r]of[[1.95,1,.15],[1.55,-1,-.2],[1.15,1,.5]])n.dazu(io([[-.55,-.15],[.4,-.15],[.62,0],[.4,.15],[-.55,.15]],.05,.008,!1),z(e>1.6?`#e2b071`:`#cf9559`),{x:t*.22,y:e,z:.08,ry:r+(t<0?_6:0)}).dazu(new q(.24,.24),U(`#fff`),{x:t*.2,y:e,z:.13+Math.abs(r)*.12,ry:r},t>0?F.pfoteHell:F.knochen);return n}function ub(){let e=new w;for(let[t,n,r]of[[0,0,1],[.52,.12,.85],[.2,.5,.92]])e.dazu(j([[.001,0],[.22,0],[.24,.04],[.24,.5],[.14,.66],[.14,.76],[.18,.78],[.17,.84],[.001,.87]],14),x(`#c9d2d6`,.35),{x:t,z:n,sx:r,sy:r,sz:r}).dazu(G(.09,.015,8,_6),nb,{x:t+.24*r,y:.56*r,z:n,rz:-_6/2});return e}function db(){let e=new w;for(let t=0;t<4;t++)for(let n=0;n<6-t;n++){let r=(n-(5-t)/2)*.46;e.dazu(V(.22,.22,2.3+eb(n+t*7)*.3,8),z(`#7d5a3a`),{x:r,y:.22+t*.4,rx:_6/2});for(let n of[-1,1])e.dazu(new cs(.17,8),U(`#e6bd82`),{x:r,y:.22+t*.4,z:n*1.31,ry:n>0?0:_6})}return e}function fb(){let t=new w;for(let[n,i,a]of[[0,0,1],[.28,.12,.65],[-.2,.22,.5]]){t.dazu(V(.06*a,.09*a,.3*a,7),U(`#fff4de`),{x:n,y:.15*a,z:i}).dazu(new r(.22*a,10,5,0,_6*2,0,_6/2),e(`#d8352a`,.4),{x:n,y:.27*a,z:i,sy:.75});for(let e=0;e<4;e++)t.dazu(P(.03*a,5,3),U(`#fff`),{x:n+Math.cos(e*1.6)*.14*a,y:.38*a,z:i+Math.sin(e*1.6)*.14*a})}return t}function pb(){let e=new w;for(let t=0;t<9;t++){let n=(eb(t)-.5)*.7,r=(eb(t+20)-.5)*.7,i=.9+eb(t+40)*.8;e.dazu(new ft(.03,i,3),U(t%2?`#7f9a44`:`#9aac58`),{x:n,y:i/2,z:r,rz:(eb(t+3)-.5)*.3}),t%3==0&&e.dazu(V(.045,.045,.24,6),U(`#6b4326`),{x:n,y:i,z:r})}return e}function mb(){let e=new w;e.dazu(V(.42,.34,.5,12),z(`#b67c48`),{y:.25});for(let t of[.1,.4])e.dazu(G(.38+t*.09,.022,14).rotateX(_6/2),nb,{y:t});e.dazu(P(.4,9,5),U(`#5f8f3a`),{y:.5,sy:.6});for(let t=0;t<11;t++){let n=t*2.4,r=.36*Math.sqrt(t/11);rb(e,Math.cos(n)*r,.76-r*.45,Math.sin(n)*r,.11,[`#ff5a4a`,`#ffd23c`,`#ff9ac2`,`#ffffff`][t%4],`#ffb52e`,-1.2)}return e}function hb(){let t=new w,n=e(`#1f4a3d`,.4);t.dazu(j([[.001,0],[.2,0],[.16,.25],[.07,.35],[.055,3.4],[.09,3.45]],10),n).dazu(j([[.1,3.5],[.2,3.95],[.001,4]],8),e(`#ffe9a8`,.1)).dazu(j([[.27,3.95],[.05,4.25],[.001,4.3]],8),n),t.dazu(K([0,2.7,0],[.55,2.8,0],.025,5),n).dazu(P(.24,8,5),U(`#4f8a3a`),{x:.55,y:2.5,sy:.7});for(let e=0;e<7;e++)rb(t,.55+Math.cos(e*.9)*.2,2.5+e%3*.08,Math.sin(e*.9)*.2,.09,e%2?`#ff6aa0`:`#fff`);return t}function gb(){let e=new w,t=z(`#a97a4a`);e.dazu(V(.05,.06,2.4,6),t,{y:1.2}).dazu(V(.045,.045,1.9,6),t,{y:1.65,rz:_6/2}).dazu(P(.3,12,8),U(`#ef8a25`,.6),{y:2.45,sy:.85}).dazu(V(.04,.05,.16,6),U(`#5f8f3a`),{y:2.76});for(let t of[-.1,.1])e.dazu(P(.05,6,4),tb,{x:t,y:2.5,z:.26,sz:.5});e.dazu(G(.12,.018,8,_6),tb,{y:2.4,z:.27,rz:_6});for(let t of[-1,1]){for(let n=0;n<5;n++)e.dazu(K([t*.95,1.65,0],[t*1.25,1.65+(n-2)*.09,(n%2-.5)*.12],.012,3),U(`#e0b757`));e.dazu(K([t*.6,1.62,0],[t*.6,1.25,0],.006,3),nb).dazu(V(.08,.08,.18,8),x(`#c9d2d6`,.3),{x:t*.6,y:1.15})}return e}function _b(){let e=new w,t=[`#d9b98c`,`#c79f6e`,`#e4caa0`].map(e=>U(e,.95)),n=z(`#8d5e35`);for(let n=0;n<3;n++)for(let r=0;r<12;r++){let i=(r+n*.5)/12*_6*2;e.dazu(L(.62,.34,.36,.06,1),t[(r+n)%3],{x:Math.cos(i)*1.05,y:.17+n*.33,z:Math.sin(i)*1.05,ry:_6/2-i})}e.dazu(new cs(.95,14),U(`#23546b`,.2),{y:.7,rx:-_6/2}),e.dazu(K([2.6,0,0],[2.5,3.6,0],.13,7),n);for(let t of[-1,1])e.dazu(K([2.5,3.3,0],[2.5,4.1,t*.4],.09,5),n);return e.dazu(K([5.4,2.4,0],[-.1,5.1,0],.09,6),z(`#b98a5a`)).dazu(L(.8,.6,.6,.1),t[0],{x:5.2,y:2.3}).dazu(G(.36,.03,10),U(`#e2cf9e`),{x:5.1,y:2.35,ry:_6/2}),e.dazu(K([-.1,5.1,0],[-.05,1.75,0],.02,4),U(`#e2cf9e`)).dazu(V(.22,.17,.36,10),z(`#a56f3f`),{x:-.05,y:1.45}).dazu(G(.2,.02,10,_6),nb,{x:-.05,y:1.62}),e.dazu(L(1.7,.34,.6,.06),t[1],{x:-.6,y:.2,z:2.1}).dazu(L(1.4,.05,.36,.01,1),U(`#3fa0c8`,.1),{x:-.6,y:.37,z:2.1}),e}function e8(){let e=new w,t=[`#d9b98c`,`#c79f6e`,`#e4caa0`,`#b98d60`,`#cfae80`].map(e=>U(e,.95)),n=(n,r,i,a,o,s)=>{let c=Math.hypot(i-n,a-r),l=-Math.atan2(a-r,i-n),u=Math.round(c/.74);for(let c=0;c<12;c++)for(let d=0;d<u;d++){let f=(d+.5+c%2*.35)/u,p=c*.36+.18;f>1||p>o(f)+(eb(d*5+c*11)-.5)*.3||s&&f>s[0]&&f<s[1]&&p>s[2]&&p<s[3]||e.dazu(L(.72,.35,.5,.05,1),t[Math.floor(eb(d*3+c*17+n)*5)],{x:n+(i-n)*f,y:p,z:r+(a-r)*f,ry:l+(eb(d+c)-.5)*.1})}};n(-3,2.4,3,2.4,e=>2.6-Math.max(0,e-.6)*3.4,[.36,.56,-1,2]),n(-3,-2.4,3,-2.4,()=>2.7),n(-3,-2.4,-3,2.4,e=>2.7+(1-Math.abs(e-.5)*2)*1.5,[.4,.6,1.1,1.9]),n(3,-2.4,3,2.4,e=>2.6-e*1.6),e.dazu(L(1.7,.22,.6,.02,1),z(`#6b4326`),{x:-.25,y:2.1,z:2.4});for(let t=0;t<6;t++)e.dazu(K([-3.2+t*1.15,2.75,-2.7],[-3.2+t*1.15,t<4?4.3:3.5,t<4?0:-1.4],.08,5),z(`#7d5431`));for(let t=0;t<5;t++)for(let n=0;n<8-t;n++)eb(n+t*9)>.12&&e.dazu(L(.56,.08,.7,.03,1),U([`#c06545`,`#a84f34`,`#d07a55`][(n+t)%3]),{x:-3.1+n*.58,y:2.98+t*.31,z:-2.5+t*.52,rx:-.52,rz:(eb(n*t)-.5)*.12});e.dazu(K([-3,4.3,0],[.7,4.35,0],.11,6),z(`#6b4326`)).dazu(K([.7,4.3,0],[3.4,.6,1.4],.1,6),z(`#6b4326`));for(let n=0;n<13;n++)e.dazu(L(.5,.32,.4,.05,1),t[n%5],{x:3.4+eb(n)*2.2,y:.12,z:eb(n+7)*3-.5,ry:eb(n)*6,rz:eb(n+2)});for(let t=0;t<9;t++){let n=-.3+t*.42,r=-6.6+Math.cos(n)*3.2,i=.4+Math.sin(n)*3.2,a=n+.42,o=-6.6+Math.cos(a)*3.2,s=.4+Math.sin(a)*3.2;if(e.dazu(K([r,-.2,i],[r+.05,1.25,i],.075,5),z(`#b98a5a`)),t<8)for(let n of[.45,.95])e.dazu(K([r,n,i],[o,n+(eb(t+n)-.5)*.2,s],.05,5),z(`#c79a66`))}return e}function t8(){let t=new w,n=[z(`#c98f56`),z(`#b67c48`),z(`#dba567`)];for(let e=0;e<12;e++)t.dazu(L(4.4,.12,.46,.02,1),n[e%3],{x:0,y:.42,z:-2.75+e*.5});for(let e of[-2,2])for(let n of[-2.6,0,2.6])t.dazu(V(.13,.16,6,7),z(`#8d5e35`),{x:e,y:-2.5,z:n}).dazu(L(.16,1.2,.16,.02,1),z(`#8d5e35`),{x:e,y:1,z:n});for(let e of[.95,1.5]){t.dazu(L(.1,.1,5.6,.02,1),n[2],{x:2,y:e});for(let r of[-2.7,2.7])t.dazu(L(4.1,.1,.1,.02,1),n[2],{y:e,z:r})}t.dazu(V(.06,.16,1.3,8),nb,{x:1.2,y:1.1,z:0}).dazu(V(.12,.17,.9,12),e(`#2f8a86`,.25),{x:1.35,y:1.85,z:0,rz:-_6/2+.2}).dazu(V(.18,.18,.1,12),x(`#e6b64a`,.2),{x:1.8,y:1.76,z:0,rz:-_6/2+.2});for(let[e,r]of[[-2.7,`#c2452a`],[2.7,`#f0a93a`]])t.dazu(V(.05,.06,3.6,6),n[0],{x:-2,y:2.2,z:e}).dazu(io([[0,0],[-1.3,.12],[-1.05,.4],[-1.3,.72],[0,.8]],.02,.004,!1),U(r),{x:-2,y:3.1,z:e,ry:-_6/2});return t}function n8(e,t,n,r){let i=[],a=[];for(let o=0;o<=26;o++){let s=o/26,c=-.12+s*(_6+.24),l=1+1.15*(Math.abs(s-.5)*2)**3;for(let s=0;s<14;s++){let u=s/14*_6*2,d=.72+.6*r(o*.55+3,Math.cos(u)*1.7+Math.sin(u)*2.3+9),f=e+Math.cos(u)*t*l*d+t*.55*l,p=Math.sin(u)*n*l*d,m=Math.sin(c)*f*.86;if(i.push(Math.cos(c)*f,m+Math.sin(m*2.6)*.09,p),o){let e=(o-1)*14+s,t=(o-1)*14+(s+1)%14;a.push(e,t,e+14,e+14,t,t+14)}}}let o=new fn;return o.setAttribute(`position`,new T(i,3)),o.setIndex(a),o.computeVertexNormals(),o}function r8(){let e=new w,t=0;for(let[n,r]of[.42,.36,.27,.2,.13].entries())e.dazu(new ae(r,0),U([`#e4caa0`,`#c79f6e`,`#d9b98c`][n%3],.95),{y:t+r*.45,sy:.55,ry:n*1.3,x:(eb(n)-.5)*.08}),t+=r*.88;return e}function i8(){let e=new w,t=[z(`#3f86a8`,.7),z(`#e9dcc0`,.8),z(`#2f6f8f`,.7)],n=(e,t,n)=>[n*Math.sqrt(Math.max(0,1-Math.abs(e*2-1)**2.6))*(.35+.65*Math.sqrt(t))*.95,.1+t*.8+Math.abs(e*2-1)**3*.4,(e-.5)*4.6];for(let r of[-1,1])for(let i=0;i<7;i++){let a=i/7,o=(i+1.12)/7;for(let s=0;s<12;s++){if(r>0&&i===3&&s>5&&s<8)continue;let c=n(s/12,a,r),l=n((s+1)/12,a,r),u=n(s/12,o,r),d=n((s+1)/12,o,r),f=new fn;f.setAttribute(`position`,new T([...c,...l,...u,...l,...d,...u,...c,...u,...l,...l,...u,...d],3)),f.computeVertexNormals(),e.dazu(f,t[i%3==2?2:+(i===6)])}}for(let t of[-1,.2,1.2])e.dazu(L(1.7,.07,.34,.01,1),z(`#c98f56`),{y:.66,z:t});return e.dazu(K([-.9,.95,-.4],[2.2,.15,.9],.05,5),z(`#e2b071`)).dazu(L(.5,.05,.24,.02,1),z(`#e2b071`),{x:2.3,y:.12,z:.94,ry:-.4,rz:-.25}),e}function a8(){let e=new w,t=U(`#cdbb9f`,.95);return e.dazu(B([[-1.4,.12,0],[-.4,.22,.12],[.5,.3,-.05],[1.3,.55,.12]],.13,8,6),t).dazu(B([[.2,.25,0],[.5,.7,.3],[.7,1,.25]],.06,5,5),t).dazu(B([[-.5,.2,.1],[-.8,.5,-.35],[-1,.62,-.7]],.05,5,5),t),e}function o8(){let e=new w;for(let t=0;t<9;t++)e.dazu(G(.42-t%3*.06,.012,9),U(t%2?`#a5824e`:`#8d6b3c`,.95),{y:.42,rx:t*.9,ry:t*1.7});return e}var s8=e=>{let t=Math.sin(e*127.1+11.7)*43758.5453;return t-Math.floor(t)};function c8(e,t,n,r,i,a,o={}){let s=e.strecke,c=s.laenge;if(n=(n%c+c)%c,s.istAbgrund(n,r))return!1;for(let c=0;c<(o.versuche??1);c++){let l=s.punkt(n,r*(e.rand(n)+i+a+c*1.5));if(!e.frei(l.x,l.z,a,o.weg??.3))continue;e.belege(l.x,l.z,a);let d=Math.atan2(-Math.cos(l.w)*r,Math.sin(l.w)*r)+(o.dreh??0),f=1e9;for(let[t,n]of[[0,0],[.6,.6],[-.6,.6],[.6,-.6],[-.6,-.6]])f=Math.min(f,e.gelaende.hoehe(l.x+t*a,l.z+n*a,!0));return o.eben&&(f=Math.max(f,l.y-.9)),t.push({m:$(l.x,f-(o.tief??.05),l.z,d,o.s??1),farbe:typeof o.farbe==`string`?new u(o.farbe):o.farbe}),!0}return!1}async function l8(e,t,n,r,i={}){if(!n.length)return;let a=m(await di(t)),o=i.fern?m(await di(i.fern)):void 0;if(i.drehe)for(let e of[...a,...o??[]])e.geo.rotateY(i.drehe);e.schar(new g6(a,n,{weit:r,schatten:i.schatten,fern:o,fernAb:i.fernAb}))}function u8(e,t,n,r,i,a,o=14,s=10){let c=[],l=[],u=[],d=(a,o)=>{let s=e.clone().lerp(t,a),c=r.clone().lerp(n,a),l=s.lerp(c,o);return l.y-=i*4*a*(1-a)*(.7+.3*Math.sin(o*9+a*3)),l};for(let e=0;e<o;e++)for(let t=0;t<s;t++){let n=a((e+.5)/o,(t+.5)/s);for(let[r,i]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let a=(e+r)/o,f=d(a,(t+i)/s);c.push(f.x,f.y,f.z),l.push(a,Math.min(a,1-a)*1.6),u.push(n.r,n.g,n.b)}}let f=new fn;return f.setAttribute(`position`,new T(c,3)),f.setAttribute(`uv`,new T(l,2)),f.setAttribute(`color`,new T(u,3)),f.computeVertexNormals(),f}function d8(e,t,n=.12){if(!t.length)return;let r=new ur(_o(t,!1),h7(new hr({vertexColors:!0,side:2,roughness:.92}),e.wind,n,!0));r.castShadow=r.receiveShadow=!0,e.gruppe.add(r)}function f8(e,t,n,r,i={}){let a=new rs({transparent:!0,depthWrite:!1,side:2,blending:i.hell?2:1,uniforms:{t:e.wind},vertexShader:`varying vec2 u; varying vec3 w; varying float nr; void main(){ u = uv; nr = float(gl_InstanceID); vec4 p = modelMatrix * instanceMatrix * vec4(position, 1.0); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }`,fragmentShader:`uniform float t; varying vec2 u; varying vec3 w; varying float nr;
      float r(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); } float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(r(i),r(i+vec2(1,0)),f.x), mix(r(i+vec2(0,1)),r(i+vec2(1,1)),f.x), f.y); }
      void main(){ vec4 c = vec4(1.0); float ab = distance(cameraPosition, w); ${r} gl_FragColor = c;
      #include <colorspace_fragment>
      }`}),o=new nt(t,a,n.length);return n.forEach((e,t)=>o.setMatrixAt(t,e)),o.frustumCulled=!1,o.renderOrder=i.reihe??4,e.gruppe.add(o),o}var Q=(e,t,n,r=.03,i=1)=>Math.min(e,t,n)<.21?new ii(e,t,n):L(e,t,n,r,i),p8=Math.PI,m8=[`#7d4f30`,`#8d5c38`,`#6b4229`],h8=[`#2f7f86`,`#3f8f6a`,`#a8452f`,`#4a6fa8`,`#8a5a8f`];function g8(t,n,r,i,a,o,s,c=!1){t.dazu(Q(a,o,.08,.02,1),U(c?`#ffdf9a`:`#3a4650`,c?.2:.35),{x:n,y:r,z:i}).dazu(V(a/2,a/2,.08,14),U(c?`#ffdf9a`:`#3a4650`,.35),{x:n,y:r+o/2,z:i,rx:p8/2}),t.dazu(new N(a/2+.06,.07,4,_a()>.6?10:5,p8),U(`#f3e4c4`,.9),{x:n,y:r+o/2,z:i+.03});for(let e of[-1,1])t.dazu(Q(.12,o,.12,.02,1),U(`#f3e4c4`,.9),{x:n+e*(a/2+.06),y:r,z:i+.03});if(t.dazu(Q(a+.4,.1,.26,.02,1),U(`#e2cba0`,.9),{x:n,y:r-o/2-.04,z:i+.06}).dazu(Q(.05,o,.05,.01,1),z(`#7d4f30`),{x:n,y:r,z:i+.05}).dazu(Q(a,.05,.05,.01,1),z(`#7d4f30`),{x:n,y:r,z:i+.05}),s){for(let c of[-1,1])if(t.dazu(Q(a*.5,o,.06,.02,1),e(s,.6),{x:n+c*(a*.78+.1),y:r,z:i+.06,ry:c*.2}),_a()>.6)for(let s=0;s<4;s++)t.dazu(Q(a*.4,.05,.03,.005,1),e(`#f0e2c4`,.7),{x:n+c*(a*.78+.1),y:r-o*.36+s*o*.24,z:i+.1,ry:c*.2})}}function _8(t){let n=new w,r=ta(t*31+5),i=6.7,a=2+ +(t%3==1),o=a*3+.3,s=U(`#fff6e6`,.93),c=h8[t%h8.length];if(n.dazu(Q(i,o,6,.06,1),s,{y:o/2}).dazu(Q(6.86,.9,6.16,.05,1),U(`#c9b08a`,.95),{y:.35}),_a()>.6)for(let e=0;e<12;e++)n.dazu(Q(.5+r()*.3,.26,.05,.03,1),U(e%2?`#b89a72`:`#d8c29c`,.95),{x:(r()-.5)*6.1000000000000005,y:.2+r()*.55,z:3.09});let l=t%2?-1.7:1.7;n.dazu(Q(1.3,2.1,.12,.03,1),e(c,.55),{x:l,y:1.2,z:3.06}).dazu(V(.65,.65,.12,14),e(c,.55),{x:l,y:2.25,z:3.06,rx:p8/2}).dazu(new N(.75,.12,4,10,p8),U(`#e8d2a6`,.9),{x:l,y:2.25,z:3.08});for(let e of[-1,1])n.dazu(Q(.22,2.2,.16,.03,1),U(`#e8d2a6`,.9),{x:l+e*.76,y:1.15,z:3.08});for(let e=0;e<6;e++)n.dazu(P(.045,6,4),U(`#d9b04a`,.4),{x:l+(e%2?.3:-.3),y:.6+Math.floor(e/2)*.6,z:3.13});if(n.dazu(Q(1.7,.18,.7,.03,1),U(`#cdb48c`,.95),{x:l,y:.02,z:3.35}),t%3==0){n.dazu(Q(2.7,2,.1,.02,1),U(`#4a3324`,.9),{x:-l,y:1.55,z:3.03}).dazu(Q(2.9,.14,.8,.02,1),z(`#a9703f`),{x:-l,y:.85,z:3.35});for(let t=0;t<8;t++)n.dazu(Q(.38,.06,1.7,.01,1),e(t%2?`#fff2d8`:c,.8),{x:-l-1.33+t*.38,y:2.75,z:3.75,rx:.42});for(let t=0;t<9;t++)n.dazu(t%3?P(.17,8,6):V(.12,.18,.4,8),t%3?e([`#e0662f`,`#d63b2a`,`#e9b73a`][t%3],.5):U(`#b9643a`),{x:-l-1.2+t*.3,y:1.1,z:3.42})}else g8(n,-l,1.7,3.03,1,1.15,c);for(let e=1;e<a;e++){let r=e*3+1.55;if(e===1&&t%2==0){let e=t%4?.9:-.9;n.dazu(Q(3.4,2.3,1.05,.05,1),z(m8[t%3]),{x:e,y:r,z:3.5});for(let t=0;t<4;t++){n.dazu(Q(.62,1.1,.06,.02,1),U(`#ffe3a0`,.25),{x:e-1.2+t*.8,y:r+.25,z:4.05});for(let i=0;i<3;i++)_a()>.6&&n.dazu(Q(.62,.035,.05,.005,1),z(`#5a3622`),{x:e-1.2+t*.8,y:r-.05+i*.3,z:4.09});n.dazu(Q(.6,.55,.05,.02,1),z(`#a9703f`),{x:e-1.2+t*.8,y:r-.72,z:4.05})}for(let t of[-1,0,1])n.dazu(K([e+t*1.4,r-1.9,3],[e+t*1.4,r-1.15,3.9],.1,5),z(`#5a3622`));n.dazu(Q(3.9,.12,1.5,.02,1),U(`#b5583a`,.9),{x:e,y:r+1.24,z:3.6,rx:.16}),g8(n,e>0?-2.3:2.3,r,3.03,.85,1.05,c)}else for(let i of[-2.1,0,2.1])(i!==0||t!==5)&&g8(n,i,r,3.03,.85,1.1,i?c:null,(t+e+i)%2>1);if(e===a-1&&t%2){n.dazu(Q(3,.14,1,.02,1),U(`#e2cba0`),{y:e*3+.7,z:3.5});for(let t=0;t<=8;t++)n.dazu(V(.025,.025,.7,5),U(`#3b3b40`,.5),{x:-1.4+t*.35,y:e*3+1.1,z:3.95});n.dazu(Q(3,.06,.06,.01,1),U(`#3b3b40`,.5),{y:e*3+1.46,z:3.95});for(let t=0;t<5;t++)n.dazu(P(.2,7,5),U(t%2?`#d83c5a`:`#4f8a3a`,.9),{x:-1.2+t*.6,y:e*3+.98,z:3.8})}}for(let i of[-1,1]){for(let r=0;r<a;r++)for(let a of[-1.4,1.3])if((t+r+ +(a>0)+ +(i>0))%3){let o=r*3+1.75;n.dazu(Q(.08,1.15,.8,.02,1),U((t+r)%2?`#3a4650`:`#ffdf9a`,.35),{x:i*3.37,y:o,z:a}).dazu(Q(.2,.1,1.15,.02,1),U(`#e2cba0`,.9),{x:i*3.41,y:o-.64,z:a}).dazu(Q(.14,.14,1.05,.02,1),U(`#f3e4c4`,.9),{x:i*3.4,y:o+.64,z:a});for(let t of[-1,1])n.dazu(Q(.07,1.15,.36,.02,1),e(c,.6),{x:i*3.41,y:o,z:a+t*.62})}if(_a()>.6){for(let e=0;e<7;e++)n.dazu(Q(.04,.2,.48,.02,1),U([`#c07a50`,`#b5683f`,`#cf8d62`][e%3],.95),{x:i*3.36,y:2.9+Math.floor(e/3)*.24,z:.1+e%3*.52-Math.floor(e/3)%2*.25});if((t+ +(i>0))%2)for(let e=0;e<12;e++)n.dazu(new cn(.34+r()*.2,0),U(e%5?`#5f8f3a`:`#d8408a`,.95),{x:i*3.4,y:.5+e*.4,z:-2.3+Math.sin(e*.9)*.35+e*.06,sx:.5})}}if(n.dazu(Q(7,.2,6.3,.04,1),U(`#e8d2a6`,.9),{y:o}),t%3==2){if(n.dazu(V(.4,7.7/Math.SQRT2,1.9,4),U(`#c0603a`,.9),{y:o+1,ry:p8/4,sz:7/7.7}),_a()>.6)for(let e=1;e<5;e++)n.dazu(V(7.7/Math.SQRT2*(1-e/5)+.1,7.7/Math.SQRT2*(1-e/5)+.18,.09,4),U(e%2?`#a84f34`:`#d07448`,.9),{y:o+.1+e*.37,ry:p8/4,sz:7/7.7})}else{for(let e of[-1,1])n.dazu(Q(6.9,.75,.2,.03,1),s,{y:o+.4,z:e*3}).dazu(Q(.2,.75,6,.03,1),s,{x:i/2*e,y:o+.4});for(let[e,t]of[[-1.6,-1.4],[1.6,-1.4],[-1.6,1.4],[1.6,1.4]])n.dazu(V(.05,.05,2.1,5),z(`#7d4f30`),{x:e-.9,y:o+1,z:t});for(let r=0;r<6;r++)n.dazu(Q(.6,.05,3.2,.01,1),e(r%2?`#fff2d8`:h8[(t+2)%5],.85),{x:-2.4+r*.6,y:o+2.05+Math.sin(r)*.05});for(let e=0;e<4;e++)n.dazu(j([[.12,0],[.26,.2],[.2,.42],[.24,.5]],9),U(`#b9643a`,.85),{x:2.6,y:o+.1,z:-2+e*1.2}).dazu(P(.28,7,5),U(`#5f9440`,.95),{x:2.6,y:o+.8,z:-2+e*1.2})}return n}function ex(e){let t=new w,n=2+ +(e%3==1),r=n*3+.3,i=h8[e%h8.length],a=(e,t,n)=>new ii(e,t,n);t.dazu(a(6.7,r,6),U(`#fff6e6`,.93),{y:r/2}).dazu(a(7,.2,6.3),U(`#e8d2a6`,.9),{y:r});for(let e=0;e<n;e++)for(let n of[-2,2])t.dazu(new q(e?.9:1.2,e?1.4:2),U(e?`#3a4650`:i,.6),{x:n,y:e*3+1.5,z:3.03});return e%2==0&&t.dazu(a(3.4,2.3,1),z(m8[e%3]),{x:e%4?.9:-.9,y:4.55,z:3.5}),e%3==2?t.dazu(new mi(.4,7.7/Math.SQRT2,1.9,4,1,!0),U(`#c0603a`,.9),{y:r+1,ry:p8/4}):t.dazu(a(6.9,.75,.2),U(`#fff6e6`,.93),{y:r+.4,z:3}),t}function tx(t){let n=new w,r=h8[(t*2+1)%5];for(let e of[-1.5,1.5])for(let t of[-.8,.8])n.dazu(V(.06,.06,t>0?2.3:2.8,6),z(`#8d5c38`),{x:e,z:t,y:(t>0?2.3:2.8)/2});for(let t=0;t<9;t++)n.dazu(Q(.385,.05,2.3,.01,1),e(t%2?`#fff4de`:r,.85),{x:-1.54+t*.385,y:2.56,z:.1,rx:.27}).dazu(nx(),e(t%2?`#fff4de`:r,.85),{x:-1.54+t*.385,y:2.24,z:1.23});n.dazu(Q(3,.1,1.5,.02,1),z(`#a9703f`),{y:.92,rx:.1}).dazu(Q(3,.75,.06,.02,1),z(`#8d5c38`),{y:.5,z:.7});for(let t=0;t<6;t++)n.dazu(Q(.4,.65,.04,.01,1),e(t%2?r:`#f0d9a8`,.8),{x:-1.25+t*.5,y:.52,z:.75});if(t===0)for(let e=0;e<10;e++){let t=-1.2+e%5*.6,r=e<5?.35:-.3,i=1-r*.1;n.dazu(V(.26,.2,.2,10),e%2?z(`#8d5c38`):U(`#b9783a`,.4),{x:t,y:i,z:r}).dazu(new ft(.25,.34,10),U([`#d8431f`,`#f0a51e`,`#8e2b1c`,`#e6c53a`,`#5f7d2a`,`#b5521f`,`#efe2b8`,`#7a3f22`,`#e0701f`,`#c23a4a`][e],.95),{x:t,y:i+.26,z:r})}else if(t===1)for(let t=0;t<5;t++){n.dazu(Q(.55,.22,1.1,.02,1),z(`#c98f56`),{x:-1.2+t*.6,y:1.05,rx:.1});for(let r=0;r<12;r++)n.dazu(P(.1,7,5),e([`#e0662f`,`#c8282a`,`#f0c93a`,`#7aa83a`,`#7a2f4a`][t],.45),{x:-1.2+t*.6+(r%3-1)*.16,y:1.2-Math.floor(r/3)*.02+r%2*.05,z:-.38+Math.floor(r/3)*.24})}else if(t===2)for(let e=0;e<12;e++)n.dazu(V(.13,.13,1.2,9),U([`#c8372d`,`#f0a92f`,`#1f8a8c`,`#7a3f86`,`#e8dcc0`,`#2f5fa0`][e%6],.95),{x:-1.25+e%6*.5,y:1.1+Math.floor(e/6)*.26,z:.05-Math.floor(e/6)*.3,rx:p8/2+.1});else if(t===3)for(let e=0;e<9;e++)rx(n,-1.3+e%5*.65,2-e%3*.16,e<5?.75:0,e);else for(let e=0;e<10;e++){let t=-1.25+e%5*.62,r=e<5?.35:-.35;e%2?n.dazu(j([[.1,0],[.22,.12],[.16,.34],[.1,.42],[.15,.5]],11),{farbe:`#c9703a`,rau:.25,metall:.8},{x:t,y:.98,z:r}):n.dazu(j([[.16,0],[.26,.24],[.24,.26],[.14,.03]],11),{farbe:`#d6ac66`,rau:.95,holz:1},{x:t,y:.98,z:r})}for(let e=0;e<3;e++){let r=-1.1+e*1.1;n.dazu(j([[.3,0],[.36,.22],[.31,.5],[.36,.56],[.26,.5]],10),U(`#cdb083`,.98),{x:r,z:1.25}).dazu(P(.28,9,5),U([`#d9882f`,`#6d4a2a`,`#c23a2a`,`#e8d9a8`,`#7d9440`][(e+t)%5],.98),{x:r,z:1.25,y:.5,sy:.5})}return n}function nx(){return new cs(.19,8,p8,p8)}function rx(e,t,n,r,i){let a=[`#ff8a3a`,`#3ab0c8`,`#e8465a`,`#8f6ad8`,`#ffd24a`,`#5ac07a`][i%6];e.dazu(K([t,n+.2,r],[t,n+.6,r],.012,3),U(`#8a6a3a`)).dazu(P(.18,10,7),{farbe:a,rau:.12},{x:t,y:n,z:r,sy:1.15}).dazu(G(.182,.018,12),{farbe:`#d9a84a`,rau:.3,metall:.8},{x:t,y:n,z:r,rx:p8/2}).dazu(V(.05,.12,.1,8),{farbe:`#d9a84a`,rau:.3,metall:.8},{x:t,y:n+.21,z:r}).dazu(P(.045,6,4),{farbe:`#d9a84a`,rau:.3,metall:.8},{x:t,y:n-.24,z:r})}function ix(){let t=new w;t.dazu(V(2.9,3,.2,8),U(`#d9c4a0`,.9),{y:.05}).dazu(V(2.3,2.35,.8,8),U(`#efe2c6`,.85),{y:.5}).dazu(V(2.05,2.05,.03,8),{farbe:`#4fb4c4`,rau:.05},{y:.84});for(let n=0;n<8;n++){let r=(n+.5)*p8/4;for(let i=-2;i<=2;i++)t.dazu(Q(.3,.42,.03,.005,1),e((n+i)%2?`#1f7f8c`:`#f6ead2`,.3),{x:Math.sin(r)*2.16+Math.cos(r)*i*.32,z:Math.cos(r)*2.16-Math.sin(r)*i*.32,y:.5,ry:r});t.dazu(Q(1.85,.12,.4,.03,1),U(`#d9c4a0`,.85),{x:Math.sin(r)*2.14,z:Math.cos(r)*2.14,y:.93,ry:r})}return t.dazu(V(.35,.5,1.5,8),U(`#efe2c6`,.85),{y:1.2}).dazu(j([[.2,0],[1.1,.35],[1.16,.46],[1,.42],[.1,.2]],16),U(`#f3e6c8`,.8),{y:1.75}).dazu(V(.98,.98,.03,16),{farbe:`#5fc0cc`,rau:.05},{y:2.12}).dazu(V(.12,.2,.8,8),U(`#efe2c6`),{y:2.4}).dazu(P(.24),{farbe:`#d9a84a`,rau:.25,metall:.8},{y:2.95}),t}function ax(){let e=new w,t=U(`#e8d3aa`,.9),n=U(`#cdb084`,.92);e.dazu(Q(4.4,1.2,4.4,.06,1),n,{y:.6});for(let r=0;r<3;r++){let i=3.7-r*.45,a=1.2+r*4.4;e.dazu(Q(i,4.4,i,.05,1),t,{y:a+2.2}).dazu(Q(i+.4,.28,i+.4,.05,1),n,{y:a+4.4});for(let t=0;t<4;t++){let o=t*p8/2;for(let t of[-1,1])e.dazu(Q(.28,4.2,.2,.03,1),n,{x:Math.sin(o)*i/2+Math.cos(o)*t*(i/2-.2),z:Math.cos(o)*i/2-Math.sin(o)*t*(i/2-.2),y:a+2.1,ry:o});if(r<2)e.dazu(Q(.7,1.5,.1,.03,1),U(`#3f4a52`,.4),{x:Math.sin(o)*(i/2+.02),z:Math.cos(o)*(i/2+.02),y:a+2.2,ry:o}).dazu(V(.35,.35,.1,12),U(`#3f4a52`,.4),{x:Math.sin(o)*(i/2+.02),z:Math.cos(o)*(i/2+.02),y:a+2.95,rx:p8/2,ry:o});else{let t=Math.sin(o)*(i/2+.08),n=Math.cos(o)*(i/2+.08);e.dazu(fa(.95),U(`#fffaf0`,.5),{x:t,z:n,y:a+2.5,ry:o}).dazu(G(.98,.09,24),{farbe:`#d9a84a`,rau:.3,metall:.7},{x:t,z:n,y:a+2.5,ry:o});for(let r=0;r<12;r++)e.dazu(Q(.06,.16,.03,.005,1),U(`#3a2c22`),{x:t+Math.cos(o)*Math.sin(r*p8/6)*.78+Math.sin(o)*.02,z:n-Math.sin(o)*Math.sin(r*p8/6)*.78+Math.cos(o)*.02,y:a+2.5+Math.cos(r*p8/6)*.78,ry:o,rz:-r*p8/6});e.dazu(Q(.07,.6,.03,.01,1),U(`#8a2f22`),{x:t+Math.sin(o)*.04,z:n+Math.cos(o)*.04,y:a+2.75,ry:o}).dazu(Q(.45,.07,.03,.01,1),U(`#8a2f22`),{x:t+Math.sin(o)*.04+Math.cos(o)*.2,z:n+Math.cos(o)*.04-Math.sin(o)*.2,y:a+2.5,ry:o})}}}return e.dazu(V(.1,1.9,2.3,8),U(`#5f8f94`,.5),{y:15.9}).dazu(P(.22),{farbe:`#d9a84a`,rau:.25,metall:.8},{y:17.2}),e}function ox(){let e=new w,t=U(`#ecd9b2`,.92),n=U(`#8fa6a4`,.6);e.dazu(Q(12,4,9,.08,1),t,{y:2}).dazu(Q(12.4,.35,9.4,.05,1),U(`#cdb084`),{y:4.05});for(let[i,a,o]of[[0,0,3],[-4.2,2.4,1.4],[4.2,2.4,1.4],[-4.2,-2.4,1.4],[4.2,-2.4,1.4]]){e.dazu(V(o,o*1.05,.9,12),t,{x:i,z:a,y:4.5}).dazu(new r(o,16,7,0,p8*2,0,p8/2),n,{x:i,z:a,y:4.9,sy:.82}).dazu(P(o*.08+.05),{farbe:`#d9a84a`,rau:.3,metall:.8},{x:i,z:a,y:4.95+o*.82});for(let t=0;t<10;t++){let n=t*p8/5;e.dazu(P(o*.09,6,4),U(`#fff3c4`,.2),{x:i+Math.sin(n)*o*.72,z:a+Math.cos(n)*o*.72,y:4.9+o*.57})}}for(let t of[-4,-1.4,1.4,4])g8(e,t,2,4.53,1.1,1.6,null);return e}function sx(){let t=new w;t.dazu(new r(1.5,14,8,0,p8*2,0,p8/2),U(`#b8764a`,.95),{sy:1.05}).dazu(Q(.9,.9,.5,.05,1),U(`#2a1c14`),{y:.45,z:1.3}).dazu(Q(.6,.5,.52,.05,1),U(`#ff8a2a`,.2),{y:.35,z:1.32}).dazu(V(.26,.34,1.4,9),U(`#a5653c`,.95),{y:1.9});for(let n=0;n<16;n++){let r=1+n*.27,i=2.3+n%3*.5,a=.8+s8(n)*.9;t.dazu(j([[.14,0],[.3,.25],[.24,.55],[.13,.68],[.2,.78]],10),n%4==3?e(`#1f7f8c`,.25):U([`#c9703f`,`#b55c33`,`#d98a56`][n%3],.85),{x:Math.sin(r)*i,z:Math.cos(r)*i,sx:a,sy:a,sz:a})}return t}function cx(){let e=new w;e.dazu(V(.45,.45,.05,16),{farbe:`#d9a84a`,rau:.3,metall:.7},{y:.52}).dazu(V(.05,.25,.5,8),z(`#7d4f30`),{y:.25}).dazu(j([[.1,0],[.16,.1],[.08,.24],[.1,.28]],10),{farbe:`#c9703a`,rau:.25,metall:.8},{y:.55});for(let t=0;t<4;t++){let n=t*p8/2+.4;e.dazu(V(.04,.03,.1,7),U(`#c8432a`,.2),{x:Math.sin(n)*.28,z:Math.cos(n)*.28,y:.6}).dazu(Q(.42,.34,.42,.04,1),z(`#a9703f`),{x:Math.sin(n)*.95,z:Math.cos(n)*.95,y:.17,ry:n}).dazu(Q(.46,.12,.46,.05,1),U(h8[t],.95),{x:Math.sin(n)*.95,z:Math.cos(n)*.95,y:.39,ry:n})}return e}function lx(){let t=new w().dazu(j([[.22,0],[.42,.3],[.36,.62],[.42,.7]],12),e(`#1f7f8c`,.3)).dazu(V(.08,.12,1.3,7),z(`#8a6a42`),{y:1.2});for(let e=0;e<9;e++){let n=e*.7;for(let r=0;r<3;r++)t.dazu(Q(.17-r*.04,.02,.42,.005,1),U(e%2?`#5f9a3a`:`#7ab04a`,.9),{x:Math.sin(n)*(.2+r*.36),z:Math.cos(n)*(.2+r*.36),y:1.95+[.05,.08,-.08][r],ry:n,rx:[-.3,.2,.65][r]})}return t}function ux(){let e=new w;for(let t=0;t<9;t++)e.dazu(Q(2.6,.24*(t+1),.42,.02,1),U(t%2?`#d8c29c`:`#e8d6b2`,.92),{y:.12*(t+1),z:1.7-t*.42});for(let t of[-1,1])for(let n=0;n<4;n++)e.dazu(j([[.12,0],[.24,.18],[.2,.4]],9),U(`#b9643a`,.85),{x:t*1.1,y:.24*(n*2+1.6),z:1.55-n*.84}).dazu(P(.24,7,5),U([`#d83c5a`,`#5f9440`,`#f0a92f`,`#8f5ab0`][n],.95),{x:t*1.1,y:.24*(n*2+1.6)+.55,z:1.55-n*.84});return e.dazu(Q(3.1,2.3,.4,.04,1),U(`#e8d3aa`,.9),{y:1.1,z:-2.1}),e}async function dx(e,t){let n=e.strecke,r=n.laenge,i=e.gelaende,a=e.rnd,o={},s=e=>o[e]??=[],c=[`#ffe2b0`,`#f6c79a`,`#fff0d2`,`#e8b894`,`#f3d8a8`,`#d9e4dc`,`#f7cdb8`,`#ffe9a8`];for(let[t,n]of[[.035,1],[.06,-1]])c8(e,s(`brunnen`),t*r,n,1.4,3.2,{versuche:8});c8(e,s(`turm`),.05*r,1,6,3.2,{versuche:12}),c8(e,s(`turm`),.735*r,-1,5,3.2,{versuche:12}),c8(e,s(`bad`),.3*r,-1,5,7,{versuche:10}),c8(e,s(`bad`),.69*r,1,5,7,{versuche:10});for(let[t,n]of[[.66,-1],[.72,-1],[.7,1]])c8(e,s(`topf`),t*r,n,.8,2.6,{versuche:6});fo(.4,()=>(fx(e),new w));for(let[t,i]of[[`gewuerze`,34],[`stoffe`,22],[`platz`,22],[`daecher`,12]]){let o=n.plan.abschnitte.find(e=>e.art===t),c=(o.bis-o.von+1)%1;for(let n=0;n<i;n++)for(let l=0;l<8&&!c8(e,s(`stand`+(t===`stoffe`?2+n%2:t===`gewuerze`?[0,1,4][n%3]:n%5)),(o.von+(n+.5)/i*c)*r+(l%2?1:-1)*l*.9,n%2?1:-1,.15,1.75,{dreh:(a()-.5)*.12,eben:!0,weg:0});l++);}for(let t=0;t<12;t++)c8(e,s(`treppe`),(.24+t*.015)*r,t%2?1:-1,.2,1.7,{eben:!0,weg:0});for(let t=0;t<r;t+=2.2)for(let r of[1,-1]){let i=Math.floor(a()*6),o=n.abschnitt(t),l=o===`platz`?6.5:o===`hof`?5:.35;c8(e,s(`haus`+i),t,r,l,3.25,{farbe:c[Math.floor(a()*c.length)],eben:!0,dreh:(a()-.5)*.06,weg:.1})}t(.6);for(let t=0;t<r;t+=2.6)for(let n of[1,-1])c8(e,s(`haus`+Math.floor(a()*6)),t+a(),n,3.8+a()*5,3.3,{farbe:c[Math.floor(a()*c.length)],s:1+a()*.3,dreh:Math.floor(a()*4)*p8/2,weg:.6});let l=n.haupt,d=[],f=[];for(let t=0;t<1500;t++){let t=Math.floor(a()*l.n),n=a()*p8*2,r=18+a()*120,o=l.x[t]+Math.sin(n)*r,p=l.z[t]+Math.cos(n)*r,m=i.nah(o,p).d>48;e.frei(o,p,m?1.5:3.6,3)&&(e.belege(o,p,m?1.5:3.6),m?(a()<.5?d:f).push({m:$(o,i.hoehe(o,p,!0)-.15,p,a()*6,.8+a()*.7)}):s(`haus`+Math.floor(a()*6)).push({m:$(o,i.hoehe(o,p,!0)-.3,p,Math.floor(a()*4)*p8/2+.3,1+a()*.35),farbe:new u(c[Math.floor(a()*c.length)])}))}for(let[t,n]of[[`platz`,16],[`stoffe`,5],[`treppen`,6],[`hof`,5],[`daecher`,5]])e.streue(t,n,[.2,1.4],1.1,e=>s(`tee`).push({m:$(e.x,e.y,e.z,a()*6)}));for(let[t,n]of[[`platz`,26],[`stoffe`,8],[`treppen`,14],[`hof`,12],[`gewuerze`,8],[`daecher`,12]])e.streue(t,n,[.15,1],.45,e=>s(`palme`).push({m:$(e.x,e.y,e.z,a()*6,.9+a()*.35)}));e.streue(`hof`,9,[.3,3],1.1,e=>s(`kisten`).push({m:$(e.x,e.y,e.z,a()*6)})),e.streue(`gewuerze`,6,[.2,1],.8,e=>s(`faesser`).push({m:$(e.x,e.y,e.z,a()*6)}));for(let t of[`platz`,`stoffe`,`treppen`,`daecher`,`hof`,`gewuerze`])e.streue(t,4,[.15,.4],.35,e=>s(`laterne`).push({m:$(e.x,e.y,e.z,e.w)}));for(let t=0;t<6;t++){let n=o[`haus`+t]??[];if(n.length){let r=_t(),i=e=>[{geo:e.geometrie(),mat:r}];e.schar(new g6(i(fo(.62,()=>_8(t))),n,{weit:230,fern:i(fo(.34,()=>_8(t))),fernAb:14,weiter:i(ex(t)),weiterAb:36}))}}for(let t=0;t<5;t++)e.bauSchar(()=>tx(t),o[`stand`+t]??[],110,!0,16);e.bauSchar(ix,s(`brunnen`),160),e.bauSchar(ax,s(`turm`),420,!0,60),e.bauSchar(ox,s(`bad`),250,!0,45),e.bauSchar(sx,s(`topf`),120,!0,24),e.bauSchar(cx,s(`tee`),60,!0,14),e.bauSchar(lx,s(`palme`),70,!0,14),e.bauSchar(ux,s(`treppe`),110,!0,22),e.bauSchar(hb,s(`laterne`),110),await l8(e,`zypresse`,d,260,{fern:`zypresse_fern`,fernAb:30}),await l8(e,`olivenbaum`,f,230,{fern:`olivenbaum_fern`,fernAb:26}),await l8(e,`kisten`,s(`kisten`),90,{fern:`kisten_fern`,fernAb:14}),await l8(e,`faesser`,s(`faesser`),90,{fern:`faesser_fern`,fernAb:14}),t(.8);let p=[],m=new w,h=e=>new u(e),g=M,_=e=>{let[t,n,r]=[[`#c8322a`,`#f2b233`,`#fff0cf`],[`#1f6f8c`,`#f4e6c4`,`#e0662f`],[`#7a2f5a`,`#f0a92f`,`#f7dfc0`],[`#2f7f5a`,`#fff0cf`,`#d9432f`],[`#d9792a`,`#8a2f22`,`#ffe9b8`]][e%5].map(h);return(e,i)=>{let a=Math.max(Math.abs(e-.5),Math.abs(i-.5));if(a>.43)return n;if(a>.36)return t;let o=(Math.floor(e*14)+Math.floor(i*10))%2,s=Math.abs(e*3.5%1-.5)+Math.abs(i*2.5%1-.5);return s<.28?r:s<.44?n:o?t:t.clone().multiplyScalar(.82)}},v=e=>{let t=h([`#c8322a`,`#1f7f8c`,`#e08a2a`,`#7a3f86`][e%4]),n=h(`#fff4de`);return e=>Math.floor(e*11)%2?t:n},y=0,b=(t,r,i,a)=>{let o=e.rand(t)+.9,s=n.punkt(t,o),c=n.punkt(t,-o),l=n.punkt(t+r,-o),u=n.punkt(t+r,o),d=y++;p.push(u8(new g(s.x,s.y+i,s.z),new g(c.x,c.y+i+.6,c.z),new g(l.x,l.y+i+.6,l.z),new g(u.x,u.y+i,u.z),.75,a?v(d):_(d)));for(let e of[s,c,l,u])m.dazu(K([e.x,e.y-.3,e.z],[e.x,e.y+i+.7,e.z],.08,5),z(`#7d4f30`))};for(let e=.1;e<.232;e+=.0095)Math.abs(n.kruemmung(e*r))<.035&&b(e*r,3.4+a()*2.6,5.2+a()*.9,0);for(let e=.765;e<.925;e+=.012)Math.abs(n.kruemmung(e*r))<.035&&Math.abs(e-.812)>.02&&b(e*r,4+a()*3,5.3+a()*.8,1);for(let e of[.335,.4,.45,.6])Math.abs(n.kruemmung(e*r))<.035&&b(e*r,3.6,5.8,1);d8(e,p,.07);for(let t of[.018,.07,.092,.122,.2,.26,.36,.43,.61,.78,.86,.945]){let i=t*r,a=e.rand(i)+.9,o=n.punkt(i,a),s=n.punkt(i+3,-a);for(let e of[o,s])m.dazu(K([e.x,e.y-.3,e.z],[e.x,e.y+5.3,e.z],.07,5),z(`#6b4229`));let c=e=>[o.x+(s.x-o.x)*e,o.y+(s.y-o.y)*e+5.2-4*e*(1-e)*.8,o.z+(s.z-o.z)*e];for(let e=0;e<10;e++)if(m.dazu(K(c(e/10),c((e+1)/10),.018,3),U(`#5a4a36`)),e){let n=c(e/10);fo(.45,()=>(rx(m,n[0],n[1]-.6,n[2],e+Math.round(t*100)),m))}}{let t=m.netz();t.castShadow=!1,e.gruppe.add(t)}for(let t of s(`brunnen`)){let n=new M().setFromMatrixPosition(t.m);f8(e,new mi(1.12,1.35,1.3,20,1,!0),[$(n.x,n.y+1.5,n.z,0)],`float f = n(vec2(u.x * 34.0, u.y * 3.0 + t * 2.4)); c = vec4(0.86, 0.96, 1.0, smoothstep(0.45, 0.75, f) * 0.6);`)}}function fx(t){let n=t.strecke,r=n.ast,i=n.plan.abkuerzung.halb+.9,a=new w,o=[`#f3d3a2`,`#eab58c`,`#fff0d2`,`#e3c39a`,`#f7cdb8`];for(let s of[-1,1])for(let c=1;c<r.n-2;c+=2){let l=(e,t)=>[r.x[e]+Math.cos(r.w[e])*t*s,r.y[e],r.z[e]-Math.sin(r.w[e])*t*s],u=l(c,i),d=l(Math.min(r.n-1,c+2),i),f=(u[0]+d[0])/2,p=(u[2]+d[2])/2,m=n.naechste(n.haupt,f,p);if(Math.abs(m.q)-n.mische(n.haupt,n.haupt.halb,m.s)-n.rand<.5)continue;let h=t.gelaende.hoehe(f,p)-.6,g=(u[1]+d[1])/2+.55,_=g-h,v=Math.hypot(d[0]-u[0],d[2]-u[2])+.12,y=Math.atan2(d[0]-u[0],d[2]-u[2]),b=Math.floor(c/8),x=o[(b+(s>0?2:0))%5];if(a.dazu(Q(.34,_,v,.02,1),U(x,.93),{x:f,z:p,y:h+_/2,ry:y,rx:0}).dazu(Q(.46,.12,v,.02,1),U(`#c9764a`,.85),{x:f,z:p,y:g,ry:y}),_>3.4&&c%4==1){let t=[Math.cos(y)*s,-Math.sin(y)*s],n=f+t[0]*.2,r=p+t[1]*.2,i=g-2.1;a.dazu(Q(.08,1.2,.85,.02,1),U(c%8==1?`#ffdf9a`:`#3a4650`,.3),{x:n,z:r,y:i,ry:y}).dazu(Q(.14,.12,1.15,.02,1),U(`#f3e4c4`),{x:n,z:r,y:i+.66,ry:y}).dazu(Q(.2,.1,1.15,.02,1),U(`#f3e4c4`),{x:n,z:r,y:i-.65,ry:y});for(let o of[-1,1])a.dazu(Q(.08,1.2,.36,.02,1),e(h8[b%5],.6),{x:n+Math.sin(y)*o*.64+t[0]*.05,z:r+Math.cos(y)*o*.64+t[1]*.05,y:i,ry:y})}c%6==1&&a.dazu(j([[.12,0],[.24,.18],[.2,.4]],9),U(`#b9643a`,.85),{x:f,z:p,y:g+.05}).dazu(P(.27,7,5),U([`#d83c5a`,`#5f9440`,`#f0a92f`,`#8f5ab0`][b%4],.95),{x:f,z:p,y:g+.6}),t.belege(f,p,.9)}let s=a.netz();s.castShadow=!0,t.gruppe.add(s)}var px=Math.PI,mx=U(`#fdf9f0`,.9),hx=[`#c9643a`,`#b9552f`,`#d67a4c`],gx=`#1f63b0`;function _x(e,t,n,r,i){let a=Math.atan2(i,n/2+.4),o=Math.hypot(i,n/2+.4)+.2,s=_a()>.6?14:1;for(let c of[-1,1])for(let l=0;l<s;l++)e.dazu(s>1?V((t+.7)/s*.55,(t+.7)/s*.55,o,6):Q(t+.7,o,.2),U(hx[l%3],.9),{x:s>1?-(t+.7)/2+(l+.5)*(t+.7)/s:0,y:r+i/2+.05,z:c*(n/4+.2),rx:-c*(px/2-a),sz:s>1?.55:1});for(let a of[-1,1]){let o=new fn;o.setAttribute(`position`,new T(a>0?[t/2,r,n/2,t/2,r,-n/2,t/2,r+i,0]:[-t/2,r,-n/2,-t/2,r,n/2,-t/2,r+i,0],3)),o.computeVertexNormals(),e.dazu(o,mx)}e.dazu(K([-t/2-.35,r+i+.1,0],[t/2+.35,r+i+.1,0],.14,6),U(hx[1],.9))}function e5(t,n,r,i,a,o=1){t.dazu(j([[.1*o,0],[.17*o,.22*o]],8),a%3?U(`#c9643a`):e(gx,.3),{x:n,y:r,z:i}).dazu(P(.19*o,7,5),U([`#e23a5c`,`#f04a3a`,`#ff7ab0`,`#f6c53a`,`#c04ad0`][a%5],.95),{x:n,y:r+.33*o,z:i})}function t5(t){let n=new w,r=6.6,i=5.8,a=t%2?1:2,o=a*2.9+.2,s=i/2,c=[gx,`#c98a2a`,`#2f8f8a`,`#8a4a2a`][t%4];n.dazu(Q(r,o,i,.07,1),mx,{y:o/2}).dazu(Q(6.659999999999999,.8,5.859999999999999,.04,1),U(c,.9),{y:.36});let l=t%2?1.5:-1.5;n.dazu(Q(1.2,2.2,.12,.03,1),z(`#8d5c38`),{x:l,y:1.15,z:s}).dazu(Q(1.55,.2,.2,.03,1),U(c),{x:l,y:2.35,z:s});for(let e of[-1,1])n.dazu(Q(.16,2.4,.18,.03,1),U(c),{x:l+e*.7,y:1.2,z:s});n.dazu(P(.06),x(`#d9b04a`),{x:l+.42,y:1.15,z:3});let u=(e,r)=>{if(n.dazu(Q(.95,1.15,.08,.02,1),U(`#3c5566`,.25),{x:e,y:r,z:s}).dazu(Q(1.25,.12,.28,.02,1),U(c),{x:e,y:r-.66,z:2.98}).dazu(Q(1.2,.14,.16,.02,1),U(c),{x:e,y:r+.66,z:2.9299999999999997}),_a()>.6){for(let t=0;t<6;t++)n.dazu(V(.018,.018,1.15,4),U(`#2a2c30`),{x:e-.4+t*.16,y:r,z:3.06});n.dazu(Q(.95,.03,.03,.005,1),U(`#2a2c30`),{x:e,y:r,z:3.06})}for(let i=0;i<4;i++)e5(n,e-.42+i*.28,r-.6,3.1,i+t,.62)};if(u(-l,1.6),a>1){u(l,4.5),n.dazu(Q(2.3,.14,.95,.03,1),U(`#efe6d2`),{x:-l*.9,y:3.2,z:3.35}).dazu(Q(1.1,2,.1,.02,1),e(c,.6),{x:-l*.9,y:4.25,z:s});for(let e=0;e<=9;e++)n.dazu(V(.022,.022,.85,4),U(`#2a2c30`),{x:-l*.9-1.08+e*.24,y:3.68,z:3.78});n.dazu(Q(2.3,.05,.05,.01,1),U(`#2a2c30`),{x:-l*.9,y:4.1,z:3.78});for(let e=0;e<5;e++)e5(n,-l*.9-.9+e*.45,3.28,3.62,e,.9)}for(let e=0;e<6;e++)e5(n,l*-.2+e%3*.55-.4,e<3?1.5:2.2,3.02,e+t*2,.75);if(e5(n,l-1.05,0,3.25,1,1.7),e5(n,l+1.05,0,3.25,4,1.7),t%4==3){for(let e of[-1,1])n.dazu(Q(6.699999999999999,.6,.18,.03,1),mx,{y:o+.25,z:e*(i/2-.05)}).dazu(Q(.18,.6,i,.03,1),mx,{x:e*(r/2-.05),y:o+.25});for(let e=0;e<4;e++)e5(n,-2+e*1.3,o,1.6,e,1.6)}else _x(n,r,i,o,1.5);return n.dazu(Q(.7,1.1,.7,.04,1),mx,{x:r*.28,y:o+1.35,z:-1.2}).dazu(Q(.85,.14,.85,.03,1),U(hx[0]),{x:r*.28,y:o+1.95,z:-1.2}),n}function n5(){let e=new w;e.dazu(Q(7,6,10,.08,1),mx,{y:3,z:-4}).dazu(Q(3.6,11,3.6,.08,1),mx,{y:5.5,x:2.2,z:1.2}).dazu(Q(4,.35,4,.05,1),U(`#d9a24a`),{y:11,x:2.2,z:1.2});for(let t of[-1.4,1.4])for(let n of[-1.4,1.4])e.dazu(Q(.8,2.6,.8,.05,1),mx,{x:2.2+t,y:12.4,z:1.2+n});return e.dazu(Q(3.9,.4,3.9,.05,1),U(`#d9a24a`),{x:2.2,y:13.9,z:1.2}).dazu(V(.1,2.5,2.4,4),U(hx[0]),{x:2.2,y:15.2,z:1.2,ry:px/4}).dazu(P(.22),x(`#d9b04a`),{x:2.2,y:16.5,z:1.2}),e.dazu(j([[.05,.9],[.4,.75],[.5,.2],[.72,0]],14),x(`#b98a3a`),{x:2.2,y:12,z:1.2}).dazu(Q(1.8,3,.2,.04,1),z(`#6b4229`),{x:-1.4,y:1.5,z:1.05}).dazu(V(.9,.9,.2,14),z(`#6b4229`),{x:-1.4,y:3,z:1.05,rx:px/2}).dazu(G(.7,.12,18),U(`#d9a24a`),{x:-1.4,y:4.8,z:1.06}).dazu(V(.66,.66,.08,16),U(`#4a7fa8`,.2),{x:-1.4,y:4.8,z:1.05,rx:px/2}),e.dazu(Q(7.5,.3,5.6,.04,1),U(hx[1]),{y:6.7,x:-2,z:-4,rz:.32}).dazu(Q(5.2,.3,10.4,.04,1),U(hx[0]),{y:6.75,x:1.9,z:-4,rz:-.32}),e}function r5(){let t=new w;t.dazu(V(3,3.4,1.2,14),U(`#d8c7a4`,.95),{y:.5}).dazu(V(1.35,2.1,12,18),mx,{y:7});for(let n of[4,8])t.dazu(V(1.35+(13-n)*.0625+.02,1.42+(13-n)*.0625+.05,1.6,18),e(gx,.5),{y:n});t.dazu(V(2,1.5,.4,16),U(`#efe6d2`),{y:13.1}).dazu(G(1.95,.05,22),U(`#2a2c30`),{y:14,rx:px/2}).dazu(V(1,1,1.7,12),{farbe:`#fff2b0`,rau:.05},{y:14.2}).dazu(V(.1,1.35,1.1,12),e(`#d8402c`,.4),{y:15.6}).dazu(P(.2),x(`#d9b04a`),{y:16.3});for(let e=0;e<14;e++){let n=e*px/7;t.dazu(V(.03,.03,.8,4),U(`#2a2c30`),{x:Math.sin(n)*1.95,z:Math.cos(n)*1.95,y:13.65})}return t.dazu(Q(1.1,2,.3,.04,1),z(`#8d5c38`),{y:2,z:2}),t}function i5(e){let t=new w,n=_a()>.6;t.dazu(K([0,-.2,0],[.35,3.4,.1],.24,7),z(`#8a5a3a`)).dazu(K([.35,3.3,.1],[.1,5.6,0],.18,6),z(`#8a5a3a`));for(let n=0;n<5;n++){let r=n*1.26+e;t.dazu(K([.2,4.6,0],[Math.sin(r)*1.9,6.2,Math.cos(r)*1.9],.09,5),z(`#7a4e32`))}for(let r=0;r<11;r++){let i=r*2.4+e,a=Math.sqrt(r/11)*2.7;t.dazu(new cn(1.25-r*.03,+!!n),U([`#4f8038`,`#5f9440`,`#3f6f32`][r%3],.95),{x:Math.sin(i)*a,y:6.6-a*.12,z:Math.cos(i)*a,sy:.48,ry:i})}return t}function a5(){let e=new w;for(let t=0;t<16;t++){let n=t*2.4,r=.3+t/16*.95,i=1-t*.018;e.dazu(new ft(.11,i,4),U(t%2?`#7fa08a`:`#93b49a`,.7),{x:Math.sin(n)*i*.42*Math.sin(r),y:.06+i*.46*Math.cos(r),z:Math.cos(n)*i*.42*Math.sin(r),ry:n,rx:r,sz:.4})}return e}function o5(){let t=new w,n=ta(4),r=(i,a,o,s,c,l,u)=>{if(t.dazu(P(.34*s,9,6),U([`#6f9f4a`,`#83b058`,`#5f8f42`][u%3],.8),{x:i,y:a+.36*s,z:o,sy:1.3,sz:.28,ry:c,rz:l}),u<3)for(let e=0;e<2;e++)r(i+Math.cos(c)*(e?.3:-.28)*s,a+.62*s,o-Math.sin(c)*(e?.3:-.28)*s,s*.84,c+(n()-.5)*1.4,(e?-1:1)*.4,u+1);else for(let n=0;n<2;n++)t.dazu(P(.07,6,4),e(n?`#e2542f`:`#f0a92f`,.5),{x:i+(n?.12:-.1),y:a+.82*s,z:o})};return r(0,0,0,1.1,.3,0,0),r(.5,0,.25,.9,1.4,.2,1),t}function s5(){let t=new w;for(let e=0;e<7;e++)t.dazu(new cn(.62,1),U([`#4f8a3a`,`#5f9a44`][e%2],.95),{x:Math.sin(e*2.4)*.5*(e%3),y:.55+e%3*.3,z:Math.cos(e*2.4)*.5*(e%3),sy:.8});for(let n=0;n<46;n++){let r=n*2.4,i=.35+n/46*1.15,a=1.2*Math.sqrt(Math.max(.05,1-((i-.7)/.95)**2));t.dazu(new cs(.13,5),e([`#e0308a`,`#f04aa0`,`#c8207a`][n%3],.7),{x:Math.sin(r)*a,y:i,z:Math.cos(r)*a,ry:r,rx:-.4})}return t}function c5(t){let n=new w;n.dazu(P(1,16,8),e(`#ffffff`,.4),{y:.25,sx:.9,sy:.5,sz:2.7}).dazu(P(1,16,8),e(t,.4),{y:.05,sx:.88,sy:.4,sz:2.65}).dazu(Q(1.4,.1,4,.03,1),z(`#c98f56`),{y:.62}).dazu(V(.06,.08,6.6,7),z(`#e2c08a`),{y:3.8,z:.4});for(let[e,r,i,a]of[[.25,-2.2,5.6,`#fffaf0`],[.55,2.4,4.7,t]])for(let t of[0,1]){let o=new fn,s=[0,1.2,e,.35,1.2,r,.06,1.2+i,e];o.setAttribute(`position`,new T(t?[...s.slice(0,3),...s.slice(6),...s.slice(3,6)]:s,3)),o.computeVertexNormals(),n.dazu(o,U(a,.9))}return n}function l5(t){let n=new w,r=[gx,`#e2503c`,`#f2b632`][t%3];n.dazu(V(.04,.04,2.3,6),z(`#e2c08a`),{y:1.1});for(let t=0;t<10;t++)n.dazu(new ft(1.35,.55,2,1,!0,t/10*px*2,px/5),e(t%2?`#fffaf0`:r,.8),{y:2.3});n.dazu(Q(.65,.1,1.7,.03,1),e(u5(t),.8),{x:1.1,y:.3}).dazu(Q(.65,.1,.8,.03,1),e(u5(t),.8),{x:1.1,y:.55,z:-1,rx:.75});for(let e of[-.6,.6])n.dazu(Q(.6,.26,.07,.01,1),z(`#c98f56`),{x:1.1,y:.13,z:e});return n}var u5=e=>[`#fff3d8`,`#8fd0e0`,`#ffd98a`][e%3];function d5(){let t=new w;t.dazu(Q(4.6,.1,1,.03,1),z(`#d2a066`),{y:.72}).dazu(Q(4.62,.03,.6,.01,1),e(`#ffffff`,.9),{y:.785});for(let e of[-1.9,1.9])for(let n of[-.35,.35])t.dazu(Q(.1,.7,.1,.02,1),z(`#a9703f`),{x:e,z:n,y:.35});for(let n=0;n<6;n++){let r=-1.9+n*.76;t.dazu(j([[.18,0],[.26,.05],[.2,.18],[.16,.16]],12),n%2?e(`#e2503c`,.3):e(gx,.3),{x:r,y:.8});for(let e=0;e<7;e++)t.dazu(P(.055,6,4),U([`#a5653c`,`#c98a4a`,`#8a4f2c`][e%3]),{x:r+Math.sin(e*.9)*.1*!!e,z:Math.cos(e*.9)*.1*!!e,y:.99+(e?0:.04)})}return t}function f5(e){let t=new w,n=new dt;n.moveTo(-e-1.8,-.5),n.lineTo(-e-1.8,8),n.lineTo(e+1.8,8),n.lineTo(e+1.8,-.5),n.lineTo(e,-.5),n.lineTo(e,2.8000000000000003),n.absellipse(0,2.8000000000000003,e,3.6,0,px,!1),n.lineTo(-e,-.5),n.closePath(),t.dazu(new gt(n,{depth:1.8,bevelEnabled:!1,curveSegments:16}).translate(0,0,-.9),mx),t.dazu(Q(e*2+4.2,.35,2.3,.05,1),U(`#d9a24a`),{y:8.100000000000001});for(let n=0;n<16;n++)t.dazu(V(.22,.26,2.5,6),U(hx[n%3]),{x:-e-1.7+(n+.5)*(e*2+3.4)/16,y:8.350000000000001,rx:px/2});t.dazu(Q(1.8,1.9,1.1,.05,1),mx,{y:9.5}).dazu(V(.5,.5,1.14,12),U(`#6a4a30`),{y:9.600000000000001,rx:px/2}).dazu(j([[.05,.6],[.25,.5],[.32,.1],[.45,0]],12),x(`#b98a3a`),{y:9.25,z:.5}).dazu(Q(2.2,.25,1.5,.04,1),U(hx[0]),{y:10.55});for(let n of[-1,1])for(let r of[-1,1])for(let i=0;i<5;i++)e5(t,r*(e+.9),1.2+i*.85,n*1.02,i,1.1);return t}function p5(e){let t=e.gelaende,n=e.guete===`niedrig`?110:170,r=[],i=[],a=[];for(let e=0;e<=n;e++)for(let o=0;o<=n;o++){let s=-420+1040*o/n,c=-620+1040*e/n;r.push(s,0,c);let l=n6.land(s,c);if(i.push(l>60?9:l<-60?-12:t.hoehe(s,c)),o&&e){let t=(e-1)*(n+1)+o-1,r=t+n+1;[t,t+1,r,r+1].some(e=>i[e]<2.5)&&a.push(t,r,t+1,t+1,r,r+1)}}let o=new fn;o.setAttribute(`position`,new T(r,3)),o.setAttribute(`tief`,new T(i,1)),o.setIndex(a);let s=new rs({fog:!0,uniforms:{t:e.wind,uS:{value:e.sonnenRichtung},...D.clone(J.fog)},vertexShader:`attribute float tief; varying float d; varying vec3 w;
#include <fog_pars_vertex>
void main(){ d = tief; w = (modelMatrix * vec4(position, 1.0)).xyz; vec4 mvPosition = viewMatrix * vec4(w, 1.0); gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}`,fragmentShader:`uniform float t; uniform vec3 uS; varying float d; varying vec3 w;
#include <fog_pars_fragment>
 float r(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); } float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(r(i),r(i+vec2(1,0)),f.x), mix(r(i+vec2(0,1)),r(i+vec2(1,1)),f.x), f.y); }
      float h(vec2 p){ return n(p * 0.09 + t * vec2(0.10, 0.06)) * 1.2 + n(p * 0.31 - t * vec2(0.16, 0.22)) * 0.5 + n(p * 1.1 + t * vec2(0.5, -0.3)) * 0.16; }
      void main(){ vec3 v = normalize(cameraPosition - w); float ab = distance(cameraPosition, w); float e = 0.35 + ab * 0.01; float a = h(w.xz); vec3 no = normalize(vec3(a - h(w.xz + vec2(e, 0.0)), e * 2.2, a - h(w.xz + vec2(0.0, e))));
      vec3 c = mix(vec3(0.02, 0.24, 0.46), vec3(0.05, 0.52, 0.62), smoothstep(-9.0, -2.0, d)); c = mix(c, vec3(0.36, 0.82, 0.78), smoothstep(-2.6, -0.2, d)); c *= 0.86 + 0.22 * a;
      float f = pow(1.0 - max(dot(no, v), 0.0), 3.0); c = mix(c, vec3(0.66, 0.84, 0.96), clamp(f * 0.8, 0.0, 0.75)); vec3 hv = normalize(v + uS); c += vec3(1.0, 0.93, 0.76) * pow(max(dot(no, hv), 0.0), 220.0) * 1.6;
      float br = sin(d * 5.0 + t * 1.15 + n(w.xz * 0.12) * 5.0); float schaum = smoothstep(-1.5, 0.25, d) * smoothstep(0.25, 0.95, br * 0.6 + n(w.xz * 1.7 + t * 0.3) * 0.75); schaum = max(schaum, smoothstep(-0.32, 0.02, d + (n(w.xz * 0.9 + t * 0.2) - 0.5) * 0.4)); schaum = max(schaum, smoothstep(0.80, 0.88, n(w.xz * vec2(0.05, 0.17) + t * vec2(0.05, 0.22)) * 0.62 + n(w.xz * 0.9) * 0.3) * 0.5 * smoothstep(-1.0, -6.0, d)); c = mix(c, vec3(0.97, 1.0, 1.0), clamp(schaum, 0.0, 1.0) * 0.92);
      gl_FragColor = vec4(c, 1.0);
      #include <fog_fragment>
      #include <colorspace_fragment>
      }`});e.gruppe.add(new ur(o,s));let c=new ur(new q(4e3,4e3).rotateX(-px/2),new ha({color:`#2f86ac`}));c.position.y=-6,e.gruppe.add(c)}function m5(e,t){let n=e.strecke,r=n.laenge,i=.742*r,a=.804*r,o=Math.round((a-i)/1.5),s=[],c=[],l=e=>new u(e),d=t=>{let n=e.rand(t)+.35,r=[[n,-.6],[n,2.4]];for(let e=1;e<14;e++){let t=e/14*px;r.push([Math.cos(t)*n,2.4+Math.sin(t)*4.1])}return r.push([-n,2.4],[-n,-.6]),r},f=(e,[t,r])=>{let i=n.punkt(e,t);return[i.x,n.punkt(e,0).y+r,i.z]};for(let e=0;e<o;e++){let t=i+(a-i)*e/o,n=i+(a-i)*(e+1)/o,r=d(t),u=d(n);for(let i=0;i<r.length-1;i++){let a=[f(t,r[i]),f(n,u[i]),f(n,u[i+1]),f(t,r[i+1])],o=l(i===0||i===r.length-2?(e+i)%2?`#e9dcc0`:`#d8c8a6`:[`#a99a80`,`#b8a88c`,`#988a72`,`#c0b092`][Math.floor(s8(e*17+i*3)*4)]).multiplyScalar(i>3&&i<r.length-5?.82:1);for(let e of[0,1,2,0,2,3])s.push(...a[e]),c.push(o.r,o.g,o.b)}}let p=new fn;p.setAttribute(`position`,new T(s,3)),p.setAttribute(`color`,new T(c,3)),p.computeVertexNormals();let m=new ur(p,new hr({vertexColors:!0,side:2,roughness:.95}));m.castShadow=m.receiveShadow=!0,e.gruppe.add(m);let g=new w;for(let t=i+3;t<a-2;t+=5.5)for(let r of[-1,1]){let i=n.punkt(t,r*(e.rand(t)-.05)),a=n.punkt(t,0).y+3.3;g.dazu(Q(.3,.42,.42,.06,1),U(`#3a352f`),{x:i.x,y:a,z:i.z,ry:i.w})}e.gruppe.add(g.netz());let _=[];for(let t=i+3;t<a-2;t+=5.5)for(let r of[-1,1]){let i=n.punkt(t,r*(e.rand(t)-.24));_.push(i.x,n.punkt(t,0).y+3.3,i.z)}let v=document.createElement(`canvas`);v.width=v.height=64;let y=v.getContext(`2d`),b=y.createRadialGradient(32,32,0,32,32,32);b.addColorStop(0,`rgba(255,240,190,1)`),b.addColorStop(.25,`rgba(255,205,110,.75)`),b.addColorStop(1,`rgba(255,160,60,0)`),y.fillStyle=b,y.fillRect(0,0,64,64);let x=new fn;x.setAttribute(`position`,new T(_,3)),e.gruppe.add(new ut(x,new h({map:new ds(v),size:2.6,transparent:!0,depthWrite:!1,blending:2})));for(let[t,r]of[[i,-1],[a,1]]){let i=e.rand(t)+.35,a=new w,o=i+5.5,s=9.6,c=new dt;c.moveTo(-o,-1.5),c.lineTo(-o,8),c.lineTo(-i,s),c.lineTo(i,s),c.lineTo(o,8),c.lineTo(o,-1.5),c.lineTo(i,-1.5),c.lineTo(i,2.4),c.absellipse(0,2.4,i,4.1,0,px,!1),c.lineTo(-i,-1.5),c.closePath(),a.dazu(new gt(c,{depth:1.1,bevelEnabled:!1,curveSegments:18}).translate(0,0,-.55),U(`#d9c8a4`,.95));for(let e=0;e<=16;e++){let t=e/16*px;a.dazu(Q(.95,.72,1.4,.05,1),U([`#efe2c4`,`#e2d2ae`][e%2],.92),{x:Math.cos(t)*(i+.42),y:2.4+Math.sin(t)*4.5,rz:t})}a.dazu(Q(1.1,1.3,1.6,.06,1),U(`#f6ead0`),{y:7.1});for(let e of[-1,1])for(let t=0;t<6;t++)a.dazu(Q(1.05,.52,1.35,.05,1),U([`#e2d2ae`,`#efe2c4`][t%2],.92),{x:e*(i+.45),y:-.6+t*.55});for(let e=0;e<44;e++){let t=(s8(e)*2-1)*(o-.6),n=s8(e+60)*7.199999999999999;Math.abs(t)<i+1.2&&n<7.6||a.dazu(Q(.7+s8(e+9)*.5,.42,1.2,.05,1),U([`#cdb98f`,`#e2d2ae`,`#c0ac84`][e%3],.95),{x:t,y:n})}for(let e=0;e<26;e++)a.dazu(new cn(.4+s8(e+3)*.4,0),U(e%4?`#5f8f3a`:`#e0409a`,.95),{x:(s8(e+21)*2-1)*o,y:9.1-s8(e+5)*1.3,z:r*.5});let l=n.punkt(t,0),u=a.netz();u.position.set(l.x,l.y,l.z),u.rotation.y=l.w,e.gruppe.add(u)}let S=[],C=[],ee=[],E=Math.round((a-i)/3);for(let t=0;t<=E;t++){let r=i+.2+(a-i-.4)*t/E,o=e.rand(r)+7;for(let e=0;e<=11;e++){let i=e/11*2-1,a=n.punkt(r,i*o),s=n.punkt(r,0).y;if(S.push(a.x,s+7.4+2.4*(1-i*i)*Math.min(1,t/3,(E-t)/3)+1.3*t6(a.x*.15,a.z*.15)-.8*Math.abs(i)**4,a.z),C.push(99,0,1,0),t&&e){let n=(t-1)*12+e-1,r=n+11+1;ee.push(n,n+1,r,n+1,r+1,r)}}}let D=new fn;D.setAttribute(`position`,new T(S,3)),D.setAttribute(`bahn`,new T(C,4)),D.setAttribute(`extra`,new _r(new Float32Array(S.length/3*2),2)),D.setIndex(ee),D.computeVertexNormals(),D.attributes.normal.getY(40)<0&&(D.setIndex(ee.map((e,t)=>ee[t-t%3+[0,2,1][t%3]])),D.computeVertexNormals());let O=new ur(D,t);O.castShadow=O.receiveShadow=!0,e.gruppe.add(O)}async function h5(e,t,n){let r=e.strecke,i=r.laenge,a=e.gelaende,o=e.rnd,s={},c=e=>s[e]??=[];p5(e),m5(e,n),c8(e,c(`empfang`),.016*i,-1,1.8,4.6,{versuche:14}),c8(e,c(`empfang2`),.968*i,-1,2,5,{versuche:14}),c8(e,c(`gaeste`),.05*i,-1,2,4.8,{versuche:14});for(let t of[.988,.03])c8(e,c(`pergola`),t*i,-1,1.6,2.2,{versuche:5});for(let[t,n]of[[.998,-1],[.955,-1],[.99,1],[.012,1]])c8(e,c(`fahne`),t*i,n,.7,.7,{versuche:4});for(let t of[.962,.978,.022,.04])c8(e,c(`tafel`),t*i,t>.5?1:-1,.8,2,{versuche:4});for(let[t,n]of[[.068,1],[.1,1],[.18,1],[.3,-1],[.6,1],[.66,-1]])c8(e,c(`bank`),t*i,n,.7,1.4,{versuche:4});{let t=.645*i;e.einzel(f5(e.rand(t)+.4),t,0);for(let n of[-1,1]){let i=r.punkt(t,n*(e.rand(t)+1.4));e.belege(i.x,i.z,1.6)}}c8(e,c(`kirche`),.61*i,1,2.5,6,{versuche:8,dreh:.1});{let t=r.punkt(.835*i,e.rand(.835*i)+9);a.nah(t.x,t.z).d>4&&e.einzel(r5(),.835*i,e.rand(.835*i)+9,0,{y:Math.max(1.5,a.hoehe(t.x,t.z)-.3),r:5})}{let t=.5*i,n=e.rand(t)+17,r=e.einzel(ob(),t,-n,0,{r:7});r.rotation.y+=px-.5;let a=sb().netz();a.position.set(0,8.3,2.6),r.add(a),e.dreher.push({o:a,tempo:.7})}let l=r.plan.abschnitte.find(e=>e.art===`dorfweiss`);for(let t=l.von*i;t<l.bis*i;t+=2.1)for(let n of[1,-1])c8(e,c(`haus`+Math.floor(o()*4)),t,n,.5+o()*.4,3.3,{eben:!0,dreh:(o()-.5)*.1,weg:.1});for(let t=0;t<90;t++)c8(e,c(`haus`+Math.floor(o()*4)),(l.von+o()*(l.bis-l.von))*i,o()<.5?1:-1,7+o()*30,3.8,{s:1+o()*.25,dreh:(o()-.5)*1.2,weg:1});for(let t=0;t<26;t++)c8(e,c(`haus`+Math.floor(o()*4)),o()*i,o()<.5?1:-1,22+o()*60,4,{dreh:(o()-.5)*2,weg:2});t(.6);let d=r.plan.abschnitte.find(e=>e.art===`oliven`),f=()=>new u().setHSL(.17+o()*.05,.3,.78+o()*.14);for(let t=d.von*i+4;t<d.bis*i;t+=6.4)for(let n of[1,-1])for(let r=0;r<6;r++)c8(e,c(`olive`),t,n,1+r*6.2,1.7,{s:.95+o()*.35,dreh:o()*6,farbe:f(),weg:.6});for(let t=0;t<i;t+=2.6)for(let n of[1,-1]){let i=r.abschnitt(t),s=o(),l=.5+o()*o()*22;if(i===`dorfweiss`||i===`tunnel`)continue;let d=r.punkt(t,n*(e.rand(t)+l+1));a.hoehe(d.x,d.z)<1.4||(s<.12?c8(e,c(`pinie`),t,n,l+1,1.5,{s:.8+o()*.5,dreh:o()*6,tief:.1}):s<.2?c8(e,c(`zypresse`),t,n,l,1,{s:.8+o()*.6,dreh:o()*6}):s<.36?c8(e,c(`agave`),t,n,l*.5,.8,{s:.8+o()*.8,dreh:o()*6}):s<.46?c8(e,c(`kaktus`),t,n,l*.6,.9,{s:.8+o()*.8,dreh:o()*6}):s<.6?c8(e,c(`bluete`),t,n,l*.4,1,{s:.7+o()*.6,dreh:o()*6}):s<.7?c8(e,c(`fels`),t,n,l*.8+.5,1.2,{s:.5+o()*.9,dreh:o()*6,tief:.3,farbe:new u(`#fff1d8`)}):s<.8?c8(e,c(`lavendel`),t,n,l*.3,.6,{s:.9+o()*.6,dreh:o()*6}):s<.86&&i!==`klippe`&&c8(e,c(`olive`),t,n,l+1,1.6,{s:.9+o()*.3,dreh:o()*6,farbe:f()}))}let p=r.haupt;for(let t=0;t<900;t++){let t=Math.floor(o()*p.n),n=o()*px*2,r=20+o()*120,i=p.x[t]+Math.sin(n)*r,s=p.z[t]+Math.cos(n)*r;if(n6.land(i,s)<22||t6(i*.02+8,s*.02)<.45||!e.frei(i,s,1.8,4))continue;e.belege(i,s,1.8);let l=o()<.45?`pinie`:o()<.6?`olive`:`zypresse`;c(l).push({m:$(i,a.hoehe(i,s,!0)-.15,s,o()*6,.85+o()*.6),farbe:l===`olive`?f():void 0})}for(let t=0;t<500;t++){let n=-160+o()*260,r=-250+o()*440,i=a.hoehe(n,r),s=a.nah(n,r).d;i>.5&&i<2.2&&s>3&&t%3==0&&e.frei(n,r,1.8,1)?(e.belege(n,r,1.8),c(t%4?`schirm`+t%3:`boot`).push({m:$(n,i-.05,r,o()*6,t%4?1:1.3)})):i<-.6&&i>-3&&c(`riff`).length<46&&c(`riff`).push({m:$(n,-.9,r,o()*6,.5+o()*.9),farbe:new u(`#e6d9c0`)})}let m=[];for(let t=0;t<9;t++){let n=c5([`#1f6fc0`,`#e2503c`,`#f2b632`,`#2aa198`][t%4]).netz(),r=-60+t*22;n.position.set(66+s8(t)*90,0,r),t>5&&n.position.set(-60+(t-6)*60+30,0,-262-s8(t)*40),n.rotation.y=s8(t+4)*6,n.scale.setScalar(1.2+s8(t+8)*.8),e.gruppe.add(n),m.push(n)}e.bewegt.push((e,t)=>m.forEach((e,n)=>{e.position.y=-.1+Math.sin(t*.9+n)*.16,e.rotation.z=Math.sin(t*.7+n*2)*.06,e.rotation.x=Math.sin(t*.8+n)*.04}));for(let t of[`zentrum`,`serpentinen`,`oliven`,`dorfweiss`,`klippe`])e.streue(t,3,[.4,.8],.5,e=>c(`weg`).push({m:$(e.x,e.y,e.z,e.w)}));e.streue(`dorfweiss`,16,[.15,.5],.4,e=>c(`kuebel`).push({m:$(e.x,e.y,e.z,o()*6)})),e.streue(`zentrum`,18,[.3,1.2],.45,e=>c(`kuebel`).push({m:$(e.x,e.y,e.z,o()*6)}));for(let t of[`dorfweiss`,`zentrum`])e.streue(t,7,[.2,.5],.35,e=>c(`laterne`).push({m:$(e.x,e.y,e.z,e.w)}));for(let t of r.abgrund)for(let n of[.3,.7]){let i=t.von+(t.bis-t.von)*n,a=r.mische(r.haupt,r.haupt.halb,i);e.einzel(t8(),i,a+3.5,0,{y:r.punkt(i,a+1).y-.38})}t(.8);for(let t=0;t<4;t++)e.bauSchar(()=>t5(t),s[`haus`+t]??[],260,!0,26);for(let t=0;t<3;t++)e.bauSchar(l5(t),s[`schirm`+t]??[],130);e.bauSchar(n5,c(`kirche`),420,!0,60),e.bauSchar(()=>i5(1),c(`pinie`),260,!0,24),e.bauSchar(a5,c(`agave`),75,!0,16),e.bauSchar(o5,c(`kaktus`),80,!0,16),e.bauSchar(s5,c(`bluete`),90,!0,18),e.bauSchar(d5,c(`tafel`),80,!0,18),e.bauSchar(i8(),c(`boot`),130),e.bauSchar(lb(gx),c(`weg`),90),e.bauSchar(mb,c(`kuebel`),80,!0,18),e.bauSchar(hb,c(`laterne`),110),await Promise.all([l8(e,`empfang`,c(`empfang`),260),l8(e,`empfang_2`,c(`empfang2`),260),l8(e,`gaestehaus`,c(`gaeste`),260),l8(e,`pergola`,c(`pergola`),120),l8(e,`fahne`,c(`fahne`),160),l8(e,`azulejobank`,c(`bank`),90),l8(e,`zypresse`,c(`zypresse`),260,{fern:`zypresse_fern`,fernAb:26}),l8(e,`olivenbaum`,c(`olive`),230,{fern:`olivenbaum_fern`,fernAb:24}),l8(e,`fels_gruppe`,c(`fels`),130,{fern:`fels_gruppe_fern`,fernAb:18}),l8(e,`fels_gross`,c(`riff`),200,{fern:`fels_gross_fern`,fernAb:26}),l8(e,`lavendel`,c(`lavendel`),50,{schatten:!1})])}var g5=Math.PI;function _5(e,t,n,r,i,a){let o=[],s=(o,s)=>{let c=o/(i*2)*g5*2+a;if(!s)return[Math.sin(c)*e,t,Math.cos(c)*e];let l=o%2?.7:1,u=.88+.24*s8(a*9+o%(i*2));return[Math.sin(c)*n*l*u,r-(o%2?0:.14*n)*u,Math.cos(c)*n*l*u]};for(let e=0;e<i*2;e++){let t=s(e,!1),n=s(e+1,!1),r=s(e,!0),i=s(e+1,!0);o.push(...t,...r,...n,...n,...r,...i)}let c=new fn;return c.setAttribute(`position`,new T(o,3)),c.computeVertexNormals(),c}function e7(e,t=.09){let n=new w,r=_a(),i=r>.6?8:4,a=r>.6?8:5,o=11*t;n.dazu(V(.06,.3,11*.96,7),z(`#5d412a`),{y:11*.48});for(let t=0;t<i;t++){let r=t/i,s=(11-o)/i,c=o+t*s,l=2.35*(1-r)**.82+.3;n.dazu(_5(.04,c+s*1.75,l*.62,c+s*.42,a,e+t*1.7),U([`#2c5a33`,`#2f6338`,`#275230`][t%3],.95)).dazu(_5(l*.6,c+s*.45,l,c-s*.1,a,e+t*1.7),U([`#4b8a45`,`#437f43`,`#56964a`][(t+1)%3],.95))}return n}function t7(e){let t=new w,n=_a();if(t.dazu(V(.07,.17,6.4,7),U(`#f1ece0`,.85),{y:3.1,rz:.03}),n>.6)for(let n=0;n<9;n++)t.dazu(Q(.2,.06+s8(n+e)*.08,.2,.005,1),U(`#3a352f`),{y:.5+n*.58,x:-n*.017,ry:n*2.1,sx:1.45-n*.08,sz:.7});for(let r=0;r<7;r++){let i=r*2.4+e,a=3.7+r*.52,o=1.25-Math.abs(r-2.5)*.14;t.dazu(new cn(o,+(n>.6)),U([`#a9c44a`,`#c3cf54`,`#8fb344`][r%3],.95),{x:Math.sin(i)*.75,z:Math.cos(i)*.75,y:a,sy:.72,rx:i,ry:i*2})}return t}function n7(){let e=new w;for(let t=0;t<8;t++){let n=t/8*g5*2+s8(t),r=.75+s8(t+4)*.35,i=[],a=(e,t)=>{let i=r*e,a=Math.sin(e*2.5)*.42*r+.03,o=.17*Math.sin(Math.min(1,e*1.25+.12)*g5)*t;return[Math.sin(n)*i+Math.cos(n)*o,a-Math.abs(o)*.35,Math.cos(n)*i-Math.sin(n)*o]};for(let e=0;e<4;e++)for(let t of[-1,1]){let n=[a(e/4,0),a((e+1)/4,0),a((e+1)/4,t),a(e/4,t)];for(let e of t>0?[0,1,2,0,2,3]:[0,2,1,0,3,2])i.push(...n[e])}let o=new fn;o.setAttribute(`position`,new T(i,3)),o.computeVertexNormals(),e.dazu(o,U([`#5f9a35`,`#79b04a`,`#4c8530`][t%3],.9))}return e}function r7(){let e=new w().dazu(V(.36,.5,.55,10),z(`#6b4a2c`),{y:.22}).dazu(V(.35,.35,.03,10),z(`#dcb882`),{y:.51});for(let t of[.12,.22,.3])e.dazu(G(t,.008,14),U(`#a57a48`),{y:.527,rx:g5/2});for(let t=0;t<5;t++)e.dazu(P(.16,7,4),U(`#6f9438`,.95),{x:Math.sin(t*1.9)*.4,z:Math.cos(t*1.9)*.4,y:.12+s8(t)*.2,sy:.6});return e}function i7(){let e=new w().dazu(V(.36,.44,4.2,9),z(`#6a4c30`),{y:.36,rz:g5/2}).dazu(V(.33,.33,.04,9),z(`#d6b07a`),{x:2.12,y:.36,rz:g5/2}).dazu(K([.7,.5,0],[1.1,1.2,.35],.08,5),z(`#6a4c30`));for(let t=0;t<9;t++)e.dazu(P(.3,7,4),U(t%2?`#6d9636`:`#82a848`,.95),{x:-1.9+t*.45,y:.68,z:(s8(t)-.5)*.25,sy:.32,sx:1.2});for(let t=0;t<6;t++)e.dazu(P(.11,7,4),U(`#e2b26a`),{x:-1.4+t*.36,y:.4+t%3*.1,z:.42,sy:.4});return e}function a7(){let t=new w;for(let[n,r]of[`#e9b73a`,`#5aa0c8`,`#e07a4a`].entries()){let i=(n-1)*.95;t.dazu(Q(.72,.4,.62,.03,1),e(r,.6),{x:i,y:.55}).dazu(Q(.72,.34,.62,.03,1),e(`#f6ecd4`,.6),{x:i,y:.94}).dazu(Q(.84,.08,.74,.02,1),U(`#8d8f92`,.5),{x:i,y:1.15}).dazu(Q(.4,.05,.02,.004,1),U(`#2a241e`),{x:i,y:.42,z:.32})}t.dazu(Q(3,.12,.6,.02,1),z(`#8d5e35`),{y:.3});for(let e of[-1.3,1.3])t.dazu(Q(.14,.3,.5,.02,1),z(`#6b4326`),{x:e,y:.13});return t}function o7(){let e=new w;for(let t of[-.6,.6])for(let n of[-1,1])e.dazu(K([t,0,n*.45],[t,1.05,-n*.3],.06,5),z(`#9a6b3e`));e.dazu(K([-.7,.4,0],[.7,.4,0],.05,5),z(`#9a6b3e`)).dazu(V(.2,.22,2.4,9),z(`#7a5431`),{y:.9,rz:g5/2}).dazu(V(.2,.2,.03,9),z(`#dcb882`),{x:1.21,y:.9,rz:g5/2});for(let t=0;t<7;t++)e.dazu(V(.16,.16,.42,8),z(t%2?`#8d6238`:`#a5764a`),{x:1.4+s8(t)*.9,z:s8(t+3)*1.4-.7,y:.16,rx:t%2?g5/2:0,ry:t});return e}function s7(t,n,r){let i=new w,a=Math.round(r/.36);for(let e=0;e<a;e++){let r=.18+e*.36,a=z([`#8d6238`,`#9c6e42`,`#7f5631`][e%3]);for(let e of[-1,1])i.dazu(K([-t/2-.35,r,e*n/2],[t/2+.35,r,e*n/2],.2,7),a).dazu(K([e*t/2,r+.17,-n/2-.35],[e*t/2,r+.17,n/2+.35],.2,7),a)}let o=r+t*.36,s=Math.atan2(o-r,t/2+.6),c=Math.hypot(o-r,t/2+.6)+.35;for(let e of[-1,1])for(let a=0;a<5;a++){let l=(a+.5)/5;i.dazu(Q(c/5+.09,.16,n+1.5,.03,1),U([`#6f8f3c`,`#5f7f38`,`#7f9c48`][a%3],.95),{x:e*(t/2+.6)*(1-l),y:r+.05+(o-r)*l,rz:-e*s})}for(let e of[-1,1])for(let a=0;a<5;a++){let s=t*(1-a/5);i.dazu(Q(s,(o-r)/5,.22,.02,1),z(`#9c6e42`),{y:r+(a+.4)*(o-r)/5,z:e*n/2})}i.dazu(Q(1.1,2,.12,.03,1),z(`#5d3a22`),{x:-t*.18,y:1.05,z:n/2+.22}).dazu(P(.06),U(`#d8b04a`,.4),{x:-t*.18+.4,y:1.05,z:n/2+.32}),i.dazu(Q(1.15,.95,.1,.03,1),U(`#fff2c0`,.3),{x:t*.24,y:1.5,z:n/2+.2});for(let r of[-1,1])i.dazu(Q(.4,1.05,.08,.02,1),e(`#3f8f7a`,.6),{x:t*.24+r*.82,y:1.5,z:n/2+.24});for(let[e,r]of[[1.2,.07],[.07,.95]])i.dazu(Q(e,r,.06,.01,1),z(`#efe0c0`),{x:t*.24,y:1.5,z:n/2+.27});i.dazu(Q(1.4,.24,.3,.03,1),z(`#7a5431`),{x:t*.24,y:.88,z:n/2+.34});for(let e=0;e<6;e++)i.dazu(P(.11,7,5),U([`#e8503c`,`#ffd23c`,`#f4f0ff`][e%3]),{x:t*.24-.5+e*.2,y:1.06,z:n/2+.36});return i.dazu(Q(.75,2,.75,.04,1),U(`#a49a8c`,.95),{x:t*.27,y:o-.1,z:-n*.18}).dazu(Q(.9,.16,.9,.03,1),U(`#857a6c`),{x:t*.27,y:o+.92,z:-n*.18}),i}function c7(){let e=new w,t=1.9;for(let n of[-.4,.4]){e.dazu(G(t,.1,26),z(`#7a5431`),{x:n,ry:g5/2}).dazu(G(t*.72,.06,22),z(`#8d6238`),{x:n,ry:g5/2});for(let r=0;r<4;r++)e.dazu(Q(.1,t*2,.14,.02,1),z(`#6b4326`),{x:n,rx:r/4*g5})}for(let t=0;t<14;t++){let n=t/14*g5*2;e.dazu(Q(.95,.05,.55,.01,1),z(`#a5764a`),{y:Math.cos(n)*1.7999999999999998,z:Math.sin(n)*1.7999999999999998,rx:n+g5/2})}return e.dazu(V(.17,.17,1.5,9),z(`#5d412a`),{rz:g5/2}),e}function l7(e){let t=new w,n=6.6,r=e=>n-4*e*(1-e)*.8;for(let r of[-1,1]){let i=r*(e+1.5);t.dazu(V(.75,1.15,13,12),z(`#6a4c32`),{x:i,y:6});for(let e=0;e<6;e++){let n=e*1.05;t.dazu(K([i+Math.sin(n)*.7,1.1,Math.cos(n)*.7],[i+Math.sin(n)*1.9,-.4,Math.cos(n)*1.9],.26,6),z(`#5f432b`)),t.dazu(K([i,9.5+e*.4,0],[i+Math.sin(n)*3.6,12.4+e%3,Math.cos(n)*3.6],.2,5),z(`#6a4c32`))}for(let e=0;e<11;e++){let n=e*2.4,a=1.2+e%4*1.1;t.dazu(new cn(1.75+s8(e+r)*.7,+(_a()>.6)),U([`#6d9a3a`,`#86ad44`,`#5a8a36`,`#a3b84a`][e%4],.95),{x:i+Math.sin(n)*a,y:12.6+e%5*.85,z:Math.cos(n)*a,sy:.72,ry:n})}for(let e=0;e<12;e++){let r=e/12*g5*2;t.dazu(Q(1.35,.1,1.5,.02,1),z(e%2?`#a5764a`:`#8d6238`),{x:i+Math.sin(r)*1.5,z:Math.cos(r)*1.5,y:6.5,ry:r}),t.dazu(K([i+Math.sin(r)*2.15,n,Math.cos(r)*2.15],[i+Math.sin(r)*2.15,7.6,Math.cos(r)*2.15],.05,4),z(`#7a5431`))}t.dazu(G(2.15,.05,20),U(`#d9c393`),{x:i,y:7.6,rx:g5/2}),t.dazu(Q(1.5,1.5,1.7,.04,1),z(`#b0804e`),{x:i+r*1.15,y:7.35}).dazu(Q(.5,.5,.06,.02,1),U(`#ffe9a8`,.2),{x:i+r*1.15,y:7.5,z:-.88});for(let e of[-1,1])t.dazu(Q(1.9,.1,1.3,.02,1),U(`#b5583a`,.9),{x:i+r*1.15,y:8.45,z:e*.52,rx:e*.62});t.dazu(K([i-r*.6,0,-1.4],[i-r*.4,n,-1.5],.03,4),U(`#d9c393`)).dazu(K([i-+r,0,-1.4],[i-r*.8,n,-1.5],.03,4),U(`#d9c393`));for(let e=1;e<14;e++)t.dazu(Q(.5,.05,.07,.01,1),z(`#a5764a`),{x:i-r*(.8-e*.012),y:e*.47,z:-1.42-e*.007});t.dazu(V(.16,.2,.36,8),U(`#ffd98a`,.1),{x:i-r*1.9,y:5.85,z:-1.1}).dazu(K([i-r*1.9,6,-1.1],[i-r*1.9,n,-1.1],.02,3),U(`#33302c`))}let i=e+.1;for(let e of[-1,1])for(let n=0;n<12;n++){let a=n/12,o=(n+1)/12;t.dazu(K([(a*2-1)*i,r(a),e*.7],[(o*2-1)*i,r(o),e*.7],.04,4),U(`#d9c393`)).dazu(K([(a*2-1)*i,r(a)+1,e*.75],[(o*2-1)*i,r(o)+1,e*.75],.035,4),U(`#d9c393`)).dazu(K([(a*2-1)*i,r(a),e*.7],[(a*2-1)*i,r(a)+1,e*.75],.02,3),U(`#c7ad78`))}for(let e=0;e<38;e++)if(e%13!=8){let n=(e+.5)/38;t.dazu(Q(.4,.06,1.5,.01,1),z([`#a5764a`,`#8d6238`,`#b98a56`][e%3]),{x:(n*2-1)*i,y:r(n),rx:(e%5-2)*.025})}return t}function u7(){let e=new w;for(let t of[-.8,.8])for(let n of[-.8,.8])e.dazu(K([t*1.5,0,n*1.5],[t,3.6,n],.1,6),z(`#7a5431`));e.dazu(Q(2.1,.12,2.1,.02,1),z(`#a5764a`),{y:3.6});for(let[t,n,r]of[[0,1,0],[0,-1,0],[1,0,1],[-1,0,1]])e.dazu(Q(2.1,.8,.08,.02,1),z(`#8d6238`),{x:t,z:n,y:4.05,ry:r*g5/2});for(let t of[-1,1])for(let n of[-1,1])e.dazu(Q(.1,1.7,.1,.02,1),z(`#6b4326`),{x:t,z:n,y:4.4});e.dazu(V(.05,1.9,.9,4),U(`#6f8f3c`,.95),{y:5.7,ry:g5/4}).dazu(new q(.6,.6),U(`#fff`),{y:4.05,z:1.06},F.pfoteHell);for(let t=0;t<8;t++)e.dazu(Q(.6,.06,.08,.01,1),z(`#a5764a`),{y:.4+t*.42,z:1.35-t*.05});for(let t of[-.3,.3])e.dazu(K([t,0,1.4],[t,3.6,1],.04,5),z(`#8d6238`));return e}async function d7(e,t){let n=e.strecke,r=n.laenge,i=e.gelaende,a=e.rnd;if(e.bach(),i.bach&&n.plan.bach){let t=n.plan.bach.bei*r,a=i.bachOrt(e.rand(t)+9.5),o=i.bach.w,s=a.x+Math.sin(o)*5.4,c=a.z+Math.cos(o)*5.4,l=s7(5.4,5,3).netz();l.position.set(s,i.bach.y+1.1,c),l.rotation.y=o+g5/2,e.gruppe.add(l),e.belege(s,c,5);let u=c7().netz();u.position.set(a.x+Math.sin(o)*1.9,i.bach.y+1.35,a.z+Math.cos(o)*1.9),u.rotation.order=`YXZ`,u.rotation.y=o+g5/2,e.gruppe.add(u),e.dreher.push({o:u,tempo:.8,achse:`x`}),e.rauch.push(new M(s+1,i.bach.y+7.2,c))}{let t=.585*r;e.einzel(l7(e.rand(t)),t,0,0);for(let r of[-1,1]){let i=n.punkt(t,r*(e.rand(t)+1.8));e.belege(i.x,i.z,3)}}let o={},s=e=>o[e]??=[];for(let[t,n]of[[.965,1],[.048,-1],[.9,-1]])c8(e,s(`huette`),t*r,n,2.6,4,{versuche:8,dreh:.2*n});for(let t of s(`huette`))e.rauch.push(new M(1.45,6.1,-.9).applyMatrix4(t.m));for(let[t,n]of[[.105,1],[.35,-1],[.68,1],[.855,1]])c8(e,s(`hochsitz`),t*r,n,1.6,1.6,{versuche:5});e.streue(`lichtung`,5,[1,5],1.7,e=>s(`biene`).push({m:$(e.x,e.y,e.z,e.w)})),e.streue(`schonung`,3,[1,3],1.7,e=>s(`biene`).push({m:$(e.x,e.y,e.z,e.w)})),e.streue(`lichtung`,7,[.6,3],1.7,e=>s(`bock`).push({m:$(e.x,e.y,e.z,e.w+.4)})),e.streue(`lichtung`,14,[.5,7],1.4,e=>s(`stapel`).push({m:$(e.x,e.y,e.z,e.w,.95+a()*.3)}));for(let[t,n]of[[`senke`,10],[`hang`,6],[`hochwald`,16],[`klamm`,5],[`schonung`,6]])e.streue(t,n,[.7,6],1.5,e=>s(`stamm`).push({m:$(e.x,e.y,e.z,a()*6,.8+a()*.5)}));for(let[t,n]of[[`lichtung`,16],[`hang`,6],[`hochwald`,9],[`schonung`,6]])e.streue(t,n,[.5,7],.6,e=>s(`stumpf`).push({m:$(e.x,e.y,e.z,a()*6,.8+a()*.6)}));for(let t of[`lichtung`,`senke`,`hang`,`hochwald`,`klamm`,`schonung`])e.streue(t,3,[.4,.8],.5,e=>s(`weg`).push({m:$(e.x,e.y,e.z,e.w)}));for(let[t,n]of[[`lichtung`,5],[`senke`,7],[`klamm`,5]])e.streue(t,n,[.35,.6],.35,e=>s(`laterne`).push({m:$(e.x,e.y,e.z,e.w)}));let c=[[],[],[]],l=()=>new u().setHSL(.42+a()*.16,.5,.66+a()*.12);for(let t=0;t<r;t+=2.6)for(let r of[1,-1]){let i=n.abschnitt(t),o=i===`klamm`?.85:i===`hang`?.6:.1;if(a()>o)continue;let s=i===`klamm`?a()<.7?0:2:Math.floor(a()*3),u=i===`klamm`?.9+a()*1:.6+a()*.9;c8(e,c[s],t,r,.5+a()*(i===`klamm`?4:8),[2.1,1.4,1.9][s]*u,{s:u,dreh:a()*6,tief:.35*u,farbe:l()})}t(.6);let d=[[],[],[]],p=[],h=[],g=()=>new u().setHSL(.22+a()*.08,.3+a()*.3,.68+a()*.24),_=(t,r,i)=>{let o=n.abschnitt(t),s=a();if(!(o===`lichtung`&&i<9)){if(o===`schonung`&&s<.7)c8(e,p,t,r,i,.9,{s:.8+a()*.5,dreh:a()*6,farbe:g(),tief:.15});else if(o===`hochwald`&&s<.45||s<.16)c8(e,h,t,r,i,1.5,{s:1+a()*.6,dreh:a()*6,farbe:e.laubFarbe(),tief:.15});else{let n=o===`hochwald`?s<.85?2:1:Math.floor(a()*2);c8(e,d[n],t,r,i,n===2?.8:1.25,{s:.75+a()*.75,dreh:a()*6,farbe:g(),tief:.2})}}};for(let e=0;e<r;e+=2.4)for(let t of[1,-1])_(e+a()*2,t,.4+a()*2.4),a()<.85&&_(e+a()*2,t,3+a()*6),a()<.7&&_(e+a()*2,t,9+a()*14);let v=n.haupt;for(let t=0;t<1500;t++){let t=Math.floor(a()*v.n),n=a()*g5*2,r=26+a()*110,o=v.x[t]+Math.sin(n)*r,s=v.z[t]+Math.cos(n)*r;t6(o*.02+40,s*.02)<.36||!e.frei(o,s,1.4,6)||(e.belege(o,s,1.3),(a()<.2?h:d[Math.floor(a()*2)]).push({m:$(o,i.hoehe(o,s,!0)-.25,s,a()*6,.9+a()*.8),farbe:g()}))}let y=h7(_t(),e.wind,.0045),b=e=>[{geo:e.geometrie(),mat:y}];d.forEach((t,n)=>{if(t.length){let r=()=>e7(n*2.3+.4,[.05,.12,.42][n]);e.schar(new g6(b(r()),t,{weit:230,fern:b(fo(.5,r)),fernAb:26}))}}),p.length&&e.schar(new g6(b(t7(1)),p,{weit:170,fern:b(fo(.5,()=>t7(1))),fernAb:24}));{let[t,n,r]=(await Promise.all([`ku_laubbaum`,`ku_laubbaum_fern`,`ku_laubbaum_weit`].map(di))).map(e=>m(e)),i=(t,n)=>t.map(t=>({geo:t.geo,mat:h7(t.mat,e.wind,n,!1,!1,!0)})),a=new hr({vertexColors:!0,roughness:.95});e.schar(new g6(i(t,.01),h,{weit:230,fern:i(n,.008),fernAb:13,weiter:r.map(e=>({geo:g7(e.geo),mat:a})),weiterAb:40}))}t(.78);let x=[],S=[];for(let[t,n]of[[`senke`,300],[`hang`,120],[`hochwald`,240],[`klamm`,130],[`schonung`,220],[`lichtung`,60]])e.streue(t,e.guete===`niedrig`?n/2:n,[.2,9],.32,e=>x.push({m:$(e.x,e.y,e.z,a()*6,.8+a()*.9),farbe:g()}));for(let[t,n]of[[`senke`,60],[`hochwald`,60],[`hang`,24],[`schonung`,30]])e.streue(t,n,[.3,5],.25,e=>S.push({m:$(e.x,e.y,e.z,a()*6,.9+a()*1.1)}));e.schar(new g6([{geo:n7().geometrie(),mat:h7(_t(),e.wind,.04)}],x,{weit:60,schatten:!1,hoechst:420})),e.bauSchar(fb(),S,45,!1),e.bauSchar(i7,s(`stamm`),100),e.bauSchar(r7,s(`stumpf`),80),e.bauSchar(db,s(`stapel`),110),e.bauSchar(o7,s(`bock`),90),e.bauSchar(a7,s(`biene`),90),e.bauSchar(lb(`#d9542f`),s(`weg`),90),e.bauSchar(hb,s(`laterne`),110),e.bauSchar(u7,s(`hochsitz`),160),e.bauSchar(()=>s7(5.6,5.4,2.9),s(`huette`),220,!0,40);for(let[t,n]of[`fels_gross`,`fels_flach`,`fels_gruppe`].entries())await l8(e,n,c[t],130,{fern:n+`_fern`,fernAb:20});{let t=[],i=new f().setFromUnitVectors(new M(0,1,0),e.sonnenRichtung.clone().normalize());for(let[e,o]of[[`hochwald`,26],[`senke`,12],[`schonung`,6]]){let s=n.plan.abschnitte.find(t=>t.art===e);for(let e=0;e<o;e++){let c=(s.von+(e+a())/o*(s.bis-s.von))*r,l=n.punkt(c,(a()-.5)*17);t.push(new ar().compose(new M(l.x,l.y-.5,l.z),i.clone().multiply(new f().setFromAxisAngle(new M(0,1,0),a()*g5)),new M(2+a()*3.4,17,1)))}}f8(e,new q(1,1).translate(0,.5,0),t,`float a = smoothstep(0.0, 0.5, u.x) * smoothstep(1.0, 0.5, u.x) * smoothstep(0.0, 0.12, u.y) * smoothstep(1.0, 0.45, u.y); a *= 0.55 + 0.45 * n(vec2(u.x * 5.0 + nr, t * 0.25 + nr)); a *= smoothstep(1.5, 7.0, ab) * smoothstep(95.0, 40.0, ab); c = vec4(vec3(1.0, 0.90, 0.62) * a * 0.17, 1.0);`,{hell:!0})}{let t=n.plan.abschnitte.find(e=>e.art===`senke`),i=[];for(let e=0;e<90;e++){let o=(t.von+.01+e/90*(t.bis-t.von-.02))*r,s=n.punkt(o,(a()-.5)*38);i.push($(s.x,s.y+.35+a()*1.7,s.z,a()*6,9+a()*8))}f8(e,new q(1,1).rotateX(-g5/2),i,`float d = length(u - 0.5) * 2.0; float a = smoothstep(1.0, 0.15, d) * (0.35 + 0.65 * n(w.xz * 0.22 + vec2(t * 0.22, nr))); a *= smoothstep(2.0, 9.0, ab); c = vec4(vec3(0.90, 0.94, 0.92), a * 0.62);`,{reihe:3}),e.nebelAn=e=>{let i=n.naechste(n.haupt,e.x,e.z).s/r;return 1-.45*_i.smoothstep(i,t.von-.01,t.von+.05)*(1-_i.smoothstep(i,t.bis-.05,t.bis+.01))}}{let t=.757*r,i=n.kruemmung(t)>0?-1:1,a=i*(e.rand(t)+5.2),o=n.punkt(t,a),s=new q(3.4,11,6,12),c=s.attributes.position;for(let e=0;e<c.count;e++){let t=c.getY(e)/11+.5;c.setZ(e,(1-t)*(1-t)*1.6+.25*Math.cos(c.getX(e))),c.setX(e,c.getX(e)*(.75+.35*(1-t)))}f8(e,s,[$(o.x,o.y+5.5-.6,o.z,o.w+(i>0?-g5/2:g5/2))],`float f = n(vec2(u.x * 9.0, u.y * 3.0 + t * 2.6)) * 0.6 + n(vec2(u.x * 21.0, u.y * 6.0 + t * 4.2)) * 0.4; float r2 = smoothstep(0.0, 0.16, u.x) * smoothstep(1.0, 0.84, u.x); c = vec4(mix(vec3(0.55, 0.80, 0.86), vec3(1.0), smoothstep(0.35, 0.7, f + (1.0 - u.y) * 0.2)), r2 * (0.55 + 0.45 * f));`);let l=new w;for(let e=0;e<26;e++){let t=(e%2?1:-1)*(1.9+s8(e)*2.6),n=s8(e+30)*11;l.dazu(new ae(1+s8(e+7)*.9,0),U([`#7f7c70`,`#6c6b60`,`#8d8a7c`,`#66763f`][e%4],.95),{x:t,y:n,z:-.9-s8(e+3)*1.2+(1-n/11)*1.2,ry:e,rx:e*2})}for(let e=0;e<9;e++)l.dazu(new ae(1.5,0),U([`#5f5e55`,`#6c6b60`][e%2],.95),{x:(e%3-1)*1.6,y:Math.floor(e/3)*3.8+1.4,z:-1.7});let u=l.netz();u.position.set(o.x,o.y-.6,o.z),u.rotation.y=o.w+(i>0?-g5/2:g5/2),e.gruppe.add(u),e.belege(o.x,o.z,4)}}var f7={dorf:7,bardenas:21,wald:33,basar:47,kueste:59},p7=M,m7=new p7(0,1,0),$=(e,t,n,r,i=1,a=0)=>new ar().compose(new p7(e,t,n),new f().setFromEuler(new it(a,r,0,`YXZ`)),new p7(i,i,i));function h7(e,t,n,r=!1,i=!1,a=!1){let o=e.clone(),s=e.onBeforeCompile;return o.customProgramCacheKey=()=>`wind${n}${r}${i}${a}${s.toString().length}`,o.onBeforeCompile=(o,c)=>{s.call(e,o,c),o.uniforms.uWind=t,o.vertexShader=o.vertexShader.replace(`void main() {`,`uniform float uWind;
void main() {`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      #ifdef USE_INSTANCING
        vec3 wo = (modelMatrix * instanceMatrix * vec4(0.0,0.0,0.0,1.0)).xyz;
      #else
        vec3 wo = (modelMatrix * vec4(position, 1.0)).xyz;
      #endif
      float wh = ${r?`uv.y`:`max(0.0, position.y)`};
      float wa = sin(uWind * 2.1 + wo.x * 0.35 + wo.z * 0.28) + 0.5 * sin(uWind * 5.3 + wo.x * 1.3);
      transformed.x += wa * wh * ${n.toFixed(3)}; transformed.z += cos(uWind * 1.7 + wo.z * 0.5) * wh * ${(n*.7).toFixed(3)};${a?` vHoch = position.y;`:``}`),a&&(o.vertexShader=o.vertexShader.replace(`void main() {`,`varying float vHoch;
void main() {`)),i&&(o.fragmentShader=o.fragmentShader.replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz); vec3 nonPerturbedNormal = normal;`)),a&&(o.fragmentShader=o.fragmentShader.replace(`void main() {`,`varying float vHoch;
void main() {`).replace(`#include <map_fragment>`,`#include <map_fragment>
      { float l = dot(diffuseColor.rgb, vec3(0.4, 0.5, 0.1)); float m = smoothstep(1.6, 2.6, vHoch) * smoothstep(0.02, 0.1, diffuseColor.r - diffuseColor.b);
        diffuseColor.rgb = mix(diffuseColor.rgb * 1.1, vec3(l * 2.9 + 0.03), m); }`))},o}function g7(e){let t=e.toNonIndexed();t.computeBoundingBox();let n=t.boundingBox,r=t.attributes.position,i=n.max.y-n.min.y,a=n.min.y+i*.6,o=new Float32Array(r.count*3),s=new Float32Array(r.count*3),c=new M,l=new u,d=new M,f=new M,p=new M;for(let e=0;e<r.count;e+=3){d.fromBufferAttribute(r,e),f.fromBufferAttribute(r,e+1),p.fromBufferAttribute(r,e+2);let t=((d.y+f.y+p.y)/3-n.min.y)/i,u=t<.34&&Math.hypot((d.x+f.x+p.x)/3,(d.z+f.z+p.z)/3)<i*.16;l.set(u?`#8a6a48`:`#a9b98a`).multiplyScalar(u?.8:.55+t*.6);for(let t=0;t<3;t++)c.fromBufferAttribute(r,e+t),c.y-=a,c.normalize(),c.y+=.35,c.normalize(),s.set([c.x,c.y,c.z],(e+t)*3),o.set([l.r,l.g,l.b],(e+t)*3)}return t.setAttribute(`normal`,new _r(s,3)),t.setAttribute(`color`,new _r(o,3)),t}var _7=class t{art;guete;gruppe=new te;strecke;gelaende;sonne=new O(0xffffff,3);sonnenRichtung;scharen=[];wind={value:0};himmelT=null;blick=new C;pv=new ar;belegt=[];rnd;thema;constructor(e,t){this.art=e,this.guete=t,this.thema=c4[e],this.strecke=new eu(dc[e]),this.gelaende=new n6(this.strecke,e),this.rnd=ta(f7[e]),this.sonnenRichtung=new p7(...this.thema.sonne.von).normalize()}static async baue(e,n,r){let i=new t(e,n);return await i.aufbauen(r),i}async aufbauen(e){let{art:t,strecke:n,gelaende:r}=this,i=this.thema,a=o4[i.stimmung];this.sonne.color.set(i.sonne.farbe),this.sonne.intensity=i.sonne.staerke,this.sonne.castShadow=!0,this.sonne.shadow.bias=-5e-4,this.sonne.shadow.normalBias=.035;let o=this.sonne.shadow.camera;o.left=o.bottom=-30,o.right=o.top=30,o.near=1,o.far=160,this.gruppe.add(this.sonne,this.sonne.target),this.gruppe.add(new R(a.hemiOben,i.hemi.unten,i.hemi.staerke));let s=d6(t,this.sonnenRichtung);this.himmelT=s.schritt,this.gruppe.add(s.netz);let c=await a6(t,n),l=(e,t)=>{for(let n of l6(e,t)){let e=new ur(n,c);e.receiveShadow=!0,this.gruppe.add(e)}};l(c6(r,this.guete===`niedrig`?120:170),6),e(.3),l(o6(n),5),l(s6(n),1),this.banden(),this.schanzen(),await this.startbogen(),this.tafeln(),e(.45),t===`dorf`?await this.dorf(e):t===`bardenas`?(this.nadeln(c),await this.bardenas(e)):t===`wald`?await d7(this,e):t===`basar`?await dx(this,e):await h5(this,e,c),await this.zuschauer(),this.gras(),await this.kraut(),e(.95)}schar(e){this.scharen.push(e),this.gruppe.add(e.gruppe)}bauSchar(e,t,n,r=!0,i=26,a=_t()){if(!t.length)return;let o=e=>[{geo:e.geometrie(),mat:a}];typeof e==`function`?this.schar(new g6(o(e()),t,{weit:n,schatten:r,fern:o(fo(.34,e)),fernAb:i})):this.schar(new g6(o(e),t,{weit:n,schatten:r}))}einzel(e,t,n,r=0,i={}){let a=this.strecke.punkt(t,n),o=e.netz();return o.castShadow=i.wirft??!0,o.position.set(a.x,i.y??(Math.abs(n)<12?a.y-.05:this.gelaende.hoehe(a.x,a.z,!0)),a.z),o.rotation.y=a.w+r,i.r&&this.belege(a.x,a.z,i.r),this.gruppe.add(o),o}rand(e){return this.strecke.mische(this.strecke.haupt,this.strecke.haupt.halb,e)+this.strecke.rand}streue(e,t,n,r,i){let a=this.strecke,o=a.plan.abschnitte.find(t=>t.art===e);if(!o)return;let s=(o.bis-o.von+1)%1||1;for(let e=0;e<t;e++){let c=(o.von+(e+this.rnd())/t*s)%1*a.laenge,l=this.rnd()<.5?1:-1,u=a.punkt(c,l*(this.rand(c)+n[0]+this.rnd()*(n[1]-n[0])));a.istAbgrund(c,l)||this.amAst(u.x,u.z,r+.6)||!this.frei(u.x,u.z,r,.55)||(this.belege(u.x,u.z,r),i({x:u.x,y:this.gelaende.nah(u.x,u.z).d<1.1?u.y-.12:this.gelaende.hoehe(u.x,u.z,!0),z:u.z,w:Math.atan2(-Math.cos(u.w)*l,Math.sin(u.w)*l),seite:l}))}}rauch=[];bewegt=[];dreher=[];frei(e,t,n,r=.8){if(this.gelaende.nah(e,t).d<n+r||this.gelaende.bachAb(e,t)<n+4.5)return!1;for(let r of this.belegt)if(Math.hypot(r.x-e,r.z-t)<r.r+n)return!1;return!0}laubFarbe(){let e=this.rnd();return new u().setHSL(e<.1?.13:.2+this.rnd()*.1,.75+this.rnd()*.2,.5+this.rnd()*.14)}belege(e,t,n){this.belegt.push({x:e,z:t,r:n})}amAst(e,t,n){return this.strecke.naechste(this.strecke.ast,e,t).d2<(this.strecke.plan.abkuerzung.halb+n)**2}banden(){let t=this.strecke,n=[],r=[],i=[],a=[],o=[new u(`#ffffff`),new u(`#ffffff`),new u(`#e8523c`),new u(`#f5efe2`)],s=0;for(let e of[1,-1]){let a=-9,c=-9;for(let l=0;l<t.laenge;l+=.3){let u=t.mische(t.haupt,t.haupt.halb,l),d=t.kruemmung(l)*-e;if(t.istAbgrund(l,e)){if(l-a>3.4){a=l;let n=t.punkt(l,e*(u+.78));i.push({m:$(n.x,n.y-.05,n.z,this.rnd()*6,.8+this.rnd()*.5)})}continue}let f=e*(u+t.rand+.42),p=t.punkt(l,f);if(this.amAst(p.x,p.z,.7))continue;let m=1+Math.abs(f)*(d>0?1:-1)*Math.abs(t.kruemmung(l));if(d>.013)(l-a)*m>.98&&(a=l,s++,n.push({m:$(p.x,p.y-.02,p.z,this.rnd()*6),farbe:o[Math.floor(s/2)%2?2:3]}));else if((l-c)*m>2.36){c=l;let e=t.punkt(l+1.2,f);if(this.amAst(e.x,e.z,1.2))continue;r.push({m:$(e.x,e.y,e.z,e.w)})}}}let c=t.ast,l=t.plan.abkuerzung.halb;for(let e of[1,-1])for(let n=2;n<c.n-2;n+=2){let r=c.w[n],i=e*(l+.45),o=c.x[n]+Math.cos(r)*i,s=c.z[n]-Math.sin(r)*i,u=t.naechste(t.haupt,o,s);Math.abs(u.q)<t.mische(t.haupt,t.haupt.halb,u.s)+t.rand+.3||a.push({m:$(o,c.y[n],s,r+this.rnd()*.3)})}let d=e=>()=>{let t=new w;for(let n=0;n<3;n++)t.dazu(new N(.34,.15,e?4:6,e?7:12).rotateX(Math.PI/2),n===1?U(`#efe9dc`,.75):{farbe:`#3a3733`,rau:.9},{y:.14+n*.27,x:n%2*.03,sy:.95});return t};n.length&&this.schar(new g6([{geo:d(!1)().geometrie(),mat:_t()}],n,{weit:130,fern:[{geo:d(!0)().geometrie(),mat:_t()}],fernAb:18}));let f=new w;if(this.art===`dorf`){for(let e of[-1.1,1.1])f.dazu(L(.12,.95,.12,.02,1),z(`#a9784a`),{z:e,y:.42});f.dazu(L(.06,.19,2.42,.02,1),z(`#d8a869`),{y:.72,x:0}),f.dazu(L(.06,.17,2.42,.02,1),z(`#c8925a`),{y:.42,rx:.015})}else if(this.art===`wald`){for(let e of[-1.12,1.12])f.dazu(V(.1,.12,.95,6),z(`#6b4a2c`),{z:e,y:.42}).dazu(V(.1,.1,.02,6),z(`#d9b27a`),{z:e,y:.905});f.dazu(K([.03,.74,-1.3],[-.02,.72,1.3],.085,6),z(`#8a6138`)).dazu(K([-.02,.4,-1.3],[.03,.42,1.3],.075,6),z(`#7a5431`)).dazu(P(.13,6,4),U(`#6f8f3a`),{z:.3,y:.8,sy:.35,sz:1.6})}else if(this.art===`basar`){f.dazu(L(.34,.62,2.42,.03,1),U(`#e6cfa8`,.92),{y:.26}).dazu(L(.44,.1,2.44,.02,1),U(`#c9764a`,.8),{y:.62});for(let t=0;t<6;t++)for(let n of[-1,1])f.dazu(new ii(.02,.26,.36),e(t%2?`#f6ead2`:`#1f7f8c`,.35),{x:n*.175,z:-1+t*.4,y:.38})}else if(this.art===`kueste`){f.dazu(L(.36,.66,2.42,.04,1),U(`#fbf7ee`,.9),{y:.26});for(let e=0;e<7;e++)f.dazu(V(.1,.13,.52,6),U([`#c9643a`,`#b9552f`,`#d67a4c`][e%3],.85),{z:-1.02+e*.34,y:.62,rz:Math.PI/2,sx:.6})}else{let e=ta(5);for(let t=0;t<9;t++){let n=t<5;f.dazu(new ae(.3,0),U([`#d9b98c`,`#c79f6e`,`#e4caa0`,`#b98d60`][t%4],.95),{z:-1+(n?t*.5:(t-5)*.56+.2),y:n?.18:.48,ry:e()*6,rx:e()*6,sx:.8+e()*.25,sy:.75,sz:1.05+e()*.2})}}this.bauSchar(f,r,120);let p=new w;p.dazu(new ae(.28,0),U(`#f2ead8`,.9),{y:.16,sy:.8}),this.bauSchar(p,i,110);let m=new w;m.dazu(V(.07,.09,.8,8),z(`#b98a5a`),{y:.35}).dazu(V(.074,.074,.14,8),e(this.thema.wimpel[1],.6),{y:.66}),this.bauSchar(m,a,90)}schanzen(){let t=this.strecke;for(let n of t.schanzen){let r=new w;for(let i=0;i<9;i++){let a=i/9*n.laenge,o=(i+1)/9*n.laenge,s=t.schanzeAn(n.s+a+.001,0),c=t.schanzeAn(n.s+o-.001,0);r.dazu(L(n.breite*2+.1,.09,Math.hypot(o-a,c-s)+0,.02,1),i===8?e(`#e8b13a`,.5):z(i%2?`#c98f56`:`#b67c48`),{z:(a+o)/2,y:(s+c)/2-.03,rx:-Math.atan2(c-s,o-a)})}for(let e of[-1,1]){for(let t of[.35,.65,.97])r.dazu(L(.14,n.hoehe*t*t*(1.6-.6*t),.14,.02,1),z(`#8d5e35`),{x:e*n.breite*.94,z:n.laenge*t,y:n.hoehe*t*t*(1.6-.6*t)/2-.05});r.dazu(io([[0,0],[n.laenge,0],[n.laenge,n.hoehe*.96],[n.laenge*.6,n.hoehe*.42]],.05,.005,!1),z(`#a56f3f`),{x:e*n.breite,ry:-Math.PI/2})}r.dazu(L(n.breite*2,n.hoehe*.85,.06,.01,1),z(`#7d5431`),{z:n.laenge-.05,y:n.hoehe*.44});for(let[i,a]of[[2.2,0],[4.2,0]]){let o=t.schanzeAn(n.s+i,0),s=Math.atan2(t.schanzeAn(n.s+i+.3,0)-o,.3);r.dazu(io([[-1.1,-.55],[0,.35],[1.1,-.55],[1.1,-.1],[0,.8],[-1.1,-.1]],.02,.003,!1),e(`#fff3d8`,.6),{x:a,z:i,y:o+.05,rx:Math.PI/2-s})}for(let i of[-1,1]){for(let a=0;a<9;a++){let o=a/9*n.laenge,s=(a+1)/9*n.laenge,c=t.schanzeAn(n.s+o+.001,0),l=t.schanzeAn(n.s+s-.001,0);r.dazu(K([i*(n.breite-.06),c+.05,o],[i*(n.breite-.06),l+.05,s],.075,6),e(a%2?`#fff6e2`:`#d8352a`,.4));for(let e of[.35,.72])r.dazu(P(.035,6,3),U(`#5b5d5f`),{x:i*n.breite*e,z:(o+s)/2,y:(c+l)/2+.02,sy:.4})}for(let e=0;e<3;e++)r.dazu(new N(.3,.12,6,12).rotateX(Math.PI/2),U(e%2?`#f3efe6`:`#2c2b2e`,.9),{x:i*(n.breite+.42),y:.1+e*.22,z:n.laenge-.4});r.dazu(V(.05,.07,3.4,7),z(`#efe6d2`,.7),{x:i*(n.breite+.42),y:1.7,z:n.laenge-.4}).dazu(P(.12,8,6),e(`#ffd23c`,.3),{x:i*(n.breite+.42),y:3.45,z:n.laenge-.4}),r.dazu(io([[0,0],[1.25,.32],[0,.72]],.03,.004,!1),e(i>0?`#1f9b8a`:`#e8503c`,.6),{x:i*(n.breite+.42),y:2.6,z:n.laenge-.4,ry:i>0?0:Math.PI})}for(let t=0;t<8;t++)r.dazu(L(n.breite*2/8,.03,.3,.005,1),e(t%2?`#2b2a30`:`#ffc61f`,.4),{x:-n.breite+(t+.5)*(n.breite/4),z:n.laenge-.2,y:n.hoehe+.035,rx:-.2});let i=r.netz(),a=t.punkt(n.s,0);i.position.set(a.x,a.y,a.z),i.rotation.set(-Math.atan2(t.hoeheHaupt(n.s+n.laenge,0)-a.y,n.laenge),a.w,0,`YXZ`),this.gruppe.add(i)}}async startbogen(){let t=this.strecke,n=t.punkt(0,0),r=5.4+t.rand+.9,i=new w,a=this.thema.bogen;for(let t of[-1,1]){i.dazu(L(.55,6.3,.55,.06),e(a,.45),{x:t*r,y:3});for(let n=0;n<4;n++)i.dazu(L(.6,.16,.6,.03),e(`#e6b64a`,.35),{x:t*r,y:.9+n*1.5});i.dazu(P(.36),e(`#e6b64a`,.3),{x:t*r,y:6.45}),i.dazu(new N(.42,.17,8,18).rotateX(Math.PI/2),{farbe:`#33302c`,rau:.9},{x:t*r,y:.16,sx:1.2,sz:1.2}),i.dazu(new N(.42,.17,8,18).rotateX(Math.PI/2),U(`#f2ecdf`),{x:t*r,y:.46,sx:1.2,sz:1.2})}i.dazu(L(r*2+.4,1.5,.34,.08),e(a,.42),{y:5.35}),i.dazu(L(r*2+.5,.12,.42,.03),e(`#e6b64a`,.35),{y:6.12}).dazu(L(r*2+.5,.12,.42,.03),e(`#e6b64a`,.35),{y:4.58});for(let t of[-1,1])for(let n of[-1,1])for(let r=0;r<5;r++)for(let a=0;a<3;a++)i.dazu(L(.42,.42,.02,.004,1),e((r+a)%2?`#161412`:`#f6efe0`,.5),{x:t*(4.6+r*.42),y:4.93+a*.42,z:n*.175});let o=i.netz();o.position.set(n.x,n.y,n.z),o.rotation.y=n.w,this.gruppe.add(o);let s=await d(`bilder/veto-games.webp`,!0,!1),c=document.createElement(`canvas`);c.width=1024,c.height=176;let l=c.getContext(`2d`),u=s.image,f=u.width/u.height*168;l.drawImage(u,40,4,f,168),l.fillStyle=`#fff3cf`,l.textBaseline=`middle`,l.font=`700 104px Poppins`,l.shadowColor=`rgba(0,0,0,.45)`,l.shadowOffsetY=5,l.fillText(`VETO-RACE`,40+f+34,94,1024-f-100);let p=new ds(c);p.colorSpace=ss,p.anisotropy=8;for(let e of[0,Math.PI]){let t=new ur(new q(7.9,1.36),new hr({map:p,transparent:!0,roughness:.6}));t.position.set(0,5.35,e?-.18:.18),t.rotation.y=e,o.add(t)}this.wimpel([[-34,1],[-18,1],[14,1],[32,1]])}wimpel(t){let n=this.strecke,r=[],i=this.thema.wimpel.map(e=>new u(e)),a=new w,o=[];for(let[e]of t){let t=n.mische(n.haupt,n.haupt.halb,e)+n.rand+1.1,a=n.punkt(e,t),s=n.punkt(e+5,-t);for(let e of[a,s])o.push({m:$(e.x,e.y,e.z,e.w)});let c=new p7(a.x,a.y+5.6,a.z),l=new p7(s.x,s.y+5.6,s.z),u=new er([0,.25,.5,.75,1].map(e=>c.clone().lerp(l,e).add(new p7(0,-4*e*(1-e)*.9,0)))),d=new ue(u,20,.018,4).toNonIndexed();d.setAttribute(`color`,new T(new Float32Array(d.attributes.position.count*3).fill(.25),3));let f=d.attributes.uv;for(let e=0;e<f.count;e++)f.setXY(e,0,0);r.push(d);let p=l.clone().sub(c).normalize();for(let e=0;e<22;e++){let t=u.getPoint((e+.5)/22),n=i[e%i.length],a=new fn().setFromPoints([t.clone().addScaledVector(p,-.24),t.clone().addScaledVector(p,.24),t.clone().add(new p7(0,-.55,0))]);a.setAttribute(`uv`,new T([0,0,0,0,0,1],2)),a.setAttribute(`color`,new T([n.r,n.g,n.b,n.r,n.g,n.b,n.r,n.g,n.b],3)),a.computeVertexNormals(),r.push(a)}}a.dazu(V(.06,.08,5.8,8),z(`#c79a66`),{y:2.85}).dazu(P(.11,10,8),e(`#e6b64a`),{y:5.8}),this.bauSchar(a,o,130);let s=new ur(_o(r,!1),h7(new hr({vertexColors:!0,side:2,roughness:.85}),this.wind,.14,!0));s.castShadow=!0,this.gruppe.add(s)}tafeln(){let t=this.strecke,n=[],r=[],i=-99;for(let e=0;e<t.laenge;e+=2){let a=t.kruemmung(e);if(Math.abs(a)<.02||e-i<15)continue;let o=-Math.sign(a);if(t.istAbgrund(e,o))continue;let s=t.punkt(e,o*(t.mische(t.haupt,t.haupt.halb,e)+t.rand+1.35));this.amAst(s.x,s.z,1.6)||(i=e,(a>0?n:r).push({m:$(s.x,s.y-.1,s.z,s.w+Math.PI+o*-.45)}))}let a=t=>{let n=new w;for(let e of[-.7,.7])n.dazu(V(.05,.05,1.9,8),U(`#6b6f73`,.5),{x:e,y:.9});n.dazu(L(2.2,.86,.06,.03),e(`#c9331f`,.5),{y:1.62,z:.02}),n.dazu(L(2.32,.98,.04,.03),e(`#fff6e4`,.5),{y:1.62});for(let r of[-.62,.02,.66])for(let i of[-1,1])n.dazu(L(.5,.17,.02,.005,1),e(`#fff6e4`,.5),{x:r-.02,y:1.62+i*.155,z:.06,rz:-i*t*.75});return n};this.bauSchar(a(-1),n,150),this.bauSchar(a(1),r,150)}async dorf(e){let t=this.strecke,n=this.gelaende,[r,i,a,o,s,c,l,d,f,p,h,g,_,v,y,b,x,S,C,ee,E,D,O,k,A,te,j]=(await Promise.all(`ku_althaus.ku_althaus_fern.ku_kirche.ku_kiosk.ku_strommast.ku_wasserturm.ku_autowrack.ku_haltestelle.ku_laubbaum.ku_laubbaum_fern.schuppen.paletten.ku_laubbaum_weit.ku_kirche_fern.ku_strommast_fern.ku_wasserturm_fern.schuppen_fern.bank.blumenbeet.faesser.faesser_fern.reifen.reifen_fern.kisten.kisten_fern.kabeltrommel.kabeltrommel_fern`.split(`.`).map(di))).map(e=>m(e));e(.7);let M={haus:[],kirche:[],kiosk:[],mast:[],turm:[],wrack:[],halt:[],baum:[],schuppen:[],palette:[],ballen:[],bank:[],beet:[],faesser:[],reifen:[],kisten:[],trommel:[]},ne=(e,r,i,a,o,s={})=>{for(let c=0;c<(s.versuche??1);c++){let l=i*(t.mische(t.haupt,t.haupt.halb,r)+t.rand+a+o+c*1.5),d=t.punkt(r,l);if(!this.frei(d.x,d.z,o))continue;this.belege(d.x,d.z,o);let f=Math.atan2(Math.cos(d.w)*i,-Math.sin(d.w)*i)+(s.dreh??0),p=1e9;for(let[e,t]of[[0,0],[o*.6,o*.6],[-o*.6,o*.6],[o*.6,-o*.6],[-o*.6,-o*.6]])p=Math.min(p,n.hoehe(d.x+e,d.z+t,!0));return M[e].push({m:$(d.x,p-(s.tief??.05),d.z,f,s.s??1),farbe:s.farbe?new u(s.farbe):void 0}),!0}return!1},re=t.laenge;this.dorfBauten();for(let[e,t]of[[.052,1],[.088,-1]])this.einzel(_b(),e*re,t*(this.rand(e*re)+3.6),t>0?.5:-.4,{r:3.6});for(let[e,t]of[[.046,1],[.058,1],[.03,-1],[.12,1],[.97,-1]])ne(`bank`,e*re,t,.7,.9,{versuche:5});ne(`kirche`,.105*re,1,6,8.5,{s:1.25,versuche:12}),ne(`turm`,.53*re,1,16,5,{s:.8,versuche:12}),ne(`kiosk`,.018*re,-1,1.6,2.4,{versuche:6}),ne(`halt`,.965*re,1,1.2,2.2,{versuche:6}),ne(`wrack`,.31*re,-1,1.6,2.6,{dreh:.7,versuche:4}),ne(`wrack`,.72*re,1,2,2.6,{dreh:-.5,versuche:4,farbe:`#bcd6ff`}),ne(`kirche`,.8*re,-1,30,8.5,{s:1.1,versuche:10});let ie=[`#ffffff`,`#ffe7b8`,`#ffd2bd`,`#d6e9ff`,`#dff3cf`,`#fff3a8`,`#f7c9d8`];for(let e=6;e<re;e+=6.5){let n=t.abschnitt(e),r=e/re,i=n===`kern`||r>.42&&r<.5,a=n===`hof`,o=n===`wald`&&!i,s=n===`feld`;for(let t of[1,-1]){let n=this.rnd();i&&n<.66?ne(`haus`,e,t,1.4+this.rnd()*3,4.3,{s:1+this.rnd()*.22,dreh:(this.rnd()-.5)*.3,farbe:ie[Math.floor(this.rnd()*ie.length)]}):i&&n<.8?ne(`beet`,e,t,.8,1.1,{dreh:this.rnd()*3}):a&&n<.28?ne(`schuppen`,e,t,1.2,2.6,{dreh:(this.rnd()-.5)*.6}):a&&n<.46?ne(`haus`,e,t,5+this.rnd()*8,4.3,{s:1.15,farbe:ie[Math.floor(this.rnd()*ie.length)]}):a&&n<.62?ne(`palette`,e,t,.8,1.1,{dreh:this.rnd()*3}):a&&n<.8?ne(`ballen`,e,t,.8+this.rnd()*4,1.2,{dreh:this.rnd()*3}):s&&n<.5?ne(`ballen`,e,t,5+this.rnd()*20,1.2,{dreh:this.rnd()*3}):s&&n<.6?ne(`baum`,e,t,14+this.rnd()*12,2.2,{s:.9,dreh:this.rnd()*6,tief:.15}):o?ne(`baum`,e,t,.4+this.rnd()*2.2,1.7,{s:.85+this.rnd()*.55,dreh:this.rnd()*6,tief:.15}):!s&&n<.92&&ne(`baum`,e,t,1.8+this.rnd()*5,2.2,{s:.75+this.rnd()*.5,dreh:this.rnd()*6,tief:.15})}for(let t of[1,-1])!s&&this.rnd()<(o?1:.75)&&ne(i&&this.rnd()<.55?`haus`:`baum`,e,t,(o?6:15)+this.rnd()*22,i?4.3:2.2,{s:.95+this.rnd()*.4,dreh:this.rnd()*.8,farbe:ie[Math.floor(this.rnd()*ie.length)],tief:.15})}let ae=e=>t=>{M[e].push({m:$(t.x,t.y,t.z,this.rnd()*6,.9+this.rnd()*.25)})};this.streue(`hof`,9,[.5,1.6],.7,ae(`faesser`)),this.streue(`hof`,7,[.5,1.6],.8,ae(`kisten`)),this.streue(`hof`,5,[.6,2.4],.9,ae(`trommel`)),this.streue(`hof`,6,[.5,1.6],.7,ae(`reifen`)),this.streue(`kern`,8,[.5,1.4],.7,ae(`faesser`)),this.streue(`kern`,8,[.5,1.4],.8,ae(`kisten`)),this.streue(`kern`,4,[.6,1.6],.7,ae(`reifen`)),this.streue(`wald`,5,[.5,1.5],.7,ae(`reifen`)),this.dorfKlein();let oe=t.haupt;for(let e=0;e<760;e++){let e=Math.floor(this.rnd()*oe.n),t=this.rnd()*Math.PI*2,r=45+this.rnd()*95,i=oe.x[e]+Math.sin(t)*r,a=oe.z[e]+Math.cos(t)*r;t6(i*.02+40,a*.02)<.5||!this.frei(i,a,2.2,14)||(this.belege(i,a,1.6),M.baum.push({m:$(i,n.hoehe(i,a,!0)-.2,a,this.rnd()*6,.8+this.rnd()*.6),farbe:this.laubFarbe()}))}for(let e of M.baum)e.farbe=this.laubFarbe();let se=[],ce=null;for(let e=20;e<re*.62;e+=34){let r=-(t.mische(t.haupt,t.haupt.halb,e)+t.rand+1.7),i=t.punkt(e,r);if(this.amAst(i.x,i.z,1.6)||this.gelaende.nah(i.x,i.z).d<.8){ce=null;continue}M.mast.push({m:$(i.x,n.hoehe(i.x,i.z,!0)-.2,i.z,i.w)});let a=[-.85,.85].map(e=>new p7(i.x+Math.cos(i.w)*e,i.y+8.1,i.z-Math.sin(i.w)*e));ce&&a.forEach((e,t)=>{let n=ce[t];for(let t=0;t<12;t++)for(let r of[t/12,(t+1)/12]){let t=n.clone().lerp(e,r);se.push(t.x,t.y-4*r*(1-r)*1.1,t.z)}}),ce=a}let le=new fn;le.setAttribute(`position`,new T(se,3)),this.gruppe.add(new ro(le,new uo({color:`#33302c`}))),this.bauSchar(()=>{let e=new w;e.dazu(V(.75,.75,1.2,20).rotateZ(Math.PI/2),{farbe:`#e0b757`,rau:.95,holz:1},{y:.72});for(let t of[-1,1])for(let n of[.6,.4,.2])e.dazu(new N(n,.025,3,12).rotateY(Math.PI/2),U(`#b98f42`),{x:t*.6,y:.72});for(let t of[-.35,0,.35])e.dazu(new N(.755,.014,3,16).rotateY(Math.PI/2),U(`#a9803a`),{x:t,y:.72});return e},M.ballen,140);let ue=(e,t,n)=>{t.length&&this.schar(new g6(e,t,n))};ue(r,M.haus,{weit:260,fern:i,fernAb:30});let de=new hr({vertexColors:!0,roughness:.95}),fe=(e,t)=>e.map(e=>({geo:e.geo,mat:h7(e.mat,this.wind,t,!1,!1,!0)}));ue(fe(f,.012),M.baum,{weit:240,fern:fe(p,.008),fernAb:15,weiter:_.map(e=>({geo:g7(e.geo),mat:de})),weiterAb:52}),ue(a,M.kirche,{weit:400,fern:v,fernAb:60}),ue(o,M.kiosk,{weit:150}),ue(s,M.mast,{weit:200,fern:y,fernAb:20}),ue(c,M.turm,{weit:400,fern:b,fernAb:40}),ue(l,M.wrack,{weit:130}),ue(d,M.halt,{weit:130}),ue(h,M.schuppen,{weit:150,fern:x,fernAb:34}),ue(g,M.palette,{weit:70}),ue(S,M.bank,{weit:60}),ue(C,M.beet,{weit:60}),ue(ee,M.faesser,{weit:110,fern:E,fernAb:16}),ue(D,M.reifen,{weit:110,fern:O,fernAb:16}),ue(k,M.kisten,{weit:110,fern:A,fernAb:14}),ue(te,M.trommel,{weit:110,fern:j,fernAb:16});let pe=new p7;for(let e of M.haus)this.rnd()<.5&&this.rauch.push(pe.set(1.1,5.9,.4).applyMatrix4(e.m).clone());this.waesche(M.haus)}dorfBauten(){let e=this.strecke,t=e.laenge;{let n=.703*t,r=this.rand(n)+.7;this.einzel(ib(r,24),n,0,0,{r:0});for(let t of[-1,1])for(let i of[-14,-6,0,6,14]){let a=e.punkt(n+i,t*(r+3));this.belege(a.x,a.z,4.5)}}this.bach();{let e=.265*t,n=this.rand(e)+17,r=this.einzel(ob(),e,-n,0,{r:7});r.rotation.y+=Math.PI-.55;let i=sb().netz();i.position.set(0,8.3,2.6),r.add(i),this.dreher.push({o:i,tempo:.7})}}bach(){let e=this.strecke,t=e.laenge,n=this.gelaende;if(n.bach&&e.plan.bach){let r=e.plan.bach.bei*t,i=this.rand(r),a=e.punkt(r,0);this.einzel(ab(i,e.plan.bach.laenge,n.bach.y-a.y,(t,n)=>e.punkt(r+n,t).y-a.y),r,0,0,{y:a.y});let o=[],s=[],c=[],l=0;for(let e=-128;e<=128;e+=4,l++){let t=n.bachOrt(e-.5),r=n.bachOrt(e+.5),i=n.bachOrt(e),a=Math.atan2(r.x-t.x,r.z-t.z);for(let t of[-6.5,6.5])o.push(i.x+Math.cos(a)*t,n.bach.y,i.z-Math.sin(a)*t),s.push(t/6.5,e);if(l){let e=l*2;c.push(e-2,e-1,e,e-1,e+1,e)}}let u=new fn;u.setAttribute(`position`,new T(o,3)),u.setAttribute(`uv`,new T(s,2)),u.setIndex(c),u.computeVertexNormals();let d=new rs({side:2,uniforms:{t:this.wind,...D.clone(J.fog)},fog:!0,vertexShader:`varying vec2 u; varying vec3 w;
#include <fog_pars_vertex>
void main(){ u = uv; w = (modelMatrix * vec4(position, 1.0)).xyz; vec4 mvPosition = viewMatrix * vec4(w, 1.0); gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}`,fragmentShader:`uniform float t; varying vec2 u; varying vec3 w;
#include <fog_pars_fragment>
 float r(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); } float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(r(i),r(i+vec2(1,0)),f.x), mix(r(i+vec2(0,1)),r(i+vec2(1,1)),f.x), f.y); }
          void main(){ vec2 q = vec2(u.x * 6.5, u.y - t * 1.7); float a = n(q * vec2(1.1, 0.42)) * 0.6 + n(q * vec2(2.7, 1.0) + 4.0) * 0.4; vec3 v = normalize(cameraPosition - w); float f = pow(1.0 - max(v.y, 0.0), 3.0);
          vec3 c = mix(vec3(0.05, 0.30, 0.34), vec3(0.16, 0.52, 0.55), a); c = mix(c, vec3(0.62, 0.80, 0.93), f * 0.75 * (0.7 + 0.5 * a)); float s = smoothstep(0.68, 0.74, n(q * vec2(1.6, 0.35) + 9.0) * 0.55 + a * 0.45); float rd = smoothstep(0.36, 0.52, abs(u.x) + (a - 0.5) * 0.2) * smoothstep(0.42, 0.62, n(q * vec2(2.0, 1.2))); c = mix(c, vec3(0.95, 0.99, 1.0), max(s * 0.6, rd * 0.55)); gl_FragColor = vec4(c, 1.0);
          #include <fog_fragment>
          #include <colorspace_fragment>
          }`});this.gruppe.add(new ur(u,d));let f=[],p=[];for(let e=0;e<150;e++){let t=(this.rnd()-.5)*170;if(Math.abs(t)<i+2.5)continue;let r=(this.rnd()<.5?-1:1)*(3+this.rnd()*2.6),a=n.bachOrt(t),o=a.x+Math.sin(n.bach.w)*r,s=a.z+Math.cos(n.bach.w)*r;(e%3?f:p).push({m:$(o,Math.max(n.bach.y-.25,n.hoehe(o,s)-.15),s,this.rnd()*6,.7+this.rnd()*.7)})}this.bauSchar(pb(),f,90,!1),this.bauSchar(new w().dazu(new ae(.55,0),U(`#a9a294`,.8),{y:.1,sy:.6}),p,90)}}dorfKlein(){let e=(e,t=.9,n=.25,r=!1)=>i=>{e.push({m:$(i.x,i.y,i.z,r?i.w:this.rnd()*6,t+this.rnd()*n)})},t=[],n=[],r=[],i=[],a=[],o=[],s=[],c=[];this.streue(`feld`,3,[1.2,3],.8,e(c,1,.1,!0)),this.streue(`kern`,13,[.45,.6],.35,e(s,1,.05,!0)),this.streue(`kern`,26,[.45,1.6],.5,e(o)),this.streue(`hof`,9,[.5,1.8],.6,e(r)),this.streue(`wald`,11,[.9,2.2],1.3,e(i,.9,.2,!0)),this.streue(`wald`,60,[.4,5],.35,e(a,.9,.9)),this.streue(`bach`,8,[.5,1.6],.5,e(o));for(let t of[`kern`,`feld`,`wald`,`hof`,`bach`])this.streue(t,3,[.5,.9],.6,e(n,1,.1,!0));let l=this.strecke,u=l.plan.abschnitte.find(e=>e.art===`feld`),d=this.guete===`niedrig`?2:1;for(let e=u.von*l.laenge+14;e<u.bis*l.laenge-10;e+=1.15)for(let n of[1,-1])if(!(e6(e*.028,n*3)<.4))for(let r=0;r<6;r+=d){let i=l.punkt(e+(this.rnd()-.5)*.4,n*(this.rand(e)+1.5+r*1.25+this.rnd()*.4));this.frei(i.x,i.z,.3,.4)&&t.push({m:$(i.x,this.gelaende.hoehe(i.x,i.z,!0)-.05,i.z,Math.atan2(this.sonnenRichtung.x,this.sonnenRichtung.z)+(this.rnd()-.5)*.7,.85+this.rnd()*.4)})}let f=h7(_t(),this.wind,.035);this.schar(new g6([{geo:cb().geometrie(),mat:f}],t,{weit:95,schatten:!1,hoechst:520})),this.bauSchar(lb(`#d8412f`),n,90),this.bauSchar(ub,r,80),this.bauSchar(db,i,110),this.bauSchar(fb(),a,45,!1),this.bauSchar(mb,o,80,!0,18),this.bauSchar(hb,s,130),this.bauSchar(gb,c,110)}waesche(e){let t=this.strecke,n=[],r=[],i=new w,a=[`#f7f3ea`,`#e4574a`,`#5a9be0`,`#f2c14e`,`#8fcf9a`,`#f0a3bd`].map(e=>new u(e)),o=0,s=(e,t,r)=>{let i=.35,o=t.clone().sub(e),s=o.length();for(o.normalize();i<s-.5;){let c=.45+this.rnd()*.6,l=.6+this.rnd()*.6;if(i+c>s-.2)break;let u=(i+c/2)/s,d=e.clone().lerp(t,u);d.y-=4*u*(1-u)*r;let f=new q(c,l,2,3).translate(0,-l/2,0).rotateY(Math.atan2(o.x,o.z)-Math.PI/2).translate(d.x,d.y,d.z),p=f.attributes.uv;for(let e=0;e<p.count;e++)p.setY(e,(1-p.getY(e))*l);let m=a[Math.floor(this.rnd()*a.length)],h=new Float32Array(p.count*3);for(let e=0;e<p.count;e++)h.set([m.r,m.g,m.b],e*3);f.setAttribute(`color`,new _r(h,3)),n.push(f.toNonIndexed()),i+=c+.12}};for(let e=12;e<t.laenge&&o<14;e+=17){let n=e/t.laenge;if(!(n<.16||n>.85||n>.42&&n<.54||n>.66&&n<.78))continue;let i=(o%2?1:-1)*(t.mische(t.haupt,t.haupt.halb,e)+t.rand+2.1),a=t.punkt(e,i),c=t.punkt(e+5.5,i);if(!this.frei(a.x,a.z,.4)||!this.frei(c.x,c.z,.4))continue;o++,this.belege((a.x+c.x)/2,(a.z+c.z)/2,2);let l=new p7(a.x,this.gelaende.hoehe(a.x,a.z,!0)+2.2,a.z),u=new p7(c.x,this.gelaende.hoehe(c.x,c.z,!0)+2.2,c.z);for(let e of[l,u])r.push({m:$(e.x,e.y-2.2,e.z,a.w)});s(l,u,.18)}for(let e of[.028,.075,.098,.135,.94]){let n=e*t.laenge,r=this.rand(n)+1.1,a=t.punkt(n,r),o=t.punkt(n+2.5,-r);for(let e of[a,o])i.dazu(K([e.x,e.y-.3,e.z],[e.x,e.y+6.3,e.z],.09,6),z(`#a97a4a`));let c=new p7(a.x,a.y+6.1,a.z),l=new p7(o.x,o.y+6.1,o.z);s(c,l,.75);for(let e=0;e<12;e++){let t=e=>{let t=c.clone().lerp(l,e);return[t.x,t.y-4*e*(1-e)*.75,t.z]};i.dazu(K(t(e/12),t((e+1)/12),.02,3),U(`#efe6d2`))}}{let e=i.netz();this.gruppe.add(e)}if(!n.length)return;let c=new ur(_o(n,!1),h7(new hr({vertexColors:!0,side:2,roughness:.9}),this.wind,.16,!0));c.castShadow=!0,c.receiveShadow=!0,this.gruppe.add(c);let l=new w;l.dazu(V(.05,.06,2.35,8),z(`#b98a5a`),{y:1.1}).dazu(L(.6,.07,.07,.01,1),z(`#a97a4a`),{y:2.2}),this.bauSchar(l,r,90)}nadeln(e){let t=this.strecke,n=[],r=(e,t,r,i,a)=>{let o=this.gelaende.nah(e,t).d<34,s=o?24:14,c=o?15:9,l=[],u=[],d=this.gelaende.hoehe(e,t,!0)-2.5;for(let n=0;n<=c;n++){let o=n/c,f=a===0?o<.5?1-1.35*o:o<.86?.325-(o-.5)*.35:o<.95?.34:.26*(1-(o-.95)*12):o<.42?1-o:o<.93?.56-(o-.42)*.09:o<.98?.54:.3;for(let a=0;a<s;a++){let c=a/s*Math.PI*2,p=.82+.36*e6(Math.sin(c)*2.6+e,Math.cos(c)*2.6+t)+.16*(e6(Math.sin(c)*7+e,Math.cos(c)*7+o*2)-.5)+.07*Math.sin(o*38),m=Math.max(0,r*f*p);if(l.push(e+Math.sin(c)*m,d+(i+2.5)*(o===1?.985:o),t+Math.cos(c)*m),n){let e=(n-1)*s+a,t=(n-1)*s+(a+1)%s;u.push(e,t,e+s,e+s,t,t+s)}}}let f=l.length/3;l.push(e,d+(i+2.5)*.99,t);for(let e=0;e<s;e++)u.push(c*s+e,c*s+(e+1)%s,f);let p=new fn;p.setAttribute(`position`,new T(l,3)),p.setIndex(u);let m=l.length/3,h=new Float32Array(m*4);for(let e=0;e<m;e++)h.set([99,0,1,0],e*4);p.setAttribute(`bahn`,new _r(h,4)),p.setAttribute(`extra`,new _r(new Float32Array(m*2),2)),p.computeVertexNormals(),n.push(p)},i=(e,n,i,a,o)=>{let s=t.punkt(e,n);this.frei(s.x,s.z,i*1.05,2)&&(this.belege(s.x,s.z,i*1.05),r(s.x,s.z,i,a,o))},a=t.laenge;i(.075*a,21,9,25,0),i(.05*a,-34,17,17,1),i(.34*a,-24,10,27,0),i(.47*a,24,8,21,0),i(.93*a,-23,9,23,0),i(.62*a,26,11,28,0);for(let e=0;e<260;e++){let e=this.rnd()*a,n=this.rnd()<.5?1:-1,r=this.rnd()<.35?0:1;if(t.istAbgrund(e,n))continue;let o=r?9+this.rnd()*20:4+this.rnd()*5;i(e,n*(16+o+this.rnd()*95),o,r?8+this.rnd()*17:9+this.rnd()*14,r)}let o=t.plan.abschnitte.find(e=>e.art===`schlucht`);for(let e=o.von*a+6;e<o.bis*a-4;e+=9)for(let n of[1,-1]){let i=8+this.rnd()*3.5,a=t.punkt(e,n*(this.rand(e)+i*.98+.6));this.gelaende.nah(a.x,a.z).d<i*.86||this.amAst(a.x,a.z,i)||(this.belege(a.x,a.z,i*.9),r(a.x,a.z,i,11+this.rnd()*9,1))}{let e=(o.von+o.bis)*.5*a,r=t.punkt(e,0),i=n8(this.rand(e)+1.6,1.9,2.6,e6);i.rotateY(r.w).translate(r.x,r.y-.8,r.z);let s=i.attributes.position.count,c=new Float32Array(s*4);for(let e=0;e<s;e++)c.set([99,0,1,0],e*4);i.setAttribute(`bahn`,new _r(c,4)),i.setAttribute(`extra`,new _r(new Float32Array(s*2),2)),n.push(i)}for(let t of l6(_o(n,!1),6)){let n=new ur(t,e);n.castShadow=n.receiveShadow=!0,this.gruppe.add(n)}}async bardenas(e){let t=this.strecke,n=this.gelaende,r=(await Promise.all([`fels_gross`,`fels_flach`,`fels_gruppe`,`busch`,`mauerrest`,`olivenbaum`,`lavendel`].map(di))).map(e=>m(e)),i=(await Promise.all([`fels_gross_fern`,`fels_flach_fern`,`fels_gruppe_fern`,`busch_fern`,`mauerrest_fern`,`olivenbaum_fern`].map(di))).map(e=>m(e));e(.7);let a=[[],[],[],[],[],[],[]],o=[2,1.2,1.8,.7,1.3,1.6,.6];await this.bardenasBauten();let s=()=>new u().setHSL(.1+this.rnd()*.03,.3,.8+this.rnd()*.15),c=(e,r,i,c,l=.1)=>{let d=t.punkt(r,i),f=o[e]*c*.7;this.frei(d.x,d.z,f,.5)&&(this.belege(d.x,d.z,f*.8),a[e].push({m:$(d.x,n.hoehe(d.x,d.z,!0)-l*c,d.z,this.rnd()*6,c),farbe:e<3?s():e===3||e===5?new u().setHSL(.16,.35,.8):void 0}))};for(let e=0;e<t.laenge;e+=3.2)for(let n of[1,-1]){if(t.istAbgrund(e,n))continue;let r=t.mische(t.haupt,t.haupt.halb,e)+t.rand,i=this.rnd(),a=r+1+this.rnd()*this.rnd()*26,o=t.abschnitt(e);o===`fluss`?i<.5?c(1,e,n*(r+.9+this.rnd()*9),.45+this.rnd()*.8,.3):i<.72&&c(3,e,n*(r+1+this.rnd()*12),.6+this.rnd()*.5,.05):o===`schaefer`?i<.34?c(5,e,n*(r+2+this.rnd()*15),.8+this.rnd()*.5,.05):i<.5?c(4,e,n*(r+2.2),1,.05):i<.74?c(6,e,n*(r+.8+this.rnd()*5),.9+this.rnd()*.5,.05):i<.86&&c(3,e,n*a,.7,.05):i<.16?c(0,e,n*(a+2),.6+this.rnd()*1.4,.35):i<.28?c(1,e,n*a,.7+this.rnd()*1.1,.2):i<.4?c(2,e,n*(a+1),.6+this.rnd()*.9,.2):i<.78?c(3,e,n*a,.6+this.rnd()*.9,.05):i<.81?c(4,e,n*(r+2.4),1,.05):i<.88&&c(5,e,n*(r+3+this.rnd()*9),.8+this.rnd()*.4,.05)}r.forEach((e,t)=>{a[t].length&&this.schar(new g6(e,a[t],{weit:[170,85,110,75,95,150,45][t],schatten:t!==6,fern:i[t],fernAb:[26,14,20,11,18,22][t]}))})}async bardenasBauten(){let e=this.strecke,t=e.laenge,n=this.gelaende,r=(e,t,n,r,i)=>{let a=this.einzel(e,t,n,r,{r:i});i===3&&(a.scale.setScalar(1.45),a.position.y+=.35,a.rotation.z=.16)};for(let n of[.225,.292]){let r=n*t,i=e.mische(e.haupt,e.haupt.halb,r);this.einzel(t8(),r,i+3.5,0,{y:e.punkt(r,i+1).y-.38})}{let e=.418*t;r(e8(),e,-(this.rand(e)+7.5),-Math.PI/2+.25,6)}{let e=.45*t;r(_b(),e,this.rand(e)+3.6,.6,3.4)}{let e=.505*t;r(e8(),e,this.rand(e)+13,Math.PI/2,7)}{let e=.825*t;r(i8(),e,this.rand(e)+3.4,.9,3)}{let e=.785*t;r(i8(),e,-(this.rand(e)+3.4),2.4,3)}{let e=.862*t,n=this.rand(e)+1.6,r=new w,i=e=>6.4-4*e*(1-e)*.9;for(let e of[-1,1]){for(let t of[-.8,.8])r.dazu(K([e*n,-1,t],[e*n,7.9,t],.16,7),z(`#8d5e35`));r.dazu(L(.2,.2,2.1,.03,1),z(`#a97a4a`),{x:e*n,y:7.5});for(let t of[-1,1])for(let a=0;a<12;a++){let o=a/12,s=(a+1)/12;r.dazu(K([(o*2-1)*n,i(o)+(e>0?1.1:0),t*.8],[(s*2-1)*n,i(s)+(e>0?1.1:0),t*.8],.035,4),U(`#d9c393`))}}for(let e=0;e<34;e++)e%11!=7&&r.dazu(L(.42,.06,1.7,.01,1),z([`#c98f56`,`#b67c48`,`#a56f3f`][e%3]),{x:((e+.5)/34*2-1)*n,y:i((e+.5)/34),rx:(e%5-2)*.02});this.einzel(r,e,0)}{let r=m(await di(`storch_nest`)),i=[],a=[];for(let[r,o]of[[.03,1],[.955,-1],[.55,-1]]){let s=r*t,c=e.punkt(s,o*(this.rand(s)+4));if(!this.frei(c.x,c.z,.9))continue;this.belege(c.x,c.z,.9);let l=n.hoehe(c.x,c.z,!0);a.push({m:$(c.x,l,c.z,0)}),i.push({m:$(c.x,l+6.9,c.z,this.rnd()*6)})}i.length&&this.schar(new g6(r,i,{weit:130})),this.bauSchar(new w().dazu(V(.13,.2,7,8),z(`#a97a4a`),{y:3.4}).dazu(L(1.5,.12,1.5,.02,1),z(`#8d5e35`),{y:6.85}),a,160)}let i=(e,t=.9,n=.3,r=!1)=>i=>{e.push({m:$(i.x,i.y,i.z,r?i.w:this.rnd()*6,t+this.rnd()*n)})},a=[],o=[],s=[],c=[],l=[],u=[];this.streue(`ebene`,12,[.8,4],.6,i(a,1,.9)),this.streue(`kante`,10,[.6,2],.6,i(a,1,.6)),this.streue(`schlucht`,6,[.4,1],.5,i(a,.9,.4)),this.streue(`fluss`,14,[.8,6],1.1,i(o,.8,.6)),this.streue(`fluss`,40,[.7,9],.5,i(l,.8,.5)),this.streue(`ebene`,16,[.6,9],.6,i(s,.9,.8)),this.streue(`schaefer`,6,[.6,2],.6,i(u));for(let e of[`ebene`,`kante`,`schaefer`,`schlucht`,`fluss`])this.streue(e,3,[.5,.9],.6,i(c,1,.1,!0));this.bauSchar(r8(),a,100),this.bauSchar(a8(),o,90),this.bauSchar(o8(),s,60),this.bauSchar(lb(`#c2452a`),c,90),this.bauSchar(pb(),l,80,!1),this.bauSchar(ub,u,80)}async zuschauer(){let e=this.strecke,t=e.laenge,n=[[`fr_bauer`,`jubeln`,1.75,1],[`zu_mango`,``,.95,0],[`zu_kiki`,``,.62,0],[`zu_fjord`,``,1,0],[`zu_rosso`,``,.62,0],[`si_katze_rot`,``,.6,2],[`si_katze_getigert`,``,.6,2],[`si_katze_dreifarbig`,``,.6,2],[`si_katze_schwarzweiss`,``,.6,2],[`si_mastin`,``,1.05,2],[`si_podenco`,``,.9,2],[`si_galgo`,``,1,2],[`si_mischling_klein`,``,.6,2],[`me_freiwillige_1`,``,1.7,3],[`me_manolo`,``,1.72,3],[`me_baeckerin`,``,1.68,3],[`me_paco`,``,1.7,3],[`me_rocio`,``,1.66,3]],r={dorf:[`fr_bauer`,`zu_mango`,`zu_kiki`,`zu_fjord`,`si_katze_getigert`,`si_mischling_klein`,`me_baeckerin`],bardenas:[`zu_rosso`,`zu_mango`,`si_podenco`,`si_galgo`,`si_katze_rot`,`me_paco`],wald:[`zu_fjord`,`zu_mango`,`si_mastin`,`si_mischling_klein`,`si_katze_getigert`,`me_freiwillige_1`,`fr_bauer`],basar:[`si_katze_rot`,`si_katze_dreifarbig`,`si_katze_schwarzweiss`,`zu_kiki`,`si_mastin`,`me_manolo`,`me_rocio`],kueste:[`si_galgo`,`si_podenco`,`si_katze_dreifarbig`,`zu_rosso`,`si_mischling_klein`,`me_freiwillige_1`,`me_rocio`,`me_paco`]},i=n.filter(e=>r[this.art].includes(e[0])),a=await Promise.all(i.map(async([e])=>di(e))),o=i.map(()=>[]),s=[],c=[[.004,1,26],[.985,-1,26],[e.schanzen[0].s/t+.012,-1,12],[.22,1,9],[.45,-1,9],[.76,1,9],[.9,1,8],[.045,-1,14],[.955,1,14],[.33,1,8],[.6,-1,9]],l=this.art===`bardenas`?.6:1,u=this.belegt.slice();for(let[n,r,a]of c){let c=Math.round(a*l);for(let a=0;a<c;a++){let l=n*t+(a-c/2)*.95+this.rnd()*.3;if(e.istAbgrund(l,r))continue;let d=r*(e.mische(e.haupt,e.haupt.halb,l)+e.rand+1.25+a%2*.9),f=e.punkt(l,d);if(this.amAst(f.x,f.z,1)||u.some(e=>Math.hypot(e.x-f.x,e.z-f.z)<e.r*1.25+.4))continue;let p=Math.floor(this.rnd()*i.length);i[p][3]%2&&this.rnd()<.55&&(p=Math.floor(this.rnd()*i.length));let m=i[p][3]%2,h=f.y-.12,g=m?0:.62;g&&s.push({m:$(f.x,h,f.z,f.w+this.rnd()*.5)});let _=Math.atan2(-Math.cos(f.w)*r,Math.sin(f.w)*r)+(this.rnd()-.5)*.6;o[p].push({m:$(f.x,h+g,f.z,_),hopst:.05+this.rnd()*.95}),this.belege(f.x,f.z,.4)}}a.forEach((e,t)=>{if(!o[t].length)return;let[,,n]=i[t],r=e.clips.find(e=>/jubel|wink|cheer|freu/i.test(e.name))??e.clips.find(e=>/idle|steh|sitz|warte/i.test(e.name))??e.clips[0],a=m(e,r?.name,.6),s=e.clips.find(e=>e.name===`run`),c=i[t][3]===0&&s?u3(e.szene,s)?.vorn:null;if(i[t][3]<2)for(let e of a)e.geo.rotateY(c?-Math.atan2(c.x,c.z):Math.PI);let l=new ia;for(let e of a)e.geo.computeBoundingBox(),l.union(e.geo.boundingBox);let u=n/(l.max.y-l.min.y);for(let e of a)e.geo.translate(-(l.min.x+l.max.x)/2,-l.min.y,-(l.min.z+l.max.z)/2).scale(u,u,u);this.schar(new g6(a,o[t],{weit:75,schatten:this.guete!==`niedrig`}))});let d=new w;for(let e of[.1,.31,.52])for(let t of[-1,1])d.dazu(L(.8,.15,.03,.01,1),z(`#d2a066`),{y:e,z:t*.33}),d.dazu(L(.03,.15,.66,.01,1),z(`#c08c55`),{y:e,x:t*.39});d.dazu(L(.8,.03,.68,.01,1),z(`#dcae75`),{y:.61}),this.bauSchar(d,s,70)}gras(){let e=this.strecke,t=this.thema.gras,n=[],r=[],i=[],a=ta(3),o=new u(t.unten),s=new u(t.oben);for(let e=0;e<11;e++){let e=a()*6.28,t=a()*.2,c=.13+a()*.2,l=.02,u=Math.sin(e)*t,d=Math.cos(e)*t,f=a()*6.28,p=.05+a()*.14,m=Math.cos(f)*l,h=-Math.sin(f)*l,g=Math.sin(e)*p,_=Math.cos(e)*p,v=[[u-m,0,d-h,0],[u+m,0,d+h,0],[u+g*.4+m*.8,c*.55,d+_*.4+h*.8,.55],[u+g*.4-m*.8,c*.55,d+_*.4-h*.8,.55],[u+g,c,d+_,1]];for(let e of[0,1,2,0,2,3,3,2,4]){let t=v[e];n.push(t[0],t[1],t[2]),r.push(0,1,0);let a=o.clone().lerp(s,t[3]);i.push(a.r,a.g,a.b)}}let c=new fn;c.setAttribute(`position`,new T(n,3)),c.setAttribute(`normal`,new T(r,3)),c.setAttribute(`color`,new T(i,3));let l=h7(new hr({vertexColors:!0,side:2,roughness:.9}),this.wind,.16,!1,!0),d=[],f=[],p=this.guete===`niedrig`?Math.min(3e3,t.n):t.n,m=[`#ffffff`,`#ffd54a`,`#e8503c`,`#a77be0`].map(e=>new u(e));for(let n=0;n<p;n++){let r=this.rnd()*e.laenge,i=this.rnd()<.5?1:-1,a=e.mische(e.haupt,e.haupt.halb,r);if(e.istAbgrund(r,i))continue;let o=a+.7+this.rnd()**1.6*t.weit,s=e.punkt(r,i*o);if(e6(s.x*.23,s.z*.23)<.42||this.amAst(s.x,s.z,.2))continue;let c=o<a+e.rand+1?s.y-.02:this.gelaende.hoehe(s.x,s.z,!0)-.02;if(this.art===`kueste`&&c<1.9)continue;let l=.7+this.rnd()*.9;d.push({m:$(s.x,c,s.z,this.rnd()*6,l),farbe:new u().setHSL(.15+this.rnd()*.12,.25,.75+this.rnd()*.15)}),t.blumen&&n%6==0&&f.push({m:$(s.x+.2,c,s.z,this.rnd()*6,l),farbe:m[Math.floor(e6(s.x*.1,s.z*.1)*3.99)]})}if(this.schar(new g6([{geo:c,mat:l}],d,{weit:50,schatten:!1,hoechst:1500})),f.length){let e=[];for(let t=0;t<4;t++)e.push(new cs(.034,7).rotateX(-1.1).rotateY(t*1.7).translate(Math.sin(t*2.4)*.13,.3+t*.03,Math.cos(t*2.4)*.13));this.schar(new g6([{geo:_o(e),mat:h7(new hr({side:2,roughness:.8}),this.wind,.16,!1,!0)}],f,{weit:45,schatten:!1,hoechst:320}))}}async kraut(){if(this.art!==`dorf`&&this.art!==`wald`)return;let e=this.strecke,t=await d(`texturen/unkraut.webp`,!0,!1),n=[];for(let e=0;e<2;e++)n.push(new q(1,1).translate(0,.46,0).rotateY(e*Math.PI/2));let r=_o(n),i=r.attributes.normal;for(let e=0;e<i.count;e++)i.setXYZ(e,0,1,0);let a=[];for(let t=0;t<700;t++){let t=this.rnd()*e.laenge,n=this.rnd()<.5?1:-1,r=e.punkt(t,n*(e.mische(e.haupt,e.haupt.halb,t)+e.rand+1.2+this.rnd()*9));this.frei(r.x,r.z,.3,.6)&&a.push({m:$(r.x,this.gelaende.hoehe(r.x,r.z,!0)-.05,r.z,this.rnd()*6,.7+this.rnd()*.8),farbe:new u().setHSL(.22,.35,.85)})}this.schar(new g6([{geo:r,mat:h7(new hr({map:t,alphaTest:.45,side:2,roughness:.95}),this.wind,.06,!1,!0)}],a,{weit:70,schatten:!1}))}setzeGuete(e){this.guete=e;let t=e===`hoch`?2048:e===`mittel`?1536:1024;this.sonne.shadow.mapSize.set(t,t),this.sonne.shadow.map?.dispose(),this.sonne.shadow.map=null}vogel=null;leben(e,t,n,r){let i=this.art===`bardenas`,a=this.strecke,o=this.guete===`niedrig`?.45:1,c=Math.random;for(let t of this.dreher)t.achse===`x`?t.o.rotation.x+=e*t.tempo:t.o.rotation.z+=e*t.tempo;for(let n of this.bewegt)n(e,t);if(!this.vogel){let e=new fn;e.setAttribute(`position`,new T([0,0,.35,.12,0,-.1,-.12,0,-.1,.05,0,.12,1,0,-.15,.08,0,-.18,-.05,0,.12,-.08,0,-.18,-1,0,-.15,0,0,-.05,.12,0,-.5,-.12,0,-.5],3)),this.vogel=new nt(e,new rs({side:2,uniforms:{t:this.wind,c:{value:new u(this.thema.vogel)}},vertexShader:`uniform float t; void main(){ vec3 p = position; float w = float(gl_InstanceID); p.y += abs(p.x) * sin(t * (7.0 + mod(w, 3.0)) + w * 2.1) * 0.6; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.0); }`,fragmentShader:`uniform vec3 c; void main(){ gl_FragColor = vec4(c, 1.0);
#include <colorspace_fragment>
}`}),14),this.vogel.frustumCulled=!1,this.gruppe.add(this.vogel)}for(let e=0;e<14;e++){let n=Math.floor(e/7),i=t*(.16+n*.05)+e%7*.09+n*3,a=38+n*22+e%3*3,o=r.x+Math.cos(i)*a,s=r.z+Math.sin(i)*a+20;this.vogel.setMatrixAt(e,$(o,r.y+19+n*9+Math.sin(t+e)*1.2+e%4,s,-i,1.1+n*.5))}this.vogel.instanceMatrix.needsUpdate=!0;for(let t of this.rauch)c()<e*2.2*o&&Math.hypot(t.x-r.x,t.z-r.z)<85&&n.neu({x:t.x,y:t.y,z:t.z,vx:.5,vz:.25,vy:1,dauer:2.8,gr:.4,gr2:1.9,farbe:`#f3efe8`,deck:.42,bild:s.wolke,dreh:c()*6,vdreh:c()-.5});if(c()<e*9*o){let e=(a.orte(r.x,r.z).s+6+c()*34)%a.laenge,o=a.abschnitt(e),l=(c()-.5)*24,u=a.punkt(e,l),d=u.y;[`wald`,`kern`,`hochwald`,`senke`,`hang`,`schonung`,`klamm`].includes(o)?n.neu({x:u.x,y:d+4+c()*3,z:u.z,vx:.8,vz:c()-.5,vy:-.9,dauer:4.5,gr:.17,farbe:[`#d9a53a`,`#9fb04a`,`#c96f2e`][Math.floor(c()*3)],bild:s.blatt,dreh:c()*6,vdreh:3}):[`feld`,`bach`,`hof`,`schaefer`,`lichtung`,`oliven`,`zentrum`,`dorfweiss`,`serpentinen`].includes(o)&&c()<.6?n.neu({x:u.x,y:d+.8+c()*1.4,z:u.z,vx:c()*1.6-.8,vz:c()*1.6-.8,vy:.25,dauer:4,gr:.3,gr2:.26,farbe:[`#ffffff`,`#ffd23c`,`#ff9a4a`,`#8fc8ff`][Math.floor(c()*4)],bild:s.falter,dreh:c()-.5,vdreh:Math.sin(t)*.9}):this.art===`basar`?c()<.4&&n.neu({x:u.x,y:d+1+c()*2,z:u.z,vx:.3,vz:.2,vy:.12,dauer:3,gr:.05,farbe:`#ffe9b0`,deck:.7,bild:s.glanz}):i&&n.neu({x:u.x,y:d+.2,z:u.z,vx:2.4,vz:1.1,vy:.25,dauer:2.6,gr:.6,gr2:2.6,farbe:`#e6cfa4`,deck:.2,bild:s.wolke,dreh:c()*6})}}schritt(e,t,n){this.wind.value=e,this.himmelT?.(e),t.updateMatrixWorld(),this.blick.setFromProjectionMatrix(this.pv.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let r=this.guete===`hoch`?1:this.guete===`mittel`?.75:.5;for(let n of this.scharen)n.schritt(t.position,this.blick,r,e);this.sonne.shadow.camera;let i=60/this.sonne.shadow.mapSize.x,a=new p7().crossVectors(m7,this.sonnenRichtung).normalize(),o=new p7().crossVectors(this.sonnenRichtung,a),s=Math.round(n.dot(a)/i)*i,c=Math.round(n.dot(o)/i)*i,l=n.dot(this.sonnenRichtung),u=a.multiplyScalar(s).addScaledVector(o,c).addScaledVector(this.sonnenRichtung,l);this.sonne.target.position.copy(u),this.sonne.position.copy(u).addScaledVector(this.sonnenRichtung,80)}nebelAn=null;freigeben(){for(let e of this.scharen)e.freigeben();ry(this.gruppe,!0),this.sonne.shadow.map?.dispose()}},e9=class{R;klang;t;lage;alt={platz:0,extra:``,rad:-1};warn=0;constructor(e,t,n,r){this.R=e,this.klang=t;let i=r.zeitfahren;po.innerHTML=`<div class="hud${i?` zeit`:``}" hidden><div class="tempo"></div><div class="kapsel obenlinks"><span>Runde <b class="r">1/${e.wahl.runden}</b></span><span><img class="napf" src="${_0()}" alt="Futter"><b class="f">0</b></span><b class="z">0:00,00</b>${i&&r.best?`<span class="best">Bestzeit <b>${lr(r.best)}</b></span>`:``}</div>
      <div class="itemfeld"${i?` hidden`:``}></div><div class="itemname"></div><canvas class="karte2" width="270" height="270"></canvas><div class="obenrechts"><button class="rund ton" aria-label="Ton an oder aus"></button><button class="rund pz" aria-label="Pause">${hi(`pause`)}</button></div>
      <div class="platz"${i?` hidden`:``}>1<small>.</small></div><div class="falsch tafel" hidden>Falsche Richtung</div><div class="gefahr" hidden>${hi(`warnung`)}<span>Der Roboter hat dich im Blick</span></div><div class="tipp">Leertaste in der Kurve halten: Drift${i?``:` · E: Extra einsetzen`}</div></div><div class="ansage"></div>
      <div class="kopf flug"><button class="knopf" data-a="ueber">Überspringen</button></div>`;let a=co(`.hud`);a.append(n.felder(i)),ai({ueber:r.ueberspringen}),co(`.pz`).addEventListener(`click`,r.pause);let o=co(`.ton`),s=()=>{o.innerHTML=hi(t.stumm?`stumm`:`ton`)};s(),o.addEventListener(`click`,()=>{t.setzeStumm(!t.stumm),s()}),this.t={platz:co(`.platz`),runde:co(`.r`),futter:co(`.f`),zeit:co(`.z`),item:co(`.itemfeld`),name:co(`.itemname`),karte:co(`.karte2`).getContext(`2d`),bahn:this.zeichneBahn(),tempo:co(`.tempo`),falsch:co(`.falsch`),gefahr:co(`.gefahr`),hud:a,flug:co(`.flug`),ansage:co(`.ansage`)},setTimeout(()=>co(`.tipp`)?.classList.add(`weg`),2e4)}zeichneBahn(){let e=this.R.strecke,t=e.haupt,n=1e9,r=-1e9,i=1e9,a=-1e9;for(let e=0;e<t.n;e++)n=Math.min(n,t.x[e]),r=Math.max(r,t.x[e]),i=Math.min(i,t.z[e]),a=Math.max(a,t.z[e]);let o=230/Math.max(r-n,a-i);this.lage=(e,t)=>[135-(e-(n+r)/2)*o,135-(t-(i+a)/2)*o];let s=document.createElement(`canvas`);s.width=s.height=270;let c=s.getContext(`2d`);c.lineJoin=c.lineCap=`round`;let l=(e,t)=>{c.beginPath();for(let t=0;t<e.n;t+=3)c.lineTo(...this.lage(e.x[t],e.z[t]));t?c.closePath():c.lineTo(...this.lage(e.x[e.n-1],e.z[e.n-1])),c.stroke()};c.strokeStyle=`rgba(12,22,18,.75)`,c.lineWidth=17,l(t,!0),c.lineWidth=11,l(e.ast,!1),c.strokeStyle=`#d9c496`,c.lineWidth=5,l(e.ast,!1),c.strokeStyle=`#fffaf0`,c.lineWidth=9,l(t,!0);let u=this.lage(t.x[0],t.z[0]);return c.fillStyle=`#d23a2b`,c.fillRect(u[0]-10,u[1]-3,20,6),s}sichtbar(e){this.t.hud.hidden=e,this.t.flug.hidden=!e}bild(e,t){let n=this.R,r=n.spieler,i=this.t,a=this.alt,o=(e,t)=>{e.textContent!==t&&(e.textContent=t)};r.platz!==a.platz&&(i.platz.innerHTML=`${r.platz}<small>.</small>`,a.platz&&t9(i.platz,`ruck`),a.platz=r.platz),o(i.runde,`${W(r.runde+1,1,n.wahl.runden)}/${n.wahl.runden}`),o(i.futter,String(r.futter)),o(i.zeit,lr(r.fertig?r.endzeit:n.zeit));let s=r.extra??``;if(r.auslosen>0){let e=Math.max(0,1.5-r.auslosen),t=Math.floor(17*(e-e*e*.24));s=gi[t*5%gi.length],t!==a.rad&&(a.rad=t,this.klang.mache(`los_rad`))}let c=r.auslosen>0,l=s+(c?`*`:r.anzahl);if(l!==a.extra){let e=!!r.extra&&!c;i.item.innerHTML=s?`<img src="${g0(s)}" alt="">${e&&r.anzahl>1?`<b>${r.anzahl}</b>`:``}`:``,i.item.classList.toggle(`frisch`,e&&a.extra.endsWith(`*`)),o(i.name,e?ti[r.extra].name:``),e&&a.extra.endsWith(`*`)&&this.klang.mache(`kiste`),a.extra=l}i.tempo.classList.toggle(`an`,r.turbo>0||r.zoomies>0),i.falsch.hidden=!(n.phase===`rennen`&&!r.fertig&&r.v>3&&Math.cos(r.w-r.ort.w)<-.4),this.warn-=e,i.gefahr.hidden=this.warn<=0;let u=i.karte;if(u.clearRect(0,0,270,270),u.drawImage(i.bahn,0,0),t){let[e,n]=this.lage(t.x,t.z);u.beginPath(),u.arc(e,n,9,0,7),u.fillStyle=`rgba(160,232,255,.7)`,u.fill()}for(let e of[...n.karts].sort((e,t)=>e===r?1:t===r?-1:0)){let[t,n]=this.lage(e.x,e.z);u.beginPath(),u.arc(t,n,e===r?11:8,0,7),u.fillStyle=e.daten.farbe,u.fill(),u.lineWidth=e===r?4:2,u.strokeStyle=e===r?`#ffe49a`:`#13201b`,u.stroke()}}warne(){this.warn=3}blitz(){t9(this.t.item,`blitz`)}futterPlus(){let e=this.t.futter.parentElement;t9(e,`plus`);let t=this.t.hud;if(t.querySelectorAll(`.flieg`).length>6)return;let n=e.getBoundingClientRect(),r=document.createElement(`img`);r.className=`flieg`,r.src=_0(Math.random()<.5?`keks`:`brocken`),r.alt=``,r.style.setProperty(`--x`,`${innerWidth/2-n.left-14}px`),r.style.setProperty(`--y`,`${innerHeight*.66-n.top}px`),r.style.left=`${n.left}px`,r.style.top=`${n.top-4}px`,r.addEventListener(`animationend`,()=>r.remove()),t.append(r)}sage(e,t=!1){this.t.ansage.classList.toggle(`klein`,t),this.t.ansage.innerHTML=`<span>${e}</span>`}};function t9(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}var n9=class{klang;steuerung;renderer;karts=[];buehne;wo=`leer`;szene=new l;kamera=new ot(58,1,.15,900);umgebung;get licht(){return this.umgebung.dorf}welt=null;ort=null;rennen=null;ansicht=null;ehrung=null;anzeige=null;fahrt=null;geist=null;geistBild=null;geistSicht=gn();aufnahme=null;rest=0;flug=-1;verfolger=new e4;vorfuehrung=new a4;ziel={t:0,gemeldet:!1,start:{w:0,neu:!0,y:0}};pause=!1;guete=`hoch`;autoGuete=!0;beiPause=()=>{};halt=!1;freieKamera=null;fremd=null;mess={fps:0,cpu:0,n:0,t:0,langsam:0,calls:0,dreiecke:0};constructor(e,t){this.klang=e,this.steuerung=t;let n=co(`#leinwand`),r=this.renderer=new m0({canvas:n,antialias:!0,powerPreference:`high-performance`});n.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.wo===`rennen`&&!this.pause&&this.beiPause()}),r.toneMapping=7,r.shadowMap.enabled=!0,r.shadowMap.type=1,r.info.autoReset=!1;let i=Object.fromEntries([...new Set(uc.map(e=>c4[e].stimmung))].map(e=>[e,s4(r,o4[e])]));this.umgebung=Object.fromEntries(uc.map(e=>[e,i[c4[e].stimmung]])),new ResizeObserver(()=>this.vermesse()).observe(document.documentElement),addEventListener(`orientationchange`,()=>setTimeout(()=>this.vermesse(),200)),this.dreheBuehne(n)}vermesse(){let e=innerWidth,t=innerHeight;e&&t&&(this.renderer.setPixelRatio(Math.min(devicePixelRatio,this.guete===`hoch`?1.75:this.guete===`mittel`?1.35:1)),this.renderer.setSize(e,t,!1),this.kamera.aspect=e/t,this.kamera.updateProjectionMatrix(),this.buehne&&(this.buehne.kamera.aspect=e/t))}setzeGuete(e){this.guete=e,this.welt?.setzeGuete(e),this.vermesse()}async ladeRacer(e){let t=0,n=await Promise.all(un.map(n=>di(n.tier.modell).then(n=>(e(++t/un.length*.8),n)))),r=await Promise.all(un.map(e=>fe(e.tier.modell)));for(let[t,i]of un.entries()){let a=n[t];this.karts.push(new ls(new _2(i.id,new g3(a.szene,a.clips,i.tier,r[t])),i.farbe,t)),t%4==3&&(e(.8+t/un.length*.2),await new Promise(e=>setTimeout(e)))}this.buehne=new pa(this.umgebung.dorf),this.vermesse()}async ladeWelt(e,t=()=>{}){if(this.ort===e&&this.welt)return this.welt;this.raeume(),this.wo=`leer`,this.welt&&(this.szene.remove(this.welt.gruppe),this.welt.freigeben(),this.welt=null,this.ort=null);let n=await _7.baue(e,this.guete,t);return ln(n.sonne,this.szene),n.setzeGuete(this.guete),this.welt=n,this.ort=e,this.szene.add(n.gruppe),this.szene.environment=this.umgebung[e],this.szene.environmentIntensity=c4[e].umgebung,this.szene.fog=new tn(...c4[e].nebel),n}starte(){let e=performance.now(),t=()=>{requestAnimationFrame(t);let n=performance.now(),r=(n-e)/1e3;e=n,this.halt||this.bild(r)};t()}raeume(){if(this.ansicht){this.szene.remove(this.ansicht.gruppe);for(let e of this.karts)this.ansicht.gruppe.remove(e.gruppe);this.ansicht.freigeben()}this.geistBild&&=(this.szene.remove(this.geistBild.gruppe),ry(this.geistBild.gruppe),null),this.ehrung&&=(this.ehrung.freigeben(this.szene),null),this.ansicht=null,this.rennen=null,this.geist=null,this.aufnahme=null,this.anzeige=null,this.pause=!1,this.flug=-1,this.kamera.view?.enabled&&(this.kamera.view.enabled=!1,this.kamera.updateProjectionMatrix()),this.klang.fahrt(!1,0,0,0,!1)}neuesRennen(e){this.raeume();let t=this.rennen=new nu(this.welt.strecke,e);return this.buehne.karte&&this.buehne.szene.remove(this.buehne.karte.gruppe),this.ansicht=new h4(t,t.feld.map(e=>this.karts[e])),this.szene.add(this.ansicht.gruppe),this.rest=0,this.ziel={t:0,gemeldet:!1,start:{w:0,neu:!0,y:0}},this.verfolger.springe(),t}zeigeVorfuehrung(e,t){let n=this.neuesRennen({spieler:e,runden:99,stufe:1,saat:t,lenkhilfe:!1,autopilot:!0});n.phase=`rennen`;for(let e=0;e<1080;e++)n.schritt(dl);n.ereignisse.length=0,this.wo=`vorfuehrung`}zeigeBuehne(e,t={}){this.wo!==`buehne`&&this.raeume(),this.wo=`buehne`;let n=this.buehne;n.zeige(this.karts[e]),n.spiele(ei.warten,`warten`),n.dreh=.62,n.hoch=.16,n.ruhe=0,n.weit=t.weit??7.6,n.mitteX=t.x??-.1,n.mitteY=t.y??-.1}zeigeEhrung(e,t,n){this.raeume(),this.buehne.karte&&this.buehne.szene.remove(this.buehne.karte.gruppe),this.ehrung=new sy(this.welt,e.map(e=>this.karts[e]),t,n,this.szene),this.wo=`ehrung`}async bereite(e){this.fahrt=e,this.neuesRennen(e.wahl);let t=!!e.wahl.allein;if(this.aufnahme=t?new cu:null,e.geist){let t=un.findIndex(t=>t.id===e.geist.fahrer),n=un[t],r=await di(n.tier.modell);this.geist=new uu(this.welt.strecke,e.geist,t);let i=this.geistBild=new ls(new _2(n.id,new g3(r.szene,r.clips,n.tier,await fe(n.tier.modell))),n.farbe,t),a=new hr({color:`#a9ecff`,emissive:`#2a7f9c`,emissiveIntensity:.5,transparent:!0,opacity:.5,roughness:.3});i.fzg.stufe(!0,!1),i.fzg.gruppe.traverse(e=>{let t=e;t.isMesh&&(t.material=a,t.castShadow=t.receiveShadow=!1,t.renderOrder=3)}),this.szene.add(i.gruppe)}this.anzeige=new e9(this.rennen,this.klang,this.steuerung,{zeitfahren:t,best:e.best,ueberspringen:()=>this.flug=n4,pause:()=>this.beiPause()}),this.wo=`rennen`,this.pause=!0,await this.renderer.compileAsync(this.szene,this.kamera).catch(()=>{}),this.anzeige.sichtbar(e.flug),this.flug=e.flug?0:-1}los(){this.pause=!1,this.flug<0&&this.rennen.starteCountdown()}fahreZuEnde(){let e=this.rennen;for(let t=0;t<18e3&&!e.karts.every(e=>e.fertig);t++)e.phase===`ende`&&(e.phase=`rennen`),e.schritt(dl),e.ereignisse.length=0}bild(e,t=!0){let n=performance.now(),r=Math.min(e,.1),i=this.renderer;this.wo!==`rennen`&&this.steuerung.controller(!1),this.wo===`buehne`?(this.buehne.schritt(Math.min(r,.05)),ce(performance.now()/1e3),t&&(i.info.reset(),i.render(this.buehne.szene,this.buehne.kamera))):this.wo===`ehrung`&&this.ehrung?(this.ehrung.schritt(r,this.kamera),this.freieKamera&&this.freieKamera(this.kamera),t&&(i.info.reset(),i.render(this.szene,this.kamera))):this.rennen&&this.ansicht&&this.welt&&this.wo!==`leer`&&(this.pause||this.rechne(r),t&&(i.info.reset(),i.render(this.szene,this.kamera)));let a=this.mess;t&&(a.calls=i.info.render.calls,a.dreiecke=i.info.render.triangles),a.n++,a.t+=e,a.cpu+=performance.now()-n,a.t>1&&(a.fps=a.n/a.t,a.ms=a.cpu/a.n,a.langsam=a.fps<45&&this.wo===`rennen`&&!document.hidden?a.langsam+1:0,a.n=0,a.t=0,a.cpu=0,this.autoGuete&&a.langsam>=4&&this.guete!==`niedrig`&&!this.halt&&(this.setzeGuete(this.guete===`hoch`?`mittel`:`niedrig`),a.langsam=0))}rechne(e){let t=this.rennen,n=this.ansicht,r=this.wo===`rennen`,i=this.wo===`vorfuehrung`;this.rest+=e,this.steuerung.countdown=t.phase===`countdown`;let a=i||this.wo===`ergebnis`?dl:this.fremd?this.fremd(t):this.steuerung.lese();for(this.aufnahme&&(a=su(a));this.rest>=tu;)this.rest-=tu,t.phase!==`warten`&&(this.aufnahme&&!t.spieler.fertig&&this.aufnahme.nimm(a),this.geist?.schritt()),t.schritt(a);for(let e of t.ereignisse)n.ereignis(e),i||this.ton(e);t.ereignisse.length=0;let o=this.rest/tu;if(n.verfolgt=!i&&this.flug<0&&!this.freieKamera,n.feinWeit=this.guete===`niedrig`?.4:1,n.schritt(e,o,this.kamera.position),this.geist&&this.geistBild){let t=this.geistSicht,r=this.geist.rennen;n.zuSicht(r.spieler,t,o,r),this.geistBild.schritt(e,n.zeit,t,null,null,!1);let i=n.sicht[0];this.geistBild.gruppe.visible=this.flug<0&&r.phase!==`ende`&&Math.hypot(t.x-i.x,t.z-i.z)>1.7}this.stelleKamera(e);let s=n.sicht[0],c=i||this.flug>=0;this.welt.schritt(n.zeit,this.kamera,new M(s.x,s.y,s.z).lerp(this.kamera.position,+!!c).addScaledVector(this.kamera.getWorldDirection(new M).setY(0).normalize(),c?16:12)),this.welt.leben(e,n.zeit,n.fx,this.kamera.position);let l=this.szene.fog,u=c4[this.ort].nebel,d=this.welt.nebelAn?.(this.kamera.position)??1;if(l.near=u[1]*d*d,l.far=u[2]*d,ce(n.zeit),r){this.anzeige?.bild(e,this.geist?.rennen.spieler??null);let n=t.spieler;this.klang.fahrt(t.phase!==`warten`&&!n.fertig,t.phase===`countdown`?.02+n.gasIst*.24:n.v/n.vmax,n.gasIst,n.drift,n.turbo>0)}}stelleKamera(e){let t=this.rennen,n=this.ansicht,r=n.sicht[0],i=this.kamera;if(this.wo===`vorfuehrung`)this.vorfuehrung.schritt(e,i,n.sicht,t.strecke);else if(this.flug>=0)this.flug+=e,r4(this.flug,i,t.strecke)||(this.flug=-1,t.starteCountdown(),this.verfolger.springe(),this.verfolger.schritt(e,i,r,t.strecke,!1),this.anzeige?.sichtbar(!1));else if(t.spieler.fertig){let n=this.ziel;n.t+=e,i4(n.t,e,i,t.strecke,r,n.start),n.t>3&&this.wo===`rennen`&&!n.gemeldet&&(n.gemeldet=!0,this.wo=`ergebnis`,this.klang.fahrt(!1,0,0,0,!1),this.fahrt?.nachZiel(t,this.aufnahme)),this.wo===`ergebnis`&&(i.view={enabled:!0,fullWidth:1e3,fullHeight:1e3,offsetX:-170*W((n.t-3)/.8,0,1),offsetY:0,width:1e3,height:1e3},i.updateProjectionMatrix())}else this.verfolger.schritt(e,i,r,t.strecke,this.steuerung.rueckblick);this.freieKamera&&this.freieKamera(i)}ton(e){let t=this.rennen,n=this.klang,r=this.anzeige,i=e.kart===0;if(e.art===`countdown`){e.wert>0?(r.sage(String(e.wert)),n.mache(`zahl`)):(r.sage(`Los!`),n.mache(`los`));return}let a=e.kart>=0?t.karts[e.kart]:null,o=a&&!i?Math.hypot(a.x-t.spieler.x,a.z-t.spieler.z):0,s=i?1:W(.5-o/60,0,.5);if(s<=.02)return;let c={treffer:`treffer`,rutschen:`rutschen`,huepfer:`huepfer`,landung:`landung`,turbo:`turbo`,startturbo:`turbo`,bande:`rempler`,rempler:`rempler`,blase:`blase`,blaseweg:`blaseweg`,zoomies:`zoomies`,storch:`storch`,werfen:`werfen`,ablegen:`ablegen`,transporter:`hupe`,turbofeld:`turbofeld`,bellen:`bellen`,umwickelt:`wolle`,entwirrt:`entwirrt`,dose:`dose`,pfuetze:`platsch`};(e.art===`ablegen`||e.art===`werfen`)&&e.was===`roboter`?n.mache(`roboter`,s):c[e.art]&&n.mache(c[e.art],s),i&&(e.art===`futter`&&(n.mache(`futter`),r.futterPlus()),e.art===`kiste`&&(n.mache(`kistenknack`,.9),r.blitz()),e.art===`zielt`&&(n.mache(`warnung`),r.warne()),e.art===`kunststueck`&&(n.mache(`kunst`),r.sage(`Kunststück!`,!0)),e.art===`runde`&&(n.mache(`runde`),r.sage((e.wert??0)===t.wahl.runden-1?`Letzte Runde`:`Runde ${(e.wert??0)+1}`,!0)),e.art===`ziel`&&(n.mache(`ziel`),r.sage(t.wahl.allein?`Im Ziel!`:`${e.wert}. Platz`,!0)),e.art===`startturbo`&&r.sage(`Startturbo!`,!0),e.art===`fehlstart`&&r.sage(`Zu früh!`,!0))}dreheBuehne(e){let t=new Map,n=0;e.addEventListener(`pointerdown`,n=>{t.set(n.pointerId,{x:n.clientX,y:n.clientY}),e.setPointerCapture(n.pointerId)}),e.addEventListener(`pointermove`,e=>{let r=t.get(e.pointerId),i=this.buehne;if(r&&i&&(t.size===1&&(i.dreh-=(e.clientX-r.x)*.008,i.hoch=W(i.hoch+(e.clientY-r.y)*.005,.02,1.2),i.ruhe=0),r.x=e.clientX,r.y=e.clientY,t.size===2)){let[e,r]=[...t.values()],a=Math.hypot(e.x-r.x,e.y-r.y);n&&(i.weit=W(i.weit*(n/a),3.4,11)),n=a,i.ruhe=0}});for(let r of[`pointerup`,`pointercancel`])e.addEventListener(r,e=>{t.delete(e.pointerId),n=0});e.addEventListener(`wheel`,e=>{let t=this.buehne;t&&(t.weit=W(t.weit*(1+e.deltaY*.001),3.4,11),t.ruhe=0)},{passive:!0})}},r9={links:`<path d="M15 5l-7 7 7 7"/>`,rechts:`<path d="M9 5l7 7-7 7"/>`,gas:`<path d="M12 19V5M6 11l6-6 6 6"/>`,bremse:`<path d="M12 5v14M6 13l6 6 6-6"/>`,drift:`<path d="M4 17c5 1 9-2 10-8M10 11l4-4 4 4M5 21h6M14 19h5"/>`,item:`<circle cx="12" cy="12" r="7"/><path d="M12 8v8M8 12h8"/>`},i9={links:`Nach links`,rechts:`Nach rechts`,gas:`Gas`,bremse:`Bremse`,drift:`Drift`,item:`Extra`},a9=class{taste;tasten=new Set;autoGas=!1;touch=!1;art=`tasten`;rueckblick=!1;countdown=!1;t={links:!1,rechts:!1,gas:!1,bremse:!1,drift:!1,item:!1};schub=0;feld=null;pad=new Set;constructor(e){this.taste=e,addEventListener(`keydown`,e=>{e.target instanceof HTMLInputElement||([`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`,`ControlLeft`,`ControlRight`].includes(e.code)&&!(e.target instanceof HTMLButtonElement&&e.code===`Space`)&&e.preventDefault(),e.repeat||this.taste(e.code),this.tasten.add(e.code))}),addEventListener(`keyup`,e=>this.tasten.delete(e.code)),addEventListener(`blur`,()=>{this.tasten.clear(),this.loslassen()}),addEventListener(`pointerdown`,e=>{e.pointerType===`touch`&&!this.touch&&this.beruehrt()}),matchMedia(`(pointer: coarse)`).matches&&this.beruehrt()}beruehrt(){this.touch=!0,document.body.classList.add(`beruehrt`),this.feld&&(this.feld.hidden=!1)}an(...e){return e.some(e=>this.tasten.has(e))}loslassen(){for(let e of Object.keys(this.t))this.t[e]=!1;this.schub=0,this.feld?.querySelectorAll(`.an`).forEach(e=>e.classList.remove(`an`))}controller(e){let t=navigator.getGamepads?.().find(e=>e?.connected)??null;if(!t)return null;let n=e=>{let n=!!t.buttons[e]?.pressed,r=this.pad.has(e);return n?this.pad.add(e):this.pad.delete(e),n&&!r};n(9)&&this.taste(`Escape`),n(3)&&e&&this.taste(`KeyC`);for(let[t,r]of[[12,`ArrowUp`],[13,`ArrowDown`],[14,`ArrowLeft`],[15,`ArrowRight`]])n(t)&&!e&&this.taste(r);if(n(0)&&!e){let e=document.activeElement;e instanceof HTMLButtonElement?e.click():this.taste(`Enter`)}return t}lese(){let e=this.t,t=this.controller(!0),n=e=>t?.buttons[e]?.value??0,r=this.an(`ArrowLeft`,`KeyA`)||e.links||n(14)>.5,i=this.an(`ArrowRight`,`KeyD`)||e.rechts||n(15)>.5,a=Math.max(this.an(`ArrowDown`,`KeyS`)||e.bremse?1:0,n(6),n(1)),o=Math.max(this.an(`ArrowUp`,`KeyW`)||e.gas||this.autoGas&&(this.countdown?e.drift||this.an(`Space`):a<.2)?1:0,n(7),n(0)),s=t?.axes[0]??0,c=Math.abs(s)>.14?Math.sign(s)*((Math.abs(s)-.14)/.86):0;return this.rueckblick=this.an(`KeyB`,`KeyQ`)||n(11)>.5,{gas:o,bremse:a,lenk:W(!!i-+!!r+c+this.schub,-1,1),drift:this.an(`Space`,`ShiftLeft`,`ShiftRight`)||e.drift||n(5)>.5||n(4)>.5,extra:this.an(`KeyE`,`ControlLeft`,`ControlRight`,`Enter`)||e.item||n(2)>.5,zurueck:this.an(`KeyR`)||n(8)>.5}}felder(e=!1){let t=this.feld=document.createElement(`div`);t.className=`touch`+(this.autoGas?` autogas`:``),t.hidden=!this.touch,this.loslassen();let n=this.art===`schieber`;for(let r of Object.keys(r9)){if(n&&(r===`links`||r===`rechts`)||e&&r===`item`||this.autoGas&&r===`gas`)continue;let i=document.createElement(`div`);i.className=`t `+r,i.dataset.t=r,i.setAttribute(`role`,`button`),i.setAttribute(`aria-label`,i9[r]),i.innerHTML=`<svg viewBox="0 0 24 24">${r9[r]}</svg>`,t.append(i)}let r=new Map,i=(e,n)=>{let i=r.get(e);i!==n&&(i&&(r.delete(e),[...r.values()].includes(i)||(this.t[i]=!1,t.querySelector(`.`+i)?.classList.remove(`an`))),n&&(r.set(e,n),this.t[n]=!0,t.querySelector(`.`+n)?.classList.add(`an`)))};t.addEventListener(`pointerdown`,e=>{let t=e.target.closest(`.t`)?.dataset.t;t&&(e.target.releasePointerCapture?.(e.pointerId),i(e.pointerId,t),e.preventDefault())});let a=new AbortController,o={signal:a.signal};if(n){let e=document.createElement(`div`);e.className=`schieber`,e.setAttribute(`aria-label`,`Lenken`),e.innerHTML=`<i></i>`,t.append(e);let n=-1,r=e.querySelector(`i`),i=t=>{let n=e.getBoundingClientRect(),i=W((t-n.left-n.width/2)/(n.width*.36),-1,1);this.schub=Math.abs(i)<.08?0:i,r.style.transform=`translateX(${i*n.width*.3}px)`};e.addEventListener(`pointerdown`,t=>{n=t.pointerId,e.classList.add(`an`),i(t.clientX),t.preventDefault()}),addEventListener(`pointermove`,e=>{e.pointerId===n&&i(e.clientX)},o);for(let t of[`pointerup`,`pointercancel`])addEventListener(t,t=>{t.pointerId===n&&(n=-1,this.schub=0,r.style.transform=``,e.classList.remove(`an`))},o)}else addEventListener(`pointermove`,e=>{let n=r.get(e.pointerId);if(n!==`links`&&n!==`rechts`)return;let a=t.querySelector(`.links`).getBoundingClientRect(),o=t.querySelector(`.rechts`).getBoundingClientRect();i(e.pointerId,e.clientX<(a.right+o.left)/2?`links`:`rechts`)},o);for(let e of[`pointerup`,`pointercancel`])addEventListener(e,e=>i(e.pointerId,null),o);return this.raeume?.(),this.raeume=()=>a.abort(),t}raeume=null},o9=`modulepreload`,s9=function(e,t){return new URL(e,t).href},c9={},l9={},u9=function(e){return e.pathname.endsWith(`.css`)},d9=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},f9=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=s9(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=u9(i);return d9(c9,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?l9[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:o9,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete l9[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(l9[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};aa(document.body);var p9=function(e=ey(),t=()=>Date.now()){let n=t=>{try{let n=e.getItem(gv+t);return n?JSON.parse(n):null}catch{return null}},r=(t,n)=>{try{e.setItem(gv+t,JSON.stringify(n))}catch{}},i=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,a=()=>{let e=n(`energie`)??{},r=i(e.punkte,ty.hoechstens),a=Math.max(0,t()-i(e.zeit,t()));return{punkte:Math.max(0,Math.min(ty.hoechstens,Math.floor(r+a/ty.jePunktMs))),hoechstens:ty.hoechstens}};return{spielstand:{lade:async()=>pv(n(`stand`)),speichere:async e=>r(`stand`,e)},einstellungen:{lade:async()=>mv(n(`einstellungen`)),speichere:async e=>r(`einstellungen`,e)},geister:{lade:async e=>hv(n(`geist.`+e)),speichere:async(e,t)=>r(`geist.`+e,t)},energie:{stand:async()=>a(),verbrauche:async e=>{let n=a();return r(`energie`,{punkte:Math.max(0,n.punkte-e),zeit:t()}),!0}},haeppchen:{melde:async e=>{e.art===`level_geschafft`&&e.sterne>0&&r(`gemeldet`,i(n(`gemeldet`),0)+1)},stand:async()=>i(n(`gemeldet`),0)},rangliste:{melde:async(e,t)=>r(`sterne`,t),eigene:async()=>i(n(`sterne`),0)},fehler:{melde:e=>console.warn(`[VETO-RACE]`,e)},uhr:{jetzt:t}}}(),m9=new ny,h9=new a9(e=>_9?.taste(e)),g9=new n9(m9,h9),_9=new rv(g9,p9,m9,h9);addEventListener(`pointerdown`,()=>m9.wecke()),addEventListener(`keydown`,()=>m9.wecke()),addEventListener(`error`,e=>p9.fehler.melde(e.message)),po.addEventListener(`click`,e=>{e.target.closest(`button`)&&m9.mache(`klick`)});var eS=new URLSearchParams(location.search).has(`pruefung`)?(await f9(async()=>{let{pruefung:e}=await import(`./pruefung-DPWAUn5Q.js`);return{pruefung:e}},__vite__mapDeps([0,1]),import.meta.url)).pruefung(g9,_9):null;await _9.lade(),eS&&(eS.bereit=!0);