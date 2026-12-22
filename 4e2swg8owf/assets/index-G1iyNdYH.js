const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./pruefung-B2KHealc.js","./bau-Dg-TUbkp.js"])))=>i.map(i=>d[i]);
import{$ as e,$r as t,$t as n,A as r,An as i,Ar as a,At as o,B as s,Br as c,Bt as l,C as u,Ci as d,Cn as f,Ct as p,D as m,Dn as h,Dr as g,Dt as _,E as v,En as y,Er as b,Et as x,F as S,Fr as C,Ft as w,G as T,Gr as ee,Gt as E,H as D,Hr as O,Ht as k,I as A,Ir as te,It as ne,J as j,Jr as re,Jt as ie,K as M,Kt as ae,L as oe,Lr as se,Lt as ce,M as le,Mn as N,Mt as ue,N as de,Nr as fe,Nt as pe,O as me,On as he,Or as ge,Ot as _e,P as ve,Pn as ye,Pr as be,Pt as xe,Q as P,Qr as F,Qt as Se,R as Ce,Rn as we,Rr as Te,Rt as Ee,S as et,Si as tt,Sn as nt,St as rt,T as it,Tn as I,Tt as at,U as L,Ur as ot,Ut as st,V as R,Vr as ct,Vt as lt,W as ut,Wt as dt,X as z,Xr as ft,Y as B,Yr as pt,Yt as mt,Z as ht,Zr as gt,Zt as _t,_ as vt,_i as yt,_n as bt,_r as xt,_t as St,a as Ct,ai as wt,an as Tt,at as V,b as Et,bi as en,bn as tn,br as nn,bt as rn,c as an,ci as on,cn as sn,ct as H,d as cn,di as ln,dn as un,dt as dn,ei as fn,en as pn,et as U,f as mn,fi as hn,fn as gn,g as _n,gi as vn,gn as yn,gr as bn,gt as xn,h as Sn,hi as W,hn as Cn,hr as wn,ht as Tn,i as En,ii as er,in as tr,it as G,j as nr,jn as rr,jr as ir,jt as ar,k as or,kn as sr,kr as cr,kt as lr,l as ur,li as dr,ln as fr,lt as pr,mi as mr,mn as hr,mt as gr,n as _r,ni as vr,nn as yr,nt as br,o as xr,oi as Sr,on as Cr,ot as wr,p as Tr,pi as Er,pn as ei,pt as ti,q as ni,qr as ri,qt as ii,r as ai,ri as oi,rt as si,s as ci,si as li,sn as ui,st as K,t as di,ti as fi,tn as pi,tt as mi,u as hi,ui as gi,un as _i,ut as vi,v as yi,vi as bi,vn as xi,vt as Si,w as Ci,wn as wi,wt as Ti,x as Ei,xi as ea,xn as ta,xr as na,y as ra,yi as ia,yn as aa,yr as oa,yt as sa,z as ca,zn as la,zr as ua,zt as da}from"./bau-Dg-TUbkp.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var fa=`0.3.0`,pa=[{id:`pfoten`,name:`Pfoten-Cup`,satz:`Fünf Etappen: Rumänien, Spanien, Türkei`,strecken:[`dorf`,`bardenas`,`wald`,`basar`,`kueste`]}],ma=[`gold`,`silber`,`bronze`],ha={gold:`Gold`,silber:`Silber`,bronze:`Bronze`},ga={mira:{art:`sterne`,zahl:3},chili:{art:`sterne`,zahl:6},scotty:{art:`sterne`,zahl:9},pruna:{art:`sterne`,zahl:12},lavanda:{art:`sterne`,zahl:18},thymi:{art:`sterne`,zahl:24},kiki:{art:`pokal`,cup:`pfoten`,mindestens:`bronze`,abStufe:0},figo:{art:`pokal`,cup:`pfoten`,mindestens:`silber`,abStufe:0},fjord:{art:`pokal`,cup:`pfoten`,mindestens:`gold`,abStufe:0},umbra:{art:`pokal`,cup:`pfoten`,mindestens:`bronze`,abStufe:1},indigo:{art:`pokal`,cup:`pfoten`,mindestens:`gold`,abStufe:1}},_a=[`dorf`,`bardenas`],va=[{name:`Leicht`,satz:`Ruhiges Tempo, viel Hilfe`,tempo:.8,gegner:.93,bremst:.16,zulegen:.045,wunsch:[34,18,4,-12,-28,-46,-64],rueckenwind:.08,koennen:.35,zoegern:5,storchDauer:1.7,storchVor:14,lenkhilfe:!0,autoGas:!0},{name:`Mittel`,satz:`Flott, mit Lenkhilfe`,tempo:.9,gegner:.965,bremst:.1,zulegen:.04,wunsch:[34,20,8,-6,-20,-34,-48],rueckenwind:.05,koennen:.62,zoegern:3,storchDauer:2.1,storchVor:8,lenkhilfe:!0,autoGas:!1},{name:`Schwer`,satz:`Volles Tempo, keine Hilfen`,tempo:1,gegner:.99,bremst:.035,zulegen:.03,wunsch:[40,28,16,4,-10,-24,-40],rueckenwind:.03,koennen:.92,zoegern:1.6,storchDauer:2.5,storchVor:4,lenkhilfe:!1,autoGas:!1}],ya=1.035,ba=[10,8,6,5,4,3,2,1],xa=[3,2,2,1,1,1,0,0],Sa={schritt:.02,grenze:.04,schlechtAb:7,vorsprung:6},Ca={ein:4.6,gegen:9,los:7.5,mitte:.3,kraft:.93},wa={hoch:5.4,drift:3,spaet:2.1,pause:.22,tempo:3},Ta={hoechst:10,jeStueck:.0055,verlust:3,dose:3},Ea={jeRennen:5},eo=[`dorf`,`bardenas`,`wald`,`basar`,`kueste`],to={dorf:{name:`Dorfrunde in Rumänien`,punkte:[[0,0,0,5.4],[0,62,0],[6,122,1],[42,168,3],[98,180,6.5],[150,162,9],[174,118,9,5.4],[160,74,6],[126,46,3.5],[110,6,3],[132,-32,5],[180,-48,8],[228,-72,7],[246,-122,3],[208,-164,1,5.3],[152,-168,0],[104,-142,0],[58,-148,.8],[18,-138,.5],[0,-92,0],[0,-42,0,5.4]],ueberhoehung:[{von:4.4,bis:7.2,grad:-11}],schanzen:[{bei:11.45,laenge:7,hoehe:1.35,breite:3.1}],abkuerzung:{punkte:[[158,72,6],[160,46,5.5],[163,14,6],[166,-16,7],[178,-46,8]],halb:2.9},abgrund:[],rand:3.2,turbofelder:[{bei:.065,q:-2.3},{bei:.29,q:1.8},{bei:.605,q:-1.6},{bei:.716,q:0},{bei:.905,q:2}],abschnitte:[{von:.925,bis:.155,art:`kern`,name:`Dorfkern mit Kirche`},{von:.155,bis:.36,art:`feld`,name:`Feldweg mit Sonnenblumen`},{von:.36,bis:.63,art:`wald`,name:`Eichenwald und Weiler`},{von:.63,bis:.775,art:`hof`,name:`Bauernhof mit Scheune`},{von:.775,bis:.925,art:`bach`,name:`Bach mit Holzbrücke`}],bach:{bei:.85,laenge:13},massstab:1.17},bardenas:{name:`Tafelberge der Bardenas`,punkte:[[0,0,0,5.4],[0,66,1],[-10,126,5],[-52,168,10],[-112,176,14],[-160,146,14,5.4],[-168,98,10],[-134,62,6],[-94,38,4],[-74,-4,5],[-98,-44,9],[-146,-58,12],[-192,-84,10],[-198,-138,5],[-156,-170,2,5.3],[-104,-150,1],[-60,-168,1],[-18,-146,.5],[0,-98,0],[0,-46,0,5.4]],ueberhoehung:[{von:12,bis:14.6,grad:10}],schanzen:[{bei:10.55,laenge:7,hoehe:1.4,breite:3.1}],abkuerzung:{punkte:[[-140,66,6.5],[-133,38,6],[-126,6,7],[-122,-26,9],[-132,-56,11]],halb:2.9},abgrund:[{von:3.1,bis:5.7,seite:1}],rand:3.2,turbofelder:[{bei:.07,q:2.3},{bei:.255,q:-2},{bei:.468,q:1.8},{bei:.655,q:0},{bei:.872,q:-2}],abschnitte:[{von:.905,bis:.165,art:`ebene`,name:`Ebene mit Felsnadeln`},{von:.165,bis:.345,art:`kante`,name:`Aussichtskante`},{von:.345,bis:.575,art:`schaefer`,name:`Schäferhütte mit Ziehbrunnen`},{von:.575,bis:.745,art:`schlucht`,name:`Schlucht mit Felsentor`},{von:.745,bis:.905,art:`fluss`,name:`Trockenes Flussbett`}],massstab:1.17},wald:{name:`Karpatenwald in Rumänien`,punkte:[[0,0,6,5.2],[0,50,6,5],[-14,96,5,4.5],[-46,118,3,4.4],[-58,160,0,4.4],[-28,196,-1,4.6],[18,200,-1.5,4.5],[48,168,-1,4.4],[44,124,1,4.4],[64,86,4,4.5],[104,78,8,4.5],[136,104,11,4.5],[140,152,12,4.6],[172,184,12,4.7],[214,172,10.5,4.6],[226,128,8.5,4.5],[200,92,7,4.5],[188,48,6,4.6],[208,6,4,4.6],[190,-38,2,4.6],[144,-48,1,4.5],[112,-20,2,4.5],[72,-28,3.5,4.5],[52,-66,5,4.6],[10,-82,6,4.7],[-8,-44,6,5]],ueberhoehung:[{von:11.4,bis:14.6,grad:7}],schanzen:[{bei:1.35,laenge:5.5,hoehe:1.15,breite:3},{bei:16.6,laenge:6,hoehe:1.35,breite:2.9}],abkuerzung:{punkte:[[203,22,5],[193,8,4.5],[168,1,4.5],[140,-3,4],[116,-12,3],[97,-27,2.8]],halb:2.7},abgrund:[],rand:2.4,turbofelder:[{bei:.115,q:1.6},{bei:.33,q:-1.5},{bei:.535,q:0},{bei:.79,q:1.5},{bei:.955,q:-1.8}],flecken:[{bei:.205,q:-1.9,laenge:3.4,breite:1.7,art:`pfuetze`},{bei:.262,q:1.8,laenge:3.2,breite:1.6,art:`pfuetze`},{bei:.71,q:1.7,laenge:3.2,breite:1.6,art:`pfuetze`},{bei:.455,q:2.1,laenge:6,breite:1.6,art:`schotter`}],kisten:[.095,.3,.5,.75,.9],abschnitte:[{von:.93,bis:.09,art:`lichtung`,name:`Holzplatz auf der Lichtung`},{von:.09,bis:.325,art:`senke`,name:`Nebelsenke mit Holzbrücke`},{von:.325,bis:.455,art:`hang`,name:`Moosfelsen am Hang`},{von:.455,bis:.675,art:`hochwald`,name:`Hochwald mit Lichtflecken`},{von:.675,bis:.82,art:`klamm`,name:`Klamm mit Bohlenweg`},{von:.82,bis:.93,art:`schonung`,name:`Birken und Farn`}],bach:{bei:.225,laenge:12},massstab:1.17},basar:{name:`Basarviertel in der Türkei`,punkte:function(e,t){let n=e.length,r=[];return e.forEach((i,a)=>{let o=e[(a-1+n)%n],s=e[(a+1)%n],c=Math.hypot(o[0]-i[0],o[1]-i[1]),l=Math.hypot(s[0]-i[0],s[1]-i[1]),u=(o[0]-i[0])/c,d=(o[1]-i[1])/c,f=(s[0]-i[0])/l,p=(s[1]-i[1])/l;if(u*f+d*p<-.95){r.push(i);return}let m=(e,t,n)=>i[2]+(t[2]-i[2])*(e/n);r.push([i[0]+u*t,i[1]+d*t,m(t,o,c),i[3]],[i[0]+(u+f)*t*.3,i[1]+(d+p)*t*.3,i[2],(i[3]??4.9)+.5],[i[0]+f*t,i[1]+p*t,m(t,s,l),i[3]])}),r}([[0,0,0,5.4],[0,90,1,5],[70,90,3.5,4.8],[70,150,6,4.8],[150,150,8,5],[150,84,6.5,4.8],[216,84,5,4.8],[216,-10,2,5],[140,-10,1,5],[140,-80,0,5],[0,-80,0,5.2]],17),ueberhoehung:[],schanzen:[{bei:27.4,laenge:6.5,hoehe:1.35,breite:2.9}],abkuerzung:{punkte:[[177,84,5.8],[189,73,7.6],[191,50,8.6],[178,28,8.6],[181,6,6.6],[173,-10,1.6]],halb:2.8,boden:`holz`,tempo:.8},abgrund:[],rand:1.6,turbofelder:[{bei:.035,q:2},{bei:.235,q:-1.6},{bei:.44,q:1.6},{bei:.625,q:0},{bei:.93,q:-2}],flecken:[{bei:.665,q:2.4,laenge:3.6,breite:1.6,art:`pfuetze`},{bei:.36,q:-2.2,laenge:3.4,breite:1.5,art:`pfuetze`}],kisten:[.06,.255,.42,.6,.78,.9],abschnitte:[{von:.93,bis:.085,art:`platz`,name:`Platz mit Brunnen`},{von:.085,bis:.235,art:`stoffe`,name:`Gasse der Tuchhändler`},{von:.235,bis:.42,art:`treppen`,name:`Oberstadt mit Treppen`},{von:.42,bis:.63,art:`daecher`,name:`Dachterrassen`},{von:.63,bis:.755,art:`hof`,name:`Hof der Töpfer`},{von:.755,bis:.93,art:`gewuerze`,name:`Gewürzmarkt`}],massstab:1.48},kueste:{name:`Küstenstraße in Andalusien`,punkte:[[0,0,2.5,5.5],[2,58,2.5,5.2],[-2,110,3.5],[-30,146,5.5],[-76,152,8],[-114,140,10],[-116,112,11.5,5.4],[-82,104,13],[-54,101,14.2,5.2],[-38,95,14.9,5.4],[-32,81,15.4,5.5],[-38,67,15.9,5.4],[-54,61,16.4,5.2],[-84,60,17.5],[-128,68,19],[-172,64,20],[-204,34,20],[-208,-10,19],[-180,-44,18],[-142,-58,17,4.7],[-128,-92,15.5,4.7],[-150,-126,13.5,4.7],[-138,-160,11,4.8],[-94,-172,8.5,5],[-50,-160,6],[-16,-130,4],[-2,-88,2.5],[0,-44,2.5,5.5]],ueberhoehung:[{von:15.3,bis:18,grad:7}],schanzen:[{bei:26.15,laenge:7,hoehe:1.4,breite:3.1}],abkuerzung:{punkte:[[-180,60,20],[-188,43,20.4],[-186,18,20.6],[-178,-8,20],[-170,-32,19],[-155,-54,17.6]],halb:2.8},abgrund:[{von:24.15,bis:25.7,seite:1}],rand:2.8,turbofelder:[{bei:.05,q:-2.2},{bei:.2,q:1.6},{bei:.42,q:-1.8},{bei:.8,q:0},{bei:.935,q:2}],flecken:[{bei:.445,q:2.3,laenge:6,breite:1.7,art:`schotter`},{bei:.3,q:-2.2,laenge:5,breite:1.6,art:`schotter`}],abschnitte:[{von:.93,bis:.12,art:`zentrum`,name:`Uferstraße am Tierschutzzentrum`},{von:.12,bis:.38,art:`serpentinen`,name:`Serpentinen mit Meerblick`},{von:.38,bis:.565,art:`oliven`,name:`Olivenhain`},{von:.565,bis:.715,art:`dorfweiss`,name:`Weißes Dorf`},{von:.715,bis:.82,art:`tunnel`,name:`Tunnel`},{von:.82,bis:.93,art:`klippe`,name:`Klippenstraße`}],massstab:1.17}},no=e=>ba[e-1]??0,ro=e=>xa[e-1]??0;function io(e){return e.feld.map((t,n)=>e.plaetze.reduce((e,t)=>e+no(t[n]),0))}function ao(e){let t=io(e),n=e.feld.map((t,n)=>e.plaetze.map(e=>e[n]).sort((e,t)=>e-t)),r=e.plaetze[e.plaetze.length-1];return e.feld.map((e,t)=>t).sort((e,i)=>{if(t[e]!==t[i])return t[i]-t[e];for(let t=0;t<n[e].length;t++)if(n[e][t]!==n[i][t])return n[e][t]-n[i][t];return r?r[e]-r[i]:e-i})}function oo(e){let t=0,n=0,r=0;return e.plaetze.forEach((i,a)=>{n=i[0]>=Sa.schlechtAb?n+1:0,r=i[0]===1&&(e.vorsprung[a]??0)>=Sa.vorsprung?r+1:0,n>=2&&(t-=Sa.schritt),r>=2&&(t+=Sa.schritt)}),Math.max(-Sa.grenze,Math.min(Sa.grenze,t))}function so(e,t,n){return{...e,plaetze:[...e.plaetze,t],vorsprung:[...e.vorsprung,n]}}var co=e=>Object.values(e.rennen).reduce((e,t)=>e+t.sterne,0),lo=(e,t)=>!t||ma.indexOf(e)<ma.indexOf(t);function uo(e,t){if(t.art===`sterne`)return co(e)>=t.zahl;for(let n=t.abStufe;n<va.length;n++){let r=e.pokale[`${t.cup}/${n}`];if(r&&ma.indexOf(r)<=ma.indexOf(t.mindestens))return!0}return!1}var fo=(e,t)=>!ga[t]||e.fahrer.includes(t)||uo(e,ga[t]),po=(e,t)=>_a.includes(t)||e.strecken.includes(t),mo=e=>pa.some(t=>!!e.pokale[`${t.id}/1`]||!!e.pokale[`${t.id}/2`]);function ho(e,t){let n=ga[t];if(!n)return``;if(n.art===`sterne`)return`Kommt dazu mit ${n.zahl} Sternen. Du hast ${co(e)}.`;let r=pa.find(e=>e.id===n.cup).name;return`${n.mindestens===`gold`?`Hol den goldenen Pokal`:n.mindestens===`silber`?`Hol mindestens den silbernen Pokal`:`Hol einen Pokal`} im ${r}${n.abStufe?` ab der Stufe „${va[n.abStufe].name}“`:``}.`}function go(e){let t=d.filter(t=>ga[t.id]&&!e.fahrer.includes(t.id)&&uo(e,ga[t.id])).map(e=>e.id);return e.fahrer.push(...t),t}function _o(e,t,n,r,i,a){let o=`${t}/${n}/${r}`,s=e.rennen[o],c=ro(i);return e.rennen[o]={sterne:Math.max(c,s?.sterne??0),platz:Math.min(i,s?.platz??8),zeit:Math.min(a,s?.zeit??1/0)},e.strecken.includes(r)||e.strecken.push(r),{sterne:c,mehr:Math.max(0,c-(s?.sterne??0)),fahrer:go(e)}}function vo(e,t){let n=mo(e),r=ao(t).indexOf(0)+1,i=function(e){return ma[e-1]??null}(r),a=`${t.cup}/${t.stufe}`,o=!!i&&lo(i,e.pokale[a]);return i&&o&&(e.pokale[a]=i),e.laufenderCup=null,{rang:r,pokal:i,neu:o,fahrer:go(e),schwerNeu:!n&&mo(e)}}function yo(e,t,n,r){let i=`${t}/${n}`,a=!(e.bestzeiten[i]<=r);return a&&(e.bestzeiten[i]=r),a}var bo=[`gas`,`bremse`,`links`,`rechts`,`drift`,`extra`,`rueckblick`,`zurueck`],xo={gas:`Gas`,bremse:`Bremse`,links:`Links`,rechts:`Rechts`,drift:`Springen / Drift`,extra:`Powerup`,rueckblick:`Rückblick`,zurueck:`Zurücksetzen`},So=()=>[{gas:`KeyW`,bremse:`KeyS`,links:`KeyA`,rechts:`KeyD`,drift:`Space`,extra:`KeyE`,rueckblick:`KeyQ`,zurueck:`KeyR`},{gas:`ArrowUp`,bremse:`ArrowDown`,links:`ArrowLeft`,rechts:`ArrowRight`,drift:`Period`,extra:`Comma`,rueckblick:`KeyL`,zurueck:`KeyO`}],Co=/^(Escape|F\d+|Tab|CapsLock|Meta\w*|ContextMenu|PrintScreen|Unidentified|)$/,wo=e=>typeof e==`string`&&/^[A-Za-z0-9]{1,24}$/.test(e)&&!Co.test(e);function To(e,t,n,r){let i=e[t][n];for(let t of e)for(let e of bo)t[e]===r&&(t[e]=i);e[t][n]=r}function Eo(e){if(!Array.isArray(e)||e.length!==2)return So();let t=e.flatMap(e=>bo.map(t=>e?.[t]));return!t.every(wo)||new Set(t).size!==t.length?So():e.map(e=>Object.fromEntries(bo.map(t=>[t,e[t]])))}var es={ArrowUp:`↑`,ArrowDown:`↓`,ArrowLeft:`←`,ArrowRight:`→`,Space:`Leertaste`,Enter:`Enter`,Backspace:`Rücktaste`,Delete:`Entf`,Insert:`Einfg`,Home:`Pos1`,End:`Ende`,PageUp:`Bild ↑`,PageDown:`Bild ↓`,ShiftLeft:`Umschalt links`,ShiftRight:`Umschalt rechts`,ControlLeft:`Strg links`,ControlRight:`Strg rechts`,AltLeft:`Alt`,AltRight:`Alt Gr`,Comma:`Komma`,Period:`Punkt`,Slash:`-`,Semicolon:`Ö`,Quote:`Ä`,BracketLeft:`Ü`,BracketRight:`+`,Backslash:`#`,Minus:`ß`,Equal:`´`,Backquote:`^`,IntlBackslash:`<`,NumpadEnter:`Num Enter`,NumpadAdd:`Num +`,NumpadSubtract:`Num −`,NumpadMultiply:`Num ×`,NumpadDivide:`Num ÷`,NumpadDecimal:`Num ,`},ts=null;navigator.keyboard?.getLayoutMap?.().then(e=>{ts=e}).catch(()=>{});function ns(e){let t=ts?.get(e);return t&&t.trim()&&!/^(Numpad|Arrow|Comma|Period)/.test(e)?t.length===1?t===`ß`?t:t.toUpperCase():es[e]??t:es[e]??(/^Key./.test(e)?e.slice(3):/^Digit./.test(e)?e.slice(5):/^Numpad./.test(e)?`Num ${e.slice(6)}`:e)}var rs={gas:0,bremse:0,lenk:0,drift:!1,extra:!1,zurueck:!1},is=[0,.7,1.15,1.7],as=[.55,1.3,2.2],os=class{nr;daten;x=0;y=0;z=0;w=0;v=0;vy=0;sx=0;sz=0;alt={x:0,y:0,z:0,w:0,quer:0,dreh:0};lenk=0;quer=0;dreh=0;ort;luft=0;amBoden=!0;drift=0;driftZeit=0;driftStufe=0;driftWarte=!1;turbo=0;turboKraft=0;schleuder=0;schleuderDauer=1;rutsch=0;rutschSeite=1;blase=0;zoomies=0;wolle=0;trick=!1;driftAlt=!1;hopser=!1;sprungPause=0;weich=!1;maxStufe=3;storchGesamt=2.5;transporter=0;transporterZiel=0;storch=0;storchZiel=0;schatten=0;schutz=0;futter=0;extra=null;anzahl=0;auslosen=0;runde=0;weg=0;platz=1;fertig=!1;endzeit=0;rundenzeiten=[];haengt=0;faktor=1;gasIst=0;bremseIst=0;ax=0;vorGas=0;vmax;beschl;wende;masse;radius;constructor(e,t){this.nr=e,this.daten=t,this.vmax=(23.2+t.tempo*1.9)*(t.eigen.hoechst??1),this.beschl=(9.5+t.beschl*10)*(t.eigen.beschl??1),this.wende=1.42+t.lenkung*.62,this.masse=(.55+t.gewicht*1.6)*(t.eigen.masse??1),this.radius=.72+t.gewicht*.14}setze(e,t,n){let r=e.punkt(t,n);this.x=r.x,this.y=r.y,this.z=r.z,this.w=r.w,this.v=this.vy=this.sx=this.sz=0,this.quer=this.dreh=this.drift=this.lenk=0,this.schleuder=this.rutsch=this.turbo=this.wolle=0,this.ort=e.orte(r.x,r.z),this.amBoden=!0,this.merke()}merke(){let e=this.alt;e.x=this.x,e.y=this.y,e.z=this.z,e.w=this.w,e.quer=this.quer,e.dreh=this.dreh}get geschuetzt(){return this.schutz>0||this.zoomies>0||this.transporter>0||this.storch>0}get hilflos(){return this.schleuder>0||this.storch>0||this.transporter>0}gibTurbo(e,t){this.turbo=Math.max(this.turbo,e),this.turboKraft=t,this.v=Math.max(this.v,this.vmax*(1+t*.55))}triff(e){e*=this.daten.eigen.treffer??1,this.wolle=0,this.schleuder=this.schleuderDauer=e,this.drift=0,this.driftZeit=0,this.driftStufe=0,this.turbo=0,this.v*=.35,this.schutz=e+1.6}hoechst(){let e=1+Math.min(Ta.hoechst,this.futter)*Ta.jeStueck+this.schatten*.05*(this.daten.eigen.windschatten??1),t=this.vmax*e*this.faktor;return this.turbo>0&&(t*=1+this.turboKraft),this.zoomies>0?t*=1.38:(this.amBoden||this.hopser)&&(this.ort.boden===`neben`?t*=this.turbo>0?.92:Math.min(.9,.56*(this.daten.eigen.neben??1)):this.ort.tempo<1&&(t*=this.turbo>0?1:Math.min(1,this.ort.tempo*(1+((this.daten.eigen.neben??1)-1)*.4)))),this.wolle>0&&this.zoomies<=0&&(t*=tt.wolle.tempo),t}schritt(e,t,n,r){this.merke();let i=t=>Math.max(0,t-e),a=this.v;for(let e of[`turbo`,`schutz`,`zoomies`,`rutsch`])this[e]=i(this[e]);this.wolle>0&&(this.wolle=this.zoomies>0?0:i(this.wolle),this.wolle===0&&r({art:`entwirrt`,kart:this.nr})),t.drift&&!this.driftAlt&&!this.amBoden&&this.sprung&&this.luft<.3&&!this.trick&&(this.trick=!0,r({art:`kunststueck`,kart:this.nr}));let o=t.drift&&!this.driftAlt;this.driftAlt=t.drift,this.sprungPause=i(this.sprungPause),this.blase>0&&(this.blase=i(this.blase),this.blase===0&&r({art:`blaseweg`,kart:this.nr}));let{gas:s,bremse:c,lenk:l}=t;if(this.schleuder>0){this.schleuder=i(this.schleuder);let t=1-this.schleuder/this.schleuderDauer;this.dreh=Math.PI*2*Math.round(this.schleuderDauer*1.6)*(1-(1-t)**2.2)*(this.nr%2?1:-1),c=l=s=0,this.schleuder===0&&(this.dreh=0),this.v*=Math.exp(-e*1.9)}this.rutsch>0&&(l=l*.25+this.rutschSeite*Math.sin(this.rutsch*7)*.8,s*=.6),this.gasIst=s,this.bremseIst=c;let u=Math.abs(l)>Math.abs(this.lenk),d=this.weich?l*this.lenk<0?Ca.gegen:u?Ca.ein:Ca.los:u?9:12;this.lenk+=vn(l-this.lenk,-d*e,d*e);let f=this.v>9&&this.schleuder<=0;if(o&&this.amBoden&&this.drift===0&&this.v>wa.tempo&&this.schleuder<=0&&this.rutsch<=0&&this.sprungPause<=0){let e=f&&Math.abs(this.lenk)>.25;e&&(this.drift=Math.sign(this.lenk),this.driftZeit=0,this.driftStufe=0);let t=this.vyBoden>2.2;this.vy=(e?wa.drift:wa.hoch)*(t?.5:1)+vn(this.vyBoden,0,9)*(t?this.daten.eigen.sprungweite??1:1),this.amBoden=!1,this.luft=0,this.hopser=!t,this.sprung=t,r({art:`huepfer`,kart:this.nr,wert:this.vy}),t&&(this.trick=!0,r({art:`kunststueck`,kart:this.nr}))}if(t.drift&&!this.driftWarte&&this.drift===0&&f&&this.amBoden&&Math.abs(this.lenk)>.25&&(this.drift=Math.sign(this.lenk),this.driftZeit=0,this.driftStufe=0,this.vy=wa.spaet,this.amBoden=!1,this.luft=0,this.hopser=!0,r({art:`huepfer`,kart:this.nr})),this.drift!==0){if(!t.drift||!f||this.v<8)this.driftStufe>0&&this.schleuder<=0&&(this.gibTurbo(is[this.driftStufe],.24+this.driftStufe*.03),r({art:`turbo`,kart:this.nr,wert:this.driftStufe})),this.drift=0,this.driftStufe=0,this.driftZeit=0;else if(this.amBoden){let t=this.lenk*this.drift;this.driftZeit+=e/(this.daten.eigen.funken??1)*(.85+.3*vn(t,-.5,1));let n=this.driftZeit>as[2]?3:this.driftZeit>as[1]?2:+(this.driftZeit>as[0]);this.driftStufe=Math.max(this.driftStufe,Math.min(n,this.maxStufe))}}let p=this.drift===0?0:this.drift*(.42+.16*this.lenk*this.drift);this.quer+=(p-this.quer)*(1-Math.exp(-e*(this.drift?9:7)));let m=W(0,7,Math.abs(this.v))*(1-.3*W(14,36,this.v)),h;h=this.drift===0?this.lenk*(this.weich?Ca.kraft*(1-Ca.mitte*(1-Math.abs(this.lenk))):1)*this.wende*m*(this.v<-.5?-1:1):this.drift*(.44+.5*this.lenk*this.drift)*this.wende*.9,this.amBoden||(h*=.45),this.w-=h*e;let g=this.hoechst();if(c>.05&&this.v>.3)this.v-=c*27*e;else if(c>.05)this.v=Math.max(-7,this.v-c*9*e);else if(s>.02){if(this.v<g){let t=this.turbo>0||this.zoomies>0?3:1;this.v=Math.min(g,this.v+this.beschl*t*s*Math.max(.09,1-(Math.max(0,this.v)/g)**1.7)*e)}}else this.v-=vn(this.v,-1,1)*5.5*e;this.v>g&&(this.v+=(g-this.v)*(1-Math.exp(-e*(this.amBoden&&this.ort.boden===`neben`?3.2:1.7)))),this.v-=Math.abs(this.lenk)*(this.drift?.6:1.7)*W(10,24,this.v)*e,this.ax=(this.v-a)/e;let _=Math.exp(-e*5);this.sx*=_,this.sz*=_,this.x+=(Math.sin(this.w)*this.v+this.sx)*e,this.z+=(Math.cos(this.w)*this.v+this.sz)*e;let v=this.ort,y=n.orte(this.x,this.z,v);if(y.raus>-this.radius*.7&&!y.leer&&y.raus>-.9){let e=y.raus+this.radius*.7,t=-Math.sign(y.q),i=Math.cos(y.w)*t,a=-Math.sin(y.w)*t;if(!(y.bahn===1&&(y.i<=1||y.i>=n.ast.n-2))){this.x+=i*Math.min(e,1.2),this.z+=a*Math.min(e,1.2);let t=-(Math.sin(this.w)*i+Math.cos(this.w)*a)*this.v;if(t>.4){let e=Math.min(9,t*.75+1.5);this.sx+=i*e,this.sz+=a*e,this.v*=1-vn(t/34,.02,.5);let n=Math.abs(yt(this.w,y.w))<Math.PI/2?y.w:y.w+Math.PI;this.w+=yt(n,this.w)*.35,t>3&&r({art:`bande`,kart:this.nr,wert:t}),t>7&&(this.drift=0,this.driftZeit=0,this.driftStufe=0)}y=n.orte(this.x,this.z,v)}}this.ort=y;let b=y.y;if(this.amBoden){let t=(b-this.y)/e;this.y-b>.12&&this.v>6?(this.amBoden=!1,this.luft=0,this.vy=Math.max(this.vy,vn(this.vyBoden,-4,9)*(this.vyBoden>2.2?this.daten.eigen.sprungweite??1:1)),this.sprung=this.vyBoden>2.2,this.vyBoden>2.2&&r({art:`absprung`,kart:this.nr,wert:this.vyBoden})):(this.y=b,this.vyBoden=this.vyBoden*.6+vn(t,-12,12)*.4)}if(!this.amBoden&&(this.luft+=e,this.vy-=24*e,this.y+=this.vy*e,this.y<=b)){let e=-this.vy;this.y=b,this.amBoden=!0,this.vy=0,this.vyBoden=0,this.luft>.3&&(r({art:`landung`,kart:this.nr,wert:e}),!this.hopser&&this.luft>(this.daten.eigen.landung??.55)&&this.schleuder<=0&&(this.gibTurbo((this.trick?1.15:.55)+(this.daten.eigen.sprungschub??0),this.trick?.3:.24),r({art:`turbo`,kart:this.nr,wert:1}))),this.hopser&&(this.sprungPause=wa.pause),this.luft=0,this.trick=!1,this.sprung=!1,this.hopser=!1}}vyBoden=0;sprung=!1},ss=class e{kart;rnd;versatz=0;versatzZiel=0;wechsel=0;warte=0;driftWill=0;driftBis=0;driftPause=0;koennen;abk=!1;abkGeprueft=!1;zoegern;constructor(e,t,n){this.kart=e,this.rnd=t,this.koennen=va[n].koennen+(t()-.5)*.16,this.zoegern=va[n].zoegern}static lenkeZu(e,t,n){let r=Math.atan2(t-e.x,n-e.z);return vn(-yt(r,e.w)*2.9,-1,1)}steuere(t,n){let r=this.kart,i=n.strecke,a={gas:1,bremse:0,lenk:0,drift:!1,extra:!1,zurueck:!1},o=r.ort.s,s=i.laenge;this.wechsel-=t,this.wechsel<=0&&(this.wechsel=1.5+this.rnd()*3,this.versatzZiel=(this.rnd()-.5)*(1.4+(1-this.koennen)*5));let c=this.versatzZiel,l=!1;for(let e of n.dinge){if(e.art!==`haeufchen`&&e.art!==`napf`)continue;let n=((e.s-o)%s+s)%s;this.driftWill===0&&r.amBoden&&n>r.v*.1&&n<r.v*.2&&Math.abs(e.q-r.ort.q)<1.1&&this.rnd()<this.koennen*t*9&&(l=!0),n>2&&n<22&&Math.abs(e.q-r.ort.q)<2&&this.koennen>.3&&(c+=e.q>r.ort.q?-2.6:2.6)}for(let e of i.flecken){let t=((e.s-o)%s+s)%s;t>1&&t<24&&Math.abs(e.q-r.ort.q)<e.breite+1.2&&this.koennen>.3&&(c+=e.q>r.ort.q?-2.4:2.4)}for(let e of n.karts){if(e===r||e.storch>0)continue;let t=((e.ort.s-o)%s+s)%s;t>.5&&t<9&&Math.abs(e.ort.q-r.ort.q)<1.6&&e.v<r.v+1&&(c+=e.ort.q>r.ort.q?-1.9:1.9)}if(!r.extra&&r.auslosen<=0){let e=34;for(let t of n.kisten){let n=((t.s-o)%s+s)%s;t.weg<=0&&n>3&&n<e&&Math.abs(t.q-r.ort.q)<3.4&&(e=n,c=t.q-i.linieAn(t.s))}}this.versatz+=vn(c-this.versatz,-4.5*t,4.5*t);let u=o+(5.5+r.v*.42),d=i.haupt,f=i.mische(d,d.halb,u)-1.25,p=vn(i.linieAn(u)+this.versatz-this.driftWill*.9,-f,f);for(let e of i.schanzen)u>e.s-14&&u<e.s+e.laenge+12&&(p=vn(p,-1.7,1.7));let m=i.punkt(u,p);if(o>i.astVon-25&&o<i.astVon-5?this.abkGeprueft||(this.abkGeprueft=!0,this.abk=((i.plan.abkuerzung.tempo??.78)>=.9||r.turbo>.4||r.zoomies>1.5||r.extra===`knochen`)&&this.rnd()<this.koennen*.85):(o>i.astBis+5||o<i.astVon-30)&&(this.abkGeprueft=!1,this.abk=!1),r.ort.bahn===0&&o>i.astVon+16&&o<i.astBis&&(this.abk=!1),r.ort.bahn===1||this.abk&&o>i.astVon-14&&o<i.astBis-12){let e=i.naechste(i.ast,r.x,r.z),t=Math.min(i.ast.laenge,e.s+7+r.v*.2);t<i.ast.laenge-1?m={x:i.mische(i.ast,i.ast.x,t),z:i.mische(i.ast,i.ast.z,t)}:(u=i.astBis+9,m=i.punkt(u,i.linieAn(u)*.5)),a.extra=r.extra===`knochen`&&r.ort.bahn===1}a.lenk=e.lenkeZu(r,m.x,m.z);let h=0,g=0,_=Math.sign(i.kruemmung(o+9));for(let e=4;e<60;e+=4){let t=i.kruemmung(o+e);if(e<28&&(h=Math.max(h,Math.abs(t))),Math.sign(t)===_&&Math.abs(t)>.0085)g+=4;else if(e>12)break}if(this.driftWill===0)this.driftPause-=t,this.driftPause<=0&&Math.sign(i.kruemmung(o+4))===_&&h>.0125&&g>26&&r.v>15&&r.amBoden&&r.ort.bahn===0&&Math.abs(i.kruemmung(o+5))>.0085&&this.rnd()<this.koennen*t*14&&(this.driftWill=-_,this.driftBis=4);else{this.driftBis-=t;let e=-i.kruemmung(o+7)*this.driftWill,n=Math.abs(r.ort.q)-f;!(4-this.driftBis<.8)&&e<(r.driftStufe?.005:.001)||this.driftBis<0||n>2.1||r.schleuder>0||r.driftStufe>=2&&this.rnd()<t*.9||r.driftStufe===3?(this.driftWill=0,this.driftPause=.9):(a.drift=!0,a.lenk=r.drift===0?this.driftWill*Math.max(.4,Math.abs(a.lenk)):vn(a.lenk*1.5+this.driftWill*.1,-1,1))}if(h>.045&&r.v>23&&!a.drift&&(a.gas=.35),Math.abs(yt(r.w,r.ort.w))>1.9&&(a.lenk=Math.sign(a.lenk||1),r.haengt>.8&&(a.gas=0,a.bremse=1,a.lenk*=-1)),l&&(a.drift=!0),r.extra&&r.auslosen<=0){if(this.warte-=t,this.warte<=0){let e=n.karts.find(e=>e.platz===r.platz-1),t=n.karts.find(e=>e.platz===r.platz+1),s=e=>e?Math.abs(e.weg-r.weg):999,c=Math.abs(i.kruemmung(o+10))<.012,l=n.dinge.some(e=>!e.weg&&(e.ziel===r.nr||e.art===`ball`)&&e.von!==r.nr&&e.art!==`haeufchen`&&e.art!==`napf`&&Math.hypot(e.x-r.x,e.z-r.z)<16),u=n.karts.filter(e=>e!==r&&Math.hypot(e.x-r.x,e.z-r.z)<8).length;((r.extra===`blase`?l||this.koennen<.5:r.extra===`bellen`?l||u>1:r.extra===`dose`||r.extra===`roboter`||r.extra===`transporter`||(r.extra===`knochen`||r.extra===`zoomies`?c||r.ort.boden===`schotter`:r.extra===`haeufchen`||r.extra===`napf`?s(t)<26:r.extra===`ball`?s(e)<24&&c:r.extra!==`frisbee`&&r.extra!==`wolle`||s(e)<70))||this.warte<-9)&&(a.extra=!0,r.anzahl>1&&(this.warte=1.2+this.rnd()*this.zoegern))}}else this.warte=.6+(.4+this.rnd())*this.zoegern;return a}},cs={laenge:3.4,breite:2.6};function ls(e,t,n,r){let i=e.length,a=n=>t?e[(n%i+i)%i]:e[vn(n,0,i-1)],o=[],s=[],c=t?i:i-1;for(let e=0;e<c;e++){let r=[a(e-1),a(e),a(e+1),a(e+2)].map(e=>[e[0],e[1],e[2],e[3]??n]);!t&&e===0&&(r[0]=r[1].map((e,t)=>2*e-r[2][t])),!t&&e===c-1&&(r[3]=r[2].map((e,t)=>2*e-r[1][t]));let i=(e,t)=>(Math.hypot(e[0]-t[0],e[1]-t[1])||.001)**.5,l=i(r[0],r[1]),u=l+i(r[1],r[2]),d=u+i(r[2],r[3]);s.push(o.length);for(let e=0;e<80;e++){let t=l+(u-l)*e/80,n=(e,n,r,i)=>e.map((e,a)=>(e*(i-t)+n[a]*(t-r))/(i-r)),i=n(r[0],r[1],0,l),a=n(r[1],r[2],l,u),s=n(r[2],r[3],u,d);o.push(n(n(i,a,0,u),n(a,s,l,d),l,u))}}if(!t){s.push(o.length);let e=a(i-1);o.push([e[0],e[1],e[2],e[3]??n])}let l=o.length,u=[0];for(let e=1;e<=(t?l:l-1);e++){let t=o[e-1],n=o[e%l];u.push(u[e-1]+Math.hypot(t[0]-n[0],t[1]-n[1]))}let d=u[u.length-1],f=Math.round(d/r),p=()=>new Float32Array(t?f:f+1),m={n:t?f:f+1,laenge:d,schritt:d/f,x:p(),y:p(),z:p(),w:p(),k:p(),halb:p(),neig:p()},h=0;for(let e=0;e<m.n;e++){let t=e*m.schritt;for(;h<u.length-2&&u[h+1]<t;)h++;let n=(t-u[h])/Math.max(1e-6,u[h+1]-u[h]),r=o[h%l],i=o[(h+1)%l];m.x[e]=r[0]+(i[0]-r[0])*n,m.z[e]=r[1]+(i[1]-r[1])*n,m.y[e]=r[2]+(i[2]-r[2])*n,m.halb[e]=r[3]+(i[3]-r[3])*n}let g=e=>t?(e%m.n+m.n)%m.n:vn(e,0,m.n-1);for(let e=0;e<60;e++){let e=m.y.slice();for(let n=0;n<m.n;n++)(t||n>0&&n<m.n-1)&&(m.y[n]=(e[g(n-1)]+2*e[n]+e[g(n+1)])/4)}for(let e=0;e<m.n;e++)m.w[e]=Math.atan2(m.x[g(e+1)]-m.x[g(e-1)],m.z[g(e+1)]-m.z[g(e-1)]);for(let e=0;e<m.n;e++)m.k[e]=yt(m.w[g(e+2)],m.w[g(e-2)])/(4*m.schritt);for(let e=0;e<6;e++){let e=m.k.slice();for(let t=0;t<m.n;t++)m.k[t]=(e[g(t-1)]+2*e[t]+e[g(t+1)])/4}return{bahn:m,anPunkt:s.map(e=>u[e])}}var us=class{plan;haupt;ast;laenge;rand;schanzen;abgrund;turbofelder;flecken;linie;astVon;astBis;constructor(e){let t=e.massstab,n=this.plan={...e,punkte:e.punkte.map(([e,n,r,i])=>[e*t,n*t,r,i]),abkuerzung:{...e.abkuerzung,punkte:e.abkuerzung.punkte.map(([e,n,r])=>[e*t,n*t,r])}},{bahn:r,anPunkt:i}=ls(n.punkte,!0,4.9,1);this.haupt=r,this.laenge=r.laenge,this.rand=n.rand;let a=e=>{let t=Math.floor(e)%i.length,n=i[t];return n+((t+1<i.length?i[t+1]:this.laenge)-n)*(e-Math.floor(e))};for(let e of n.ueberhoehung){let t=a(e.von),n=a(e.bis);for(let i=0;i<r.n;i++){let a=i*r.schritt,o=Math.min(vn((a-t)/22,0,1),vn((n-a)/22,0,1));r.neig[i]=r.neig[i]+Math.tan(e.grad*Math.PI/180)*o*o*(3-2*o)}}this.schanzen=n.schanzen.map(e=>({s:a(e.bei),laenge:e.laenge,hoehe:e.hoehe,breite:e.breite})),this.turbofelder=n.turbofelder.map(e=>({s:e.bei*this.laenge,q:e.q})),this.flecken=(n.flecken??[]).map(e=>({s:e.bei*this.laenge,q:e.q,laenge:e.laenge,breite:e.breite,art:e.art})),this.abgrund=n.abgrund.map(e=>({von:a(e.von),bis:a(e.bis),seite:e.seite})),this.ast=ls(n.abkuerzung.punkte,!1,n.abkuerzung.halb,1).bahn;let o=this.ast.n-1;this.astVon=this.naechste(r,this.ast.x[0],this.ast.z[0]).s,this.astBis=this.naechste(r,this.ast.x[o],this.ast.z[o]).s;let s=this.hoeheHaupt(this.astVon,0),c=this.hoeheHaupt(this.astBis,0),l=s-this.ast.y[0],u=c-this.ast.y[o];for(let e=0;e<=o;e++){let t=e/o;this.ast.y[e]=this.ast.y[e]+l*(1-t)**3+u*t**3}this.linie=this.baueLinie()}naechste(e,t,n,r=-1,i=14){let a=0,o=1/0,s=e===this.haupt,c=r=>{let i=t-e.x[r],s=n-e.z[r],c=i*i+s*s;c<o&&(o=c,a=r)};if(r>=0)for(let t=-i;t<=i;t++){let n=r+t;s?c((n%e.n+e.n)%e.n):n>=0&&n<e.n&&c(n)}else for(let t=0;t<e.n;t++)c(t);let l=e.w[a],u=t-e.x[a],d=n-e.z[a],f=u*Math.sin(l)+d*Math.cos(l);return{i:a,s:a*e.schritt+vn(f,-e.schritt,e.schritt),q:u*Math.cos(l)-d*Math.sin(l),d2:o}}anteil(e,t){let n=t/e.schritt;if(e===this.haupt){n=(n%e.n+e.n)%e.n;let t=Math.floor(n)%e.n;return[t,(t+1)%e.n,n-Math.floor(n)]}n=vn(n,0,e.n-1);let r=Math.min(e.n-2,Math.floor(n));return[r,r+1,n-r]}mische(e,t,n){let[r,i,a]=this.anteil(e,n);return t[r]+(t[i]-t[r])*a}schanzeAn(e,t){for(let n of this.schanzen){let r=e-n.s;if(r>=0&&r<=n.laenge&&Math.abs(t)<n.breite){let e=r/n.laenge;return n.hoehe*e*e*(1.6-.6*e)}}return 0}hoeheHaupt(e,t){let n=this.haupt,r=this.mische(n,n.halb,e)+1.5;return this.mische(n,n.y,e)+vn(t,-r,r)*this.mische(n,n.neig,e)}abschnitt(e){let t=(e/this.laenge%1+1)%1;for(let e of this.plan.abschnitte)if(e.von<=e.bis?t>=e.von&&t<e.bis:t>=e.von||t<e.bis)return e.art;return``}istAbgrund(e,t){for(let n of this.abgrund)if(e>n.von&&e<n.bis&&t*n.seite>0)return!0;return!1}orte(e,t,n){let r=this.haupt,i=this.ast,a=this.naechste(r,e,t,n&&n.bahn===0?n.i:n?Math.round(n.s/r.schritt):-1,n?n.bahn===1?60:16:0),o=this.mische(r,r.halb,a.s),s=Math.abs(a.q)-(o+this.rand);if(!n||a.s>this.astVon-30&&a.s<this.astBis+30){let r=this.naechste(i,e,t),c=this.plan.abkuerzung.halb,l=Math.abs(r.q)<c&&r.d2<(c+1.5)*(c+1.5)?Math.abs(r.q)-c:Math.sqrt(r.d2)-c;if(Math.abs(a.q)>o+.6&&l<s&&(l<=0||n?.bahn===1)){let e=r.s/i.laenge;return{bahn:1,i:r.i,s:this.astVon+(this.astBis-this.astVon)*e,q:r.q,y:this.mische(i,i.y,r.s),boden:this.plan.abkuerzung.boden??`schotter`,tempo:this.plan.abkuerzung.tempo??.78,raus:l,leer:!1,w:i.w[r.i]}}}let c=Math.abs(a.q),l=this.schanzeAn(a.s,a.q),u=this.istAbgrund(a.s,a.q),d=u&&c>o+1,f=l>0?`schanze`:c<o-.55?`asphalt`:c<o+.25?`randstein`:`neben`,p=f===`asphalt`&&this.fleckAn(a.s,a.q)?.art===`schotter`;return{bahn:0,i:a.i,s:a.s,q:a.q,y:this.hoeheHaupt(a.s,a.q)+l-(d?40:0),boden:p?`schotter`:f,tempo:p?.8:1,raus:u?-1:s,leer:d,w:this.mischeWinkel(a.s)}}fleckAn(e,t){for(let n of this.flecken){let r=(e-n.s)/n.laenge,i=(t-n.q)/n.breite;if(r*r+i*i<1)return n}}mischeWinkel(e){let[t,n,r]=this.anteil(this.haupt,e);return this.haupt.w[t]+yt(this.haupt.w[n],this.haupt.w[t])*r}punkt(e,t){let n=this.haupt,r=this.mischeWinkel(e);return{x:this.mische(n,n.x,e)+Math.cos(r)*t,z:this.mische(n,n.z,e)-Math.sin(r)*t,y:this.hoeheHaupt(e,t),w:r}}linieAn(e){return this.mische(this.haupt,this.linie,e)}kruemmung(e){return this.mische(this.haupt,this.haupt.k,e)}baueLinie(){let e=this.haupt,t=Math.floor(e.n/5),n=new Float32Array(t),r=(t,n)=>e.x[t*5]+Math.cos(e.w[t*5])*n,i=(t,n)=>e.z[t*5]-Math.sin(e.w[t*5])*n;for(let a=0;a<700;a++)for(let a=0;a<t;a++){let o=(a-1+t)%t,s=(a+1)%t,c=(r(o,n[o])+r(s,n[s]))/2,l=(i(o,n[o])+i(s,n[s]))/2,u=e.w[a*5],d=(c-e.x[a*5])*Math.cos(u)-(l-e.z[a*5])*Math.sin(u),f=e.halb[a*5]-1.7;n[a]=vn(n[a]+(d-n[a])*.9,-f,f)}let a=new Float32Array(e.n);for(let r=0;r<e.n;r++){let e=r/5%t,i=Math.floor(e)%t;a[r]=n[i]+(n[(i+1)%t]-n[i])*(e-Math.floor(e))}return a}},ds=1/120,fs=class{strecke;wahl;menschen;karts;feld;piloten;kisten=[];futter=[];dinge=[];turbofelder;turboZeit;phase=`warten`;zeit=0;countdown=3.99;ereignisse=[];reihenfolge=[];rnd;naechsteId=1;altExtra=[!1,!1];altPlatz;gasSeit=[-1,-1];letzteZahl=4;stufe;wunsch;constructor(e,t){this.strecke=e,this.wahl=t,this.rnd=bi(t.saat),this.stufe=va[t.stufe],this.menschen=t.spieler2===void 0?1:2,this.feld=[t.spieler,...t.spieler2===void 0?[]:[t.spieler2],...t.allein?[]:(t.gegner??this.lose()).slice(0,8-this.menschen)],this.karts=this.feld.map((e,t)=>new os(t,d[e]));let n=this.menschen>1?[0,1,2,3,6,7]:[0,1,2,3,4,6,7];this.karts.filter(e=>e.nr>=this.menschen).sort(()=>this.rnd()-.5).forEach((e,t)=>this.aufstellen(e,n[t])),this.aufstellen(this.karts[0],t.allein?0:5),this.menschen>1&&this.aufstellen(this.karts[1],4);let r=bi(t.rangSaat??t.saat+7),i=this.karts.map(()=>r()+this.rnd()*.45),a=this.karts.slice(this.menschen).map(e=>e.nr).sort((e,t)=>i[e]-i[t]);this.wunsch=this.karts.map(e=>e.nr>=this.menschen?this.stufe.wunsch[a.indexOf(e.nr)]:0);for(let e of this.karts)e.storchGesamt=this.stufe.storchDauer*(e.daten.eigen.storch??1);for(let e of this.karts.slice(0,this.menschen))t.lenkhilfe&&(e.maxStufe=2),e.weich=!t.autopilot;this.piloten=this.karts.map(e=>new ss(e,this.rnd,t.stufe)),this.baueKisten(),this.turbofelder=e.turbofelder,this.turboZeit=this.karts.map(()=>0),this.ordne(),this.altPlatz=this.karts.map(e=>e.platz)}get spieler(){return this.karts[0]}get leute(){return this.karts.slice(0,this.menschen)}get alleImZiel(){return this.leute.every(e=>e.fertig)}vonHand(e){return e.nr<this.menschen&&!this.wahl.autopilot}lose(){let e=d.map((e,t)=>t).filter(e=>e!==this.wahl.spieler&&e!==this.wahl.spieler2);for(let t=e.length-1;t>0;t--){let n=Math.floor(this.rnd()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e.slice(0,7)}aufstellen(e,t){let n=this.strecke.laenge-5-t*3.1;e.setze(this.strecke,n,t%2?-2.1:2.1),e.runde=-1,e.weg=n-this.strecke.laenge}baueKisten(){let e=this.strecke.laenge;if(!this.wahl.allein)for(let t of this.strecke.plan.kisten??[.115,.33,.565,.8]){let n=t*e,r=this.strecke.mische(this.strecke.haupt,this.strecke.haupt.halb,n)-1.7;for(let e of[-r,-r*.34,r*.34,r]){let t=this.strecke.punkt(n,e);this.kisten.push({s:n,q:e,x:t.x,y:t.y+.95,z:t.z,weg:0})}}for(let[t,n,r,i]of[[.055,6,-2.4,0],[.19,7,2.5,-.7],[.27,6,1.8,.2],[.42,6,-1.8,.5],[.5,5,0,0],[.64,7,-2.6,.75],[.72,6,2,0],[.88,7,2.4,-.75],[.95,5,-1,0]])for(let a=0;a<n;a++){let n=t*e+a*2.6,o=vn(r+i*a,-3.4,3.4),s=this.strecke.punkt(n,o);this.futter.push({x:s.x,y:s.y+.45,z:s.z,s:n,weg:0})}}melde=e=>{this.ereignisse.length<400&&this.ereignisse.push(e)};starteCountdown(){this.phase=`countdown`,this.countdown=3.99,this.letzteZahl=4}schritt(e,t=rs){let n=ds,r=[e,t];if(this.phase===`warten`){for(let e of this.karts)e.merke();return}if(this.phase===`countdown`){this.countdown-=n;let e=Math.ceil(this.countdown-.99);e!==this.letzteZahl&&e>=0&&(this.letzteZahl=e,this.melde({art:`countdown`,kart:0,wert:e}));for(let e of this.leute){let t=r[e.nr];t.gas>.5?this.gasSeit[e.nr]<0&&(this.gasSeit[e.nr]=this.countdown):this.gasSeit[e.nr]=-1,e.driftAlt=t.drift}for(let e of this.karts)e.merke(),e.gasIst=this.vonHand(e)?r[e.nr].gas:+(this.countdown<1.9-e.nr*.05),e.lenk+=((e.nr<this.menschen?r[e.nr].lenk:0)-e.lenk)*.08;if(this.countdown<=.99){this.phase=`rennen`;for(let e of this.karts){let t=this.vonHand(e)?this.gasSeit[e.nr]-.99:.3+this.rnd()*1.9;t>.05&&t<.9*(e.daten.eigen.start??1)?(e.gibTurbo(1,.3),e.v=9,this.melde({art:`startturbo`,kart:e.nr})):t>=2.2&&e.nr<this.menschen&&(e.rutsch=.7,this.melde({art:`fehlstart`,kart:e.nr}))}}return}this.zeit+=n;let i=this.leute.filter(e=>!e.fertig),a=i.reduce((e,t)=>e+t.weg/i.length,0),o=this.stufe;for(let e of this.karts)if(e.nr<this.menschen){let t=this.reihenfolge.find(e=>!e.fertig)??e;e.faktor=o.tempo*(1+vn((t.weg-e.weg-25)/900,0,o.rueckenwind))}else{let t=i.length?e.weg-a-this.wunsch[e.nr]:0,n=o.gegner*(1+(this.wahl.gegnerTempo??0)+vn(-t/260,-o.bremst,o.zulegen));e.faktor=o.tempo*Math.min(ya,n)}for(let e of this.karts){let t;if(this.vonHand(e)&&!e.fertig){if(t={...r[e.nr]},this.wahl.autoDrift){let r=this.piloten[e.nr].steuere(n,this);r.drift&&Math.sign(r.lenk)===Math.sign(t.lenk||r.lenk)&&(t.drift=!0,e.drift||(t.lenk=vn(t.lenk+r.lenk*.6,-1,1)))}this.wahl.lenkhilfe&&e.v>6&&this.hilf(e,t)}else t=this.piloten[e.nr].steuere(n,this),e.fertig&&(t.gas=.62,t.extra=!1,t.drift=!1);this.einKart(e,t,n)}for(let e of this.leute)this.altExtra[e.nr]=r[e.nr].extra;this.rempeln(),this.sammeln(n),this.turboFelder(n),this.dingeWeiter(n),this.windschatten(n),this.ordne();for(let e of this.karts){let t=this.altPlatz[e.nr];e.platz<t&&this.zeit>2&&this.melde({art:`ueberholt`,kart:e.nr}),e.platz>t&&this.zeit>2&&this.melde({art:`ueberholtworden`,kart:e.nr}),this.altPlatz[e.nr]=e.platz}this.phase===`rennen`&&(this.alleImZiel||this.wahl.autopilot)&&(this.karts.every(e=>e.fertig)||this.alleImZiel&&this.zeit>Math.max(...this.leute.map(e=>e.endzeit))+25)&&(this.phase=`ende`)}hilf(e,t){let n=this.strecke;if(e.ort.bahn===1)return;let r=e.ort.s+6+e.v*.42,i=n.mische(n.haupt,n.haupt.halb,r),a=n.punkt(r,vn(e.ort.q*.85,-i*.7,i*.7)),o=ss.lenkeZu(e,a.x,a.z),s=vn((Math.abs(e.ort.q)-i*.45)/(i*.5),0,1),c=n.istAbgrund(r,1)?1:n.istAbgrund(r,-1)?-1:0;if(c&&e.ort.q*c>-i*.2){let a=n.punkt(r,-c*i*.3);t.lenk=vn(t.lenk*.35+ss.lenkeZu(e,a.x,a.z)*.9,-1,1);return}let l=(.3+.35*(1-this.wahl.stufe/2)+.4*s)*(e.drift?.45:1);t.lenk=vn(t.lenk*(1-l*.45)+o*l,-1,1)}einKart(e,t,n){let r=this.strecke,i=e.ort.s;if(e.auslosen>0&&(e.auslosen-=n,e.auslosen<=0)){e.auslosen=0;let t=this.reihenfolge.find(e=>!e.fertig)??e,n=en(t.weg-e.weg,e.platz,this.karts.length,this.rnd(),this.dinge.some(e=>e.art===`roboter`));e.extra=n.extra,e.anzahl=n.anzahl}e.storch>0?this.storchFlug(e,n):e.transporter>0?this.huckepack(e,n):((this.vonHand(e)?t.extra&&!this.altExtra[e.nr]:t.extra)&&e.extra&&e.auslosen<=0&&!e.hilflos&&!e.fertig&&this.setzeEin(e),e.schritt(n,t,r,this.melde),e.amBoden&&e.ort.bahn===0&&e.rutsch<=0&&!e.geschuetzt&&e.v>8&&r.flecken.length&&r.fleckAn(e.ort.s,e.ort.q)?.art===`pfuetze`&&(e.rutsch=.75*(e.daten.eigen.rutsch??1),e.rutschSeite=this.rnd()<.5?-1:1,e.v*=.94,this.melde({art:`pfuetze`,kart:e.nr})),e.haengt=Math.abs(e.v)<1.6&&e.gasIst+e.bremseIst>.3&&e.schleuder<=0?e.haengt+n:Math.max(0,e.haengt-n*2),(e.ort.leer&&e.y<r.hoeheHaupt(e.ort.s,0)-5||e.haengt>2.4||t.zurueck&&e.storch<=0||e.ort.raus>6)&&this.rufeStorch(e));let a=e.ort.s-i;if(a<-r.laenge/2?e.runde++:a>r.laenge/2&&e.runde--,e.weg=e.runde*r.laenge+e.ort.s,!e.fertig&&e.runde>e.rundenzeiten.length){let t=e.rundenzeiten.reduce((e,t)=>e+t,0);e.rundenzeiten.push(this.zeit-t),e.runde>=this.wahl.runden?(e.fertig=!0,e.endzeit=this.zeit,this.melde({art:`ziel`,kart:e.nr,wert:e.platz})):this.melde({art:`runde`,kart:e.nr,wert:e.runde})}}rufeStorch(e){if(!(e.storch>0)){e.storch=e.storchGesamt,e.storchZiel=vn(e.ort.s,0,this.strecke.laenge-1)+this.stufe.storchVor,e.storchZiel=Math.min(e.storchZiel,this.strecke.laenge-6);for(let t of this.strecke.schanzen)e.storchZiel+4>t.s-12&&e.storchZiel+4<t.s+t.laenge&&(e.storchZiel=t.s+t.laenge+6);e.wolle=0,e.drift=0,e.driftStufe=0,e.driftZeit=0,e.turbo=0,e.schleuder=0,e.dreh=0,e.haengt=0,e.v=0,e.sx=e.sz=0,this.melde({art:`storch`,kart:e.nr})}}storchFlug(e,t){e.merke();let n=e.storchGesamt,r=e.storch;e.storch=Math.max(0,e.storch-t);let i=1-e.storch/n,a=this.strecke,o=a.punkt(e.storchZiel+4,vn(a.linieAn(e.storchZiel+4),-2,2));if(r>n*.72)e.vy=0,e.storch<=n*.72&&(e.x=o.x,e.z=o.z,e.w=o.w,e.y=o.y+7,e.merke(),e.ort=a.orte(o.x,o.z));else{let t=vn((i-.28)/.6,0,1);e.x=o.x,e.z=o.z,e.w=o.w,e.y=o.y+7*(1-t)**1.6}e.lenk*=.9,e.quer=0,e.storch===0&&(e.y=o.y,e.vy=0,e.amBoden=!0,e.schutz=1.6,e.ort=a.orte(e.x,e.z),this.melde({art:`storchab`,kart:e.nr}))}huckepack(e,t){let n=this.strecke;e.merke(),e.transporter=Math.max(0,e.transporter-t),e.v+=(36-e.v)*(1-Math.exp(-t*3));let r=e.ort.s+e.v*t,i=1-Math.exp(-t*2.5),a=e.ort.bahn===0?e.ort.q+(n.linieAn(r)*.8-e.ort.q)*i:0,o=n.punkt(r,a);e.x=o.x,e.z=o.z,e.y=o.y,e.lenk=vn(-n.kruemmung(r+5)*22,-1,1),e.w=o.w,e.quer*=.9,e.ort=n.orte(o.x,o.z,{...e.ort,bahn:0,s:r%n.laenge}),e.y=e.ort.y,e.amBoden=!0;for(let t of this.karts)t!==e&&!t.geschuetzt&&Math.hypot(t.x-e.x,t.z-e.z)<1.9&&(t.sx+=Math.cos(e.w)*(t.ort.q>e.ort.q?7:-7),t.sz-=Math.sin(e.w)*(t.ort.q>e.ort.q?7:-7));(e.platz<=e.transporterZiel&&e.transporter<4||e.transporter===0||e.fertig)&&(e.transporter=0,e.schutz=1.4,e.vy=4.5,e.amBoden=!1,e.gibTurbo(.8,.2),this.melde({art:`transporterab`,kart:e.nr}))}setzeEin(e,t=e.extra){t===e.extra&&--e.anzahl>0||(e.extra=null,e.anzahl=0);let n=tt,r=Math.sin(e.w),i=Math.cos(e.w),a=(t,n,a)=>{let o=e.x+r*n,s=e.z+i*n,c=this.strecke.orte(o,s,e.ort),l={id:this.naechsteId++,art:t,von:e.nr,x:o,y:c.y,z:s,vx:r*a,vz:i*a,s:c.s,q:c.q,t:0,ziel:-1,weg:!1,ort:c,stufe:0,zielQ:0};return this.dinge.push(l),l};switch(t){case`knochen`:e.gibTurbo(n.knochen.dauer,n.knochen.kraft),this.melde({art:`turbo`,kart:e.nr,wert:4});break;case`haeufchen`:a(`haeufchen`,-1.9,0),this.melde({art:`ablegen`,kart:e.nr,was:t});break;case`napf`:a(`napf`,-2.8,0),this.melde({art:`ablegen`,kart:e.nr,was:t});break;case`ball`:a(`ball`,1.7,Math.max(20,e.v)+13),this.melde({art:`werfen`,kart:e.nr,was:t});break;case`frisbee`:{let n=a(`frisbee`,1.7,Math.max(20,e.v)+9);n.ziel=this.karts.find(t=>t.platz===e.platz-1)?.nr??-1,this.melde({art:`werfen`,kart:e.nr,was:t});break}case`wolle`:{let n=a(`wolle`,1.7,Math.max(18,e.v)+8);n.ziel=this.karts.find(t=>t.platz===e.platz-1)?.nr??-1,this.melde({art:`werfen`,kart:e.nr,was:t});break}case`roboter`:{let n=a(`roboter`,2.4,Math.max(24,e.v)+8);n.ziel=this.reihenfolge.find(t=>!t.fertig&&t!==e)?.nr??-1,this.melde({art:`ablegen`,kart:e.nr,was:t});break}case`dose`:e.futter=Math.min(Ta.hoechst,e.futter+Ta.dose),this.melde({art:`dose`,kart:e.nr});break;case`bellen`:this.belle(e);break;case`blase`:e.blase=n.blase.dauer,this.melde({art:`blase`,kart:e.nr});break;case`zoomies`:e.zoomies=n.zoomies.dauer,e.wolle=0,e.schleuder=0,e.dreh=0,this.melde({art:`zoomies`,kart:e.nr});break;case`transporter`:e.transporter=n.transporter.dauer,e.wolle=0,e.transporterZiel=Math.max(2,e.platz-n.transporter.plaetze),e.drift=0,this.melde({art:`transporter`,kart:e.nr})}}belle(e){let{weite:t,stoss:n}=tt.bellen;this.melde({art:`bellen`,kart:e.nr});for(let n of this.dinge){let r=n.x-e.x,i=n.z-e.z,a=Math.hypot(r,i);if(!(n.weg||a>t)){if(n.art===`ball`||n.art===`frisbee`||n.art===`wolle`){let t=Math.hypot(n.vx,n.vz)*.8;n.vx=r/(a||1)*t,n.vz=i/(a||1)*t,n.ziel=-1,n.von=e.nr,n.t=0}else n.weg=!0,this.melde({art:`puff`,kart:e.nr,x:n.x,y:n.y+.3,z:n.z,was:n.art})}}for(let r of this.karts){let i=r.x-e.x,a=r.z-e.z,o=Math.hypot(i,a)||1;if(r===e||o>t||r.geschuetzt||r.fertig)continue;if(r.blase>0){r.blase=0,r.schutz=.8,this.melde({art:`blaseweg`,kart:r.nr,wert:1});continue}let s=Math.sign(r.ort.q-e.ort.q)||(this.rnd()<.5?-1:1),c=n*(1.25-o/t)/Math.sqrt(.6+r.daten.gewicht*.8);r.sx+=Math.cos(r.ort.w)*s*c,r.sz-=Math.sin(r.ort.w)*s*c,r.v*=.82,r.drift=0,r.driftStufe=0,r.driftZeit=0,this.melde({art:`geschubst`,kart:r.nr})}}treffer(e,t,n){if(e.geschuetzt||e.fertig)return!1;if(e.blase>0)return e.blase=0,e.schutz=.8,this.melde({art:`blaseweg`,kart:e.nr,wert:1}),!0;e.triff(n);let r=e.daten.eigen.futterfest?0:Math.min(Ta.verlust,e.futter);e.futter-=r;for(let t=0;t<r;t++){let t=this.rnd()*Math.PI*2;this.futter.push({x:e.x,y:e.y+.8,z:e.z,s:e.ort.s,weg:0,rollt:{vx:Math.sin(t)*5,vz:Math.cos(t)*5,vy:5+this.rnd()*2,t:0}})}return this.melde({art:`treffer`,kart:e.nr,durch:t}),!0}dingeWeiter(e){let t=this.strecke;for(let n of this.dinge){if(n.t+=e,n.art===`haeufchen`||n.art===`napf`){let e=n.art===`napf`?1.75:1.05;for(let t of this.karts)n.weg||t.nr===n.von&&n.t<1.2||!t.amBoden||t.storch>0||Math.hypot(t.x-n.x,t.z-n.z)>e||(n.art===`haeufchen`?(this.treffer(t,`haeufchen`,tt.haeufchen.schleudern)||t.zoomies>0)&&(n.weg=!0,this.melde({art:`puff`,kart:t.nr,x:n.x,y:n.y,z:n.z,was:`haeufchen`})):!t.geschuetzt&&t.rutsch<=0&&(t.blase>0?(t.blase=0,t.schutz=.8,this.melde({art:`blaseweg`,kart:t.nr,wert:1})):(t.rutsch=tt.napf.rutschen*(t.daten.eigen.rutsch??1),t.rutschSeite=this.rnd()<.5?-1:1,t.drift=0,t.driftStufe=0,t.v*=.86,this.melde({art:`rutschen`,kart:t.nr}))));n.t>(n.art===`napf`?22:60)&&(n.weg=!0);continue}if(n.art===`roboter`){this.rolleRoboter(n,e);continue}for(let e of this.dinge)!e.weg&&e.art===`haeufchen`&&e.t>.4&&Math.hypot(e.x-n.x,e.z-n.z)<1.1&&(e.weg=n.weg=!0,this.melde({art:`puff`,kart:-1,x:e.x,y:e.y,z:e.z,was:`haeufchen`}));if(n.weg)continue;if(n.art!==`ball`&&n.ziel>=0){let r=this.karts[n.ziel],i=Math.hypot(n.vx,n.vz),a=Math.hypot(r.x-n.x,r.z-n.z),o=r.x,s=r.z;if(a>13){let e=n.s+9,r=t.punkt(e,t.linieAn(e)*.6);o=r.x,s=r.z}let c=Math.atan2(o-n.x,s-n.z),l=Math.min(1,e*(a>13?7:12));n.vx+=(Math.sin(c)*i-n.vx)*l,n.vz+=(Math.cos(c)*i-n.vz)*l;let u=Math.hypot(n.vx,n.vz)||1,d=Math.max(i,r.v+(n.art===`wolle`?8:10));n.vx*=d/u,n.vz*=d/u}n.art!==`ball`&&n.t>9&&(n.weg=!0),n.x+=n.vx*e,n.z+=n.vz*e;let r=t.orte(n.x,n.z,n.ort);if(r.raus>-.3&&!r.leer){let e=-Math.sign(r.q),t=Math.cos(r.w)*e,i=-Math.sin(r.w)*e,a=n.vx*t+n.vz*i;a<0&&(n.vx-=2*a*t,n.vz-=2*a*i,n.ziel=n.art===`ball`?n.ziel-1:n.ziel,n.art===`ball`&&n.ziel<-7&&(n.weg=!0),this.melde({art:`puff`,kart:-1,x:n.x,y:n.y+.4,z:n.z,was:`blase`})),n.x+=t*.35,n.z+=i*.35}(r.leer||r.raus>3)&&(n.weg=!0),n.ort=r,n.s=r.s,n.q=r.q,n.y=r.y,n.art===`ball`&&n.t>6&&(n.weg=!0);for(let e of this.karts)n.weg||e.nr===n.von&&n.t<.5||e.storch>0||Math.hypot(e.x-n.x,e.z-n.z)<1.25&&Math.abs(e.y-n.y)<2&&(n.art===`wolle`?this.wickle(e):this.treffer(e,n.art,tt[n.art].schleudern),n.weg=!0,this.melde({art:`puff`,kart:e.nr,x:n.x,y:n.y+.5,z:n.z,was:n.art}))}for(let e=this.dinge.length-1;e>=0;e--)this.dinge[e].weg&&this.dinge.splice(e,1)}wickle(e){e.geschuetzt||e.fertig||(e.blase>0?(e.blase=0,e.schutz=.8,this.melde({art:`blaseweg`,kart:e.nr,wert:1})):(e.wolle=tt.wolle.dauer*(e.daten.eigen.treffer??1),e.turbo=0,e.drift=0,e.driftStufe=0,e.driftZeit=0,this.melde({art:`umwickelt`,kart:e.nr})))}rolleRoboter(e,t){let n=this.strecke,r=n.laenge,i=tt.roboter,a=this.reihenfolge.find(t=>!t.fertig&&t.nr!==e.von);e.stufe===0&&a&&(e.ziel=a.nr);let o=this.karts[e.ziel];if(!o||e.t>i.dauer||o.fertig){e.weg=!0,this.melde({art:`puff`,kart:-1,x:e.x,y:e.y+.3,z:e.z,was:`roboter`});return}let s=(o.ort.s-e.s+r*1.5)%r-r/2,c=Math.hypot(e.vx,e.vz);if(e.stufe===0)c+=(vn(Math.max(o.v+9,34),0,46)-c)*Math.min(1,t*2),e.zielQ=s<45?o.ort.q:n.linieAn(e.s+6)*.8,s>0&&s<i.zielt&&o.ort.bahn===0&&(e.stufe=1,e.zielQ=o.ort.q,e.t=i.dauer-4,this.melde({art:`zielt`,kart:o.nr}));else if(c+=(o.v+9-c)*Math.min(1,t*3),s<-7){e.weg=!0,this.melde({art:`puff`,kart:-1,x:e.x,y:e.y+.3,z:e.z,was:`roboter`});return}e.q+=vn(e.zielQ-e.q,-6*t,6*t),e.s=(e.s+c*t)%r;let l=n.punkt(e.s,e.q);e.x=l.x,e.y=l.y,e.z=l.z,e.vx=Math.sin(l.w)*c,e.vz=Math.cos(l.w)*c;for(let t of this.karts){if(t.nr===e.von&&e.t<1||t.storch>0||t.transporter>0||Math.abs(t.y-e.y)>1.2||Math.hypot(t.x-e.x,t.z-e.z)>1.3)continue;let n=Math.sign(t.ort.q-e.q)||1;if(t.nr===e.ziel){let r=!t.geschuetzt&&t.blase<=0;this.treffer(t,`roboter`,i.schleudern),r&&(t.sx+=Math.cos(l.w)*n*i.stoss,t.sz-=Math.sin(l.w)*n*i.stoss),e.weg=!0,this.melde({art:`puff`,kart:t.nr,x:e.x,y:e.y+.4,z:e.z,was:`roboter`});return}!t.geschuetzt&&Math.hypot(t.sx,t.sz)<3&&(t.sx+=Math.cos(l.w)*n*5,t.sz-=Math.sin(l.w)*n*5,this.melde({art:`geschubst`,kart:t.nr}))}}turboFelder(e){let t=this.strecke.laenge;for(let n of this.karts)if(!((this.turboZeit[n.nr]=Math.max(0,this.turboZeit[n.nr]-e))>0||!n.amBoden||n.ort.bahn!==0||n.hilflos))for(let e of this.turbofelder){let r=(n.ort.s-e.s+t*1.5)%t-t/2;if(!(Math.abs(r)>cs.laenge/2||Math.abs(n.ort.q-e.q)>cs.breite/2+.35)){n.gibTurbo(.85*(n.daten.eigen.feld??1),.3),this.turboZeit[n.nr]=1.2,this.melde({art:`turbofeld`,kart:n.nr});break}}}sammeln(e){for(let t of this.kisten)if(t.weg>0)t.weg-=e;else for(let e of this.karts)if(!(e.storch>0||e.transporter>0||Math.hypot(e.x-t.x,e.z-t.z)>1.5||Math.abs(e.y-t.y)>2.4)){t.weg=2.6,this.melde({art:`kiste`,kart:e.nr}),this.melde({art:`puff`,kart:e.nr,x:t.x,y:t.y,z:t.z,was:`knochen`}),!e.extra&&e.auslosen<=0&&!e.fertig&&(e.auslosen=1.5*(e.daten.eigen.kiste??1));break}for(let t=this.futter.length-1;t>=0;t--){let n=this.futter[t];if(n.weg>0)n.weg-=e;else{if(n.rollt){let r=n.rollt;r.t+=e,r.vy-=18*e,n.x+=r.vx*e,n.z+=r.vz*e,n.y+=r.vy*e;let i=this.strecke.orte(n.x,n.z);if(n.y<i.y+.3&&(n.y=i.y+.3,r.vy=Math.abs(r.vy)*.45,r.vx*=.7,r.vz*=.7),r.t>7){this.futter.splice(t,1);continue}if(r.t<.8)continue}for(let e of this.karts)if(!(e.storch>0||e.transporter>0||Math.hypot(e.x-n.x,e.z-n.z)>1.15||Math.abs(e.y-n.y)>1.8)){e.futter<Ta.hoechst&&e.futter++,this.melde({art:`futter`,kart:e.nr,wert:n.s,x:n.x,y:n.y,z:n.z}),n.rollt?this.futter.splice(t,1):n.weg=9;break}}}}rempeln(){let e=this.karts;for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++){let r=e[t],i=e[n];if(r.storch>0||i.storch>0||r.transporter>0||i.transporter>0||Math.abs(r.y-i.y)>1.4)continue;let a=i.x-r.x,o=i.z-r.z,s=Math.hypot(a,o)||.01,c=r.radius+i.radius;if(s>=c)continue;a/=s,o/=s;let l=r.masse*(r.zoomies>0?6:1),u=i.masse*(i.zoomies>0?6:1),d=u/(l+u),f=l/(l+u),p=(c-s)*.6;r.x-=a*p*d,r.z-=o*p*d,i.x+=a*p*f,i.z+=o*p*f;let m=[Math.sin(r.w)*r.v+r.sx,Math.cos(r.w)*r.v+r.sz],h=[Math.sin(i.w)*i.v+i.sx,Math.cos(i.w)*i.v+i.sz],g=(m[0]-h[0])*a+(m[1]-h[1])*o;if(r.zoomies>0&&!i.geschuetzt&&this.treffer(i,`zoomies`,1),i.zoomies>0&&!r.geschuetzt&&this.treffer(r,`zoomies`,1),g<=0)continue;let _=Math.min(11,g*.9+2.2);r.sx-=a*_*d,r.sz-=o*_*d,i.sx+=a*_*f,i.sz+=o*_*f,g>1.2&&this.melde({art:`rempler`,kart:r.nr,mit:i.nr,wert:g})}}windschatten(e){for(let t of this.karts){let n=!1;if(t.v>15&&t.amBoden)for(let e of this.karts){if(e===t)continue;let r=e.x-t.x,i=e.z-t.z,a=r*Math.sin(t.w)+i*Math.cos(t.w),o=r*Math.cos(t.w)-i*Math.sin(t.w);if(a>2&&a<13&&Math.abs(o)<1.3&&e.v>12){n=!0;break}}t.schatten=vn(t.schatten+(n?e/1.1:-e*1.5),0,1)}}ordne(){this.reihenfolge=[...this.karts].sort((e,t)=>e.fertig&&t.fertig?e.endzeit-t.endzeit:e.fertig?-1:t.fertig?1:t.weg-e.weg),this.reihenfolge.forEach((e,t)=>e.platz=t+1)}static LEER=rs},ps=4711,ms=20,hs=e=>{let t=Math.round(e.gas*5),n=Math.round(e.bremse*5);return(((Math.round((e.lenk+1)*ms)*6+t)*6+n)*2+ +!!e.drift)*2+ +!!e.zurueck},gs=e=>{let t=e%2==1;e=Math.floor(e/2);let n=e%2==1;e=Math.floor(e/2);let r=e%6;e=Math.floor(e/6);let i=e%6;return e=Math.floor(e/6),{gas:i/5,bremse:r/5,lenk:e/ms-1,drift:n,extra:!1,zurueck:t}},_s=e=>gs(hs(e)),vs=class{folge=[];nimm(e){let t=hs(e),n=this.folge;n.length&&n[n.length-2]===t?n[n.length-1]++:n.push(t,1)}},ys=(e,t)=>({spieler:t,runden:e.runden,stufe:e.stufe,saat:ps,lenkhilfe:e.lenkhilfe,autoDrift:e.autoDrift,allein:!0}),bs=class e{daten;rennen;i=0;rest;e;constructor(e,t,n){this.daten=t,this.rennen=new fs(e,ys(t,n)),this.rest=t.folge[1]??0,this.e=t.folge.length?gs(t.folge[0]):rs,this.rennen.starteCountdown()}schritt(){if(this.rennen.phase!==`ende`){for(;this.rest<=0&&this.i+2<this.daten.folge.length;)this.i+=2,this.e=gs(this.daten.folge[this.i]),this.rest=this.daten.folge[this.i+1];this.rest--,this.rennen.schritt(this.e),this.rennen.ereignisse.length=0}}static probe(t,n,r){let i=new e(t,n,r),a=0;for(let e=1;e<n.folge.length;e+=2)a+=n.folge[e];for(;a-->0&&!i.rennen.spieler.fertig;)i.schritt();return i.rennen.spieler.endzeit}};function xs(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ss(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Cs={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},q={common:{diffuse:{value:new x(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Cn},alphaMap:{value:null},alphaMapTransform:{value:new Cn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Cn}},envmap:{envMap:{value:null},envMapRotation:{value:new Cn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Cn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Cn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Cn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Cn},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Cn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Cn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Cn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Cn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new x(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new x(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Cn},alphaTest:{value:0},uvTransform:{value:new Cn}},sprite:{diffuse:{value:new x(0xffffff)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Cn},alphaMap:{value:null},alphaMapTransform:{value:new Cn},alphaTest:{value:0}}},ws={basic:{uniforms:ln([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:Cs.meshbasic_vert,fragmentShader:Cs.meshbasic_frag},lambert:{uniforms:ln([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new x(0)},envMapIntensity:{value:1}}]),vertexShader:Cs.meshlambert_vert,fragmentShader:Cs.meshlambert_frag},phong:{uniforms:ln([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new x(0)},specular:{value:new x(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Cs.meshphong_vert,fragmentShader:Cs.meshphong_frag},standard:{uniforms:ln([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new x(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Cs.meshphysical_vert,fragmentShader:Cs.meshphysical_frag},toon:{uniforms:ln([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new x(0)}}]),vertexShader:Cs.meshtoon_vert,fragmentShader:Cs.meshtoon_frag},matcap:{uniforms:ln([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:Cs.meshmatcap_vert,fragmentShader:Cs.meshmatcap_frag},points:{uniforms:ln([q.points,q.fog]),vertexShader:Cs.points_vert,fragmentShader:Cs.points_frag},dashed:{uniforms:ln([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Cs.linedashed_vert,fragmentShader:Cs.linedashed_frag},depth:{uniforms:ln([q.common,q.displacementmap]),vertexShader:Cs.depth_vert,fragmentShader:Cs.depth_frag},normal:{uniforms:ln([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:Cs.meshnormal_vert,fragmentShader:Cs.meshnormal_frag},sprite:{uniforms:ln([q.sprite,q.fog]),vertexShader:Cs.sprite_vert,fragmentShader:Cs.sprite_frag},background:{uniforms:{uvTransform:{value:new Cn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Cs.background_vert,fragmentShader:Cs.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Cn}},vertexShader:Cs.backgroundCube_vert,fragmentShader:Cs.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Cs.cube_vert,fragmentShader:Cs.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Cs.equirect_vert,fragmentShader:Cs.equirect_frag},distance:{uniforms:ln([q.common,q.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Cs.distance_vert,fragmentShader:Cs.distance_frag},shadow:{uniforms:ln([q.lights,q.fog,{color:{value:new x(0)},opacity:{value:1}}]),vertexShader:Cs.shadow_vert,fragmentShader:Cs.shadow_frag}};ws.physical={uniforms:ln([ws.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Cn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Cn},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Cn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Cn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Cn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Cn},sheen:{value:0},sheenColor:{value:new x(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Cn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Cn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Cn},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Cn},attenuationDistance:{value:0},attenuationColor:{value:new x(0)},specularColor:{value:new x(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Cn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Cn},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Cn}}]),vertexShader:Cs.meshphysical_vert,fragmentShader:Cs.meshphysical_frag};var Ts={r:0,b:0,g:0},Es=new yn,ec=new Cn;ec.set(-1,0,0,0,1,0,0,0,1);function tc(e,t,n,r,i,a){let o=new x(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(Ts,dr(e)),n.buffers.color.setClear(Ts.r,Ts.g,Ts.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new bt(new Si(1,1,1),new cr({name:`BackgroundCubeMaterial`,uniforms:oi(ws.backgroundCube.uniforms),vertexShader:ws.backgroundCube.vertexShader,fragmentShader:ws.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Es.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ec),l.material.toneMapped=_.getTransfer(i.colorSpace)!==g,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new bt(new sr(2,2),new cr({name:`BackgroundMaterial`,uniforms:oi(ws.background.uniforms),vertexShader:ws.background.vertexShader,fragmentShader:ws.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=_.getTransfer(i.colorSpace)!==g,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function nc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function rc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ic(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(Er(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&Er(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&Er(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ac(e){let t=this,n=null,r=0,i=!1,a=!1,o=new he,s=new Cn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var oc=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ar(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Si(5,5,5),i=new cr({name:`CubemapFromEquirect`,uniforms:oi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new bt(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=fr),new lr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},sc=256,cc=3,lc=20,uc=256,dc=16,fc=3,pc=new F,mc=new x,hc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new lr(1,10,null),this._boxMesh=new bt(new Si(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=pc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(mc));let h=new lr(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sc,li(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?sc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=gc(e,!1,!1),n=Math.log2(e)-cc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=vc(),this._integrationMaterial=yc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/dc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-fc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(uc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function gc(e,t,n){return new oc(e,{minFilter:_i,generateMipmaps:t,type:Se,colorSpace:gn,depthBuffer:n})}function _c(e,t,n){return new cr({name:e,uniforms:t,vertexShader:Cs.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function vc(){return _c(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uc}u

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
	`)}function yc(){return _c(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dc}},`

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
	`)}function bc(){return _c(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lc}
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
	`)}function xc(){return _c(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Sc(){return _c(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Cc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new oc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new hc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new hc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function wc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&mr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Tc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){l(e.target)}function l(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function u(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?ct:c)(Math.ceil(o/3)*6,1),l=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];l[n++]=r,l[n++]=i,l[n++]=i,l[n++]=a,l[n++]=a,l[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;l[t++]=n,l[t++]=r,l[t++]=r,l[t++]=i,l[t++]=i,l[t++]=n}}s.version=i;let u=a.get(e);u&&t.remove(u),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&u(e)}else u(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&l(t)}}}}function Ec(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function el(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Sr(`WebGLInfo: Unknown draw mode:`,r)}}}}function tl(e,n,r){let i=new WeakMap,a=new t;return{update:function(t,o,s){let c=t.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=i.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,t=o.morphAttributes.normal!==void 0,r=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),t===!0&&(f=2),r===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>n.maxTextureSize&&(m=Math.ceil(p/n.maxTextureSize),p=n.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new xe(h,p,m,u);g.type=ae,g.needsUpdate=!0;let _=f*4;for(let n=0;n<u;n++){let i=s[n],o=c[n],u=l[n],d=p*m*4*n;for(let n=0;n<i.count;n++){let s=n*_;e===!0&&(a.fromBufferAttribute(i,n),h[d+s+0]=a.x,h[d+s+1]=a.y,h[d+s+2]=a.z,h[d+s+3]=0),t===!0&&(a.fromBufferAttribute(o,n),h[d+s+4]=a.x,h[d+s+5]=a.y,h[d+s+6]=a.z,h[d+s+7]=0),r===!0&&(a.fromBufferAttribute(u,n),h[d+s+8]=a.x,h[d+s+9]=a.y,h[d+s+10]=a.z,h[d+s+11]=u.itemSize===4?a.w:1)}}d={count:u,texture:g,size:new gt(p,m)},i.set(o,d);function v(){g.dispose(),i.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(t.isInstancedMesh===!0&&t.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,t.morphTexture,r);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,r),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function nl(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var rl={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function il(e,t,n,r,i,a){let o=new fi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new rn;u.setAttribute(`position`,new E([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new E([0,2,0,0,2,0],2));let d=new xt({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new bt(u,d),p=new y(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new fi(t,n,{type:Se,depthBuffer:!1,stencilBuffer:!1}),c=new fi(t,n,{type:Se,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ee(t,n),a===!0&&(l.format=ce,l.type=ee)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,g=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},_.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=rl[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var al=new se,ol=new Ee(1,1),sl=new o(1),cl=new xe,ll=new pe,ul=new ar,dl=[],fl=[],pl=new Float32Array(16),ml=new Float32Array(9),hl=new Float32Array(4);function gl(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=dl[i];if(a===void 0&&(a=new Float32Array(i),dl[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function _l(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function vl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function yl(e,t){let n=fl[t];n===void 0&&(n=new Int32Array(t),fl[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function bl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function xl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_l(n,t))return;e.uniform2fv(this.addr,t),vl(n,t)}}function Sl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(_l(n,t))return;e.uniform3fv(this.addr,t),vl(n,t)}}function Cl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_l(n,t))return;e.uniform4fv(this.addr,t),vl(n,t)}}function wl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_l(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),vl(n,t)}else{if(_l(n,r))return;hl.set(r),e.uniformMatrix2fv(this.addr,!1,hl),vl(n,r)}}function Tl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_l(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),vl(n,t)}else{if(_l(n,r))return;ml.set(r),e.uniformMatrix3fv(this.addr,!1,ml),vl(n,r)}}function El(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_l(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),vl(n,t)}else{if(_l(n,r))return;pl.set(r),e.uniformMatrix4fv(this.addr,!1,pl),vl(n,r)}}function eu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function tu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_l(n,t))return;e.uniform2iv(this.addr,t),vl(n,t)}}function nu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_l(n,t))return;e.uniform3iv(this.addr,t),vl(n,t)}}function ru(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_l(n,t))return;e.uniform4iv(this.addr,t),vl(n,t)}}function iu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function au(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_l(n,t))return;e.uniform2uiv(this.addr,t),vl(n,t)}}function ou(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_l(n,t))return;e.uniform3uiv(this.addr,t),vl(n,t)}}function su(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_l(n,t))return;e.uniform4uiv(this.addr,t),vl(n,t)}}function cu(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function lu(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?cu(ol):al,n.setTexture2D(t||a,i)}function uu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ll,i)}function du(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?cu(sl):ul,n.setTextureCube(t||a,i)}function fu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||cl,i)}function pu(e){switch(e){case 5126:return bl;case 35664:return xl;case 35665:return Sl;case 35666:return Cl;case 35674:return wl;case 35675:return Tl;case 35676:return El;case 5124:case 35670:return eu;case 35667:case 35671:return tu;case 35668:case 35672:return nu;case 35669:case 35673:return ru;case 5125:return iu;case 36294:return au;case 36295:return ou;case 36296:return su;case 35678:case 36198:case 36298:case 36306:case 35682:return lu;case 35679:case 36299:case 36307:return uu;case 35680:case 36300:case 36308:case 36293:return du;case 36289:case 36303:case 36311:case 36292:return fu}}function mu(e,t){e.uniform1fv(this.addr,t)}function hu(e,t){let n=gl(t,this.size,2);e.uniform2fv(this.addr,n)}function gu(e,t){let n=gl(t,this.size,3);e.uniform3fv(this.addr,n)}function _u(e,t){let n=gl(t,this.size,4);e.uniform4fv(this.addr,n)}function vu(e,t){let n=gl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function yu(e,t){let n=gl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function bu(e,t){let n=gl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function xu(e,t){e.uniform1iv(this.addr,t)}function Su(e,t){e.uniform2iv(this.addr,t)}function Cu(e,t){e.uniform3iv(this.addr,t)}function wu(e,t){e.uniform4iv(this.addr,t)}function Tu(e,t){e.uniform1uiv(this.addr,t)}function Eu(e,t){e.uniform2uiv(this.addr,t)}function ed(e,t){e.uniform3uiv(this.addr,t)}function td(e,t){e.uniform4uiv(this.addr,t)}function nd(e,t,n){let r=this.cache,i=t.length,a=yl(n,i),o;_l(r,a)||(e.uniform1iv(this.addr,a),vl(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?cu(ol):al;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function rd(e,t,n){let r=this.cache,i=t.length,a=yl(n,i);_l(r,a)||(e.uniform1iv(this.addr,a),vl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ll,a[e])}function id(e,t,n){let r=this.cache,i=t.length,a=yl(n,i),o;_l(r,a)||(e.uniform1iv(this.addr,a),vl(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?cu(sl):ul;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ad(e,t,n){let r=this.cache,i=t.length,a=yl(n,i);_l(r,a)||(e.uniform1iv(this.addr,a),vl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||cl,a[e])}function od(e){switch(e){case 5126:return mu;case 35664:return hu;case 35665:return gu;case 35666:return _u;case 35674:return vu;case 35675:return yu;case 35676:return bu;case 5124:case 35670:return xu;case 35667:case 35671:return Su;case 35668:case 35672:return Cu;case 35669:case 35673:return wu;case 5125:return Tu;case 36294:return Eu;case 36295:return ed;case 36296:return td;case 35678:case 36198:case 36298:case 36306:case 35682:return nd;case 35679:case 36299:case 36307:return rd;case 35680:case 36300:case 36308:case 36293:return id;case 36289:case 36303:case 36311:case 36292:return ad}}var sd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pu(t.type)}},cd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=od(t.type)}},ld=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ud=/(\w+)(\])?(\[|\.)?/g;function dd(e,t){e.seq.push(t),e.map[t.id]=t}function fd(e,t,n){let r=e.name,i=r.length;for(ud.lastIndex=0;;){let a=ud.exec(r),o=ud.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){dd(n,l===void 0?new sd(s,e,t):new cd(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ld(s),dd(n,e)),n=e}}}var pd=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);fd(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function md(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var hd=37297,gd=0;function _d(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var vd=new Cn;function yd(e){_._getMatrix(vd,_.workingColorSpace,e);let t=`mat3( ${vd.elements.map(e=>e.toFixed(4))} )`;switch(_.getTransfer(e)){case ei:return[t,`LinearTransferOETF`];case g:return[t,`sRGBTransferOETF`];default:return Er(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function bd(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+_d(e.getShaderSource(t),r)}return i}var xd={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},Sd=new F;function Cd(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function wd(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Td(e){return e!==``}function Ed(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ef(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var tf=/^[ \t]*#include +<([\w\d./]+)>/gm;function nf(e){return e.replace(tf,rf)}function rf(e,t){let n=Cs[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return nf(n)}var af=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function of(e){return e.replace(af,sf)}function sf(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function cf(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var lf={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},uf={302:`ENVMAP_MODE_REFRACTION`},df={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ff(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return lf[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:uf[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:df[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Td).join(`
`),p=Cd(a),m=i.createProgram(),h,g,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Td).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Td).join(`
`)).length>0&&(g+=`
`)):(h=[cf(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Td).join(`
`),g=[cf(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Cs.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=xd[t];return n===void 0?(Er(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Cs.colorspace_pars_fragment,function(e,t){let n=yd(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(_.getLuminanceCoefficients(Sd),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Sd.x.toFixed(4)}, ${Sd.y.toFixed(4)}, ${Sd.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Td).join(`
`)),o=nf(o),o=Ed(o,n),o=ef(o,n),s=nf(s),s=Ed(s,n),s=ef(s,n),o=of(o),s=of(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let y=v+h+o,b=v+g+s,x=md(i,i.VERTEX_SHADER,y),S=md(i,i.FRAGMENT_SHADER,b);i.attachShader(m,x),i.attachShader(m,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,x,S);else{let e=bd(i,x,`vertex`),n=bd(i,S,`fragment`);Sr(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Er(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(x),i.deleteShader(S),w=new pd(i,m),T=wd(i,m)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let ee=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ee===!1&&(ee=i.getProgramParameter(m,hd)),ee},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=gd++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=S,this}var pf=0,mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hf(e),t.set(e,n)),n}},hf=class{constructor(e){this.id=pf++,this.code=e,this.usedTimes=0}};function gf(e,t,n,r,i,a){let o=new Tt,s=new mf,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let v=u.fog,y=m.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=f[i.type],w=r.precision;i.precision!==null&&(w=r.getMaxPrecision(i.precision))!==i.precision&&Er(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,w,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,ee=T===void 0?0:T.length,E=0,D,O,k,A;if(y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3),C){let e=ws[C];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,re=m.isBatchedMesh===!0,ie=!!i.map,M=!!i.matcap,ae=!!S,oe=ae&&S.isPMREMTexture===!0,se=!!i.aoMap,ce=!!i.lightMap,le=!!i.bumpMap&&i.wireframe===!1,N=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,P=me&&!!i.anisotropyMap,F=he&&!!i.clearcoatMap,Se=he&&!!i.clearcoatNormalMap,Ce=he&&!!i.clearcoatRoughnessMap,we=ge&&!!i.diffuseRoughnessMap,Te=ye&&!!i.iridescenceMap,Ee=ye&&!!i.iridescenceThicknessMap,et=be&&!!i.sheenColorMap,tt=be&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,I=xe&&!!i.transmissionMap,at=xe&&!!i.thicknessMap,L=!!i.gradientMap,ot=!!i.alphaMap,st=i.alphaTest>0,R=!!i.alphaHash,ct=!!i.extensions,lt=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=oe?S.isCompressedCubeTexture?S.image[0].mipmaps:S.mipmaps:null,dt={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:w,batching:re,batchingColor:re&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:_.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ie,matcap:M,envMap:ae,envMapMode:ae&&S.mapping,envMapPMREM:oe,envMapMaxLod:oe?ut.length-1:null,envMapSize:oe?ut[0].width:null,aoMap:se,lightMap:ce,bumpMap:le,normalMap:N,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:N&&i.normalMapType===1,normalMapTangentSpace:N&&i.normalMapType===0,packedNormalMap:N&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:P,clearcoat:he,clearcoatMap:F,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:ge,diffuseRoughnessMap:we,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:be,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:xe,transmissionMap:I,thicknessMap:at,gradientMap:L,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ot,alphaTest:st,alphaHash:R,combine:i.combine,mapUv:ie&&p(i.map.channel),aoMapUv:se&&p(i.aoMap.channel),lightMapUv:ce&&p(i.lightMap.channel),bumpMapUv:le&&p(i.bumpMap.channel),normalMapUv:N&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:P&&p(i.anisotropyMap.channel),clearcoatMapUv:F&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:I&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:ot&&p(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(N||me),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!y.attributes.uv&&(ie||ot),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&N===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:ie&&i.map.isVideoTexture===!0&&_.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&_.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||re)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ws[t];n=O.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ff(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function _f(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function vf(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function yf(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function bf(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||vf),r.length>1&&r.sort(t||yf),i.length>1&&i.sort(t||yf)}}}function xf(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new bf,e.set(t,[i])):n>=r.length?(i=new bf,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function Sf(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new F,color:new x};break;case`SpotLight`:n={position:new F,direction:new F,color:new x,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new F,color:new x,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new F,skyColor:new x,groundColor:new x};break;case`RectAreaLight`:n={color:new x,position:new F,halfWidth:new F,halfHeight:new F}}return e[t.id]=n,n}}}function Cf(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var wf=0;function Tf(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ef(e){let t=new Sf,n=Cf(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new F);let i=new F,a=new yn,o=new yn;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Tf);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,ee=null;if(S.shadow&&S.shadow.map&&(ee=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=ee;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=ee,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=ee,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=ee,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=wf++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function ep(e){let t=new Ef(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function tp(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ep(e),t.set(n,[a])):r>=i.length?(a=new ep(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var np=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rp=`uniform sampler2D shadow_pass;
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
}`,ip=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],ap=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],op=new yn,sp=new F,cp=new F;function lp(e,n,r){let i=new ie,a=new gt,s=new gt,c=new t,l=new aa,u=new tn,d={},p=r.maxTextureSize,m={0:1,1:0,2:2},h=new cr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:np,fragmentShader:rp}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let _=new rn;_.setAttribute(`position`,new sa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new bt(_,h),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;this.render=function(t,n,r){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||t.length===0)return;this.type===2&&(Er(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=b!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],d=u.shadow;if(d===void 0){Er(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;a.copy(d.mapSize);let g=d.getFrameExtents();a.multiply(g),s.copy(d.mapSize),(a.x>p||a.y>p)&&(a.x>p&&(s.x=Math.floor(p/g.x),a.x=s.x*g.x,d.mapSize.x=s.x),a.y>p&&(s.y=Math.floor(p/g.y),a.y=s.y*g.y,d.mapSize.y=s.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||h===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(u.isPointLight){Er(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new fi(a.x,a.y,{format:wn,type:Se,minFilter:fr,magFilter:fr,generateMipmaps:!1}),d.map.texture.name=u.name+`.shadowMap`,d.map.depthTexture=new Ee(a.x,a.y,ae),d.map.depthTexture.name=u.name+`.shadowMapDepth`,d.map.depthTexture.format=ne,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f}else u.isPointLight?(d.map=new oc(a.x),d.map.depthTexture=new o(a.x,ri)):(d.map=new fi(a.x,a.y),d.map.depthTexture=new Ee(a.x,a.y,ri)),d.map.depthTexture.name=u.name+`.shadowMap`,d.map.depthTexture.format=ne,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=fr,d.map.depthTexture.magFilter=fr):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==a.x||d.map.height!==a.y)&&d.map.setSize(a.x,a.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();u.isPointLight!==!0&&d.updateMatrices(u,r);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:r.layers;for(let t=0;t<v;t++){let a=d.getCamera(t);if(u.isPointLight){let e=d.camera,n=d.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),sp.setFromMatrixPosition(u.matrixWorld),e.position.copy(sp),cp.copy(e.position),cp.add(ip[t]),e.up.copy(ap[t]),e.lookAt(cp),e.updateMatrixWorld(),n.makeTranslation(-sp.x,-sp.y,-sp.z),op.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(op,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),m.viewport(c)}i=d.getFrustum(t),C(n,r,a,u,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&x(d,r),d.needsUpdate=!1}b=this.type,y.needsUpdate=!1,e.setRenderTarget(l,u,d)};function x(t,r){let i=n.update(v);h.defines.VSM_SAMPLES!==t.blurSamples&&(h.defines.VSM_SAMPLES=t.blurSamples,g.defines.VSM_SAMPLES=t.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),t.mapPass===null?t.mapPass=new fi(a.x,a.y,{format:wn,type:Se}):(t.mapPass.width!==t.map.width||t.mapPass.height!==t.map.height)&&t.mapPass.setSize(t.map.width,t.map.height),h.uniforms.shadow_pass.value=t.map.depthTexture,h.uniforms.resolution.value.set(t.map.width,t.map.height),h.uniforms.radius.value=t.radius,e.setRenderTarget(t.mapPass),e.clear(),e.renderBufferDirect(r,null,i,h,v,null),g.uniforms.shadow_pass.value=t.mapPass.texture,g.uniforms.resolution.value.set(t.map.width,t.map.height),g.uniforms.radius.value=t.radius,e.setRenderTarget(t.map),e.clear(),e.renderBufferDirect(r,null,i,g,v,null)}function S(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,w)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?m[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function C(t,r,a,o,s,c){if(t.visible===!1)return;if(t.layers.test(s)&&(t.isMesh||t.isLine||t.isPoints)&&(t.castShadow||t.receiveShadow&&c===3)&&(!t.frustumCulled||t.intersectsFrustum(i))){t.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,t.matrixWorld);let i=n.update(t),s=t.material;if(Array.isArray(s)){let n=i.groups;for(let l=0,u=n.length;l<u;l++){let u=n[l],d=s[u.materialIndex];if(d&&d.visible){let n=S(t,d,o,c);t.onBeforeShadow(e,t,r,a,i,n,u),e.renderBufferDirect(a,null,i,n,t,u),t.onAfterShadow(e,t,r,a,i,n,u)}}}else if(s.visible){let n=S(t,s,o,c);t.onBeforeShadow(e,t,r,a,i,n,null),e.renderBufferDirect(a,null,i,n,t,null),t.onAfterShadow(e,t,r,a,i,n,null)}}let l=t.children;for(let e=0,t=l.length;e<t;e++)C(l[e],r,a,o,s,c)}function w(e){e.target.removeEventListener(`dispose`,w);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function up(e,n){let r=new function(){let n=!1,r=new t,i=null,a=new t(0,0,0,0);return{setMask:function(t){i!==t&&!n&&(e.colorMask(t,t,t,t),i=t)},setLocked:function(e){n=e},setClear:function(t,n,i,o,s){s===!0&&(t*=o,n*=o,i*=o),r.set(t,n,i,o),a.equals(r)===!1&&(e.clearColor(t,n,i,o),a.copy(r))},reset:function(){n=!1,i=null,a.set(-1,0,0,0)}}},i=new function(){let t=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let t=n.get(`EXT_clip_control`);e?t.clipControlEXT(t.LOWER_LEFT_EXT,t.ZERO_TO_ONE_EXT):t.clipControlEXT(t.LOWER_LEFT_EXT,t.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?N(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(n){i!==n&&!t&&(e.depthMask(n),i=n)},setFunc:function(t){if(r&&(t=na[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){t=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){t=!1,i=null,a=null,o=null,r=!1}}},a=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?N(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},o={},s=new WeakMap,c={},l={},u={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,S=null,C=new x(0,0,0),w=0,T=!1,ee=null,E=null,D=null,O=null,k=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,ne=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),te=ne>=2):(ne=parseFloat(/^WebGL (\d)/.exec(j)[1]),te=ne>=1);let re=null,ie={},M=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new t().fromArray(M),se=new t().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),i.setClear(1),a.setClear(0),N(e.DEPTH_TEST),i.setFunc(3),me(!1),he(1),N(e.CULL_FACE),pe(0);function N(t){c[t]!==!0&&(e.enable(t),c[t]=!0)}function ue(t){c[t]!==!1&&(e.disable(t),c[t]=!1)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)m===!0&&(ue(e.BLEND),m=!1);else if(m===!1&&(N(e.BLEND),m=!0),t!==5){if(t!==h||u!==T){if((g!==100||y!==100)&&(e.blendEquation(e.FUNC_ADD),g=100,y=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Sr(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Sr(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Sr(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Sr(`WebGLState: Invalid blending: `,t)}_=null,v=null,b=null,S=null,C.set(0,0,0),w=0,h=t,T=u}}else a||=n,o||=r,s||=i,(n!==g||a!==y)&&(e.blendEquationSeparate(de[n],de[a]),g=n,y=a),(r!==_||i!==v||o!==b||s!==S)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),_=r,v=i,b=o,S=s),(c.equals(C)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),h=t,T=!1}function me(t){ee!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),ee=t)}function he(t){t===0?ue(e.CULL_FACE):(N(e.CULL_FACE),t!==E&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),E=t}function ge(t,n,r){t?(N(e.POLYGON_OFFSET_FILL),(O!==n||k!==r)&&(O=n,k=r,i.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}return{buffers:{color:r,depth:i,stencil:a},enable:N,disable:ue,bindFramebuffer:function(t,n){return u[t]!==n&&(e.bindFramebuffer(t,n),u[t]=n,t===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=f,i=!1;if(t){(r=d.get(n))===void 0&&(r=[],d.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return p!==t&&(e.useProgram(t),p=t,!0)},setBlending:pe,setMaterial:function(t,n){t.side===2?ue(e.CULL_FACE):N(e.CULL_FACE);let o=t.side===1;n&&(o=!o),me(o),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),i.setFunc(t.depthFunc),i.setTest(t.depthTest),i.setMask(t.depthWrite),r.setMask(t.colorWrite);let s=t.stencilWrite;a.setTest(s),s&&(a.setMask(t.stencilWriteMask),a.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),a.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?N(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:me,setCullFace:he,setLineWidth:function(t){t!==D&&(te&&e.lineWidth(t),D=t)},setPolygonOffset:ge,setScissorTest:function(t){t?N(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+A-1),re!==t&&(e.activeTexture(t),re=t)},bindTexture:function(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+A-1:re);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ie[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){Sr(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){Sr(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){Sr(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){Sr(`WebGLState:`,e)}},pixelStorei:function(t,n){l[t]!==n&&(e.pixelStorei(t,n),l[t]=n)},getParameter:function(t){return l[t]===void 0?e.getParameter(t):l[t]},updateUBOMapping:function(t,n){let r=s.get(n);r===void 0&&(r=new WeakMap,s.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=s.get(n).get(t);o[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),o[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){Sr(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){Sr(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){Sr(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){Sr(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Sr(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Sr(`WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),i.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},l={},re=null,ie={},u={},o={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,S=null,C=new x(0,0,0),w=0,T=!1,ee=null,E=null,D=null,O=null,k=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),r.reset(),i.reset(),a.reset()}}}function dp(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,u=new WeakMap,d=new Set,p,m=new WeakMap,h=new Set,g=new FinalizationRegistry(e=>h.delete(e)),v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function y(e,t){return v?new OffscreenCanvas(e,t):wt(`canvas`)}function b(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=y(n,a));let o=t?y(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Er(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Er(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function x(e){return e.generateMipmaps}function S(t){e.generateMipmap(t)}function C(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];Er(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||Er(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ei:_.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function T(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Er(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ee(e,t){return x(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function E(e){let t=new WeakRef(e);r.get(e).__ref=t,h.add(t),g.register(e,t,t)}function D(e){let t=r.get(e).__ref;t!==void 0&&(h.delete(t),g.unregister(t))}function O(e){A(e.target)}function k(e){te(e.target)}function A(e){e.removeEventListener(`dispose`,O),D(e),ne(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function te(e){e.removeEventListener(`dispose`,k),D(e),re(e)}function ne(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=m.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&m.delete(n)}r.remove(e)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=m.get(i);delete a[n.__cacheKey],o.memory.textures--}function re(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&A(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ie=0;function M(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)Er(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Er(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let se={[nn]:e.REPEAT,[at]:e.CLAMP_TO_EDGE,[nt]:e.MIRRORED_REPEAT},le={[f]:e.NEAREST,[I]:e.NEAREST_MIPMAP_NEAREST,[wi]:e.NEAREST_MIPMAP_LINEAR,[fr]:e.LINEAR,[un]:e.LINEAR_MIPMAP_NEAREST,[_i]:e.LINEAR_MIPMAP_LINEAR},N={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&Er(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,se[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,N[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,O),E(n));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let s=M(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=fe(n.start,r.width,4),c=fe(t.start,r.width,4);n.start<=i+1&&a===c&&fe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function me(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=de(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=_.getPrimaries(_.workingColorSpace),r=o.colorSpace===``?null:_.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=b(o.image,!1,i.maxTextureSize);t=F(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=w(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ue(c,o);let h,g=o.mipmaps,v=o.isVideoTexture!==!0,y=f.__version===void 0||l===!0,C=u.dataReady,E=ee(o,t);if(o.isDepthTexture)m=T(o.format===ce,o.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],v?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),C&&pe(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(v){if(C){if(o.layerUpdates.size>0){let t=on(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else Er(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?C&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?v?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?Er(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?C&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),C){if(o.layerUpdates.size>0){let i=on(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),C&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=Se(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],v?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(v){if(y){let r=Se(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}C&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);x(o)&&o.mipmapsAutoUpdate===!0&&S(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,o,s){if(o.image.length!==6)return;let c=de(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=_.getPrimaries(_.workingColorSpace),r=o.colorSpace===``?null:_.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=b(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=F(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),v=a.convert(o.type),y=w(o.internalFormat,g,v,o.normalized,o.colorSpace),C=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=ee(o,h),k;if(ue(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(y=T(o.format===ce,o.type),E){if(C)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h.width,h.height,0,g,v,null)}}else if(f){C&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,y,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?C?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,g,v,i.data):g===null?Er(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):C?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,C&&E){k.length>0&&O++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,y,t.width,t.height)}for(let t=0;t<6;t++)if(p){C?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,v,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,m[t].width,m[t].height,0,g,v,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;C?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,g,v,i.data)}}else{C?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,v,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g,v,m[t]);for(let r=0;r<k.length;r++){let i=k[r];C?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,g,v,i.image[t])}}}x(o)&&o.mipmapsAutoUpdate===!0&&S(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ge(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=w(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),P(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,xe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=T(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;P(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=w(o.internalFormat,c,l,o.normalized,o.colorSpace);P(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?oe(i.depthTexture,0):ae(i.depthTexture,0);let u=c.__webglTexture,d=xe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)P(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)P(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ve(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ve(i.__webglFramebuffer[0],t,0):ve(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),_e(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[];function xe(e){return Math.min(i.maxSamples,e.samples)}function P(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function F(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(_.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Er(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Sr(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ie;return e>=i.maxTextures&&Er(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ie+=1,e},this.resetTextureUnits=function(){ie=0},this.getTextureUnits=function(){return ie},this.setTextureUnits=function(e){ie=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=oe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ge(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ye(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,k),E(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&P(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=w(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ge(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ge(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);x(i)?S(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ue(c,a),ge(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),x(a)&&S(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ue(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ge(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ge(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);x(i)?S(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(x(a)&&a.mipmapsAutoUpdate===!0){let t=C(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),S(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(P(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(be.length=0,be.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&be.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=P,this.dispose=function(){for(let e of h){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?te(t):A(t))}h.clear(),d.clear()}}function fp(e,t){return{convert:function(n,r=``){let i,a=_.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var pp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mp=`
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

}`,hp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new st(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cr({vertexShader:pp,fragmentShader:mp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new sr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gp=class extends k{constructor(e,n){super();let r=this,i=null,a=1,o=null,s=`local-floor`,c=1,l=null,u=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new hp,v={},y=n.getContextAttributes(),b=null,x=null,S=[],C=[],w=new gt,T=null,E=null,D=new h;D.viewport=new t;let O=new h;O.viewport=new t;let k=[D,O],A=new gr,te=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new vr,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new vr,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new vr,S[e]=t),t.getHandSpace()};function re(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){i.removeEventListener(`select`,re),i.removeEventListener(`selectstart`,re),i.removeEventListener(`selectend`,re),i.removeEventListener(`squeeze`,re),i.removeEventListener(`squeezestart`,re),i.removeEventListener(`squeezeend`,re),i.removeEventListener(`end`,ie),i.removeEventListener(`inputsourceschange`,M);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}te=null,j=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,d=null,i=null,x=null,le.stop(),r.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}r.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,r.isPresenting===!0&&Er(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,r.isPresenting===!0&&Er(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(i,n)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(t){if((i=t)!==null){if(b=e.getRenderTarget(),i.addEventListener(`select`,re),i.addEventListener(`selectstart`,re),i.addEventListener(`selectend`,re),i.addEventListener(`squeeze`,re),i.addEventListener(`squeezestart`,re),i.addEventListener(`squeezeend`,re),i.addEventListener(`end`,ie),i.addEventListener(`inputsourceschange`,M),y.xrCompatible!==!0&&await n.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let t=null,r=null,o=null;y.depth&&(o=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,t=y.stencil?ce:ne,r=y.stencil?ee:ri);let s={colorFormat:n.RGBA8,depthFormat:o,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(s),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new fi(f.textureWidth,f.textureHeight,{format:we,type:ot,depthTexture:new Ee(f.textureWidth,f.textureHeight,r,void 0,void 0,void 0,void 0,void 0,void 0,t),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let t={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,n,t),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new fi(p.framebufferWidth,p.framebufferHeight,{format:we,type:ot,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(s),le.setContext(i),le.start(),r.isPresenting=!0,r.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=O.near=D.near=t,A.far=O.far=D.far=n,(te!==A.near||j!==A.far)&&(i.updateRenderState({depthNear:A.near,depthFar:A.far}),te=A.near,j=A.far),A.layers.mask=e.layers.mask|6,D.layers.mask=A.layers.mask&-5,O.layers.mask=A.layers.mask&-3;let r=e.parent,a=A.cameras;ae(A,r);for(let e=0;e<a.length;e++)ae(a[e],r);A.projectionMatrix.copy(D.projectionMatrix),A.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,A,r)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ye*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return c},this.setFoveation=function(e){c=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let se=null,le=new xs;le.setAnimationLoop(function(n,a){if(u=a.getViewerPose(l||o),m=a,u!==null){let n=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let a=!1;n.length!==A.cameras.length&&(A.cameras.length=0,a=!0);for(let r=0;r<n.length;r++){let i=n[r],o=null;if(p!==null)o=p.getViewport(i);else{let t=d.getViewSubImage(f,i);o=t.viewport,r===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let s=k[r];s===void 0&&(s=new h,s.layers.enable(r),s.viewport=new t,k[r]=s),s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.projectionMatrix.fromArray(i.projectionMatrix),s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),s.viewport.set(o.x,o.y,o.width,o.height),r===0&&(A.matrix.copy(s.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),a===!0&&A.cameras.push(s)}let o=i.enabledFeatures;if(o&&o.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&g){d=r.getBinding();let e=d.getDepthInformation(n[0]);e&&e.isValid&&e.texture&&_.init(e,i.renderState)}if(o&&o.includes(`camera-access`)&&g){e.state.unbindTexture(),d=r.getBinding();for(let e=0;e<n.length;e++){let t=n[e].camera;if(t){let e=v[t];e||(e=new st,v[t]=e);let n=d.getCameraImage(t);e.sourceTexture=n}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,a,l||o)}se&&se(n,a),a.detectedPlanes&&r.dispatchEvent({type:`planesdetected`,data:a}),m=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},_p=new yn,vp=new Cn;vp.set(-1,0,0,0,1,0,0,0,1);function yp(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(_p.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(vp),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,dr(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function bp(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Er(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Er(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var xp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Sp=null;function Cp(){return Sp===null&&(Sp=new w(xp,16,16,wn,Se),Sp.name=`DFG_LUT`,Sp.minFilter=fr,Sp.magFilter=fr,Sp.wrapS=at,Sp.wrapT=at,Sp.generateMipmaps=!1,Sp.needsUpdate=!0),Sp}var wp=class{constructor(e={}){let{canvas:n=er(),context:r=null,depth:i=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ot}=e;this.isWebGLRenderer=!0;let m;if(r!==null){if(typeof WebGLRenderingContext<`u`&&r instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=r.getContextAttributes().alpha}else m=o;let h=p,g=new Set([la,bn,oa]),v=new Set([ot,ri,ft,ee,re,pt]),y=new Uint32Array(4),S=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},w=null,T=null,E=[],D=[],O=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,A=!1,te=null,ne=null,j=null,M=null;this._outputColorSpace=b;let ae=0,oe=0,se=null,ce=-1,le=null,N=new t,ue=new t,de=null,fe=new x(0),pe=0,me=n.width,he=n.height,ge=1,_e=null,ve=null,ye=new t(0,0,me,he),be=new t(0,0,me,he),xe=!1,P=new ie,Ce=new mt,we=!1,Te=!1,Ee=new yn,et=new F,tt=new t,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function it(){return se===null?ge:1}let I=r;function at(e,t){return n.getContext(e,t)}let L,st,R,ct,lt,ut,dt,z,B,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,V,Et,en;try{let e={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in n&&n.setAttribute(`data-engine`,`three.js r187`),n.addEventListener(`webglcontextlost`,rn,!1),n.addEventListener(`webglcontextrestored`,an,!1),n.addEventListener(`webglcontextcreationerror`,on,!1),I===null){let t=`webgl2`;if((I=at(t,e))===null)throw at(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}tn()}catch(e){throw n.removeEventListener(`webglcontextlost`,rn,!1),n.removeEventListener(`webglcontextrestored`,an,!1),n.removeEventListener(`webglcontextcreationerror`,on,!1),Sr(`WebGLRenderer: `+e.message),e}function tn(){L=new wc(I),L.init(),V=new fp(I,L),st=new ic(I,L,e,V),R=new up(I,L),st.reversedDepthBuffer&&f&&R.buffers.depth.setReversed(!0),ne=I.createFramebuffer(),j=I.createFramebuffer(),M=I.createFramebuffer(),ct=new el(I),lt=new _f,ut=new dp(I,L,R,lt,st,V,ct),dt=new Cc(k),z=new Ss(I),Et=new nc(I,z),B=new Tc(I,z,ct,Et),ht=new nl(I,B,z,Et,ct),Ct=new tl(I,st,ut),bt=new ac(lt),gt=new gf(k,dt,L,st,Et,bt),_t=new yp(k,lt),vt=new xf,yt=new tp(L),St=new tc(k,dt,R,ht,m,c),xt=new lp(k,ht,st),en=new bp(I,ct,st,R),wt=new rc(I,L,ct),Tt=new Ec(I,L,ct),ct.programs=gt.programs,k.capabilities=st,k.extensions=L,k.properties=lt,k.renderLists=vt,k.shadowMap=xt,k.state=R,k.info=ct}h!==1009&&(O=new il(h,n.width,n.height,s,i,a));let nn=new gp(k,I);this.xr=nn,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=L.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=L.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&(ge=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,t,r=!0){nn.isPresenting?Er(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,he=t,n.width=Math.floor(e*ge),n.height=Math.floor(t*ge),r===!0&&(n.style.width=e+`px`,n.style.height=t+`px`),O!==null&&O.setSize(n.width,n.height),this.setViewport(0,0,e,t))},this.getDrawingBufferSize=function(e){return e.set(me*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,t,r){me=e,he=t,ge=r,n.width=Math.floor(e*r),n.height=Math.floor(t*r),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(h===1009)Sr(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Er(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}O.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(N)},this.getViewport=function(e){return e.copy(ye)},this.setViewport=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),R.viewport(N.copy(ye).multiplyScalar(it()).round())},this.getScissor=function(e){return e.copy(be)},this.setScissor=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),R.scissor(ue.copy(be).multiplyScalar(it()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(e){R.setScissorTest(xe=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){ve=e},this.getClearColor=function(e){return e.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(se!==null){let t=se.texture.format;e=g.has(t)}if(e){let e=se.texture.type,t=v.has(e),n=St.getClearColor(),r=St.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,I.clearBufferuiv(I.COLOR,0,y)):(S[0]=i,S[1]=a,S[2]=o,S[3]=r,I.clearBufferiv(I.COLOR,0,S))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),te=e},this.dispose=function(){n.removeEventListener(`webglcontextlost`,rn,!1),n.removeEventListener(`webglcontextrestored`,an,!1),n.removeEventListener(`webglcontextcreationerror`,on,!1),St.dispose(),vt.dispose(),yt.dispose(),ut.dispose(),lt.dispose(),dt.dispose(),ht.dispose(),B.dispose(),Et.dispose(),en.dispose(),gt.dispose(),nn.dispose(),nn.removeEventListener(`sessionstart`,ln),nn.removeEventListener(`sessionend`,un),dn.stop()};function rn(e){e.preventDefault(),gi(`WebGLRenderer: Context Lost.`),A=!0}function an(){gi(`WebGLRenderer: Context Restored.`),A=!1;let e=ct.autoReset,t=xt.enabled,n=xt.autoUpdate,r=xt.needsUpdate,i=xt.type;tn(),ct.autoReset=e,xt.enabled=t,xt.autoUpdate=n,xt.needsUpdate=r,xt.type=i}function on(e){Sr(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function sn(e){let t=e.target;t.removeEventListener(`dispose`,sn),function(e){(function(e){let t=lt.get(e).programs;t!==void 0&&(t.forEach(function(e){gt.releaseProgram(e)}),e.isShaderMaterial&&gt.releaseShaderCache(e))})(e),lt.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=nt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=wn(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=B.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Et.setup(i,r,s,n,c);let h,g=wt;if(c!==null&&(h=z.get(c),(g=Tt).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*it()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*it()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(L.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?z.get(c).bytesPerElement:1,o=lt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function H(e,t,n,r){te!==null&&e.isNodeMaterial&&te.setObject(r,e),we===!0&&bt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,xn(e,t,r),e.side=0,e.needsUpdate=!0,xn(e,t,r),e.side=2):xn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),te!==null&&te.renderStart(e,t,n),T=yt.get(n),T.init(t),D.push(T),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),T.setupLights(),te!==null&&te.updateLights(T.state.lightsArray),Te=this.localClippingEnabled,(we=bt.init(this.clippingPlanes,Te))===!0&&bt.setGlobalState(this.clippingPlanes,t),te!==null&&xt.render(T.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];H(o,n,t,e),r.add(o)}else H(i,n,t,e),r.add(i)}}),T=D.pop(),te!==null&&te.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=lt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}L.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let cn=null;function ln(){dn.stop()}function un(){dn.start()}let dn=new xs;dn.setAnimationLoop(function(e){cn&&cn(e)}),typeof self<`u`&&dn.setContext(self),this.setAnimationLoop=function(e){cn=e,nn.setAnimationLoop(e),e===null?dn.stop():dn.start()},nn.addEventListener(`sessionstart`,ln),nn.addEventListener(`sessionend`,un),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Sr(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(A===!0)return;te!==null&&te.renderStart(e,t);let n=nn.enabled===!0&&nn.isPresenting===!0,r=O!==null&&(se===null||n)&&O.begin(k,se);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),nn.enabled===!0&&nn.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(nn.cameraAutoUpdate===!0&&nn.updateCamera(t),t=nn.getCamera()),e.isScene===!0&&e.onBeforeRender(k,e,t,se),T=yt.get(e,D.length),T.init(t),T.state.textureUnits=ut.getTextureUnits(),D.push(T),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ce.setFromArrayCamera(t):P.setFromProjectionMatrix(Ee,fn,t.reversedDepth),Te=this.localClippingEnabled,we=bt.init(this.clippingPlanes,Te),w=vt.get(e,E.length),w.init(),E.push(w),this.info.render.frame++,nn.enabled===!0&&nn.isPresenting===!0){let e=k.xr.getDepthSensingMesh();e!==null&&pn(e,t,-1/0,k.sortObjects)}pn(e,t,0,k.sortObjects),w.finish(),te!==null&&te.updateLights(T.state.lightsArray),k.sortObjects===!0&&w.sort(_e,ve),(rt=nn.enabled===!1||nn.isPresenting===!1||nn.hasDepthSensing()===!1)&&St.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),we===!0&&bt.beginShadows();let i=T.state.shadowsArray;if(xt.render(i,e,t),we===!0&&bt.endShadows(),(r&&O.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(T.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)mn(n,r,e,i[t]);rt&&St.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];U(w,e,n,n.viewport)}}else r.length>0&&mn(n,r,e,t),rt&&St.render(e),U(w,e,t)}se!==null&&oe===0&&(ut.updateMultisampleRenderTarget(se),ut.updateRenderTargetMipmap(se)),r&&O.end(k),e.isScene===!0&&e.onAfterRender(k,e,t),Et.resetDefaultState(),ce=-1,le=null,D.pop(),D.length>0?(T=D[D.length-1],ut.setTextureUnits(T.state.textureUnits),we===!0&&bt.setGlobalState(k.clippingPlanes,T.state.camera)):T=null,E.pop(),w=E.length>0?E[E.length-1]:null,te!==null&&te.renderEnd()};function pn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)T.pushLight(e),e.castShadow&&T.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ce:P;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&tt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=ht.update(e),a=e.material;a.visible&&w.push(e,i,a,n,tt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ce:P;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ht.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),tt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),tt.copy(e.boundingSphere.center)),tt.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,tt.z,s,t)}}else a.visible&&w.push(e,i,a,n,tt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)pn(i[e],t,n,r)}function U(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;T.setupLightsView(n),we===!0&&bt.setGlobalState(k.clippingPlanes,n),r&&R.viewport(N.copy(r)),i.length>0&&gn(i,t,n),a.length>0&&gn(a,t,n),o.length>0&&gn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function mn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[r.id]===void 0){let e=L.has(`EXT_color_buffer_half_float`)||L.has(`EXT_color_buffer_float`);T.state.transmissionRenderTarget[r.id]=new fi(1,1,{generateMipmaps:!0,type:e?Se:ot,minFilter:_i,samples:Math.max(4,st.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_.workingColorSpace})}let i=T.state.transmissionRenderTarget[r.id],o=r.viewport||N;i.setSize(o.z*k.transmissionResolutionScale,o.w*k.transmissionResolutionScale);let s=k.getRenderTarget(),c=k.getActiveCubeFace(),l=k.getActiveMipmapLevel();k.setRenderTarget(i),k.getClearColor(fe),(pe=k.getClearAlpha())<1&&k.setClearColor(0xffffff,.5),k.clear(),rt&&St.render(n);let u=k.toneMapping;k.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),T.setupLightsView(r),we===!0&&bt.setGlobalState(k.clippingPlanes,r),gn(e,n,r),ut.updateMultisampleRenderTarget(i),ut.updateRenderTargetMipmap(i),L.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_n(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ut.updateMultisampleRenderTarget(i),ut.updateRenderTargetMipmap(i))}k.setRenderTarget(s,c,l),k.setClearColor(fe,pe),d!==void 0&&(r.viewport=d),k.toneMapping=u}function gn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_n(o,t,n,s,l,c)}}function _n(e,t,n,r,i,a){te!==null&&i.isNodeMaterial&&te.setObject(e,i),e.onBeforeRender(k,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(k,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=2):k.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(k,t,n,r,i,a)}function vn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function xn(e,t,n){t.isScene!==!0&&(t=nt);let r=lt.get(e),i=T.state.lights,a=T.state.shadowsArray,o=i.state.version,s=gt.getParameters(e,i.state,a,t,n,T.state.lightProbeGridArray),c=gt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=dt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,sn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Cn(e,s),d}else s.uniforms=gt.getUniforms(e),te!==null&&e.isNodeMaterial&&te.build(e,n,s),e.onBeforeCompile(s,k),d=gt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=bt.uniform),Cn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=vn(T.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Sn(e,t,n,r,i){let a=lt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=xn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function W(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=pd.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Cn(e,t){let n=lt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function wn(e,t,n,r,i){t.isScene!==!0&&(t=nt),ut.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=se===null?k.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:_.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=dt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(h=k.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,v=g===void 0?0:g.length,y=lt.get(r),b=T.state.lights;if(we===!0&&(Te===!0||e!==le)){let t=e===le&&r.id===ce;bt.setState(r,e,t)}let x=!1,S=!1;r.version===y.__version?y.needsLights&&y.lightsStateVersion!==b.state.version||i.isBatchedMesh&&y.batching===!1||!i.isBatchedMesh&&y.batching===!0||i.isBatchedMesh&&y.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&y.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&y.instancing===!1||!i.isInstancedMesh&&y.instancing===!0||i.isSkinnedMesh&&y.skinning===!1||!i.isSkinnedMesh&&y.skinning===!0||i.isInstancedMesh&&y.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&y.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&y.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&y.instancingMorph===!1&&i.morphTexture!==null?x=!0:y.envMap===l?r.fog===!0&&y.fog!==a||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==bt.numPlanes||y.numIntersection!==bt.numIntersection)?x=!0:y.vertexAlphas===u&&y.vertexTangents===d&&y.morphTargets===f&&y.morphNormals===p&&y.morphColors===m&&y.morphTargetsCount===v&&y.numLightProbeGrids===vn(T.state.lightProbeGridArray)?(y.outputColorSpace!==s||y.toneMapping!==h)&&(S=!0):x=!0:x=!0:(x=!0,y.__version=r.version);let w=y.currentProgram;(x===!0||S===!0)&&(w=S===!0?Sn(r,t,i,s,h):xn(r,t,i),te&&r.isNodeMaterial&&te.onUpdateProgram(r,w,y));let ee=!1,E=!1,D=!1,O=w.getUniforms(),A=y.uniforms;if(R.useProgram(w.program)&&(D=E=ee=!0),r.id!==ce&&(ce=r.id,E=!0),ee||le!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(I,`projectionMatrix`,e.projectionMatrix),O.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(I,et.setFromMatrixPosition(e.matrixWorld)),st.logarithmicDepthBuffer&&O.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,D=E=!0)}if(y.needsLights&&(b.state.sunShadowMap.length>0&&O.setValue(I,`sunShadowMap`,b.state.sunShadowMap,ut),b.state.directionalShadowMap.length>0&&O.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,ut),b.state.spotShadowMap.length>0&&O.setValue(I,`spotShadowMap`,b.state.spotShadowMap,ut),b.state.pointShadowMap.length>0&&O.setValue(I,`pointShadowMap`,b.state.pointShadowMap,ut)),i.isSkinnedMesh){O.setOptional(I,i,`bindMatrix`),O.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(I,`boneTexture`,e.boneTexture,ut))}i.isBatchedMesh&&(O.setOptional(I,i,`batchingTexture`),O.setValue(I,`batchingTexture`,i._matricesTexture,ut),O.setOptional(I,i,`batchingIdTexture`),O.setValue(I,`batchingIdTexture`,i._indirectTexture,ut),O.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(I,`batchingColorTexture`,i._colorsTexture,ut));let ne=n.morphAttributes;if((ne.position!==void 0||ne.normal!==void 0||ne.color!==void 0)&&Ct.update(i,n,w),(E||y.receiveShadow!==i.receiveShadow)&&(y.receiveShadow=i.receiveShadow,O.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=Cp()),E){if(O.setValue(I,`toneMappingExposure`,k.toneMappingExposure),y.needsLights&&Tn(A,D),a&&r.fog===!0&&_t.refreshFogUniforms(A,a),_t.refreshMaterialUniforms(A,r,ge,he,T.state.transmissionRenderTarget[e.id]),y.needsLights&&y.numLightProbeGrids>0){let e=C,t=0;for(let n of T.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution}pd.upload(I,W(y),A,ut)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(pd.upload(I,W(y),A,ut),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(I,`center`,i.center),O.setValue(I,`modelViewMatrix`,i.modelViewMatrix),O.setValue(I,`normalMatrix`,i.normalMatrix),O.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];en.update(n,w),en.bind(n,w)}}return w}function Tn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(e,t,n){let r=lt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),lt.get(e.texture).__webglTexture=t,lt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=lt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){se=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=lt.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),N.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,R.viewport(N),R.scissor(ue),R.setScissorTest(de),ce=-1;return}if(o.__webglFramebuffer===void 0)ut.setupRenderTarget(e);else if(o.__hasExternalTextures)ut.rebindTextures(e,lt.get(e.texture).__webglTexture,lt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&lt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ut.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=lt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ut.useMultisampledRTT(e)===!1?lt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,N.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else N.copy(ye).multiplyScalar(ge).floor(),ue.copy(be).multiplyScalar(ge).floor(),de=xe;if(n!==0&&(r=ne),R.bindFramebuffer(I.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(N),R.scissor(ue),R.setScissorTest(de),i){let r=lt.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=lt.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=lt.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}ce=-1};function En(e){let t=lt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=st.textureFormatReadable(e.format),t.__typeReadable=st.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Sr(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=lt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){R.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=En(o);if(u.__formatReadable===!1){Sr(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Sr(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,V.convert(c),V.convert(l),a)}finally{let e=se===null?null:lt.get(se).__webglFramebuffer;R.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=lt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=En(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,V.convert(l),V.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=se===null?null:lt.get(se).__webglFramebuffer;R.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await hn(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ut.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=V.convert(t.format),_=V.convert(t.type),v;t.isData3DTexture?(ut.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ut.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(ut.setTexture2D(t,0),v=I.TEXTURE_2D),R.activeTexture(I.TEXTURE0),R.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(I.UNPACK_ROW_LENGTH),b=R.getParameter(I.UNPACK_IMAGE_HEIGHT),x=R.getParameter(I.UNPACK_SKIP_PIXELS),S=R.getParameter(I.UNPACK_SKIP_ROWS),C=R.getParameter(I.UNPACK_SKIP_IMAGES);R.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(I.UNPACK_SKIP_PIXELS,l),R.pixelStorei(I.UNPACK_SKIP_ROWS,u),R.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=lt.get(e),r=lt.get(t),h=lt.get(n.__renderTarget),g=lt.get(r.__renderTarget);R.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,lt.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,lt.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);R.bindFramebuffer(I.READ_FRAMEBUFFER,null),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||lt.has(e)){let n=lt.get(e),r=lt.get(t);R.bindFramebuffer(I.READ_FRAMEBUFFER,j),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,M);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);R.bindFramebuffer(I.READ_FRAMEBUFFER,null),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(I.UNPACK_ROW_LENGTH,y),R.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(I.UNPACK_SKIP_PIXELS,x),R.pixelStorei(I.UNPACK_SKIP_ROWS,S),R.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){lt.get(e).__webglFramebuffer===void 0&&ut.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ut.setTextureCube(e,0):e.isData3DTexture?ut.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ut.setTexture2DArray(e,0):ut.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){ae=0,oe=0,se=null,R.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_._getDrawingBufferColorSpace(e),t.unpackColorSpace=_._getUnpackColorSpace()}},Tp=e=>`./bilder/symbole/fahrer_${d[e].id}.webp`,Ep=e=>`./bilder/symbole/extra_${e}.webp`,em=(e=`napf`)=>`./bilder/symbole/futter_${e}.webp`,tm=e=>`./bilder/ort_${e}.webp`,nm=e=>Math.max(0,d.findIndex(t=>t.id===e)),rm={cup:`World Cup`,einzel:`Einzelrennen`,zeit:`Zeitfahren`,zwei:`Zu zweit`},im=class{s;d;klang;st;stand;ein;bild=`laden`;art=`cup`;fahrer=0;ort=`dorf`;stufe=0;cup=pa[0];schnell=!1;fahrer2=1;duell=[0,0];lauf=null;constructor(e,t,n,r){this.s=e,this.d=t,this.klang=n,this.st=r,e.beiPause=()=>this.pausiere(!0),e.neuesPowerup=e=>{let t=this.stand.kennt;return!t.includes(e)&&(t.push(e),this.sichere(),!0)},document.addEventListener(`visibilitychange`,()=>{this.klang.ruhe(document.hidden),document.hidden&&this.s.wo===`rennen`&&!this.s.pause&&!this.s.halt&&this.pausiere(!0)})}async lade(){let e=di(`#laden u`),t=t=>{e.style.width=`${Math.round(t*100)}%`};[this.stand,this.ein]=await Promise.all([this.d.spielstand.lade(),this.d.einstellungen.lade()]),this.fahrer=nm(this.stand.letzterFahrer),fo(this.stand,d[this.fahrer].id)||(this.fahrer=0),this.lauf=this.stand.laufenderCup,this.wende(),await Promise.all([`700 40px Poppins`,`600 14px Poppins`,`italic 700 40px Poppins`].map(e=>document.fonts.load(e))),await this.s.ladeRacer(e=>t(e*.55));for(let e of d.map((e,t)=>Tp(t)).concat(em()))new Image().src=e;await this.s.ladeWelt(this.lauf?this.cup.strecken[Math.min(4,this.lauf.plaetze.length)]:`dorf`,e=>t(.55+e*.43)),t(1),this.start(),this.s.starte(),di(`#laden`).classList.add(`weg`),setTimeout(()=>di(`#laden`)?.remove(),700)}sichere(){this.d.spielstand.speichere(this.stand).catch(e=>this.d.fehler.melde(String(e))),this.d.rangliste.melde(`sterne`,co(this.stand)).catch(()=>{})}wende(){let e=this.ein,t=new URLSearchParams(location.search).get(`guete`);this.klang.setzeLaut(e.ton,e.musik),this.s.verfolger.ruhig=this.s.verfolger2.ruhig=e.ruhig,this.st.belegung=e.tasten,this.s.wo!==`rennen`&&(this.s.teilung=e.teilung),document.body.classList.toggle(`ruhig`,e.ruhig),this.st.art=e.touch;let n=t===`hoch`||t===`mittel`||t===`niedrig`?t:e.guete;this.s.autoGuete=n===`auto`,n===`auto`?this.s.wo===`leer`&&matchMedia(`(pointer: coarse)`).matches&&(this.s.guete=`mittel`):this.s.guete!==n&&this.s.setzeGuete(n),this.setzeGas()}setzeGas(e=this.stufe){this.st.autoGas=this.ein.autoGas??(this.st.touch||va[e].autoGas)}get hilfe(){return this.ein.lenkhilfe??va[this.stufe].lenkhilfe}zeige(e,t){this.bild=e,hi.innerHTML=t}fokus(){this.st.touch||di(`.knopf.gold:not([disabled])`,hi)?.focus({preventScroll:!0})}start(){this.klang.spiele(`menue`),this.s.zeigeVorfuehrung(this.fahrer,Math.floor(this.d.uhr.jetzt()%1e9));let e=this.lauf,t=!!e,n=e&&e.plaetze.length>=this.cup.strecken.length;this.zeige(`start`,`<div class="start"><div class="titel"><img class="logo" data-ersatz src="./marke/logo.webp" alt="VETO-RACE"><div class="ersatz"><img src="./bilder/veto-games.webp" alt="VETO-GAMES"><h1>VETO-RACE</h1></div></div>
      <div class="unten"><div class="kapsel">${an(1,1)}<b>${co(this.stand)}</b></div><div class="knoepfe${t?` drei`:``}">${t?`<button class="knopf gold" data-a="weiter">${n?`Zur Siegerehrung`:`Cup fortsetzen<small>Rennen ${e.plaetze.length+1} von ${this.cup.strecken.length}</small>`}</button>`:``}<button class="knopf${t?``:` gold`}" data-a="spielen">Spielen</button><button class="knopf" data-a="powerups">Powerups</button><button class="knopf" data-a="optionen">Einstellungen</button></div><div class="version">Version ${fa}</div></div></div>`),_r(hi),En({weiter:()=>{this.art=`cup`,this.stufe=e.stufe,this.fahrer=nm(e.feld[0]),n?this.siegerehrung():this.cupRennen()},spielen:()=>this.spielart(),powerups:()=>this.powerups(),optionen:()=>this.optionen()}),this.fokus()}spielart(){this.s.wo!==`vorfuehrung`&&this.s.zeigeVorfuehrung(this.fahrer,77);let e=(e,t,n,r)=>`<button class="ort" data-a="${e}"><img src="${tm(t)}" alt=""><b>${ur(n)}${rm[e]}</b><span>${r}</span></button>`;this.zeige(`spielart`,`<div class="mitte"><div class="tafel"><h2>Was möchtest du fahren?</h2><div class="orte ${this.st.touch?`drei`:`vier`}">${e(`cup`,`kueste`,`pokal`,`Fünf Rennen nacheinander, Punkte und ein Pokal`)}${e(`einzel`,`dorf`,`flagge`,`Eine Strecke, sieben Gegner`)}${e(`zeit`,`wald`,`geist`,`Allein gegen deine Bestzeit und deinen Geist`)}${this.st.touch?``:e(`zwei`,`basar`,`zwei`,`Geteiltes Bild an einem Rechner, jeder mit eigenen Tasten`)}</div><div class="fuss einzeln"><button class="knopf" data-a="zurueck">Zurück</button></div></div></div>`);let t=e=>()=>{this.art=e,this.fahrerwahl()};En({cup:t(`cup`),einzel:t(`einzel`),zeit:t(`zeit`),zwei:()=>{this.duell=[0,0],t(`zwei`)()},zurueck:()=>this.start()})}fahrerwahl(e=0){let t=this.art===`zwei`,n=e=>fo(this.stand,d[e].id),r=t=>e===1&&t===this.fahrer;e&&(r(this.fahrer2)||!n(this.fahrer2))&&(this.fahrer2=d.findIndex((e,t)=>n(t)&&!r(t))),this.s.zeigeBuehne(e?this.fahrer2:this.fahrer);let i=e=>n(e)&&!r(e);this.zeige(`fahrer`,`<div class="kopf"><button class="knopf" data-a="zurueck">Zurück</button><h2>${t?`Spieler ${e+1}: `:``}Wähle deinen Racer</h2><span class="platzhalter"></span></div><div class="steck tafel"></div>
      <div class="wahl">${d.map((e,t)=>`<button class="karte${n(t)?``:` zu`}${r(t)?` belegt`:``}" data-i="${t}" aria-label="${e.name}${n(t)?r(t)?`, fährt schon mit Spieler 1`:``:`, noch nicht dabei`}"><img src="${Tp(t)}" alt=""><b>${e.name}</b>${n(t)?``:ur(`schloss`)}</button>`).join(``)}</div>`);let a=e?this.fahrer2:this.fahrer,o=n=>{let o=d[a],s=i(a),c=[[`Tempo`,o.tempo],[`Beschleunigung`,o.beschl],[`Lenkung`,o.lenkung],[`Gewicht`,o.gewicht]];if(di(`.steck`).innerHTML=`<h3>${o.name}</h3><div class="art">${o.art}</div><div class="fz">${o.fahrzeug}</div><p class="satz">${o.satz}</p>${c.map(([e,t])=>`<div class="wert"><span>${e}</span><i><u data-w="${Math.round(12+t*88)}"></u></i></div>`).join(``)}<p class="eigen">${o.eigenart}</p>${s?``:`<p class="hinweis">${ur(`schloss`)}<span>${r(a)?`Fährt schon mit Spieler 1.`:ho(this.stand,o.id)}</span></p>`}<button class="knopf gold" data-a="weiter"${s?``:` disabled`}>${s?`Weiter`:r(a)?`Schon vergeben`:`Noch nicht dabei`}</button>`,En({weiter:()=>{e?(this.fahrer2=a,this.streckenwahl()):(this.fahrer=a,t?this.fahrerwahl(1):(this.stand.letzterFahrer=o.id,this.sichere(),this.streckenwahl()))}},di(`.steck`)),hi.querySelectorAll(`.karte`).forEach((e,t)=>{e.classList.toggle(`an`,t===a),t===a&&e.scrollIntoView({behavior:`smooth`,inline:`center`,block:`nearest`})}),n){let e=this.s.buehne;e.zeige(this.s.karts[a]),e.spiele(Sn.warten,`warten`),s&&e.spaeter(.25,()=>e.karte.bew.mache(`jubel`))}};o(!1),hi.querySelectorAll(`.karte`).forEach(e=>e.addEventListener(`click`,()=>{a=Number(e.dataset.i),o(!0)})),this.blaettern=e=>{a=(a+e+d.length)%d.length,o(!0)},En({zurueck:()=>e?this.fahrerwahl(0):this.spielart()},di(`.kopf`))}blaettern=()=>{};streckenwahl(){let e=this.art===`cup`,t=this.art===`zwei`,n=this.cup,r=this.stand,i=mo(r);this.stufe===2&&!i&&(this.stufe=1),e||t||po(r,this.ort)||(this.ort=n.strecken[0]);let a=(i,a)=>{let o=e||t||po(r,i),s=r.rennen[`${n.id}/${this.stufe}/${i}`],c=r.bestzeiten[`${i}/${this.stufe}`],[,l,u]=/^(\S+) (.+)$/.exec(to[i].name);return`<${e?`div`:`button`} class="ort klein${!e&&i===this.ort?` an`:``}${o?``:` zu`}" data-o="${i}"${o?``:` disabled`}>${e?`<i class="nr">${a+1}</i>`:``}<img src="${tm(i)}" alt="">${o?``:ur(`schloss`)}<b>${l}</b><span>${u??``}</span>${o?this.art===`zeit`?`<span class="leise">${c?mn(c):`Noch keine Zeit`}</span>`:t?``:an(s?.sterne??0):`<span class="leise">Fahr sie zuerst im Cup</span>`}</${e?`div`:`button`}>`};this.s.wo!==`buehne`&&this.s.zeigeBuehne(this.fahrer);let o=r.pokale[`${n.id}/${this.stufe}`];this.zeige(`strecke`,`<div class="mitte"><div class="tafel breit"><h2>${e?`${xr(o)}${n.name}`:this.art===`zeit`?`Zeitfahren: Wähle eine Strecke`:t?`Zu zweit: Wählt eine Strecke`:`Wähle eine Strecke`}</h2>${e?`<p class="unter">${o?`Pokal auf dieser Stufe: ${ha[o]}`:n.satz}</p>`:t?`<p class="unter">Alle Strecken sind offen. Sterne und Freischaltungen gibt es nur allein.</p>`:``}<div class="orte fuenf">${n.strecken.map(a).join(``)}</div><div class="stufen"></div><div class="reihe fuss"><button class="knopf" data-a="zurueck">Zurück</button><button class="knopf gold" data-a="los">${e?`Cup starten`:`Rennen starten`}</button></div></div></div>`);let s=cn(`Stufe`,va.map((e,t)=>({text:e.name,an:t===this.stufe,zu:t===2&&!i,tu:()=>{this.stufe=t}})),()=>this.streckenwahl()),c=document.createElement(`p`);if(c.className=`unter`,c.textContent=va[this.stufe].satz+(i?``:`. „Schwer“ kommt mit einem Pokal auf „Mittel“ dazu.`),di(`.stufen`).append(s,c),t){let e=document.createElement(`div`),t=this.ein,n=document.createElement(`button`);e.className=`zweiwahl`,n.className=`knopf klein`,n.textContent=`Tasten festlegen`,n.addEventListener(`click`,()=>this.tastenwahl()),e.append(cn(`Bild teilen`,[[`Übereinander`,`oben`],[`Nebeneinander`,`neben`]].map(([e,n])=>({text:e,an:t.teilung===n,tu:()=>{t.teilung=n}})),()=>{this.wende(),this.d.einstellungen.speichere(t),this.streckenwahl()}),n),di(`.stufen`).after(e)}e||hi.querySelectorAll(`button[data-o]`).forEach(e=>e.addEventListener(`click`,()=>{this.ort=e.dataset.o,this.streckenwahl()})),En({zurueck:()=>this.fahrerwahl(+!!t),los:()=>{t?this.zuZweit():e?this.lauf?ai(`Neuen Cup beginnen?`,`Der angefangene Cup wird dann nicht fortgesetzt.`,`Neu beginnen`,`Zurück`,()=>this.neuerCup()):this.neuerCup():this.art===`zeit`?this.zeitfahren():this.einzelrennen()}}),this.fokus()}optionen(e=()=>{}){let t=this.ein,n=Ct(`einstellungen`,`<div class="tafel"><h2>Einstellungen</h2><div class="spalten"></div><p class="tasten">Lenken: Pfeile oder A/D · Gas: Pfeil hoch oder W · Bremse: Pfeil runter oder S<br>Springen: Leertaste oder Umschalt · Drift: in der Kurve halten · Powerup: E oder Strg · Rückblick: B · Kamera: C · Zurücksetzen: R · Pause: Esc</p><div class="reihe fuss"><button class="knopf" data-a="hilfe">So fährst du</button><button class="knopf" data-a="powerups">Powerups</button>${this.st.touch?``:`<button class="knopf" data-a="tasten">Tasten für zwei</button>`}<button class="knopf gold" data-a="zu">Fertig</button></div></div>`),r=[`auto`,`hoch`,`mittel`,`niedrig`],i=()=>{this.wende(),this.d.einstellungen.speichere(t),s()},a=(e,n)=>cn(e,[[`Wie Stufe`,null],[`An`,!0],[`Aus`,!1]].map(([e,r])=>({text:e,an:t[n]===r,tu:()=>{t[n]=r}})),i),o=(e,n)=>cn(e,[[`An`,!0],[`Aus`,!1]].map(([e,r])=>({text:e,an:t[n]===r,tu:()=>{t[n]=r}})),i),s=()=>{di(`.spalten`,n).replaceChildren(ci(`Geräusche`,t.ton,e=>{t.ton=e,this.klang.setzeStumm(!1),this.wende(),this.d.einstellungen.speichere(t)}),a(`Lenkhilfe`,`lenkhilfe`),ci(`Musik`,t.musik,e=>{t.musik=e,this.wende(),this.d.einstellungen.speichere(t)}),a(`Auto-Gas`,`autoGas`),cn(`Grafik`,r.map(e=>({text:{auto:`Auto`,hoch:`Hoch`,mittel:`Mittel`,niedrig:`Niedrig`}[e],an:t.guete===e,tu:()=>{t.guete=e}})),i),o(`Auto-Drift`,`autoDrift`),o(`Weniger Bewegung`,`ruhig`),cn(`Lenken am Handy`,[[`Tasten`,`tasten`],[`Schieber`,`schieber`]].map(([e,n])=>({text:e,an:t.touch===n,tu:()=>{t.touch=n}})),i))};s(),En({zu:()=>{n.remove(),e()},hilfe:()=>this.einfuehrung(()=>{}),powerups:()=>this.powerups(),tasten:()=>this.tastenwahl()},n)}powerups(){let e=(e,t,n)=>`<div>${e}<b>${t}</b><span>${n}</span></div>`,t=e=>`<img src="${e}" alt="">`,n=Ct(`powerups`,`<div class="tafel"><h2>Powerups</h2><p class="unter">In jeder Holzkiste steckt eins davon. Wer weiter hinten fährt, bekommt eher die starken.</p><div class="plaettchen">${ia.map(n=>e(t(Ep(n)),ea[n].name,ea[n].satz)).join(``)}</div>
      <h3>Das liegt auf der Strecke</h3><div class="plaettchen">${e(t(`./bilder/symbole/futterkiste.webp`),`Holzkiste`,`Durchfahren und ein zufälliges Powerup bekommen.`)}${e(t(em()),`Futter`,`Jedes Stück macht dich ein wenig schneller, bis zu ${Ta.hoechst} Stück. Ein Treffer kostet bis zu drei.`)}${e(ur(`turbo`),`Turbo-Feld`,`Drüberfahren gibt sofort einen Schub.`)}${e(ur(`schanze`),`Schanze`,`Kurz vor der Kante springen: Kunststück und Schub bei der Landung.`)}</div><div class="fuss einzeln"><button class="knopf gold" data-a="zu">Alles klar</button></div></div>`);En({zu:()=>n.remove()},n),this.fokusIn(n)}tastenwahl(){let e=this.ein,t=Ct(`tastenwahl`,`<div class="tafel"><h2>Tasten für zwei Spieler</h2><p class="unter">Klick auf ein Feld und drück die neue Taste. Eine schon vergebene Taste wird getauscht.</p><div class="spalten"></div><p class="tasten">Reagiert eine Tastatur nicht auf viele Tasten zugleich, hilft ein Controller: Der erste gehört Spieler 2.</p><div class="reihe fuss"><button class="knopf" data-a="vor">Vorgabe</button><button class="knopf gold" data-a="zu">Fertig</button></div></div>`),n=null,r=()=>{this.wende(),this.d.einstellungen.speichere(e)},i=()=>{di(`.spalten`,t).innerHTML=[0,1].map(t=>`<div><h3>Spieler ${t+1}</h3>${bo.map(r=>{let i=n?.wer===t&&n.was===r;return`<div class="feld"><span>${xo[r]}</span><button class="knopf klein${i?` warte`:``}" data-w2="${t}" data-t="${r}">${i?`Taste drücken …`:ns(e.tasten[t][r])}</button></div>`}).join(``)}</div>`).join(``),t.querySelectorAll(`[data-t]`).forEach(e=>e.addEventListener(`click`,()=>{n={wer:Number(e.dataset.w2),was:e.dataset.t},i()}))},a=o=>{if(!t.isConnected)removeEventListener(`keydown`,a,!0);else if(n){if(o.preventDefault(),o.stopImmediatePropagation(),o.code!==`Escape`){if(!wo(o.code))return;To(e.tasten,n.wer,n.was,o.code),r()}n=null,i()}};addEventListener(`keydown`,a,!0),i(),En({vor:()=>{e.tasten=So(),n=null,r(),i()},zu:()=>{removeEventListener(`keydown`,a,!0),t.remove()}},t)}einfuehrung(e){let t=this.st.touch,n=(...e)=>`<div class="tastenbild">${e.map(e=>`<kbd>${e}</kbd>`).join(``)}</div>`,r=e=>`<div class="tastenbild"><i class="tf ${e}"></i></div>`,i=[[`Gas geben`,t?`Du fährst von selbst. Rechts unten ist die Bremse. Drück beim Countdown bei „1“ auf die Drift-Fläche und halte sie: Das gibt einen Startturbo.`:`Pfeil hoch oder W ist Gas, Pfeil runter oder S bremst. Drück Gas erst bei „1“: Das gibt einen Startturbo.`,t?r(`gas`):n(`W`,`↑`)],[`Lenken`,t?`Die beiden Flächen links lenken. In den Einstellungen gibt es auch einen Schieber.`:`Mit A und D oder den Pfeiltasten. Die Lenkhilfe hält dich auf der Strecke.`,t?r(`lenk`):n(`A`,`D`,`←`,`→`)],[`Springen und Driften`,`${t?`Tipp auf die Drift-Fläche`:`Tipp auf die Leertaste`}: Du springst, auch über Häufchen und Pfützen. An einer Schanze wird daraus ein Kunststück. In der Kurve gehalten driftest du, beim Loslassen gibt es Schub.`,t?r(`drift`):n(`Leertaste`)],[`Powerups`,`Fahr durch die Holzkisten. Mit ${t?`der goldenen Fläche`:`E oder Strg`} setzt du ein, was drin war. Futter auf der Strecke macht dich etwas schneller. Alle zwölf Powerups findest du im Startmenü unter „Powerups“.`,`<div class="tastenbild extras">${[`knochen`,`blase`,`wolle`,`roboter`].map(e=>`<img src="${Ep(e)}" alt="">`).join(``)}</div>`]],a=0,o=Ct(`einfuehrung`,`<div class="tafel schmal"></div>`),s=()=>{o.remove(),e()},c=()=>{let[e,t,n]=i[a];di(`.tafel`,o).innerHTML=`<h2>${e}</h2>${n}<p>${t}</p><div class="punkte">${i.map((e,t)=>`<i class="${t===a?`an`:``}"></i>`).join(``)}</div><div class="reihe fuss"><button class="knopf" data-a="weg">Überspringen</button><button class="knopf gold" data-a="weiter">${a<i.length-1?`Weiter`:`Alles klar`}</button></div>`,En({weg:s,weiter:()=>{++a<i.length?c():s()}},o),this.fokusIn(o)};c()}fokusIn(e){this.st.touch||e.querySelector(`.knopf.gold`)?.focus({preventScroll:!0})}async fahre(e,t=!0){this.setzeGas(e.wahl.stufe),this.st.art=this.ein.touch,this.s.teilung=this.ein.teilung,this.zeige(`aufbau`,`<div class="aufbau"><img src="${tm(e.ort)}" alt=""><div class="lade-unten"><small>${e.titel}</small><b>${to[e.ort].name}</b><i><u></u></i></div></div>`);let n=di(`.aufbau u`);n.style.width=`6%`,await new Promise(e=>setTimeout(e,60)),await this.s.ladeWelt(e.ort,e=>{n.style.width=`${Math.round(10+e*85)}%`}),this.klang.spiele(e.ort,!0),await this.s.bereite({ort:e.ort,wahl:e.wahl,best:e.best,geist:e.geist,flug:t&&!this.schnell,nachZiel:e.nach}),this.bild=`rennen`,this.nochmal=()=>void this.fahre(e,!1),this.d.energie.verbrauche(Ea.jeRennen).catch(()=>{}),this.d.haeppchen.melde({art:`rennen_begonnen`,strecke:e.ort,stufe:e.wahl.stufe,spielart:this.art===`zwei`?`einzel`:this.art}).catch(()=>{}),!this.stand.einfuehrungGesehen&&!this.schnell&&this.art!==`zwei`?this.einfuehrung(()=>{this.stand.einfuehrungGesehen=!0,this.sichere(),this.s.los()}):this.s.los()}nochmal=()=>{};saat(){return Math.floor(this.d.uhr.jetzt()*7.31)%1e9}neuerCup(){let e=bi(this.saat()),t=d.map(e=>e.id).filter(e=>e!==d[this.fahrer].id);for(let n=t.length-1;n>0;n--){let r=Math.floor(e()*(n+1));[t[n],t[r]]=[t[r],t[n]]}this.lauf={cup:this.cup.id,stufe:this.stufe,feld:[d[this.fahrer].id,...t.slice(0,7)],plaetze:[],vorsprung:[],saat:this.saat()},this.stand.laufenderCup=this.lauf,this.sichere(),this.cupRennen()}async cupRennen(){let e=this.lauf,t=e.plaetze.length,n=this.cup.strecken[t];this.art=`cup`,this.stufe=e.stufe,this.ort=n,await this.fahre({ort:n,titel:`${this.cup.name} · Rennen ${t+1} von ${this.cup.strecken.length}`,nach:e=>this.ergebnis(e),wahl:{spieler:nm(e.feld[0]),gegner:e.feld.slice(1).map(nm),runden:3,stufe:e.stufe,saat:e.saat+t*101+this.saat()%97,lenkhilfe:this.hilfe,autoDrift:this.ein.autoDrift,gegnerTempo:oo(e),rangSaat:e.saat}})}async einzelrennen(){await this.fahre({ort:this.ort,titel:rm.einzel,nach:e=>this.ergebnis(e),wahl:{spieler:this.fahrer,runden:3,stufe:this.stufe,saat:this.saat(),lenkhilfe:this.hilfe,autoDrift:this.ein.autoDrift}})}async zuZweit(){await this.fahre({ort:this.ort,titel:rm.zwei,nach:e=>this.duellErgebnis(e),wahl:{spieler:this.fahrer,spieler2:this.fahrer2,runden:3,stufe:this.stufe,saat:this.saat(),lenkhilfe:this.hilfe,autoDrift:this.ein.autoDrift}})}async zeitfahren(){let e=`${this.ort}/${this.stufe}`,t=await this.d.geister.lade(e).catch(()=>null);await this.fahre({ort:this.ort,titel:rm.zeit,best:this.stand.bestzeiten[e],geist:t&&t.stand===2&&t.strecke===this.ort?t:null,nach:(e,t)=>this.zeitErgebnis(e,t),wahl:{spieler:this.fahrer,runden:3,stufe:this.stufe,saat:ps,lenkhilfe:this.hilfe,autoDrift:this.ein.autoDrift,allein:!0}})}pausiere(e){let t=this.s;if(t.wo!==`rennen`||e===t.pause||(t.pause=e,document.querySelector(`.pausebox`)?.remove(),this.st.loslassen(),!e))return;this.klang.fahrt(!1,0,0,0,!1);let n=Ct(`pausebox`,`<div class="tafel schmal"><h2>Pause</h2><div class="stapel"><button class="knopf gold" data-a="weiter">Weiterfahren</button>${this.art===`cup`?``:`<button class="knopf" data-a="neu">Neu starten</button>`}<button class="knopf" data-a="power">Powerups</button><button class="knopf" data-a="opt">Einstellungen</button><button class="knopf" data-a="ende">Beenden</button></div></div>`);En({weiter:()=>this.pausiere(!1),neu:()=>this.nochmal(),power:()=>this.powerups(),opt:()=>this.optionen(),ende:()=>ai(`Rennen beenden?`,this.art===`cup`?`Dieses Rennen zählt dann nicht. Den Cup kannst du später an dieser Stelle fortsetzen.`:`Dieses Rennen zählt dann nicht.`,`Beenden`,`Weiterfahren`,()=>this.start())},n),this.fokusIn(n)}zeile(e,t,n,r,i=``){return`<div class="zeile${n?` ich`:``} ${i}"><b>${e}</b><img src="${Tp(t)}" alt=""><span>${d[t].name}</span>${r}</div>`}ergebnis(e){let t=this.art===`cup`,n=e.spieler.platz,r=an(n===1?3:n<=3?2:+(n<=6)),i=()=>e.reihenfolge.map((n,r)=>this.zeile(r+1,e.feld[n.nr],n===e.spieler,`<time>${n.fertig?mn(n.endzeit):`…`}</time>${t?`<em>+${no(r+1)}</em>`:``}`)).join(``);this.zeige(`ergebnis`,`<div class="ergebnis tafel"><h2>${n===1?`Gewonnen!`:n<=3?`Platz ${n}, stark gefahren!`:n<=6?`Platz ${n}, gut gemacht!`:`Platz ${n}, gleich noch einmal?`}</h2><div class="sternreihe">${r}</div><div class="liste">${i()}</div><div class="reihe fuss">${t?n>=7?`<button class="knopf" data-a="noch">Noch einmal</button>`:``:`<button class="knopf" data-a="ende">Beenden</button><button class="knopf" data-a="noch">Noch einmal</button>`}<button class="knopf gold" data-a="weiter">Weiter</button></div></div>`);let a=setInterval(()=>{let t=document.querySelector(`.ergebnis .liste`);if(!t||this.s.rennen!==e)return clearInterval(a);t.innerHTML=i(),e.karts.every(e=>e.fertig)&&clearInterval(a)},700),o=!1,s=()=>{if(o)return{neu:[]};o=!0,clearInterval(a),this.s.fahreZuEnde();let n=this.stand,r=_o(n,this.cup.id,this.stufe,this.ort,e.spieler.platz,e.spieler.endzeit);if(this.d.haeppchen.melde({art:`level_geschafft`,level:this.ort,stufe:this.stufe,sterne:r.sterne,platz:e.spieler.platz}).catch(()=>{}),t){let t=e.reihenfolge[1];this.lauf=so(this.lauf,e.karts.map(e=>e.platz),e.spieler.platz===1?t.endzeit-e.spieler.endzeit:0),n.laufenderCup=this.lauf}return this.sichere(),{neu:r.fahrer}};En({noch:()=>{if(t)this.nochmal();else{let{neu:e}=s();this.neueRacer(e,()=>this.nochmal())}},ende:()=>{let{neu:e}=s();this.neueRacer(e,()=>this.start())},weiter:()=>{let{neu:e}=s();this.neueRacer(e,()=>t?this.zwischenstand():this.streckenwahl())}}),this.fokus()}duellErgebnis(e){let[t,n]=e.leute,r=t.platz<n.platz?0:1;this.duell[r]++;let i=()=>e.reihenfolge.map((t,n)=>this.zeile(n+1,e.feld[t.nr],t.nr<2,`${t.nr<2?`<em>Spieler ${t.nr+1}</em>`:``}<time>${t.fertig?mn(t.endzeit):`…`}</time>`)).join(``);this.zeige(`ergebnis`,`<div class="ergebnis beide tafel"><h2>Spieler ${r+1} ist vorn!</h2><div class="duell">${this.duell[0]} : ${this.duell[1]}<small>Spieler 1 gegen Spieler 2</small></div><div class="liste">${i()}</div><div class="reihe fuss"><button class="knopf" data-a="ende">Beenden</button><button class="knopf" data-a="strecke">Strecken</button><button class="knopf gold" data-a="noch">Noch einmal</button></div></div>`);let a=setInterval(()=>{let t=document.querySelector(`.ergebnis .liste`);if(!t||this.s.rennen!==e)return clearInterval(a);t.innerHTML=i(),e.karts.every(e=>e.fertig)&&clearInterval(a)},700);En({ende:()=>this.start(),strecke:()=>this.streckenwahl(),noch:()=>this.nochmal()}),this.fokus()}zeitErgebnis(e,t){let n=`${this.ort}/${this.stufe}`,r=e.spieler.endzeit,i=this.stand.bestzeiten[n],a=yo(this.stand,this.ort,this.stufe,r);if(this.stand.strecken.includes(this.ort)||this.stand.strecken.push(this.ort),this.sichere(),a){let i={stand:2,strecke:this.ort,stufe:this.stufe,fahrer:d[this.fahrer].id,lenkhilfe:e.wahl.lenkhilfe,autoDrift:!!e.wahl.autoDrift,runden:e.wahl.runden,zeit:r,folge:t.folge};setTimeout(()=>{let t=bs.probe(e.strecke,i,this.fahrer);Math.abs(t-r)<1e-6?this.d.geister.speichere(n,i).catch(()=>{}):this.d.fehler.melde(`Geist weicht ab: ${t} statt ${r}`)},30)}let o=i?a?`${mn(i-r)} schneller als bisher. Dieser Lauf fährt jetzt als Geist mit.`:`Bestzeit: ${mn(i)}. Es fehlen ${mn(r-i)}.`:`Dein erster Lauf auf dieser Stufe. Beim nächsten Mal fährt er als Geist mit.`;this.zeige(`zeitergebnis`,`<div class="ergebnis tafel"><h2>${a?`Neue Bestzeit!`:`Im Ziel`}</h2><div class="grosszeit">${mn(r)}</div><p class="unter">${o}</p><div class="reihe fuss"><button class="knopf" data-a="ende">Beenden</button><button class="knopf" data-a="strecke">Strecken</button><button class="knopf gold" data-a="noch">Noch einmal</button></div></div>`),a&&this.klang.mache(`stern`),En({ende:()=>this.start(),strecke:()=>this.streckenwahl(),noch:()=>void this.zeitfahren()}),this.fokus()}zwischenstand(){let e=this.lauf,t=io(e),n=ao(e),r=e.plaetze.length,i=this.cup.strecken.length,a=e.plaetze[r-1],o=r>1?ao({...e,plaetze:e.plaetze.slice(0,-1)}):null,s=r>=i;this.zeige(`zwischenstand`,`<div class="mitte"><div class="tafel stand"><h2>${s?`Endstand`:`Zwischenstand`}</h2><p class="unter">${this.cup.name} · ${r} von ${i} Rennen</p><div class="liste">${n.map((n,r)=>{let i=o?o.indexOf(n)-r:0;return this.zeile(r+1,nm(e.feld[n]),n===0,`<em class="${i>0?`auf`:i<0?`ab`:``}">${i>0?`▲ ${i}`:i<0?`▼ ${-i}`:``}</em><em>+${no(a[n])}</em><strong>${t[n]}</strong>`)}).join(``)}</div><div class="reihe fuss">${s?``:`<button class="knopf" data-a="ende">Pause machen</button>`}<button class="knopf gold" data-a="weiter">${s?`Zur Siegerehrung`:`Nächstes Rennen`}</button></div></div></div>`),En({ende:()=>this.start(),weiter:()=>{s?this.siegerehrung():this.cupRennen()}}),this.fokus()}siegerehrung(){let e=this.lauf,t=ao(e),n=io(e),r=vo(this.stand,e);this.lauf=null,this.sichere(),this.d.haeppchen.melde({art:`cup_beendet`,cup:e.cup,stufe:e.stufe,rang:r.rang}).catch(()=>{}),this.klang.spiele(`feier`),this.klang.mache(`ziel`),this.s.zeigeEhrung(t.map(t=>nm(e.feld[t])),t.indexOf(0),r.pokal),this.zeige(`ehrung`,`<div class="ergebnis tafel"><h2>${r.pokal?`${xr(r.pokal)}${ha[r.pokal]} im ${this.cup.name}!`:`${this.cup.name} geschafft!`}</h2><p class="unter">${r.pokal?``:`Platz ${r.rang}. `}Für alle gibt es einen vollen Napf.${r.schwerNeu?` Die Stufe „Schwer“ ist jetzt frei.`:``}</p><div class="liste">${t.map((t,r)=>this.zeile(r+1,nm(e.feld[t]),t===0,`<strong>${n[t]}</strong>`)).join(``)}</div><div class="fuss einzeln"><button class="knopf gold" data-a="weiter">Weiter</button></div></div>`),En({weiter:()=>this.neueRacer(r.fahrer,()=>this.start())}),this.fokus()}neueRacer(e,t){let n=e[0];if(!n)return t();let r=nm(n),i=d[r];this.s.zeigeBuehne(r,{weit:innerHeight<480?8.4:7,x:0,y:innerHeight<480?-.2:-.04}),this.s.buehne.spiele(Sn.sieg,`sieg`),this.klang.mache(`runde`),this.zeige(`neu`,`<div class="neu"><span class="marke">Neu dabei</span><h2>${i.name}</h2><p>${i.art} · ${i.fahrzeug}</p><button class="knopf gold" data-a="weiter">Weiter</button></div>`),En({weiter:()=>this.neueRacer(e.slice(1),t)}),this.fokus()}taste(e){if(this.s.wo===`rennen`&&!this.s.pause&&this.s.flug<0&&this.st.belegt(e))return;if(e===`KeyM`&&this.klang.setzeStumm(!this.klang.stumm),this.s.wo===`rennen`&&!document.querySelector(`.einfuehrung`)){let t=[...document.querySelectorAll(`.frage, .einstellungen, .powerups, .tastenwahl`)].pop();if((e===`Escape`||e===`KeyP`)&&this.s.rennen&&!this.s.rennen.alleImZiel){t?t.remove():this.pausiere(!this.s.pause);return}if(e===`KeyC`&&(this.s.verfolger2.nah=this.s.verfolger.nah=1-this.s.verfolger.nah),this.s.flug>=0&&!this.s.pause&&(e===`Enter`||e===`Space`)&&(this.s.flug=99),!this.s.pause)return}else if(this.bild===`fahrer`&&(e===`ArrowLeft`||e===`ArrowRight`))return this.blaettern(e===`ArrowRight`?1:-1);if(e===`Escape`){(hi.lastElementChild?.querySelector(`[data-a="nein"], [data-a="zu"], [data-a="weg"]`)??hi.querySelector(`[data-a="zurueck"]`))?.click();return}let t={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e];if(!t||document.activeElement instanceof HTMLInputElement)return;let n=[...([...hi.children].reverse().find(e=>e.classList.contains(`mitte`))??hi).querySelectorAll(`button:not([disabled])`)].filter(e=>e.offsetParent);n.length&&n[(n.indexOf(document.activeElement)+t+n.length)%n.length].focus()}},am=e=>!!e&&typeof e==`object`&&!Array.isArray(e),om=(e,t,n)=>typeof e==`number`&&Number.isFinite(e)&&e>=t&&e<=n?e:null,sm=(e,t,n)=>{let r=om(e,t,n);return r!==null&&Number.isInteger(r)?r:null},cm=e=>typeof e==`string`&&d.some(t=>t.id===e),lm=e=>typeof e==`string`&&Object.hasOwn(to,e),um=()=>({version:1,rennen:{},pokale:{},bestzeiten:{},fahrer:[],strecken:[],laufenderCup:null,letzterFahrer:`pepa`,einfuehrungGesehen:!1,kennt:[]}),dm=()=>({version:1,ton:.8,musik:.6,guete:`auto`,lenkhilfe:null,autoGas:null,autoDrift:!1,ruhig:!1,touch:`tasten`,tasten:So(),teilung:`oben`}),fm=[e=>({...e,version:1})];function pm(e){if(!am(e))return null;let t=pa.find(t=>t.id===e.cup),n=sm(e.stufe,0,2),r=om(e.saat,0,0xffffffff);if(!t||n===null||r===null||!Array.isArray(e.feld)||e.feld.length!==8||!e.feld.every(cm)||new Set(e.feld).size!==8||!Array.isArray(e.plaetze)||e.plaetze.length>t.strecken.length)return null;for(let t of e.plaetze)if(!Array.isArray(t)||t.length!==8||[...t].sort((e,t)=>e-t).some((e,t)=>e!==t+1))return null;let i=Array.isArray(e.vorsprung)?e.vorsprung:[];return{cup:t.id,stufe:n,feld:e.feld,plaetze:e.plaetze,vorsprung:e.plaetze.map((e,t)=>om(i[t],0,999)??0),saat:r}}function mm(e){let t=um();if(!am(e))return t;let n=e,r=sm(n.version,0,9999)??0;for(;r<1;)n=fm[r](n),r++;if(am(n.rennen))for(let[e,r]of Object.entries(n.rennen)){let[n,i,a]=e.split(`/`);if(!pa.some(e=>e.id===n)||!/^[012]$/.test(i??``)||!lm(a)||!am(r))continue;let o=sm(r.sterne,0,3),s=sm(r.platz,1,8),c=om(r.zeit,1,36e3);o!==null&&s!==null&&c!==null&&(t.rennen[e]={sterne:o,platz:s,zeit:c})}if(am(n.pokale))for(let[e,r]of Object.entries(n.pokale)){let[n,i]=e.split(`/`);pa.some(e=>e.id===n)&&/^[012]$/.test(i??``)&&ma.includes(r)&&(t.pokale[e]=r)}if(am(n.bestzeiten))for(let[e,r]of Object.entries(n.bestzeiten)){let[n,i]=e.split(`/`),a=om(r,1,36e3);lm(n)&&/^[012]$/.test(i??``)&&a!==null&&(t.bestzeiten[e]=a)}return Array.isArray(n.fahrer)&&(t.fahrer=[...new Set(n.fahrer.filter(cm))]),Array.isArray(n.strecken)&&(t.strecken=[...new Set(n.strecken.filter(lm))]),t.laufenderCup=pm(n.laufenderCup),cm(n.letzterFahrer)&&(t.letzterFahrer=n.letzterFahrer),t.einfuehrungGesehen=n.einfuehrungGesehen===!0,Array.isArray(n.kennt)&&(t.kennt=[...new Set(n.kennt.filter(e=>typeof e==`string`&&Object.hasOwn(ea,e)))]),t}function hm(e){let t=dm();if(!am(e))return t;t.ton=om(e.ton,0,1)??t.ton,t.musik=om(e.musik,0,1)??t.musik,[`auto`,`hoch`,`mittel`,`niedrig`].includes(e.guete)&&(t.guete=e.guete);for(let n of[`lenkhilfe`,`autoGas`])typeof e[n]==`boolean`&&(t[n]=e[n]);for(let n of[`autoDrift`,`ruhig`])typeof e[n]==`boolean`&&(t[n]=e[n]);return e.touch===`schieber`&&(t.touch=`schieber`),t.tasten=Eo(e.tasten),e.teilung===`neben`&&(t.teilung=`neben`),t}function gm(e){if(!am(e)||e.stand!==2||!lm(e.strecke)||!cm(e.fahrer))return null;let t=sm(e.stufe,0,2),n=sm(e.runden,1,9),r=om(e.zeit,1,36e3);return t===null||n===null||r===null||!Array.isArray(e.folge)||e.folge.length%2||!e.folge.every(e=>sm(e,0,1e6)!==null)?null:{stand:2,strecke:e.strecke,stufe:t,fahrer:e.fahrer,lenkhilfe:e.lenkhilfe===!0,autoDrift:e.autoDrift===!0,runden:n,zeit:r,folge:e.folge}}var _m=`veto-race.`,vm=()=>{let e=new Map;return{getItem:t=>e.get(t)??null,setItem:(t,n)=>void e.set(t,n)}};function ym(){try{let e=globalThis.localStorage;return e.setItem(_m+`probe`,`1`),e}catch{return vm()}}var bm={hoechstens:50,jePunktMs:36e4},xm=(e,t,n)=>({name:e,von:t,bis:n}),Sm={menue:[xm(`sprung-unterwegs-c`,0,105),xm(`sprung-unterwegs-a`,22.5,110)],dorf:[xm(`snagov-unterwegs-c`,0,110),xm(`snagov-unterwegs-a`,6.96,110),xm(`snagov-aufbruch`,0,67)],bardenas:[xm(`sprung-gefahr-a`,0,57),xm(`sprung-unterwegs-b`,22.5,110),xm(`sprung-gefahr-b`,0,57)],wald:[xm(`drop-gefahr-b`,0,53),xm(`drop-unterwegs-c`,20.57,111)],basar:[xm(`puls-unterwegs-b`,0,106),xm(`puls-unterwegs-c`,0,88)],kueste:[xm(`sprung-aufbruch`,0,79),xm(`puls-aufbruch`,0,75)],feier:[xm(`drop-aufbruch`,3.43,83)]},Cm=class{c=null;aus;motor=null;reifen=null;wind=null;rausch;musik=null;stueck=``;laeuft=``;tempo=1;reihe=new Map;lautTon=.8;lautMusik=.6;stumm=!1;leiter=0;leiterZeit=-9;zuletzt=new Map;wecke(){if(this.c){this.c.state===`suspended`&&this.c.resume();return}let e=this.c=new AudioContext;this.aus=e.createGain(),this.aus.gain.value=this.stumm?0:this.lautTon*.7;let t=e.createDynamicsCompressor();this.aus.connect(t).connect(e.destination),this.rausch=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let n=this.rausch.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;let r=e.createBiquadFilter();r.type=`lowpass`,r.frequency.value=300,r.Q.value=1.2;let i=e.createGain();i.gain.value=0,r.connect(i).connect(this.aus);let a=[`triangle`,`sawtooth`,`sine`].map((t,n)=>{let i=e.createOscillator();i.type=t;let a=e.createGain();return a.gain.value=[.5,.16,.5][n],i.connect(a).connect(r),i.start(),i});this.motor={o:a,g:i,f:r};let o=(t,n,r)=>{let i=e.createBufferSource();i.buffer=this.rausch,i.loop=!0;let a=e.createBiquadFilter();a.type=t,a.frequency.value=n,a.Q.value=r;let o=e.createGain();return o.gain.value=0,i.connect(a).connect(o).connect(this.aus),i.start(),{g:o,f:a}};this.reifen=o(`bandpass`,1500,5),this.wind=o(`lowpass`,500,.6),this.stueck&&this.spiele(this.stueck)}setzeStumm(e){this.stumm=e,this.c&&this.aus.gain.setTargetAtTime(e?0:this.lautTon*.7,this.c.currentTime,.05),this.musik&&(this.musik.volume=this.musikLaut(),this.lautMusik>0&&this.musik.paused&&!this.ruht&&this.musik.play().catch(()=>{}))}musikLaut(){return this.stumm?0:this.lautMusik*.5}ruht=!1;setzeLaut(e,t){this.lautTon=e,this.lautMusik=t,this.setzeStumm(this.stumm)}ruhe(e){this.ruht=e,this.musik&&(e?this.musik.pause():this.musik.play().catch(()=>{}))}spiele(e,t=!1){this.stueck=e,this.c&&(this.laeuft!==e||t)&&(this.laeuft=e,this.tempo=1,this.naechstes())}eile(){this.tempo=1.07,this.musik&&(this.musik.playbackRate=this.tempo)}naechstes(){let e=Sm[this.laeuft];if(!e?.length)return;let t=this.reihe.get(this.laeuft)??Math.floor(Math.random()*e.length),n=e[t%e.length];this.reihe.set(this.laeuft,t+1),this.musik&&this.blendeAus(this.musik);let r=this.musik=new Audio(`./musik/${n.name}.m4a`);r.dataset.n=n.name,r.volume=this.musikLaut(),r.preservesPitch=!1,r.defaultPlaybackRate=r.playbackRate=this.tempo,n.von&&(r.currentTime=n.von);let i=()=>{this.musik===r&&this.naechstes()};r.addEventListener(`timeupdate`,()=>{r.currentTime>=n.bis&&i()}),r.addEventListener(`ended`,i),this.ruht||r.play().catch(()=>{})}blendeAus(e){let t=e.volume,n=0,r=setInterval(()=>{e.volume=Math.max(0,t*(1-++n/12)),n>=12&&(clearInterval(r),e.pause(),e.removeAttribute(`src`),e.load())},50)}fahrt(e,t,n,r,i){if(!this.c||!this.motor)return;let a=this.c.currentTime,o=this.motor,s=52+(t<.34?t/.34:t<.7?.35+(t-.34)/.55:.5+(t-.7)/.6)*62+t*26+(i?26:0);o.o.forEach((e,t)=>e.frequency.setTargetAtTime(s*[1,1.005,.5][t],a,.06)),o.f.frequency.setTargetAtTime(240+t*520+n*220,a,.08),o.g.gain.setTargetAtTime(e?.055+n*.03+t*.02:0,a,.12),this.reifen.g.gain.setTargetAtTime(e&&r?.045:0,a,.05),this.reifen.f.frequency.setTargetAtTime(1150+t*500,a,.1),this.wind.g.gain.setTargetAtTime(e?Math.max(0,t-.5)*.12+(i?.06:0):0,a,.15)}ton(e,t,n,r,i=`sine`,a=0){let o=this.c,s=o.currentTime+a,c=o.createOscillator(),l=o.createGain();c.type=i,c.frequency.setValueAtTime(e,s),c.frequency.exponentialRampToValueAtTime(Math.max(20,t),s+n),l.gain.setValueAtTime(0,s),l.gain.linearRampToValueAtTime(r,s+.012),l.gain.exponentialRampToValueAtTime(8e-4,s+n),c.connect(l).connect(this.aus),c.start(s),c.stop(s+n+.02)}zisch(e,t,n,r,i=1,a=0){let o=this.c,s=o.currentTime+a,c=o.createBufferSource();c.buffer=this.rausch,c.loop=!0;let l=o.createBiquadFilter();l.type=`bandpass`,l.Q.value=i,l.frequency.setValueAtTime(e,s),l.frequency.exponentialRampToValueAtTime(t,s+n);let u=o.createGain();u.gain.setValueAtTime(0,s),u.gain.linearRampToValueAtTime(r,s+.03),u.gain.exponentialRampToValueAtTime(8e-4,s+n),c.connect(l).connect(u).connect(this.aus),c.start(s,Math.random()),c.stop(s+n+.02)}mache(e,t=1){if(!this.c||this.stumm)return;let n=this.c.currentTime;if(n-(this.zuletzt.get(e)??-9)<.05)return;this.zuletzt.set(e,n);let r=(e,n,r,i,a,o)=>this.ton(e,n,r,i*t,a,o),i=(e,n,r,i,a,o)=>this.zisch(e,n,r,i*t,a,o);switch(e){case`turbo`:i(500,3200,.55,.34,.8),r(170,520,.4,.12,`triangle`);break;case`kiste`:r(660,670,.12,.14,`triangle`),r(880,890,.14,.14,`triangle`,.07),r(1175,1180,.22,.14,`triangle`,.14);break;case`futter`:{let e=this.c.currentTime;this.leiter=e-this.leiterZeit<.9?Math.min(7,this.leiter+1):0,this.leiterZeit=e;let t=784*2**([0,2,4,7,9,12,14,16][this.leiter]/12);r(t,t*1.02,.16,.1,`triangle`),r(t*2,t*2,.1,.035,`sine`,.03),i(2600,1500,.05,.12,1.4),i(3100,1700,.04,.09,1.4,.05);break}case`kistenknack`:i(1200,500,.09,.3,.8),i(2400,900,.12,.14,1,.04),[659,880,1175].forEach((e,t)=>r(e,e,.18,.08,`triangle`,.05+t*.06));break;case`turbofeld`:i(500,3800,.35,.24,1.2),r(300,1200,.3,.12,`triangle`),r(600,1800,.24,.05,`triangle`,.05);break;case`treffer`:r(900,160,.75,.16,`triangle`),i(900,200,.3,.22,.7);break;case`huepfer`:r(210,330,.09,.09,`triangle`);break;case`landung`:r(130,60,.18,.28),i(300,120,.16,.2,.8);break;case`rempler`:r(190,80,.13,.26,`triangle`),i(700,260,.1,.16,.8);break;case`zahl`:r(440,440,.2,.18,`triangle`);break;case`los`:r(880,880,.5,.2,`triangle`),r(1320,1320,.5,.1,`triangle`);break;case`werfen`:i(500,1900,.25,.24,1.5);break;case`ablegen`:r(300,110,.2,.2,`sine`),r(240,90,.2,.14,`sine`,.09);break;case`rutschen`:i(1900,600,.6,.18,1.2),r(700,380,.5,.06);break;case`blase`:r(420,980,.3,.12);break;case`blaseweg`:r(1300,2300,.07,.16),i(3e3,5e3,.08,.1);break;case`zoomies`:for(let e=0;e<6;e++)r(520*1.12**e,560*1.12**e,.13,.1,`triangle`,e*.06);break;case`storch`:i(260,420,.18,.2,1,0),i(260,420,.18,.2,1,.33),i(260,420,.18,.2,1,.66);break;case`runde`:r(784,784,.16,.13,`triangle`),r(1047,1047,.3,.13,`triangle`,.13);break;case`ziel`:[523,659,784,1047,1319].forEach((e,t)=>r(e,e,.42,.13,`triangle`,t*.11));break;case`klick`:r(520,430,.05,.1,`triangle`);break;case`los_rad`:r(740,700,.03,.05,`square`);break;case`stufe`:r(620,1e3,.12,.08,`triangle`);break;case`bellen`:for(let[e,t]of[[0,1],[.2,.9]])r(330*t,120*t,.17,.3,`sawtooth`,e),r(165*t,70*t,.2,.34,`triangle`,e),i(900,300,.15,.3,.9,e);i(300,1400,.5,.12,.6,.22);break;case`wolle`:for(let e=0;e<5;e++)r(300+e*70,420+e*70,.08,.1,`triangle`,e*.05);i(1400,500,.35,.1,1.4);break;case`entwirrt`:r(500,1100,.12,.12,`triangle`),i(2200,3400,.1,.1);break;case`dose`:i(4200,2e3,.09,.26,2.5),r(1500,700,.1,.08,`triangle`,.02);for(let e=0;e<5;e++)i(2600,1400,.05,.13,1.4,.16+e*.07);r(784,790,.2,.1,`triangle`,.3),r(988,990,.24,.1,`triangle`,.4);break;case`roboter`:r(180,420,.5,.07,`sawtooth`),i(700,1500,.6,.12,1.5),r(1200,1200,.07,.09,`square`,.1),r(1600,1600,.07,.09,`square`,.22);break;case`warnung`:for(let e=0;e<4;e++)r(e%2?1400:1050,e%2?1400:1050,.09,.1,`square`,e*.13);break;case`platsch`:i(900,260,.28,.26,.7),i(3200,1200,.16,.1,1,.04);break;case`kunst`:r(880,1320,.16,.1,`triangle`),r(1320,1760,.18,.08,`triangle`,.09);break;case`stern`:r(1047,1050,.3,.12,`triangle`),r(1568,1570,.4,.08,`triangle`,.06);break;case`hupe`:r(330,325,.22,.1,`square`)}}};function wm(e,t=!1){e.traverse(e=>{let n=e;if(n.geometry?.dispose(),e.isInstancedMesh&&e.dispose(),t)for(let e of[n.material??[]].flat())for(let t of[...Object.values(e),...Object.values(e.uniforms??{}).map(e=>e.value)])t?.isTexture&&!t.isCubeTexture&&!t.isRenderTargetTexture&&t.dispose()})}var Tm=Math.PI;function Em(t,n){let r=new D;for(let i of[-.52,.52])for(let a of[-.72,.72])for(let o=0;o<t;o++)r.dazu(G(.36,.15,22).rotateX(Tm/2),o%3==1?e(n===1?`#f2b632`:n===2?`#dfe5e8`:`#c97a3d`,.6):j,{x:i+Math.sin(o*2.1+n)*.03,z:a+Math.cos(o*1.7)*.03,y:.15+o*.28});let i=t*.28+.06;for(let e=0;e<6;e++)r.dazu(z(.36,.09,2.6,.02,1),B([`#c98f56`,`#b67c45`,`#d9a468`][e%3]),{x:-.93+e*.372,y:i});return r.dazu(z(.86,.46,.05,.02,1),B(`#8d5c38`),{y:i*.5,z:1.13}).dazu(new sr(.4,.4),U(`#fff`),{y:i*.5,z:1.165},L[[`nr1`,`nr2`,`nr3`][n-1]]),r}function eh(e){let t={farbe:{gold:`#f5b92e`,silber:`#dbe4ea`,bronze:`#c9793c`}[e],rau:.18,metall:.9},n=new D;n.dazu(z(.5,.14,.5,.03),B(`#5a3a22`),{y:.07}).dazu(z(.4,.12,.4,.03),B(`#7a5030`),{y:.2}).dazu(M([[.17,.26],[.1,.32],[.05,.42],[.09,.5],[.26,.62],[.34,.86],[.355,1.06],[.32,1.06],[.29,.86],[.05,.66]],32),t);for(let e of[-1,1])n.dazu(new Te(.17,.035,8,20,Tm).rotateZ(-e*Tm/2),t,{x:e*.33,y:.85});n.dazu(new sr(.26,.26),U(`#fff`),{y:.84,z:.35,rx:-.12},L.pfoteHell);for(let e=0;e<12;e++)n.dazu(P(.075,9,6),U([`#a5623a`,`#e07a3a`,`#7fae45`,`#d9a24a`][e%4],.8),{x:Math.sin(e*2.4)*.2*Math.sqrt(e/12),z:Math.cos(e*2.4)*.2*Math.sqrt(e/12),y:1.08+(1-e/12)*.08});return n}var th=class{welt;ich;gruppe=new _t;fx=new it;plaetze=[];mitte=new F;w;pokal=null;basis;zeit=0;constructor(e,t,n,r,i){this.welt=e,this.ich=n;let a=e.strecke,o=a.punkt(24,0);this.w=o.w,this.mitte.set(o.x,o.y,o.z);let s=new yr(A(`napf`),ut(),t.length);s.castShadow=s.receiveShadow=!0,this.gruppe.add(s);let c=[[0,0,5],[2.75,.2,3],[-2.75,.2,2],[5.5,-.3,0],[-5.5,-.3,0],[5.7,3,0],[-3.3,4.4,0],[3,4.6,0]];t.forEach((e,t)=>{let[n,r,i]=c[t],o=a.punkt(24+r,n),l=Et(),u=i?i*.28+.105:0;if(l.x=o.x,l.z=o.z,l.y=o.y+u,l.w=o.w-n*.05,l.lage.ende=`sieg`,e.zurueck(),e.fzg.stufe(!0,!0),e.gruppe.visible=!0,this.gruppe.add(e.gruppe),this.plaetze.push({k:e,s:l,a:t*.7}),i){let e=Em(i,t+1).netz();e.position.set(o.x,o.y,o.z),e.rotation.y=l.w,this.gruppe.add(e)}let d=a.punkt(24+r+1.75,n*1.02);s.setMatrixAt(t,new yn().compose(new F(d.x,d.y+.32,d.z),new N,new F(1.5,1.5,1.5)))});let l=new D;for(let e of[-10.4,10.4]){let t=a.punkt(25,e);l.dazu(K([t.x,t.y-.4,t.z],[t.x,t.y+6,t.z],.09,8),B(`#e2c08a`))}this.gruppe.add(l.netz(),this.fx.netz);let u=this.plaetze[n].s;this.basis={x:u.x,y:u.y,z:u.z},r&&(this.pokal=eh(r).netz(),this.pokal.castShadow=!0,this.gruppe.add(this.pokal)),i.add(this.gruppe)}schritt(e,t){this.zeit+=e;let n=this.zeit;for(let t of this.plaetze)t.s.lage.ende=`sieg`,t.k.schritt(e,n+t.a,t.s,this.fx,null,!1),Math.random()<e*.3&&t.k.bew.mache(`jubel`);if(Math.random()<e*22){let e=[`#e23b2c`,`#f3b52e`,`#2f7fd6`,`#3aa35a`,`#fff4dc`,`#c65cff`],t=(Math.random()-.5)*18,n=Math.random()*8-1;this.fx.neu({x:this.mitte.x+Math.cos(this.w)*t+Math.sin(this.w)*n,y:this.mitte.y+6+Math.random()*2,z:this.mitte.z-Math.sin(this.w)*t+Math.cos(this.w)*n,vx:Math.random()-.5,vz:Math.random()-.5,schwer:1.1,brems:.7,dauer:4.5,gr:.14,farbe:e[Math.floor(Math.random()*6)],bild:u.kruemel,vdreh:7})}if(this.pokal){let e=W(.8,2,n);this.pokal.visible=e>.01;let t=this.plaetze[this.ich].k.fzg.fahrer.masse.hoehe;this.pokal.position.set(this.basis.x+Math.sin(this.w)*.1,this.basis.y+1.25+t+(1-e)*2.4+Math.sin(n*1.8)*.06,this.basis.z+Math.cos(this.w)*.1),this.pokal.rotation.y=this.w+Math.sin(n*.9)*.6,this.pokal.scale.setScalar(.85*e+.001)}this.fx.schritt(e);let r=this.w+Math.sin(n*.22)*.14,i=t.aspect<1.6?1.6/t.aspect:1,a=(15.4-1.2*W(0,4,n))*i;t.position.set(this.mitte.x+Math.sin(this.w)*3+Math.sin(r)*a,this.mitte.y+3.5,this.mitte.z+Math.cos(this.w)*3+Math.cos(r)*a),t.up.set(0,1,0),t.lookAt(this.mitte.x+Math.sin(this.w)*1,this.mitte.y+1.55,this.mitte.z+Math.cos(this.w)*1),t.fov!==46&&(t.fov=46),t.view={enabled:!0,fullWidth:1e3,fullHeight:1e3,offsetX:-140,offsetY:0,width:1e3,height:1e3},t.updateProjectionMatrix(),this.welt.schritt(n,t,this.mitte)}freigeben(e){for(let e of this.plaetze)this.gruppe.remove(e.k.gruppe);e.remove(this.gruppe),wm(this.gruppe,!0)}},nh=Math.PI,J=T(`#dfe6ea`,.16),rh=T(`#9aa4ab`,.34),ih=T(`#e2b75a`,.2),ah=T(`#c9713f`,.26),oh=T(`#8b8f8e`,.46),sh=U(`#15120f`),ch=U(`#34393e`,.6),lh=U(`#e2cf9e`,.95),uh={farbe:`#6e3d1c`,rau:.62,art:`glatt`},dh=()=>ni()>=.6,fh=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n];function ph(e,t,n=0){let r=new F(...t).normalize(),i=Math.atan2(r.x,r.z),a=-Math.asin(hr.clamp(r.y,-1,1)),o=new yn().makeRotationFromEuler(new lt(a,i,n,`YXZ`)).setPosition(...e),s=(e,t,n=0)=>new F(e,t,n).applyMatrix4(o).toArray();return{o:s,l:(e=0,t=0,r=0,o=0)=>{let[c,l,u]=s(e,t,r);return{x:c,y:l,z:u,rx:a,ry:i,rz:n+o}}}}function mh(e,t,n,r=.014,i=rh){let a=ph(t,n).l,o=t[0]*9+t[1]*7;e.dazu(new _e(r*1.55,r*.5,8,1,!0).rotateX(nh/2),i,a(0,0,r*.25)).dazu(new ue(r*.88,r,r*.9,6,1,!0).rotateX(nh/2),i,a(0,0,r*.6,o)).dazu(new Ti(r*.88,6,nh/2),i,a(0,0,r*1.05,o))}var hh=(e,t,n,r=.014,i=rh)=>{for(let a of t)mh(e,a,n,r,i)},gh=(e,t,n,r=.011,i=rh)=>{e.dazu(new tr([new gt(r,0),new gt(r*.72,r*.5),new gt(1e-4,r*.7)],5).rotateX(nh/2),i,ph(t,n).l())};function _h(e,t,n=.011,r=oh,i=!1){let a=new p(t.map(e=>new F(...e)),i),o=Math.min(70,Math.max(6,Math.round(a.getLength()/(n*1.9)))),s=new ua(a,o*2,n,4,i),c=s.attributes.position,l=new F,u=new F;for(let e=0;e<=o*2;e++){a.getPointAt(e/(o*2),l);let t=e%2?1.15:.7;for(let n=0;n<=4;n++){let r=e*5+n;u.fromBufferAttribute(c,r).sub(l).multiplyScalar(t).add(l),c.setXYZ(r,u.x,u.y,u.z)}}s.computeVertexNormals(),e.dazu(s,r)}function vh(e,t,n,r=0,i=1,a=oh){let o=ph(t,n,r);for(let t of[-1,1]){e.dazu(z(.06*i,.05*i,.007,.004,1),a,o.l(t*.034*i,0,.003));for(let r of[-1,1])gh(e,o.o(t*.042*i,r*.014*i,.007),n,.006*i,J)}e.dazu(new ue(.009*i,.009*i,.058*i,7),a,o.l(0,0,.009))}function yh(e,t,n,r=.035,i=6,a=.007,o=J){let s=new F(...t),c=new F(...n),l=c.clone().sub(s).normalize(),u=new F(0,0,1).cross(l);u.lengthSq()<.01&&u.set(1,0,0).cross(l),u.normalize();let d=l.clone().cross(u),f=[],m=i*7;for(let e=0;e<=m;e++){let t=e/m,n=t*i*nh*2;f.push(s.clone().lerp(c,t).addScaledVector(u,Math.cos(n)*r).addScaledVector(d,Math.sin(n)*r))}e.dazu(new ua(new p(f),m,a,4),o)}function bh(t,n,r,i=.034,a=e(`#e8431f`),o=rh){t.dazu(K(n,r,i*.32,7),J).dazu(K(fh(n,r,.45),r,i*.6,9),o),yh(t,fh(n,r,.1),fh(n,r,.9),i,6,i*.19,a);for(let e of[n,r])t.dazu(H(i*.62,i*.62,i*1.3,9),rh,{x:e[0],y:e[1],z:e[2],rz:nh/2})}var xh=(e,t,n=.007,r=sh)=>{e.dazu(V(t,n,Math.max(8,t.length*4),4),r)};function Sh(e,t,n=.02,r=oh,i=!1){let a=new p(t.map(e=>new F(...e)),i,`catmullrom`,.3),o=Math.max(3,Math.round(a.getLength()/(n*1.35)));for(let t=0;t<o;t++){let i=(t+.5)/o,s=a.getPointAt(i),c=a.getTangentAt(i);e.dazu(new Te(n*.55,n*.15,4,7).scale(.7,1.2,1).rotateY(t%2?nh/2:0).rotateX(nh/2),r,ph(s.toArray(),c.toArray()).l())}}function Ch(e,t,n,r=.034,i=oh){let a=new p(n.map(([e,n])=>new F(t,e,n)),!0,`catmullrom`,.12),o=Math.round(a.getLength()/r);for(let n=0;n<o;n++){let s=a.getPointAt(n/o),c=a.getTangentAt(n/o);e.dazu(new Si(n%2?.02:.012,r*.5,r*.92),n%2?i:ch,{x:t,y:s.y,z:s.z,rx:-Math.atan2(c.y,c.z)})}}function wh(e,t,n,r,i=rh,a=.014){e.dazu(G(n*.88,n*.1,22),i,{x:t[0],y:t[1],z:t[2],ry:nh/2,sz:a/n*5});for(let o=0;o<r;o++){let s=o/r*nh*2;e.dazu(new Si(a,n*.16,n*2.6/r),i,{x:t[0],y:t[1]+Math.cos(s)*n,z:t[2]+Math.sin(s)*n,rx:s})}for(let r=0;r<5;r++){let o=r/5*nh*2;e.dazu(new Si(a,n*.85,n*.2),i,{x:t[0],y:t[1]+Math.cos(o)*n*.44,z:t[2]+Math.sin(o)*n*.44,rx:o})}}function Th(e,t,n,r,i,a=.011,o=lh){for(let s=0;s<i;s++)e.dazu(new Te(r,a,4,11),o,ph(t,n).l(0,0,(s-(i-1)/2)*a*1.8))}var Eh=(e,t,n,r=.04,i=.011,a=lh)=>{e.dazu(V([t,[(t[0]+n[0])/2,(t[1]+n[1])/2-r,(t[2]+n[2])/2],n],i,10,5),a)};function eg(e,t,n,r=-1,i=uh){let a=new p(t.map(e=>new F(...e)),!1,`catmullrom`,.3),o=new F(...n),s=[],c=[];for(let e=0;e<=22;e++){let t=a.getPointAt(e/22),n=a.getTangentAt(e/22).cross(o).normalize().multiplyScalar(.005);for(let[e,r]of[[-1,1],[1,1],[1,-1],[-1,-1]])s.push(t.x+o.x*e+n.x*r,t.y+o.y*e+n.y*r,t.z+o.z*e+n.z*r);if(e)for(let t=0;t<4;t++){let n=(e-1)*4+t,r=(e-1)*4+(t+1)%4;c.push(n,n+4,r,r,n+4,r+4)}}let l=new rn;l.setAttribute(`position`,new E(s,3)),l.setIndex(c);let u=l.toNonIndexed();if(u.computeVertexNormals(),e.dazu(u,i),r>=0){let t=a.getPointAt(r),n=a.getTangentAt(r),i=n.clone().cross(o).normalize(),s=o.length(),c=new yn().makeBasis(o.clone().normalize(),n,i.clone().negate()),l=new lt().setFromRotationMatrix(c,`YXZ`);for(let r of[-1,1])e.dazu(new Si(s*2.7,s*.35,.012),ih,{x:t.x+n.x*r*s*.9,y:t.y+n.y*r*s*.9,z:t.z+n.z*r*s*.9,rx:l.x,ry:l.y,rz:l.z}).dazu(new Si(s*.35,s*2,.012),ih,{x:t.x+o.x*r*1.2,y:t.y+o.y*r*1.2,z:t.z+o.z*r*1.2,rx:l.x,ry:l.y,rz:l.z})}}var tg=(e,t,n)=>{let r=new a,i=e/2,o=t/2,s=Math.min(n,i*.99,o*.99);return r.moveTo(-i+s,-o),r.lineTo(i-s,-o),r.absarc(i-s,-o+s,s,-nh/2,0,!1),r.lineTo(i,o-s),r.absarc(i-s,o-s,s,0,nh/2,!1),r.lineTo(-i+s,o),r.absarc(-i+s,o-s,s,nh/2,nh,!1),r.lineTo(-i,-o+s),r.absarc(-i+s,-o+s,s,nh,nh*1.5,!1),r};function ng(e,t,n=.02,r=1,i=1){let a=new ir(tg(e,t,n),dh()?5:1),o=a.attributes.position,s=a.attributes.uv;for(let n=0;n<o.count;n++)s.setXY(n,o.getX(n)/e*r+.5,o.getY(n)/t*i+.5);return a}function rg(e,t,n,r,i,a,o={}){let s=o.dick??.012,c=o.ecke??.018,l=o.rand??.008,u=ph(t,n,o.rz??0),d=o.grund??rh,f=new dt(tg(r+l*2,i+l*2,c+l),{depth:s,bevelEnabled:dh(),bevelSize:.003,bevelThickness:.003,bevelSegments:1,curveSegments:dh()?5:1}).translate(0,0,-s);if(e.dazu(f,d,u.l()).dazu(ng(r,i,c),o.vorn??{farbe:`#fff`,rau:.45,art:`glatt`},u.l(0,0,.0045),a),o.schrauben&&dh()){let t=r/2-.018,a=i/2-.018;for(let r of[-1,1])for(let i of[-1,1])mh(e,u.o(r*t,i*a,.005),n,.0075,o.schrauben)}}var ig={brand:{vorn:{farbe:`#e6b97c`,rau:.75,holz:1},grund:{farbe:`#b67c48`,rau:.75,holz:1},schrauben:oh,dick:.022,rand:.012},schablone:{vorn:{farbe:`#f0d9ae`,rau:.72,holz:1},grund:{farbe:`#c98f56`,rau:.75,holz:1},schrauben:oh,dick:.022,rand:.012},blech:{vorn:T(`#e4e8e6`,.34),grund:T(`#b9c0c0`,.36),schrauben:J,dick:.008,rand:.006},gruen:{vorn:{farbe:`#fff`,rau:.22,art:`glatt`},grund:rh,schrauben:J,dick:.008,rand:.007},hell:{vorn:{farbe:`#fff`,rau:.36,art:`glatt`},grund:e(`#e9dfc6`,.4),schrauben:null,dick:.004,rand:.004},stoff:{vorn:{farbe:`#fff`,rau:.95,art:`stoff`},grund:U(`#1b4c3f`,.95),schrauben:null,dick:.01,rand:.008}};function ag(e,t,n,r,i,a={}){rg(e,n,r,i,i/3,dn[t],{ecke:.02,...ig[t],...a})}function og(e){let t=e*1.45,n=Math.asin(1/1.45),r=new te(t,dh()?18:8,dh()?4:1,0,nh*2,0,n).rotateX(nh/2).translate(0,0,-t*Math.cos(n)),i=r.attributes.position,a=r.attributes.uv;for(let t=0;t<i.count;t++)a.setXY(t,i.getX(t)/(e*2.04)+.5,i.getY(t)/(e*2.04)+.5);return r}var sg={farbe:`#fffdf2`,rau:.06,art:`glatt`};function cg(e,t,n,r,i,a,o=lh){let s={...i,art:`stoff`};if(e.dazu(z(t,n,r,Math.min(.06,n*.45),3),s,a),!dh())return;let c=t/2+.002,l=r/2+.002,u=.05,d=V([[c-u,0,l],[c,0,l-u],[c,0,-l+u],[c-u,0,-l],[-c+u,0,-l],[-c,0,-l+u],[-c,0,l-u],[-c+u,0,l]],.011,40,5,!0);if(e.dazu(d,o,{...a,y:a.y+n*.08}),!a.rx)for(let i of[-1,1])for(let s of[-1,1])e.dazu(P(.018,7,5),o,{x:(a.x??0)+i*t*.27,y:a.y+n/2,z:a.z+s*r*.27,sy:.4})}function lg(e,t,n,r=.05,i=J){let a=ph(t,n);e.dazu(new ue(r*1.08,r*.8,r*.9,18).rotateX(nh/2),i,a.l(0,0,-r*.45)).dazu(G(r*1.02,r*.11,20),i,a.l()).dazu(new Ti(r,18),{farbe:`#fff`,rau:.12,art:`glatt`},a.l(0,0,.002),L.tacho)}function ug(e,t,n,r=.055,i=J){e.dazu(V([t,[(t[0]+n[0])/2,t[1]+(n[1]-t[1])*.75,(t[2]+n[2])/2+.01],n],.008,8,5),J).dazu(M([[.001,.035],[r*.7,.026],[r,0],[r*.94,-.006]],16),i,{x:n[0],y:n[1],z:n[2],rx:nh/2}).dazu(new Ti(r*.92,16),T(`#eef6fa`,.05),{x:n[0],y:n[1],z:n[2]-.004,ry:nh})}function dg(e,t,n,r=.13){for(let i of[-1,1]){e.dazu(K([i*r,t-.09,n+.05],[i*r,t,n],.009,5),rh).dazu(z(.075,.095,.014,.006,1),rh,{x:i*r,y:t,z:n,rx:-.4});for(let a=-1;a<=1;a++)e.dazu(new Si(.066,.014,.012),j,{x:i*r,y:t+a*.027,z:n-.011-a*.011,rx:-.4})}}function fg(t,n,r,i=`kugel`,a=rh){t.dazu(K(n,r,.012,7),a).dazu(H(.022,.034,.03,9),oh,{x:n[0],y:n[1],z:n[2]}),i===`ball`?mg(t,r,.045):t.dazu(P(.032,11,8),e(`#d8412f`),{x:r[0],y:r[1],z:r[2]})}var pg=(e,t,n,r,i=0)=>{e.dazu(ng(r,r,r*.12),{farbe:`#fff`,rau:.95},ph(t,n,i).l(0,0,.004),L.flicken)};function mg(e,t,n=.05){e.dazu(P(n,14,10),{farbe:`#cfe23c`,rau:.95,art:`stoff`},{x:t[0],y:t[1],z:t[2]});let r=[];for(let e=0;e<24;e++){let t=e/24*nh*2,i=.62*Math.cos(2*t),a=Math.sqrt(1-i*i);r.push(new F(Math.cos(t)*a,i,Math.sin(t)*a).multiplyScalar(n*1.005))}e.dazu(new ua(new p(r,!0),30,n*.055,4,!0),U(`#fffbe8`),{x:t[0],y:t[1],z:t[2],rx:.5})}function hg(e,t,n=[0,0,1],r=.034,i=ih){let a=ph([t[0],t[1]-r*1.6,t[2]],n);e.dazu(G(r*.4,r*.1,10),J,{...ph(t,n).l(),ry:Math.atan2(n[0],n[2])+nh/2}).dazu(H(r,r,.007,16).rotateX(nh/2),i,a.l()).dazu(G(r*.92,.0035,16),i,a.l(0,0,.004)).dazu(new Ti(r*.8,14),i,a.l(0,0,.0045),L.pfote)}function gg(t,n,r,i,a=e(`#d8412f`,.5),o=!0){let s=ph(n,r);t.dazu(new ue(i,i,.034,22,1,!0).rotateX(nh/2),a,s.l()).dazu(new ue(i*.95,i*.95,.034,22,1,!0).rotateX(nh/2),uh,s.l());for(let e of[-1,1])t.dazu(G(i*.98,.005,22),uh,s.l(0,0,e*.017));for(let e=0;e<9;e++){let n=e/9*nh*2+.5,r=s.o(Math.cos(n)*i,Math.sin(n)*i),a=s.o(0,0);gh(t,r,[r[0]-a[0],r[1]-a[1],r[2]-a[2]],.008,J)}o&&hg(t,[n[0],n[1]-i-.008,n[2]],r,i*.34)}function _g(e,t,n=.03,r=ih){e.dazu(P(n,12,9),r,{x:t[0],y:t[1],z:t[2]}).dazu(G(+n,n*.09,14),r,{x:t[0],y:t[1],z:t[2],rx:nh/2}).dazu(new Si(n*1.5,n*.75,n*.22),sh,{x:t[0],y:t[1]-n*.66,z:t[2]}).dazu(G(n*.3,n*.09,9),r,{x:t[0],y:t[1]+n*1.2,z:t[2]})}function vg(e,t,n,r,i=.05,a={farbe:`#fff6e2`,rau:.5,art:`glatt`}){e.dazu(K(t,n,i*.11,5),a);let o=new F(...n).sub(new F(...t)).normalize();for(let s=1;s<7;s++){let c=fh(t,n,s/7.2),l=i*(1.05-s*.1),u=i*.35;for(let t of[-1,1])e.dazu(V([c,[c[0]+r[0]*t*l*.6+o.x*u*.3,c[1]+r[1]*t*l*.6+o.y*u*.3,c[2]+r[2]*t*l*.6+o.z*u*.3],[c[0]+r[0]*t*l+o.x*u,c[1]+r[1]*t*l+o.y*u,c[2]+r[2]*t*l+o.z*u]],i*.07,4,4),a)}e.dazu(P(i*.52,10,8),a,{x:t[0]-o.x*i*.4,y:t[1]-o.y*i*.4,z:t[2]-o.z*i*.4});for(let t of[-1,1])e.dazu(K(n,[n[0]+o.x*i*.7+r[0]*t*i*.7,n[1]+o.y*i*.7+r[1]*t*i*.7,n[2]+o.z*i*.7+r[2]*t*i*.7],i*.13,5),a)}function yg(e,t,n=0,r=1,i=`#9aa0a8`){let a=U(i,.95),o=ph(t,[Math.sin(n),0,Math.cos(n)]);e.dazu(P(.045*r,13,9).scale(.85,.8,1.35),a,o.l(0,.034*r));for(let t of[-1,1])e.dazu(P(.019*r,8,6).scale(1,1,.4),U(`#e8a0a8`,.95),o.l(t*.026*r,.07*r,.02*r)).dazu(P(.006*r,6,4),sh,o.l(t*.017*r,.045*r,.05*r));e.dazu(P(.008*r,6,4),sh,o.l(0,.034*r,.061*r)).dazu(V([o.o(0,.03*r,-.055*r),o.o(.02*r,.02*r,-.1*r),o.o(-.015*r,.03*r,-.15*r)],.005*r,8,4),U(`#e8a0a8`,.95))}function bg(e,t,n=.06,r=`#d23f86`){let i=U(r,.95);e.dazu(P(n*.95,12,9),i,{x:t[0],y:t[1],z:t[2]});for(let r=0;r<8;r++)e.dazu(new Te(n*.97,n*.075,3,14),i,{x:t[0],y:t[1],z:t[2],rx:r*.75,ry:r*1.3})}function xg(e,t,n,r=.016){for(let i=0;i<3;i++){let a=[],o=i*2.09;for(let e=0;e<=10;e++){let i=fh(t,n,e/10),s=e*1.1+o;a.push([i[0]+Math.cos(s)*r*.55,i[1]+Math.sin(s)*r*.55,i[2]+Math.sin(s)*r*.3])}e.dazu(V(a,r*.6,22,5),U([`#f3ead2`,`#3f86c6`,`#e2583a`][i],.95))}for(let i of[t,n])e.dazu(P(r*1.9,9,7),U(`#f3ead2`,.95),{x:i[0],y:i[1],z:i[2]})}var Sg=(e,t,n,r,i,a=0)=>{e.dazu(new sr(r,r),i,ph(t,n,a).l(0,0,.0025),L.spur)};function Cg(e,t,n,r,i=`#5f86a8`){e.dazu(K(t,n,.003,4),U(`#fff4dc`));let a=new rn,o=[],s=[];for(let e=0;e<=6;e++){let i=fh(t,n,.2+e*.135),a=.02*Math.sin(.35+e*.42)*(e%2?1.1:.9);for(let e of[-1,0,1])o.push(i[0]+r[0]*e*a,i[1]+r[1]*e*a+Math.abs(e)*.003,i[2]+r[2]*e*a);if(e)for(let t of[0,1]){let n=(e-1)*3+t;s.push(n,n+3,n+1,n+1,n+3,n+4)}}a.setAttribute(`position`,new E(o,3)),a.setIndex(s),a.computeVertexNormals(),e.dazu(a,U(i,.8))}function wg(t,n,r=.045,i=.1,a=`#d8412f`,o={}){let s={x:n[0],y:n[1],z:n[2],...o};if(t.dazu(H(r,r,i,16),J,s).dazu(new ue(r*1.015,r*1.015,i*.7,16,1,!0),e(a,.45),s),!o.rx&&!o.rz)for(let e of[-1,1])t.dazu(G(r,r*.07,16),J,{...s,y:n[1]+e*i/2,rx:nh/2})}function Tg(e,t,n,r,i,a,o=()=>0){let s=[];for(let c=0;c<i;c++){let l=c/i*nh*2,u=Math.cos(l),d=Math.sin(l),f=1/(Math.abs(u)**+r+Math.abs(d)**+r)**(1/r),p=u*f*e*t,m=d*f*e*n;s.push({p:[p,a+o(a,m),m],n:[Math.sign(u)*Math.abs(u*f)**(r-1)/t,0,Math.sign(d)*Math.abs(d*f)**(r-1)/n]})}return s}function Eg(e,t,n,r,i,a=()=>0){let o=e.filter(([e])=>e*n>Math.abs(i)+.02).map(([e,o])=>[e*t*(1-(Math.abs(i)/(e*n))**+r)**(1/r)*1.012,o-.006+a(o,i),i]);return[...o.slice().reverse(),...o.map(([e,t,n])=>[-e,t,n])]}var Y=Math.PI,e_=T(`#dfe6ea`,.16),t_=T(`#9aa4ab`,.34),n_=U(`#34393e`,.6),r_=U(`#15120f`),i_=T(`#e2b75a`,.2),a_=U(`#a35a30`,.95),o_={farbe:`#fff6cf`,rau:.08,metall:0};function s_(t,n){let r={rz:Y/2},i=e=>{e(1),e(-1)},a=e=>({rz:e>0?-Y/2:Y/2});switch(t){case`mofa`:n.dazu(new Te(.88,.12,ni()<.6?5:9,ni()<.6?14:30),j,{ry:Y/2,sz:3.6}),i(t=>n.dazu(G(.86,.035,26),e(`#f7f1df`,.5),{ry:Y/2,x:t*.36})),n.dazu(H(.77,.77,.5,26),e_,r),n.dazu(H(.24,.24,1,14),e_,r);for(let e=0;e<9;e++)i(t=>{let r=e/9*Y*2;n.dazu(K([t*.4,Math.cos(r)*.2,Math.sin(r)*.2],[t*.27,Math.cos(r+.35)*.76,Math.sin(r+.35)*.76],.018,4),T(`#f4f6f7`,.2))});break;case`skate`:n.dazu(M([[.2,-.46],[.86,-.5],[1,-.34],[1,.34],[.86,.5],[.2,.46]],20),e(`#ffb52e`,.35),r),i(e=>{n.dazu(H(.42,.42,.06,14),e_,{x:e*.48,rz:Y/2}),n.dazu(H(.17,.17,.12,8),n_,{x:e*.52,rz:Y/2})});break;case`schlauch`:n.dazu(M([[.5,-.4],[.72,-.5],[.92,-.44],[1,-.2],[1.005,0],[1,.2],[.92,.44],[.72,.5],[.5,.4]],26),j,r);for(let e=0;e<12;e++){let t=e/12*Y*2;n.dazu(new Si(.66,.05,.09),j,{y:Math.cos(t)*.995,z:Math.sin(t)*.995,rx:t})}i(t=>{n.dazu(M([[.001,.26],[.24,.3],[.4,.22],[.52,.42]],22),e(`#ffd23c`,.3),a(t));for(let e=0;e<4;e++){let r=e/4*Y*2;n.dazu(P(.06,7,5),e_,{x:t*.3,y:Math.cos(r)*.32,z:Math.sin(r)*.32})}});break;case`boller`:n.dazu(H(1,1,.8,26),T(`#6d767c`,.45),r),n.dazu(H(.93,.93,.92,24),B(`#c98f56`),r),i(e=>{for(let t=0;t<3;t++)n.dazu(z(.04,1.72-Math.abs(t-1)*.64,.5,.01,1),B(t===1?`#dba567`:`#cf9559`),{x:e*.47,z:(t-1)*.54});n.dazu(z(.06,.24,1.5,.01,1),B(`#9b6536`),{x:e*.52,rx:.6}),n.dazu(H(.2,.24,.26,12),t_,{x:e*.58,rz:Y/2})});break;case`blume`:n.dazu(M([[.62,-.4],[.9,-.5],[1,-.2],[1,.2],[.9,.5],[.62,.4]],26),U(`#4d4458`,.85),r),i(t=>{n.dazu(M([[.001,.3],[.64,.36]],22),e(`#6b4bb0`,.35),a(t));for(let r=0;r<6;r++){let i=r/6*Y*2;n.dazu(P(.2,10,7),e(`#fff6ea`,.4),{x:t*.38,y:Math.cos(i)*.36,z:Math.sin(i)*.36,sx:.4})}n.dazu(P(.2,12,8),e(`#ffc93a`,.35),{x:t*.42,sx:.6})});break;case`hotrod`:n.dazu(M([[.58,-.46],[.86,-.5],[.97,-.42],[1,-.25],[1,.25],[.97,.42],[.86,.5],[.58,.46]],32),j,r),i(t=>{n.dazu(G(.74,.035,30),e(`#f6efdc`,.5),{ry:Y/2,x:t*.49}),n.dazu(M([[.001,.2],[.2,.22],[.5,.12],[.55,.42],[.62,.48]],26),e_,a(t));for(let r=0;r<5;r++){let i=r/5*Y*2;n.dazu(z(.08,.38,.14,.03,1),e(`#d8412f`,.3),{x:t*.24,y:Math.cos(i)*.32,z:Math.sin(i)*.32,rx:i})}n.dazu(P(.15,10,7),e_,{x:t*.3,sx:.7})});break;case`pram`:n.dazu(new Te(.93,.07,ni()<.6?4:8,ni()<.6?14:32),e(`#f7f3e8`,.6),{ry:Y/2,sz:4.6}),n.dazu(G(.84,.04,30),e_,{ry:Y/2,sz:4});for(let e=0;e<12;e++){let t=e/12*Y*2;n.dazu(K([e%2?.28:-.28,Math.cos(t)*.12,Math.sin(t)*.12],[0,Math.cos(t)*.84,Math.sin(t)*.84],.016,4),e_)}n.dazu(H(.14,.14,.95,12),e_,r),i(t=>n.dazu(P(.15,10,7),e(`#16857f`,.3),{x:t*.46,sx:.6}));break;case`karre`:n.dazu(M([[.5,-.4],[.76,-.5],[.94,-.36],[1,0],[.94,.36],[.76,.5],[.5,.4]],26),j,r);for(let e=0;e<14;e++)i(t=>{let r=(e+(t>0?.5:0))/14*Y*2;n.dazu(new Si(.36,.06,.1),j,{x:t*.2,y:Math.cos(r)*.97,z:Math.sin(r)*.97,rx:r})});i(t=>{n.dazu(M([[.001,.34],[.16,.36],[.3,.2],[.52,.4]],22),e(`#e23b2c`,.35),a(t)),n.dazu(P(.1,8,6),e_,{x:t*.38})})}}function c_(e,t,n,r,i,a,o,s,c=3,l=0){let u=Math.cos(l),d=Math.sin(l),f=a/c,p=(e,i,a,o=0)=>({x:t+e*u+a*d,y:n+i,z:r-e*d+a*u,ry:l+o});e.dazu(z(i,.03,o,.01,1),s[1],p(0,.015,0));for(let t=0;t<c;t++){let n=s[t%s.length],r=f*(t+.5);for(let t of[-1,1])e.dazu(z(.028,f*.8,o,.01,1),n,p(t*i*.5,r,0)),e.dazu(z(i,f*.8,.028,.01,1),n,p(0,r,t*o*.5))}for(let t of[-1,1])for(let n of[-1,1]){e.dazu(z(.05,a,.05,.01,1),s[1],p(t*(i*.5-.035),a/2,n*(o*.5-.035)));for(let r=0;r<c;r++)e.dazu(P(.01,6,4),t_,p(t*(i*.5+.016),f*(r+.5),n*(o*.5-.035)))}}var l_=(e,t,n,r)=>new ue(e,e,t,ni()<.6?7:16,1,!0,n,r).rotateZ(Y/2),u_=(e,t,n,r=.05,i=.014)=>{e.dazu(V([t,[(t[0]+n[0])/2,(t[1]+n[1])/2-r,(t[2]+n[2])/2],n],i,8,5),U(`#e2cf9e`,.95))},d_={mango:()=>({sitz:[.68,-.2],raeder:[{x:.12,z:.78,r:.28,b:.12,lenkt:!0},{x:.12,z:-.62,r:.28,b:.13,lenkt:!1},{x:-.86,z:-.12,r:.22,b:.11,lenkt:!1}],radArt:`mofa`,auspuff:[[.32,.3,-.98]],lenkradFarbe:e(`#22262c`),lenker:!0,aufbau:(t,n,r)=>{let i=e(`#1f8a86`,.24),a=e(`#fff4dc`,.3),o=e(`#f4ead2`,.28),s=.06;t.dazu(V([[0,.86,.5],[s,.6,.38],[s,.42,.16],[s,.4,-.16],[s,.52,-.4],[s,.6,-.55]],.05,26,10),i),t.dazu(z(.17,.2,.46,.08),i,{x:s,y:.47,z:-.04}),t.paar(()=>K([.085,.58,-.46],[.1,.28,-.62],.022),t_,{x:0}),t.dazu(br(.105,.24,14),o,{x:s,y:.63,z:.24,rx:Y/2-.75}).dazu(H(.035,.035,.03,10),e_,{x:s,y:.745,z:.29,rx:.6});for(let e=0;e<5;e++)t.dazu(z(.19,.018,.17,.006,1),T(`#aeb7bc`,.4),{x:s,y:.24+e*.03,z:.06});t.dazu(H(.1,.1,.2,16),t_,{x:s,y:.24,z:-.1,rz:Y/2}).dazu(z(.02,.05,.52,.01,1),n_,{x:.16,y:.27,z:-.36}),t.dazu(K([-.07,.25,-.1],[.24,.25,-.1],.014),e_).dazu(z(.1,.03,.07,.01,1),j,{x:.26,y:.25,z:-.1}),t.dazu(K([.02,.28,.78],[-.05,.92,.47],.024),e_).dazu(K([.22,.28,.78],[.13,.92,.47],.024),e_),t.dazu(l_(.32,.17,.2,2.1),i,{x:.12,y:.28,z:.78}).dazu(l_(.32,.18,-2,2.3),i,{x:.12,y:.28,z:-.62}),t.dazu(M([[.001,-.12],[.07,-.09],[.105,0],[.115,.02],[.095,.03]],20),i,{x:.05,y:.86,z:.62,rx:Y/2}).dazu(og(.1),sg,{x:.05,y:.86,z:.637},L.glas).dazu(G(.103,.011,22),e_,{x:.05,y:.86,z:.64}),t.dazu(wr(.12),U(`#fff`),{x:.05,y:.66,z:.62,rx:-.35},L.nr9).dazu(H(.127,.127,.014,22),i,{x:.05,y:.658,z:.61,rx:Y/2-.35}),t.dazu(z(.32,.1,.52,.05),U(`#7a4326`,.7),{x:.02,y:.62,z:-.26}).dazu(new sr(.16,.16),U(`#fff`),{x:.05,y:.673,z:-.42,rx:-Y/2},L.flicken);for(let e of[-.03,.15])t.dazu(K([e,.6,-.5],[e,.62,-.98],.014),e_);t.dazu(K([-.05,.62,-.96],[.17,.62,-.96],.014),e_),t.dazu(z(.3,.17,.28,.02),U(`#c99a62`,.9),{x:.06,y:.72,z:-.82}).dazu(z(.31,.175,.03,.01,1),U(`#d8412f`),{x:.06,y:.72,z:-.82}).dazu(z(.03,.175,.29,.01,1),U(`#d8412f`),{x:.06,y:.72,z:-.82}),t.dazu(P(.04,10,7),e(`#ff3b2a`,.15),{x:.06,y:.6,z:-.98,sz:.6}),_1(t,.32,.27,-.98,.7,e_);let c=[B(`#d9a566`),B(`#b67c48`),B(`#e3b77c`)];for(let e of[.24,-.4])t.dazu(K([.04,.4,e],[-.62,.36,e],.026),t_);t.dazu(K([-.38,.33,.36],[-.38,.33,-.5],.022),t_).dazu(K([-.66,.24,-.12],[-.86,.22,-.12],.024),t_),c_(t,-.52,.37,-.06,.46,.3,.86,c),t.dazu(z(.4,.08,.4,.04),U(`#3f7fbf`,.95),{x:-.52,y:.44,z:-.24});for(let[n,r,i,a]of[[-.62,.24,.55,`#d8352a`],[-.44,.27,.56,`#e2583a`],[-.53,.12,.57,`#a9c23a`],[-.64,.06,.53,`#d8352a`],[-.4,.1,.54,`#c9d044`],[-.52,.24,.66,`#d8352a`]])t.dazu(P(.085,12,9),e(a,.3),{x:n,y:i,z:r,sy:.92}).dazu(K([n,i+.06,r],[n+.015,i+.11,r],.007,4),B(`#6b4326`));t.dazu(new sr(.5,.19),U(`#fff`),{x:-.768,y:.52,z:-.06,ry:-Y/2},L.pfoteHell),t.dazu(l_(.26,.15,-.9,1.9),o,{x:-.86,y:.22,z:-.12}),t.dazu(M([[.001,-.06],[.05,-.04],[.062,.02]],14),a,{x:-.52,y:.6,z:.41,rx:Y/2}).dazu(og(.056),sg,{x:-.52,y:.6,z:.43},L.glas).dazu(G(.058,.007,16),e_,{x:-.52,y:.6,z:.432}),t.dazu(V([[0,r.y,r.z],[0,.92,.49]],.024,3,8),e_)},wackel:{fuss:[-.72,.62,-.44],bau:t=>{t.dazu(H(.007,.011,.95,5),e_,{y:.47}),t.dazu(si([[0,0],[-.3,.06],[0,.17]],.008,.003,!1),U(`#e2352a`),{y:.76,ry:-Y/2}).dazu(P(.03,8,6),e(`#ffd23c`),{y:.96})}}}),kiki:()=>{let t=[];for(let[e,n]of[[.5,!0],[-.46,!1]])for(let r of[.11,-.11])t.push({x:.45,z:e+r,r:.105,b:.12,lenkt:n},{x:-.45,z:e+r,r:.105,b:.12,lenkt:n});return{sitz:[.52,-.18],raeder:t,radArt:`skate`,auspuff:[[.22,.36,-.78],[-.22,.36,-.78]],lenkradFarbe:e(`#2f9c93`),aufbau:(t,n,r)=>{let i=U(`#a4632f`,.55),a=U(`#6e3d1c`,.6),o=U(`#e9cfa0`,.95),s=e(`#e0402f`,.35),c=e(`#fff4dc`,.45);t.dazu(pr([[.94,.27],[.995,.29],[1,.33],[1,.62]],.45,.72,9,.04,44),i),t.dazu(pr([[.9,.33],[.9,.6]],.45,.72,9,.02,32),o),t.dazu(pr([[1,.595],[1.03,.6],[1.035,.63],[1,.645]],.45,.72,9,.06,40,void 0,!0),i_);let l=1.02,u=(e,t,n,r=!1)=>({x:e,y:.6+Math.cos(l)*t+Math.sin(l)*n,z:-.76-Math.sin(l)*t+Math.cos(l)*n,rx:r?l:-1.02,...r?{ry:Y}:{}});t.dazu(z(.88,.64,.13,.06),i,u(0,.32,0)).dazu(z(.8,.56,.02,.01,1),o,u(0,.32,.066)).dazu(z(.5,.18,.03,.012,1),U(`#d9b27a`,.95),u(0,.18,.08));let d=(e,t)=>e===L.reise1?ng(t*.87,t*.87,t*.435,.87,.87):e===L.reise2?ng(t*.92,t*.58,t*.1,.92,.58):ng(t*.76,t*.76,t*.38,.72,.72),f={farbe:`#fff`,rau:.6,art:`glatt`},p=(e,n,r,i)=>{t.dazu(d(r,i),f,u(e,n,-.068,!0),r)};p(.24,.44,L.reise1,.25),p(-.2,.42,L.reise2,.3),p(.1,.17,L.reise3,.24);for(let e of[-.41,.41])for(let n of[.05,.6])t.dazu(P(.075,10,7),i_,u(e,n,0));for(let e of[-.24,.24])t.dazu(z(.075,.36,.02,.008,1),a,{x:e,y:.46,z:.73}).dazu(z(.1,.09,.03,.012,1),i_,{x:e,y:.55,z:.742});for(let e of[-1,1])for(let n of[-1,1])t.dazu(P(.1,12,8),i_,{x:e*.415,y:.33,z:n*.68,sy:.8});t.dazu(V([[-.13,.5,.73],[-.12,.51,.84],[0,.51,.87],[.12,.51,.84],[.13,.5,.73]],.026,18,8),a),t.dazu(wr(.115),U(`#fff`),{y:.38,z:.74},L.nr10),t.paar(()=>d(L.reise3,.24),f,{x:.463,y:.46,z:.14,ry:Y/2},L.reise3),t.dazu(d(L.reise1,.26),f,{x:.463,y:.45,z:-.24,ry:Y/2},L.reise1).dazu(d(L.reise2,.28),f,{x:-.463,y:.45,z:-.24,ry:-Y/2},L.reise2);for(let n of[-.45,.45])for(let r of[.5,-.46]){t.dazu(z(.17,.035,.42,.012,1),t_,{x:n,y:.185,z:r}).dazu(z(.19,.05,.44,.02,1),c,{x:n,y:.225,z:r}),t.dazu(P(.115,14,9),s,{x:n,y:.28,z:r+.11,sx:.88,sy:.72,sz:1.05}).dazu(z(.185,.13,.24,.05),s,{x:n,y:.29,z:r-.08}).dazu(H(.09,.1,.2,14),s,{x:n,y:.4,z:r-.09}).dazu(H(.1,.1,.045,14),c,{x:n,y:.5,z:r-.09});for(let e=0;e<3;e++)t.dazu(z(.12,.014,.02,.005,1),c,{x:n,y:.37+e*.045-(e?0:.01),z:r+.04-e*.008-(e?.02:0),rx:.5});t.dazu(P(.045,8,6),e(`#2f9c93`,.4),{x:n,y:.15,z:r+.24});for(let e of[.11,-.11])t.dazu(H(.022,.022,.17,7),t_,{x:n,y:.105,z:r+e,rz:Y/2})}cg(t,.6,.12,.5,U(`#2f9c93`),{y:.4,z:-.24}),t.dazu(H(.075,.075,.56,14),U(`#f2c14e`,.95),{y:.64,z:.55,rz:Y/2}).dazu(H(.077,.077,.08,14),U(`#fff4dc`,.95),{x:.14,y:.64,z:.55,rz:Y/2}).dazu(H(.077,.077,.08,14),U(`#fff4dc`,.95),{x:-.14,y:.64,z:.55,rz:Y/2}),g1(t,.34,.68,.66,.06,i_),_1(t,.22,.33,-.78,.1),_1(t,-.22,.33,-.78,.1),h1(t,r,.42,.44)},wackel:{fuss:[.4,.92,-1.26],bau:t=>{t.dazu(H(.006,.006,.42,5),e_,{y:.21}).dazu(z(.02,.2,.13,.01,1),e(`#ffb52e`,.4),{y:.46}).paar(()=>new sr(.12,.12),U(`#fff`),{x:.012,y:.46,ry:Y/2},L.pfoteHell)}}}},rosso:()=>{let t=[...v1.vorn(.6,.88,.23,.19),...v1.hinten(.62,-.6,.29,.26)];return{sitz:[.46,-.3],raeder:t,radArt:`schlauch`,auspuff:[[.2,.55,-.98]],lenkradFarbe:e(`#22262c`),aufbau:(n,r,i)=>{let a=e(`#e8431f`,.22),o=e(`#ffd23c`,.28),s=U(`#23262b`,.45);m1(n,t,t_),n.paar(()=>V([[.14,.3,1.18],[.24,.27,.9],[.33,.25,.4],[.36,.25,-.2],[.33,.29,-.62],[.3,.34,-.84]],.036,30,10),a,{});for(let[e,t]of[[.62,.29],[.1,.35],[-.42,.35],[-.84,.3]])n.dazu(K([-t,e<-.8?.34:.255,e],[t,e<-.8?.34:.255,e],.028,8),a);n.dazu(V([[.3,.3,-.62],[.31,.74,-.74],[.2,.96,-.78],[0,1,-.79],[-.2,.96,-.78],[-.31,.74,-.74],[-.3,.3,-.62]],.034,34,10),a),n.paar(()=>K([.29,.66,-.72],[.31,.3,-.98],.022),a,{}),n.dazu(V([[-.34,.24,1],[-.33,.24,1.22],[-.2,.25,1.32],[.2,.25,1.32],[.33,.24,1.22],[.34,.24,1]],.032,30,9),e_),n.dazu(M([[.001,.05],[.15,.045],[.21,.01],[.225,0],[.21,-.012]],26),e_,{y:.52,z:1.1,rx:Y/2-.35}).dazu(wr(.155),U(`#fff`),{y:.543,z:1.154,rx:-.35},L.nr11).dazu(K([0,.32,1.1],[0,.5,1.08],.02),t_);for(let e of[-1,1]){n.dazu(z(.16,.2,.72,.06),o,{x:e*.5,y:.27,z:.14}).dazu(z(.165,.05,.725,.01,1),s,{x:e*.5,y:.24,z:.14});for(let t of[-.15,.43])n.dazu(P(.016,7,5),e_,{x:e*.583,y:.33,z:t});for(let t of[.3,-.06])n.dazu(K([e*.34,.26,t],[e*.46,.27,t],.02),t_)}if(n.dazu(z(.5,.07,.5,.03),s,{y:.31,z:-.3}).dazu(z(.5,.42,.07,.035),s,{y:.52,z:-.6,rx:-.22}).paar(()=>z(.06,.22,.42,.03),s,{x:.25,y:.4,z:-.36}).dazu(new sr(.24,.24),U(`#fff`),{y:.55,z:-.648,ry:Y,rx:.22},L.flicken),n.dazu(H(.05,.05,.03,12),t_,{x:.41,y:.29,z:-.6,rz:Y/2}),!dh())for(let e of[1,-1])n.dazu(K([.41,.36+e*.1,.62],[.41,.29+e*.052,-.6],.012,4),U(`#4b4640`,.5));n.dazu(br(.1,.34,16),e(`#d2281e`,.2),{x:.16,y:.5,z:-.86,rx:Y/2-.12}).dazu(H(.045,.05,.09,12),n_,{x:.18,y:.55,z:-1,rx:Y/2}).dazu(new sr(.14,.14),U(`#fff`),{x:.262,y:.5,z:-.86,ry:Y/2},L.stern);for(let e of[-.78,-.92])n.dazu(G(.108,.014,18),U(`#e2cf9e`,.95),{x:.16,y:.5,z:e});g1(n,.22,.42,1.2,.055,e_),h1(n,i,.32,.72,t_)},dreht:{ort:[0,.36,.62],tempo:5,achse:`x`,bau:e=>{e.dazu(H(.018,.018,.8,8),e_,{rz:Y/2}).dazu(G(.1,.016,20),t_,{x:.41,ry:Y/2});for(let t=0;t<4;t++)e.dazu(z(.014,.2,.02,.004,1),t_,{x:.41,rx:t*Y/4});for(let t of[-1,1])e.dazu(z(.022,.18,.03,.008,1),e_,{x:t*.2,y:t*.08}).dazu(z(.13,.03,.09,.012,1),j,{x:t*.27,y:t*.17})}},wackel:{fuss:[-.31,.72,-.76],bau:t=>{t.dazu(H(.006,.01,.95,5),n_,{y:.47}).dazu(si([[0,0],[-.34,0],[-.26,.09],[-.34,.18],[0,.18]],.008,.003,!1),U(`#ffd23c`),{y:.76,ry:-Y/2}).dazu(P(.026,8,6),e(`#e8431f`),{y:.96})}}}},fjord:()=>{let t=[...v1.vorn(.6,.62,.28,.13),...v1.hinten(.62,-.58,.32,.14)];return{sitz:[.72,-.18],raeder:t,radArt:`boller`,auspuff:[[.26,.42,-.96],[-.26,.42,-.96]],lenkradFarbe:B(`#8a5530`),aufbau:(n,r,i)=>{let a=B(`#d8a566`),o=B(`#b67b45`),s=B(`#4fa8d8`,.5),c=B(`#eef4f6`,.5);m1(n,t,t_),n.dazu(z(.86,.06,1.5,.02),o,{y:.44});for(let e of[.62,-.58])n.dazu(z(.9,.12,.12,.03,1),o,{y:.35,z:e});for(let e of[-1,1]){for(let t=0;t<7;t++)n.dazu(z(.035,.44,.075,.012,1),t%2?c:s,{x:e*.475,y:.67,z:-.66+t*.22,rz:-e*.2});for(let[t,r]of[[.53,.47],[.84,.535]])n.dazu(z(.04,.07,1.5,.015,1),a,{x:e*r,y:t,z:0,rz:-e*.2});for(let t of[-.66,0,.66])n.dazu(P(.014,7,5),e_,{x:e*.56,y:.84,z:t})}for(let e of[-1,1]){for(let t=0;t<4;t++)n.dazu(z(.11,.34,.035,.012,1),t%2?s:c,{x:-.3+t*.2,y:.63,z:e*.75,rx:e*.1});n.dazu(z(1,.07,.04,.015,1),a,{y:.8,z:e*.77})}n.paar(()=>V([[.36,.25,-.9],[.36,.17,-.7],[.36,.15,0],[.36,.16,.75],[.36,.26,1.06],[.36,.46,1.2],[.36,.6,1.12],[.36,.6,1.02]],.034,40,8),s,{}),n.dazu(K([-.36,.5,1.19],[.36,.5,1.19],.026),a);for(let e of[-.4,.3])n.paar(()=>K([.36,.16,e],[.36,.42,e],.022),t_,{});n.dazu(K([0,.36,.86],[0,.6,1.34],.026),o).dazu(br(.03,.26,10),a,{y:.61,z:1.36,rz:Y/2}).dazu(z(.1,.09,.12,.02,1),t_,{y:.36,z:.84}),n.dazu(H(.15,.15,.025,24),s,{y:.63,z:.785,rx:Y/2+.1}).dazu(wr(.135),U(`#fff`),{y:.63,z:.802,rx:.1},L.nr12),cg(n,.66,.15,.62,U(`#e24b3a`),{y:.55,z:-.24});for(let e of[-.2,0,.2])n.dazu(z(.05,.153,.625,.02,1),U(`#fff1d8`,.95),{x:e,y:.55,z:-.24});n.dazu(H(.1,.1,.74,16),U(`#7fa858`,.95),{y:.93,z:-.68,rz:Y/2});for(let e of[-.24,.24])n.dazu(G(.104,.014,16),U(`#8a5a2a`),{x:e,y:.93,z:-.68,ry:Y/2});for(let[e,t]of[[.42,.72],[-.42,.72]])n.dazu(M([[.05,0],[.056,.02],[.05,.12],[.03,.16]],12),o_,{x:e,y:.86,z:t}).dazu(H(.06,.06,.02,12),n_,{x:e,y:.86,z:t}).dazu(M([[.001,.06],[.05,.02],[.06,0]],12),n_,{x:e,y:1.01,z:t}).dazu(G(.035,.007,12),n_,{x:e,y:1.09,z:t});u_(n,[.54,.86,.6],[.54,.86,-.1],.18),u_(n,[-.54,.86,.6],[-.54,.86,-.1],.18),n.dazu(K([0,.46,-.84],[0,.72,-.98],.035),t_).dazu(H(.09,.1,.2,14),e(`#e8f0f2`,.3),{y:.76,z:-.93,rx:Y/2});for(let e of[-1.02,-1.16])n.dazu(G(.31,.014,30),e_,{y:.76,z:e});for(let e=0;e<12;e++){let t=e/12*Y*2;n.dazu(V([[Math.cos(t)*.05,.76+Math.sin(t)*.05,-1.19],[Math.cos(t)*.24,.76+Math.sin(t)*.24,-1.19],[Math.cos(t)*.31,.76+Math.sin(t)*.31,-1.12],[Math.cos(t)*.31,.76+Math.sin(t)*.31,-1.02]],.006,5,4),e_)}_1(n,.26,.39,-.96,.2),_1(n,-.26,.39,-.96,.2),h1(n,i,.5,.56,B(`#8a5530`))},dreht:{ort:[0,.76,-1.08],tempo:9,bau:t=>{t.dazu(P(.06,12,8),e(`#4fa8d8`),{sz:.8});for(let n=0;n<4;n++)t.dazu(si([[.03,-.03],[.2,-.11],[.27,-.03],[.22,.07],[.03,.03]],.008,.003),e(`#ff9a2b`,.3),{rz:n*Y/2,rx:.35})}},wackel:{fuss:[-.52,.86,-.7],bau:e=>{e.dazu(H(.012,.016,.85,6),B(`#e2b071`),{y:.42}).dazu(si([[0,0],[-.36,0],[-.36,.22],[0,.22]],.008,.003,!1),U(`#4fa8d8`),{y:.62,ry:-Y/2}).dazu(z(.02,.05,.35,.004,1),U(`#fff`),{y:.73,z:-.18})}}}},lavanda:()=>{let t=[...v1.vorn(.56,.64,.2,.15),...v1.hinten(.58,-.58,.25,.17)];return{sitz:[.54,-.14],raeder:t,radArt:`blume`,auspuff:[[.18,.34,-.84],[-.18,.34,-.84]],lenkradFarbe:B(`#a8683c`),aufbau:(n,r,i)=>{let a=e(`#7d5cc0`,.42),o=e(`#f3ecff`,.45);m1(n,t,t_);let s=ni()<.6?2:6,c=ni()<.6?3:7,l=(e,t,n)=>{let r=Math.sin(n*Y*.5)*(1-.09*t*n*n),i=.3+(1-Math.cos(n*Y*.5))*.44-.055*t*n*n*n;return[Math.cos(e)*r*.62,i,Math.sin(e)*r*1.02]};for(let e=0;e<8;e++){let t=new rn,r=[],i=[];for(let t=0;t<=c;t++)for(let n=0;n<=s;n++){let a=n/s;if(r.push(...l((e+a)/8*Y*2,Math.sin(a*Y),t/c)),t&&n){let e=(t-1)*(s+1)+n-1,r=e+s+1;i.push(e,e+1,r,r,e+1,r+1)}}t.setAttribute(`position`,new E(r,3)),t.setIndex(i),t.computeVertexNormals(),n.dazu(t,e%2?o:a);let u=e/8*Y*2,d=[.12,.35,.6,.82,1].map(e=>{let t=l(u,0,e);return[t[0]*1.012,t[1]-.012,t[2]*1.012]});n.dazu(V(d,.013,10,5),e_).dazu(P(.032,9,7),i_,{x:d[4][0]*1.02,y:d[4][1]+.02,z:d[4][2]*1.02});let f=l(u,0,.5);f[2]>-.75&&n.dazu(K([f[0],f[1]+.01,f[2]],[f[0]*.35,.3,f[2]*.35],.009,4),e_)}n.dazu(M([[.001,-.16],[.02,-.14],[.03,0]],10),i_,{y:.31}).dazu(K([0,.27,.72],[0,.27,-.66],.034),B(`#8a5530`));for(let e of[.64,-.58])n.paar(()=>V([[0,.27,e],[.2,.24,e],[.42,e>0?.2:.25,e]],.026,8,7),t_,{});cg(n,.62,.13,.52,U(`#ffd98a`),{y:.42,z:-.2}),n.dazu(new sr(.22,.22),U(`#fff`),{x:.14,y:.487,z:-.02,rx:-Y/2,ry:.3},L.flicken),n.dazu(H(.145,.145,.02,24),i_,{y:.57,z:1.07,rx:Y/2-.12}).dazu(wr(.128),U(`#fff`),{y:.5715,z:1.0815,rx:-.12},L.nr13),g1(n,.26,.7,.8,.06,i_);for(let e=0;e<7;e++){let t=-.05+(e-3)*.018,r=.16+e%3*.03;n.dazu(K([-.02,.7,.86],[t*1.8,.7+r,.84-e%2*.03],.005,3),U(`#6d8f4a`)).dazu(P(.018,6,5),U(`#8c68d8`,.8),{x:t*1.8,y:.72+r,z:.84-e%2*.03,sy:2.4})}_1(n,.18,.31,-.84,.24,i_),_1(n,-.18,.31,-.84,.24,i_),u_(n,[0,1.72,-.66],[.52,.74,-.7],-.02,.008),u_(n,[0,1.72,-.66],[-.52,.74,-.7],-.02,.008),h1(n,i,.36,.42,B(`#8a5530`))},wackel:{fuss:[0,.36,-.64],bau:e=>{if(e.dazu(H(.022,.026,1.4,9),B(`#a8683c`),{y:.7}).dazu(V([[0,1.36,0],[0,1.52,0],[0,1.6,-.08],[0,1.56,-.18],[0,1.45,-.2]],.028,16,8),B(`#8a5530`)),e.dazu(si([[-.02,.42],[-.02,1.36],[-.2,1.1],[-.46,.66],[-.56,.42],[-.3,.38]],.012,.004),U(`#fff1dc`,.95),{ry:-Y/2}),e.dazu(K([0,.42,0],[0,.4,-.6],.014),B(`#a8683c`)),dh()){_h(e,[[0,1.33,-.02],[0,1.08,-.2],[0,.66,-.45],[0,.42,-.555]],.011,U(`#c9b48a`,.95));for(let t of[.72,1])_h(e,[[0,t,-.03],[0,t+.01,-(1.36-t)*.66]],.008,U(`#8c68d8`,.95));for(let t=0;t<6;t++)e.dazu(G(.032,.006,12),U(`#e2cf9e`,.95),{y:.48+t*.16,rx:Y/2})}e.paar(()=>new sr(.2,.2),U(`#fff`),{x:.013,y:.6,z:-.2,ry:Y/2},L.flicken).paar(()=>new sr(.17,.17),U(`#fff`),{x:.013,y:.92,z:-.13,ry:Y/2},L.pfoteHell)}}}},umbra:()=>{let t=[...v1.vorn(.62,.98,.27,.16),...v1.hinten(.74,-.62,.47,.36)];return{sitz:[.72,-.24],raeder:t,radArt:`hotrod`,auspuff:[[.56,.5,-.72],[-.56,.5,-.72]],lenkradFarbe:e(`#7a2018`),aufbau:(n,r,i)=>{let a=e(`#2f6f8f`,.38),o=e(`#f2b705`,.35),s=.62,c=.43;m1(n,t,t_);let l=ni()<.6?10:26,u=(e,t,r,i=0,o=Y*2,c=a)=>{n.dazu(new ue(e,e,Math.abs(r-t),o<6?Math.max(3,Math.round(l*o/6.28)):l,1,!0,i,o).rotateX(Y/2),c,{y:s,z:(t+r)/2})};u(c,.34,1),u(c,-.92,-.6),u(c,-.6,.34,-Y*.62,Y*1.24),u(.4,-.6,.34,-Y*.62,Y*1.24,U(`#5b4a3c`,.95));for(let e of[.36,.68,.98,-.62,-.9])n.dazu(G(.436,.022,30),e===.68?o:a,{y:s,z:e});u(.434,.44,.6,0,Y*2,o);for(let[e,t,n,r]of[[.84,.9,.5,.13],[-.2,1.45,.4,.2],[.1,-1.3,.35,.16],[-.76,-.8,.6,.12],[.86,-1.5,.3,.1]])u(.435,e-r/2,e+r/2,t,n,a_);n.dazu(V([[.4,.79,.34],[.41,.79,-.1],[.4,.79,-.58],[.2,1,-.62],[-.2,1,-.62],[-.4,.79,-.58],[-.41,.79,-.1],[-.4,.79,.34],[-.2,1,.36],[.2,1,.36]],.032,60,7,!0),U(`#6e3d1c`,.7)),n.dazu(new Ti(.42,l),a,{y:s,z:.97}).dazu(new Ti(.42,l),a,{y:s,z:-.89,ry:Y});for(let e=-3;e<=3;e++)n.dazu(z(.024,.52-Math.abs(e)*.055,.03,.008,1),e_,{x:e*.09,y:.6,z:.99});n.dazu(G(.33,.026,28),e_,{y:.6,z:.99}).dazu(H(.145,.145,.02,24),o,{y:.6,z:1.015,rx:Y/2}).dazu(wr(.13),U(`#fff`),{y:.6,z:1.028},L.nr14),n.dazu(H(.05,.05,.05,10),i_,{x:.2,y:.86,z:-.92,rx:Y/2}),n.paar(()=>new sr(.24,.24),U(`#fff`,.6),{x:.437,y:s,z:-.42,ry:Y/2},L.stern),n.dazu(z(.3,.14,.44,.03),t_,{y:1.03,z:.74}),n.paar(()=>z(.13,.12,.42,.035),e(`#d8412f`,.25),{x:.17,y:1.05,z:.74,rz:-.6});for(let e=0;e<3;e++){let t=.61+e*.13;n.dazu(M([[.03,0],[.034,.08],[.06,.14],[.052,.14]],12),e_,{y:1.07,z:t,sy:.75}).dazu(wr(.05),r_,{y:1.17,z:t,rx:-Y/2}),n.paar(()=>V([[.2,1,t],[.36,.98,t-.02],[.47,.9,t-.06],[.52,.74,t-.16]],.028,12,7),e_,{})}n.dazu(G(.09,.012,16),j,{y:1.02,z:.97});for(let e of[-1,1]){n.dazu(V([[e*.52,.74,.44],[e*.56,.52,.2],[e*.56,.48,-.2],[e*.56,.5,-.72]],.052,24,10),e_).dazu(wr(.046),r_,{x:e*.56,y:.5,z:-.725,ry:Y});for(let t=0;t<4;t++)n.dazu(z(.02,.06,.05,.006,1),n_,{x:e*.612,y:.49,z:.05-t*.1})}n.paar(()=>V([[.2,.36,.86],[.36,.3,.96],[.56,.27,.98]],.034,10,8),t_,{}),g1(n,.4,.86,1,.1,e_),n.paar(()=>K([.3,.7,.92],[.4,.82,.96],.018),e_,{}),cg(n,.66,.16,.56,U(`#b23a2a`),{y:.5,z:-.26}),n.dazu(new sr(.22,.22),U(`#fff`),{x:-.12,y:.582,z:-.08,rx:-Y/2},L.flicken),h1(n,i,.72,.36,e_)},wackel:{fuss:[0,1.03,-.76],bau:t=>{t.dazu(V([[0,0,0],[.012,.05,0],[-.012,.09,0],[.012,.13,0],[0,.17,0]],.009,18,5),e_).dazu(ht(.16,.034),e(`#fff3e2`,.3),{y:.22})}}}},figo:()=>{let t=[...v1.vorn(.52,.78,.29,.09),...v1.hinten(.56,-.56,.38,.1)];return{sitz:[.72,-.16],raeder:t,radArt:`pram`,auspuff:[[-.44,1.18,-.42]],lenkradFarbe:B(`#6b4326`),aufbau:(n,r,i)=>{let a=[B(`#b99a72`),B(`#94744e`),B(`#c9ad85`)],o=B(`#6f5233`),s=e(`#16857f`,.4),c=U(`#1f9a94`,.8);m1(n,t,e_),n.dazu(z(.3,.07,1.9,.02),o,{y:.37,z:.06});for(let e of[.78,-.56])n.dazu(z(.86,.08,.12,.02,1),o,{y:.34,z:e});c_(n,0,.41,-.2,.78,.36,.86,a),c_(n,.02,.41,.6,.56,.28,.52,[B(`#d2a468`),B(`#a9763f`),B(`#c98f56`)],2,.05),n.dazu(z(.6,.03,.54,.01,1),B(`#c98f56`),{x:.02,y:.705,z:.6,ry:.05,rx:.02}).dazu(new sr(.32,.32),U(`#fff`),{x:.02,y:.724,z:.62,rx:-Y/2+.02,ry:0},L.blume),n.dazu(H(.14,.14,.02,22),s,{x:.02,y:.55,z:.885,rx:Y/2}).dazu(wr(.125),U(`#fff`),{x:.02,y:.55,z:.897},L.nr15),n.dazu(z(.03,.07,.62,.01,1),B(`#dcb67c`),{x:.415,y:.6,z:-.18,rx:.42}).dazu(z(.016,.17,.2,.006,1),T(`#aab3b8`,.4),{x:-.412,y:.6,z:-.36,rx:.1});for(let[e,t]of[[.54,-.28],[.66,-.44],[.67,-.29],[.53,-.43]])n.dazu(P(.011,6,4),e_,{x:-.423,y:e,z:t});n.dazu(new sr(.26,.24),U(`#fff`,.95),{x:-.41,y:.59,z:.02,ry:-Y/2,rx:.06},L.zeitung);let l=ni()<.6?5:14;n.dazu(new te(.46,l,ni()<.6?3:8,0,Y,0,Y*.62),c,{y:.76,z:-.52,ry:Y,sx:.92,sy:.86,sz:.72,rx:.2});for(let e of[.06,.5,.95])n.dazu(G(.467,.014,22,Y),e_,{y:.76,z:-.52,rx:-e,sx:.92,sy:.88});n.paar(()=>P(.035,9,7),e_,{x:.43,y:.77,z:-.52}),n.dazu(V([[-.36,.5,-.42],[-.46,.55,-.42],[-.46,.7,-.42],[-.46,1.08,-.42]],.05,16,10),n_).dazu(M([[.001,.1],[.085,.045],[.09,.035],[.001,.05]],14),n_,{x:-.46,y:1.1,z:-.42});for(let e of[0,2.1,4.2])n.dazu(K([-.46+Math.cos(e)*.045,1.07,-.42+Math.sin(e)*.045],[-.46+Math.cos(e)*.06,1.14,-.42+Math.sin(e)*.06],.006,3),n_);u_(n,[.08,i.y-.06,i.z],[.4,.4,.78],.03),u_(n,[-.08,i.y-.06,i.z],[-.4,.4,.78],.03),g1(n,.25,.8,.8,.065,i_),n.paar(()=>K([.25,.71,.76],[.25,.78,.78],.014),i_,{}),cg(n,.62,.17,.52,U(`#d99a3a`),{y:.54,z:-.22}),n.dazu(P(.028,8,6),U(`#fff4dc`),{y:.63,z:-.02}),n.dazu(z(.62,.06,.06,.02,1),o,{y:.4,z:1}).dazu(G(.075,.018,16,Y*1.4),T(`#8b949a`,.4),{y:.4,z:1.04,rz:-.6}),h1(n,i,.5,.42,B(`#6b4326`))},wackel:{fuss:[.24,.72,.44],bau:t=>{t.dazu(H(.01,.012,.5,6),B(`#e2b071`),{y:.25});for(let n=0;n<4;n++)t.dazu(si([[0,0],[.13,.02],[.13,.11],[.02,.04]],.006,.002,!1),e(n%2?`#ffd23c`:`#e2483a`,.4),{y:.5,z:.02,rz:n*Y/2});t.dazu(P(.02,8,6),e_,{y:.5,z:.035})}}}},pruna:()=>({sitz:[.7,-.06],raeder:[{x:0,z:.94,r:.3,b:.2,lenkt:!0},...v1.hinten(.5,-.5,.2,.14)],radArt:`karre`,auspuff:[[.34,.56,-.86]],lenkradFarbe:e(`#e23b2c`),aufbau:(t,n,r)=>{let i=e(`#5fa845`,.4),a=U(`#4b7d3a`,.7),o=B(`#c98f56`),s=e(`#e23b2c`,.24),c=(e,t)=>e>.5?Math.max(0,t)*.16:0;t.dazu(pr([[.6,.42],[.74,.45],[.9,.62],[1,.82]],.5,.78,3.4,.04,44,c),i),t.dazu(pr([[.99,.8],[1.04,.81],[1.045,.845],[1,.855]],.5,.78,3.4,.07,44,c,!0),a);for(let[e,n,r]of[[.44,.3,.5],[-.45,-.2,.9],[.4,-.45,.2]])t.dazu(P(.07,10,6),a_,{x:e,y:.66,z:n,sx:.32,sy:.8+r*.4});t.paar(()=>V([[.1,.32,1.02],[.16,.36,.7],[.32,.4,.2],[.42,.44,-.4],[.46,.6,-.86],[.47,.72,-1.16]],.036,34,9),o,{}),t.paar(()=>br(.047,.18,12),U(`#22262c`,.6),{x:.47,y:.75,z:-1.22,rx:Y/2-.38}),t.dazu(K([-.12,.3,.94],[.12,.3,.94],.03),t_).dazu(V([[-.12,.32,1],[-.13,.5,1.26],[0,.56,1.32],[.13,.5,1.26],[.12,.32,1]],.022,18,7),t_),t.dazu(l_(.35,.25,-.3,1.5),a,{y:.3,z:.94});for(let e of[-1,1])t.dazu(V([[e*.4,.43,-.3],[e*.42,.26,-.46],[e*.42,.2,-.5]],.028,10,7),t_).dazu(K([e*.42,.24,-.5],[e*.43,.44,-.62],.022),t_);t.dazu(K([-.46,.2,-.5],[.46,.2,-.5],.024),t_),t.dazu(H(.14,.14,.02,22),s,{y:.74,z:.79,rx:Y/2-.35}).dazu(wr(.125),U(`#fff`),{y:.745,z:.803,rx:-.35},L.nr16),t.dazu(z(.86,.05,.42,.015,1),o,{y:.53,z:-.86}),t.dazu(H(.21,.23,.17,22),s,{y:.64,z:-.86}).dazu(M([[.001,.09],[.1,.085],[.17,.05],[.21,0]],22),s,{y:.725,z:-.86});for(let e=0;e<5;e++)t.dazu(z(.17,.014,.15,.004,1),T(`#aeb7bc`,.4),{x:-.27,y:.585+e*.028,z:-.86});t.dazu(z(.17,.13,.24,.045),e(`#fff4dc`,.3),{x:.28,y:.67,z:-.76}).dazu(H(.032,.032,.035,10),n_,{x:.28,y:.75,z:-.76}).dazu(V([[-.36,.68,-.86],[-.42,.74,-.82],[-.3,.8,-.76],[-.16,.74,-.76]],.012,14,5),n_),_1(t,.34,.53,-.86,.12,t_),t.dazu(z(.1,.09,.18,.03,1),t_,{x:.36,y:.5,z:-.7}),cg(t,.62,.16,.5,U(`#f2a33a`),{y:.52,z:-.1}),t.dazu(new sr(.2,.2),U(`#fff`),{x:.16,y:.603,z:.05,rx:-Y/2},L.flicken),t.dazu(K([-.4,.92,.62],[-.52,.86,-.7],.018),B(`#e2b071`)).dazu(z(.3,.03,.035,.01,1),t_,{x:-.39,y:.94,z:.66,rz:.1});for(let e=0;e<5;e++)t.dazu(K([-.51+e*.06,.93+e*.006,.66],[-.51+e*.06,.86+e*.006,.7],.008,4),t_);g1(t,.24,.93,.66,.062,s),t.paar(()=>new sr(.2,.2),U(`#fff`,.6),{x:.494,y:.7,z:.1,ry:Y/2,rx:.34},L.pfoteHell),h1(t,r,.56,.44)},dreht:{ort:[0,.82,-.86],tempo:11,achse:`y`,bau:e=>{e.dazu(H(.11,.11,.02,18),n_).dazu(G(.1,.012,18).rotateX(Y/2),e_,{y:.012});for(let t=0;t<3;t++)e.dazu(z(.2,.012,.03,.004,1),e_,{y:.014,ry:t*Y/3})}},wackel:{fuss:[.34,.86,.52],bau:e=>{e.dazu(V([[0,0,0],[.01,.16,0],[-.01,.32,.01]],.008,8,4),U(`#6d9a3f`));for(let t=0;t<9;t++){let n=t/9*Y*2;e.dazu(P(.026,6,5),U(`#ffc91f`,.7),{x:-.01+Math.cos(n)*.036,y:.335,z:.01+Math.sin(n)*.036,sy:.6})}e.dazu(P(.035,8,6),U(`#ffdc4a`,.7),{x:-.01,y:.345,z:.01,sy:.7}),e.dazu(si([[0,0],[.08,.02],[.13,.05],[.06,.06]],.006,.002,!1),U(`#5f8f38`),{y:.1})}}})},X=Math.PI,f_=[0,0,-1],p_=[0,0,1],m_=[0,1,0],Z=e=>{e(1),e(-1)},h_={farbe:`#c99a62`,rau:.9,art:`glatt`},g_=e(`#ff3b2a`,.12);function __(e,t,n){let r=new Si(e,t,n),i=[...r.index.array];return i.splice(18,6),r.setIndex(i),r}var v_=(e,t)=>new Te(e,t,4,22);function y_(e,t,n,r,i,a,o=1,s=0,c=0,l=j){for(let u=0;u<t;u++){let d=(u+c)/t*X*2;e.dazu(__(n,r,i).rotateY(s),l,{x:a,y:Math.cos(d)*o,z:Math.sin(d)*o,rx:d})}}function b_(e,t,n,r,i=j){Z(r=>{e.dazu(new Te(n,.014,3,22),i,{x:r*t,ry:X/2});for(let i=0;i<6;i++){let a=i*.16+(r>0?0:X);e.dazu(new Si(.02,.05,i%3?.05:.09),U(`#4a463e`,.8),{x:r*t,y:Math.cos(a)*(n-.07),z:Math.sin(a)*(n-.07),rx:a})}}),e.dazu(new ue(.018,.024,.16,6).rotateZ(-X/2),j,{x:t+.02,y:r}).dazu(new ue(.024,.024,.05,6).rotateZ(-X/2),ih,{x:t+.11,y:r})}var x_=(e,t,n,r,i=.03,a=J)=>Z(o=>{for(let s=0;s<r;s++){let c=(s+.5)/r*X*2;e.dazu(new ue(i,i,.05,6).rotateZ(X/2),a,{x:o*t,y:Math.cos(c)*n,z:Math.sin(c)*n})}}),S_=(e,t,n,r)=>{for(let i=0;i<t;i++){let a=i/t*X*2;e.dazu(new ue(.03,.024,.07,5),r,{y:Math.cos(a)*n,z:Math.sin(a)*n,rx:a})}},C_={holz:e=>{y_(e,26,.34,.035,.1,.19,1,.45),y_(e,26,.34,.035,.1,-.19,1,-.45,.5),b_(e,.485,.93,.8),x_(e,.38,.12,5,.022),Z(t=>{for(let n=0;n<8;n++){let r=(n+.5)/8*X*2;gh(e,[t*.24,Math.cos(r)*.76,Math.sin(r)*.76],[t,0,0],.024,oh)}e.dazu(v_(.2,.025),oh,{x:t*.36,ry:X/2})})},deckel:e=>{for(let t of[-.3,0,.3])y_(e,30,.2,.03,.13,t,1,0,t?.5:0);b_(e,.485,.92,.84),Z(t=>{for(let n=0;n<18;n++){let r=n/18*X*2;e.dazu(new Si(.04,.05,.05),J,{x:t*.44,y:Math.cos(r)*.78,z:Math.sin(r)*.78,rx:r})}e.dazu(new Te(.1,.022,5,12).scale(1,1.5,1),rh,{x:t*.44,y:.12,ry:X/2,rx:0}),mh(e,[t*.36,0,0],[t,0,0],.05,oh)})},klein:e=>{y_(e,18,.5,.05,.16,.2,.99,.3),y_(e,18,.5,.05,.16,-.2,.99,-.3,.5),b_(e,.49,.86,.68),x_(e,.47,.42,5,.045),Z(t=>e.dazu(v_(.6,.035),J,{x:t*.41,ry:X/2}))},traktor:e=>{b_(e,.49,.78,.6),Z(t=>{e.dazu(v_(.55,.03),T(`#c9a23a`,.35),{x:t*.43,ry:X/2}).dazu(M([[.001,.1],[.07,.08],[.1,0]],12),ch,{x:t*.2,rz:-t*X/2})})},speichen:e=>{y_(e,40,.5,.018,.07,0,1.002,.5),S_(e,14,.8,ih),e.dazu(new ue(.014,.018,.13,6),ih,{x:.05,y:.76,z:.09}),Z(t=>{e.dazu(v_(.13,.03),ih,{x:t*.42,ry:X/2}).dazu(P(.09,9,6),ah,{x:t*.5,sx:.6})}),Th(e,[0,0,0],[1,0,0],.145,3,.02,uh)},dick:e=>{for(let t of[-.33,-.11,.11,.33])y_(e,16,.15,.04,.17,t,Math.abs(t)>.2?.985:1.01,.25*Math.sign(t),Math.abs(t)>.2?.5:0);b_(e,.49,.84,.66),Z(t=>{e.dazu(v_(.56,.04),J,{x:t*.4,ry:X/2}),mh(e,[t*.43,0,0],[t,0,0],.07,rh)}),x_(e,.42,.45,5,.035)},wagen:e=>{y_(e,26,.7,.025,.06,0,1.005,.12,0,{...U(`#3b3f45`),art:`gummi`}),b_(e,.49,.88,.7),Z(t=>{e.dazu(v_(.6,.035),J,{x:t*.42,ry:X/2});for(let n=0;n<5;n++){let r=n/5*X*2;e.dazu(new Ti(.075,12),sh,{x:t*.446,y:Math.cos(r)*.37,z:Math.sin(r)*.37,ry:t*X/2}).dazu(v_(.08,.018),rh,{x:t*.445,y:Math.cos(r)*.37,z:Math.sin(r)*.37,ry:X/2})}})},roller:t=>{y_(t,28,.3,.03,.09,.22,1,-.6),y_(t,28,.3,.03,.09,-.22,1,.6,.5),b_(t,.49,.9,.62),x_(t,.4,.34,5,.035),Z(n=>{t.dazu(P(.17,12,8),J,{x:n*.42,sx:.5}).dazu(v_(.5,.02),e(`#e8892b`),{x:n*.41,ry:X/2})})},mofa:e=>{y_(e,30,.4,.03,.1,0,1,.35),S_(e,9,.77,J),x_(e,.5,.13,6,.024),e.dazu(new ue(.015,.02,.14,6),ih,{x:.05,y:.72,z:.12}),Z(t=>e.dazu(new ue(.33,.33,.05,18,1).rotateZ(X/2),oh,{x:t*.42}))},skate:t=>{x_(t,.57,0,1,.1,J),Z(n=>t.dazu(v_(.6,.035),e(`#fff4dc`),{x:n*.485,ry:X/2}))},schlauch:e=>{y_(e,24,.14,.07,.12,.42,.93,0,.25),y_(e,24,.14,.07,.12,-.42,.93,0,.25),y_(e,24,.24,.045,.1,.16,1.01,.5,.5),y_(e,24,.24,.045,.1,-.16,1.01,-.5,0),b_(e,.495,.76,.58),Z(t=>e.dazu(v_(.52,.03),J,{x:t*.42,ry:X/2}))},boller:e=>{y_(e,22,.05,.02,.05,.3,1.004,0,0,J),y_(e,22,.05,.02,.05,-.3,1.004,0,0,J),Z(t=>{for(let n of[-1,1])for(let r of[-.54,0,.54])mh(e,[t*.55,n*.09-r*.68,r*.95],[t,0,0],.035,oh);mh(e,[t*.71,0,0],[t,0,0],.08,J),e.dazu(v_(.27,.03),oh,{x:t*.52,ry:X/2})})},blume:e=>{let t={farbe:`#4d4458`,rau:.85,art:`gummi`};y_(e,26,.34,.04,.11,.2,.995,.4,0,t),y_(e,26,.34,.04,.11,-.2,.995,-.4,.5,t),b_(e,.485,.84,.7,t),Z(t=>{e.dazu(v_(.63,.03),J,{x:t*.38,ry:X/2});for(let n=0;n<6;n++){let r=(n+.5)/6*X*2;e.dazu(new Ti(.1,4),U(`#6d9a4a`),{x:t*.385,y:Math.cos(r)*.5,z:Math.sin(r)*.5,ry:t*X/2})}})},hotrod:e=>{for(let t of[-.3,0,.3])y_(e,22,.24,.02,.1,t,1.002,t?.35*Math.sign(t):0,t?.5:0);b_(e,.5,.87,.6),x_(e,.27,.2,5,.03),Z(t=>e.dazu(v_(.58,.02),rh,{x:t*.47,ry:X/2}))},pram:e=>{y_(e,40,.42,.014,.06,0,1,.4,0,{farbe:`#efe9da`,rau:.7,art:`gummi`}),S_(e,12,.8,J),Z(t=>{e.dazu(v_(.15,.03),J,{x:t*.38,ry:X/2}),mh(e,[t*.53,0,0],[t,0,0],.045,ih)}),e.dazu(new ue(.014,.018,.12,6),ih,{x:.04,y:.76,z:.14})},karre:e=>{b_(e,.49,.8,.58),x_(e,.31,.26,4,.035),Z(t=>e.dazu(v_(.52,.03),oh,{x:t*.4,ry:X/2}))}};function w_(e,t,n=rh){for(let r of t){if(Math.abs(r.x)<.2||r.r<.15)continue;let t=Math.sign(r.x),i=Math.abs(r.x)-r.b/2;e.dazu(H(r.r*.3,r.r*.34,.03,16),oh,{x:t*(i-.012),y:r.r,z:r.z,rz:X/2}).dazu(H(.045,.05,.05,10),ch,{x:t*(i-.045),y:r.r,z:r.z,rz:X/2});for(let n of[-.06,.06])e.dazu(new Te(.036,.007,4,10,X),J,{x:t*(i*.62+n),y:r.r,z:r.z,ry:X/2,rx:0}),mh(e,[t*(i*.62+n),r.r-.03,r.z+.036],[0,-1,0],.01,J),mh(e,[t*(i*.62+n),r.r-.03,r.z-.036],[0,-1,0],.01,J);r.lenkt?e.dazu(H(.022,.022,.13,8),n,{x:t*(i-.055),y:r.r,z:r.z}).dazu(K([t*(i-.055),r.r-.03,r.z],[t*(i-.07),r.r-.03,r.z-.13],.013,6),n).dazu(P(.022,8,6),J,{x:t*(i-.07),y:r.r-.03,z:r.z-.13}):xh(e,[[t*(i-.02),r.r+r.r*.2,r.z+.03],[t*(i-.05),r.r+.07,r.z+.09],[t*i*.6,r.r+.055,r.z+.02],[t*i*.2,r.r+.03,r.z]],.006),r.lenkt&&t>0&&e.dazu(K([-(i-.07),r.r-.03,r.z-.13],[i-.07,r.r-.03,r.z-.13],.011,6),J)}}function T_(e,t,n,r,i=.05){e.dazu(G(i,.009,14),J,{x:t,y:n,z:r}).dazu(z(.02,.07,.016,.004,1),oh,{x:t,y:n+i+.03,z:r}),mh(e,[t,n+i+.02,r-.009],f_,.009,J)}var E_=(e,t,n,r,i=.032)=>Z(a=>{e.dazu(G(i,i*.2,14),J,{x:a*t,y:n,z:r}).dazu(P(i*.95,11,7),g_,{x:a*t,y:n,z:r+.002,sz:.6}).dazu(H(i*.8,i*.5,i*1.4,10),oh,{x:a*t,y:n,z:r+i*.7,rx:X/2})}),e1=(e,t,n,r,i=oh,a=.009)=>Z(o=>{e.dazu(K([o*t,n[0],n[1]],[o*t,r[0],r[1]],a,6),i)});function t1(t,n,r,i=.022){let a=new p(n.map(e=>new F(...e)));for(let n=0;n<r;n++){let o=a.getPointAt((n+.5)/r),s=a.getTangentAt((n+.5)/r);if(t.dazu(br(i,a.getLength()/r*.52,9).rotateX(X/2),e(n%2?`#b8492e`:`#a63c26`,.3),ph(o.toArray(),s.toArray()).l()),n){let e=a.getPointAt(n/r);t.dazu(P(i*.4,6,4),lh,{x:e.x,y:e.y,z:e.z})}}}function n1(e,t,n,r=0){let i=ph(t,n,r),a=U(`#4f79b0`,.95);e.dazu(z(.09,.24,.022,.02,1),uh,i.l()).dazu(new te(.052,14,8,0,X*2,0,X/2).scale(.95,1,1.35).rotateX(X/2),a,i.l(0,.055,.01)).dazu(G(.038,.012,12),U(`#fff4dc`,.95),i.l(0,.005,.034));for(let t=0;t<4;t++)e.dazu(P(.017,7,5),uh,i.l(-.045+t*.03,-.122-t%2*.008,0))}var r1=(e,t,n,r,i=1)=>{e.dazu(si([[0,-.045*i],[.03*i,0],[0,.055*i],[-.03*i,0]],.003,.001),U(r,.8),{x:t[0],y:t[1],z:t[2],rx:-X/2+.2*Math.sin(n*5),rz:n})};function i1(t,n,r){let i=Math.atan2(r[0],r[2]),a=ph(n,r),o=U(`#c9a878`,.5),s=e(`#a8562e`,.35);t.dazu(br(.014,.08,8).rotateX(X/2),o,a.l(0,.012));for(let e=0;e<4;e++)t.dazu(new Te(.031-e*.008,.014-e*.002,6,12),s,{...a.l(0,.045,-.012),ry:i+X/2});Z(e=>t.dazu(K(a.o(e*.006,.018,.05),a.o(e*.014,.052,.062),.003,4),o).dazu(P(.006,6,4),sh,a.l(e*.014,.054,.062)))}var a1={pepa:e=>ag(e,`brand`,[0,.625,-.705],[0,.12,-1],.5),minu:e=>{ag(e,`blech`,[0,.665,-1],[0,.2,-1],.42),e1(e,.15,[.55,-.985],[.68,-.985])},mira:t=>ag(t,`hell`,[0,.735,-.68],[0,.4,-1],.42,{dick:.01,grund:e(`#ef4f8a`,.25),rand:.012,schrauben:J}),codru:e=>ag(e,`gruen`,[0,.7,-1.085],[0,.04,-1],.5,{grund:ih,rand:.012,schrauben:ih}),indigo:e=>{ag(e,`blech`,[0,.47,-1.375],[0,.18,-1],.4,{vorn:T(`#f0b48c`,.3),grund:ah,schrauben:ih}),e1(e,.09,[.53,-1.27],[.5,-1.355],ih)},scotty:t=>ag(t,`gruen`,[0,.515,-.818],f_,.5,{grund:e(`#eef0ea`,.35),rand:.01,dick:.012}),chili:t=>{ag(t,`hell`,[0,.985,-.95],[0,.22,-1],.52,{grund:e(`#e23b2c`,.25),rand:.014,dick:.012,schrauben:J}),e1(t,.2,[1.09,-.94],[1.03,-.93],J)},thymi:e=>{ag(e,`blech`,[0,.47,-.885],[0,.14,-1],.42),e1(e,.12,[.5,-.74],[.48,-.88],J)},mango:e=>{ag(e,`gruen`,[.06,.505,-.995],[0,.16,-1],.36),e.dazu(K([.06,.6,-.95],[.06,.5,-.99],.012,6),J)},kiki:e=>{ag(e,`hell`,[0,.8,-1.375],[0,.12,-1],.48,{grund:uh,rand:.022,dick:.012}),Z(t=>e.dazu(z(.03,.13,.008,.003,1),uh,{x:t*.17,y:.92,z:-1.35,rx:.1}))},rosso:t=>{ag(t,`gruen`,[0,.315,-1.02],[0,.18,-1],.44,{grund:e(`#ffd23c`,.3),rand:.012}),e1(t,.12,[.34,-.84],[.34,-1.01],e(`#e8431f`,.22),.014)},fjord:e=>{ag(e,`schablone`,[0,.345,-1.15],[0,.14,-1],.46),e1(e,.17,[.5,-1.16],[.41,-1.15],oh,.006)},lavanda:e=>{ag(e,`stoff`,[0,.5,-1.06],[0,.2,-1],.46),e1(e,.2,[.71,-1],[.57,-1.05],lh,.007)},umbra:e=>ag(e,`blech`,[0,.58,-.905],f_,.56),figo:e=>{ag(e,`brand`,[0,.475,-.955],[0,.16,-1],.5,{vorn:B(`#e8c694`),grund:B(`#94744e`)}),e1(e,.14,[.375,-.86],[.46,-.94],J,.013)},pruna:t=>ag(t,`gruen`,[0,.655,-1.12],[0,.1,-1],.42,{grund:e(`#fff4dc`,.3),rand:.012,dick:.012})},o1={pepa:t=>{let n=B(`#d9a05e`),r=B(`#b9793f`);for(let e of[.5,.82])eg(t,[-1.25,-.9,-.45,0,.45,.9,1.25].map(t=>[Math.sin(t)*.372,.43+Math.cos(t)*.272-(e-.66)*.1,e]),[0,0,.018],.27);Z(e=>{vh(t,[e*.12,.695,.335],[0,.3,-1],X/2,.9),Eh(t,[e*.05,.46,.5],[e*.46,.27,.72],.03,.009);for(let n=0;n<3;n++)t.dazu(z(.05,.014,.46-n*.11,.004,1),oh,{x:e*.27,y:.262-n*.015,z:.72});t.dazu(z(.012,.36,.06,.004,1),oh,{x:e*.4,y:.5,z:-.63}).dazu(z(.06,.36,.012,.004,1),oh,{x:e*.36,y:.5,z:-.682});for(let n of[.39,.518,.62])mh(t,[e*.406,n,-.63],[e,0,0],.009),mh(t,[e*.36,n,-.688],f_,.009)}),fg(t,[-.46,.36,-.02],[-.47,.88,.08],`ball`,r),t.dazu(K([-.46,.4,-.02],[-.6,.38,-.2],.01,6),oh).dazu(z(.13,.15,.05,.015,1),n,{x:-.62,y:.37,z:-.195}).dazu(z(.12,.13,.03,.01,1),j,{x:-.62,y:.37,z:-.228}),mh(t,[-.62,.37,-.17],p_,.014),t.dazu(ht(.3,.032),e(`#fff3e2`,.45),{y:.3,z:1.06});for(let e of[-.08,.08])Th(t,[e,.3,1.03],[1,0,0],.055,4,.008);mg(t,[.27,.385,-.54]),mg(t,[.16,.383,-.56]),mg(t,[.215,.465,-.55],.046);for(let e=0;e<4;e++)t.dazu(new Te(.075+e*.004,.011,5,18),lh,{x:.412+e*.011,y:.53,z:.06+e%2*.008,ry:X/2});Th(t,[.43,.605,.06],[0,1,0],.026,4,.009),n1(t,[-.425,.56,.24],[-1,0,0],.25),Z(e=>{t.dazu(new Te(.058,.005,4,14,X),oh,{x:e*.33,y:.745,z:.86,sy:1.3}).dazu(G(.064,.006,16),oh,{x:e*.33,y:.7,z:.86,rx:X/2}).dazu(H(.05,.055,.02,12),oh,{x:e*.33,y:.61,z:.86})}),hg(t,[.33,.66,.925],[0,0,1],.03),Sg(t,[.397,.39,.1],[1,0,0],.11,n,1.57),Sg(t,[-.397,.39,-.28],[-1,0,0],.11,n,1.57),dg(t,.42,.42),lg(t,[.14,.61,.36],[0,.35,-1],.042,ih),Z(e=>T_(t,e*.24,.475,-.8)),E_(t,.3,.72,-.69,.024)},minu:e=>{let t=T(`#dfe6ea`,.2),n=(e,t,n)=>Tg(e,.47,.98,3.2,n,t);for(let r of[.272,.515])e.dazu(V(n(1.013,r,26).map(e=>e.p),.009,70,5,!0),t);for(let t of n(1.037,.555,26))gh(e,t.p,t.n,.011,rh);_h(e,n(1,.24,24).map(e=>e.p),.008,oh,!0),Z(t=>{for(let[n,r]of[.375,.335,.295].entries())e.dazu(V([[t*.22,r,.95],[t*.4,r+.03-n*.015,1],[t*.6,r+.05-n*.05,.98]],.005,8,5),J)}),_g(e,[0,.215,1.025],.036),Sh(e,[[-.1,.262,1.01],[0,.25,1.03],[.1,.262,1.01]],.018,J);{let t=ph([0,.72,.685],[0,.15,1]);e.dazu(new Te(.045,.01,6,18).scale(1,.75,1),rh,t.l(0,-.03,.012)).dazu(z(.05,.05,.01,.004,1),rh,t.l(0,.03,.008)),gh(e,t.o(0,.035,.013),p_,.013,J)}Z(t=>{for(let n=0;n<9;n++)(t<0||Math.abs(n-4)>2)&&e.dazu(new Si(.1,.01,.03),j,{x:t*.52,y:.258,z:-.4+n*.1});for(let n of[-.35,.35])e.dazu(K([t*.45,.24,n],[t*.55,.225,n],.014,6),rh),mh(e,[t*.57,.256,n],m_,.011,J);e.dazu(z(.012,.045,1,.004,1),J,{x:t*.586,y:.24})}),vg(e,[.52,.275,.19],[.52,.275,-.17],[1,0,0],.05),bg(e,[.22,.33,-.7],.075),e.dazu(V([[.25,.39,-.74],[.31,.58,-.84],[.36,.6,-.9],[.4,.42,-.94],[.37,.3,-.97],[.42,.2,-.97]],.006,30,4),U(`#d23f86`,.95)),yg(e,[-.24,.25,-.72],2.4,1.15),Z(t=>{hh(e,[[t*.455,.6,-.78],[t*.455,.6,-.7]],[t,0,0],.011,J),e.dazu(z(.014,.1,.16,.005,1),rh,{x:t*.446,y:.585,z:-.74,rx:0}),xh(e,[[t*.3,.55,.78],[t*.34,.5,.7],[t*.3,.4,.6]]),T_(e,t*.3,.355,-.93)}),dg(e,.36,.44),lg(e,[.17,.6,.45],[0,.4,-1],.045),E_(e,.3,.47,-.965,.026),fg(e,[-.3,.27,.12],[-.3,.52,.1],`ball`),ug(e,[.42,.57,.4],[.52,.76,.42])},mira:t=>{let n=e(`#ef4f8a`,.2),r=e(`#fff3e2`,.25),i=T(`#e4eaee`,.15),a=(e,t,n)=>[Math.sin(n)*e*.885,t,Math.cos(n)*e];for(let e=0;e<22;e++){let n=e/22*X*2;(Math.abs(Math.sin(n))>.25||Math.cos(n)<0)&&gh(t,a(.542,.455,n),[Math.sin(n),.25,Math.cos(n)],.015,ih)}for(let e of[.428,.481])for(let n=0;n<60;n++){let r=(n+.5)/60*X*2;t.dazu(new Si(.03,.005,.005),U(`#d23f86`),{...ph(a(.548-(e-.428)*.32,e,r),[Math.sin(r),0,Math.cos(r)]).l()})}{let e=ph(a(.55,.455,2.3),[Math.sin(2.3),.2,Math.cos(2.3)]);for(let n of[-1,1])t.dazu(z(.012,.1,.014,.004,1),ih,e.l(n*.045,0,.004)).dazu(z(.1,.012,.014,.004,1),ih,e.l(0,n*.047,.004));t.dazu(z(.07,.01,.012,.004,1),ih,e.l(.01,0,.01))}hg(t,a(.56,.425,.75),[Math.sin(.75),0,Math.cos(.75)],.045),t.dazu(G(.565,.02,40),j,{y:.2,rx:X/2,sx:.885}).dazu(G(.476,.012,40),i,{y:.586,rx:X/2,sx:.885});for(let e=0;e<18;e++){let n=e*.349;gh(t,a(.6,.245,n),[Math.sin(n),0,Math.cos(n)],.012,i)}for(let e=0;e<26;e++){let n=.35+e*2.399,r=e%3==0,i=r?.478:.3+e%5*.03;t.dazu(M([[.001,-.012],[.022,-.009],[.024,.006],[.001,.014]],7),U([`#9c5f2e`,`#b3743a`,`#84491f`][e%3],.8),{x:Math.sin(n)*i*.885,y:r?.602:.3+(i-.3)*.4,z:Math.cos(n)*i,rx:e,rz:e*.7})}{let e=ph([-.21,.41,-.845],[.35,0,-1]);t.dazu(H(.096,.096,.006,18).rotateX(X/2),i,e.l()).dazu(G(.07,.005,18),i,e.l(0,0,.004));for(let n=0;n<16;n++){let r=n/16*X*2;t.dazu(new _e(.018,.03,3).rotateZ(-r),i,{...e.l(Math.sin(r)*.102,Math.cos(r)*.102)})}}for(let e of[-.61,-.74])t.dazu(G(.121,.009,20),rh,{y:.41,z:e});for(let n=0;n<10;n++){let r=n/10*X*2;t.dazu(new Si(.02,.02,.12),e(`#ffd34a`,.4),{x:Math.cos(r)*.119,y:.41+Math.sin(r)*.119,z:-.675,rz:r})}Z(n=>{hh(t,[[n*.17,.7,-.622],[n*.17,.79,-.672]],[0,.5,-1],.012),bh(t,[n*.34,.42,-.42],[n*.4,.22,-.42],.03,e(`#ffd34a`)),bh(t,[n*.3,.36,.42],[n*.37,.19,.42],.028,e(`#ffd34a`)),Th(t,[n*.13,.27,.66],[1,0,0],.062,4,.009,uh);for(let e=0;e<3;e++)t.dazu(P(.014,7,5),U(`#c9b08a`),{x:n*(.2+e*.026),y:.31-e*.004,z:.705,sz:.5})}),t.dazu(V([a(.5,.56,1.9),a(.6,.47,1.75),a(.62,.3,1.5),a(.62,.27,1.2),a(.6,.36,1.05)],.011,26,6),U(`#2f9c93`,.95)).dazu(G(.022,.006,12),J,{x:a(.6,0,1.05)[0],y:.385,z:a(.6,0,1.05)[2],ry:1}),t.dazu(P(.03,10,7),n,{x:-.4,y:.93,z:-.72}),lg(t,[.12,.57,.36],[0,.5,-1],.038,r)},codru:t=>{let n=ih,r=(e,t,n,r=!0)=>Tg(e,.5,1.05,2.3,n,t,r?(e,t)=>Math.max(0,-t-.25)*.2:void 0);_h(t,[[.14,.95,1.02],[.3,.86,1.02],...r(1.05,.765,40).filter((e,t)=>t<=11||t>=32).sort((e,t)=>t.p[2]-e.p[2]).filter(e=>e.p[0]>.1&&e.p[2]<.86&&e.p[2]>-.93).map(e=>e.p),[.38,.72,-1]],.015,J),Sh(t,[[-.05,.98,1.02],[-.16,.9,1.1],[-.27,.78,1.07],[-.3,.68,1.04]],.02,J),t.dazu(H(.045,.036,.035,16),j,{x:-.3,y:.6,z:1.06}).dazu(G(.013,.004,9),J,{x:-.3,y:.632,z:1.06}),t.dazu(V([[0,.4,.1],[0,.28,.08],[0,.23,-.05],[0,.3,-.18],[0,.3,-.5]],.035,20,9),n);for(let[e,r]of[[.33,.09],[.3,-.25]])t.dazu(H(.047,.047,.04,8),n,{y:e,z:r,rx:e>.32?0:X/2});for(let e of[-.44,-.33,.33,.44])mh(t,[e,.36,1.19],p_,.018);t.dazu(H(.045,.045,.26,14),rh,{y:.455,z:1.12,rz:X/2}),Th(t,[0,.455,1.12],[1,0,0],.052,13,.009),Z(e=>t.dazu(H(.075,.075,.014,14),oh,{x:e*.135,y:.455,z:1.12,rz:X/2})),t.dazu(new Te(.045,.014,7,14,X*1.5),e(`#d8412f`),{y:.33,z:1.23,ry:X/2,rz:0}),Z(n=>{bh(t,[n*.4,.62,-.5],[n*.47,.42,-.62],.042),bh(t,[n*.36,.56,.72],[n*.44,.31,.78],.036);for(let r of[-.55,.1,.75]){let i=.47+Math.cos(r)*.528,a=-.66-Math.sin(r)*.528;t.dazu(z(.33,.012,.025,.004,1),e(`#23764d`,.3),{x:n*.72,y:i,z:a,rx:-r});for(let e of[.6,.84])gh(t,[n*e,i+.006,a],[0,Math.cos(r),-Math.sin(r)],.014,J)}t.dazu(K([n*.5,.72,-.66],[n*.6,.98,-.66],.014,6),oh)}),t.dazu(K([-.545,.745,.62],[-.575,.75,.18],.014,7),B(`#d8a566`)).dazu(z(.04,.075,.2,.018,2),B(`#c98f56`),{x:-.575,y:.75,z:.1});for(let e=0;e<12;e++)t.dazu(new _e(.014,.05,5).rotateZ(X/2),U(`#fff1cf`),{x:-.612,y:.73+e%2*.035,z:.025+Math.floor(e/2)*.03});for(let e of[.5,.26])Th(t,[-.56,.75,e],[0,0,1],.022,3,.007,uh);t.dazu(z(.15,.07,.1,.02),U(`#f2c14e`,.95),{x:-.19,y:.9,z:.93,ry:.3});for(let e=0;e<7;e++)t.dazu(P(.009,6,4),U(`#b98a24`),{x:-.24+e%4*.032,y:.935,z:.91+e%3*.022,sy:.3});t.dazu(z(.1,.035,.065,.015),e(`#f7a8b8`,.3),{x:.05,y:.9,z:1.05});{let e=U(`#f4efe2`,.95),n=U(`#3f86c6`,.95);t.dazu(z(.02,.26,.3,.008,1),e,{x:.578,y:.76,z:-.02}).dazu(z(.12,.02,.3,.008,1),e,{x:.53,y:.888,z:-.02});for(let e of[.66,.69,.72])t.dazu(z(.022,.012,.302,.003,1),n,{x:.579,y:e,z:-.02});for(let n=0;n<12;n++)t.dazu(new Si(.008,.03,.01),e,{x:.578,y:.618,z:-.155+n*.0245})}for(let e of r(1.1,.845,22))gh(t,e.p,e.n,.013,n);E_(t,.36,.71,-.93,.036),lg(t,[0,.99,.93],[0,.35,-1],.055,n);for(let[e,n]of[[.72,-1.035],[.98,-1.04]])t.dazu(G(.05,.013,14),J,{x:.42,y:e,z:n,rx:X/2});dg(t,.56,.6),xg(t,[-.28,.93,-.98],[-.05,.98,-1.1],.02)},indigo:t=>{let n=[[.42,.2],[.72,.24],[.93,.36],[1,.52]],r=(e,t)=>e>.3?t>.55?-(t-.55)*.1:t<-.6?(-t-.6)*.16:0:t>.6?(t-.6)*.09:0,i=(e,t,n)=>Tg(e,.36,1.34,1.75,n,t,r);for(let e of[.86,.5,.12,-.28,-.7,-1.02]){let i=Eg(n,.36,1.34,1.75,e,r);if(i.length>3){t.dazu(V(i,.012,22,5),ah);for(let e of[i[0],i[i.length-1]])gh(t,[e[0]*1.02,e[1]-.015,e[2]],[Math.sign(e[0]),0,0],.016,ih)}}_h(t,i(1.03,.503,40).map(e=>e.p),.007,T(`#d9d2c4`,.4),!0);for(let e of i(1.115,.54,40))gh(t,e.p,e.n,.009,ih);eg(t,[-1.45,-1,-.5,0,.5,1,1.45].map(e=>[Math.sin(e)*.254,.495+Math.cos(e)*.21,.72]),[0,0,.017],.3);for(let[e,n]of[[.49,.305],[.95,.212]])for(let r=-5;r<=5;r++){let i=r*.27;gh(t,[Math.sin(i)*n,.49+Math.cos(i)*n*.83,e],[Math.sin(i),Math.cos(i),.1],.009,ih)}Z(n=>{for(let r=0;r<4;r++){let i=n*.95;t.dazu(z(.014,.075,.018,.005,1),e(`#4f3399`,.3),{x:Math.sin(i)*(.285-r*.013),y:.49+Math.cos(i)*(.285-r*.013)*.82,z:.56+r*.04,rz:-i+X/2})}}),Z(e=>{xh(t,[[e*.1,.62,.42],[e*.3,.6,.25],[e*.375,.575,-.1],[e*.34,.6,-.55],[e*.44,.44,-.7]],.007,uh),Th(t,[e*.44,.362,-.38],p_,.052,7,.009,U(`#d8cdb2`,.95)),t.dazu(K([e*.36,.45,-.56],[e*.44,.38,-.56],.012,6),ih).dazu(K([e*.36,.45,-.2],[e*.44,.39,-.2],.012,6),ih),bh(t,[e*.24,.46,.92],[e*.4,.31,.98],.028,ih,ah),bh(t,[e*.26,.5,-.8],[e*.4,.37,-.72],.03,ih,ah)});for(let[e,n,r,i]of[[.03,-1.12,.4,`#b5652a`],[-.06,-1.05,2.2,`#8a9a3a`],[.07,-1,4,`#c98a2a`],[-.02,-.95,5.2,`#a5482a`],[.1,.98,1,`#8a9a3a`]])r1(t,[e,.6+(n<0?(-n-.6)*.12:0),n],r,i,1.1);hg(t,[0,.42,1.36],p_,.028),xg(t,[.27,.6,-.62],[.2,.63,-.95],.018),ug(t,[.33,.56,.36],[.44,.74,.38],.05,ih),lg(t,[.13,.62,.41],[0,.2,-1],.045,ih),lg(t,[-.13,.61,.41],[0,.2,-1],.036,ih),dg(t,.38,.5,.09);for(let[e,n]of[[-.05,.24],[-.12,.2],[-.2,.16]])Z(r=>gh(t,[r*.012,.56+n,-.94+e],[r,0,0],.011,ih));t.dazu(P(.03,10,7),g_,{y:.6,z:-1.41,sz:.6}).dazu(G(.032,.007,14),ih,{y:.6,z:-1.405})},scotty:t=>{let n=T(`#cfd6da`,.25),r=e(`#eef0ea`,.35),i=e(`#f0b33a`),a=(e,t,n)=>Tg(e,.41,.8,5,n,t);for(let n of[.31,.585])t.dazu(V(a(1.006,n,40).map(e=>e.p),.01,90,5,!0),e(`#58a832`,.34));for(let e of a(1.092,.645,20))mh(t,e.p,e.n,.012,n);Z(e=>{for(let n of[-.6,.6])t.dazu(H(.05,.04,.05,12),j,{x:e*.28,y:.2,z:n})}),Z(n=>{for(let r=0;r<5;r++)t.dazu(z(.022,.15,.014,.005,1),e(`#7bcf4c`,.32),{x:n*.424,y:.47,z:-.395+r*.1,ry:n*.6})});for(let e of[.31,.57])vh(t,[-.29,e,.822],p_,0,1);yh(t,[.2,.4,.875],[.2,.31,.875],.014,6,.004),t.dazu(K([.2,.3,.875],[.2,.58,.875],.008,6),J).dazu(P(.018,8,6),e(`#d8412f`),{x:.2,y:.585,z:.875});for(let e of[-.25,.25])for(let n of[.27,.61])mh(t,[e,n,.817],p_,.01);t.dazu(M([[.001,0],[.06,0],[.085,.05],[.1,.055],[.098,.062],[.08,.055],[.055,.012],[.001,.012]],20),J,{x:-.06,y:.27,z:.93}).dazu(P(.074,14,6),{farbe:`#8fd0ee`,rau:.05,art:`glatt`},{x:-.06,y:.312,z:.93,sy:.12});for(let e of[-.13,.01])t.dazu(V([[e,.325,.88],[e,.36,.85],[e,.34,.835]],.007,8,5),J);t.dazu(ht(.2,.026),e(`#fff3e2`,.45),{y:.875,z:.52});for(let e of[-.06,.06])eg(t,[[e,.84,.44],[e,.875,.47],[e,.908,.52],[e,.875,.57],[e,.84,.6]],[.012,0,0],.5);Z(e=>{mh(t,[e*.2,.846,.62],m_,.014,n),t.dazu(z(.02,.07,.05,.008,1),J,{x:e*.418,y:.7,z:.6}).dazu(z(.012,.12,.11,.01,1),i,{x:e*.468,y:.61,z:.02}),mh(t,[e*.476,.6,.02],[e,0,0],.013,J)}),Z(e=>{t.dazu(z(.1,.014,.12,.005,1),n,{x:e*.36,y:.685,z:-.66}),hh(t,[[e*.395,.69,-.62],[e*.395,.69,-.7],[e*.325,.69,-.62]],m_,.01,J),Th(t,[e*.36,.86,-.69],m_,.038,5,.008,U(`#c9ced2`,.5));for(let n of[.1,.05])t.dazu(G(.051,.006,14),ch,{x:e*n,y:1.09,z:-.72,ry:X/2})}),t.dazu(V([[.27,1.05,-.72],[.3,.98,-.77],[.3,.93,-.78]],.005,8,4),lh).dazu(z(.08,.12,.008,.004,1),h_,{x:.3,y:.87,z:-.785,rz:.12}).dazu(ng(.066,.066,.01),{farbe:`#fff`,rau:.6,art:`glatt`},{x:.3,y:.862,z:-.7905,ry:X,rz:-.12},L.pfoteHell);{let e=ph([.466,.57,-.3],[1,.05,0]);t.dazu(z(.34,.24,.014,.006,1),U(`#a8322a`,.95),e.l()).dazu(ng(.33,.23,.01,1,.7),{farbe:`#fff`,rau:.95},e.l(0,0,.009),L.decke).dazu(z(.34,.014,.12,.006,1),U(`#a8322a`,.95),{x:.42,y:.69,z:-.3,ry:X/2});for(let n=0;n<14;n++)t.dazu(new Si(.008,.035,.008),U(`#ffe9c4`,.95),e.l(-.16+n*.0247,-.135))}t.dazu(P(.06,12,9),uh,{x:-.47,y:.53,z:-.62,sy:1.2,sz:.9,sx:.7}).dazu(G(.028,.012,12),uh,{x:-.46,y:.61,z:-.62,rx:X/2}).dazu(V([[-.46,.615,-.62],[-.44,.67,-.62],[-.4,.68,-.62]],.006,8,4),lh),E_(t,.33,.44,-.81,.034),Z(e=>{T_(t,e*.2,.355,-.84),bh(t,[e*.34,.36,-.5],[e*.4,.2,-.52],.03,i)}),lg(t,[.14,.79,.29],[0,.4,-1],.045,r),dg(t,.42,.45),mg(t,[-.26,.36,.1])},chili:t=>{let n=T(`#d5dde2`,.18),r=e(`#e23b2c`,.25),i={farbe:`#fff`,rau:.6,art:`glatt`};t.dazu(z(.1,.1,.08,.02),ch,{x:-.31,y:1.08,z:-.985}).dazu(z(.05,.012,.014,.003,1),sh,{x:-.31,y:1.1,z:-1.026}).dazu(H(.022,.022,.006,14),ih,{x:-.31,y:1.1,z:-1.03,rx:X/2,rz:.4}),Sh(t,[[-.33,1.04,-1.02],[-.37,.94,-1.03],[-.33,.86,-1],[-.27,.9,-.97]],.024,J),Z(n=>{t.dazu(H(.05,.05,.03,14),ch,{x:n*.47,y:1.11,z:-.95,rz:X/2});for(let r=0;r<5;r++)t.dazu(G(.0455,.005,12),e(`#b9281c`,.3),{x:n*(.4-r*.022),y:1.11,z:-.95,ry:X/2})}),Z(e=>{for(let[n,i]of[[.36,.95],[.455,-.715]])t.dazu(P(.036,10,7),r,{x:e*n,y:.86,z:i});for(let n=0;n<9;n++)for(let r of[.476,.668]){let i=(r-.38)/.48,a=.36+i*.1,o=n/8;t.dazu(new Si(.02,.018,.018),rh,{x:e*(a+(a*.8-a)*o),y:r,z:-.62-i*.1+(1.42+i*.26)*o})}});for(let e=0;e<6;e++)t.dazu(K([-.33,.255,-.4+e*.16],[.33,.255,-.4+e*.16],.007,5),n);for(let[e,n,r]of[[.17,.1,`#2c74d6`],[.03,.16,`#f0b33a`],[-.13,.06,`#2f9c6a`],[.1,-.08,`#d8412f`]])wg(t,[e,.315,n],.05,.1,r);wg(t,[-.1,.312,-.16],.05,.12,`#8a5ac0`,{rx:X/2}),t.dazu(z(.17,.26,.13,.01,1),h_,{x:-.15,y:.78,z:.76,rx:.1});for(let e=0;e<6;e++)t.dazu(new _e(.018,.03,4),h_,{x:-.22+e*.028,y:.92,z:.71+e%2*.12});vg(t,[-.12,1.12,.79],[-.17,.85,.77],[1,.1,0],.06),t.dazu(z(.09,.17,.09,.006,1),i,{x:.02,y:.79,z:.78,ry:.2}).dazu(z(.092,.06,.092,.004,1),e(`#2c74d6`,.5),{x:.02,y:.74,z:.78,ry:.2}).dazu(new ue(.02,.064,.05,4,1).rotateY(X/4),i,{x:.02,y:.9,z:.78,ry:.2}),t.dazu(V([[.3,.88,.6],[.38,.87,.6],[.42,.78,.6],[.4,.68,.62],[.44,.62,.61]],.02,18,4),i),t.dazu(z(.05,.4,.006,.002,1),U(`#a8a090`,.45),{y:.59,z:.585}),Z(e=>{t.dazu(z(.006,.05,1.05,.002,1),U(`#b9b09c`,.45),{x:e*.345,y:.7}),Sg(t,[e*.392,.842,-.28],[e*.68,.73,0],.13,h_,.4)}),yg(t,[-.39,.85,.22],.3,1.2),bg(t,[.44,.7,-.5],.055,`#2f9c93`),t.dazu(V([[.45,.76,-.5],[.47,.82,-.5],[.46,.87,-.5]],.006,6,4),J),Z(e=>{for(let r of[.66,-.6]){let i=r>0?.19:.27,a=r>0?.39:.43;t.dazu(z(.014,.2,.09,.005,1),n,{x:e*a,y:i+.05,z:r,rx:.1}).dazu(K([e*.33,.27,r],[e*a,.3,r],.018,7),n),mh(t,[e*(a+.008),i,r],[e,0,0],.018,J)}hh(t,[[e*.155,.71,.915],[e*.155,.54,.965]],[0,.32,1],.012,J),hh(t,[[e*.462,.7,.05],[e*.462,.7,-.29]],[e,-.2,0],.011,J),t.dazu(H(.034,.034,.05,10),ch,{x:e*.36,y:.24,z:0}),T_(t,e*.26,.435,-.8)}),E_(t,.36,.47,-.74,.032),lg(t,[.13,.86,.6],[0,.4,-1],.045),_g(t,[.44,.98,-.82],.03)},thymi:(t,n)=>{let r=e(`#e8892b`,.2),i=J,a=U(`#9c6a34`,.75);Z(e=>{let n=e<0?-.52:0;e<0&&t.dazu(V([[n,.72,0],[n-.05,.86,-.06],[n-.05,.86,-.3],[n,.72,-.36]],.02,20,8),uh)});for(let e=0;e<34;e++){let n=e/34*X*2;Math.cos(n)>.86||t.dazu(new Te(.047,.008,4,9),a,{x:Math.cos(n)*.505,y:.75+(Math.sin(n)<-.3?.03:0),z:Math.sin(n)*.595-.2,ry:-n,rx:.25})}for(let e=0;e<13;e++)t.dazu(new Si(.01,.04,.012),U(`#ffe08a`,.95),{x:.552,y:.475+e%2*.012,z:-.03-e*.034});pg(t,[.572,.63,-.33],[1,0,0],.11,.2);for(let e=0;e<12;e++)t.dazu(new Si(.004,.006,.018),U(`#ffe08a`),{x:.571,y:.775,z:-.06-e*.032});t1(t,[[-.3,.72,-.48],[-.42,.85,-.54],[-.57,.76,-.54],[-.6,.6,-.48],[-.61,.5,-.38],[-.61,.51,-.26],[-.6,.6,-.18]],9);for(let e=0;e<6;e++)t.dazu(new Si(.29,.01,.022),j,{y:.341,z:.27+e*.045});{let e=ph([0,.33,.575],[0,.2,1]);t.dazu(V([[-.24,.05],[-.282,.26],[-.25,.5],[-.12,.6],[.12,.6],[.25,.5],[.282,.26],[.24,.05]].map(([t,n])=>e.o(t,n,.004)),.013,40,6),i),hh(t,[e.o(-.18,.08,.035),e.o(.18,.08,.035),e.o(-.2,.44,.035),e.o(.2,.44,.035)],[0,.2,1],.013,i);for(let n=-2;n<=2;n++)t.dazu(z(.13,.012,.012,.004,1),i,e.l(0,.07+(n+2)*.022,.036))}Z(e=>{yh(t,[e*.12,.3,.915],[e*.12,.47,.835],.034,6,.006,i),mh(t,[e*.14,.27,.92],[e,0,0],.022,rh),bh(t,[e*.26,.38,-.42],[e*.38,.27,-.52],.034,r),ug(t,[e*.17,n.y+.01,n.z+.04],[e*.3,n.y+.2,n.z+.08],.052),t.dazu(V([[e*.2,n.y+.01,n.z+.05],[e*.3,n.y,n.z+.075],[e*.36,n.y-.01,n.z+.06]],.008,8,5),i),xh(t,[[e*.18,n.y,n.z+.05],[e*.19,n.y-.08,n.z+.1],[e*.16,.9,.62],[e*.13,.72,.72],[e*.13,.5,.83]])});for(let e=0;e<5;e++)t.dazu(z(.13,.012,.15,.004,1),T(`#aeb7bc`,.4),{x:-.27,y:.24+e*.022,z:-.24});t.dazu(H(.07,.07,.12,14),rh,{x:-.27,y:.24,z:-.38,rz:X/2}),xh(t,[[-.27,.34,-.2],[-.32,.38,-.12],[-.24,.35,.02]]),t.dazu(K([-.22,.28,.1],[-.36,.14,-.06],.012,6),i),t.dazu(P(.032,11,7),g_,{y:.575,z:-.87,sz:.6}).dazu(G(.034,.008,14),i,{y:.575,z:-.865});for(let e of[-.8,-.62])T_(t,.4,.24,e,.05);lg(t,[0,1.03,.63],[0,.6,-.8],.045),hg(t,[.13,.6,.625],[0,.2,1],.03),mg(t,[.36,.46,.13],.045),gg(t,[0,.92,.625],p_,.112,e(`#d8412f`,.5),!1)},mango:(t,n)=>{let r=e(`#1f8a86`,.24),i=.06,a=T(`#aeb7bc`,.4);Ch(t,.175,[[.315,-.1],[.24,-.025],[.165,-.1],[.218,-.62],[.28,-.685],[.342,-.62]]),wh(t,[.175,.28,-.62],.055,12),wh(t,[.175,.24,-.1],.07,14),bh(t,[-.02,.57,-.44],[-0,.29,-.61],.036),bh(t,[.22,.57,-.44],[.23,.29,-.61],.036);for(let e of[-.07,.11])yh(t,[e,.5,-.4],[e,.58,-.42],.022,4,.006);t.dazu(z(.15,.04,.13,.015),rh,{x:i,y:.4,z:.07}).dazu(H(.011,.014,.05,8),U(`#fffaf0`,.3),{x:i,y:.44,z:.13,rx:.5}),xh(t,[[i,.46,.145],[.13,.5,.16],[.16,.44,.06],[.16,.34,-.06]],.007,e(`#e2583a`,.4)),xh(t,[[.009999999999999995,.56,.18],[-.06,.48,.12],[-.04000000000000001,.36,.08]],.008,e(`#e9d9a0`,.3)),t.dazu(V([[i,.3,.15],[.08,.26,.23],[.2,.2,.18],[.27,.19,-.05],[.3,.19,-.28]],.024,24,8),J);for(let e=0;e<6;e++){let n=e*1.047;mh(t,[-.04000000000000001,.24+Math.cos(n)*.075,-.1+Math.sin(n)*.075],[-1,0,0],.009,J)}for(let e=0;e<4;e++)t.dazu(z(.2,.01,.18,.004,1),a,{x:i,y:.254+e*.03,z:.06});Z(e=>{t.dazu(z(.02,.1,.14,.018,2),j,{x:i+e*.1,y:.6,z:.17,rx:-.75}).dazu(wr(.035),{farbe:`#fff`,rau:.3,art:`glatt`},{x:i+e*.106,y:.665,z:.285,ry:e*X/2},L.pfote)}),t.dazu(V([[-.14,.655,-.04],[-.145,.655,-.48],[-.1,.655,-.52],[.14,.655,-.52],[.185,.655,-.48],[.18,.655,-.04]],.008,30,5),lh);for(let e of[-.08,.02,.12])t.dazu(K([e,.672,-.05],[e,.672,-.32],.006,4),U(`#5c3018`));Z(e=>{t.dazu(V([[e*.2,n.y+.01,n.z+.05],[e*.28,n.y,n.z+.075],[e*.34,n.y-.01,n.z+.06]],.008,8,5),J),xh(t,[[e*.2,n.y,n.z+.05],[e*.13,n.y-.04,n.z+.13],[e*.03+.03,.76,.56],[.12+e*.09,.36,.76]])}),ug(t,[.16,n.y+.01,n.z+.04],[.28,n.y+.2,n.z+.07]),ug(t,[-.16,n.y+.01,n.z+.04],[-.28,n.y+.2,n.z+.07]),lg(t,[.05,.985,.56],[0,.7,-.7],.045),_g(t,[-.1,n.y+.05,n.z+.04],.026);for(let e of[.02,.22])yh(t,[e-(e-.05)*.1,.36,.745],[e*.7,.56,.65],.033,7,.006,J),mh(t,[e+Math.sign(e-.1)*.03,.28,.78],[Math.sign(e-.1),0,0],.02),t.dazu(K([e,.28,.78],[e,.33,1.08],.007,5),J).dazu(K([e,.28,-.62],[e,.42,-.9],.007,5),J);Z(e=>t.dazu(new Te(.035,.011,5,12).scale(1.3,.8,1),U(`#d8412f`,.95),{x:i+e*.04,y:.83,z:-.82,rx:.4,rz:e*.4})),t.dazu(ng(.09,.09,.008),{farbe:`#fff`,rau:.7,art:`glatt`},{x:.15,y:.8065,z:-.74,rx:-X/2},L.pfoteHell);for(let e of[.16,-.3])Th(t,[-.27,.385,e],[1,0,0],.034,3,.009),t.dazu(z(.014,.33,.045,.004,1),oh,{x:-.274,y:.52,z:e}),hh(t,[[-.266,.42,e],[-.266,.62,e]],[1,0,0],.009);for(let[e,n,r,i]of[[-.6,.645,.25,.4],[-.5,.75,.25,2],[-.42,.65,.12,1]])r1(t,[e,n,r],i,`#6d9a3f`,.8);xg(t,[-.42,.7,.4],[-.6,.7,.36],.018),t.dazu(new Te(.055,.013,6,16,X*1.45),oh,{x:-.52,y:.5,z:-.512,ry:X,rz:-.72});for(let e=0;e<5;e++){let n=.35+e*.6;gh(t,[-.52+Math.cos(n)*.055,.5+Math.sin(n)*.055,-.525],f_,.007,sh)}bh(t,[-.72,.42,-.12],[-.79,.22,-.12],.03,r),T_(t,.32,.275,-.86,.05),T_(t,.32,.22,-.66,.05),Sg(t,[-.762,.44,-.2],[-1,0,0],.09,B(`#d9a566`),1.5)},kiki:t=>{let n=1.02,r=(e,t,r)=>[e,.6+Math.cos(n)*t+Math.sin(n)*r,-.76-Math.sin(n)*t+Math.cos(n)*r],i=[0,Math.sin(n),Math.cos(n)],a=(e,t,n)=>Tg(e,.45,.72,9,n,t),o=U(`#f0d9a8`,.95),s={...uh};for(let e of[.31,.57])for(let n of a(1.004,e,66))t.dazu(new Si(.026,.006,.005),o,{...ph(n.p,n.n).l()});t.dazu(V(a(1.006,.29,40).map(e=>e.p),.016,80,6,!0),s),Z(e=>{for(let n of[-.68,.68])for(let[r,i]of[[.38,.6],[.3,.9],[.3,.3]])gh(t,[e*(.415+Math.sin(i)*.098),r,n+Math.sign(n)*Math.cos(i)*.098],[e*Math.sin(i),.1,Math.sign(n)*Math.cos(i)],.012,J)}),Z(e=>{for(let i=0;i<12;i++)t.dazu(new Si(.006,.026,.005),o,{...ph(r(e*.385,.05+i*.049,-.068),[0,-Math.sin(n),-Math.cos(n)]).l()});t.dazu(K([e*.462,.6,-.48],[e*.462,.84,-.8],.01,6),ih).dazu(K([e*.462,.84,-.8],r(e*.455,.36,0),.01,6),ih),mh(t,[e*.47,.84,-.8],[e,0,0],.014,ih),mh(t,[e*.468,.61,-.48],[e,0,0],.012,ih);for(let i of[.05,.6])for(let[a,o]of[[.045,.06],[-.045,.06]])gh(t,r(e*.41+a,i+o*Math.sign(i-.3)*-1,-.066),[0,-Math.sin(n),-Math.cos(n)],.01,J)});{let e=r(.13,.25,.11);yg(t,[e[0],e[1]-.02,e[2]],.2,1.25,`#b9b0c8`)}for(let e=0;e<11;e++){let n=r(-.24+e*.048,.262,.098);t.dazu(new Si(.03,.006,.004),U(`#a4632f`),{...ph(n,i).l()})}for(let e of[-.2,.2])vh(t,[e,.6,-.735],[0,.5,-1],X/2,1.1,ih);t.dazu(z(.11,.09,.02,.012,1),ih,{y:.6,z:.745}).dazu(wr(.012),sh,{x:.02,y:.6,z:.757}).dazu(H(.007,.007,.05,7),J,{x:.02,y:.6,z:.78,rx:X/2}).dazu(G(.018,.005,12),J,{x:.02,y:.6,z:.815,ry:X/2}),hg(t,[.02,.585,.82],p_,.022);for(let e of[-.24,.24])for(let n=0;n<4;n++)t.dazu(wr(.007),sh,{x:e,y:.33+n*.04,z:.7412});t.dazu(V([[.13,.5,.78],[.17,.44,.8],[.2,.4,.8]],.005,8,4),lh).dazu(z(.075,.11,.01,.01,1),e(`#2f9c93`,.4),{x:.21,y:.34,z:.8,rz:.2}).dazu(ng(.055,.055,.01),{farbe:`#fff`,rau:.5,art:`glatt`},{x:.21,y:.335,z:.807,rz:.2},L.pfoteHell);for(let n of[-.45,.45])for(let r of[.5,-.46]){let i=Math.sign(n);Z(e=>{t.dazu(new Te(.024,.006,5,10).scale(1.3,.8,1),U(`#fff4dc`,.95),{x:n+e*.028,y:.445,z:r+.012,rz:e*.5,rx:-.3}).dazu(V([[n+e*.01,.44,r+.015],[n+e*.04,.4,r+.05],[n+e*.05,.36,r+.07]],.005,6,4),U(`#fff4dc`,.95));for(let i=0;i<3;i++)gh(t,[n+e*.066,.36+i*.045,r+.03-i*.02],[e*.5,.3,1],.009,J)}),t.dazu(z(.15,.05,.1,.012,1),s,{x:n,y:.258,z:r-.14}).dazu(wr(.034),{farbe:`#fff`,rau:.5,art:`glatt`},{x:n+i*.0965,y:.4,z:r-.09,ry:i*X/2},L.stern);for(let a of[.11,-.11])t.dazu(H(.03,.036,.045,10),e(`#2f9c93`,.5),{x:n,y:.155,z:r+a}),mh(t,[n+i*.085,.105,r+a],[i,0,0],.02,J);t.dazu(z(.02,.12,.1,.006,1),rh,{x:n-i*.075,y:.31,z:r-.05})}bg(t,[.28,.41,-.58],.07,`#ffb52e`),wg(t,[-.3,.42,-.58],.05,.08,`#2c74d6`),t.dazu(z(.2,.025,.14,.004,1),{farbe:`#f0e6cc`,rau:.7,art:`glatt`},{x:-.26,y:.66,z:.36,ry:.3,rx:.08}).dazu(ng(.19,.13,.005,1,.7),{farbe:`#fff`,rau:.7,art:`glatt`},{x:-.26,y:.674,z:.36,ry:.3,rx:-X/2+.08},L.zeitung),vg(t,[-.12,.69,.4],[-.3,.68,.33],[.35,0,-.93],.035),Z(e=>{T_(t,e*.22,.355,-.76,.048);for(let n=0;n<14;n++)t.dazu(new Si(.008,.03,.007),U(`#fff4dc`,.95),{x:e*.285,y:.64+Math.cos(n*.45)*.07,z:.55+Math.sin(n*.45)*.07,rx:n*.45,rz:X/2})}),E_(t,.34,.5,-.735,.03),lg(t,[.12,.72,.44],[0,.4,-1],.04,ih)},rosso:t=>{let n=e(`#e8431f`,.22),r=e(`#ffd23c`,.28),i=U(`#23262b`,.45);Ch(t,.41,[[.468,.62],[.36,.728],[.252,.62],[.232,-.6],[.29,-.66],[.348,-.6]],.036),wh(t,[.41,.29,-.6],.055,12),wh(t,[.41,.36,.62],.1,20),yh(t,[.4,.3,.06],[.4,.24,0],.012,5,.004),Z(e=>{for(let[n,r,i]of[[.62,.285,.258],[.1,.342,.255],[-.42,.34,.262],[-.84,.292,.34]])t.dazu(new Te(.032,.009,5,12),oh,{x:e*(r-.03),y:i,z:n,ry:X/2});t.dazu(new Te(.038,.01,5,12),oh,{x:e*.3,y:.34,z:-.625,rx:X/2}).dazu(si([[0,0],[.13,0],[0,.13]],.008,.002,!1),n,{x:e*.305,y:.31,z:-.6,ry:-X/2})}),t.dazu(V([[.24,.915,-.77],[.14,.98,-.785],[0,1,-.79],[-.14,.98,-.785],[-.24,.915,-.77]],.052,18,10),i);for(let e of[-.2,-.1,0,.1,.2])t.dazu(G(.054,.006,12),r,{x:e,y:1-e*e*1.35,z:-.788,ry:X/2,rz:0});t.dazu(V([[-.66,.79,-.85],[-.4,.81,-.83],[-.1,.785,-.85],[.2,.81,-.83],[.46,.79,-.86],[.62,.83,-.84]],.024,34,7),B(`#8a5f38`)).dazu(V([[.36,.8,-.85],[.46,.87,-.9],[.5,.95,-.9]],.012,8,5),B(`#8a5f38`)).dazu(V([[-.46,.8,-.84],[-.54,.88,-.86],[-.55,.95,-.83]],.013,8,5),B(`#7a5230`));for(let e of[-.655,.615])t.dazu(wr(.022),U(`#ecd2a0`),{x:e+Math.sign(e)*.007,y:e>0?.83:.79,z:e>0?-.84:-.85,ry:Math.sign(e)*X/2});Z(e=>Th(t,[e*.3,.8,-.8],[1,0,0],.05,5,.01)),r1(t,[.51,.97,-.9],.3,`#6d9a3f`),r1(t,[-.56,.96,-.83],2.3,`#7faa4a`),Z(e=>{t.dazu(H(.083,.083,.012,22),i,{x:e*.584,y:.29,z:.14,rz:X/2}).dazu(wr(.074),{farbe:`#fff`,rau:.5,art:`glatt`},{x:e*.5915,y:.29,z:.14,ry:e*X/2},L.nr11);for(let n of[-.17,.45])for(let r of[.2,.34])mh(t,[e*.582,r,n],[e,0,0],.012,J);for(let n=0;n<3;n++)t.dazu(z(.012,.012,.1,.004,1),i,{x:e*.582,y:.33-n*.022+.01,z:.33});for(let n of[-.45,-.15])yh(t,[e*.18,.225,n],[e*.18,.28,n],.028,3,.007);hh(t,[[e*.2,.68,-.66],[e*.2,.42,-.605]],[0,-.22,-1],.014,J)});for(let e=-2;e<=2;e++)t.dazu(z(.05,.34,.03,.012,1),{...i,art:`stoff`},{x:e*.085,y:.53,z:-.562,rx:-.22});fg(t,[-.36,.28,-.02],[-.42,.6,.04],`ball`),xh(t,[[-.37,.34,-.02],[-.42,.24,-.2],[-.4,.24,-.45],[-.46,.32,-.58]]),t.dazu(br(.034,.12,12),e(`#2c74d6`,.35),{x:-.34,y:.4,z:.26,rx:.15}).dazu(H(.018,.024,.04,10),J,{x:-.34,y:.5,z:.275,rx:.15});for(let e of[.36,.44])t.dazu(G(.037,.006,14),J,{x:-.34,y:e,z:.26,rx:X/2});Z(e=>{t.dazu(H(.043,.043,.05,12),ch,{x:e*.335,y:.24,z:1.06,rx:X/2}),mh(t,[e*.335,.285,1.06],m_,.012,J),Th(t,[e*.14,.25,1.32],[1,0,0],.036,5,.008,U(`#e9e2cf`,.7)),bh(t,[e*.3,.42,.8],[e*.42,.24,.88],.03,r),mh(t,[e*.17,.6,1.075],[0,.35,1],.012,rh)}),E_(t,.24,.42,-.9,.03),xh(t,[[.18,.59,-.99],[.3,.62,-.98],[.34,.5,-.9],[.3,.42,-.8]],.012),lg(t,[.14,.6,-.97],[0,.4,-1],.024),t.dazu(z(.02,.06,.1,.006,1),J,{x:.18,y:.605,z:-1.03,rx:.4}),hg(t,[0,.42,1.165],p_,.03)},fjord:t=>{let n=B(`#d8a566`),r=B(`#b67b45`),i=B(`#4fa8d8`,.5);Z(e=>{for(let n=0;n<7;n++)for(let[r,i]of[[.53,.497],[.84,.56]])mh(t,[e*i,r,-.66+n*.22],[e,.2,0],.009,oh);for(let n of[-1,1])t.dazu(z(.014,.09,.12,.004,1),oh,{x:e*.555,y:.82,z:n*.7,rz:-e*.2}).dazu(z(.12,.08,.012,.004,1),oh,{x:e*.43,y:.8,z:n*.796}),hh(t,[[e*.4,.8,n*.8],[e*.46,.8,n*.8]],[0,0,n],.009,J)});for(let e=-2;e<=2;e++)t.dazu(z(.15,.012,1.44,.004,1),e%2?n:r,{x:e*.165,y:.474});eg(t,[[-.46,.8,.8],[-.36,.765,.81],[-.26,.78,.808],[-.2,.8,.8]],[0,.014,0]),eg(t,[[.46,.8,.8],[.36,.765,.81],[.26,.78,.808],[.2,.8,.8]],[0,.014,0]),Z(e=>{for(let[n,r]of[[.42,.75],[.34,.73],[.26,.742]])_g(t,[e*n,r,.825],.026)}),Z(e=>{t.dazu(V([[e*.36,.215,-.9],[e*.36,.135,-.7],[e*.36,.115,0],[e*.36,.125,.75],[e*.36,.23,1.08]],.012,28,5),J);for(let n of[-.4,.3])t.dazu(G(.037,.009,12),oh,{x:e*.36,y:.155,z:n}),mh(t,[e*.36,.4,n+.03],p_,.012);Th(t,[e*.36,.5,1.19],[1,0,0],.037,5,.008),bh(t,[e*.3,.42,-.58],[e*.42,.3,-.58],.032,i),bh(t,[e*.3,.41,.62],[e*.42,.27,.62],.032,i)}),Th(t,[0,.48,1.1],[0,.45,.89],.03,9,.008,uh),t.dazu(K([.6,.62,.62],[.6,.7,-.2],.014,7),n).dazu(z(.02,.19,.2,.012,1),e(`#d8412f`,.35),{x:.6,y:.71,z:-.3,rx:.1}).dazu(z(.02,.03,.1,.012,1),n,{x:.6,y:.615,z:.65,rx:X/2});for(let e of[.44,0])Th(t,[.59,.625+(.62-e)*.1,e],[0,-.1,1],.022,3,.008);t.dazu(M([[.001,0],[.07,0],[.09,.05],[.105,.055],[.1,.062],[.06,.012],[.001,.012]],20),J,{x:-.585,y:.68,z:.2,rz:X/2}).dazu(V([[-.6,.78,.2],[-.6,.86,.2],[-.56,.87,.2]],.006,8,4),lh).dazu(H(.045,.045,.18,14),e(`#2f7a5a`,.3),{x:-.6,y:.66,z:-.1}).dazu(H(.036,.042,.06,14),J,{x:-.6,y:.78,z:-.1});for(let e of[.61,.71])t.dazu(G(.049,.007,14),uh,{x:-.6,y:e,z:-.1,rx:X/2});for(let e of[-.42,.42])for(let n=0;n<4;n++){let r=n*1.571+.78;t.dazu(K([e+Math.cos(r)*.058,.87,.72+Math.sin(r)*.058],[e+Math.cos(r)*.055,1.015,.72+Math.sin(r)*.055],.005,4),ch)}for(let e of[-.24,.24])t.dazu(z(.036,.034,.012,.004,1),ih,{x:e,y:1.015,z:-.7,rx:-1.2});Z(e=>{for(let n=0;n<4;n++)t.dazu(G(.02+n*.022,.006,14),U(`#5f8a40`,.95),{x:e*.371,y:.93,z:-.68,ry:X/2})});for(let e=0;e<6;e++){let n=e*1.047;mh(t,[Math.cos(n)*.07,.76+Math.sin(n)*.07,-1.03],f_,.01),t.dazu(new Si(.012,.012,.16),rh,{x:Math.cos(n)*.1,y:.76+Math.sin(n)*.1,z:-.92,rz:n})}xh(t,[[.06,.7,-.88],[.14,.6,-.84],[.2,.5,-.8],[.22,.47,-.7]],.009),t.dazu(z(.2,.03,.12,.008,1),oh,{y:.485,z:-.83}),hh(t,[[-.08,.5,-.83],[.08,.5,-.83]],m_,.013,J),xg(t,[-.2,.52,.5],[.1,.52,.6],.022),pg(t,[.12,.628,-.06],m_,.14,.2),Z(e=>T_(t,e*.26,.415,-.9)),E_(t,.42,.8,-.81,.028),dg(t,.55,.5),Sg(t,[-.24,.4805,.32],m_,.16,n,.4)},lavanda:t=>{let n=(e,t,n)=>{let r=Math.sin(n*X*.5)*(1-.09*t*n*n),i=.3+(1-Math.cos(n*X*.5))*.44-.055*t*n*n*n;return[Math.cos(e)*r*.62,i,Math.sin(e)*r*1.02]},r=U(`#ffe9b8`,.95);for(let e=0;e<8;e++){let i=e/8*X*2;t.dazu(V([0,.2,.4,.6,.8,1].map(e=>{let t=n(i+e/8*X*2,Math.sin(e*X),1);return[t[0]*1.005,t[1],t[2]*1.005]}),.011,14,5),r);for(let e=1;e<6;e++){let r=e/6,a=n(i+r/8*X*2,Math.sin(r*X),1);t.dazu(P(.014,7,5),U(e%2?`#ffc93a`:`#fff6ea`,.95),{x:a[0]*1.02,y:a[1]-.022,z:a[2]*1.02})}for(let e of[-1,1])for(let a=0;a<9;a++){let o=.4+a*.065,s=n(i+e*.045,.14,o),c=n(i+e*.045,.14,o+.03),l=[c[0]-s[0],c[1]-s[1],c[2]-s[2]];t.dazu(new Si(.006,.006,.024),r,{...ph([s[0]*1.006,s[1]-.006,s[2]*1.006],l).l()})}let a=n(i,0,.62);t.dazu(P(.022,8,6),J,{x:a[0]*1.02,y:a[1]-.016,z:a[2]*1.02}),gh(t,[a[0]*1.05,a[1]-.02,a[2]*1.05],[a[0],-.2,a[2]],.013,ih)}Z(n=>{bh(t,[n*.22,.36,.6],[n*.34,.21,.64],.028,e(`#7d5cc0`)),bh(t,[n*.22,.38,-.56],[n*.34,.25,-.58],.03,e(`#7d5cc0`)),T_(t,n*.18,.335,-.78)});for(let e of[.6,.2,-.3])Th(t,[0,.27,e],p_,.038,4,.009);Th(t,[0,.55,-.64],m_,.032,6,.01),mh(t,[0,.27,.735],p_,.02,ih),t.dazu(V([[-.3,.7,.62],[-.33,1,.8],[-.3,1.2,1.05],[-.24,1.26,1.26]],.009,22,6),B(`#c98f56`)),Th(t,[-.305,.76,.655],[0,1,.5],.015,6,.007,uh),t.dazu(V([[-.24,1.26,1.26],[-.235,1.12,1.28],[-.24,1,1.27]],.003,8,3),lh),yg(t,[-.24,.92,1.25],2.6,1.1,`#e8a03a`),Cg(t,[-.24,.94,1.27],[-.2,.8,1.3],[1,0,0],`#8c68d8`),Cg(t,[-.24,.94,1.27],[-.28,.81,1.27],[1,0,0],`#2f9c93`),Z(e=>t.dazu(new Te(.045,.014,5,14).scale(1.35,.8,1),U(`#8c68d8`,.9),{x:-.02+e*.055,y:.755,z:.95,rz:e*.35,rx:-.2})),t.dazu(P(.018,8,6),U(`#7d5cc0`,.9),{x:-.02,y:.755,z:.955});for(let e of[1,3,5,7]){let r=n(e/8*X*2,0,1);_g(t,[r[0]*1.05,r[1]-.05,r[2]*1.05],.022)}bg(t,[.24,.42,-.52],.07,`#ffc93a`),ug(t,[.36,.66,.52],[.46,.86,.52],.045,ih),lg(t,[.13,.6,.52],[0,.5,-1],.04,ih),dg(t,.42,.44,.1),E_(t,.3,.62,-.93,.026)},umbra:t=>{let n=.62,r=e(`#2f6f8f`,.38),i=e(`#f2b705`,.35),a=(e,t,r=.43)=>[Math.sin(e)*r,n+Math.cos(e)*r,t];for(let e of[.4,.64,.94])for(let n=0;n<14;n++){let r=n/14*X*2;gh(t,a(r,e,.432),[Math.sin(r),Math.cos(r),0],.011,oh)}for(let e of[-.58,-.86])for(let n=0;n<12;n++){let r=n/12*X*2;gh(t,a(r,e,.432),[Math.sin(r),Math.cos(r),0],.011,oh)}_h(t,[a(2.3,.98),a(2.3,-.9)],.01);for(let[e,i]of[[.385,.012],[.33,.007]])t.dazu(G(e,i,34),r,{y:n,z:-.892});for(let e=0;e<12;e++)mh(t,a((e+.5)/12*X*2,-.893,.408),f_,.016,rh);E_(t,.24,.42,-.915,.045),t.dazu(H(.034,.034,.06,6),ih,{x:.2,y:.86,z:-.935,rx:X/2}),Sh(t,[[.16,.85,-.93],[.05,.79,-.925],[-.06,.85,-.91]],.02,J),mh(t,[-.06,.855,-.893],f_,.014,J),Z(n=>{for(let r=0;r<3;r++){let i=.61+r*.13;t.dazu(H(.012,.014,.05,8),U(`#fffaf0`,.3),{x:n*.215,y:1.12,z:i,rz:-n*.6}),xh(t,[[n*.23,1.145,i],[n*.22,1.22,i-.03],[n*.1,1.22,i-.05-r*.03],[0,1.12,.5]],.0075,e(`#ff8a2a`,.4))}for(let e=0;e<4;e++)mh(t,[n*.225-n*.02,1.088,.57+e*.113],[n*.56,.83,0],.01,J)}),t.dazu(H(.05,.056,.07,14),ch,{y:1.12,z:.5}).dazu(H(.055,.055,.03,16),J,{y:1.12,z:.985,rx:X/2}).dazu(H(.04,.04,.03,16),J,{x:.13,y:1.02,z:.985,rx:X/2}).dazu(H(.04,.04,.03,16),J,{x:-.13,y:1.02,z:.985,rx:X/2}).dazu(V([[0,1.178,.985],[.165,1.05,.985],[.13,.98,.985],[-.13,.98,.985],[-.165,1.05,.985]],.01,40,5,!0),j),xh(t,[[-.1,1,.95],[-.24,1.02,.98],[-.26,.9,1],[-.2,.8,1]],.022),mg(t,[0,1.225,.74],.052);for(let e=0;e<8;e++){let r=(e+.5)/8*X*2;mh(t,[Math.sin(r)*.375,n+Math.cos(r)*.375,.975],p_,.015,rh)}for(let e of[-.17,.13])t.dazu(z(.5,.014,.014,.004,1),J,{y:n+e,z:1});t.dazu(ht(.09,.018),J,{y:1.105,z:1.02,ry:X/2}),Z(e=>{for(let n of[.12,-.3,-.62])T_(t,e*.56,n>0?.51:n>-.4?.485:.497,n,.057);bh(t,[e*.3,.5,.9],[e*.42,.28,.98],.036,i),bh(t,[e*.36,.66,-.52],[e*.5,.46,-.62],.044,i),ug(t,[e*.36,.86,.4],[e*.5,1.06,.4],.056)}),Z(e=>{for(let r=0;r<4;r++){let i=e*(1.05+r*.13);t.dazu(z(.02,.05,.15,.007,1),ch,{x:Math.sin(i)*.435,y:n+Math.cos(i)*.435,z:.51,rz:-i+X/2})}{let n=e*1.25,r=[Math.sin(n),Math.cos(n),0],i=ph(a(n,-.12,.436),r);t.dazu(z(.17,.13,.008,.004,1),oh,i.l());for(let e of[-.07,.07])for(let n of[-.05,.05])gh(t,i.o(e,n,.004),r,.011,J)}}),t.dazu(H(.055,.055,.12,14),{farbe:`#e9c98a`,rau:.08,art:`glatt`},{x:-.3,y:1.06,z:-.76,rz:.5}).dazu(H(.058,.058,.03,14),e(`#d8412f`),{x:-.336,y:1.125,z:-.76,rz:.5}),eg(t,[a(-1,-.76,.44),[-.37,1.06,-.76],[-.3,1.12,-.76],[-.22,1.07,-.76],a(-.3,-.76,.44)],[0,0,.014],.6),Z(e=>{for(let n=0;n<9;n++)t.dazu(new Si(.008,.006,.03),lh,{x:e*.41,y:.823,z:-.5+n*.1})}),fg(t,[-.26,.62,.14],[-.28,.98,.1]),lg(t,[.12,.98,.37],[0,.3,-1],.048),lg(t,[-.12,.98,.37],[0,.3,-1],.048),gg(t,[0,1.03,-.76],m_,.04,e(`#d8412f`,.5),!1)},figo:e=>{let t=B(`#6f5233`),n=U(`#1f9a94`,.95);for(let t=0;t<=18;t++){let n=t/18*X;e.dazu(P(.018,8,6),U(t%2?`#fff4dc`:`#ffd23c`,.95),{x:Math.cos(n)*.437,y:.76+Math.sin(n)*.418,z:-.495-Math.sin(n)*.02})}Z(t=>{e.dazu(K([t*.445,.77,-.52],[t*.44,.94,-.66],.009,6),J).dazu(K([t*.445,.77,-.52],[t*.4,.6,-.46],.012,6),J),mh(e,[t*.46,.77,-.52],[t,0,0],.018,ih)});for(let t of[.3,.73,1.2])for(let n=1;n<30;n++){let r=n/30*X,i=Math.sin(r)*.404;e.dazu(new Si(.026,.006,.006),lh,{...ph([Math.cos(r)*.43,.76+i*Math.cos(t),-.52-i*Math.sin(t)*.87],[Math.cos(r),Math.sin(r)*Math.cos(t),-Math.sin(r)*Math.sin(t)]).l()})}Z(t=>{for(let n of[.4,.8])e.dazu(z(.012,.26,.045,.004,1),oh,{x:t*.298+.02,y:.55,z:n});e.dazu(V([[t*.4,.68,.14],[t*.46,.64,.12],[t*.46,.64,-0],[t*.4,.68,-.02]],.014,16,6),lh),hh(e,[[t*.306+.02,.47,.4],[t*.306+.02,.63,.4],[t*.306+.02,.47,.8],[t*.306+.02,.63,.8]],[t,0,0],.009)});for(let t=0;t<26;t++){let n=t%2?1:-1,r=-.55+t*.37%.75,i=.5+t%3*.1;e.dazu(K([n*.36,i,r],[n*(.42+t%4*.018),i-.03+t%5*.012,r+.05-t%3*.04],.0035,3),U(`#e8c860`,.8))}eg(e,[[-.29,.43,.68],[-.29,.62,.68],[-.27,.732,.68],[0,.735,.68],[.3,.732,.68],[.325,.62,.68],[.325,.43,.68]],[0,0,.017],.24),vh(e,[-.12,.7,.325],[0,0,-1],X/2),vh(e,[.16,.7,.325],[0,0,-1],X/2),e.dazu(z(.07,.09,.014,.006,1),ih,{x:.23,y:.66,z:.878});{let t=ph([-.16,.735,.5],m_,.35);e.dazu(z(.075,.13,.024,.011,2),B(`#b06a34`),t.l(0,0,.055)).dazu(br(.016,.12,9),B(`#b06a34`),t.l(0,.13,.055,0));for(let n=0;n<12;n++)e.dazu(new _e(.006,.05,4).rotateX(-X/2),J,t.l(-.025+n%3*.025,-.05+Math.floor(n/3)*.032,.022));for(let n=0;n<7;n++)e.dazu(new Te(.018+n%3*.004,.005,4,10),U(`#6b3f24`,.95),{...t.l(-.03+n%3*.03,-.05+n*.016,.02),rx:n,ry:n*1.7})}Eh(e,[-.3,.7,.86],[.34,.7,.86],.08,.005);for(let t=0;t<5;t++){let n=(t+.5)/5,r=-.3+.64*n;Math.abs(r-.02)>.13&&e.dazu(H(.018,.015,.05,9),U(`#d8ab74`,.85),{x:r,y:.67-Math.sin(n*X)*.08,z:.885,rz:t*.3})}for(let t of[.78,-.56])Z(n=>{mh(e,[n*.3,.385,t],m_,.018,oh),yh(e,[n*.36,.29,t],[n*.36,.345,t],.03,3,.007)});for(let t of[.2,-.1,-.75,.95])mh(e,[.1,.408,t],m_,.015,oh);fg(e,[.45,.42,-.02],[.5,.86,.06],`ball`,t),e.dazu(K([.45,.46,-.02],[.54,.44,-.14],.01,6),oh).dazu(z(.1,.12,.05,.014,1),t,{x:.555,y:.42,z:-.145}).dazu(z(.09,.1,.02,.006,1),j,{x:.555,y:.42,z:-.172});for(let t of[.72,.84,.96])e.dazu(G(.052,.008,14),ch,{x:-.46,y:t,z:-.42,rx:X/2});e.dazu(z(.08,.03,.05,.006,1),oh,{x:-.42,y:.69,z:-.42}),hg(e,[0,.4,1.02],p_,.03),xg(e,[.2,.735,.4],[.24,.735,.62],.018),dg(e,.56,.36),Sg(e,[.15,.7215,.72],m_,.14,B(`#c98f56`),2.4),Sg(e,[-.407,.47,.1],[-1,0,0],.09,B(`#b99a72`),1.5),E_(e,.34,.45,-.68,.028);for(let t of[-.13,.13])mh(e,[t,.39,-.87],m_,.012,J);ug(e,[-.26,.72,.6],[-.42,.95,.56],.05,n)},pruna:t=>{let n=e(`#e23b2c`,.24),r=(e,t)=>Math.max(0,t)*.16,i=(e,t,n)=>Tg(e,.5,.78,3.4,n,t,r);for(let e of i(1.05,.828,30))gh(t,e.p,e.n,.011,oh);_h(t,i(.985,.788,40).map(e=>e.p),.008,e(`#4c8c36`,.4),!0);for(let n of[.45,.02,-.4]){let i=Eg([[.6,.42],[.74,.45],[.9,.62],[1,.8]],.5,.78,3.4,n,(e,t)=>e>.5?r(e,t):0);t.dazu(V(i,.012,24,5),e(`#519a3a`,.4))}Z(e=>{Th(t,[e*.445,.545,-.74],[0,.42,-.9],.042,14,.009);for(let n=0;n<5;n++)t.dazu(K([e*.47+(n-2)*.012,.64,-.9],[e*.475+(n-2)*.014,.7,-1],.003,3),lh);hh(t,[[e*.4,.475,-.1],[e*.42,.485,-.42]],m_,.017),bh(t,[e*.3,.46,-.4],[e*.38,.22,-.48],.03,n)}),Z(e=>{mh(t,[e*.125,.3,.94],[e,0,0],.024,J)});for(let e of[-.08,.08])gh(t,[e,.613,1.099],[0,.89,.45],.013,J);i1(t,[.03,.598,1.135],[.1,.54,-.84]);for(let e=0;e<10;e++){let n=e/10*X*2;t.dazu(z(.02,.012,.075,.004,1),ch,{x:Math.sin(n)*.15,y:.785,z:-.86+Math.cos(n)*.15,ry:n,rx:.42})}for(let e=0;e<8;e++){let n=e/8*X*2+.39;mh(t,[Math.sin(n)*.235,.57,-.86+Math.cos(n)*.235],m_,.013,J)}t.dazu(G(.226,.01,30),J,{y:.7,z:-.86,rx:X/2}).dazu(H(.055,.055,.06,14),ch,{x:-.27,y:.75,z:-.92}).dazu(H(.012,.014,.05,8),U(`#fffaf0`,.3),{x:-.37,y:.645,z:-.86,rz:X/2}).dazu(z(.07,.02,.025,.008,1),sh,{x:.12,y:.82,z:-.98,ry:.5}),xh(t,[[.12,.815,-.97],[.14,.78,-1.02],[.12,.74,-1.05]],.005,lh),xh(t,[[.24,.6,-.74],[.2,.58,-.68],[.05,.58,-.64],[-.15,.62,-.7]],.009,e(`#e9d9a0`,.3)),Z(e=>hh(t,[[e*.39,.557,-.7],[e*.39,.557,-1.02]],m_,.014));{let e=T(`#a9b7ba`,.38),n=-.6,r=.6,i=.22;t.dazu(H(.065,.075,.15,16),e,{x:n,y:r,z:i}).dazu(K([n,.57,.28],[n,.7,.44],.014,7),e).dazu(M([[.012,0],[.036,.035],[.001,.04]],12),e,{x:n,y:.7,z:.435,rx:.9}).dazu(V([[n,.57,.15],[n,.6599999999999999,.09],[n,.72,.16],[n,.69,.24]],.01,16,6),e);for(let a of[-.06,.02,.072])t.dazu(G(.07,.006,16),e,{x:n,y:r+a,z:i,rx:X/2});t.dazu(V([[n,.72,.16],[-.54,.86,.16],[-.5,.88,.16]],.007,8,4),oh)}t.dazu(z(.13,.17,.03,.012,1),h_,{x:.3,y:.8,z:.5,rx:-.3}).dazu(ng(.1,.1,.01),{farbe:`#fff`,rau:.7,art:`glatt`},{x:.3,y:.795,z:.482,rx:.3,ry:X},L.blume),t.dazu(V([[.47,.7,-1.12],[.475,.6,-1.14],[.47,.5,-1.13]],.004,8,4),lh),yg(t,[.47,.42,-1.13],2.8,1.15),Cg(t,[.42,.86,-.4],[.5,1.02,-.52],[0,.6,.8],`#c9b48a`),lg(t,[.14,.88,.5],[0,.4,-1],.042),dg(t,.6,.42),Sg(t,[.16,.5565,-.94],m_,.12,B(`#c98f56`),.6),T_(t,.34,.555,-.83,.048),_g(t,[.13,.56,1.29],.026),hh(t,[[-.1,.8,.79],[.1,.8,.79]],[0,.35,1],.012,J)}},s1={mass:1,schmutz:e=>Math.min(1,Math.max(0,(.6-e)/.42))*.8},c1={mass:.28,schmutz:()=>.5},l1={mass:1,schmutz:()=>-1};function u1(t){let n=new D(c1),r={rz:Math.PI/2},i=(e,t=j,i=.12)=>{n.dazu(M([[e,-.42],[.9,-.5],[.985,-.36],[1+i*.1,0],[.985,.36],[.9,.5],[e,.42]],30),t,r),n.dazu(M([[e,.42],[e,-.42]],30),t,r)},a=(e,t=.16,i=.66)=>{n.dazu(H(t,t,i*2*.55,14),e,r)};switch(t){case`holz`:i(.8),n.dazu(G(.76,.075,28),e(`#d8412f`),{ry:Math.PI/2,sz:3});for(let e=0;e<8;e++)n.dazu(z(.3,1.5,.12,.03,1),B(`#e2b071`),{rx:e/8*Math.PI*2/2});a(e(`#f0b33a`),.2);break;case`deckel`:i(.72);for(let e of[-1,1])n.dazu(M([[.001,.36],[.2,.36],[.24,.42],[.3,.36],[.46,.36],[.5,.42],[.56,.36],[.7,.36],[.76,.46],[.8,.34]],26),T(`#e6ebee`,.2),{rz:e>0?-Math.PI/2:Math.PI/2});break;case`klein`:i(.6,j,.3);for(let t of[-1,1])n.dazu(M([[.001,.5],[.34,.47],[.6,.38]],22),e(`#ffd34a`),{rz:t>0?-Math.PI/2:Math.PI/2});for(let t of[-1,1])n.dazu(P(.17,12,8),e(`#e8467f`),{x:t*.48,sx:.7});break;case`traktor`:n.dazu(M([[.52,-.42],[.84,-.5],[.9,-.36],[.92,0],[.9,.36],[.84,.5],[.52,.42]],30),j,r);for(let e=0;e<12;e++)for(let t of[-1,1]){let r=(e+(t>0?.5:0))/12*Math.PI*2;n.dazu(new ue(.075,.105,.13,4,1).rotateY(d1/4).scale(3.4,1,.8),j,{x:t*.24,y:Math.cos(r)*.93,z:Math.sin(r)*.93,rx:r,rz:0,ry:0})}for(let t of[-1,1])n.dazu(M([[.001,.2],[.2,.22],[.26,.34],[.44,.3],[.54,.43]],24),e(`#e9b32c`),{rz:t>0?-Math.PI/2:Math.PI/2});for(let e=0;e<6;e++)for(let t of[-1,1]){let r=e/6*Math.PI*2;n.dazu(P(.045,8,6),T(),{x:t*.33,y:Math.cos(r)*.33,z:Math.sin(r)*.33})}break;case`speichen`:n.dazu(new Te(.93,.075,10,36),j,{ry:Math.PI/2,sz:4.4}),n.dazu(new Te(.84,.035,8,36),T(`#e8c27a`,.2),{ry:Math.PI/2,sz:5});for(let e=0;e<14;e++)n.dazu(H(.018,.018,.84,5),T(`#f2e6cc`,.3),{rx:e/14*Math.PI*2,y:Math.cos(e/14*Math.PI*2)*.42,z:Math.sin(e/14*Math.PI*2)*.42});a(T(`#e8c27a`,.2),.13,.8);break;case`dick`:i(.56,j,.4);for(let t of[-1,1]){n.dazu(M([[.001,.44],[.3,.42],[.56,.36]],24),e(`#f4f1e6`),{rz:t>0?-Math.PI/2:Math.PI/2});for(let r=0;r<5;r++){let i=r/5*Math.PI*2;n.dazu(P(.11,10,8),e(`#5fae3a`),{x:t*.41,y:Math.cos(i)*.32,z:Math.sin(i)*.32,sx:.5})}}break;case`wagen`:i(.62,U(`#3b3f45`),.3);for(let t of[-1,1])n.dazu(M([[.001,.4],[.3,.44],[.62,.4]],22),e(`#d8412f`),{rz:t>0?-Math.PI/2:Math.PI/2});for(let e of[-1,1])n.dazu(P(.14,10,8),T(),{x:e*.46,sx:.6});break;case`roller`:i(.6,j,.35),n.dazu(G(.72,.05,28),e(`#f7f1df`),{ry:Math.PI/2,x:.47}),n.dazu(G(.72,.05,28),e(`#f7f1df`),{ry:Math.PI/2,x:-.47});for(let e of[-1,1])n.dazu(M([[.001,.36],[.26,.42],[.6,.38]],24),T(`#dfe6ea`,.18),{rz:e>0?-Math.PI/2:Math.PI/2});break;default:s_(t,n)}return dh()&&C_[t]?.(n),n.geometrie()}var d1=Math.PI,f1=T(`#c9d2d8`,.25),p1=U(`#3a4046`,.6);function m1(e,t,n=T(`#9aa4ab`,.35)){let r=new Set;for(let i of t){if(r.has(i.z))continue;r.add(i.z);let a=Math.max(...t.filter(e=>e.z===i.z).map(e=>Math.abs(e.x)));a>.1&&e.dazu(H(.032,.032,a*2,10),n,{y:i.r,z:i.z,rz:d1/2})}}function h1(e,t,n,r,i=T(`#8f999f`,.35)){e.dazu(V([[0,t.y-.01,t.z+.02],[0,(t.y+n)/2-.02,(t.z+r)/2+.03],[0,n,r]],.026,8,8),i)}var g1=(e,t,n,r,i,a)=>{if(e.paar(()=>M([[.001,-i*1.1],[i*.6,-i*.8],[i,0],[i*1.08,i*.12],[i*.9,i*.14]],20),a,{x:t,y:n,z:r,rx:d1/2}),e.paar(()=>og(i*.95),sg,{x:t,y:n,z:r+i*.14},L.glas),dh()){e.paar(()=>G(i*.99,i*.1,22),T(`#dfe6ea`,.16),{x:t,y:n,z:r+i*.15});for(let a of[-1,1]){for(let o of[.8,2.35,3.9,5.5])mh(e,[a*t+Math.cos(o)*i*1,n+Math.sin(o)*i*1,r+i*.22],[0,0,1],i*.07);e.dazu(H(i*.18,i*.26,i*.7,8),p1,{x:a*t,y:n-i*1.05,z:r-i*.3})}}},_1=(e,t,n,r,i=.34,a=T(`#b9a77f`,.3))=>{e.dazu(V([[t*.6,n-.08,r+i],[t,n-.05,r+i*.6],[t,n,r+i*.2],[t,n+.03,r]],.045,14,10),a),e.dazu(G(.05,.014,16),a,{x:t,y:n+.031,z:r-.004}),e.dazu(wr(.042),U(`#15120f`),{x:t,y:n+.031,z:r-.002,ry:d1})},v1={vorn:(e,t,n,r)=>[{x:e,z:t,r:n,b:r,lenkt:!0},{x:-e,z:t,r:n,b:r,lenkt:!0}],hinten:(e,t,n,r)=>[{x:e,z:t,r:n,b:r,lenkt:!1},{x:-e,z:t,r:n,b:r,lenkt:!1}]},y1={pepa:()=>{let t=[...v1.vorn(.58,.72,.24,.13),...v1.hinten(.62,-.58,.34,.14)];return{sitz:[.62,-.2],raeder:t,radArt:`holz`,auspuff:[[.24,.5,-.92],[-.24,.5,-.92]],lenkradFarbe:B(`#8a5530`),aufbau:(n,r,i)=>{m1(n,t,B(`#8a5530`));let a=B(`#d9a05e`),o=B(`#b9793f`),s=B(`#2f9c93`,.5);n.dazu(z(.74,.05,1.62,.015),o,{y:.3,z:.05});for(let e of[-1,1]){for(let t=0;t<3;t++)n.dazu(z(.032,.115,1.06+(t===1?.05:0),.012),t===1?s:a,{x:e*.38,y:.39+t*.128,z:-.12,rx:(t-1)*.008*e});for(let t of[-.6,-.12,.36]){n.dazu(z(.045,.44,.07,.012),o,{x:e*.352,y:.51,z:t});for(let r=0;r<3;r++)n.dazu(P(.012,7,5),T(),{x:e*.4,y:.39+r*.128,z:t})}}for(let e=0;e<3;e++)n.dazu(z(.76,.115,.032,.012),e===1?s:a,{y:.39+e*.128,z:-.66});for(let e=-3;e<=3;e++){let t=e*.3;n.dazu(z(.115,.03,.66,.012),e%2?s:a,{x:Math.sin(t)*.34,y:.42+Math.cos(t)*.24,z:.66,rz:-t,rx:.12})}n.dazu(G(.335,.022,24,d1),T(`#c9a45a`,.3),{y:.42,z:.95,sy:.66}),n.dazu(G(.36,.02,24,d1),T(`#c9a45a`,.3),{y:.46,z:.4,sy:.68}),n.dazu(si([[-.33,0],[.33,0],[.3,.12],[.17,.2],[0,.225],[-.17,.2],[-.3,.12]],.02),o,{y:.38,z:.94}),n.dazu(wr(.125),U(`#fff`),{y:.49,z:.968},L.nr1),n.dazu(z(.92,.07,.07,.02),o,{y:.3,z:.98}),n.paar(()=>G(.1,.034,20),j,{x:.36,y:.3,z:1.03});for(let t of[-1,1])n.dazu(M([[.001,-.07],[.055,-.07],[.062,-.05],[.062,.04],[.045,.06]],16),{farbe:`#fff0b8`,rau:.08,metall:0},{x:t*.33,y:.68,z:.86}),n.dazu(H(.05,.05,.03,16),e(`#d8412f`),{x:t*.33,y:.755,z:.86});cg(n,.5,.1,.42,U(`#c8432f`),{y:.38,z:-.24}),_1(n,.24,.47,-.92),_1(n,-.24,.47,-.92),h1(n,i,.45,.5,B(`#8a5530`))},wackel:{fuss:[-.3,.62,-.62],bau:t=>{t.dazu(H(.016,.02,1.15,8),B(`#e2b071`),{y:.57}),t.dazu(si([[0,0],[-.42,.13],[0,.26]],.008,.004,!1),U(`#e23b2c`),{x:0,y:.86,ry:-d1/2}),t.dazu(P(.032,10,8),e(`#f0b33a`),{y:1.16})}}}},minu:()=>{let t=[...v1.vorn(.6,.62,.21,.19),...v1.hinten(.6,-.6,.24,.23)];return{sitz:[.52,-.2],raeder:t,radArt:`deckel`,auspuff:[[.3,.36,-.98],[-.3,.36,-.98]],lenkradFarbe:e(`#22262c`),aufbau:(n,r,i)=>{m1(n,t);let a=T(`#dfe6ea`,.2),o=e(`#2c74d6`,.22),s=e(`#f5c33b`,.25);n.dazu(pr([[.9,.2],[.98,.23],[1,.27],[1,.52],[1.035,.55],[1.035,.575]],.47,.98,3.2),a),n.dazu(pr([[1.008,.29],[1.012,.3],[1.012,.49],[1.008,.5]],.47,.98,3.2,.004,40,void 0,!0),o),n.paar(()=>ng(.24,.2,.02),{farbe:`#fff`,rau:.22},{x:.4795,y:.395,z:.12,ry:d1/2},L.fisch),n.paar(()=>ng(.24,.2,.02),{farbe:`#fff`,rau:.22},{x:.4795,y:.395,z:-.22,ry:d1/2},L.fisch),n.dazu(wr(.11),U(`#fff`),{y:.4,z:.998},L.nr2);let c=[];for(let e=0;e<=26;e++){let t=-d1*.5-e*.42,n=.115-e*.0031;c.push([0,.7+Math.sin(t)*n,.56+Math.cos(t)*n])}c.unshift([0,.585,.94],[0,.584,.78]);let l=new rn,u=[],d=[];c.forEach(([,e,t],n)=>{let r=n<2?n?.44:.33:.44;if(u.push(-r,e,t,r,e,t),n){let e=n*2;d.push(e-2,e,e-1,e-1,e,e+1,e-2,e-1,e,e-1,e+1,e)}}),l.setAttribute(`position`,new E(u,3)),l.setIndex(d);{let e=l.toNonIndexed();e.computeVertexNormals(),n.dazu(e,T(`#eef3f5`,.22))}cg(n,.62,.12,.5,U(`#7a2f9c`),{y:.31,z:-.26});let f=[[0,.02],[-.1,.16],[-.34,.42],[-.3,.44],[-.05,.36],[.12,.2],[.2,.04]];n.paar(()=>si(f,.03,.012),s,{x:.33,y:.55,z:-.8,ry:-d1/2,rz:-.18}),n.paar(()=>si(f.map(([e,t])=>[e*.62-.03,t*.62+.05]),.045,.008),o,{x:.33,y:.55,z:-.8,ry:-d1/2,rz:-.18}),g1(n,.3,.6,.83,.085,a),n.paar(()=>P(.035,10,8),U(`#14110f`),{x:.3,y:.6,z:.885,sz:.5}),n.dazu(V([[-.2,.33,.93],[-.1,.27,.985],[0,.255,.995],[.1,.27,.985],[.2,.33,.93]],.014,16,6),U(`#1b1f26`)),_1(n,.3,.33,-.98,.2),_1(n,-.3,.33,-.98,.2),n.paar(()=>z(.13,.03,1,.014),s,{x:.52,y:.24,z:0}),h1(n,i,.4,.46)},dreht:{ort:[0,.42,-1.04],tempo:2.2,bau:e=>{e.dazu(H(.022,.022,.16,10),T(`#e8c27a`,.22),{rx:d1/2});for(let t of[-1,1])e.dazu(G(.075,.022,20),T(`#e8c27a`,.22),{x:t*.085,z:-.09})}}}},mira:()=>{let t=[...v1.vorn(.47,.42,.18,.17),...v1.hinten(.5,-.42,.21,.2)];return{sitz:[.52,-.12],raeder:t,radArt:`klein`,auspuff:[[0,.44,-.86]],lenkradFarbe:e(`#ffd34a`),aufbau:(n,r,i)=>{m1(n,t);let a=e(`#ef4f8a`,.2),o=e(`#fff3e2`,.25),s=T(`#e4eaee`,.15);n.dazu(M([[.001,.19],[.5,.19],[.585,.21],[.6,.25],[.52,.5],[.505,.56],[.49,.585],[.46,.575]],40),a,{sx:.88}),n.dazu(M([[.46,.575],[.44,.52],[.4,.34],[.34,.28],[.001,.27]],36),s,{sx:.88}),n.dazu(M([[.525,.485],[.535,.475],[.548,.43],[.543,.42]],40),o,{sx:.885}),n.dazu(ht(.5,.055),o,{y:.27,z:.66}),n.paar(()=>H(.02,.02,.16,8),s,{x:.13,y:.27,z:.58,rx:d1/2}),n.paar(()=>ht(.15,.028),o,{x:.497,y:.35,z:0,ry:d1/2,rx:0,rz:0}),n.dazu(wr(.1),U(`#fff`),{y:.36,z:.567,rx:-.3},L.nr3),cg(n,.46,.13,.36,U(`#ffd34a`),{y:.31,z:-.14}),g1(n,.24,.575,.43,.062,e(`#ffd34a`)),n.paar(()=>V([[.16,.48,-.44],[.17,.7,-.6],[.17,.86,-.7]],.017,10,7),s,{x:0}),n.dazu(M([[.001,0],[.09,.012],[.15,.04],[.165,.055]],24),s,{x:.42,y:.86,z:-.72,sz:.72}),n.dazu(br(.024,.62,8),s,{x:-.05,y:.885,z:-.72,rz:d1/2}),n.dazu(P(.045,10,8),e(`#ffd34a`),{x:-.4,y:.885,z:-.72}),n.dazu(H(.115,.115,.26,22),s,{y:.41,z:-.68,rx:d1/2}),n.dazu(H(.118,.118,.16,22),e(`#2f9c93`),{y:.41,z:-.68,rx:d1/2});for(let e of[-.56,-.8])n.dazu(G(.115,.012,22),s,{y:.41,z:e});n.dazu(wr(.105),U(`#15120f`),{y:.41,z:-.812,ry:d1}),h1(n,i,.32,.3)},wackel:{fuss:[.2,.55,-.44],bau:t=>{t.dazu(V([[0,0,0],[.015,.05,0],[-.015,.09,0],[.015,.13,0],[-.015,.17,0],[0,.22,0],[0,.5,0]],.009,40,6),f1),t.dazu(ht(.1,.024),e(`#fff3e2`),{y:.54})}}}},codru:()=>{let t=[...v1.vorn(.66,.78,.3,.26),...v1.hinten(.72,-.66,.46,.34)];return{sitz:[.8,-.22],raeder:t,radArt:`traktor`,auspuff:[[.42,1.18,-.98]],lenkradFarbe:e(`#a5642c`),aufbau:(n,r,i)=>{m1(n,t,T(`#6e777c`,.45));let a=e(`#f7f2e4`,.14),o=T(`#e2b75a`,.18),s=e(`#2b8a5b`,.24),c=(e,t)=>e>.5?Math.max(0,-t-.25)*.2:0;n.dazu(pr([[.55,.38],[.78,.4],[.9,.48],[.97,.64],[1,.82]],.5,1.05,2.3,.05,44,c),a),n.dazu(pr([[.985,.8],[1.06,.815],[1.09,.845],[1.06,.875],[1,.87]],.5,1.05,2.3,.1,44,c,!0),a),n.dazu(pr([[.93,.545],[.985,.655],[.995,.69]],.503,1.056,2.3,.01,44,void 0,!0),s);for(let e of[.72,-.62])n.paar(()=>V([[.38,.5,0],[.47,.42,0],[.43,.32,0],[.5,.27,0]],.045,12,8),o,{z:e});n.dazu(V([[0,.84,.98],[0,1.02,.98],[0,1.08,1.06],[0,1.03,1.16],[0,.96,1.17]],.04,18,10),o),n.dazu(z(.3,.05,.05,.02),o,{y:.96,z:.98}),n.paar(()=>P(.05,12,8),s,{x:.17,y:.96,z:.98}),n.dazu(wr(.14),U(`#fff`),{y:.66,z:1.062,rx:.1},L.nr4),g1(n,.32,.7,.98,.09,o),n.dazu(z(1.02,.1,.1,.04),T(`#6e777c`,.45),{y:.36,z:1.14}),n.paar(()=>H(.03,.03,.4,8),T(`#6e777c`,.45),{x:.3,y:.34,z:.95,rx:d1/2}),n.paar(()=>new ue(.52,.52,.32,22,1,!0,-.9,1.9).rotateZ(d1/2).rotateX(-d1/2),s,{x:.72,y:.47,z:-.66}),cg(n,.66,.16,.6,U(`#d9a441`),{y:.53,z:-.26}),n.dazu(V([[.3,.62,-.9],[.42,.66,-1.02],[.42,.9,-1.04],[.42,1.16,-1]],.042,20,10),o),n.dazu(M([[.03,0],[.05,.03],[.11,.07],[.115,.1],[.001,.105]],20),o,{x:.42,y:1.15,z:-1,rx:-.3});for(let[e,t,r]of[[-.46,.5,.08],[-.5,.38,.06],[-.42,.6,.055],[-.47,.27,.045],[.45,.58,.07],[.49,.46,.05],[-.4,.68,.045],[.4,.68,.04]])n.dazu(P(r,12,8),{farbe:`#ffffff`,rau:.35,metall:0},{x:e,y:.9+r*.3,z:t});h1(n,i,.6,.62,o)},wackel:{fuss:[.2,.9,.86],bau:t=>{let n=e(`#ffcf2e`,.22);t.dazu(P(.1,16,12),n,{y:.07,sz:1.25,sy:.85}),t.dazu(P(.068,14,10),n,{y:.19,z:.06}),t.dazu(si([[0,0],[.07,.02],[.05,.08],[-.01,.05]],.05,.01),n,{y:.09,z:-.12,ry:d1/2}),t.dazu(P(.032,10,8),e(`#f0742a`),{y:.18,z:.13,sy:.45,sx:1.2}),t.paar(()=>P(.012,8,6),U(`#14110f`),{x:.035,y:.21,z:.115})}}}},indigo:()=>{let t=[...v1.vorn(.62,.98,.3,.09),...v1.hinten(.62,-.72,.36,.1)];return{sitz:[.5,-.34],raeder:t,radArt:`speichen`,auspuff:[[.33,.4,-1.2],[-.33,.4,-1.2]],lenkradFarbe:e(`#2a2018`),aufbau:(n,r,i)=>{m1(n,t,T(`#e8c27a`,.25));let a=T(`#c9713f`,.26),o=e(`#6a49c0`,.2),s=e(`#f2ecff`,.25),c=(e,t)=>e>.3?t>.55?-(t-.55)*.1:t<-.6?(-t-.6)*.16:0:t>.6?(t-.6)*.09:0;n.dazu(pr([[.42,.2],[.72,.24],[.93,.36],[1,.52]],.36,1.34,1.75,.04,48,c),o),n.dazu(pr([[1,.5],[1.09,.51],[1.11,.54],[1.05,.565],[1,.55]],.36,1.34,1.75,.1,48,c,!0),a),n.dazu(new ue(.17,.31,.62,26,1,!0,-d1/2,d1).rotateX(d1/2),o,{y:.49,z:.72,sy:.82}),n.dazu(M([[.001,.3],[.03,.28],[.075,.12],[.15,0],[.17,-.06],[.16,-.09]],26),a,{y:.45,z:1.22,rx:d1/2});for(let e of[.46,.98])n.dazu(G(e<.6?.315:.2,.017,26,d1),a,{y:.49,z:e,sy:.84});n.dazu(new Ti(.31,26,0,d1),o,{y:.49,z:.415,sy:.82,ry:d1}),n.dazu(z(.05,.012,.6,.004),s,{y:.692,z:.72,rx:.19}),n.dazu(H(.107,.107,.02,24),a,{y:.708,z:.62,rx:.185}).dazu(wr(.1),U(`#fff`),{y:.7195,z:.622,rx:-d1/2+.185,rz:d1},L.nr5),n.paar(()=>wr(.09),U(`#fff`),{x:.027,y:.7,z:-1.09,ry:d1/2},L.nr5);for(let e of[-1,1]){n.dazu(V([[e*.3,.44,.4],[e*.43,.44,.28],[e*.44,.38,0],[e*.44,.35,-.7],[e*.36,.37,-1],[e*.33,.4,-1.2]],.05,34,12),a);for(let[t,r,i]of[[.44,.368,-.2],[.44,.352,-.56],[.335,.397,-1.18]])n.dazu(G(.054,.015,16),T(`#e8c27a`,.22),{x:e*t,y:r,z:i});n.dazu(wr(.044),U(`#15120f`),{x:e*.33,y:.401,z:-1.203,ry:d1})}cg(n,.42,.1,.5,U(`#efe3c4`),{y:.31,z:-.38}),n.dazu(si([[.1,0],[-.05,.22],[-.3,.36],[-.36,.34],[-.3,.12],[-.28,0]],.022),a,{y:.56,z:-.94,ry:-d1/2}),g1(n,.2,.62,.98,.062,a),h1(n,i,.42,.44,T(`#e8c27a`,.22))},wackel:{fuss:[0,.9,-1.26],bau:e=>{e.dazu(si([[0,0],[-.2,.05],[-.42,.02],[-.44,-.05],[-.2,-.05]],.006,.003),U(`#ffcf4a`),{ry:-d1/2,y:.02})}}}},scotty:()=>{let t=[...v1.vorn(.52,.56,.2,.2),...v1.hinten(.54,-.52,.25,.25)];return{sitz:[.6,-.2],raeder:t,radArt:`dick`,auspuff:[[.2,.36,-.86],[-.2,.36,-.86]],lenkradFarbe:e(`#22262c`),aufbau:(n,r,i)=>{m1(n,t);let a=e(`#6cc13f`,.32),o=e(`#eef0ea`,.35),s=U(`#3a4046`,.6),c=T(`#cfd6da`,.25);n.dazu(pr([[.92,.22],[.98,.25],[1,.3],[1,.62]],.41,.8,5,.05),a),n.dazu(pr([[1,.6],[1.07,.61],[1.085,.645],[1.06,.68],[1,.67]],.41,.8,5,.1,40,void 0,!0),o);for(let e of[-1,1])for(let t=0;t<5;t++)n.dazu(z(.014,.17,.045,.02),s,{x:e*.413,y:.47,z:-.42+t*.1});n.paar(()=>wr(.12),U(`#fff`),{x:.417,y:.45,z:.26,ry:d1/2},L.nr6),n.dazu(z(.56,.4,.03,.05),s,{y:.44,z:.8});for(let e=-3;e<=3;e++)n.dazu(H(.011,.011,.36,7),c,{x:e*.075,y:.44,z:.826});for(let e=-1;e<=1;e++)n.dazu(H(.011,.011,.52,7),c,{y:.44+e*.12,z:.832,rz:d1/2});n.dazu(z(.08,.07,.04,.015),e(`#f0b33a`),{x:.2,y:.44,z:.845}),n.dazu(pr([[1.02,.67],[.98,.76],[.86,.815],[.6,.835]],.4,.26,4,.05),o,{z:.53}),n.dazu(z(.46,.04,.3,.02),o,{y:.825,z:.53}),g1(n,.27,.75,.76,.07,a),n.dazu(V([[.36,.66,-.66],[.36,.92,-.7],[.26,1.06,-.72],[0,1.09,-.72],[-.26,1.06,-.72],[-.36,.92,-.7],[-.36,.66,-.66]],.034,34,10),s),n.dazu(br(.05,.24,12),e(`#f0b33a`),{y:1.09,z:-.72,rz:d1/2}),cg(n,.6,.14,.5,U(`#e9d9b8`),{y:.36,z:-.22});for(let t of[-1,1])n.dazu(z(.06,.12,.08,.02),e(`#f0b33a`),{x:t*.44,y:.64,z:.02});_1(n,.2,.33,-.86,.12),_1(n,-.2,.33,-.86,.12),h1(n,i,.5,.46)},wackel:{fuss:[-.36,.68,-.6],bau:t=>{t.dazu(H(.008,.011,.75,6),p1,{y:.37}),t.dazu(P(.055,14,10),e(`#d7e84a`,.7),{y:.77})}}}},chili:()=>{let t=[...v1.vorn(.5,.66,.19,.17),...v1.hinten(.56,-.6,.27,.22)];return{sitz:[.7,-.2],raeder:t,radArt:`wagen`,auspuff:[[.26,.44,-.86],[-.26,.44,-.86]],lenkradFarbe:e(`#d8412f`),aufbau:(n,r,i)=>{m1(n,t);let a=T(`#d5dde2`,.18),o=e(`#e23b2c`,.25),s=U(`#c99a62`,.9),c=e=>{let t=.36+e*.1;return[t,t*.8,-.62-e*.1,.8+e*.16]},l=.38,u=.86;for(let e=0;e<=5;e++){let t=e/5,[r,i,s,u]=c(t),d=l+.48*t;n.dazu(V([[r,d,s],[i,d,u],[-i,d,u],[-r,d,s]].flatMap((e,t,n)=>{let r=n[(t+1)%4];return[.06,.5,.94].map(t=>[e[0]+(r[0]-e[0])*t,e[1],e[2]+(r[2]-e[2])*t])}),e===5?.024:.009,60,e===5?9:6,!0),e===5?o:a)}let[d,f,p,m]=c(0),[h,g,_,v]=c(1),y=(e,t)=>{n.dazu(new ua(new ui(new F(...e),new F(...t)),1,.008,6),a)};for(let e=0;e<=9;e++)for(let t of[-1,1]){let n=e/9;y([t*(d+(f-d)*n),l,p+(m-p)*n],[t*(h+(g-h)*n),u,_+(v-_)*n])}for(let e=1;e<=5;e++){let t=e/6;y([f*(1-2*t),l,m],[g*(1-2*t),u,v]),y([d*(1-2*t),l,p],[h*(1-2*t),u,_])}n.dazu(pr([[1,.4],[1,.78]],.34,.6,9,.03),s,{z:-.02}),n.paar(()=>z(.02,.16,.8,.008),s,{x:.38,y:.83,z:-.05,rz:-.75}),n.dazu(z(.5,.02,.17,.008),s,{y:.79,z:.65,rx:.4}),cg(n,.6,.14,.54,U(`#4aa3d8`),{y:.45,z:-.22}),n.paar(()=>V([[.36,.38,-.62],[.4,.26,-.56],[.36,.24,0],[.32,.26,.68],[.3,.38,.8]],.024,24,8),a,{}),n.paar(()=>V([[.44,.84,-.7],[.45,1,-.82],[.44,1.1,-.94]],.022,12,8),a,{}),n.dazu(br(.045,.88,12),o,{y:1.11,z:-.95,rz:d1/2}),n.dazu(z(.24,.12,.05,.02),e(`#f0b33a`),{y:1.11,z:-.95}),n.dazu(z(.36,.24,.02,.02),o,{y:.62,z:.93,rx:.32}),n.dazu(wr(.12),U(`#fff`),{y:.625,z:.945,rx:.32},L.nr7),n.paar(()=>ng(.42,.21,.03,1,.5),e(`#fff`,.5),{x:.452,y:.63,z:-.12,ry:d1/2,rx:.2},L.knochen),g1(n,.24,.42,.87,.07,o),_1(n,.26,.41,-.86,.2),_1(n,-.26,.41,-.86,.2),n.dazu(H(.05,.05,.6,16),s,{x:.2,y:.78,z:.76,rz:-.35,rx:.25}),h1(n,i,.6,.5)},wackel:{fuss:[.4,1.05,-.9],bau:e=>{e.dazu(H(.009,.012,.7,6),f1,{y:.35}),e.dazu(si([[0,0],[-.3,.02],[-.24,.1],[-.3,.2],[0,.2]],.008,.004,!1),U(`#ffcf2e`),{y:.48,ry:-d1/2})}}}},thymi:()=>{let t=[{x:0,z:.92,r:.27,b:.17,lenkt:!0},...v1.hinten(.58,-.5,.29,.19)];return{sitz:[.64,-.24],raeder:t,radArt:`roller`,auspuff:[[.4,.3,-.96]],lenkradFarbe:e(`#22262c`),lenker:!0,aufbau:(n,r,i)=>{m1(n,t);let a=e(`#e8892b`,.2),o=e(`#fbf3dc`,.25),s=T(`#dfe6ea`,.16),c=U(`#c08a4c`,.75),l=U(`#9c6a34`,.75);for(let e=0;e<8;e++){let t=e/7,r=.4+.1*Math.sin(t*1.9),i=.36+t*.36,a=[];for(let n=0;n<40;n++){let o=n/40*d1*2,s=r+(n%2==e%2?.014:-.014);a.push([Math.cos(o)*s,i+(Math.sin(o)<-.3?.03*t:0),Math.sin(o)*s*1.18-.2])}n.dazu(V(a,.028,100,5,!0),e%2?c:l)}for(let e=0;e<20;e++){let t=e/20*d1*2+.08;n.dazu(V([[Math.cos(t)*.4,.34,Math.sin(t)*.47-.2],[Math.cos(t)*.475,.54,Math.sin(t)*.56-.2],[Math.cos(t)*.5,.74,Math.sin(t)*.59-.2]],.014,6,5),c)}{let e=[];for(let t=0;t<24;t++){let n=t/24*d1*2;e.push([Math.cos(n)*.505,.75+(Math.sin(n)<-.3?.03:0),Math.sin(n)*.595-.2])}n.dazu(V(e,.042,90,9,!0),l)}n.dazu(M([[.001,.36],[.43,.36],[.46,.5],[.4,.54],[.001,.5]],30),U(`#3f7fbf`,.95),{z:-.2,sz:1.16}),n.dazu(si([[-.2,0],[.2,0],[.22,-.3],[.08,-.27],[-.06,-.31],[-.2,-.27]],.018),U(`#d8485a`,.95),{x:.545,y:.8,z:-.24,ry:d1/2});for(let[e,t]of[[-.08,-.1],[.09,-.18]])n.dazu(wr(.035),U(`#ffe08a`),{x:.578,y:.8+t,z:-.24+e,ry:d1/2});n.dazu(z(.6,.06,.95,.03),a,{y:.31,z:-.14}),n.dazu(si([[-.2,0],[.2,0],[.27,.26],[.24,.5],[.12,.58],[-.12,.58],[-.24,.5],[-.27,.26]],.03,.018),a,{y:.33,z:.56,rx:-.2}),n.dazu(z(.34,.05,.36,.024),a,{y:.31,z:.4}),n.dazu(new te(.33,26,12,0,d1*2,0,d1*.42),a,{y:.27,z:.92,sx:.5,rx:-.1}),n.dazu(new Te(.325,.014,8,24,d1*.72),s,{y:.275,z:.92,ry:d1/2,rz:0,rx:.4}),n.paar(()=>V([[.12,.27,.92],[.12,.5,.82],[.09,.74,.7],[.04,.86,.64]],.024,14,8),s,{}),n.dazu(M([[.001,-.13],[.07,-.1],[.11,0],[.12,.02],[.1,.03]],22),a,{y:.92,z:.68,rx:d1/2}),n.dazu(og(.105),sg,{y:.92,z:.695},L.glas).dazu(G(.108,.012,22),s,{y:.92,z:.698}),n.dazu(wr(.13),U(`#fff`),{y:.6,z:.535+.045,rx:-.2},L.nr8),n.dazu(z(.3,.04,.012,.01),o,{y:.44,z:.612,rx:-.2}),_1(n,.4,.27,-.96,.5,s),n.dazu(V([[0,i.y,i.z],[0,.9,.62]],.022,4,8),s)},wackel:{fuss:[-.14,.93,.6],bau:e=>{e.dazu(M([[.012,-.02],[.016,.06],[.03,.12],[.062,.17]],18),T(`#e8c27a`,.18),{y:.05,rx:d1/2}),e.dazu(P(.045,12,8),U(`#22262c`,.5),{y:.05,z:-.06})}}}}};function b1(t,n,r){let i=new D(l1);if(r){if(i.dazu(V([[-t*1.12,.02,0],[-t*.8,.02,.01],[-t*.35,-.03,.05],[t*.35,-.03,.05],[t*.8,.02,.01],[t*1.12,.02,0]],.018,26,8),T(`#dfe6ea`,.16)),i.paar(()=>br(.028,.09,10),n,{x:t,y:.02,z:0,rz:d1/2}),dh())for(let r of[-1,1]){for(let e=0;e<5;e++)i.dazu(G(.029,.004,10),n,{x:r*(t-.05+e*.025),y:.02,ry:d1/2});i.dazu(G(.031,.007,12),e(`#f0b33a`),{x:r*(t-.07),y:.02,ry:d1/2})}}else{i.dazu(G(t,.024,30),n);for(let e of[0,2.2,-2.2])i.dazu(z(.032,t,.012,.005),T(`#c9d2d8`,.3),{x:Math.sin(e)*t*-.5,y:Math.cos(e)*t*-.5,rz:-e});if(i.dazu(H(.042,.05,.03,16),e(`#f0b33a`),{rx:d1/2}),dh()){for(let e=0;e<20;e++){let n=e/20*d1*2;i.dazu(new Si(.007,.013,.007),U(`#e2cf9e`),{x:Math.cos(n)*(t-.023),y:Math.sin(n)*(t-.023),z:-.004,rz:n+.4})}for(let e of[.9,2.24,4.04,5.38])for(let n=-1;n<=1;n++)i.dazu(new Te(.0255,.005,3,7),U(`#4a3524`),{x:Math.cos(e+n*.07)*t,y:Math.sin(e+n*.07)*t,rx:d1/2,rz:0,ry:-e});i.dazu(G(.045,.006,16),T(`#dfe6ea`,.16),{z:-.016}).dazu(wr(.04),{farbe:`#fff`,rau:.35,art:`glatt`},{z:-.0165,ry:d1},L.pfoteHell);for(let e of[0,2.2,-2.2])for(let n of[.5,.75])mh(i,[Math.sin(e)*t*-n,Math.cos(e)*t*-n,-.006],[0,0,-1],.006)}}return i.geometrie()}var x1=new Map,S1=new yn,C1=new N,w1=new lt,T1=new F,E1=new F,e0=class{name;fahrer;gruppe=new _t;aufbau=new _t;plan;raeder;lenkrad;sitz=new _t;wackel=null;dreht=null;raederFern;nahTeile;fernTeile;schatten;wk={x:0,z:0,vx:0,vz:0};roll=0;stand=``;constructor(e,t){this.name=e,this.fahrer=t;let n=x1.get(e);if(!n){let r=(y1[e]??d_[e])(),i=new F(0,r.sitz[0],r.sitz[1]).add(t.rad.mitte),a=e=>{if(!e)return;let t=new D(l1);return e.bau(t),t.geometrie()},o=new D(s1);r.aufbau(o,t,i),a1[e]?.(o),w_(o,r.raeder),o1[e]?.(o,i);let s=mi(.32,()=>{let n=new D(s1);return r.aufbau(n,t,i),a1[e]?.(n),n.geometrie()});n={plan:r,aufbau:o.geometrie(),rad:u1(r.radArt),lenkrad:b1(t.rad.r,r.lenkradFarbe,!!r.lenker),wackel:a(r.wackel),dreht:a(r.dreht),fern:s,radFern:mi(.32,()=>u1(r.radArt))},x1.set(e,n)}this.plan=n.plan;let r=ut(),i=e=>{let t=new bt(e,r);return t.castShadow=!1,t.receiveShadow=!0,t};this.gruppe.add(this.aufbau);let a=i(n.aufbau),o=i(n.fern);this.aufbau.add(a,o),this.sitz.position.set(0,n.plan.sitz[0],n.plan.sitz[1]),this.aufbau.add(this.sitz),this.sitz.add(t.gruppe),this.lenkrad=i(n.lenkrad),this.lenkrad.position.copy(t.rad.mitte),this.sitz.add(this.lenkrad),n.wackel&&(this.wackel=i(n.wackel),this.wackel.position.set(...n.plan.wackel.fuss),this.wackel.castShadow=!0,this.aufbau.add(this.wackel)),n.dreht&&(this.dreht=i(n.dreht),this.dreht.position.set(...n.plan.dreht.ort),this.aufbau.add(this.dreht));let s=e=>{let t=new yr(e,r,n.plan.raeder.length);return t.receiveShadow=!0,t.frustumCulled=!1,this.gruppe.add(t),t};this.raeder=s(n.rad),this.raederFern=s(n.radFern);let c=_n(new bt(n.fern,r)),l=_n(new yr(n.radFern,r,n.plan.raeder.length));l.instanceMatrix=this.raederFern.instanceMatrix,l.frustumCulled=!1,this.aufbau.add(c),this.gruppe.add(l),this.nahTeile=[a,this.raeder,this.lenkrad,...this.dreht?[this.dreht]:[]],this.fernTeile=[o,this.raederFern],this.schatten=[c,l],this.stufe(!0,!0),this.stelleRaeder(0,0,0)}stufe(e,t){let n=`${e}${t}`;if(n!==this.stand){this.stand=n;for(let t of this.nahTeile)t.visible=e;for(let t of this.fernTeile)t.visible=!e;for(let e of this.schatten)e.userData.schatten=t;this.wackel&&(this.wackel.castShadow=e&&t),this.fahrer.stufe(e,t)}}stelleRaeder(e,t,n){this.roll+=e,this.plan.raeder.forEach((e,r)=>{C1.setFromEuler(w1.set(this.roll/e.r,e.lenkt?t:0,0,`YXZ`)),S1.compose(T1.set(e.x,e.r-n*.09,e.z),C1,E1.set(e.b,e.r,e.r)),this.raeder.setMatrixAt(r,S1),this.raederFern.setMatrixAt(r,S1)}),this.raeder.instanceMatrix.needsUpdate=this.raederFern.instanceMatrix.needsUpdate=!0}schritt(e,t,n,r,i){if(this.lenkrad.rotation.set(this.fahrer.rad.neigung,0,0),this.lenkrad.rotateZ(this.plan.lenker?0:t),this.plan.lenker&&this.lenkrad.rotateY(-t*.5),this.wackel){let t=this.wk,a=Math.max(1,Math.ceil(e/.008)),o=Math.min(.05,e)/a;for(let e=0;e<a;e++)t.vx+=(-420*(t.x+r*.16+i*.1)-5.5*t.vx)*o,t.x+=t.vx*o,t.vz+=(-420*(t.z-n*.2)-5.5*t.vz)*o,t.z+=t.vz*o;this.wackel.rotation.set(hr.clamp(t.x,-.7,.7),0,hr.clamp(t.z,-.7,.7))}this.dreht&&(this.dreht.rotation[this.plan.dreht.achse??`z`]+=e*this.plan.dreht.tempo*(.6+3*i))}freigeben(){this.raeder.dispose(),this.raederFern.dispose(),this.fahrer.freigeben()}},t0=class{w=0;y=0;weit=0;aus=0;fov=60;neig=0;rueck=0;neu=!0;blick=new F;nah=0;ruhig=!1;springe(){this.neu=!0}schritt(e,t,n,r,i){let a=t=>this.neu?1:1-Math.exp(-e*t),o=n.lage;this.w+=yt(n.w,this.w)*a(o.schleuder?2.5:6.5),this.y+=(n.y-this.y)*a(n.amBoden?13:5),this.neig+=(n.steig-this.neig)*a(3.5);let s=o.turbo||o.zoomies||o.transporter?1:0;this.weit+=(vn(o.v,0,1.4)*.55+s*.75-this.weit)*a(s?3.2:2),this.aus+=(-o.drift*(this.ruhig?.2:.62)-this.aus)*a(2.6);let c=t.aspect<1?14:t.aspect>2.6?-13:0;this.fov+=(57+(this.ruhig?4:vn(o.v,0,1)*7+s*9)+c-this.fov)*a(s?4.5:2.2),this.rueck=+!!i;let l=([4.9,6.6][this.nah]??4.9)+this.weit+(o.transporter?2.2:0),u=([2.4,3.2][this.nah]??2.4)+ +!!o.transporter,d=this.w+(this.rueck?Math.PI:0)+this.aus*.13,f=Math.sin(d),p=Math.cos(d),m=Math.cos(this.w),h=-Math.sin(this.w);t.position.set(n.x-f*l+m*this.aus,this.y+u-Math.sin(this.neig)*l*(this.rueck?-1:1)*.85,n.z-p*l+h*this.aus);let g=r.orte(t.position.x,t.position.z);g.leer||(t.position.y=Math.max(t.position.y,g.y+.9)),this.blick.set(n.x+f*3.4,this.y+1.05+Math.sin(this.neig)*3.4*(this.rueck?-1:1)*.8,n.z+p*3.4),t.up.set(0,1,0),t.lookAt(this.blick),this.ruhig||t.rotateZ(this.aus*.02),Math.abs(t.fov-this.fov)>.01&&(t.fov=this.fov,t.updateProjectionMatrix()),this.neu=!1}};function n0(e,t,n=5.4){let r=t.orte(e.position.x,e.position.z);if(r.bahn!==0||Math.abs(r.q)<=n)return;let i=t.punkt(r.s,Math.sign(r.q)*n);e.position.x=i.x,e.position.z=i.z}var r0=7.2;function i0(e,t,n){let r=r0/3,i=Math.floor(e/r),a=e%r/r,o=a*.8+.2*W(0,1,a),s=n.laenge,c=[s*.12,(n.schanzen[0]?.s??s*.5)-34,s-52][Math.min(2,i)],l=[{l:46,h:[13,7],q:[-5.4,-3],v:34},{l:30,h:[3.4,7.5],q:[4,5.4],v:30},{l:24,h:[9,4.4],q:[5.4,.6],v:26}][Math.min(2,i)],u=c+o*l.l,d=n.punkt(u,l.q[0]+(l.q[1]-l.q[0])*o),f=n.punkt(u+l.v,0);return t.position.set(d.x,d.y+l.h[0]+(l.h[1]-l.h[0])*o,d.z),t.up.set(0,1,0),t.lookAt(f.x,f.y+1,f.z),t.fov!==56&&(t.fov=56,t.updateProjectionMatrix()),e<r0}function a0(e,t,n,r,i,a){a.neu&&=(a.w=i.w,a.y=i.y,!1),a.w+=yt(i.w,a.w)*(1-Math.exp(-t*3)),a.y+=(i.y-a.y)*(1-Math.exp(-t*6));let o=a.w+.5+Math.sin(e*.32)*.55,s=4.3+W(0,2.5,e)*.5;n.position.set(i.x+Math.sin(o)*s,a.y+1.35,i.z+Math.cos(o)*s),n0(n,r),n.up.set(0,1,0),n.lookAt(i.x,a.y+.95,i.z),n.fov!==48&&(n.fov=48,n.updateProjectionMatrix())}var o0=class{t=99;art=-1;wen=0;fest=new F;w=0;y=0;schritt(e,t,n,r){if(this.t+=e,this.t>6.5){this.t=0,this.art=(this.art+1)%3,this.wen=Math.floor(Math.random()*n.length);let e=n[this.wen];this.w=e.w,this.y=e.y;let t=r.orte(e.x,e.z),i=r.punkt(t.s+42,t.q>0?-5.4:5.4);this.fest.set(i.x,i.y+1.5,i.z)}let i=n[this.wen];this.w+=yt(i.w,this.w)*(1-Math.exp(-e*3)),this.y+=(i.y-this.y)*(1-Math.exp(-e*6)),t.up.set(0,1,0);let a=50;if(this.art===0)t.position.set(i.x+Math.sin(this.w+.55)*5.6,this.y+1.5,i.z+Math.cos(this.w+.55)*5.6),t.lookAt(i.x,this.y+.8,i.z);else if(this.art===1){t.position.copy(this.fest),t.lookAt(i.x,this.y+.8,i.z);let e=t.position.distanceTo(new F(i.x,i.y,i.z));a=vn(62-e*.9,24,60),this.t>3.6&&(this.t=9)}else t.position.set(i.x-Math.sin(this.w-.4)*7,this.y+3.4,i.z-Math.cos(this.w-.4)*7),t.lookAt(i.x+Math.sin(this.w)*4,this.y+.7,i.z+Math.cos(this.w)*4);if(this.art!==1){let e=t.position.clone();n0(t,r),e.equals(t.position)||t.lookAt(i.x,this.y+.8,i.z)}Math.abs(t.fov-a)>.05&&(t.fov=a,t.updateProjectionMatrix())}},s0={abend:{sonneFarbe:new x(`#ffbe7a`),sonneStaerke:4.1,sonneRichtung:new F(.75,.62,.42).normalize(),himmelOben:new x(`#6f8fc8`),himmelHorizont:new x(`#ffc58a`),boden:new x(`#5a3a22`),umgebungStaerke:.42,belichtung:1,kulisse:new x(`#ffe6cc`),kulisseHell:1,grund:new x(`#7a4f2c`),hemiOben:new x(`#ffd9b0`),hemiUnten:new x(`#6b4426`),hemiStaerke:.16},mittag:{sonneFarbe:new x(`#f3f7ff`),sonneStaerke:3.5,sonneRichtung:new F(.66,.68,.32).normalize(),himmelOben:new x(`#4f93ea`),himmelHorizont:new x(`#cfe2f4`),boden:new x(`#5f6a58`),umgebungStaerke:.4,belichtung:.98,kulisse:new x(`#f4f8ff`),kulisseHell:1,grund:new x(`#5e6e4e`),hemiOben:new x(`#dcebff`),hemiUnten:new x(`#5d6446`),hemiStaerke:.15},morgen:{sonneFarbe:new x(`#ffc98a`),sonneStaerke:3.9,sonneRichtung:new F(-.72,.5,.48).normalize(),himmelOben:new x(`#8fb0d8`),himmelHorizont:new x(`#ffd8a8`),boden:new x(`#5f4a36`),umgebungStaerke:.42,belichtung:1,kulisse:new x(`#fff0de`),kulisseHell:1,grund:new x(`#7a5a3a`),hemiOben:new x(`#ffe8cc`),hemiUnten:new x(`#6a4c34`),hemiStaerke:.16,dunst:.16,dunstFarbe:new x(`#ffe2bd`)},nacht:{sonneFarbe:new x(`#c9d8ff`),sonneStaerke:3.1,sonneRichtung:new F(.5,.7,.5).normalize(),himmelOben:new x(`#3a4f8c`),himmelHorizont:new x(`#7c8fc8`),boden:new x(`#2a2420`),umgebungStaerke:.62,belichtung:1.08,kulisse:new x(`#dfe6ff`),kulisseHell:1.05,grund:new x(`#30283a`),hemiOben:new x(`#8fa6e0`),hemiUnten:new x(`#3a2c24`),hemiStaerke:.42}};function c0(e,t){let n=new ge,r=new bt(new te(50,48,24),new cr({side:1,depthWrite:!1,uniforms:{oben:{value:t.himmelOben.clone().multiplyScalar(1.2)},horizont:{value:t.himmelHorizont.clone().multiplyScalar(1.5)},boden:{value:t.boden}},vertexShader:`varying vec3 vR; void main(){ vR = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,fragmentShader:`uniform vec3 oben; uniform vec3 horizont; uniform vec3 boden; varying vec3 vR;
        void main(){ float h = vR.y; vec3 c = h > 0.0 ? mix(horizont, oben, pow(h, 0.6)) : mix(horizont*0.7, boden, pow(-h, 0.4));
        gl_FragColor = vec4(c, 1.0); }`}));n.add(r);let i=(e,t,r,i,a)=>{let o=new bt(new sr(e,t),new xi({color:i.clone().multiplyScalar(r),side:1}));o.position.copy(a),o.lookAt(0,0,0),o.rotateY(Math.PI),n.add(o)},a=new x(1,.97,.92);i(14,8,2.4,a,new F(-14,22,18)),i(4,12,1.8,a,new F(24,10,10)),i(30,4,1.1,t.himmelHorizont,new F(0,6,-30));let o=t.sonneRichtung.clone().multiplyScalar(40);i(5,5,18,t.sonneFarbe,o);let s=new hc(e),c=s.fromScene(n,.02);return s.dispose(),n.traverse(e=>{let t=e;t.isMesh&&(t.geometry.dispose(),t.material.dispose())}),c.texture}var l0={dorf:{stimmung:`mittag`,sonne:{von:[.55,.72,-.42],farbe:`#fff0d6`,staerke:3.5},hemi:{unten:`#7d8a4c`,staerke:.75},umgebung:.45,himmel:{o:`#2f7fd6`,h:`#cfe8f6`,w:`#ffffff`,ws:`#a9c2d8`,s:`#fff1c8`,b1:`#8fb3a8`,b2:`#6d9a78`,tafel:0},nebel:[`#cfe3ee`,110,720],boden:{g1:`#5b8236`,g2:`#9aa74a`,e1:`#a07a50`,e2:`#c49a68`,st:`#94908a`,r1:`#d23a2b`,r2:`#f3ecdf`},grund:0,belag:{feld:1,kern:2,hof:5},ast:0,bogen:`#1f6b52`,wimpel:[`#e23b2c`,`#f3b52e`,`#2f7fd6`,`#3aa35a`,`#fff4dc`],gras:{n:12e3,unten:`#6d8f3a`,oben:`#c2cf6a`,blumen:!0,weit:15},vogel:`#2c2a30`,felder:{menge:.62,breite:34,tiefe:21,ab:16,farben:[`#dcb94e`,`#7fb03e`,`#9a6b42`,`#a9c653`]}},bardenas:{stimmung:`abend`,sonne:{von:[.8,.42,.42],farbe:`#ffd3a0`,staerke:3.9},hemi:{unten:`#b08a5c`,staerke:.7},umgebung:.45,himmel:{o:`#3f7fc4`,h:`#ffdfb0`,w:`#fff4e2`,ws:`#dcae9c`,s:`#ffcf85`,b1:`#cfae9c`,b2:`#c39a78`,tafel:1},nebel:[`#f3d9b6`,110,680],boden:{g1:`#84894a`,g2:`#a3a05e`,e1:`#c39f72`,e2:`#dcc196`,st:`#c9bba4`,r1:`#b5532c`,r2:`#f1e2c4`},grund:1,belag:{fluss:4,schlucht:6,ebene:6},ast:0,bogen:`#8a3f26`,wimpel:[`#c2452a`,`#f0a93a`,`#f7e3b8`,`#7a3f86`,`#2f8a86`],gras:{n:5e3,unten:`#8a7434`,oben:`#dcc474`,blumen:!1,weit:15},vogel:`#5a3a24`,felder:{menge:.3,breite:46,tiefe:26,ab:24,farben:[`#e0bd6a`,`#b9a55a`,`#b98455`,`#d3b070`]}},wald:{stimmung:`morgen`,sonne:{von:[-.62,.66,-.42],farbe:`#ffe2ae`,staerke:4.3},hemi:{unten:`#4c5a30`,staerke:.62},umgebung:.4,himmel:{o:`#4a8fcf`,h:`#f3ead0`,w:`#fffaf0`,ws:`#b9c4c4`,s:`#ffe9b0`,b1:`#8fae9c`,b2:`#4f7a5c`,tafel:0},nebel:[`#d3dfd2`,48,320],boden:{g1:`#456b2a`,g2:`#7f9440`,e1:`#6d4a2b`,e2:`#9a6d42`,st:`#8d867c`,r1:`#c9622c`,r2:`#efe3c8`},grund:2,belag:{lichtung:5,senke:8,hang:4,hochwald:8,klamm:8,schonung:1},ast:0,bogen:`#7a4a26`,wimpel:[`#d9542f`,`#f0b437`,`#f6ead0`,`#4f8f4a`,`#3f7fa8`],gras:{n:9e3,unten:`#4f7a2c`,oben:`#a4c455`,blumen:!0,weit:13},vogel:`#33302c`,felder:{menge:0,breite:40,tiefe:24,ab:30,farben:[`#dcb94e`,`#7fb03e`,`#9a6b42`,`#a9c653`]}},basar:{stimmung:`abend`,sonne:{von:[.5,.74,.45],farbe:`#ffe3b8`,staerke:3.7},hemi:{unten:`#b98f66`,staerke:.95},umgebung:.6,himmel:{o:`#2f86cf`,h:`#ffe9c8`,w:`#fffaf0`,ws:`#d8bfb0`,s:`#ffe0a0`,b1:`#c0aca4`,b2:`#a98f80`,tafel:0},nebel:[`#f2dfc2`,95,560],boden:{g1:`#8f8f50`,g2:`#aeaa66`,e1:`#b48d62`,e2:`#d3b084`,st:`#a59a8a`,r1:`#1f7f8c`,r2:`#f4e6c8`},grund:3,belag:{platz:7,stoffe:2,treppen:7,daecher:2,hof:4,gewuerze:2},ast:1,bogen:`#1d5f78`,wimpel:[`#c8372d`,`#f0a92f`,`#1f8a8c`,`#7a3f86`,`#fff2d8`],gras:{n:700,unten:`#7a8a3a`,oben:`#c0c468`,blumen:!1,weit:3},vogel:`#5a5660`,felder:{menge:.5,breite:32,tiefe:20,ab:52,farben:[`#d9b85e`,`#94a24a`,`#b07a4a`,`#8d7fa8`]}},kueste:{stimmung:`mittag`,sonne:{von:[.72,.62,-.32],farbe:`#fff2d8`,staerke:3.9},hemi:{unten:`#b5a272`,staerke:.75},umgebung:.5,himmel:{o:`#1f7fdc`,h:`#dcf0f6`,w:`#ffffff`,ws:`#b4cbdc`,s:`#fff3cf`,b1:`#a9b9b4`,b2:`#94a08a`,tafel:0},nebel:[`#d6e8ee`,150,860],boden:{g1:`#778940`,g2:`#b0a55a`,e1:`#c29a68`,e2:`#e2c595`,st:`#a09c96`,r1:`#1f63b0`,r2:`#fbf6ea`},grund:4,belag:{oliven:1,dorfweiss:7,klippe:6},ast:0,bogen:`#1b5fa8`,wimpel:[`#1f6fc0`,`#ffffff`,`#f2b632`,`#e2503c`,`#2aa198`],gras:{n:7e3,unten:`#8a8a3c`,oben:`#d8cc7a`,blumen:!0,weit:15},vogel:`#f4f4f2`,felder:{menge:.55,breite:32,tiefe:20,ab:18,farben:[`#e2c263`,`#87a344`,`#b5794a`,`#9a86bd`]}}},u0=new F(0,1,0),d0=new yn,f0=new N,p0=new lt,m0=new F,h0=new F,g0=class{rennen;bilder;gruppe=new _t;fx=new it;spuren=new Ci;sicht;kisten;futter;futterFern;wurf;lichter=new le;kNorm;fNorm;fBoden;kGr;kDreh;dinge=new Map;zeit=0;feinWeit=1;verfolgt=!1;verdeckt=[[],[]];nah=[];wollen=[];constructor(e,t){this.rennen=e,this.bilder=t,this.sicht=e.karts.map(Et);let n=e.kisten.length;this.kisten=[oe(),mi(.3,oe)].map(e=>new yr(e,ut(),n)),this.futter=nr.map(e=>new yr(A(e),ut(),50)),this.futterFern=nr.map(e=>new yr(mi(.3,()=>A(e)),ut(),50)),this.wurf=_n(new yr(new Si(.98,.98,.98),ut(),n)),this.wurf.frustumCulled=!1,this.gruppe.add(this.wurf);let r=e.strecke,i=new F,a=(e,t)=>{let n=r.orte(e,t).y,a=.6,o=r.orte(e+a,t).y-r.orte(e-a,t).y,s=r.orte(e,t+a).y-r.orte(e,t-a).y;return i.set(-o,2*a,-s).normalize(),{n:Math.abs(i.y)>.7?i.clone():new F(0,1,0),y:n}};this.kNorm=e.kisten.map(e=>a(e.x,e.z).n);let o=e.futter.map(e=>a(e.x,e.z));this.fNorm=o.map(e=>e.n),this.fBoden=o.map(e=>e.y);for(let t of e.turbofelder){let e=r.punkt(t.s,t.q),n=s(cs.breite,cs.laenge,(n,i)=>r.punkt(t.s+i,t.q+n).y-e.y);n.position.set(e.x,e.y,e.z),n.rotation.y=e.w,this.gruppe.add(n)}for(let e of r.flecken){let t=r.punkt(e.s,e.q),n=S(e.art,e.laenge,e.breite,(n,i)=>r.punkt(e.s+i,e.q+n).y-t.y);n.position.set(t.x,t.y,t.z),n.rotation.y=t.w,this.gruppe.add(n)}this.gruppe.add(this.lichter.netz);for(let e of[...this.kisten,...this.futter,...this.futterFern])e.castShadow=this.futterFern.includes(e),e.receiveShadow=!0,e.frustumCulled=!1,this.gruppe.add(e);this.kGr=e.kisten.map(()=>1),this.kDreh=e.kisten.map(e=>r.orte(e.x,e.z).w);for(let e of t)e.zurueck(),e.gruppe.visible=!0,this.gruppe.add(e.gruppe);this.gruppe.add(this.fx.netz,this.spuren.netz)}zuSicht(e,t,n,r=this.rennen){let i=r.strecke,a=e.alt,o=Math.hypot(e.x-a.x,e.z-a.z)>2?1:n;t.x=a.x+(e.x-a.x)*o,t.y=a.y+(e.y-a.y)*o,t.z=a.z+(e.z-a.z)*o,t.w=a.w+yt(e.w,a.w)*o,t.quer=a.quer+(e.quer-a.quer)*o,t.dreh=Math.abs(e.dreh-a.dreh)>1?e.dreh:a.dreh+(e.dreh-a.dreh)*o,t.v=e.v,t.vy=e.vy,t.amBoden=e.amBoden||e.transporter>0,t.boden=e.ort.boden,t.schutz=e.schutz;let s=yt(e.w,e.ort.w),c=Math.cos(s),l=Math.sin(s);if(e.ort.bahn===0){let n=(t,n)=>i.hoeheHaupt(e.ort.s+t,e.ort.q+n)+i.schanzeAn(e.ort.s+t,e.ort.q+n);t.steig=vn(Math.atan((n(c*.7,l*.7)-n(-c*.7,-l*.7))/1.4),-.5,.5),t.schraeg=vn(Math.atan((n(-l*.5,c*.5)-n(l*.5,-c*.5))/1),-.4,.4)}else{let n=i.ast,r=e.ort.i;t.steig=Math.atan((n.y[Math.min(n.n-1,r+1)]-n.y[Math.max(0,r-1)])/2)*c,t.schraeg=0}let u=t.lage;if(u.lenk=e.lenk,u.gas=e.gasIst,u.bremse=e.bremseIst,u.v=e.v/e.vmax,u.ax=e.ax,u.drift=e.drift,u.stufe=e.driftStufe,u.turbo=e.turbo>0,u.luft=e.amBoden?0:e.luft,u.schleuder=e.schleuder>0,u.rutsch=e.rutsch>0,u.zoomies=e.zoomies>0,u.transporter=e.transporter>0,u.storch=e.storch>0,u.blase=e.blase>0,u.wartet=r.phase===`warten`||r.phase===`countdown`,u.ende=e.fertig?e.platz<=3?`sieg`:`froh`:``,u.voraus=e.ort.bahn===0?i.kruemmung(e.ort.s+7+e.v*.35):0,e.storch>0){let n=1-e.storch/(e.storchGesamt||2.6);n<.28&&(t.y=Math.max(t.y,i.hoeheHaupt(e.ort.s,e.ort.q)-4)+n*20)}}fuer(e){this.bilder.forEach((t,n)=>{t.gruppe.visible=!this.verdeckt[e][n];let r=this.wollen[n];r&&(r.visible=t.gruppe.visible&&this.rennen.karts[n].wolle>0)})}schritt(e,t,n,r){let i=r?[n,r]:[n],a=(e,t)=>{let i=Math.hypot(e-n.x,t-n.z);return r?Math.min(i,Math.hypot(e-r.x,t-r.z)):i};this.zeit+=e;let o=this.zeit,s=this.rennen,c=i.map((e,t)=>{let n=this.sicht[t],r=n.x-e.x,i=n.z-e.z;return{k:e,ex:r,ez:i,ich:Math.hypot(r,i)}});ca(o),s.karts.forEach((n,r)=>{let i=this.sicht[r];this.zuSicht(n,i,t);let l=a(i.x,i.z),u=this.bilder[r];u.schritt(e,o,i,this.fx,this.spuren,l<75),c.forEach(({k:e,ex:t,ez:n,ich:a},o)=>{let c=this.verdeckt[o],l=a>.1?((i.x-e.x)*t+(i.z-e.z)*n)/a:99,u=s.karts[o].fertig?c[r]?1.02:.94:c[r]?.86:.76;c[r]=this.verfolgt&&r!==o&&l<a*u&&Math.hypot(i.x-e.x,i.z-e.z)<a+3&&Math.abs(i.y-e.y)<4});let d=r<s.menschen||l<(this.nah[r]?24:20)*this.feinWeit;this.nah[r]=d,u.fzg.stufe(d,l<46),u.gruppe.visible=!this.verdeckt[0][r];let f=this.wollen[r];if(n.wolle>0){f||(f=this.wollen[r]=R(),this.gruppe.add(f));let e=vn(n.wolle/.35,.05,1);f.position.set(i.x,i.y+.02,i.z),f.rotation.y=i.w+o*3.4,f.scale.set(1.08/e**.4,e,1.08/e**.4),f.visible=!this.verdeckt[0][r]}else f&&(f.visible=!1)});let l=this.lichter;l.beginne(o);let u=[0,0],d=0;s.kisten.forEach((t,n)=>{let r=+(t.weg<=0),i=this.kGr[n]=this.kGr[n]+(r-this.kGr[n])*(1-Math.exp(-e*(r?7:22))),s=Math.sin(o*2.6+n)*.12,c=a(t.x,t.z);if(d0.compose(m0.set(t.x,t.y+.08+s,t.z),f0.setFromEuler(p0.set(Math.sin(o*1.3+n)*.1,this.kDreh[n]+Math.sin(o*1.15+n*.9)*.75,Math.cos(o*1.1+n)*.1)),h0.setScalar(Math.max(.001,(1.25+.4*hr.smoothstep(c,12,38))*i*(1+.04*Math.sin(o*5.2+n))))),c>120||i<.05)return;let f=+(c>13);this.kisten[f].setMatrixAt(u[f]++,d0),c<40&&this.wurf.setMatrixAt(d++,d0);let p=this.kNorm[n],m=t.y-.78;l.dazu(t.x+p.x*.05,m+.06,t.z+p.z*.05,1.9*i,`#ffc23a`,n,p),l.dazu(t.x,t.y+.1+s,t.z,3.1*i,`#ffb52e`,n*1.7,null),c<45&&Math.random()<e*1.6&&this.glitzer(t.x,t.y+.1,t.z,.7)}),this.kisten.forEach((e,t)=>{e.count=u[t],e.instanceMatrix.needsUpdate=!0}),this.wurf.count=d,this.wurf.instanceMatrix.needsUpdate=!0;let f=this.futter.map(()=>0),p=this.futter.map(()=>0);s.futter.forEach((t,n)=>{let r=a(t.x,t.z);if(t.weg>0||r>110)return;let i=t.rollt?0:n%5==2?2:Math.floor(n/5)%2,s=r>14?p:f,c=(r>14?this.futterFern:this.futter)[i],u=s[i];if(u>=50)return;let d=t.rollt?0:.12+Math.sin(o*3+n*.7)*.08;d0.compose(m0.set(t.x,t.y+d,t.z),f0.setFromEuler(p0.set(t.rollt?t.rollt.t*9:i===2?Math.sin(o*2+n)*.12:0,o*1.9+n*.5,0)),h0.setScalar(1.3+.75*hr.smoothstep(r,9,34)+.05*Math.sin(o*4+n))),c.setMatrixAt(u,d0),s[i]=u+1,!t.rollt&&r<70&&this.fNorm[n]&&l.dazu(t.x,this.fBoden[n]+.06,t.z,.95,i===2?`#5fe0c4`:`#ffd873`,n*.8,this.fNorm[n]),r<30&&Math.random()<e*.5&&this.glitzer(t.x,t.y+.15,t.z,.3)}),this.futter.forEach((e,t)=>{e.count=f[t],e.instanceMatrix.needsUpdate=!0}),this.futterFern.forEach((e,t)=>{e.count=p[t],e.instanceMatrix.needsUpdate=!0});for(let e of s.dinge)a(e.x,e.z)<80&&l.dazu(e.x,e.y+.08,e.z,e.art===`napf`?4:1.9,e.art===`napf`?`#4fc0ff`:e.art===`haeufchen`?`#a6d64a`:e.art===`ball`?`#e6ff4a`:e.art===`wolle`?`#ff7ab0`:`#ff6a4a`,e.id,u0);l.fertig(),this.zeigeDinge(o,e),this.fx.schritt(e),this.spuren.schritt(o)}zeigeDinge(e,t){let n=new Set;for(let r of this.rennen.dinge){n.add(r.id);let i=this.dinge.get(r.id);i||(i=r.art===`napf`?Ce():ve(r.art),i.scale.setScalar(.01),this.dinge.set(r.id,i),this.gruppe.add(i),r.art===`haeufchen`&&(i.rotation.y=Math.random()*6)),r.art===`haeufchen`&&i.children.forEach((t,n)=>{if(t.name===`fliege`){let r=e*(3.2+n)+n*2.1;t.position.set(Math.cos(r)*.5,.75+.14*Math.sin(r*1.7)+n*.08,Math.sin(r)*.5),t.rotation.y=-r}});let a=r.art===`haeufchen`||r.art===`ball`?1.25:r.art===`frisbee`?1.4:r.art===`wolle`?1.35:r.art===`roboter`?1.5:1,o=vn(r.t/.28,0,1);i.scale.setScalar(a*(o<1?o*(1+.5*Math.sin(o*Math.PI)):1));let s=this.rennen.strecke;if(r.art===`haeufchen`||r.art===`napf`){let n=s.mischeWinkel(r.s),a=Math.atan(s.mische(s.haupt,s.haupt.neig,r.s));if(i.position.set(r.x,r.y+(r.t<.3?(.3-r.t)*1.5:0),r.z),r.art===`napf`)i.rotation.set(-Math.atan((s.hoeheHaupt(r.s+1,r.q)-s.hoeheHaupt(r.s-1,r.q))/2),n,a,`YXZ`);else{let n=1+Math.sin(e*6)*.03;i.scale.y*=n,Math.random()<t*5&&this.fx.neu({x:r.x+(Math.random()-.5)*.5,y:r.y+.7,z:r.z+(Math.random()-.5)*.5,vy:.55,dauer:1.1,gr:.18,gr2:.42,farbe:`#a9c25a`,deck:.4,bild:u.wolke})}}else r.art===`ball`?(i.position.set(r.x,r.y+.4+Math.abs(Math.sin(r.t*8.5))*.55,r.z),i.rotation.set(r.t*15,Math.atan2(r.vx,r.vz),0,`YXZ`)):r.art===`wolle`?(i.position.set(r.x,r.y+.5+Math.abs(Math.sin(r.t*6))*.2,r.z),i.rotation.set(r.t*11,Math.atan2(r.vx,r.vz),0,`YXZ`),Math.random()<t*60&&this.fx.neu({x:r.x,y:r.y+.12,z:r.z,dauer:.9,gr:.1,gr2:.07,farbe:`#f0659a`,bild:u.kruemel})):r.art===`roboter`?(i.position.set(r.x,r.y+.02+Math.abs(Math.sin(e*24))*.015,r.z),i.rotation.set(0,s.mischeWinkel(r.s)+Math.sin(e*5)*.12+(r.stufe?Math.sin(e*20)*.06:0),0),i.children.forEach((t,n)=>{t.name===`buerste`&&(t.rotation.y=e*(n%2?16:-16))}),Math.random()<t*22&&this.fx.neu({x:r.x+(Math.random()-.5)*.8,y:r.y+.15,z:r.z+(Math.random()-.5)*.8,vy:.5,dauer:.5,gr:.2,gr2:.5,farbe:`#e8dcc4`,deck:.45,bild:u.wolke}),r.stufe&&Math.random()<t*12&&this.fx.neu({x:r.x,y:r.y+.7,z:r.z,dauer:.3,gr:.4,gr2:1.7,farbe:`#ff5a3a`,bild:u.ring,leucht:.8})):(i.position.set(r.x,r.y+.75+Math.sin(r.t*5)*.07,r.z),i.rotation.set(.12*Math.sin(r.t*6),r.t*20,.14,`ZXY`));(r.art===`ball`||r.art===`frisbee`)&&this.fx.neu({x:r.x,y:i.position.y,z:r.z,dauer:.25,gr:.4,gr2:.1,farbe:r.art===`ball`?`#e6f56a`:`#ffb39a`,deck:.35,bild:u.funke,leucht:.6})}for(let[e,t]of this.dinge)n.has(e)||(this.gruppe.remove(t),this.dinge.delete(e))}ereignis(e){let t=e.kart>=0?this.bilder[e.kart]:void 0,n=e.kart>=0?this.rennen.karts[e.kart]:void 0,r=e.kart>=0?this.sicht[e.kart]:void 0;switch(e.art){case`ueberholt`:t.bew.mache(`jubel`);break;case`ueberholtworden`:{let e=0,r=9;for(let t of this.rennen.karts)if(t!==n&&t.platz<n.platz){let i=t.x-n.x,a=t.z-n.z,o=Math.hypot(i,a);o<r&&(r=o,e=i*Math.cos(n.w)-a*Math.sin(n.w))}r<9&&t.bew.mache(e>0?`umschauenL`:`umschauenR`);break}case`turbo`:t.stoss(-.4),(e.wert??0)>=2&&t.bew.mache(`jubel`),this.ringe(r,(e.wert??0)===3?`#c06bff`:`#ffb347`);break;case`startturbo`:t.bew.mache(`jubel`);break;case`huepfer`:(e.wert??0)>2.5&&(t.stoss(-.3),this.staubkranz(r,6,.5));break;case`landung`:t.stoss(.45),this.staubkranz(r,10,.75);break;case`kiste`:t.bew.mache(`kiste`);break;case`werfen`:t.bew.mache(`werfen`);break;case`ablegen`:t.bew.mache(`ablegen`);break;case`rempler`:if(e.wert>1.6){t.bew.mache(`rempler`),t.stoss(.35),this.bilder[e.mit].bew.mache(`rempler`),this.bilder[e.mit].stoss(.35);let n=this.sicht[e.mit];this.funken((r.x+n.x)/2,r.y+.6,(r.z+n.z)/2,r,7,`#fff2b8`)}break;case`bande`:t.bew.mache(`rempler`),t.stoss(.5),this.funken(r.x,r.y+.5,r.z,r,6,`#e8d9bd`);break;case`treffer`:case`fehlstart`:t.stoss(.9);for(let e=0;e<10;e++)this.fx.neu({x:r.x,y:r.y+.8,z:r.z,vx:Math.sin(e)*4,vz:Math.cos(e)*4,vy:3+Math.random()*2,schwer:8,dauer:.7,gr:.34,gr2:.12,farbe:e%2?`#ffd83d`:`#ffffff`,bild:u.stern,vdreh:6});break;case`puff`:this.puff(e);break;case`blaseweg`:for(let e=0;e<16;e++){let t=e*.8;this.fx.neu({x:r.x+Math.cos(t)*1.1,y:r.y+.9+Math.sin(e*1.7)*.9,z:r.z+Math.sin(t)*1.1,vx:Math.cos(t)*2.5+Math.sin(r.w)*r.v*.8,vz:Math.sin(t)*2.5+Math.cos(r.w)*r.v*.8,vy:1,schwer:5,dauer:.5,gr:.14,farbe:[`#bfeaff`,`#ffd3f3`,`#e7ffd6`][e%3],bild:u.tropfen})}break;case`ziel`:(e.wert===1||n.nr<this.rennen.menschen)&&this.konfetti(r);break;case`futter`:this.zuNah(r)&&this.futterWeg(e,r);break;case`bellen`:t.bew.mache(`jubel`),t.stoss(-.3);for(let e=0;e<4;e++)this.fx.neu({x:r.x,y:r.y+.5+e*.22,z:r.z,vx:Math.sin(r.w)*r.v*.9,vz:Math.cos(r.w)*r.v*.9,dauer:.4+e*.13,gr:.6,gr2:5.4+e*1.5,farbe:[`#fff3b0`,`#ffd45c`,`#ff9a3a`,`#fff3b0`][e],deck:.5-e*.06,bild:u.ring,leucht:.35});for(let e=0;e<20;e++){let t=e*.314;this.fx.neu({x:r.x+Math.sin(t)*1.4,y:r.y+.25,z:r.z+Math.cos(t)*1.4,vx:Math.sin(t)*15+Math.sin(r.w)*r.v,vz:Math.cos(t)*15+Math.cos(r.w)*r.v,brems:2,dauer:.5,gr:.5,gr2:1.3,farbe:`#f1e4c8`,deck:.55,bild:u.wolke})}break;case`geschubst`:t.bew.mache(`rempler`),t.stoss(.6);break;case`umwickelt`:t.bew.mache(`rempler`),t.stoss(.4);break;case`entwirrt`:for(let e=0;e<14;e++){let t=e*.45;this.fx.neu({x:r.x+Math.sin(t),y:r.y+.4+e%4*.25,z:r.z+Math.cos(t),vx:Math.sin(t)*3+Math.sin(r.w)*r.v*.7,vz:Math.cos(t)*3+Math.cos(r.w)*r.v*.7,vy:2,schwer:7,dauer:.7,gr:.16,farbe:e%2?`#e8407a`:`#ff9ac0`,bild:u.kruemel,vdreh:9})}break;case`dose`:t.bew.mache(`kiste`),this.ringe(r,`#ffd45c`);for(let e=0;e<16;e++){let t=e*.4;this.fx.neu({x:r.x,y:r.y+1.5,z:r.z,vx:Math.sin(t)*1.8+Math.sin(r.w)*r.v,vz:Math.cos(t)*1.8+Math.cos(r.w)*r.v,vy:3+e%4*.6,schwer:9,dauer:.75,gr:.17,farbe:[`#a5623a`,`#e07a3a`,`#7fae45`,`#ffd45c`][e%4],bild:u.kruemel,vdreh:8})}break;case`kunststueck`:t.bew.mache(`jubel`),this.ringe(r,`#8fe0ff`);for(let e=0;e<8;e++)this.glitzer(r.x,r.y+.8,r.z,1);break;case`pfuetze`:for(let e=0;e<16;e++){let t=(Math.random()-.5)*2.4+(e%2?1.57:-1.57);this.fx.neu({x:r.x,y:r.y+.1,z:r.z,vx:Math.sin(r.w+t)*4+Math.sin(r.w)*r.v*.6,vz:Math.cos(r.w+t)*4+Math.cos(r.w)*r.v*.6,vy:2.5+Math.random()*2,schwer:12,dauer:.5,gr:.18,gr2:.08,farbe:e%3?`#8fdcff`:`#e9f8ff`,bild:u.tropfen})}break;case`turbofeld`:t.stoss(-.45),this.ringe(r,`#ffb52e`),this.ringe(r,`#4fd0ff`,.09),n.nr<this.rennen.menschen&&t.bew.mache(`jubel`)}}staubkranz(e,t,n){if(this.zuNah(e))for(let r=0;r<t;r++){let i=r/t*Math.PI*2;this.fx.neu({x:e.x+Math.sin(i)*.7,y:e.y+.12,z:e.z+Math.cos(i)*.7,vx:Math.sin(i)*3.2+Math.sin(e.w)*e.v*.5,vz:Math.cos(i)*3.2+Math.cos(e.w)*e.v*.5,vy:.5,brems:3,dauer:.42,gr:n*.5,gr2:n,farbe:`#eee3cd`,deck:.5,bild:u.wolke})}}zuNah(e){return this.sicht.slice(0,this.rennen.menschen).some(t=>Math.hypot(e.x-t.x,e.z-t.z)<45)}glitzer(e,t,n,r){this.fx.neu({x:e+(Math.random()-.5)*2*r,y:t+(Math.random()-.3)*1.6*r,z:n+(Math.random()-.5)*2*r,vy:.35,dauer:.7,gr:.05,gr2:.34,farbe:`#fffbe0`,bild:u.glanz,leucht:.9})}futterWeg(e,t){let n=Math.sin(t.w)*t.v,r=Math.cos(t.w)*t.v;this.fx.neu({x:e.x,y:e.y+.1,z:e.z,vx:n*.7,vz:r*.7,dauer:.32,gr:.3,gr2:2,farbe:`#ffd873`,bild:u.ring,leucht:.9,deck:.9});for(let t=0;t<9;t++){let i=t*.7,a=t%3==0;this.fx.neu({x:e.x,y:e.y+.1,z:e.z,vx:n*.92+Math.cos(i)*2.6,vz:r*.92+Math.sin(i)*2.6,vy:1.6+Math.random()*2,schwer:7,dauer:.5,gr:a?.34:.12,gr2:.06,farbe:a?`#fff3b0`:[`#e2592f`,`#f0a63c`,`#8fbf45`][t%3],bild:a?u.glanz:u.kruemel,leucht:a?.8:0,vdreh:8})}}ringe(e,t,n=0){this.fx.neu({x:e.x,y:e.y+.6+n,z:e.z,vx:Math.sin(e.w)*e.v*.75,vz:Math.cos(e.w)*e.v*.75,dauer:.35,gr:.6,gr2:3.4,farbe:t,deck:.7,bild:u.ring,leucht:.8})}funken(e,t,n,r,i,a){for(let o=0;o<i;o++)this.fx.neu({x:e,y:t,z:n,vx:Math.sin(r.w)*r.v*.7+(Math.random()-.5)*6,vz:Math.cos(r.w)*r.v*.7+(Math.random()-.5)*6,vy:1+Math.random()*2.5,schwer:11,dauer:.35,gr:.09,farbe:a,bild:u.funke,leucht:.9,lang:.04})}puff(e){let t=e.was===`haeufchen`,n=e.was===`knochen`?[`#d99a4e`,`#8a5328`,`#ffd34a`,`#e6ad62`]:t?[`#7a4a26`,`#8f5b32`]:e.was===`ball`?[`#d5e83a`,`#ffffff`]:e.was===`frisbee`?[`#e2453a`,`#fff2d2`]:e.was===`wolle`?[`#e8407a`,`#ff9ac0`]:e.was===`roboter`?[`#f3f5f2`,`#2fb7a4`,`#ffb52e`,`#2a3b3f`]:[`#e9dcc4`];if(e.was===`knochen`){this.fx.neu({x:e.x,y:e.y,z:e.z,dauer:.4,gr:.6,gr2:4.6,farbe:`#ffc23a`,bild:u.ring,leucht:.9}),this.fx.neu({x:e.x,y:e.y,z:e.z,dauer:.22,gr:3.2,gr2:1,farbe:`#fff3c0`,bild:u.funke,leucht:.9});for(let t=0;t<12;t++){let n=t*.53,r=3+Math.random()*3;this.fx.neu({x:e.x,y:e.y,z:e.z,vx:Math.sin(n)*r,vz:Math.cos(n)*r,vy:2+Math.random()*3,schwer:9,dauer:.7,gr:t%2?.5:.26,gr2:.08,farbe:t%2?`#fff0a0`:`#ff8a3a`,bild:t%2?u.glanz:u.stern,leucht:.5,vdreh:5})}}let r=e.was===`blase`?5:16;for(let i=0;i<r;i++){let a=i/r*6.28,o=2.5+Math.random()*3;this.fx.neu({x:e.x,y:e.y,z:e.z,vx:Math.sin(a)*o,vz:Math.cos(a)*o,vy:1.5+Math.random()*3.5,schwer:12,dauer:.6,gr:.2,gr2:.12,farbe:n[i%n.length],bild:t?u.tropfen:u.kruemel,dreh:a,vdreh:8})}for(let t=0;t<4;t++)this.fx.neu({x:e.x+Math.random()-.5,y:e.y,z:e.z+Math.random()-.5,vy:.8,dauer:.4,gr:.4,gr2:1.1,farbe:`#ffffff`,deck:.4,bild:u.wolke,dreh:t})}konfetti(e,t=70){let n=[`#e23b2c`,`#f3b52e`,`#2f7fd6`,`#3aa35a`,`#fff4dc`,`#c65cff`];for(let r=0;r<t;r++){let t=Math.random()*6.28,i=Math.random()*5;this.fx.neu({x:e.x+Math.sin(t)*i,y:e.y+2.5+Math.random()*3.5,z:e.z+Math.cos(t)*i,vx:Math.random()*2-1,vz:Math.random()*2-1,vy:1-Math.random(),schwer:1.4,brems:.6,dauer:2.2+Math.random()*1.4,gr:.14,farbe:n[r%n.length],bild:u.kruemel,vdreh:(Math.random()-.5)*16})}}freigeben(){yi(this.wurf);for(let e of[this.wurf,...this.kisten,...this.futter,...this.futterFern])e.dispose();this.lichter.freigeben(),this.fx.netz.geometry.dispose(),this.fx.netz.material.dispose(),this.spuren.netz.geometry.dispose(),wm(this.gruppe,!0)}},_0=new WeakSet,v0=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function y0(e,t){let n=new Set([t]);for(let r=0;r<e.eltern.length;r++)for(let i=r;i>=0;i=e.eltern[i])if(i===t){n.add(r);break}return n}function b0(e,t,n,r){let i=null;if(e.traverse(e=>{e.isSkinnedMesh&&(i??=e)}),!i)return null;let a=i;e.updateMatrixWorld(!0);let o=t.hals[0]??t.kopf,s=t.eltern[o],c=(e=>t.knochen[e].getWorldPosition(new F))(s),l=n.mitte.clone().addScaledVector(t.vorn,-r.hinten*n.abstand).addScaledVector(t.oben,-r.tief*n.abstand),u=l.clone().sub(c).dot(t.rechts);l.addScaledVector(t.rechts,-u*.7);let d=c.clone().lerp(l,r.fuss),f=Array.from({length:5},(e,t)=>d.clone().lerp(l,t/4)),p=l.clone().sub(d),m=p.length();p.normalize();let h=t.knochen[t.wurzel].parent,g=a.skeleton.bones.indexOf(t.knochen[t.kopf]),_=t.knochen[t.kopf].matrixWorld.clone().multiply(a.skeleton.boneInverses[g]),v=h.matrixWorld.clone().invert(),y=f.slice(0,4).map((e,t)=>{let n=new xn;return n.name=`hals_neu_${t}`,new yn().makeTranslation(e).premultiply(v).decompose(n.position,n.quaternion,n.scale),h.add(n),n.updateMatrixWorld(!0),n}),b=a.skeleton,x=b.bones.length,S=[...b.boneInverses.map(e=>e.clone()),...y.map(e=>e.matrixWorld.clone().invert().multiply(_))];if(a.bind(new fe([...b.bones,...y],S),a.bindMatrix),!_0.has(a.geometry)){_0.add(a.geometry);let e=y0(t,t.kopf),n=new Set(t.hals),r=b.bones.map(r=>{let i=t.knochen.indexOf(r);return e.has(i)?2:+!!n.has(i)}),i=a.geometry.attributes.skinIndex,o=a.geometry.attributes.skinWeight,c=b.bones.indexOf(t.knochen[s]),l=new F,u=new F,f=new Map,h=(e,t)=>{t>1e-4&&f.set(e,(f.get(e)??0)+t)};for(let e=0;e<i.count;e++){a.getVertexPosition(e,l),l.applyMatrix4(a.matrixWorld),u.copy(l).sub(d);let t=u.dot(p)/m,n=u.addScaledVector(p,-t*m).length()/m,s=0;for(let t=0;t<4;t++)r[i.getComponent(e,t)]&&(s+=o.getComponent(e,t));if(t<-.6&&s<.02)continue;let _=v0(-.45,.45,t-Math.max(0,n-.7)*.25),v=Math.max(v0(.72,1.12,t),v0(.9,.995,s)*v0(.2,.62,t)*v0(.35,.6,n));f.clear(),h(g,v);let y=Math.max(_,v)-v,b=Math.min(3,Math.max(0,t*4-.5)),S=Math.min(2,Math.floor(b));h(x+S,y*(1-(b-S))),h(x+S+1,y*(b-S));let C=1-v-y;if(C>1e-4){let t=0;for(let n=0;n<4;n++)r[i.getComponent(e,n)]||(t+=o.getComponent(e,n));if(t<.001)h(c,C);else for(let n=0;n<4;n++)r[i.getComponent(e,n)]||h(i.getComponent(e,n),C*o.getComponent(e,n)/t)}let w=[...f].sort((e,t)=>t[1]-e[1]).slice(0,4),T=w.reduce((e,t)=>e+t[1],0);for(let t=0;t<4;t++)i.setComponent(e,t,w[t]?.[0]??0),o.setComponent(e,t,(w[t]?.[1]??0)/T)}i.needsUpdate=o.needsUpdate=!0}return{knochen:y,punkte:f,basis:s}}function x0(e,t,n,r,i,a){e.updateMatrixWorld(!0);let o=y0(t,t.kopf),s=e=>t.knochen[e].getWorldPosition(new F),c=n?n.punkte[4].clone():r.mitte.clone().addScaledVector(t.vorn,-1.1*r.abstand).addScaledVector(t.oben,-.7*r.abstand),l=n?n.punkte[0].clone():s(t.hals[0]??t.kopf),u=c.clone().sub(l).normalize(),d=t.rechts.clone(),f=u.clone().cross(d).normalize();d.copy(f).cross(u).normalize();let p=new yn().makeBasis(d,u,f),m=(e,t,n,r)=>new yn().makeTranslation(e).multiply(p).multiply(new yn().makeScale(t,n,r)).multiply(p.clone().transpose()).multiply(new yn().makeTranslation(e.clone().negate())),h=m(c,i,i,i),g=m(l,a[0],1,a[1]);return e.traverse(e=>{let r=e;if(!r.isSkinnedMesh)return;let i=r.skeleton.bones,a=i.indexOf(t.knochen[t.kopf]);if(a<0)return;let s=t.knochen[t.kopf].matrixWorld.clone().multiply(r.skeleton.boneInverses[a]),c=s.clone().invert(),l=r.skeleton.boneInverses.map((e,r)=>{let a=t.knochen.indexOf(i[r]),l=o.has(a)?h:a>=0&&t.hals.includes(a)||n?.knochen.includes(i[r])?g:null;return l?e.clone().multiply(c).multiply(l).multiply(s):e.clone()});r.bind(new fe(i.slice(),l),r.bindMatrix)}),{fuss:l.clone(),kopf:c.clone()}}var S0=3,C0=5.6,w0={value:1},T0=`hoch`;function E0(e){T0=e,w0.value=e===`niedrig`?0:1}{let e=typeof location>`u`?null:new URLSearchParams(location.search).get(`guete`);(e===`hoch`||e===`mittel`||e===`niedrig`)&&E0(e)}var ev=`
uniform vec3 fFuss, fKopf, fVorn;
uniform float fMass, fLang, fBreit, fFein;
float fHash(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float fRausch(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(fHash(i), fHash(i + vec3(1,0,0)), f.x), mix(fHash(i + vec3(0,1,0)), fHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(fHash(i + vec3(0,0,1)), fHash(i + vec3(1,0,1)), f.x), mix(fHash(i + vec3(0,1,1)), fHash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
`;function tv(e,t){Object.assign(e.uniforms,{fFuss:{value:t.fuss},fKopf:{value:t.kopf},fVorn:{value:t.vorn},fMass:{value:t.mass},fLang:{value:t.lang},fBreit:{value:t.breit},fMasse:{value:new gt(t.boden,t.hoehe)},fFein:w0}),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`${ev}
float fNass = 0.0;
float fAuge(vec3 auge, vec2 mass) {
  vec3 d = vGesicht - auge; float t = dot(d, mVorn) / mass.x;
  return (1.0 - smoothstep(0.86, 1.0, length(vec2(dot(d, mQuer), dot(d, mHoch)) / mass))) * step(-1.6, t) * step(t, 1.1);
}
void main() {`).replace(`#include <color_fragment>`,`#include <color_fragment>
{
  float hell = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1));
  float auge = max(fAuge(mAugeL, mMassL), fAuge(mAugeR, mMassR)) * (1.0 - mDeckung);
  vec3 nd = vGesicht - mMundM - mHoch * 0.3 * mAbstand;
  float nase = (1.0 - smoothstep(0.3, 0.5, length(nd) / mAbstand)) * (1.0 - smoothstep(0.03, 0.09, hell)) * (1.0 - mDeckung);
  fNass = max(auge, nase * 0.8);
  // Schatten des Schädels auf dem Hals: trennt Kopf und Nacken auch von hinten
  vec3 ax = fKopf - fFuss; float u = dot(vGesicht - fFuss, ax) / dot(ax, ax);
  float n = (u - 0.72) / (u > 0.72 ? 0.2 : 0.42);
  diffuseColor.rgb *= 1.0 - 0.36 * exp(-n * n) * (1.0 - fNass) * smoothstep(0.9, 1.5, length(vGesicht - 0.5 * (mAugeL + mAugeR)) / mAbstand);
  if (fFein > 0.5) {
    // Strähnen laufen vom Kopf zur Rute, weiter weg verschwinden sie, statt zu flimmern
    vec3 q = vGesicht * fMass; q -= fVorn * dot(q, fVorn) * 0.72; q.y *= 0.6;
    float sicht = 1.0 - smoothstep(0.35, 1.1, length(fwidth(q)) / fBreit);
    float s = fRausch(q / fBreit) * 0.6 + fRausch(q / (fBreit * 0.45) + 7.0) * 0.4;
    diffuseColor.rgb *= 1.0 + (s - 0.5) * 0.42 * sicht * (1.0 - max(fNass, mDeckung));
  }
}`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor = 0.0;
roughnessFactor = mix(max(roughnessFactor, 0.82), 0.1, fNass);`).replace(`#include <opaque_fragment>`,`{
  // Lichtsaum: feine Haare am Umriss fangen Licht, statt zu glänzen
  float saum = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 2.6) * (1.0 - fNass);
  outgoingLight += (reflectedLight.indirectDiffuse * 0.9 + reflectedLight.directDiffuse * 0.45) * saum;
}
#include <opaque_fragment>`)}var nv=-1,rv=new Map,iv=[];function av(e,t,n){e!==nv&&(rv.size&&(iv=[...rv].sort((e,t)=>e[1]*(e[0]===iv[0]?.75:1)-t[1]*(t[0]===iv[0]?.75:1)).slice(0,2).map(e=>e[0])),nv=e,rv=new Map),rv.set(t,n);let r=iv.indexOf(t);return r<0&&rv.size===1&&!iv.some(e=>rv.has(e))&&iv.length<2?0:r}var ov=new F,sv=new F;function cv(e){let t=new pi;for(let[n,r]of Object.entries(e.geometry.attributes))t.setAttribute(n,r);t.setIndex(e.geometry.index),t.instanceCount=0,t.boundingSphere=e.geometry.boundingSphere,t.boundingBox=e.geometry.boundingBox;let n={value:8},r=function(e,t){let n=e.clone(),r=e.onBeforeCompile;return n.alphaToCoverage=!0,n.normalMap=null,n.onBeforeCompile=e=>{r(e),e.uniforms.fLagen=t,e.vertexShader=e.vertexShader.replace(`void main() {`,`uniform vec3 fVorn; uniform float fMass, fLang; uniform vec2 fMasse; uniform float fLagen;
varying float fH;
void main() {
fH = (float(gl_InstanceID) + 1.0) / fLagen;`).replace(`#include <morphtarget_vertex>`,`#include <morphtarget_vertex>
{
  // im Gesicht, an Ohren und Pfoten kurz, am Körper lang; nach hinten und leicht nach unten gekämmt
  float g = length(position - 0.5 * (mAugeL + mAugeR)) / mAbstand;
  float l = fLang / fMass * mix(0.22, 1.0, smoothstep(1.0, 2.6, g));
  l *= mix(0.3, 1.0, smoothstep(0.1, 0.42, (position.y - fMasse.x) / fMasse.y));
  l *= 1.0 - 0.55 * smoothstep(0.7, 1.5, dot(position - 0.5 * (mAugeL + mAugeR), mHoch) / mAbstand);
  vec3 k = -fVorn - vec3(0.0, 0.55, 0.0); k -= normal * dot(k, normal);
  transformed += normal * l * fH + k * l * 1.1 * fH * fH;
}`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying float fH;
void main() {`).replace(`#include <alphatest_fragment>`,`{
  vec3 q = vGesicht * fMass;
  float r = fRausch(q / (fBreit * 0.62)) * 0.55 + fRausch(q / (fBreit * 0.3) + 5.0) * 0.45;
  float d = r - mix(0.3, 0.74, fH);
  vec3 nd = vGesicht - mMundM - mHoch * 0.2 * mAbstand;
  float kahl = max(max(fAuge(mAugeL, mMassL * 1.5), fAuge(mAugeR, mMassR * 1.5)), 1.0 - smoothstep(0.45, 0.75, length(nd) / mAbstand));
  diffuseColor.a = clamp(d / max(fwidth(d), 0.02) + 0.5, 0.0, 1.0) * (1.0 - kahl);
  if (diffuseColor.a < 0.05) discard;
  diffuseColor.rgb *= mix(0.74, 1.16, fH);
}`)},n.customProgramCacheKey=()=>`mimik-flor`,n}(e.material,n),i=new be(t,r);return i.name=`flor`,i.bindMode=e.bindMode,i.bind(e.skeleton,e.bindMatrix),i.position.copy(e.position),i.quaternion.copy(e.quaternion),i.scale.copy(e.scale),i.frustumCulled=!1,i.receiveShadow=!0,i.castShadow=!1,i.onBeforeRender=(e,a,o)=>{if(t.instanceCount=0,T0!==`hoch`||i.material!==r)return;let s=o;ov.setFromMatrixPosition(i.skeleton.bones[0].matrixWorld),sv.setFromMatrixPosition(s.matrixWorld);let c=ov.distanceTo(sv)/s.projectionMatrix.elements[5];if(!s.isPerspectiveCamera||c>C0)return;sv.copy(ov).applyMatrix4(s.matrixWorldInverse).applyMatrix4(s.projectionMatrix);let l=av(e.info.render.frame,i,c*(1+1.5*Math.min(2,Math.abs(sv.x))));t.instanceCount=n.value=l===0?8:l===1?S0:0},e.parent.add(i),i}var lv={kopf:1.1,hals:[.88,.94],ohrGrenze:.4,ohrAb:.12,fell:[.014,.02],achsel:[.08,.19]},uv={umbra:{fell:[.034,.03],kopf:1.2,hals:[.68,.84],neu:{fuss:.3,hinten:1.2,tief:.6,lang:1.2},schulterFest:!0,auf:.5},hund_gruen:{fell:[.034,.03],kopf:1.18,hals:[.74,.82],neu:{fuss:.25,hinten:1.2,tief:.6,lang:1.15},auf:.65},fjord:{fell:[.03,.026],kopf:1.16,hals:[.72,.8],neu:{fuss:.25,hinten:1.2,tief:.6,lang:1.12},auf:.7},lavanda:{fell:[.03,.026],kopf:1.16,hals:[.74,.84],neu:{fuss:.25,hinten:1.2,tief:.6,lang:1.12},auf:.7},chili:{fell:[.022,.022],kopf:1.14,hals:[.8,.86],neu:{fuss:.3,hinten:1.2,tief:.6,lang:1.2},auf:.7},thymi:{fell:[.012,.02],kopf:1.2,hals:[.86,.92],neu:{fuss:.25,hinten:1.2,tief:.6,lang:1.05},auf:.75},scotty:{fell:[.012,.018],kopf:1.14,hals:[.7,.8],neu:{fuss:.25,hinten:1,tief:.6,lang:1.2},auf:.7},figo:{fell:[.03,.034]},viorea:{fell:[.012,.018],kopf:1.1},indigo:{fell:[.009,.018],kopf:1.14,hals:[.92,.95]},mango:{fell:[.026,.026],kopf:1.12,hals:[.78,.86]}},dv=e=>({...lv,...uv[e]}),fv=new WeakSet;function pv(e,t){e.updateMatrixWorld(!0);let n=t.knochen.map(e=>e.getWorldPosition(new F)),r=[...Object.values(t.beine).map(e=>e.idx),t.rute].filter(e=>e.length>1),i=new Map;r.forEach((e,t)=>e.forEach(e=>i.set(e,t)));let{vl:a,vr:o,hl:s,hr:c}=t.beine,l=.13*(a.laenge+o.laenge+s.laenge+c.laenge)/4,u=new F,d=new F,f=(e,t)=>{let r=1/0,i=e[0];for(let a=0;a<e.length-1;a++){let o=n[e[a]];u.copy(n[e[a+1]]).sub(o),d.copy(t).sub(o);let s=Math.min(1,Math.max(0,d.dot(u)/Math.max(1e-9,u.lengthSq()))),c=d.addScaledVector(u,-s).length();c<r&&(r=c,i=s>.98?e[a+1]:e[a])}return{d:r,i}},p=0,m=new F;return e.traverse(e=>{let n=e;if(!n.isSkinnedMesh||fv.has(n.geometry))return;fv.add(n.geometry);let a=n.geometry.attributes.skinIndex,o=n.geometry.attributes.skinWeight;if(!a||!o)return;let s=n.skeleton.bones.map(e=>t.knochen.indexOf(e)),c=new Map(s.map((e,t)=>[e,t])),u=0;for(let e=0;e<a.count;e++){let t=null;for(let d=0;d<4;d++){if(o.getComponent(e,d)<.004)continue;let p=i.get(s[a.getComponent(e,d)]);if(p===void 0)continue;t||(n.getVertexPosition(e,m).applyMatrix4(n.matrixWorld),r.forEach((e,n)=>{let r=f(e,m);(!t||r.d<t.d)&&(t={...r,j:n})}));let h=t;if(h.j===p)continue;let g=f(r[p],m).d,_=c.get(h.i);g>l&&g>1.5*h.d&&_!==void 0&&(a.setComponent(e,d,_),u++)}}u&&(a.needsUpdate=!0),p+=u}),p}var mv=new WeakSet;function hv(e,t,n,r){e.updateMatrixWorld(!0);let i=t.knochen.map(e=>e.getWorldPosition(new F)),a=new F,o=new F,s=new F;e.traverse(e=>{let c=e;if(!c.isSkinnedMesh||mv.has(c.geometry))return;mv.add(c.geometry);let l=c.geometry.attributes.skinIndex,u=c.geometry.attributes.skinWeight,d=c.skeleton.bones.map(e=>t.knochen.indexOf(e));for(let e of n){let n=new Set(e),f=d.indexOf(t.eltern[e[0]]),p=0;for(let t=1;t<e.length;t++)p+=i[e[t]].distanceTo(i[e[t-1]]);let m=i[e[0]].y,h=i[e.at(-1)].y;for(let t=0;t<l.count;t++){let g=0;for(let e=0;e<4;e++)n.has(d[l.getComponent(t,e)])&&(g+=u.getComponent(t,e));if(g<.004)continue;c.getVertexPosition(t,a),a.applyMatrix4(c.matrixWorld);let _=1/0;for(let t=1;t<e.length;t++){o.copy(i[e[t-1]]),s.copy(i[e[t]]).sub(o);let n=Math.min(1,Math.max(0,a.clone().sub(o).dot(s)/Math.max(1e-9,s.lengthSq())));_=Math.min(_,a.distanceTo(o.addScaledVector(s,n)))}let v=Math.min(1,Math.max(0,(_/p-r[0])/(r[1]-r[0]))),y=Math.min(1,Math.max(0,((a.y-h)/(m-h)-.42)/.2)),b=v*v*(3-2*v)*y;if(b<=0)continue;let x=0,S=-1,C=-1;for(let e=0;e<4;e++){let r=l.getComponent(t,e);if(n.has(d[r])){let n=u.getComponent(t,e);x+=n*b,u.setComponent(t,e,n*(1-b))}r===f&&(S=e),(C<0||u.getComponent(t,e)<u.getComponent(t,C))&&(C=e)}if(S<0){S=C;let e=u.getComponent(t,C);l.setComponent(t,S,f),u.setComponent(t,S,e)}u.setComponent(t,S,u.getComponent(t,S)+x)}}l.needsUpdate=u.needsUpdate=!0})}var gv={mira:{augeL:[.0855,.2918,-.3136],augeR:[-.0377,.2957,-.3589],massL:[.0288,.0307],massR:[.0345,.0326],mundL:[.0861,.2228,-.3315],mundR:[-.0426,.2228,-.3705],mundM:[.0512,.2304,-.4356],lidL:[.9422,.698,.3431],lidR:[.9343,.6912,.3333],ruheWinkel:.13,kiefer:{gelenk:[.0163,.2228,-.3362],oben:4.1,unten:-38.3}},scotty:{augeL:[.0752,.2841,-.3706],augeR:[-.0562,.2822,-.3777],massL:[.0251,.0251],massR:[.0243,.024],mundL:[.0732,.2003,-.3829],mundR:[-.0531,.1991,-.3866],mundM:[.0114,.1991,-.4788],lidL:[.4882,.4696,.4382],lidR:[.5657,.5441,.5118]},hund:{augeL:[-.1401,.3117,-.2714],augeR:[-.2435,.3117,-.2663],massL:[.0266,.0258],massR:[.0278,.0258],mundL:[-.1408,.2294,-.3018],mundR:[-.2469,.2294,-.2888],mundM:[-.1961,.2237,-.3992],lidL:[.7451,.5373,.2137],lidR:[.7549,.5412,.2353],laecheln:.1},soare:{augeL:[.3601,.3684,-.1493],augeR:[.3199,.3684,-.2605],massL:[.0304,.0304],massR:[.0304,.0312],mundL:[.3679,.2733,-.1455],mundR:[.3115,.279,-.2898],mundM:[.4492,.2619,-.2566],lidL:[.8882,.7637,.5451],lidR:[.9049,.7882,.5912],laecheln:.1},mango:{augeL:[.3468,.2233,-.108],augeR:[.3079,.2226,-.2262],massL:[.0279,.0286],massR:[.0303,.03],mundL:[.337,.1481,-.0612],mundR:[.2705,.153,-.2593],mundM:[.4422,.1216,-.2101],lidL:[.8667,.6392,.1853],lidR:[.8108,.5941,.1549],laecheln:.1},kiki:{augeL:[.0728,.2439,-.3783],augeR:[-.022,.2439,-.3983],massL:[.0229,.0232],massR:[.0312,.0229],mundL:[.0806,.1919,-.3702],mundR:[-.039,.1919,-.3948],mundM:[.0326,.1746,-.4305],lidL:[.8255,.6539,.3608],lidR:[.899,.7706,.5343],streng:.11,laecheln:.1},hund_rot:{augeL:[.3058,.3156,-.2376],augeR:[.2311,.326,-.3431],massL:[.0309,.0263],massR:[.0251,.0267],mundL:[.3119,.2406,-.2433],mundR:[.2235,.2507,-.3561],mundM:[.3509,.2205,-.3649],lidL:[.7843,.5039,.1961],lidR:[.8167,.5225,.2069],laecheln:.1},jar:{augeL:[.0673,.2983,-.3556],augeR:[-.0429,.2964,-.3738],massL:[.0247,.0216],massR:[.0258,.0213],mundL:[.0684,.209,-.3591],mundR:[-.0474,.2109,-.373],mundM:[.0247,.2185,-.4707],lidL:[.4284,.2373,.1078],lidR:[.4706,.2235,.0657],streng:.1},rosso:{augeL:[.0213,.2862,-.3262],augeR:[-.0674,.2874,-.3413],massL:[.0259,.0247],massR:[.0266,.0243],mundL:[.0254,.2156,-.2948],mundR:[-.0813,.2295,-.3425],mundM:[-.0055,.209,-.4515],lidL:[.7196,.4618,.1225],lidR:[.7686,.501,.1627]},chili:{augeL:[.0578,.2587,-.3985],augeR:[-.0663,.2594,-.4145],massL:[.0297,.0219],massR:[.0319,.0219],mundL:[.0673,.1864,-.407],mundR:[-.087,.1879,-.4292],mundM:[-.0012,.1953,-.4733],lidL:[.7471,.4216,.1137],lidR:[.8167,.5137,.1882]},katze_blau:{augeL:[.0524,.2609,-.3969],augeR:[-.0625,.2616,-.4044],massL:[.0286,.0236],massR:[.0321,.0239],mundL:[.063,.1866,-.3979],mundR:[-.0821,.1884,-.4023],mundM:[-.0058,.1855,-.4442],lidL:[.4549,.4529,.4598],lidR:[.5353,.5324,.5431]},ploaie:{augeL:[.008,.2678,-.4102],augeR:[-.1156,.2693,-.4112],massL:[.0286,.0263],massR:[.035,.0263],mundL:[.0204,.1971,-.4074],mundR:[-.1252,.2001,-.4155],mundM:[-.0548,.1941,-.4672],lidL:[.3255,.3392,.3804],lidR:[.4284,.4373,.4775]},fjord:{augeL:[.2128,.2887,-.3254],augeR:[.1548,.2829,-.4019],massL:[.0281,.0212],massR:[.0262,.0216],mundL:[.2269,.2135,-.3301],mundR:[.1623,.2112,-.4048],mundM:[.2768,.2096,-.4219],lidL:[.8275,.7941,.7667],lidR:[.7902,.7637,.7235],streng:.12},indigo:{augeL:[.2261,.4139,-.316],augeR:[.1763,.4146,-.3862],massL:[.0194,.0225],massR:[.0155,.0217],mundL:[.2231,.3543,-.3179],mundR:[.1765,.355,-.3836],mundM:[.3121,.3171,-.4448],lidL:[.3716,.3637,.3569],lidR:[.4451,.4363,.4343]},hund_gruen:{augeL:[.0785,.2905,-.3649],augeR:[-.0223,.2911,-.3766],massL:[.0239,.0229],massR:[.0256,.0222],mundL:[.0848,.2098,-.3864],mundR:[-.028,.2119,-.3783],mundM:[.0385,.2037,-.464],lidL:[.6471,.5078,.3147],lidR:[.7157,.5618,.3529]},mugur:{augeL:[-.0269,.2837,-.288],augeR:[-.1398,.2833,-.2828],massL:[.027,.0255],massR:[.0294,.0267],mundL:[-.0121,.218,-.2992],mundR:[-.148,.218,-.3019],mundM:[-.08,.2014,-.409],lidL:[.5392,.3735,.1549],lidR:[.6196,.4422,.2284],laecheln:.1},olive:{augeL:[.0733,.2519,-.3897],augeR:[-.0518,.255,-.4101],massL:[.0319,.0266],massR:[.0361,.0248],mundL:[.0823,.1927,-.3835],mundR:[-.0599,.1927,-.4104],mundM:[.0123,.1789,-.4532],lidL:[.749,.65,.4686],lidR:[.8039,.6931,.5157]},basil:{augeL:[.0919,.2867,-.3557],augeR:[-.0047,.2864,-.3903],massL:[.0249,.0238],massR:[.0276,.0242],mundL:[.113,.2066,-.4243],mundR:[-.0115,.2108,-.3983],mundM:[.0705,.2055,-.4756],lidL:[.6529,.4706,.2118],lidR:[.6559,.4559,.2039],streng:.11},katze:{augeL:[.0685,.2276,-.4161],augeR:[-.026,.2283,-.4263],massL:[.0281,.0239],massR:[.0281,.0236],mundL:[.0755,.1618,-.4154],mundR:[-.035,.1618,-.4377],mundM:[.0213,.1565,-.4672],lidL:[.9265,.8039,.649],lidR:[.9471,.8471,.7196]},viorea:{augeL:[.0831,.2678,-.4038],augeR:[-.0495,.2671,-.4178],massL:[.0241,.0219],massR:[.0274,.0212],mundL:[.0713,.2109,-.437],mundR:[-.0269,.2109,-.4533],mundM:[.0227,.205,-.4697],lidL:[.2118,.2049,.2333],lidR:[.249,.2373,.2794]},lavanda:{augeL:[-.1274,.2524,-.3959],augeR:[-.2452,.2524,-.3648],massL:[.0281,.0273],massR:[.0391,.0265],mundL:[-.1155,.1826,-.4],mundR:[-.2519,.1826,-.3646],mundM:[-.199,.1731,-.4363],lidL:[.6725,.598,.6304],lidR:[.648,.5725,.6059]},figo:{augeL:[.0057,.3103,-.363],augeR:[-.1073,.3091,-.3585],massL:[.0233,.0245],massR:[.0264,.0264],mundL:[.0108,.2451,-.4359],mundR:[-.1124,.2432,-.3609],mundM:[-.0517,.2286,-.4775],lidL:[.4588,.2794,.2265],lidR:[.45,.2667,.2098],laecheln:.1},pepa:{augeL:[.0563,.2791,-.3597],augeR:[-.048,.2784,-.3635],massL:[.0262,.0221],massR:[.0239,.0217],mundL:[.0579,.2111,-.3701],mundR:[-.0575,.2133,-.3688],mundM:[.0026,.1972,-.462],lidL:[.7824,.5363,.1824],lidR:[.9147,.7059,.148]},kuku:{augeL:[-.0021,.2581,-.3735],augeR:[-.1258,.2599,-.3735],massL:[.0267,.0246],massR:[.0321,.0246],mundL:[.0058,.1865,-.3679],mundR:[-.1309,.1882,-.3841],mundM:[-.0619,.1825,-.4259],lidL:[.6725,.5716,.4618],lidR:[.7216,.6314,.5216]},dukat:{augeL:[.342,.3532,-.3008],augeR:[.2674,.3536,-.3957],massL:[.0241,.0223],massR:[.0266,.0223],mundL:[.3886,.2554,-.3415],mundR:[.2727,.2731,-.399],mundM:[.3902,.266,-.4135],lidL:[.8343,.5882,.2186],lidR:[.8833,.6392,.2814]},miele:{augeL:[.1998,.2505,-.363],augeR:[.1052,.2514,-.4021],massL:[.0256,.0228],massR:[.0194,.0228],mundL:[.1901,.1903,-.3657],mundR:[.1032,.1857,-.424],mundM:[.1482,.1832,-.4404],lidL:[.8676,.7216,.5069],lidR:[.8775,.749,.5647]},safran:{augeL:[.0362,.3582,-.3951],augeR:[-.0747,.3582,-.3817],massL:[.0207,.0166],massR:[.0172,.0162],mundL:[.0309,.2617,-.3812],mundR:[-.0642,.2617,-.3719],mundM:[-.0157,.2792,-.4829],lidL:[.7333,.5804,.3108],lidR:[.7637,.6069,.349]},aurel:{augeL:[.0541,.3474,-.3776],augeR:[-.0259,.3457,-.3948],massL:[.0167,.0107],massR:[.0174,.0107],mundL:[.0636,.2588,-.4378],mundR:[-.0261,.2612,-.4004],mundM:[.0348,.2705,-.4736],lidL:[.8667,.6461,.3696],lidR:[.8471,.6167,.3265]},rubin:{augeL:[.3544,.3653,-.2981],augeR:[.2816,.3634,-.4111],massL:[.029,.0301],massR:[.0305,.0305],mundL:[.3665,.2811,-.2897],mundR:[.2904,.2811,-.422],mundM:[.4308,.2598,-.4072],lidL:[.6725,.3833,.1196],lidR:[.6667,.3618,.1275],laecheln:.1},paprika:{augeL:[.2283,.3048,-.3439],augeR:[.1395,.3041,-.4221],massL:[.0263,.0249],massR:[.0322,.0252],mundL:[.2472,.2364,-.3545],mundR:[.148,.2312,-.4328],mundM:[.2299,.2312,-.4288],lidL:[.799,.4873,.3216],lidR:[.8137,.449,.2755]},flacara:{augeL:[.0603,.2827,-.3849],augeR:[-.034,.2827,-.3954],massL:[.0226,.0219],massR:[.0201,.0216],mundL:[.0501,.2155,-.3919],mundR:[-.0299,.2198,-.4053],mundM:[.0196,.208,-.4774],lidL:[.8529,.5549,.2078],lidR:[.8422,.5118,.1725]},delta:{augeL:[.328,.3674,-.2831],augeR:[.2659,.3712,-.3655],massL:[.0223,.0254],massR:[.0231,.0254],mundL:[.3344,.273,-.2591],mundR:[.3356,.273,-.4346],mundM:[.3928,.275,-.4026],lidL:[.4941,.4971,.5039],lidR:[.5088,.5167,.5206]},azur:{augeL:[.079,.2697,-.394],augeR:[-.016,.2747,-.3968],massL:[.0256,.0243],massR:[.0253,.0246],mundL:[.0853,.2029,-.399],mundR:[-.0356,.2056,-.3727],mundM:[.0261,.1956,-.4379],lidL:[.5098,.5029,.5078],lidR:[.5275,.5245,.5304]},bora:{augeL:[.157,.3061,-.3483],augeR:[.0951,.3061,-.3917],massL:[.0185,.0233],massR:[.0192,.0233],mundL:[.1906,.234,-.4002],mundR:[.1254,.2375,-.4364],mundM:[.1832,.2319,-.4533],lidL:[.8392,.6108,.3235],lidR:[.8353,.6088,.3324]},stella:{augeL:[.3219,.291,-.2928],augeR:[.2473,.291,-.3663],massL:[.0225,.0138],massR:[.0311,.0138],mundL:[.3334,.2443,-.2966],mundR:[.258,.2419,-.3749],mundM:[.3264,.2409,-.3687],lidL:[.8039,.798,.7696],lidR:[.8176,.8039,.7775],zu:!0},linde:{augeL:[.2405,.3138,-.441],augeR:[.0985,.3138,-.4476],massL:[.0284,.0296],massR:[.0262,.0296],mundL:[.2487,.1962,-.4247],mundR:[.0948,.1962,-.5037],mundM:[.1723,.1947,-.5175],lidL:[.8676,.6686,.3706],lidR:[.8392,.6324,.3196]},salvia:{augeL:[-.0418,.2382,-.4244],augeR:[-.1309,.2411,-.4102],massL:[.0232,.0209],massR:[.0255,.0197],mundL:[-.0429,.1782,-.4276],mundR:[-.1337,.1782,-.4146],mundM:[-.0988,.1745,-.4606],lidL:[.648,.5549,.3853],lidR:[.6108,.5225,.348]},thymi:{augeL:[.3169,.4274,-.3331],augeR:[.2551,.427,-.4159],massL:[.0205,.0205],massR:[.017,.0201],mundL:[.326,.3469,-.3494],mundR:[.2736,.3465,-.4194],mundM:[.3814,.3259,-.4528],lidL:[.6118,.3539,.0775],lidR:[.6382,.3657,.0902]},pinar:{augeL:[.1089,.2517,-.4438],augeR:[-.0076,.2529,-.4463],massL:[.0235,.021],massR:[.0244,.021],mundL:[.1008,.1871,-.4572],mundR:[-.0045,.1871,-.4539],mundM:[.0504,.1831,-.4939],lidL:[.2608,.1961,.1157],lidR:[.4382,.3255,.1578]},mora:{augeL:[.3913,.3743,-.3282],augeR:[.3072,.3758,-.3983],massL:[.0238,.0211],massR:[.0268,.0211],mundL:[.4329,.2975,-.3328],mundR:[.3128,.291,-.4574],mundM:[.4201,.2937,-.4514],lidL:[.1686,.1637,.1686],lidR:[.1402,.1412,.15]},iris:{augeL:[.2589,.4245,-.3503],augeR:[.1924,.4245,-.4142],massL:[.0193,.0166],massR:[.0158,.0162],mundL:[.2602,.3596,-.3568],mundR:[.1988,.3596,-.4158],mundM:[.3041,.3334,-.46],lidL:[.6382,.5618,.4892],lidR:[.651,.5931,.5157]},umbra:{augeL:[.1552,.3557,-.3905],augeR:[.0653,.3591,-.3946],massL:[.0167,.0137],massR:[.0144,.0116],mundL:[.1611,.276,-.4037],mundR:[.0614,.2736,-.4437],mundM:[.111,.2788,-.4853],lidL:[.5441,.5176,.5059],lidR:[.4471,.4147,.4069]}},_v={neutral:{oben:.06,schraeg:0,unten:0,winkel:0,mitte:0,breit:0,innen:0,aussen:0,maul:0},freudig:{oben:0,schraeg:0,unten:.42,winkel:.15,mitte:-.04,breit:.07,innen:.05,aussen:.07,maul:1},traurig:{oben:.3,schraeg:-.42,unten:.04,winkel:-.19,mitte:.07,breit:-.03,innen:.14,aussen:-.08,maul:0},sauer:{oben:.36,schraeg:.5,unten:.3,winkel:-.14,mitte:.05,breit:.02,innen:-.15,aussen:.06,maul:0}},vv=gv,yv=`
uniform vec3 mQuer, mHoch, mVorn, mAugeL, mAugeR, mMundL, mMundR, mMundM, mGelenk;
uniform vec2 mMassL, mMassR;
uniform vec3 mMund;
uniform vec2 mBraue;
uniform vec3 mKiefer;
uniform float mAbstand, mRuf;
varying vec3 vGesicht;
float mNah(vec3 p, vec3 c, float r) { vec3 d = (p - c) / r; return exp(-dot(d, d)); }
`,bv=`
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
`,xv=`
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
`;function Sv(e,t){let n=vv[t];if(!n)return null;let r=new Map,i=[new F(...n.augeL),new F(...n.augeR)],a=i[0].distanceTo(i[1])*.5,o=new F;return e.traverse(e=>{let t=e;if(!t.isSkinnedMesh)return;let{position:n,skinIndex:s,skinWeight:c}=t.geometry.attributes;for(let e=0;e<n.count;e++)if(o.fromBufferAttribute(n,e),!i.every(e=>o.distanceTo(e)>a))for(let n=0;n<4;n++){let i=t.skeleton.bones[s.getComponent(e,n)];i&&r.set(i,(r.get(i)??0)+c.getComponent(e,n))}}),[...r].sort((e,t)=>t[1]-e[1])[0]?.[0]??null}var Cv=9,wv=class{kraft;stoffe=[];ist={..._v.neutral};ziel=_v.neutral;grund=`neutral`;kurz=null;blinz=1+Math.random()*4;daten;u={mLid:{value:new t},mMund:{value:new F},mBraue:{value:new gt},mKiefer:{value:new F},mRuf:{value:0}};ruf=0;fell=null;constructor(e,t,n=1){this.kraft=n,this.daten=vv[t]??null;let r=this.daten;if(!r)return;let i=new F(...r.augeL),a=new F(...r.augeR),o=a.clone().sub(i),s=o.length();o.normalize();let c=new F(0,1,0).addScaledVector(o,-o.y).normalize(),l=o.clone().cross(c).normalize(),u=Math.PI/180;r.kiefer&&this.u.mKiefer.value.set(r.kiefer.oben*u,r.kiefer.unten*u,0);let d={mQuer:{value:o},mHoch:{value:c},mVorn:{value:l},mAugeL:{value:i},mAugeR:{value:a},mMassL:{value:new gt(...r.massL)},mMassR:{value:new gt(...r.massR)},mMundL:{value:new F(...r.mundL)},mMundR:{value:new F(...r.mundR)},mMundM:{value:new F(...r.mundM)},mGelenk:{value:new F(...r.kiefer?.gelenk??[0,0,0])},mAbstand:{value:s},mLidL:{value:new x().setRGB(...r.lidL,`srgb`)},mLidR:{value:new x().setRGB(...r.lidR,`srgb`)}};e.traverse(e=>{let t=e;if(!t.isMesh)return;let n=[].concat(t.material).map(e=>{let t=e.clone();return t.onBeforeCompile=e=>{Object.assign(e.uniforms,d,this.u),e.vertexShader=e.vertexShader.replace(`void main() {`,`${yv}void main() {`).replace(`#include <begin_vertex>`,`#include <begin_vertex>${bv}`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`${xv}void main() {`).replace(`#include <map_fragment>`,`#include <map_fragment>
mLider(diffuseColor.rgb, mAugeL, mMassL, -1.0, mLidL);
mLider(diffuseColor.rgb, mAugeR, mMassR, 1.0, mLidR);
mMaul(diffuseColor.rgb);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.85, mDeckung);`),this.fell&&tv(e,this.fell)},t.customProgramCacheKey=()=>`mimik`,t.userData.mimik=!0,this.stoffe.push(t),t});t.material=Array.isArray(t.material)?n:n[0]}),this.uebernehmen(0)}get stimmung(){return this.kurz?.s??this.grund}setze(e,t=0){t>0?this.kurz={s:e,t}:(this.grund=e,this.kurz=null),this.ziel=_v[this.stimmung]}dauerhaft(e){e!==this.grund&&(this.grund=e,this.kurz||(this.ziel=_v[e]))}sofort(e){this.setze(e),Object.assign(this.ist,this.ziel),this.blinz=3,this.uebernehmen(0)}schritt(e){if(!this.daten)return;this.kurz&&(this.kurz.t-=e)<=0&&(this.kurz=null,this.ziel=_v[this.grund]);let t=1-Math.exp(-e*Cv);for(let e of Object.keys(this.ist))this.ist[e]+=(this.ziel[e]-this.ist[e])*t;this.blinz-=e,this.blinz<-.16&&(this.blinz=2.2+Math.random()*4.5),this.uebernehmen(this.blinz<0?Math.sin(-this.blinz/.16*Math.PI):0)}uebernehmen(e){let t=this.daten,n=this.kraft,r=this.ist,i={...r,oben:r.oben*(1+(n-1)*.3),schraeg:r.schraeg*n,unten:r.unten*(1+(n-1)*.3),winkel:r.winkel*n,innen:r.innen*n,aussen:r.aussen*n},a=+!t.zu;this.u.mLid.value.set((i.oben+(1-i.oben)*e)*a,i.schraeg*(1-e)*a,i.unten*a,0);let o=Math.min(1,Math.max(0,1+i.innen/.15)),s=Math.max(0,1-Math.abs(i.winkel)/.12)*(1-i.maul);this.u.mMund.value.set(i.winkel+(t.ruheWinkel??0)*s+(t.laecheln??0)*Math.min(0,i.winkel/.17),i.mitte,i.breit),this.u.mBraue.value.set(i.innen+(t.streng??0)*o,i.aussen),this.u.mKiefer.value.z=t.kiefer?(1-i.maul)*(1-Math.min(1,this.ruf*1.4)):0,this.u.mRuf.value=t.kiefer?0:this.ruf}freigeben(){for(let e of this.stoffe)e.dispose()}},Tv=64;function Ev(e,t,n={}){let r=[];e.traverse(e=>{e.isBone&&r.push(e)});let i=r.length;if(i<8)return null;let a=new Map;r.forEach((e,t)=>a.set(e,t));let o=new Int16Array(i).fill(-1),s=r.map(()=>[]);r.forEach((e,t)=>{let n=e.parent;n&&a.has(n)&&(o[t]=a.get(n),s[o[t]].push(t))});let c=r.map((e,t)=>{let n=0;for(let e=o[t];e>=0;e=o[e])n++;return n}),l=r.map(e=>e.quaternion.clone()),u=r.map(e=>e.position.clone()),d=r.map(e=>e.scale.clone());e.updateMatrixWorld(!0);let f=new yn().copy(e.matrixWorld).invert(),p=new yn,m=(e,t)=>t.setFromMatrixPosition(p.multiplyMatrices(f,e.matrixWorld)),h=r.map(e=>m(e,new F)),g=r.map((e,t)=>{let n=new N;return o[t]<0&&e.parent&&(p.multiplyMatrices(f,e.parent.matrixWorld),p.decompose(new F,n,new F)),n}),_=new ti(e),v=_.clipAction(t);v.play();let y=[],b=new N,x=[];for(let n=0;n<Tv;n++)_.setTime(t.duration*n/Tv),e.updateMatrixWorld(!0),y.push(r.map(e=>m(e,new F))),x.push(r.map(e=>new yn().multiplyMatrices(f,e.matrixWorld)));v.stop(),_.uncacheRoot(e),r.forEach((e,t)=>{e.quaternion.copy(l[t]),e.position.copy(u[t]),e.scale.copy(d[t])}),e.updateMatrixWorld(!0);let S=r.map((e,t)=>t).filter(e=>s[e].length===0);if(S.length<4)return null;let C=e=>Math.min(h[e].y,...y.map(t=>t[e].y)),w=ey(S.map(e=>[C(e),e]).sort((e,t)=>e[0]-t[0]).map(e=>e[1]),h),T=(e,t)=>{for(;c[e]>c[t];)e=o[e];for(;c[t]>c[e];)t=o[t];for(;e!==t;)if(e=o[e],t=o[t],e<0||t<0)return-1;return e},[ee,E,D,O]=w,k=[[ee,E,D,O],[ee,D,E,O],[ee,O,E,D]],A=k[0],te=-1/0;for(let e of k){let t=T(e[0],e[1]),n=T(e[2],e[3]);if(t<0||n<0)continue;let r=h[e[0]].clone().add(h[e[1]]).multiplyScalar(.5),i=h[e[2]].clone().add(h[e[3]]).multiplyScalar(.5),a=c[t]+c[n]+.01*Math.hypot(r.x-i.x,r.z-i.z);a>te&&(te=a,A=e)}let ne=T(A[0],A[1]),j=T(A[2],A[3]),re=[A[0],A[1]],ie=[A[2],A[3]],M=new F(h[j].x-h[ne].x,0,h[j].z-h[ne].z);M.length()<1e-4&&M.set((h[ie[0]].x+h[ie[1]].x-h[re[0]].x-h[re[1]].x)/2,0,(h[ie[0]].z+h[ie[1]].z-h[re[0]].z-h[re[1]].z)/2),M.normalize();let ae=e=>{let t=0;for(let n of e){let e=y.map(e=>e[n].y),r=Math.min(...e),i=Math.max(...e),a=r+Math.max(.004,.15*(i-r));for(let r=0;r<Tv;r++){let i=(r+1)%Tv;e[r]<=a&&e[i]<=a&&(t+=(y[i][n].x-y[r][n].x)*M.x+(y[i][n].z-y[r][n].z)*M.z)}}return t},oe=ae(re),se=ae(ie),ce=oe*se>0&&Math.min(Math.abs(oe),Math.abs(se))>.25*Math.max(Math.abs(oe),Math.abs(se)),le=(ce?oe+se>0:M.z>0)?M.clone().negate():M.clone();n.umgedreht&&le.negate();let ue=ce?`Füße am Boden`:`Annahme „Modell schaut nach −Z“ (Füße uneinig)`,de=new F(0,1,0),fe=new F().crossVectors(le,de).normalize(),pe=e=>e.x*le.x+e.z*le.z,me=e=>-(e.x*fe.x+e.z*fe.z);pe(h[ne])>pe(h[j])&&([ne,j]=[j,ne],[re,ie]=[ie,re]);let he=ne,ge=j,_e=Math.max(.001,pe(h[ge])-pe(h[he])),ve=T(he,ge),ye=[];for(let e=he;e!==ve&&e>=0;e=o[e])ye.push(e);let be=[];for(let e=ge;e!==ve&&e>=0;e=o[e])be.push(e);let xe=[],P=[];for(let e of ye)xe.push(e),P.push(-1);for(let e of be.reverse())xe.push(e),P.push(1);let Se=new Set([ve,...ye,...be]),Ce=new Set;for(let e=ve;e>=0;e=o[e])Ce.add(e);let we=(e,t)=>{let n=[];for(let r=e;r!==t&&r>=0;r=o[r])n.push(r);return n.reverse()},Te=new Set,Ee=(e,t,n,r)=>{let i=we(e,t);i.forEach(e=>Te.add(e));let a=me(h[e].clone().sub(h[t])),o=me(h[r].clone().sub(h[t])),s=a===o?a>0:a>o,c=0;for(let e=1;e<i.length;e++)c+=h[i[e]].distanceTo(h[i[e-1]]);return{name:(n?`v`:`h`)+(s?`l`:`r`),idx:i,vorn:n,links:s,laenge:c,laengs:pe(h[i[0]]),beugung:ty(i.map(e=>h[e]),pe)}},et=Ee(ie[0],ge,!0,ie[1]),tt=Ee(ie[1],ge,!0,ie[0]),nt=Ee(re[0],he,!1,re[1]),rt=Ee(re[1],he,!1,re[0]),it=et.links?et:tt,I=et.links?tt:et,at=nt.links?nt:rt,L=nt.links?rt:nt,ot=e=>{let t=[],n=[e];for(;n.length;){let e=n.pop();t.push(e),n.push(...s[e])}return t},st=[];for(let e=0;e<i;e++){let t=o[e];t<0||Se.has(e)||Ce.has(e)||Te.has(e)||(Se.has(t)||Ce.has(t))&&st.push(e)}let R=e=>{let t=0;for(let n of ot(e))t=Math.max(t,h[n].distanceTo(h[e]));return t},ct=e=>{let t=[e],n=e;for(;s[n].length;){let e=s[n][0],r=-1;for(let t of s[n]){let i=R(t)+h[t].distanceTo(h[n]);i>r&&(r=i,e=t)}n=e,t.push(n)}return t},lt=-1,ut=.1*_e,dt=-1,z=.1*_e;for(let e of st){let t=ot(e),n=Math.max(...t.map(e=>pe(h[e])-pe(h[ge])));n>ut&&(ut=n,lt=e)}for(let e of st){if(e===lt)continue;let t=ot(e),n=Math.max(...t.map(e=>pe(h[he])-pe(h[e])));n>z&&(z=n,dt=e)}let ft=[],B=-1,pt=[];if(lt>=0){let e=[lt],t=lt;for(;;){let n=s[t];if(!n.length)break;if(n.length>=2){let e=[];for(let r=0;r<n.length;r++)for(let i=r+1;i<n.length;i++){let a=n[r],o=n[i],s=me(h[a].clone().sub(h[t])),c=me(h[o].clone().sub(h[t])),l=h[a].y>h[t].y&&h[o].y>h[t].y,u=Math.min(Math.abs(s),Math.abs(c))>.02*_e;s*c<0&&l&&u&&Math.abs(h[a].y-h[o].y)<.15*_e&&e.push([a,o])}if(e.length){for(let t of e[0])pt.push(ct(t));B=t;break}}let r=n[0],i=-1;for(let e of n){let n=R(e)+h[e].distanceTo(h[t]);n>i&&(i=n,r=e)}t=r,e.push(t)}B<0&&(B=e.length>=2?e[e.length-2]:e[0]),ft=e.slice(0,e.indexOf(B))}let mt=n.kopf?a.get(n.kopf)??-1:-1;if(mt>=0){let e=[];for(let t=mt;t>=0&&!Se.has(t)&&!Ce.has(t);t=o[t])e.unshift(t);e.length&&!e.includes(B)&&(B=mt,ft=e.slice(0,-1),pt.length=0,e[0]===dt&&(dt=-1))}let ht=dt>=0?ct(dt):[],gt=r.map(()=>new N(0,0,0,0));{let e=new F,t=new F,n=r.map(()=>new N);for(let r=0;r<Tv;r++)for(let a=0;a<i;a++){x[r][a].decompose(e,b,t),r===0&&n[a].copy(b);let i=n[a].dot(b)<0?-1:1,o=gt[a];o.set(o.x+b.x*i,o.y+b.y*i,o.z+b.z*i,o.w+b.w*i)}for(let e of gt)e.normalize()}let _t=o.indexOf(-1),{abdruck:vt,aufsetzen:yt}=ny(y,[it,I],[at,L],le),bt=[it,I,at,L].map(e=>e.idx[e.idx.length-1]),xt=new Float32Array(Tv);for(let e=0;e<Tv;e++)xt[e]=Math.min(...bt.map(t=>y[e][t].y));let St=e=>r[e]?.name??`–`,Ct=[`vorn (Modell) ${le.toArray().map(e=>e.toFixed(2)).join(` `)} nach ${ue} · Becken ${St(he)} · Schulter ${St(ge)} · Rumpf ${_e.toFixed(3)}`,`Wirbelsäule (gebogen): ${xe.map((e,t)=>`${St(e)}${P[t]>0?``:`(hinten)`}`).join(` → `)}`,`Hals: ${ft.map(St).join(` → `)||`–`} · Kopf: ${St(B)}`,`Ohren: ${pt.length?pt.map(e=>e.map(St).join(`→`)).join(` | `):`keine erkannt`}`,`Rute: ${ht.map(St).join(` → `)||`–`}`,...[it,I,at,L].map(e=>`Bein ${e.name}: ${e.idx.map(St).join(` → `)} (Länge ${e.laenge.toFixed(3)}, Beugung bis ${e.beugung.verkuerzung[e.beugung.schritte-1].toFixed(3)})`),`Laufschleife: Abdruck hinten bei Phase ${vt.toFixed(3)}, Aufsetzen vorn bei ${yt.toFixed(3)}`];return{knochen:r,eltern:o,basis:g,ruhe:l,ruhePos:u,vorn:le,rechts:fe,oben:de,wirbel:xe,wirbelVorz:P,hals:ft,kopf:B,ohren:pt,rute:ht,beine:{vl:it,vr:I,hl:at,hr:L},rumpf:_e,abdruck:vt,aufsetzen:yt,mittel:gt,wurzel:_t,pfoten:bt,pfotenTief:xt,bericht:Ct}}function ey(e,t){let n=e.slice(0,4),r=e=>{let n=-1/0;for(let[r,i,a,o]of[[0,1,2,3],[0,2,1,3],[0,3,1,2]]){let s=t[e[r]].clone().add(t[e[i]]).multiplyScalar(.5),c=t[e[a]].clone().add(t[e[o]]).multiplyScalar(.5).clone().sub(s).setY(0),l=c.length();if(l<1e-4)continue;c.divideScalar(l);let u=t[e[r]].clone().sub(t[e[i]]).setY(0),d=t[e[a]].clone().sub(t[e[o]]).setY(0),f=Math.abs(u.dot(c)),p=Math.abs(d.dot(c)),m=Math.sqrt(Math.max(0,u.lengthSq()-f*f)),h=Math.sqrt(Math.max(0,d.lengthSq()-p*p)),g=e.map(e=>t[e].y);n=Math.max(n,1-(f+p+Math.abs(m-h)+2*(Math.max(...g)-Math.min(...g)))/l-(Math.min(m,h)<.08*l))}return n};if(r(n)>0)return n;let i=Math.min(7,e.length),a=n,o=r(n);for(let t=0;t<i;t++)for(let n=t+1;n<i;n++)for(let s=n+1;s<i;s++)for(let c=s+1;c<i;c++){let i=[e[t],e[n],e[s],e[c]],l=r(i);l>o&&(o=l,a=i)}return a}function ty(e,t){let n=e.length,r=-.3,i=[];for(let r=0;r<n-1;r++)i.push({x:t(e[r+1])-t(e[r]),y:e[r+1].y-e[r].y});let a=i.map(e=>Math.hypot(e.x,e.y)),o=Math.max(...a,1e-6),s=new Float32Array(n),c=-1;for(let e=1;e<n-1;e++){let t=i[e-1],n=i[e],r=a[e-1],l=a[e];if(r<.25*o||l<.25*o){s[e]=0;continue}let u=(t.x*n.y-t.y*n.x)/(r*l),d=Math.abs(u)<Math.sin(6*Math.PI/180)?-c:Math.sign(u);s[e]=d,c=d}let l=new Float32Array(31*n),u=new Float32Array(31),d=i.reduce((e,t)=>e+t.x,0),f=i.reduce((e,t)=>e+t.y,0),p=(e,t)=>{let r=e,a=0,o=0;for(let e=0;e<n-1;e++){e>0&&(r+=s[e]*t);let n=Math.cos(r),c=Math.sin(r);a+=i[e].x*n-i[e].y*c,o+=i[e].x*c+i[e].y*n}return{x:a,y:o}};for(let e=0;e<31;e++){let t=r+1.5*e/30,i=-1.6,a=1.6,o=e=>p(e,t).x-d,c=o(i);for(let e=0;e<40;e++){let e=(i+a)/2,t=o(e);Math.sign(t)===Math.sign(c)?(i=e,c=t):a=e}let m=(i+a)/2;l[e*n]=m;for(let r=1;r<n-1;r++)l[e*n+r]=s[r]*t;u[e]=p(m,t).y-f}return{kMin:r,kMax:1.2,schritte:31,winkel:l,verkuerzung:u,vorz:s}}function ny(e,t,n,r){let i=e=>e.x*r.x+e.z*r.z,a=e=>e.idx[e.idx.length-1],o=t=>{let n=a(t),r=e.map(e=>e[n].y),i=Math.min(...r)+Math.max(.006,.06*t.laenge);return r.map(e=>e<=i)},s=t.map(o),c=n.map(o),l=e=>s.some(t=>t[e%Tv]),u=e=>c.some(t=>t[e%Tv]),d=r=>{let o=e[r%Tv];return t.reduce((e,t)=>e+i(o[a(t)]),0)/t.length-n.reduce((e,t)=>e+i(o[a(t)]),0)/n.length},f=-1;for(let e=0;e<Tv;e++)l(e)&&!l(e+1)&&(f=e+1);if(f<0)return{abdruck:.85,aufsetzen:.12};let p=-1/0,m={abdruck:.85,aufsetzen:.12};for(let e=f;e<f+Tv;){if(l(e)){e++;continue}let t=e;for(;!l(t)&&t<e+Tv;)t++;let n=e;for(let r=e;r<t;r++)u(r)&&(n=r+1);let r=0,i=0;for(let e=n;e<t;e++)r+=d(e),i++;let a=i?r/i:d(e)-1;a>p&&t>e&&(p=a,m={abdruck:(i?n:e)%Tv/Tv,aufsetzen:t%Tv/Tv}),e=t}return m}var ry=(e,t,n)=>e+(t-e)*n,iy={nick:[11,.6],roll:[11,.62],gier:[11,.7],hoch:[17,.42],beuge:[11,.65],vor:[12,.65],kGier:[12,.72],kNick:[12,.62],kRoll:[12,.62],lenk:[17,.75],pL:[13,.68],pLx:[13,.68],pLy:[13,.62],pLz:[13,.68],pR:[13,.68],pRx:[13,.68],pRy:[13,.62],pRz:[13,.68],ohr:[15,.32],ohrBreit:[15,.38],rNick:[9,.45],rGier:[9,.4]},ay=class{gruppe=new _t;mimik;masse;rad={mitte:new F,r:.2,neigung:.5};bau={schulterHoehe:0,breite:0,kopfHoehe:0,beckenBreite:0};ist={...et};tempo={...et};bericht;gestalt;halsNeu=null;kopfOrt=new F;kopfFest=-1;halsLage=Array.from({length:4},()=>({q:new N,p:new F}));wurzelInv=new N;kopfMass=0;sk;szene;s;n;G=[];P=[];D=[];R=[];H=[];fest=[];vorneK;hintenK;ohren=[];ruteLage;mEltern=new yn;mElternInv=new yn;becken=new F;zusatz=new Map;zeit=Math.random()*10;a=new N;b=new N;v=new F;w=new F;ziel=new F;achse=new F;kl=Array.from({length:12},()=>new F);constructor(e,t,n,i){this.masse=n,this.gestalt=dv(n.modell);let a=this.szene=r(e);a.traverse(e=>{let t=e;if(t.isMesh&&(t.castShadow=!i,t.receiveShadow=!0,t.frustumCulled=!1,n.farbton))for(let e of[].concat(t.material))e.color?.set(n.farbton)}),this.mimik=new wv(a,n.modell,1.5);let o=Sv(a,n.modell),s=Ev(a,t.find(e=>e.name===`run`)??t[0],{kopf:o,umgedreht:!!n.umgedreht});if(!s)throw Error(`Skelett von ${n.modell} nicht erkannt`);this.sk=s,pv(a,s);let c=o?s.knochen.indexOf(o):-1;if(c>=0&&c!==s.kopf){let e=[];for(let t=c;t>=0&&!s.wirbel.includes(t)&&t!==s.wurzel;t=s.eltern[t])e.unshift(t);e.includes(s.kopf)&&(s.hals=e.slice(0,-1),s.kopf=c)}a.updateMatrixWorld(!0);let l=null,u=vv[n.modell];if(u&&o){let e=null;a.traverse(t=>{t.isSkinnedMesh&&(e??=t)});let t=e,r=o.matrixWorld.clone().multiply(t.skeleton.boneInverses[t.skeleton.bones.indexOf(o)]),i=new F(...u.augeL).applyMatrix4(r),c=new F(...u.augeR).applyMatrix4(r),d={mitte:i.clone().add(c).multiplyScalar(.5),abstand:i.distanceTo(c)};this.gestalt.neu&&(this.halsNeu=b0(a,s,d,this.gestalt.neu));let f=x0(a,s,this.halsNeu,d,this.gestalt.kopf,this.gestalt.hals),p=r.invert(),m=new St().setFromObject(a,!0);l={fuss:f.fuss.applyMatrix4(p),kopf:f.kopf.applyMatrix4(p),vorn:s.vorn.clone().transformDirection(p),mass:n.hoehe/(m.max.y-m.min.y)/Math.cbrt(Math.abs(p.determinant())),lang:this.gestalt.fell[0],breit:this.gestalt.fell[1],boden:0,hoehe:1};let h=new St().setFromBufferAttribute(t.geometry.attributes.position);l.boden=h.min.y,l.hoehe=h.max.y-h.min.y,this.mimik.fell=l}i&&this.baueEinfach(i);let d=new St().setFromObject(a,!0);if(l&&i){let e=[];a.traverse(t=>{let n=t;n.isSkinnedMesh&&this.nahT.includes(n)&&e.push(n)});for(let t of e){let e=cv(t);this.nahT.push(e),this.flor.push(e)}}this.s=n.hoehe/(d.max.y-d.min.y);let f=this.n=s.knochen.length;for(let e=0;e<f;e++)this.G.push(s.knochen[e].getWorldQuaternion(new N)),this.P.push(s.knochen[e].getWorldPosition(new F)),this.D.push(new N),this.R.push(new F),this.H.push(new N),this.fest.push(!1);let p=s.knochen[s.wurzel].parent;if(p&&this.mEltern.copy(p.matrixWorld),this.mElternInv.copy(this.mEltern).invert(),this.wurzelInv.setFromRotationMatrix(new yn().extractRotation(this.mElternInv)),this.halsNeu){this.kopfFest=s.kopf;let e=s.kopf;this.kopfMass=s.knochen[e].position.length()/Math.max(1e-6,this.P[e].distanceTo(this.P[s.eltern[e]]))}let{vl:m,vr:h,hl:g,hr:_}=s.beine;this.vorneK=[this.baueKette(m,h),this.baueKette(h,m)],hv(a,s,this.vorneK.map(e=>[...e.idx,...e.fuss.slice(1)]),this.gestalt.achsel),this.hintenK=[this.baueKette(g,_),this.baueKette(_,g)],this.becken.copy(this.P[this.hintenK[0].idx[0]]).add(this.P[this.hintenK[1].idx[0]]).multiplyScalar(.5),this.findeOhren(),this.ruteLage=s.rute.map(()=>({g:0,n:0,vg:0,vn:0}));let v=new _t;v.add(a),v.scale.setScalar(this.s),v.rotation.y=-Math.atan2(s.vorn.x,s.vorn.z),this.gruppe.add(v),this.stelle();let y=this.sitz(this.v.copy(this.R[this.vorneK[0].idx[0]]).add(this.R[this.vorneK[1].idx[0]]).multiplyScalar(.5),new F),b=this.kettenMass(this.vorneK[0])*this.s;this.rad.mitte.set(0,y.y+(n.radHoch??-.12)*b,y.z+(n.radVor??.74)*b),this.rad.r=Math.min(.2,(n.radGroesse??.3)*b);let x=this.sitz(this.R[this.vorneK[0].idx[0]],new F),S=this.sitz(this.R[s.kopf],new F);this.bau.schulterHoehe=y.y,this.bau.breite=Math.abs(x.x)*2,this.bau.kopfHoehe=S.y,this.bau.beckenBreite=Math.abs(this.sitz(this.R[this.hintenK[0].idx[0]],new F).x)*2,this.stelle(),this.bericht=[...s.bericht,`Ohren (eigene Suche): ${this.ohren.map(e=>e.kette.map(e=>s.knochen[e].name).join(`→`)).join(` | `)||`keine`}`]}nahT=[];flor=[];fernT=[];schattenT=[];baueEinfach(e){let t=[];this.szene.traverse(e=>{e.isSkinnedMesh?t.push(e):e.isMesh&&this.nahT.push(e)});let n=t[0];if(!n)return;this.nahT.push(...t);let r=e=>{let t=new rn;for(let[e,r]of Object.entries(n.geometry.attributes))t.setAttribute(e,r);t.setIndex(new sa(e,1)),t.boundingSphere=n.geometry.boundingSphere,t.boundingBox=n.geometry.boundingBox;let r=new be(t,n.material);return r.bindMode=n.bindMode,r.bind(n.skeleton,n.bindMatrix),r.position.copy(n.position),r.quaternion.copy(n.quaternion),r.scale.copy(n.scale),r.frustumCulled=!1,r.receiveShadow=!0,r},i=r(e.fern),a=_n(r(e.schatten));i.visible=!1,n.parent.add(i,a),this.fernT.push(i),this.schattenT.push(a)}stufe(e,t){for(let t of this.nahT)t.visible=e||!this.fernT.length;for(let t of this.fernT)t.visible=!e;for(let e of this.schattenT)e.userData.schatten=t}baueKette(e,t){let n=e=>this.P[e],r=0,i=this.v.copy(n(e.idx[1])).sub(n(e.idx[0]));e.idx.length>=5&&Math.hypot(i.x,i.z)>Math.abs(i.y)&&(this.gestalt.schulterFest||e.idx.length>t.idx.length||n(e.idx[0]).distanceTo(n(t.idx[0]))<.1*e.laenge)&&(r=1);let a=e.idx.slice(r),o=a.length,s=o>=4?o-2:o-1,c=a.slice(0,s+1).map((t,n)=>n>0&&n<s?e.beugung.vorz[n+r]:0);return!c.some(e=>e!==0)&&s>=2&&(c[1]=e.vorn?1:-1),s>=3&&(c[s-1]*=.35),{bein:e,idx:a.slice(0,s+1),fuss:a.slice(s),vorz:c}}kettenMass(e){let t=0;for(let n=1;n<e.idx.length;n++)t+=this.P[e.idx[n]].distanceTo(this.P[e.idx[n-1]]);return t}findeOhren(){let{sk:e,P:t}=this,n=this.n,r=Array.from({length:n},()=>[]);for(let t=0;t<n;t++)e.eltern[t]>=0&&r[e.eltern[t]].push(t);let i=t[e.kopf],a=(n,o)=>{let s=[...o,n];if(r[n].length===0){let r=this.v.copy(t[n]).sub(i),a=-(r.x*e.rechts.x+r.z*e.rechts.z),o=r.dot(e.vorn);Math.abs(a)>.035&&o<.09&&r.y>-.12&&this.ohren.push({kette:s,links:a>0})}else for(let e of r[n])a(e,s)};for(let t of r[e.kopf])a(t,[]);for(let e of[!0,!1]){let n=this.ohren.filter(t=>t.links===e).sort((e,n)=>t[n.kette.at(-1)].distanceTo(i)-t[e.kette.at(-1)].distanceTo(i));for(let e of n.slice(1))this.ohren.splice(this.ohren.indexOf(e),1)}}sitz(e,t){let{vorn:n,rechts:r}=this.sk,i=this.w.copy(e).sub(this.becken);return t.set(-(i.x*r.x+i.z*r.z)*this.s,i.y*this.s,(i.x*n.x+i.z*n.z)*this.s)}modell(e,t,n,r){let{vorn:i,rechts:a}=this.sk;return r.copy(this.becken).addScaledVector(a,-e/this.s).addScaledVector(i,n/this.s).setY(this.becken.y+t/this.s)}dreh(e,t,n){if(Math.abs(n)<1e-6)return;let r=this.zusatz.get(e);r||this.zusatz.set(e,r=new N),r.multiply(this.a.setFromAxisAngle(t,n))}verteile(e){let{eltern:t}=this.sk;for(let n=0;n<this.n;n++){let r=t[n],i=this.zusatz.get(n);r<0?(i?this.D[n].copy(i):this.D[n].identity(),this.R[n].copy(this.P[n]),e&&this.R[n].add(e)):(this.fest[n]||(this.D[n].copy(this.D[r]),i&&this.D[n].multiply(i)),n===this.kopfFest&&this.fest[n]?(this.R[n].copy(this.kopfOrt),e&&this.R[n].add(e)):this.R[n].copy(this.P[n]).sub(this.P[r]).applyQuaternion(this.D[r]).add(this.R[r]))}}sofort(e){for(let t of Ei)this.ist[t]=e[t]??0,this.tempo[t]=0}schritt(e,t,n,r){let i=Math.min(.05,e);this.zeit+=i;let a=Math.max(1,Math.ceil(i/.008)),o=i/a;for(let e of Ei){let[n,r]=iy[e],i=this.ist[e],s=this.tempo[e],c=t[e];for(let e=0;e<a;e++)s+=(n*n*(c-i)-2*r*n*s)*o,i+=s*o;this.ist[e]=i,this.tempo[e]=s}let s=this.ist.rGier-r*.9,c=this.ist.rNick,l=this.ruteLage.length;for(let e=0;e<l;e++){let t=this.ruteLage[e],r=13-e/Math.max(1,l)*4.5,i=Math.sin(this.zeit*(6+9*n)-e*.9)*(.05+.16*n),u=Math.sin(this.zeit*(4.3+7*n)-e*.8+1)*(.03+.1*n);for(let e=0;e<a;e++)t.vg+=(r*r*(s+i-t.g)-.72*r*t.vg)*o,t.g+=t.vg*o,t.vn+=(r*r*(c+u-t.n)-.8*r*t.vn)*o,t.n+=t.vn*o;s=t.g,c=t.n}this.stelle(n),this.mimik.schritt(i)}stelle(e=0){let{sk:t}=this,{oben:n,rechts:r,vorn:i}=t,a=this.ist,o=Math.PI/180;this.zusatz.clear(),this.fest.fill(!1);let s=this.masse.sitz*o,c=t.wurzel,l=t.wirbel.length,u=t.wirbel.filter((e,n)=>t.wirbelVorz[n]>0),d=t.wirbel.filter((e,n)=>t.wirbelVorz[n]<0);this.dreh(c,n,a.gier*.4),this.dreh(c,i,a.roll*.6),this.dreh(c,r,s+a.nick);for(let e of u)this.dreh(e,n,-a.roll*.4/u.length),this.dreh(e,i,a.gier*-.6/u.length),this.dreh(e,r,a.beuge/u.length);if(!u.length)for(let e of d)this.dreh(e,r,-a.beuge/l);this.verteile();let f=new N().setFromAxisAngle(n,a.kGier).multiply(this.a.setFromAxisAngle(r,a.kNick)).multiply(this.b.setFromAxisAngle(i,a.kRoll)),p=t.hals.length?t.eltern[t.hals[0]]:t.eltern[t.kopf],m=p>=0?this.D[p].clone():new N,h=t.hals.length,g=this.gestalt.auf??this.masse.hals??.75;if(t.hals.forEach((e,t)=>{this.D[e].copy(m).slerp(f,g*(t+1)/h),this.fest[e]=!0}),this.D[t.kopf].copy(m).slerp(f,1),this.fest[t.kopf]=!0,this.halsNeu){let{punkte:e,basis:n}=this.halsNeu,r=this.v.copy(e[0]).sub(this.P[n]).applyQuaternion(this.D[n]).add(this.R[n]),i=this.gestalt.neu.lang;this.halsLage.forEach((t,a)=>{t.q.copy(this.D[n]).slerp(f,g*Math.min(1,(a+1)/3)),t.p.copy(r),r.add(this.w.copy(e[a+1]).sub(e[a]).multiplyScalar(i).applyQuaternion(t.q))}),this.kopfOrt.copy(this.P[t.kopf]).sub(e[4]).applyQuaternion(f).add(r)}for(let t of this.ohren){let n=t.links?1:-1,o=Math.sin(this.zeit*(17+9*e)+(t.links?0:1.7))*.13*e*e;t.kette.forEach((e,s)=>{let c=(.55+.45*s)/t.kette.length;this.dreh(e,r,(Math.min(a.ohr,this.gestalt.ohrGrenze+.25*Math.max(0,a.ohr-this.gestalt.ohrGrenze))+o*(s+1))*c),this.dreh(e,i,-n*(a.ohrBreit+this.gestalt.ohrAb)*c)})}let _=(this.masse.rute??0)*o;t.rute.forEach((e,i)=>{let o=this.ruteLage[i],c=1/Math.max(3,t.rute.length);i===0&&this.dreh(e,r,-(s+a.nick)*.85+_),this.dreh(e,n,o.g*c*1.6),this.dreh(e,r,o.n*c*1.6)}),this.verteile();let v=new F().copy(this.R[this.hintenK[0].idx[0]]).add(this.R[this.hintenK[1].idx[0]]).multiplyScalar(-.5).add(this.becken);v.addScaledVector(n,a.hoch/this.s).addScaledVector(i,a.vor/this.s);for(let e of this.R)e.add(v);for(let e of this.hintenK){let t=this.kettenMass(e)*this.s,n=e.bein.links?1:-1,r=this.sitz(this.R[e.idx[0]],this.v);this.modell(r.x*1.15+n*.02,r.y-(this.masse.fusstief??.33)*t-Math.min(0,a.hoch)*.8,r.z+.55*t,this.ziel),this.loese(e,.35)}let{mitte:y,r:b,neigung:x}=this.rad;for(let e of this.vorneK){let t=e.bein.links,n=t?1:-1,r=a.lenk,i=this.masse.stange,o=Math.cos(i?r*.5:r)*n*b,s=i?0:Math.sin(r)*n*b,c=i?Math.sin(r*.5)*n*b:0,l=t?a.pL:a.pR,u=ry(y.x+o,t?a.pLx:a.pRx,l),d=ry(y.y+s*Math.cos(x)+(this.masse.griff?.[0]??.05)*this.masse.hoehe,t?a.pLy:a.pRy,l),f=ry(y.z+c+s*Math.sin(x)-(this.masse.griff?.[1]??.03)*this.masse.hoehe,t?a.pLz:a.pRz,l);this.modell(u,d,f,this.ziel),this.loese(e,ry(.15,.9,l),i?0:r*(1-l))}this.verteile(v);let S=t.knochen;for(let e=0;e<this.n;e++){let n=t.eltern[e];this.H[e].copy(this.D[e]).multiply(this.G[e]),n<0?S[e].quaternion.copy(this.a.copy(t.basis[e]).invert()).multiply(this.H[e]).normalize():S[e].quaternion.copy(this.a.copy(this.H[n]).invert()).multiply(this.H[e]).normalize()}if(this.halsNeu){let e=t.kopf,n=t.eltern[e];S[e].position.copy(this.R[e]).sub(this.R[n]).applyQuaternion(this.a.copy(this.H[n]).invert()).multiplyScalar(this.kopfMass),this.halsNeu.knochen.forEach((e,t)=>{let n=this.halsLage[t];e.quaternion.copy(this.wurzelInv).multiply(n.q),e.position.copy(n.p).add(v).applyMatrix4(this.mElternInv)})}S[c].position.copy(this.R[c]).applyMatrix4(this.mElternInv),this.szene.position.copy(this.becken).negate()}loese(e,t,n=0){let{R:r,D:i}=this,{rechts:a,vorn:o}=this.sk,s=e.idx.length,c=e.idx[s-1],l=r[e.idx[0]],u=this.ziel.distanceTo(l),d=this.a.copy(i[this.sk.eltern[e.idx[0]]]).clone();this.achse.copy(a).applyQuaternion(d);let f=t=>{this.kl[0].copy(l);let n=0;for(let i=1;i<s;i++)n+=e.vorz[i-1]*t,this.kl[i].copy(r[e.idx[i]]).sub(r[e.idx[i-1]]).applyAxisAngle(this.achse,n).add(this.kl[i-1]);return this.kl[s-1].distanceTo(l)},p=-.8,m=.8;for(let e=0;e<12;e++){let e=(m-p)/3;f(p+e)<f(m-e)?p+=e:m-=e}let h=(p+m)/2,g=f(h),_=.04,v=u/g,y=g*(v>.96?1-_*Math.exp((.96-v)/_):v);p=h,m=2.1;for(let e=0;e<14;e++){let e=(p+m)/2;f(e)>y?p=e:m=e}let b=(p+m)/2;f(b);let x=this.v.copy(this.kl[s-1]).sub(l).normalize(),S=new N().setFromUnitVectors(x,this.w.copy(this.ziel).sub(l).normalize()),C=0;for(let t=0;t<s-1;t++)C+=e.vorz[t]*b,i[e.idx[t]].setFromAxisAngle(this.achse,C).multiply(d).premultiply(S),this.fest[e.idx[t]]=!0;let w=i[c];w.identity().slerp(i[e.idx[s-2]],t),n&&w.premultiply(this.b.setFromAxisAngle(o,-n*.7)),this.fest[c]=!0;for(let t=1;t<e.fuss.length;t++)i[e.fuss[t]].copy(w),this.fest[e.fuss[t]]=!0}kopfLage(e){return this.sitz(this.R[this.sk.kopf],e)}freigeben(){this.mimik.freigeben();for(let e of this.flor)e.material.dispose(),e.geometry.dispose()}},oy=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function sy(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r;i=i*i*(3-2*i),a=a*a*(3-2*a);let o=oy(n,r),s=oy(n+1,r),c=oy(n,r+1),l=oy(n+1,r+1);return o+(s-o)*i+(c-o)*a+(o-s-c+l)*i*a}var cy=(e,t,n=4)=>{let r=0,i=.5,a=0;for(let o=0;o<n;o++)r+=i*sy(e,t),a+=i,i*=.5,e=e*2.03+17.1,t=t*2.03+9.7;return r/a},ly=`
uniform vec3 fF[4]; uniform vec4 uFeld;
vec4 felderFarbe(vec2 w){
  vec2 p = mat2(0.88, -0.47, 0.47, 0.88) * w + (bn(w * 0.02) - 0.5) * 9.0; p /= uFeld.yz; p.x += 0.37 * mod(floor(p.y), 3.0); vec2 id = floor(p), f = fract(p); float h = bh(id + 3.7), a = bh(id + 9.1);
  vec2 r = min(f, 1.0 - f) * uFeld.yz; float m = step(bh(id + 1.3), uFeld.x) * smoothstep(0.9, 1.7, min(r.x, r.y) + (bn(w * 0.8) - 0.5) * 0.8);
  vec3 c = h < 0.3 ? fF[0] : h < 0.55 ? fF[1] : h < 0.8 ? fF[2] : fF[3]; float k = (a < 0.5 ? f.x * uFeld.y : f.y * uFeld.z) * 4.2, z = 1.0 - smoothstep(0.35, 1.6, fwidth(k)); c *= 0.95 + 0.17 * sin(k) * z; c *= 0.86 + 0.28 * bn(w * 0.35); return vec4(c, m);
}
`,uy=`float wolkenSchatten(vec2 w, float t){ vec2 p = w * 0.011 + vec2(t * 0.028, t * 0.017); return mix(1.0, 0.70, smoothstep(0.52, 0.68, bn(p) * 0.68 + bn(p * 2.7 + 5.0) * 0.32)); }`,dy=e=>{let n=l0[e].felder;return{fF:{value:n.farben.map(e=>new x(e))},uFeld:{value:new t(n.menge,n.breite,n.tiefe,n.ab)}}},fy=class e{st;art;px=[];pz=[];py=[];pr=[];constructor(e,t){this.st=e,this.art=t;let n=e.haupt;for(let t=0;t<n.n;t+=3)this.px.push(n.x[t]),this.pz.push(n.z[t]),this.py.push(n.y[t]),this.pr.push(n.halb[t]+e.rand);let r=e.ast;this.dach=t===`basar`,this.nh=this.px.length;for(let t=0;t<r.n;t+=3)this.px.push(r.x[t]),this.pz.push(r.z[t]),this.py.push(r.y[t]),this.pr.push(e.plan.abkuerzung.halb);if(e.plan.bach){let t=e.punkt(e.plan.bach.bei*e.laenge,0);this.bach={x:t.x,z:t.z,w:t.w,y:t.y-2.5}}}mulden=[];weiher(e,t,n){if(this.nah(e,t).d<n+6||this.bachAb(e,t)<n+14)return!1;let r=1e9,i=-1e9;for(let a=0;a<12;a++){let o=this.hoehe(e+Math.sin(a*.5236)*n,t+Math.cos(a*.5236)*n);r=Math.min(r,o),i=Math.max(i,o)}return i-r>n*.42?!1:(this.mulden.push({x:e,z:t,r:n,y:r*.6+i*.4-.5}),!0)}dach;nh;static land(e,t){return Math.min(40-e,137-(.6*e-.8*t))+(cy(e*.02+3,t*.02+5,3)-.5)*20}bach=null;bachOrt(e){let t=this.bach,n=-this.bogen(e),r=Math.cos(t.w),i=Math.sin(t.w);return{x:t.x+r*e+i*n,z:t.z-i*e+r*n}}bogen(e){return(7*Math.sin(e*.045)+3*Math.sin(e*.11))*W(12,40,Math.abs(e))}bachAb(e,t){let n=this.bach;if(!n)return 99;let r=e-n.x,i=t-n.z,a=r*Math.cos(n.w)-i*Math.sin(n.w),o=r*Math.sin(n.w)+i*Math.cos(n.w);return Math.abs(o+this.bogen(a))+Math.max(0,Math.abs(a)-125)*.5}nah(e,t){let n=1e9,r=0,i=0;for(let a=0;a<this.px.length;a++){let o=e-this.px[a],s=t-this.pz[a],c=o*o+s*s,l=Math.sqrt(c)-this.pr[a];if(l<n&&(n=l),this.dach&&a>=this.nh)continue;let u=1/(c*c+1);r+=u,i+=u*this.py[a]}return{d:n,y:i/r}}hoehe(t,n,r=!1){let i=this.nah(t,n),a=this.st,o=i.d,s=i.y;if(o<16){let e=a.naechste(a.haupt,t,n),r=Math.abs(e.q)-a.mische(a.haupt,a.haupt.halb,e.s)-a.rand,i=a.naechste(a.ast,t,n),o=Math.sqrt(i.d2)-a.plan.abkuerzung.halb;s+=(a.hoeheHaupt(e.s,e.q)-s)*(1-W(2,16,r))*(this.dach?1:W(-3,3,o-Math.max(0,r)))}if(this.art===`dorf`)s+=(cy(t*.018,n*.018)-.45)*9*W(6,60,o)+W(45,170,o)*(6+22*cy(t*.009+5,n*.009,3));else if(this.art===`wald`){if(s+=(cy(t*.022+9,n*.022)-.45)*9*W(4,40,o)+W(35,170,o)*(14+34*cy(t*.008+2,n*.008+7,3)),o>.5&&o<60){let e=a.naechste(a.haupt,t,n),r=e.s/a.laenge,i=W(.68,.705,r)*(1-W(.79,.82,r)),c=W(.33,.36,r)*(1-W(.43,.46,r))*(e.q>0);s+=Math.max(i*W(2.6,7.5,o)*(14+5*sy(t*.09,n*.09)),c*W(1.2,8,o)*(7+3*sy(t*.12,n*.12)))*(1-W(30,60,o))}}else if(this.art===`basar`)s+=(cy(t*.02,n*.02)-.45)*3*W(14,60,o)+W(70,190,o)*(4+30*cy(t*.008+1,n*.008+4,3));else if(this.art===`kueste`){let r=e.land(t,n);if(s+=((cy(t*.02+4,n*.02+1)-.42)*8*W(5,45,o)+W(45,190,o)*(6+38*cy(t*.008+6,n*.008+2,3)))*W(10,60,r),o>0&&o<90){let e=a.naechste(a.haupt,t,n).s/a.laenge,r=W(.728,.745,e)*(1-W(.802,.818,e));s+=r*(W(1.4,5.5,o)*9.4+W(8,40,o)*7)*(1-W(45,90,o))}let c=-4+3*W(-14,4,r),l=1-W(2,16+i.y*1.1,r),u=W(1.2,5,o);s+=(Math.min(s,c+Math.max(0,r+8)*.12)-s)*Math.max(l*u,1-W(-6,2,r));for(let e of a.abgrund){let r=a.naechste(a.haupt,t,n),i=r.q*e.seite;if(i<=0||i>90)continue;let o=Math.min(W(e.von-3,e.von+10,r.s),1-W(e.bis-10,e.bis+3,r.s)),c=a.mische(a.haupt,a.haupt.halb,r.s),l=W(c+.9,c+6.5,i);s+=(Math.min(s,-1.2-i*.05)-s)*l*o}}else{let e=cy(t*.016+3,n*.016+8,4),r=W(.5,.545,e)*5.5+W(.585,.62,e)*6+W(.66,.69,e)*7,c=Math.abs(sy(t*.05,n*.05)-.5)*2;if(s+=(r-1.5+(c-.6)*1.8)*W(9,34,o)+(cy(t*.05,n*.05,3)-.5)*2.4*W(3,16,o),a.abgrund.length){let e=a.naechste(a.haupt,t,n);for(let r of a.abgrund){let o=e.q*r.seite;if(o<=0)continue;let c=Math.min(W(r.von-3,r.von+12,e.s),1-W(r.bis-12,r.bis+3,e.s)),l=a.mische(a.haupt,a.haupt.halb,e.s),u=W(l+.9,l+6,o)*(1-W(75,130,o)),d=30+5*sy(t*.09,n*.09);s=hr.lerp(s,i.y-d,u*c)}}}if(this.bach){let e=this.bachAb(t,n);e<13&&(s=Math.min(s,hr.lerp(this.bach.y-1.1,s,W(2.4,11,e))))}for(let e of this.mulden){let r=Math.hypot(t-e.x,n-e.z);r<e.r+12&&(s=r<e.r?e.y-1.3*(1-W(e.r*.45,e.r,r))-.05:hr.lerp(e.y+.2,s,W(e.r+1.5,e.r+12,r)))}return r&&(s-=.75*(1-W(.6,3.4,o))),s}},py=`
varying vec3 vWelt; varying vec4 vBahn; varying vec2 vExtra;
uniform sampler2D tStrasse, tSeite, tErde, tStrasseN, tErdeN;
uniform vec3 fGras1, fGras2, fErde1, fErde2, fStrasse, fRand1, fRand2;
uniform float uWueste, uLaenge, uGrund, uAst; uniform vec4 uStueck[7]; uniform float uZeit;
float inStueck(float s, vec4 a, float r){ float d = a.x <= a.y ? min(s - a.x, a.y - s) : max(s - a.x, a.y - s); return smoothstep(-a.w, a.w, d + r); }
float bh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float bn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(bh(i),bh(i+vec2(1,0)),f.x), mix(bh(i+vec2(0,1)),bh(i+vec2(1,1)),f.x), f.y); }
float bf(vec2 p){ return bn(p)*0.5 + bn(p*2.1+7.3)*0.3 + bn(p*4.3+1.9)*0.2; }
vec3 zwei(sampler2D t, vec2 u){ vec2 v = mat2(0.8,-0.6,0.6,0.8) * u * 0.37 + 0.31; return mix(texture2D(t,u).rgb, texture2D(t,v).rgb, 0.45); }
float lum(vec3 c){ return dot(c, vec3(0.3,0.59,0.11)); }
vec2 kiesel(vec2 p){ vec2 i = floor(p), f = fract(p); float m = 9.0, id = 0.0; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(float(x), float(y)); vec2 o = vec2(bh(i + g), bh(i + g + 17.3)) * 0.8 + 0.1; float d = length(g + o - f); if (d < m) { m = d; id = bh(i + g + 4.4); } } return vec2(m, id); }
float gRau; vec3 gNorm;
${ly}
${uy}
`,my=`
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
  // Äcker im Umland
  if (art < 0.5 && uFeld.x > 0.0) { float ff = smoothstep(uFeld.w, uFeld.w + 3.0, vExtra.x + (gross - 0.5) * 8.0) * (1.0 - smoothstep(0.03, 0.09, steil)) * (uGrund > 3.5 ? smoothstep(2.6, 3.6, vWelt.y) : 1.0); if (ff > 0.01) { vec4 fe = felderFarbe(w); c = mix(c, fe.rgb * (0.7 + 1.1 * lum(e)), fe.a * ff); } }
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
  c *= wolkenSchatten(w, uZeit);
  diffuseColor.rgb = c;
  vec3 nt = (art > 0.5 && aq < halb && art < 1.5 ? texture2D(tStrasseN, w * 0.16).xyz : texture2D(tErdeN, w * 0.19).xyz) * 2.0 - 1.0;
  gNorm = vec3(nt.x, 0.0, -nt.y) * nk;
}
`;async function hy(e,n,r){let[i,a,o,s,c]=await Promise.all([m(`texturen/boden_asphalt.webp`),m(`texturen/boden_asphalt_normal.webp`,!1),m(`texturen/boden_gras.webp`),m(`texturen/boden_schotter.webp`),m(`texturen/boden_schotter_normal.webp`,!1)]),l=l0[e],u=l.boden,d=l.belag,f=n.laenge,p=n.plan.abschnitte.filter(e=>d[e.art]).slice(0,6).map(e=>new t(e.von*f,e.bis*f,d[e.art],4));if(n.plan.bach){let e=n.plan.bach;p.push(new t(e.bei*f-e.laenge/2,e.bei*f+e.laenge/2,3,.03))}for(;p.length<7;)p.push(new t);let h=new ta({roughness:1,metalness:0}),g=e=>({value:new x(e)});return h.onBeforeCompile=t=>{Object.assign(t.uniforms,{tStrasse:{value:i},tStrasseN:{value:a},tSeite:{value:o},tErde:{value:s},tErdeN:{value:c},fGras1:g(u.g1),fGras2:g(u.g2),fErde1:g(u.e1),fErde2:g(u.e2),fStrasse:g(u.st),fRand1:g(u.r1),fRand2:g(u.r2),uWueste:{value:+(l.grund===1)},uGrund:{value:l.grund},uAst:{value:l.ast},uLaenge:{value:f},uStueck:{value:p},uZeit:r,...dy(e)}),t.vertexShader=t.vertexShader.replace(`void main() {`,`attribute vec4 bahn; attribute vec2 extra; varying vec3 vWelt; varying vec4 vBahn; varying vec2 vExtra;
void main() {`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vWelt = (modelMatrix * vec4(position, 1.0)).xyz; vBahn = bahn; vExtra = extra;`),t.fragmentShader=t.fragmentShader.replace(`void main() {`,py+`void main() {`).replace(`#include <map_fragment>`,my).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = gRau;`).replace(`#include <normal_fragment_maps>`,`normal = normalize(normal + (viewMatrix * vec4(gNorm, 0.0)).xyz);`)},h}function gy(e){let t=e.haupt,n=e.laenge,r=Math.round(n),i=[],a=[],o=[],s=[],c=0;for(let l=0;l<=r;l++){let u=l/r*n,d=u%n,f=e.mische(t,t.halb,d),p=vn((Math.abs(e.kruemmung(d))-.012)*90,0,1),m=e.linieAn(d),h=e.istAbgrund(d,-1),g=e.istAbgrund(d,1),_=e.rand,v=[],y=!!e.plan.bach&&Math.abs(d-e.plan.bach.bei*n)<e.plan.bach.laenge/2+2.5,b=e=>y?[[f+_+.62,-3.4],[f+_+.6,-.05],[f+_*.55,0],[f+.25,0]]:e?[[f+3.2,-6],[f+1.35,-.5],[f+1,0],[f+.6,0]]:[[f+_+3.2,-1.3],[f+_+1.3,-.12],[f+_*.55,0],[f+.25,0]];for(let[e,t]of b(h))v.push([-e,t]);v.push([-(f-.15),p*.05],[-(f-.65),0],[-f*.5,0],[0,0],[f*.5,0],[f-.65,0],[f-.15,p*.05]);for(let[e,t]of b(g).reverse())v.push([e,t]);c=v.length;let x=e.mischeWinkel(d),S=e.mische(t,t.x,d),C=e.mische(t,t.z,d);for(let[t,n]of v)i.push(S+Math.cos(x)*t,e.hoeheHaupt(d,t)+n,C-Math.sin(x)*t),a.push(t,u,f,1),o.push(m,p);if(l)for(let e=0;e<c-1;e++){let t=(l-1)*c+e,n=t+c;s.push(t,n,t+1,t+1,n,n+1)}}return xy(i,a,o,s)}function _y(e){let t=e.ast,n=e.plan.abkuerzung.halb,r=[],i=[],a=[],o=[],s=e.plan.abkuerzung.boden===`holz`?[[-n-.95,0],[-n,0],[-n*.4,0],[n*.4,0],[n,0],[n+.95,0]]:[[-n-3.4,-1.4],[-n-1.2,-.1],[-n,0],[-n*.4,0],[n*.4,0],[n,0],[n+1.2,-.1],[n+3.4,-1.4]];for(let c=0;c<t.n;c++){let l=t.w[c];for(let[o,u]of s){let s=t.x[c]+Math.cos(l)*o,d=t.z[c]-Math.sin(l)*o,f=e.naechste(e.haupt,s,d),p=e.mische(e.haupt,e.haupt.halb,f.s),m=Math.abs(f.q),h=1-W(p-.4,p+.8,m),g=1-W(p+1.5,p+e.rand+2.5,m),_=t.y[c]+u;_=_+(e.hoeheHaupt(f.s,f.q)+.035+Math.max(u,-.3)-_)*g-h*.35,r.push(s,_,d),i.push(o,c,n,2),a.push(0,0)}if(c)for(let e=0;e<s.length-1;e++){let t=(c-1)*s.length+e,n=t+s.length;o.push(t,n,t+1,t+1,n,n+1)}}return xy(r,i,a,o)}function vy(e){let t=e.st.haupt,n=1e9,r=-1e9,i=1e9,a=-1e9;for(let e=0;e<t.n;e++)n=Math.min(n,t.x[e]),r=Math.max(r,t.x[e]),i=Math.min(i,t.z[e]),a=Math.max(a,t.z[e]);return{x0:n-190,x1:r+190,z0:i-190,z1:a+190}}function yy(e,t){let{x0:n,x1:r,z0:i,z1:a}=vy(e),o=[],s=[],c=[],l=[],u=t,d=Math.round(t*(a-i)/(r-n));for(let t=0;t<=d;t++)for(let f=0;f<=u;f++){let p=n+(r-n)*f/u,m=i+(a-i)*t/d;if(o.push(p,e.hoehe(p,m,!0),m),s.push(99,0,1,0),c.push(e.nah(p,m).d,0),f&&t){let e=(t-1)*(u+1)+f-1,n=e+u+1;l.push(e,n,e+1,e+1,n,n+1)}}return xy(o,s,c,l)}function by(e,t){let n=e.attributes.position,r=e.index;e.computeBoundingBox();let i=e.boundingBox,a=(i.max.x-i.min.x)/t+.001,o=(i.max.z-i.min.z)/t+.001,s=new Map;for(let e=0;e<r.count;e+=3){let t=r.getX(e),c=r.getX(e+1),l=r.getX(e+2),u=(n.getX(t)+n.getX(c)+n.getX(l))/3,d=(n.getZ(t)+n.getZ(c)+n.getZ(l))/3,f=Math.floor((u-i.min.x)/a)*100+Math.floor((d-i.min.z)/o),p=s.get(f);p||s.set(f,p=[]),p.push(t,c,l)}let c=new F;return[...s.values()].map(t=>{let r=new rn;for(let[t,n]of Object.entries(e.attributes))r.setAttribute(t,n);r.setIndex(t);let i=new St;for(let e of t)i.expandByPoint(c.fromBufferAttribute(n,e));return r.boundingBox=i,r.boundingSphere=i.getBoundingSphere(new C),r})}function xy(e,t,n,r){let i=new rn;return i.setAttribute(`position`,new E(e,3)),i.setAttribute(`bahn`,new E(t,4)),i.setAttribute(`extra`,new E(n,2)),i.setIndex(r),i.computeVertexNormals(),i}function Sy(e,t){let n=l0[e].himmel,r={uT:{value:0},uS:{value:t},uTafel:{value:n.tafel},o:{value:new x(n.o)},h:{value:new x(n.h)},w:{value:new x(n.w)},ws:{value:new x(n.ws)},s:{value:new x(n.s)},b1:{value:new x(n.b1)},b2:{value:new x(n.b2)}},i=new cr({side:1,depthWrite:!1,fog:!1,uniforms:r,vertexShader:`varying vec3 vR; void main(){ vR = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vR; uniform float uT, uTafel; uniform vec3 uS, o, h, w, ws, s, b1, b2;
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
        k *= 0.72 * smoothstep(0.0, 0.25, 3.14159 - abs(a));
        c = mix(c, mix(mix(b1, b2 * (fi > 1.5 ? 0.86 : 1.0), min(fi, 1.0)), h, clamp(0.55 - d.y * 3.0, 0.0, 0.8)), smoothstep(0.003, -0.003, d.y - k));
      }
      gl_FragColor = vec4(c, 1.0);
      #include <colorspace_fragment>
    }`}),a=new bt(new te(1,48,32),i);return a.frustumCulled=!1,a.renderOrder=-10,{netz:a,schritt:e=>{r.uT.value=e}}}var Cy=new C,wy=new yn,Ty=new x(1,1,1),Ey=44,e2=class{plaetze;w;gruppe=new _t;stufen=[];wurf;x;constructor(e,t,n){this.plaetze=t,this.w=n;let r=Math.min(n.hoechst??1e9,Math.max(1,t.length)),i=t.some(e=>e.farbe),a=e=>e.map(({geo:e,mat:t})=>{let n=new yr(e,t,r);return n.receiveShadow=!0,n.frustumCulled=!1,n.count=0,i&&n.setColorAt(0,Ty),this.gruppe.add(n),n});this.stufen.push({netze:a(e),ab:0,n:0}),n.fern&&this.stufen.push({netze:a(n.fern),ab:n.fernAb??40,n:0}),n.weiter&&this.stufen.push({netze:a(n.weiter),ab:n.weiterAb??80,n:0}),this.wurf=n.schatten===!1?[]:(n.fern??e).map(({geo:e,mat:t})=>{let n=_n(new yr(e,t,Math.min(r,160)));return n.frustumCulled=!1,n.count=0,this.gruppe.add(n),n});let o=0;for(let t of e)t.geo.computeBoundingSphere(),o=Math.max(o,t.geo.boundingSphere.center.length()+t.geo.boundingSphere.radius);this.x=new Float32Array(t.length*4);let s=new F,c=new N,l=new F;t.forEach((e,t)=>{e.m.decompose(s,c,l),this.x.set([s.x,s.y,s.z,Math.max(l.x,l.y,l.z)*o],t*4)})}schritt(e,t,n=1,r=0){let i=this.w.weit*n,a=this.stufen,o=this.wurf,s=a[0].netze[0]?.instanceMatrix.count??0,c=o[0]?.instanceMatrix.count??0,l=0;for(let e of a)e.n=0;for(let u=0;u<this.plaetze.length;u++){let d=this.x[u*4],f=this.x[u*4+1],p=this.x[u*4+2],m=this.x[u*4+3],h=Math.hypot(d-e.x,p-e.z)-m;if(h>i)continue;Cy.center.set(d,f,p),Cy.radius=m;let g=t.intersectsSphere(Cy),_=h<Ey*n&&l<c;if(!g&&!_)continue;let v=this.plaetze[u],y=v.m;if(v.hopst!==void 0){let e=Math.max(0,Math.sin(r*(6+v.hopst%1*3)+v.hopst*9))*(.05+.2*Math.max(0,1-h/45));wy.copy(v.m),wy.elements[13]+=e,y=wy}if(_){for(let e of o)e.setMatrixAt(l,y);l++}if(!g)continue;let b=a.length-1;for(;b>0&&h<a[b].ab*n;)b--;let x=a[b];if(!(x.n>=s)){for(let e of x.netze)e.setMatrixAt(x.n,y),e.instanceColor&&e.setColorAt(x.n,v.farbe??Ty);x.n++}}let u=(e,t)=>{e.count=t,t&&(e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,t*16),e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.clearUpdateRanges(),e.instanceColor.addUpdateRange(0,t*3),e.instanceColor.needsUpdate=!0))};for(let e of a)for(let t of e.netze)u(t,e.n),t.visible=e.n>0;for(let e of o)u(e,l),e.userData.schatten=l>0}freigeben(){for(let e of this.stufen)for(let t of e.netze)t.dispose();for(let e of this.wurf)yi(e),e.dispose()}},t2=Math.PI,n2=e=>{let t=Math.sin(e*127.1+11.7)*43758.5453;return t-Math.floor(t)},r2=U(`#2a241e`,.95),i2=U(`#4a4d50`,.6),a2=(e,t,n,r,i,a,o=`#ffd23c`,s=-t2/2)=>{e.dazu(new Ti(i,7),U(a,.8),{x:t,y:n,z:r,rx:s}).dazu(P(i*.4,5,3),U(o),{x:t,y:n,z:r})};function o2(t,n){let r=new D,i=5.6,a=[B(`#a8623a`),B(`#955230`),B(`#b87046`),B(`#8a4a2c`)],o=B(`#6b4326`),s=B(`#efe6d2`,.8);for(let e of[-1,1]){let c=Math.round(n/.62);for(let o=0;o<c;o++)n2(o*3+e)>.06&&r.dazu(z(.1,i-n2(o+e)*.25,.54,.01,1),a[Math.floor(n2(o*7+e)*4)],{x:e*(t+.35),y:i/2,z:-n/2+(o+.5)*(n/c)});for(let a=0;a<=4;a++){let s=-n/2+.2+a/4*(n-.4);r.dazu(z(.34,5.8,.34,.03,1),o,{x:e*(t+.1),y:i/2,z:s}).dazu(K([e*(t+.1),3.8999999999999995,s],[e*(t-1.8),5.75,s],.12,5),o)}r.dazu(z(.3,.3,n,.02,1),o,{x:e*(t+.1),y:5.699999999999999});let l=Math.atan2(4.6,t+.9),u=Math.hypot(4.6,t+.9)+.5;for(let i=0;i<9;i++){let a=(i+.5)/9;r.dazu(z(u/9+.1,.13,n+1.4,.02,1),U([`#b5583a`,`#a84f34`,`#c06545`][i%3],.9),{x:e*(t+.9)*(1-a)+e*.1,y:5.6499999999999995+4.6*a+.1,z:0,rz:-e*l})}for(let i of[-1,1]){for(let o=0;o<15;o++){let s=(o+.5)/15*(t+.6),c=4.6*(1-s/(t+.9));c>.3&&r.dazu(z((t+.6)/15-.03,c,.1,.01,1),a[(o+ +(i>0))%4],{x:e*s,y:5.85+c/2,z:i*(n/2+.05)})}r.dazu(K([0,10.5,i*(n/2+.2)],[e*(t+1.2),5.5,i*(n/2+.2)],.17,5),s);let o=t*.52,c=e*(t+.5+o*.32),l=i*(n/2+o*.46),u=i*e*1;r.dazu(z(o,4.8999999999999995,.1,.02,1),a[1],{x:c,y:2.55,z:l,ry:u}).dazu(z(o,.26,.16,.02,1),s,{x:c,y:4.6,z:l,ry:u}).dazu(z(o,.26,.16,.02,1),s,{x:c,y:.45,z:l,ry:u}).dazu(z(Math.hypot(o,4.199999999999999)*.94,.22,.15,.02,1),s,{x:c,y:2.55,z:l,ry:u,rz:Math.atan2(4.199999999999999,o)})}}for(let e=0;e<=4;e++){let i=-n/2+.2+e/4*(n-.4);r.dazu(z(t*2+.4,.32,.28,.02,1),o,{y:5.72,z:i}).dazu(z(.24,4.6,.24,.02,1),o,{y:7.8999999999999995,z:i})}for(let i of[-1,1]){r.dazu(z(t*2+1.6,.5,.2,.03,1),s,{y:5.699999999999999,z:i*(n/2+.16)}),r.dazu(z(2.1,2.1,.14,.04,1),s,{y:7.8,z:i*(n/2+.16)}).dazu(new sr(1.8,1.8),U(`#fff`,.8),{y:7.8,z:i*(n/2+.24),ry:i>0?0:t2},L.pfoteHell);for(let a of[-t*.45,t*.45])r.dazu(K([a,5.699999999999999,i*n*.25],[a,4.949999999999999,i*n*.25],.02,4),i2).dazu(H(.17,.2,.4,8),e(`#ffdf8a`,.1),{x:a,y:4.75,z:i*n*.25}).dazu(H(.05,.24,.14,8),i2,{x:a,y:5,z:i*n*.25})}for(let e=0;e<9;e++)r.dazu(z(1.1,.55,.7,.06,1),{farbe:[`#e0b757`,`#d4a948`,`#ecc76a`][e%3],rau:.95,holz:1},{x:(e%2?1:-1)*(t-.8-e%3*.6),y:6.1499999999999995+(e%4==0?.5:0),z:-n*.32+e/9*n*.66,ry:n2(e)*.5});return r}function s2(e,t,n,r){let i=new D,o=[`#b9ad98`,`#a89a84`,`#c8bda8`,`#978a76`].map(e=>U(e,.95));for(let s of[-1,1]){let c=s*(e+.75),l=r(s*e,0)-.12,u=l-n+1.2,d=Math.min(3.1,u-1.7),f=new a;f.moveTo(-t/2-3,l),f.lineTo(t/2+3,l),f.lineTo(t/2+3,n-1.2),f.lineTo(d,n-1.2),f.lineTo(d,n+.25),f.absarc(0,n+.25,d,0,t2,!1),f.lineTo(-d,n-1.2),f.lineTo(-t/2-3,n-1.2),f.closePath(),i.dazu(new dt(f,{depth:.6,bevelEnabled:!1,curveSegments:10}).translate(0,0,-.3).rotateY(t2/2),o[0],{x:c}),i.dazu(new sr(d*2.2,d+1.8),r2,{x:c-s*1.9,y:n+d/2,ry:s*t2/2});for(let e=0;e<11;e++){let t=e/10*t2;i.dazu(z(.75,.52,.62,.05,1),o[1+e%3],{x:c,y:n+.25+Math.sin(t)*(d+.2),z:Math.cos(t)*(d+.2),rx:t2/2-t})}for(let e=0;e<46;e++){let r=(n2(e)-.5)*(t+5),a=n+n2(e+50)*(l-n-.4);Math.hypot(r,a-n-.25)<d+.75||i.dazu(z(.68,.24+n2(e+9)*.16,.5+n2(e+5)*.35,.05,1),o[e%4],{x:c,y:a,z:r})}for(let n=0;n<=8;n++){let a=(n/8-.5)*(t+2);if(i.dazu(z(.2,1.35,.2,.03,1),B(`#8d5e35`),{x:s*(e+.5),y:r(s*e,a)+.6,z:a}).dazu(P(.14,7,5),B(`#a8733f`),{x:s*(e+.5),y:r(s*e,a)+1.32,z:a}),n){let o=((n-1)/8-.5)*(t+2);for(let t of[.5,1.05])i.dazu(K([s*(e+.5),r(s*e,o)+t,o],[s*(e+.5),r(s*e,a)+t,a],t>1?.09:.06,6),B(t>1?`#c98f56`:`#b67c48`))}}{let n=s*(e+.5),a=r(s*e,0),o=[[n,a+.1,-t/2],[n,a+3.3,-t/4],[n,a+3.3,t/4],[n,a+.1,t/2]];for(let e=0;e<3;e++)i.dazu(K(o[e],o[e+1],.17,6),B(`#a8623a`));for(let e of[-t/4,0,t/4])i.dazu(z(.24,3.3,.24,.03,1),B(`#955230`),{x:n,y:a+1.65,z:e});for(let e of[-1,1])i.dazu(K([n,a+.3,0],[n,a+3.2,e*t/4],.1,5),B(`#b87046`))}for(let n of[-t/2-1,t/2+1]){i.dazu(z(.62,1.9,.62,.06),o[2],{x:s*(e+.55),y:r(s*e,n)+.6,z:n}).dazu(z(.8,.18,.8,.05),o[1],{x:s*(e+.55),y:r(s*e,n)+1.6,z:n}).dazu(H(.26,.19,.3,9),U(`#b5583a`),{x:s*(e+.55),y:r(s*e,n)+1.84,z:n});for(let t=0;t<6;t++)a2(i,s*(e+.55)+Math.cos(t*1.05)*.2,r(s*e,n)+2.06+t%2*.1,n+Math.sin(t*1.05)*.2,.12,t%2?`#e8503c`:`#ff9ac2`)}}let s=r(0,0);for(let n of[-t/4,t/4]){i.dazu(z(e*2+1.6,.26,.24,.03,1),B(`#955230`),{y:s+5,z:n});for(let t of[-1,1])i.dazu(z(.24,1.8,.24,.03,1),B(`#955230`),{x:t*(e+.5),y:s+4.15,z:n}).dazu(K([t*(e+.5),s+4,n],[t*(e-.7),s+4.95,n],.09,5),B(`#b87046`))}i.dazu(z(2.6,.8,.12,.05,1),B(`#efe6d2`,.8),{y:s+5,z:-t/4-.2}).dazu(new sr(.62,.62),U(`#fff`),{y:s+5,z:-t/4-.27,ry:t2},L.pfoteHell);for(let e of[-1,1])i.dazu(new sr(.62,.62),U(`#fff`),{x:e*.8,y:s+5,z:-t/4-.27,ry:t2},L.knochen);return i}function c2(){let t=new D;t.dazu(M([[2.7,0],[2.6,.5],[1.7,7.6],[1.75,7.8]],18),U(`#f4ecdc`,.9)).dazu(M([[2.78,0],[2.68,.75],[2.6,.75]],18),U(`#a3917a`,.95)).dazu(M([[2,7.7],[1.95,7.95],[1.4,9.2],[.001,10.1]],14),B(`#8a4a2c`)),t.dazu(z(1.2,2.1,.3,.04),B(`#6b4326`),{y:1.05,z:2.45}).dazu(z(1.44,.2,.36,.03,1),B(`#c98f56`),{y:2.2,z:2.42});for(let[n,r,i]of[[3.6,2.2,0],[5.6,1.93,0],[4.4,2.12,1.7],[4.4,2.12,-1.7]])t.dazu(z(.66,.86,.14,.03,1),U(`#2f6f8f`),{x:Math.sin(i)*r,y:n,z:Math.cos(i)*r,ry:i}).dazu(z(.5,.7,.18,.02,1),e(`#bfe3f2`,.1),{x:Math.sin(i)*r,y:n,z:Math.cos(i)*r,ry:i});return t.dazu(H(.16,.16,1.3,8),B(`#5d3a22`),{y:8.3,z:1.9,rx:t2/2}),t}function l2(){let e=new D;e.dazu(P(.34,10,7),B(`#6b4326`));for(let t=0;t<4;t++){let n=t*t2/2+.3,r=Math.cos(n),i=Math.sin(n),a=(e,t)=>[r*t-i*e,i*t+r*e,0];e.dazu(K(a(0,0),a(0,5.4),.09,5),B(`#6b4326`)).dazu(z(1.15,3.9,.04,.01,1),U(`#fff6e2`,.95),{x:a(.66,3.3)[0],y:a(.66,3.3)[1],rz:n-t2/2});for(let t=0;t<6;t++)e.dazu(z(1.3,.07,.09,.01,1),B(`#8d5e35`),{x:a(.6,1.5+t*.72)[0],y:a(.6,1.5+t*.72)[1],rz:n-t2/2})}return e}function u2(){let e=new D,t=U(`#5f8f34`,.9);e.dazu(new ua(new p([new F,new F(.03,.8,0),new F(0,1.55,.06)]),3,.035,4),t);for(let[n,r]of[[.5,.4],[.8,2.6],[1.1,4.6]])e.dazu(si([[0,0],[.18,.12],[.44,.02],[.18,-.12]],.004,.001,!1),t,{y:n,ry:r,rx:-1.1});let n=new a;for(let e=0;e<22;e++){let t=e/22*t2*2,r=e%2?.2:.36;e?n.lineTo(Math.cos(t)*r,Math.sin(t)*r):n.moveTo(r,0)}return e.dazu(new ir(n,1),U(`#ffc61f`,.75),{y:1.62,z:.1,rx:-.35}).dazu(new ir(n,1),U(`#e59a14`,.8),{y:1.62,z:.085,rx:-.35,rz:.14}).dazu(new ir(n,1),t,{y:1.62,z:.08,rx:-.35,ry:t2}),e.dazu(P(.165,9,5),U(`#5a3416`,.95),{y:1.62,z:.1,rx:-.35,sz:.4}),e}function d2(t){let n=new D;n.dazu(H(.07,.09,2.3,7),B(`#8d5e35`),{y:1.1}).dazu(P(.1,7,5),e(t),{y:2.3});for(let[e,t,r]of[[1.95,1,.15],[1.55,-1,-.2],[1.15,1,.5]])n.dazu(si([[-.55,-.15],[.4,-.15],[.62,0],[.4,.15],[-.55,.15]],.05,.008,!1),B(e>1.6?`#e2b071`:`#cf9559`),{x:t*.22,y:e,z:.08,ry:r+(t<0?t2:0)}).dazu(new sr(.24,.24),U(`#fff`),{x:t*.2,y:e,z:.13+Math.abs(r)*.12,ry:r},t>0?L.pfoteHell:L.knochen);return n}function f2(){let e=new D;for(let[t,n,r]of[[0,0,1],[.52,.12,.85],[.2,.5,.92]])e.dazu(M([[.001,0],[.22,0],[.24,.04],[.24,.5],[.14,.66],[.14,.76],[.18,.78],[.17,.84],[.001,.87]],14),T(`#c9d2d6`,.35),{x:t,z:n,sx:r,sy:r,sz:r}).dazu(G(.09,.015,8,t2),i2,{x:t+.24*r,y:.56*r,z:n,rz:-t2/2});return e}function p2(){let e=new D;for(let t=0;t<4;t++)for(let n=0;n<6-t;n++){let r=(n-(5-t)/2)*.46;e.dazu(H(.22,.22,2.3+n2(n+t*7)*.3,8),B(`#7d5a3a`),{x:r,y:.22+t*.4,rx:t2/2});for(let n of[-1,1])e.dazu(new Ti(.17,8),U(`#e6bd82`),{x:r,y:.22+t*.4,z:n*1.31,ry:n>0?0:t2})}return e}function m2(){let t=new D;for(let[n,r,i]of[[0,0,1],[.28,.12,.65],[-.2,.22,.5]]){t.dazu(H(.06*i,.09*i,.3*i,7),U(`#fff4de`),{x:n,y:.15*i,z:r}).dazu(new te(.22*i,10,5,0,t2*2,0,t2/2),e(`#d8352a`,.4),{x:n,y:.27*i,z:r,sy:.75});for(let e=0;e<4;e++)t.dazu(P(.03*i,5,3),U(`#fff`),{x:n+Math.cos(e*1.6)*.14*i,y:.38*i,z:r+Math.sin(e*1.6)*.14*i})}return t}function h2(){let e=new D;for(let t=0;t<9;t++){let n=(n2(t)-.5)*.7,r=(n2(t+20)-.5)*.7,i=.9+n2(t+40)*.8;e.dazu(new _e(.03,i,3),U(t%2?`#7f9a44`:`#9aac58`),{x:n,y:i/2,z:r,rz:(n2(t+3)-.5)*.3}),t%3==0&&e.dazu(H(.045,.045,.24,6),U(`#6b4326`),{x:n,y:i,z:r})}return e}function g2(){let e=new D;e.dazu(H(.42,.34,.5,12),B(`#b67c48`),{y:.25});for(let t of[.1,.4])e.dazu(G(.38+t*.09,.022,14).rotateX(t2/2),i2,{y:t});e.dazu(P(.4,9,5),U(`#5f8f3a`),{y:.5,sy:.6});for(let t=0;t<11;t++){let n=t*2.4,r=.36*Math.sqrt(t/11);a2(e,Math.cos(n)*r,.76-r*.45,Math.sin(n)*r,.11,[`#ff5a4a`,`#ffd23c`,`#ff9ac2`,`#ffffff`][t%4],`#ffb52e`,-1.2)}return e}function _2(){let t=new D,n=e(`#1f4a3d`,.4);t.dazu(M([[.001,0],[.2,0],[.16,.25],[.07,.35],[.055,3.4],[.09,3.45]],10),n).dazu(M([[.1,3.5],[.2,3.95],[.001,4]],8),e(`#ffe9a8`,.1)).dazu(M([[.27,3.95],[.05,4.25],[.001,4.3]],8),n),t.dazu(K([0,2.7,0],[.55,2.8,0],.025,5),n).dazu(P(.24,8,5),U(`#4f8a3a`),{x:.55,y:2.5,sy:.7});for(let e=0;e<7;e++)a2(t,.55+Math.cos(e*.9)*.2,2.5+e%3*.08,Math.sin(e*.9)*.2,.09,e%2?`#ff6aa0`:`#fff`);return t}function v2(){let e=new D,t=B(`#a97a4a`);e.dazu(H(.05,.06,2.4,6),t,{y:1.2}).dazu(H(.045,.045,1.9,6),t,{y:1.65,rz:t2/2}).dazu(P(.3,12,8),U(`#ef8a25`,.6),{y:2.45,sy:.85}).dazu(H(.04,.05,.16,6),U(`#5f8f3a`),{y:2.76});for(let t of[-.1,.1])e.dazu(P(.05,6,4),r2,{x:t,y:2.5,z:.26,sz:.5});e.dazu(G(.12,.018,8,t2),r2,{y:2.4,z:.27,rz:t2});for(let t of[-1,1]){for(let n=0;n<5;n++)e.dazu(K([t*.95,1.65,0],[t*1.25,1.65+(n-2)*.09,(n%2-.5)*.12],.012,3),U(`#e0b757`));e.dazu(K([t*.6,1.62,0],[t*.6,1.25,0],.006,3),i2).dazu(H(.08,.08,.18,8),T(`#c9d2d6`,.3),{x:t*.6,y:1.15})}return e}function y2(){let e=new D,t=[`#d9b98c`,`#c79f6e`,`#e4caa0`].map(e=>U(e,.95)),n=B(`#8d5e35`);for(let n=0;n<3;n++)for(let r=0;r<12;r++){let i=(r+n*.5)/12*t2*2;e.dazu(z(.62,.34,.36,.06,1),t[(r+n)%3],{x:Math.cos(i)*1.05,y:.17+n*.33,z:Math.sin(i)*1.05,ry:t2/2-i})}e.dazu(new Ti(.95,14),U(`#23546b`,.2),{y:.7,rx:-t2/2}),e.dazu(K([2.6,0,0],[2.5,3.6,0],.13,7),n);for(let t of[-1,1])e.dazu(K([2.5,3.3,0],[2.5,4.1,t*.4],.09,5),n);return e.dazu(K([5.4,2.4,0],[-.1,5.1,0],.09,6),B(`#b98a5a`)).dazu(z(.8,.6,.6,.1),t[0],{x:5.2,y:2.3}).dazu(G(.36,.03,10),U(`#e2cf9e`),{x:5.1,y:2.35,ry:t2/2}),e.dazu(K([-.1,5.1,0],[-.05,1.75,0],.02,4),U(`#e2cf9e`)).dazu(H(.22,.17,.36,10),B(`#a56f3f`),{x:-.05,y:1.45}).dazu(G(.2,.02,10,t2),i2,{x:-.05,y:1.62}),e.dazu(z(1.7,.34,.6,.06),t[1],{x:-.6,y:.2,z:2.1}).dazu(z(1.4,.05,.36,.01,1),U(`#3fa0c8`,.1),{x:-.6,y:.37,z:2.1}),e}function b2(){let e=new D,t=[`#d9b98c`,`#c79f6e`,`#e4caa0`,`#b98d60`,`#cfae80`].map(e=>U(e,.95)),n=(n,r,i,a,o,s)=>{let c=Math.hypot(i-n,a-r),l=-Math.atan2(a-r,i-n),u=Math.round(c/.74);for(let c=0;c<12;c++)for(let d=0;d<u;d++){let f=(d+.5+c%2*.35)/u,p=c*.36+.18;f>1||p>o(f)+(n2(d*5+c*11)-.5)*.3||s&&f>s[0]&&f<s[1]&&p>s[2]&&p<s[3]||e.dazu(z(.72,.35,.5,.05,1),t[Math.floor(n2(d*3+c*17+n)*5)],{x:n+(i-n)*f,y:p,z:r+(a-r)*f,ry:l+(n2(d+c)-.5)*.1})}};n(-3,2.4,3,2.4,e=>2.6-Math.max(0,e-.6)*3.4,[.36,.56,-1,2]),n(-3,-2.4,3,-2.4,()=>2.7),n(-3,-2.4,-3,2.4,e=>2.7+(1-Math.abs(e-.5)*2)*1.5,[.4,.6,1.1,1.9]),n(3,-2.4,3,2.4,e=>2.6-e*1.6),e.dazu(z(1.7,.22,.6,.02,1),B(`#6b4326`),{x:-.25,y:2.1,z:2.4});for(let t=0;t<6;t++)e.dazu(K([-3.2+t*1.15,2.75,-2.7],[-3.2+t*1.15,t<4?4.3:3.5,t<4?0:-1.4],.08,5),B(`#7d5431`));for(let t=0;t<5;t++)for(let n=0;n<8-t;n++)n2(n+t*9)>.12&&e.dazu(z(.56,.08,.7,.03,1),U([`#c06545`,`#a84f34`,`#d07a55`][(n+t)%3]),{x:-3.1+n*.58,y:2.98+t*.31,z:-2.5+t*.52,rx:-.52,rz:(n2(n*t)-.5)*.12});e.dazu(K([-3,4.3,0],[.7,4.35,0],.11,6),B(`#6b4326`)).dazu(K([.7,4.3,0],[3.4,.6,1.4],.1,6),B(`#6b4326`));for(let n=0;n<13;n++)e.dazu(z(.5,.32,.4,.05,1),t[n%5],{x:3.4+n2(n)*2.2,y:.12,z:n2(n+7)*3-.5,ry:n2(n)*6,rz:n2(n+2)});for(let t=0;t<9;t++){let n=-.3+t*.42,r=-6.6+Math.cos(n)*3.2,i=.4+Math.sin(n)*3.2,a=n+.42,o=-6.6+Math.cos(a)*3.2,s=.4+Math.sin(a)*3.2;if(e.dazu(K([r,-.2,i],[r+.05,1.25,i],.075,5),B(`#b98a5a`)),t<8)for(let n of[.45,.95])e.dazu(K([r,n,i],[o,n+(n2(t+n)-.5)*.2,s],.05,5),B(`#c79a66`))}return e}function x2(){let t=new D,n=[B(`#c98f56`),B(`#b67c48`),B(`#dba567`)];for(let e=0;e<12;e++)t.dazu(z(4.4,.12,.46,.02,1),n[e%3],{x:0,y:.42,z:-2.75+e*.5});for(let e of[-2,2])for(let n of[-2.6,0,2.6])t.dazu(H(.13,.16,6,7),B(`#8d5e35`),{x:e,y:-2.5,z:n}).dazu(z(.16,1.2,.16,.02,1),B(`#8d5e35`),{x:e,y:1,z:n});for(let e of[.95,1.5]){t.dazu(z(.1,.1,5.6,.02,1),n[2],{x:2,y:e});for(let r of[-2.7,2.7])t.dazu(z(4.1,.1,.1,.02,1),n[2],{y:e,z:r})}t.dazu(H(.06,.16,1.3,8),i2,{x:1.2,y:1.1,z:0}).dazu(H(.12,.17,.9,12),e(`#2f8a86`,.25),{x:1.35,y:1.85,z:0,rz:-t2/2+.2}).dazu(H(.18,.18,.1,12),T(`#e6b64a`,.2),{x:1.8,y:1.76,z:0,rz:-t2/2+.2});for(let[e,r]of[[-2.7,`#c2452a`],[2.7,`#f0a93a`]])t.dazu(H(.05,.06,3.6,6),n[0],{x:-2,y:2.2,z:e}).dazu(si([[0,0],[-1.3,.12],[-1.05,.4],[-1.3,.72],[0,.8]],.02,.004,!1),U(r),{x:-2,y:3.1,z:e,ry:-t2/2});return t}function S2(e,t,n,r){let i=[],a=[];for(let o=0;o<=26;o++){let s=o/26,c=-.12+s*(t2+.24),l=1+1.15*(Math.abs(s-.5)*2)**3;for(let s=0;s<14;s++){let u=s/14*t2*2,d=.72+.6*r(o*.55+3,Math.cos(u)*1.7+Math.sin(u)*2.3+9),f=e+Math.cos(u)*t*l*d+t*.55*l,p=Math.sin(u)*n*l*d,m=Math.sin(c)*f*.86;if(i.push(Math.cos(c)*f,m+Math.sin(m*2.6)*.09,p),o){let e=(o-1)*14+s,t=(o-1)*14+(s+1)%14;a.push(e,t,e+14,e+14,t,t+14)}}}let o=new rn;return o.setAttribute(`position`,new E(i,3)),o.setIndex(a),o.computeVertexNormals(),o}function C2(){let e=new D,t=0;for(let[n,r]of[.42,.36,.27,.2,.13].entries())e.dazu(new l(r,0),U([`#e4caa0`,`#c79f6e`,`#d9b98c`][n%3],.95),{y:t+r*.45,sy:.55,ry:n*1.3,x:(n2(n)-.5)*.08}),t+=r*.88;return e}function w2(){let e=new D,t=[B(`#3f86a8`,.7),B(`#e9dcc0`,.8),B(`#2f6f8f`,.7)],n=(e,t,n)=>[n*Math.sqrt(Math.max(0,1-Math.abs(e*2-1)**2.6))*(.35+.65*Math.sqrt(t))*.95,.1+t*.8+Math.abs(e*2-1)**3*.4,(e-.5)*4.6];for(let r of[-1,1])for(let i=0;i<7;i++){let a=i/7,o=(i+1.12)/7;for(let s=0;s<12;s++){if(r>0&&i===3&&s>5&&s<8)continue;let c=n(s/12,a,r),l=n((s+1)/12,a,r),u=n(s/12,o,r),d=n((s+1)/12,o,r),f=new rn;f.setAttribute(`position`,new E([...c,...l,...u,...l,...d,...u,...c,...u,...l,...l,...u,...d],3)),f.computeVertexNormals(),e.dazu(f,t[i%3==2?2:+(i===6)])}}for(let t of[-1,.2,1.2])e.dazu(z(1.7,.07,.34,.01,1),B(`#c98f56`),{y:.66,z:t});return e.dazu(K([-.9,.95,-.4],[2.2,.15,.9],.05,5),B(`#e2b071`)).dazu(z(.5,.05,.24,.02,1),B(`#e2b071`),{x:2.3,y:.12,z:.94,ry:-.4,rz:-.25}),e}function T2(){let e=new D,t=U(`#cdbb9f`,.95);return e.dazu(V([[-1.4,.12,0],[-.4,.22,.12],[.5,.3,-.05],[1.3,.55,.12]],.13,8,6),t).dazu(V([[.2,.25,0],[.5,.7,.3],[.7,1,.25]],.06,5,5),t).dazu(V([[-.5,.2,.1],[-.8,.5,-.35],[-1,.62,-.7]],.05,5,5),t),e}function E2(){let e=new D;for(let t=0;t<9;t++)e.dazu(G(.42-t%3*.06,.012,9),U(t%2?`#a5824e`:`#8d6b3c`,.95),{y:.42,rx:t*.9,ry:t*1.7});return e}var e4=e=>{let t=Math.sin(e*127.1+11.7)*43758.5453;return t-Math.floor(t)};function t4(e,t,n,r,i,a,o={}){let s=e.strecke,c=s.laenge;if(n=(n%c+c)%c,s.istAbgrund(n,r))return!1;for(let c=0;c<(o.versuche??1);c++){let l=s.punkt(n,r*(e.rand(n)+i+a+c*1.5));if(!e.frei(l.x,l.z,a,o.weg??.3))continue;e.belege(l.x,l.z,a);let u=Math.atan2(-Math.cos(l.w)*r,Math.sin(l.w)*r)+(o.dreh??0),d=1e9;for(let[t,n]of[[0,0],[.6,.6],[-.6,.6],[.6,-.6],[-.6,-.6]])d=Math.min(d,e.gelaende.hoehe(l.x+t*a,l.z+n*a,!0));return o.eben&&(d=Math.max(d,l.y-.9)),t.push({m:g8(l.x,d-(o.tief??.05),l.z,u,o.s??1),farbe:typeof o.farbe==`string`?new x(o.farbe):o.farbe}),!0}return!1}async function n4(e,t,n,r,i={}){if(!n.length)return;let a=v(await or(t)),o=i.fern?v(await or(i.fern)):void 0;if(i.drehe)for(let e of[...a,...o??[]])e.geo.rotateY(i.drehe);e.schar(new e2(a,n,{weit:r,schatten:i.schatten,fern:o,fernAb:i.fernAb}))}function r4(e,t,n,r,i,a,o=14,s=10){let c=[],l=[],u=[],d=(a,o)=>{let s=e.clone().lerp(t,a),c=r.clone().lerp(n,a),l=s.lerp(c,o);return l.y-=i*4*a*(1-a)*(.7+.3*Math.sin(o*9+a*3)),l};for(let e=0;e<o;e++)for(let t=0;t<s;t++){let n=a((e+.5)/o,(t+.5)/s);for(let[r,i]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let a=(e+r)/o,f=d(a,(t+i)/s);c.push(f.x,f.y,f.z),l.push(a,Math.min(a,1-a)*1.6),u.push(n.r,n.g,n.b)}}let f=new rn;return f.setAttribute(`position`,new E(c,3)),f.setAttribute(`uv`,new E(l,2)),f.setAttribute(`color`,new E(u,3)),f.computeVertexNormals(),f}function i4(e,t,n=.12){if(!t.length)return;let r=new bt(vi(t,!1),_8(new ta({vertexColors:!0,side:2,roughness:.92}),e.wind,n,!0));r.castShadow=r.receiveShadow=!0,e.gruppe.add(r)}function a4(e,t,n,r,i={}){let a=new cr({transparent:!0,depthWrite:!1,side:2,blending:i.hell?2:1,uniforms:{t:e.wind},vertexShader:`varying vec2 u; varying vec3 w; varying float nr; void main(){ u = uv; nr = float(gl_InstanceID); vec4 p = modelMatrix * instanceMatrix * vec4(position, 1.0); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }`,fragmentShader:`uniform float t; varying vec2 u; varying vec3 w; varying float nr;
      float r(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); } float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(r(i),r(i+vec2(1,0)),f.x), mix(r(i+vec2(0,1)),r(i+vec2(1,1)),f.x), f.y); }
      void main(){ vec4 c = vec4(1.0); float ab = distance(cameraPosition, w); ${r} gl_FragColor = c;
      #include <colorspace_fragment>
      }`}),o=new yr(t,a,n.length);return n.forEach((e,t)=>o.setMatrixAt(t,e)),o.frustumCulled=!1,o.renderOrder=i.reihe??4,e.gruppe.add(o),o}var Q=(e,t,n,r=.03,i=1)=>Math.min(e,t,n)<.21?new Si(e,t,n):z(e,t,n,r,i),o4=Math.PI,s4=[`#7d4f30`,`#8d5c38`,`#6b4229`],c4=[`#2f7f86`,`#3f8f6a`,`#a8452f`,`#4a6fa8`,`#8a5a8f`];function l4(t,n,r,i,a,o,s,c=!1){t.dazu(Q(a,o,.08,.02,1),U(c?`#ffdf9a`:`#3a4650`,c?.2:.35),{x:n,y:r,z:i}).dazu(H(a/2,a/2,.08,14),U(c?`#ffdf9a`:`#3a4650`,.35),{x:n,y:r+o/2,z:i,rx:o4/2}),t.dazu(new Te(a/2+.06,.07,4,ni()>.6?10:5,o4),U(`#f3e4c4`,.9),{x:n,y:r+o/2,z:i+.03});for(let e of[-1,1])t.dazu(Q(.12,o,.12,.02,1),U(`#f3e4c4`,.9),{x:n+e*(a/2+.06),y:r,z:i+.03});if(t.dazu(Q(a+.4,.1,.26,.02,1),U(`#e2cba0`,.9),{x:n,y:r-o/2-.04,z:i+.06}).dazu(Q(.05,o,.05,.01,1),B(`#7d4f30`),{x:n,y:r,z:i+.05}).dazu(Q(a,.05,.05,.01,1),B(`#7d4f30`),{x:n,y:r,z:i+.05}),s){for(let c of[-1,1])if(t.dazu(Q(a*.5,o,.06,.02,1),e(s,.6),{x:n+c*(a*.78+.1),y:r,z:i+.06,ry:c*.2}),ni()>.6)for(let s=0;s<4;s++)t.dazu(Q(a*.4,.05,.03,.005,1),e(`#f0e2c4`,.7),{x:n+c*(a*.78+.1),y:r-o*.36+s*o*.24,z:i+.1,ry:c*.2})}}function u4(t){let n=new D,r=bi(t*31+5),i=6.7,a=2+ +(t%3==1),o=a*3+.3,s=U(`#fff6e6`,.93),c=c4[t%c4.length];if(n.dazu(Q(i,o,6,.06,1),s,{y:o/2}).dazu(Q(6.86,.9,6.16,.05,1),U(`#c9b08a`,.95),{y:.35}),ni()>.6)for(let e=0;e<12;e++)n.dazu(Q(.5+r()*.3,.26,.05,.03,1),U(e%2?`#b89a72`:`#d8c29c`,.95),{x:(r()-.5)*6.1000000000000005,y:.2+r()*.55,z:3.09});let l=t%2?-1.7:1.7;n.dazu(Q(1.3,2.1,.12,.03,1),e(c,.55),{x:l,y:1.2,z:3.06}).dazu(H(.65,.65,.12,14),e(c,.55),{x:l,y:2.25,z:3.06,rx:o4/2}).dazu(new Te(.75,.12,4,10,o4),U(`#e8d2a6`,.9),{x:l,y:2.25,z:3.08});for(let e of[-1,1])n.dazu(Q(.22,2.2,.16,.03,1),U(`#e8d2a6`,.9),{x:l+e*.76,y:1.15,z:3.08});for(let e=0;e<6;e++)n.dazu(P(.045,6,4),U(`#d9b04a`,.4),{x:l+(e%2?.3:-.3),y:.6+Math.floor(e/2)*.6,z:3.13});if(n.dazu(Q(1.7,.18,.7,.03,1),U(`#cdb48c`,.95),{x:l,y:.02,z:3.35}),t%3==0){n.dazu(Q(2.7,2,.1,.02,1),U(`#4a3324`,.9),{x:-l,y:1.55,z:3.03}).dazu(Q(2.9,.14,.8,.02,1),B(`#a9703f`),{x:-l,y:.85,z:3.35});for(let t=0;t<8;t++)n.dazu(Q(.38,.06,1.7,.01,1),e(t%2?`#fff2d8`:c,.8),{x:-l-1.33+t*.38,y:2.75,z:3.75,rx:.42});for(let t=0;t<9;t++)n.dazu(t%3?P(.17,8,6):H(.12,.18,.4,8),t%3?e([`#e0662f`,`#d63b2a`,`#e9b73a`][t%3],.5):U(`#b9643a`),{x:-l-1.2+t*.3,y:1.1,z:3.42})}else l4(n,-l,1.7,3.03,1,1.15,c);for(let e=1;e<a;e++){let r=e*3+1.55;if(e===1&&t%2==0){let e=t%4?.9:-.9;n.dazu(Q(3.4,2.3,1.05,.05,1),B(s4[t%3]),{x:e,y:r,z:3.5});for(let t=0;t<4;t++){n.dazu(Q(.62,1.1,.06,.02,1),U(`#ffe3a0`,.25),{x:e-1.2+t*.8,y:r+.25,z:4.05});for(let i=0;i<3;i++)ni()>.6&&n.dazu(Q(.62,.035,.05,.005,1),B(`#5a3622`),{x:e-1.2+t*.8,y:r-.05+i*.3,z:4.09});n.dazu(Q(.6,.55,.05,.02,1),B(`#a9703f`),{x:e-1.2+t*.8,y:r-.72,z:4.05})}for(let t of[-1,0,1])n.dazu(K([e+t*1.4,r-1.9,3],[e+t*1.4,r-1.15,3.9],.1,5),B(`#5a3622`));n.dazu(Q(3.9,.12,1.5,.02,1),U(`#b5583a`,.9),{x:e,y:r+1.24,z:3.6,rx:.16}),l4(n,e>0?-2.3:2.3,r,3.03,.85,1.05,c)}else for(let i of[-2.1,0,2.1])(i!==0||t!==5)&&l4(n,i,r,3.03,.85,1.1,i?c:null,(t+e+i)%2>1);if(e===a-1&&t%2){n.dazu(Q(3,.14,1,.02,1),U(`#e2cba0`),{y:e*3+.7,z:3.5});for(let t=0;t<=8;t++)n.dazu(H(.025,.025,.7,5),U(`#3b3b40`,.5),{x:-1.4+t*.35,y:e*3+1.1,z:3.95});n.dazu(Q(3,.06,.06,.01,1),U(`#3b3b40`,.5),{y:e*3+1.46,z:3.95});for(let t=0;t<5;t++)n.dazu(P(.2,7,5),U(t%2?`#d83c5a`:`#4f8a3a`,.9),{x:-1.2+t*.6,y:e*3+.98,z:3.8})}}for(let i of[-1,1]){for(let r=0;r<a;r++)for(let a of[-1.4,1.3])if((t+r+ +(a>0)+ +(i>0))%3){let o=r*3+1.75;n.dazu(Q(.08,1.15,.8,.02,1),U((t+r)%2?`#3a4650`:`#ffdf9a`,.35),{x:i*3.37,y:o,z:a}).dazu(Q(.2,.1,1.15,.02,1),U(`#e2cba0`,.9),{x:i*3.41,y:o-.64,z:a}).dazu(Q(.14,.14,1.05,.02,1),U(`#f3e4c4`,.9),{x:i*3.4,y:o+.64,z:a});for(let t of[-1,1])n.dazu(Q(.07,1.15,.36,.02,1),e(c,.6),{x:i*3.41,y:o,z:a+t*.62})}if(ni()>.6){for(let e=0;e<7;e++)n.dazu(Q(.04,.2,.48,.02,1),U([`#c07a50`,`#b5683f`,`#cf8d62`][e%3],.95),{x:i*3.36,y:2.9+Math.floor(e/3)*.24,z:.1+e%3*.52-Math.floor(e/3)%2*.25});if((t+ +(i>0))%2)for(let e=0;e<12;e++)n.dazu(new pn(.34+r()*.2,0),U(e%5?`#5f8f3a`:`#d8408a`,.95),{x:i*3.4,y:.5+e*.4,z:-2.3+Math.sin(e*.9)*.35+e*.06,sx:.5})}}if(n.dazu(Q(7,.2,6.3,.04,1),U(`#e8d2a6`,.9),{y:o}),t%3==2){if(n.dazu(H(.4,7.7/Math.SQRT2,1.9,4),U(`#c0603a`,.9),{y:o+1,ry:o4/4,sz:7/7.7}),ni()>.6)for(let e=1;e<5;e++)n.dazu(H(7.7/Math.SQRT2*(1-e/5)+.1,7.7/Math.SQRT2*(1-e/5)+.18,.09,4),U(e%2?`#a84f34`:`#d07448`,.9),{y:o+.1+e*.37,ry:o4/4,sz:7/7.7})}else{for(let e of[-1,1])n.dazu(Q(6.9,.75,.2,.03,1),s,{y:o+.4,z:e*3}).dazu(Q(.2,.75,6,.03,1),s,{x:i/2*e,y:o+.4});for(let[e,t]of[[-1.6,-1.4],[1.6,-1.4],[-1.6,1.4],[1.6,1.4]])n.dazu(H(.05,.05,2.1,5),B(`#7d4f30`),{x:e-.9,y:o+1,z:t});for(let r=0;r<6;r++)n.dazu(Q(.6,.05,3.2,.01,1),e(r%2?`#fff2d8`:c4[(t+2)%5],.85),{x:-2.4+r*.6,y:o+2.05+Math.sin(r)*.05});for(let e=0;e<4;e++)n.dazu(M([[.12,0],[.26,.2],[.2,.42],[.24,.5]],9),U(`#b9643a`,.85),{x:2.6,y:o+.1,z:-2+e*1.2}).dazu(P(.28,7,5),U(`#5f9440`,.95),{x:2.6,y:o+.8,z:-2+e*1.2})}return n}function d4(e){let t=new D,n=2+ +(e%3==1),r=n*3+.3,i=c4[e%c4.length],a=(e,t,n)=>new Si(e,t,n);t.dazu(a(6.7,r,6),U(`#fff6e6`,.93),{y:r/2}).dazu(a(7,.2,6.3),U(`#e8d2a6`,.9),{y:r});for(let e=0;e<n;e++)for(let n of[-2,2])t.dazu(new sr(e?.9:1.2,e?1.4:2),U(e?`#3a4650`:i,.6),{x:n,y:e*3+1.5,z:3.03});return e%2==0&&t.dazu(a(3.4,2.3,1),B(s4[e%3]),{x:e%4?.9:-.9,y:4.55,z:3.5}),e%3==2?t.dazu(new ue(.4,7.7/Math.SQRT2,1.9,4,1,!0),U(`#c0603a`,.9),{y:r+1,ry:o4/4}):t.dazu(a(6.9,.75,.2),U(`#fff6e6`,.93),{y:r+.4,z:3}),t}function f4(t){let n=new D,r=c4[(t*2+1)%5];for(let e of[-1.5,1.5])for(let t of[-.8,.8])n.dazu(H(.06,.06,t>0?2.3:2.8,6),B(`#8d5c38`),{x:e,z:t,y:(t>0?2.3:2.8)/2});for(let t=0;t<9;t++)n.dazu(Q(.385,.05,2.3,.01,1),e(t%2?`#fff4de`:r,.85),{x:-1.54+t*.385,y:2.56,z:.1,rx:.27}).dazu(p4(),e(t%2?`#fff4de`:r,.85),{x:-1.54+t*.385,y:2.24,z:1.23});n.dazu(Q(3,.1,1.5,.02,1),B(`#a9703f`),{y:.92,rx:.1}).dazu(Q(3,.75,.06,.02,1),B(`#8d5c38`),{y:.5,z:.7});for(let t=0;t<6;t++)n.dazu(Q(.4,.65,.04,.01,1),e(t%2?r:`#f0d9a8`,.8),{x:-1.25+t*.5,y:.52,z:.75});if(t===0)for(let e=0;e<10;e++){let t=-1.2+e%5*.6,r=e<5?.35:-.3,i=1-r*.1;n.dazu(H(.26,.2,.2,10),e%2?B(`#8d5c38`):U(`#b9783a`,.4),{x:t,y:i,z:r}).dazu(new _e(.25,.34,10),U([`#d8431f`,`#f0a51e`,`#8e2b1c`,`#e6c53a`,`#5f7d2a`,`#b5521f`,`#efe2b8`,`#7a3f22`,`#e0701f`,`#c23a4a`][e],.95),{x:t,y:i+.26,z:r})}else if(t===1)for(let t=0;t<5;t++){n.dazu(Q(.55,.22,1.1,.02,1),B(`#c98f56`),{x:-1.2+t*.6,y:1.05,rx:.1});for(let r=0;r<12;r++)n.dazu(P(.1,7,5),e([`#e0662f`,`#c8282a`,`#f0c93a`,`#7aa83a`,`#7a2f4a`][t],.45),{x:-1.2+t*.6+(r%3-1)*.16,y:1.2-Math.floor(r/3)*.02+r%2*.05,z:-.38+Math.floor(r/3)*.24})}else if(t===2)for(let e=0;e<12;e++)n.dazu(H(.13,.13,1.2,9),U([`#c8372d`,`#f0a92f`,`#1f8a8c`,`#7a3f86`,`#e8dcc0`,`#2f5fa0`][e%6],.95),{x:-1.25+e%6*.5,y:1.1+Math.floor(e/6)*.26,z:.05-Math.floor(e/6)*.3,rx:o4/2+.1});else if(t===3)for(let e=0;e<9;e++)m4(n,-1.3+e%5*.65,2-e%3*.16,e<5?.75:0,e);else for(let e=0;e<10;e++){let t=-1.25+e%5*.62,r=e<5?.35:-.35;e%2?n.dazu(M([[.1,0],[.22,.12],[.16,.34],[.1,.42],[.15,.5]],11),{farbe:`#c9703a`,rau:.25,metall:.8},{x:t,y:.98,z:r}):n.dazu(M([[.16,0],[.26,.24],[.24,.26],[.14,.03]],11),{farbe:`#d6ac66`,rau:.95,holz:1},{x:t,y:.98,z:r})}for(let e=0;e<3;e++){let r=-1.1+e*1.1;n.dazu(M([[.3,0],[.36,.22],[.31,.5],[.36,.56],[.26,.5]],10),U(`#cdb083`,.98),{x:r,z:1.25}).dazu(P(.28,9,5),U([`#d9882f`,`#6d4a2a`,`#c23a2a`,`#e8d9a8`,`#7d9440`][(e+t)%5],.98),{x:r,z:1.25,y:.5,sy:.5})}return n}function p4(){return new Ti(.19,8,o4,o4)}function m4(e,t,n,r,i){let a=[`#ff8a3a`,`#3ab0c8`,`#e8465a`,`#8f6ad8`,`#ffd24a`,`#5ac07a`][i%6];e.dazu(K([t,n+.2,r],[t,n+.6,r],.012,3),U(`#8a6a3a`)).dazu(P(.18,10,7),{farbe:a,rau:.12},{x:t,y:n,z:r,sy:1.15}).dazu(G(.182,.018,12),{farbe:`#d9a84a`,rau:.3,metall:.8},{x:t,y:n,z:r,rx:o4/2}).dazu(H(.05,.12,.1,8),{farbe:`#d9a84a`,rau:.3,metall:.8},{x:t,y:n+.21,z:r}).dazu(P(.045,6,4),{farbe:`#d9a84a`,rau:.3,metall:.8},{x:t,y:n-.24,z:r})}function h4(){let t=new D;t.dazu(H(2.9,3,.2,8),U(`#d9c4a0`,.9),{y:.05}).dazu(H(2.3,2.35,.8,8),U(`#efe2c6`,.85),{y:.5}).dazu(H(2.05,2.05,.03,8),{farbe:`#4fb4c4`,rau:.05},{y:.84});for(let n=0;n<8;n++){let r=(n+.5)*o4/4;for(let i=-2;i<=2;i++)t.dazu(Q(.3,.42,.03,.005,1),e((n+i)%2?`#1f7f8c`:`#f6ead2`,.3),{x:Math.sin(r)*2.16+Math.cos(r)*i*.32,z:Math.cos(r)*2.16-Math.sin(r)*i*.32,y:.5,ry:r});t.dazu(Q(1.85,.12,.4,.03,1),U(`#d9c4a0`,.85),{x:Math.sin(r)*2.14,z:Math.cos(r)*2.14,y:.93,ry:r})}return t.dazu(H(.35,.5,1.5,8),U(`#efe2c6`,.85),{y:1.2}).dazu(M([[.2,0],[1.1,.35],[1.16,.46],[1,.42],[.1,.2]],16),U(`#f3e6c8`,.8),{y:1.75}).dazu(H(.98,.98,.03,16),{farbe:`#5fc0cc`,rau:.05},{y:2.12}).dazu(H(.12,.2,.8,8),U(`#efe2c6`),{y:2.4}).dazu(P(.24),{farbe:`#d9a84a`,rau:.25,metall:.8},{y:2.95}),t}function g4(){let e=new D,t=U(`#e8d3aa`,.9),n=U(`#cdb084`,.92);e.dazu(Q(4.4,1.2,4.4,.06,1),n,{y:.6});for(let r=0;r<3;r++){let i=3.7-r*.45,a=1.2+r*4.4;e.dazu(Q(i,4.4,i,.05,1),t,{y:a+2.2}).dazu(Q(i+.4,.28,i+.4,.05,1),n,{y:a+4.4});for(let t=0;t<4;t++){let o=t*o4/2;for(let t of[-1,1])e.dazu(Q(.28,4.2,.2,.03,1),n,{x:Math.sin(o)*i/2+Math.cos(o)*t*(i/2-.2),z:Math.cos(o)*i/2-Math.sin(o)*t*(i/2-.2),y:a+2.1,ry:o});if(r<2)e.dazu(Q(.7,1.5,.1,.03,1),U(`#3f4a52`,.4),{x:Math.sin(o)*(i/2+.02),z:Math.cos(o)*(i/2+.02),y:a+2.2,ry:o}).dazu(H(.35,.35,.1,12),U(`#3f4a52`,.4),{x:Math.sin(o)*(i/2+.02),z:Math.cos(o)*(i/2+.02),y:a+2.95,rx:o4/2,ry:o});else{let t=Math.sin(o)*(i/2+.08),n=Math.cos(o)*(i/2+.08);e.dazu(wr(.95),U(`#fffaf0`,.5),{x:t,z:n,y:a+2.5,ry:o}).dazu(G(.98,.09,24),{farbe:`#d9a84a`,rau:.3,metall:.7},{x:t,z:n,y:a+2.5,ry:o});for(let r=0;r<12;r++)e.dazu(Q(.06,.16,.03,.005,1),U(`#3a2c22`),{x:t+Math.cos(o)*Math.sin(r*o4/6)*.78+Math.sin(o)*.02,z:n-Math.sin(o)*Math.sin(r*o4/6)*.78+Math.cos(o)*.02,y:a+2.5+Math.cos(r*o4/6)*.78,ry:o,rz:-r*o4/6});e.dazu(Q(.07,.6,.03,.01,1),U(`#8a2f22`),{x:t+Math.sin(o)*.04,z:n+Math.cos(o)*.04,y:a+2.75,ry:o}).dazu(Q(.45,.07,.03,.01,1),U(`#8a2f22`),{x:t+Math.sin(o)*.04+Math.cos(o)*.2,z:n+Math.cos(o)*.04-Math.sin(o)*.2,y:a+2.5,ry:o})}}}return e.dazu(H(.1,1.9,2.3,8),U(`#5f8f94`,.5),{y:15.9}).dazu(P(.22),{farbe:`#d9a84a`,rau:.25,metall:.8},{y:17.2}),e}function _4(){let e=new D,t=U(`#ecd9b2`,.92),n=U(`#8fa6a4`,.6);e.dazu(Q(12,4,9,.08,1),t,{y:2}).dazu(Q(12.4,.35,9.4,.05,1),U(`#cdb084`),{y:4.05});for(let[r,i,a]of[[0,0,3],[-4.2,2.4,1.4],[4.2,2.4,1.4],[-4.2,-2.4,1.4],[4.2,-2.4,1.4]]){e.dazu(H(a,a*1.05,.9,12),t,{x:r,z:i,y:4.5}).dazu(new te(a,16,7,0,o4*2,0,o4/2),n,{x:r,z:i,y:4.9,sy:.82}).dazu(P(a*.08+.05),{farbe:`#d9a84a`,rau:.3,metall:.8},{x:r,z:i,y:4.95+a*.82});for(let t=0;t<10;t++){let n=t*o4/5;e.dazu(P(a*.09,6,4),U(`#fff3c4`,.2),{x:r+Math.sin(n)*a*.72,z:i+Math.cos(n)*a*.72,y:4.9+a*.57})}}for(let t of[-4,-1.4,1.4,4])l4(e,t,2,4.53,1.1,1.6,null);return e}function v4(){let t=new D;t.dazu(new te(1.5,14,8,0,o4*2,0,o4/2),U(`#b8764a`,.95),{sy:1.05}).dazu(Q(.9,.9,.5,.05,1),U(`#2a1c14`),{y:.45,z:1.3}).dazu(Q(.6,.5,.52,.05,1),U(`#ff8a2a`,.2),{y:.35,z:1.32}).dazu(H(.26,.34,1.4,9),U(`#a5653c`,.95),{y:1.9});for(let n=0;n<16;n++){let r=1+n*.27,i=2.3+n%3*.5,a=.8+e4(n)*.9;t.dazu(M([[.14,0],[.3,.25],[.24,.55],[.13,.68],[.2,.78]],10),n%4==3?e(`#1f7f8c`,.25):U([`#c9703f`,`#b55c33`,`#d98a56`][n%3],.85),{x:Math.sin(r)*i,z:Math.cos(r)*i,sx:a,sy:a,sz:a})}return t}function y4(){let e=new D;e.dazu(H(.45,.45,.05,16),{farbe:`#d9a84a`,rau:.3,metall:.7},{y:.52}).dazu(H(.05,.25,.5,8),B(`#7d4f30`),{y:.25}).dazu(M([[.1,0],[.16,.1],[.08,.24],[.1,.28]],10),{farbe:`#c9703a`,rau:.25,metall:.8},{y:.55});for(let t=0;t<4;t++){let n=t*o4/2+.4;e.dazu(H(.04,.03,.1,7),U(`#c8432a`,.2),{x:Math.sin(n)*.28,z:Math.cos(n)*.28,y:.6}).dazu(Q(.42,.34,.42,.04,1),B(`#a9703f`),{x:Math.sin(n)*.95,z:Math.cos(n)*.95,y:.17,ry:n}).dazu(Q(.46,.12,.46,.05,1),U(c4[t],.95),{x:Math.sin(n)*.95,z:Math.cos(n)*.95,y:.39,ry:n})}return e}function b4(){let t=new D().dazu(M([[.22,0],[.42,.3],[.36,.62],[.42,.7]],12),e(`#1f7f8c`,.3)).dazu(H(.08,.12,1.3,7),B(`#8a6a42`),{y:1.2});for(let e=0;e<9;e++){let n=e*.7;for(let r=0;r<3;r++)t.dazu(Q(.17-r*.04,.02,.42,.005,1),U(e%2?`#5f9a3a`:`#7ab04a`,.9),{x:Math.sin(n)*(.2+r*.36),z:Math.cos(n)*(.2+r*.36),y:1.95+[.05,.08,-.08][r],ry:n,rx:[-.3,.2,.65][r]})}return t}function x4(){let e=new D;for(let t=0;t<9;t++)e.dazu(Q(2.6,.24*(t+1),.42,.02,1),U(t%2?`#d8c29c`:`#e8d6b2`,.92),{y:.12*(t+1),z:1.7-t*.42});for(let t of[-1,1])for(let n=0;n<4;n++)e.dazu(M([[.12,0],[.24,.18],[.2,.4]],9),U(`#b9643a`,.85),{x:t*1.1,y:.24*(n*2+1.6),z:1.55-n*.84}).dazu(P(.24,7,5),U([`#d83c5a`,`#5f9440`,`#f0a92f`,`#8f5ab0`][n],.95),{x:t*1.1,y:.24*(n*2+1.6)+.55,z:1.55-n*.84});return e.dazu(Q(3.1,2.3,.4,.04,1),U(`#e8d3aa`,.9),{y:1.1,z:-2.1}),e}async function S4(e,t){let n=e.strecke,r=n.laenge,i=e.gelaende,a=e.rnd,o={},s=e=>o[e]??=[],c=[`#ffe2b0`,`#f6c79a`,`#fff0d2`,`#e8b894`,`#f3d8a8`,`#d9e4dc`,`#f7cdb8`,`#ffe9a8`];for(let[t,n]of[[.035,1],[.06,-1]])t4(e,s(`brunnen`),t*r,n,1.4,3.2,{versuche:8});t4(e,s(`turm`),.05*r,1,6,3.2,{versuche:12}),t4(e,s(`turm`),.735*r,-1,5,3.2,{versuche:12}),t4(e,s(`bad`),.3*r,-1,5,7,{versuche:10}),t4(e,s(`bad`),.69*r,1,5,7,{versuche:10});for(let[t,n]of[[.66,-1],[.72,-1],[.7,1]])t4(e,s(`topf`),t*r,n,.8,2.6,{versuche:6});mi(.4,()=>(C4(e),new D));for(let[t,i]of[[`gewuerze`,34],[`stoffe`,22],[`platz`,22],[`daecher`,12]]){let o=n.plan.abschnitte.find(e=>e.art===t),c=(o.bis-o.von+1)%1;for(let n=0;n<i;n++)for(let l=0;l<8&&!t4(e,s(`stand`+(t===`stoffe`?2+n%2:t===`gewuerze`?[0,1,4][n%3]:n%5)),(o.von+(n+.5)/i*c)*r+(l%2?1:-1)*l*.9,n%2?1:-1,.15,1.75,{dreh:(a()-.5)*.12,eben:!0,weg:0});l++);}for(let t=0;t<12;t++)t4(e,s(`treppe`),(.24+t*.015)*r,t%2?1:-1,.2,1.7,{eben:!0,weg:0});for(let t=0;t<r;t+=2.2)for(let r of[1,-1]){let i=Math.floor(a()*6),o=n.abschnitt(t),l=o===`platz`?6.5:o===`hof`?5:.9;t4(e,s(`haus`+i),t,r,l,3.25,{farbe:c[Math.floor(a()*c.length)],eben:!0,dreh:(a()-.5)*.06,weg:.1})}t(.6);for(let t=0;t<r;t+=2.6)for(let n of[1,-1])t4(e,s(`haus`+Math.floor(a()*6)),t+a(),n,3.8+a()*5,3.3,{farbe:c[Math.floor(a()*c.length)],s:1+a()*.3,dreh:Math.floor(a()*4)*o4/2,weg:.6});let l=n.haupt,u=[],d=[];for(let t=0;t<1500;t++){let t=Math.floor(a()*l.n),n=a()*o4*2,r=18+a()*120,o=l.x[t]+Math.sin(n)*r,f=l.z[t]+Math.cos(n)*r,p=i.nah(o,f).d>48;e.frei(o,f,p?1.5:3.6,3)&&(e.belege(o,f,p?1.5:3.6),p?(a()<.5?u:d).push({m:g8(o,i.hoehe(o,f,!0)-.15,f,a()*6,.8+a()*.7)}):s(`haus`+Math.floor(a()*6)).push({m:g8(o,i.hoehe(o,f,!0)-.3,f,Math.floor(a()*4)*o4/2+.3,1+a()*.35),farbe:new x(c[Math.floor(a()*c.length)])}))}for(let[t,n]of[[`platz`,16],[`stoffe`,5],[`treppen`,6],[`hof`,5],[`daecher`,5]])e.streue(t,n,[.2,1.4],1.1,e=>s(`tee`).push({m:g8(e.x,e.y,e.z,a()*6)}));for(let[t,n]of[[`platz`,26],[`stoffe`,8],[`treppen`,14],[`hof`,12],[`gewuerze`,8],[`daecher`,12]])e.streue(t,n,[.15,1],.45,e=>s(`palme`).push({m:g8(e.x,e.y,e.z,a()*6,.9+a()*.35)}));e.streue(`hof`,9,[.3,3],1.1,e=>s(`kisten`).push({m:g8(e.x,e.y,e.z,a()*6)})),e.streue(`gewuerze`,6,[.2,1],.8,e=>s(`faesser`).push({m:g8(e.x,e.y,e.z,a()*6)}));for(let t of[`platz`,`stoffe`,`treppen`,`daecher`,`hof`,`gewuerze`])e.streue(t,4,[.15,.4],.35,e=>s(`laterne`).push({m:g8(e.x,e.y,e.z,e.w)}));for(let t=0;t<6;t++){let n=o[`haus`+t]??[];if(n.length){let r=ut(),i=e=>[{geo:e.geometrie(),mat:r}];e.schar(new e2(i(mi(.62,()=>u4(t))),n,{weit:230,fern:i(mi(.34,()=>u4(t))),fernAb:14,weiter:i(d4(t)),weiterAb:36}))}}for(let t=0;t<5;t++)e.bauSchar(()=>f4(t),o[`stand`+t]??[],110,!0,16);e.bauSchar(h4,s(`brunnen`),160),e.bauSchar(g4,s(`turm`),420,!0,60),e.bauSchar(_4,s(`bad`),250,!0,45),e.bauSchar(v4,s(`topf`),120,!0,24),e.bauSchar(y4,s(`tee`),60,!0,14),e.bauSchar(b4,s(`palme`),70,!0,14),e.bauSchar(x4,s(`treppe`),110,!0,22),e.bauSchar(_2,s(`laterne`),110),await n4(e,`zypresse`,u,260,{fern:`zypresse_fern`,fernAb:30}),await n4(e,`olivenbaum`,d,230,{fern:`olivenbaum_fern`,fernAb:26}),await n4(e,`kisten`,s(`kisten`),90,{fern:`kisten_fern`,fernAb:14}),await n4(e,`faesser`,s(`faesser`),90,{fern:`faesser_fern`,fernAb:14}),t(.8);let f=[],p=new D,m=e=>new x(e),h=F,g=e=>{let[t,n,r]=[[`#c8322a`,`#f2b233`,`#fff0cf`],[`#1f6f8c`,`#f4e6c4`,`#e0662f`],[`#7a2f5a`,`#f0a92f`,`#f7dfc0`],[`#2f7f5a`,`#fff0cf`,`#d9432f`],[`#d9792a`,`#8a2f22`,`#ffe9b8`]][e%5].map(m);return(e,i)=>{let a=Math.max(Math.abs(e-.5),Math.abs(i-.5));if(a>.43)return n;if(a>.36)return t;let o=(Math.floor(e*14)+Math.floor(i*10))%2,s=Math.abs(e*3.5%1-.5)+Math.abs(i*2.5%1-.5);return s<.28?r:s<.44?n:o?t:t.clone().multiplyScalar(.82)}},_=e=>{let t=m([`#c8322a`,`#1f7f8c`,`#e08a2a`,`#7a3f86`][e%4]),n=m(`#fff4de`);return e=>Math.floor(e*11)%2?t:n},v=0,y=(t,r,i,a)=>{let o=e.rand(t)+.9,s=n.punkt(t,o),c=n.punkt(t,-o),l=n.punkt(t+r,-o),u=n.punkt(t+r,o),d=v++;f.push(r4(new h(s.x,s.y+i,s.z),new h(c.x,c.y+i+.6,c.z),new h(l.x,l.y+i+.6,l.z),new h(u.x,u.y+i,u.z),.75,a?_(d):g(d)));for(let e of[s,c,l,u])p.dazu(K([e.x,e.y-.3,e.z],[e.x,e.y+i+.7,e.z],.08,5),B(`#7d4f30`))};for(let e=.1;e<.232;e+=.0095)Math.abs(n.kruemmung(e*r))<.035&&y(e*r,3.4+a()*2.6,5.2+a()*.9,0);for(let e=.765;e<.925;e+=.012)Math.abs(n.kruemmung(e*r))<.035&&Math.abs(e-.812)>.02&&y(e*r,4+a()*3,5.3+a()*.8,1);for(let e of[.25,.275,.31,.335,.365,.4,.45,.48,.515,.55,.58,.6,.69])Math.abs(n.kruemmung(e*r))<.035&&y(e*r,3.6,5.8,1);i4(e,f,.07);for(let t of[.018,.07,.092,.122,.2,.26,.295,.36,.43,.5,.565,.61,.65,.71,.78,.86,.945]){let i=t*r,a=e.rand(i)+.9,o=n.punkt(i,a),s=n.punkt(i+3,-a);for(let e of[o,s])p.dazu(K([e.x,e.y-.3,e.z],[e.x,e.y+5.3,e.z],.07,5),B(`#6b4229`));let c=e=>[o.x+(s.x-o.x)*e,o.y+(s.y-o.y)*e+5.2-4*e*(1-e)*.8,o.z+(s.z-o.z)*e];for(let e=0;e<10;e++)if(p.dazu(K(c(e/10),c((e+1)/10),.018,3),U(`#5a4a36`)),e){let n=c(e/10);mi(.45,()=>(m4(p,n[0],n[1]-.6,n[2],e+Math.round(t*100)),p))}}{let t=p.netz();t.castShadow=!1,e.gruppe.add(t)}for(let t of s(`brunnen`)){let n=new F().setFromMatrixPosition(t.m);a4(e,new ue(1.12,1.35,1.3,20,1,!0),[g8(n.x,n.y+1.5,n.z,0)],`float f = n(vec2(u.x * 34.0, u.y * 3.0 + t * 2.4)); c = vec4(0.86, 0.96, 1.0, smoothstep(0.45, 0.75, f) * 0.6);`)}}function C4(t){let n=t.strecke,r=n.ast,i=n.plan.abkuerzung.halb+.9,a=new D,o=[`#f3d3a2`,`#eab58c`,`#fff0d2`,`#e3c39a`,`#f7cdb8`];for(let s of[-1,1])for(let c=1;c<r.n-2;c+=2){let l=(e,t)=>[r.x[e]+Math.cos(r.w[e])*t*s,r.y[e],r.z[e]-Math.sin(r.w[e])*t*s],u=l(c,i),d=l(Math.min(r.n-1,c+2),i),f=(u[0]+d[0])/2,p=(u[2]+d[2])/2,m=n.naechste(n.haupt,f,p);if(Math.abs(m.q)-n.mische(n.haupt,n.haupt.halb,m.s)-n.rand<.5)continue;let h=t.gelaende.hoehe(f,p)-.6,g=(u[1]+d[1])/2+.55,_=g-h,v=Math.hypot(d[0]-u[0],d[2]-u[2])+.12,y=Math.atan2(d[0]-u[0],d[2]-u[2]),b=Math.floor(c/8),x=o[(b+(s>0?2:0))%5];if(a.dazu(Q(.34,_,v,.02,1),U(x,.93),{x:f,z:p,y:h+_/2,ry:y,rx:0}).dazu(Q(.46,.12,v,.02,1),U(`#c9764a`,.85),{x:f,z:p,y:g,ry:y}),_>3.4&&c%4==1){let t=[Math.cos(y)*s,-Math.sin(y)*s],n=f+t[0]*.2,r=p+t[1]*.2,i=g-2.1;a.dazu(Q(.08,1.2,.85,.02,1),U(c%8==1?`#ffdf9a`:`#3a4650`,.3),{x:n,z:r,y:i,ry:y}).dazu(Q(.14,.12,1.15,.02,1),U(`#f3e4c4`),{x:n,z:r,y:i+.66,ry:y}).dazu(Q(.2,.1,1.15,.02,1),U(`#f3e4c4`),{x:n,z:r,y:i-.65,ry:y});for(let o of[-1,1])a.dazu(Q(.08,1.2,.36,.02,1),e(c4[b%5],.6),{x:n+Math.sin(y)*o*.64+t[0]*.05,z:r+Math.cos(y)*o*.64+t[1]*.05,y:i,ry:y})}c%6==1&&a.dazu(M([[.12,0],[.24,.18],[.2,.4]],9),U(`#b9643a`,.85),{x:f,z:p,y:g+.05}).dazu(P(.27,7,5),U([`#d83c5a`,`#5f9440`,`#f0a92f`,`#8f5ab0`][b%4],.95),{x:f,z:p,y:g+.6}),t.belege(f,p,.9)}let s=a.netz();s.castShadow=!0,t.gruppe.add(s)}var w4=Math.PI,T4=U(`#fdf9f0`,.9),E4=[`#c9643a`,`#b9552f`,`#d67a4c`],e3=`#1f63b0`;function t3(e,t,n,r,i){let a=Math.atan2(i,n/2+.4),o=Math.hypot(i,n/2+.4)+.2,s=ni()>.6?14:1;for(let c of[-1,1])for(let l=0;l<s;l++)e.dazu(s>1?H((t+.7)/s*.55,(t+.7)/s*.55,o,6):Q(t+.7,o,.2),U(E4[l%3],.9),{x:s>1?-(t+.7)/2+(l+.5)*(t+.7)/s:0,y:r+i/2+.05,z:c*(n/4+.2),rx:-c*(w4/2-a),sz:s>1?.55:1});for(let a of[-1,1]){let o=new rn;o.setAttribute(`position`,new E(a>0?[t/2,r,n/2,t/2,r,-n/2,t/2,r+i,0]:[-t/2,r,-n/2,-t/2,r,n/2,-t/2,r+i,0],3)),o.computeVertexNormals(),e.dazu(o,T4)}e.dazu(K([-t/2-.35,r+i+.1,0],[t/2+.35,r+i+.1,0],.14,6),U(E4[1],.9))}function n3(t,n,r,i,a,o=1){t.dazu(M([[.1*o,0],[.17*o,.22*o]],8),a%3?U(`#c9643a`):e(e3,.3),{x:n,y:r,z:i}).dazu(P(.19*o,7,5),U([`#e23a5c`,`#f04a3a`,`#ff7ab0`,`#f6c53a`,`#c04ad0`][a%5],.95),{x:n,y:r+.33*o,z:i})}function r3(t){let n=new D,r=6.6,i=5.8,a=t%2?1:2,o=a*2.9+.2,s=i/2,c=[e3,`#c98a2a`,`#2f8f8a`,`#8a4a2a`][t%4];n.dazu(Q(r,o,i,.07,1),T4,{y:o/2}).dazu(Q(6.659999999999999,.8,5.859999999999999,.04,1),U(c,.9),{y:.36});let l=t%2?1.5:-1.5;n.dazu(Q(1.2,2.2,.12,.03,1),B(`#8d5c38`),{x:l,y:1.15,z:s}).dazu(Q(1.55,.2,.2,.03,1),U(c),{x:l,y:2.35,z:s});for(let e of[-1,1])n.dazu(Q(.16,2.4,.18,.03,1),U(c),{x:l+e*.7,y:1.2,z:s});n.dazu(P(.06),T(`#d9b04a`),{x:l+.42,y:1.15,z:3});let u=(e,r)=>{if(n.dazu(Q(.95,1.15,.08,.02,1),U(`#3c5566`,.25),{x:e,y:r,z:s}).dazu(Q(1.25,.12,.28,.02,1),U(c),{x:e,y:r-.66,z:2.98}).dazu(Q(1.2,.14,.16,.02,1),U(c),{x:e,y:r+.66,z:2.9299999999999997}),ni()>.6){for(let t=0;t<6;t++)n.dazu(H(.018,.018,1.15,4),U(`#2a2c30`),{x:e-.4+t*.16,y:r,z:3.06});n.dazu(Q(.95,.03,.03,.005,1),U(`#2a2c30`),{x:e,y:r,z:3.06})}for(let i=0;i<4;i++)n3(n,e-.42+i*.28,r-.6,3.1,i+t,.62)};if(u(-l,1.6),a>1){u(l,4.5),n.dazu(Q(2.3,.14,.95,.03,1),U(`#efe6d2`),{x:-l*.9,y:3.2,z:3.35}).dazu(Q(1.1,2,.1,.02,1),e(c,.6),{x:-l*.9,y:4.25,z:s});for(let e=0;e<=9;e++)n.dazu(H(.022,.022,.85,4),U(`#2a2c30`),{x:-l*.9-1.08+e*.24,y:3.68,z:3.78});n.dazu(Q(2.3,.05,.05,.01,1),U(`#2a2c30`),{x:-l*.9,y:4.1,z:3.78});for(let e=0;e<5;e++)n3(n,-l*.9-.9+e*.45,3.28,3.62,e,.9)}for(let e=0;e<6;e++)n3(n,l*-.2+e%3*.55-.4,e<3?1.5:2.2,3.02,e+t*2,.75);if(n3(n,l-1.05,0,3.25,1,1.7),n3(n,l+1.05,0,3.25,4,1.7),t%4==3){for(let e of[-1,1])n.dazu(Q(6.699999999999999,.6,.18,.03,1),T4,{y:o+.25,z:e*(i/2-.05)}).dazu(Q(.18,.6,i,.03,1),T4,{x:e*(r/2-.05),y:o+.25});for(let e=0;e<4;e++)n3(n,-2+e*1.3,o,1.6,e,1.6)}else t3(n,r,i,o,1.5);return n.dazu(Q(.7,1.1,.7,.04,1),T4,{x:r*.28,y:o+1.35,z:-1.2}).dazu(Q(.85,.14,.85,.03,1),U(E4[0]),{x:r*.28,y:o+1.95,z:-1.2}),n}function i3(){let e=new D;e.dazu(Q(7,6,10,.08,1),T4,{y:3,z:-4}).dazu(Q(3.6,11,3.6,.08,1),T4,{y:5.5,x:2.2,z:1.2}).dazu(Q(4,.35,4,.05,1),U(`#d9a24a`),{y:11,x:2.2,z:1.2});for(let t of[-1.4,1.4])for(let n of[-1.4,1.4])e.dazu(Q(.8,2.6,.8,.05,1),T4,{x:2.2+t,y:12.4,z:1.2+n});return e.dazu(Q(3.9,.4,3.9,.05,1),U(`#d9a24a`),{x:2.2,y:13.9,z:1.2}).dazu(H(.1,2.5,2.4,4),U(E4[0]),{x:2.2,y:15.2,z:1.2,ry:w4/4}).dazu(P(.22),T(`#d9b04a`),{x:2.2,y:16.5,z:1.2}),e.dazu(M([[.05,.9],[.4,.75],[.5,.2],[.72,0]],14),T(`#b98a3a`),{x:2.2,y:12,z:1.2}).dazu(Q(1.8,3,.2,.04,1),B(`#6b4229`),{x:-1.4,y:1.5,z:1.05}).dazu(H(.9,.9,.2,14),B(`#6b4229`),{x:-1.4,y:3,z:1.05,rx:w4/2}).dazu(G(.7,.12,18),U(`#d9a24a`),{x:-1.4,y:4.8,z:1.06}).dazu(H(.66,.66,.08,16),U(`#4a7fa8`,.2),{x:-1.4,y:4.8,z:1.05,rx:w4/2}),e.dazu(Q(7.5,.3,5.6,.04,1),U(E4[1]),{y:6.7,x:-2,z:-4,rz:.32}).dazu(Q(5.2,.3,10.4,.04,1),U(E4[0]),{y:6.75,x:1.9,z:-4,rz:-.32}),e}function a3(){let t=new D;t.dazu(H(3,3.4,1.2,14),U(`#d8c7a4`,.95),{y:.5}).dazu(H(1.35,2.1,12,18),T4,{y:7});for(let n of[4,8])t.dazu(H(1.35+(13-n)*.0625+.02,1.42+(13-n)*.0625+.05,1.6,18),e(e3,.5),{y:n});t.dazu(H(2,1.5,.4,16),U(`#efe6d2`),{y:13.1}).dazu(G(1.95,.05,22),U(`#2a2c30`),{y:14,rx:w4/2}).dazu(H(1,1,1.7,12),{farbe:`#fff2b0`,rau:.05},{y:14.2}).dazu(H(.1,1.35,1.1,12),e(`#d8402c`,.4),{y:15.6}).dazu(P(.2),T(`#d9b04a`),{y:16.3});for(let e=0;e<14;e++){let n=e*w4/7;t.dazu(H(.03,.03,.8,4),U(`#2a2c30`),{x:Math.sin(n)*1.95,z:Math.cos(n)*1.95,y:13.65})}return t.dazu(Q(1.1,2,.3,.04,1),B(`#8d5c38`),{y:2,z:2}),t}function o3(e){let t=new D,n=ni()>.6;t.dazu(K([0,-.2,0],[.35,3.4,.1],.24,7),B(`#8a5a3a`)).dazu(K([.35,3.3,.1],[.1,5.6,0],.18,6),B(`#8a5a3a`));for(let n=0;n<5;n++){let r=n*1.26+e;t.dazu(K([.2,4.6,0],[Math.sin(r)*1.9,6.2,Math.cos(r)*1.9],.09,5),B(`#7a4e32`))}for(let r=0;r<11;r++){let i=r*2.4+e,a=Math.sqrt(r/11)*2.7;t.dazu(new pn(1.25-r*.03,+!!n),U([`#4f8038`,`#5f9440`,`#3f6f32`][r%3],.95),{x:Math.sin(i)*a,y:6.6-a*.12,z:Math.cos(i)*a,sy:.48,ry:i})}return t}function s3(){let e=new D;for(let t=0;t<16;t++){let n=t*2.4,r=.3+t/16*.95,i=1-t*.018;e.dazu(new _e(.11,i,4),U(t%2?`#7fa08a`:`#93b49a`,.7),{x:Math.sin(n)*i*.42*Math.sin(r),y:.06+i*.46*Math.cos(r),z:Math.cos(n)*i*.42*Math.sin(r),ry:n,rx:r,sz:.4})}return e}function c3(){let t=new D,n=bi(4),r=(i,a,o,s,c,l,u)=>{if(t.dazu(P(.34*s,9,6),U([`#6f9f4a`,`#83b058`,`#5f8f42`][u%3],.8),{x:i,y:a+.36*s,z:o,sy:1.3,sz:.28,ry:c,rz:l}),u<3)for(let e=0;e<2;e++)r(i+Math.cos(c)*(e?.3:-.28)*s,a+.62*s,o-Math.sin(c)*(e?.3:-.28)*s,s*.84,c+(n()-.5)*1.4,(e?-1:1)*.4,u+1);else for(let n=0;n<2;n++)t.dazu(P(.07,6,4),e(n?`#e2542f`:`#f0a92f`,.5),{x:i+(n?.12:-.1),y:a+.82*s,z:o})};return r(0,0,0,1.1,.3,0,0),r(.5,0,.25,.9,1.4,.2,1),t}function l3(){let t=new D;for(let e=0;e<7;e++)t.dazu(new pn(.62,1),U([`#4f8a3a`,`#5f9a44`][e%2],.95),{x:Math.sin(e*2.4)*.5*(e%3),y:.55+e%3*.3,z:Math.cos(e*2.4)*.5*(e%3),sy:.8});for(let n=0;n<46;n++){let r=n*2.4,i=.35+n/46*1.15,a=1.2*Math.sqrt(Math.max(.05,1-((i-.7)/.95)**2));t.dazu(new Ti(.13,5),e([`#e0308a`,`#f04aa0`,`#c8207a`][n%3],.7),{x:Math.sin(r)*a,y:i,z:Math.cos(r)*a,ry:r,rx:-.4})}return t}function u3(t){let n=new D;n.dazu(P(1,16,8),e(`#ffffff`,.4),{y:.25,sx:.9,sy:.5,sz:2.7}).dazu(P(1,16,8),e(t,.4),{y:.05,sx:.88,sy:.4,sz:2.65}).dazu(Q(1.4,.1,4,.03,1),B(`#c98f56`),{y:.62}).dazu(H(.06,.08,6.6,7),B(`#e2c08a`),{y:3.8,z:.4});for(let[e,r,i,a]of[[.25,-2.2,5.6,`#fffaf0`],[.55,2.4,4.7,t]])for(let t of[0,1]){let o=new rn,s=[0,1.2,e,.35,1.2,r,.06,1.2+i,e];o.setAttribute(`position`,new E(t?[...s.slice(0,3),...s.slice(6),...s.slice(3,6)]:s,3)),o.computeVertexNormals(),n.dazu(o,U(a,.9))}return n}function d3(t){let n=new D,r=[e3,`#e2503c`,`#f2b632`][t%3];n.dazu(H(.04,.04,2.3,6),B(`#e2c08a`),{y:1.1});for(let t=0;t<10;t++)n.dazu(new _e(1.35,.55,2,1,!0,t/10*w4*2,w4/5),e(t%2?`#fffaf0`:r,.8),{y:2.3});n.dazu(Q(.65,.1,1.7,.03,1),e(f3(t),.8),{x:1.1,y:.3}).dazu(Q(.65,.1,.8,.03,1),e(f3(t),.8),{x:1.1,y:.55,z:-1,rx:.75});for(let e of[-.6,.6])n.dazu(Q(.6,.26,.07,.01,1),B(`#c98f56`),{x:1.1,y:.13,z:e});return n}var f3=e=>[`#fff3d8`,`#8fd0e0`,`#ffd98a`][e%3];function p3(){let t=new D;t.dazu(Q(4.6,.1,1,.03,1),B(`#d2a066`),{y:.72}).dazu(Q(4.62,.03,.6,.01,1),e(`#ffffff`,.9),{y:.785});for(let e of[-1.9,1.9])for(let n of[-.35,.35])t.dazu(Q(.1,.7,.1,.02,1),B(`#a9703f`),{x:e,z:n,y:.35});for(let n=0;n<6;n++){let r=-1.9+n*.76;t.dazu(M([[.18,0],[.26,.05],[.2,.18],[.16,.16]],12),n%2?e(`#e2503c`,.3):e(e3,.3),{x:r,y:.8});for(let e=0;e<7;e++)t.dazu(P(.055,6,4),U([`#a5653c`,`#c98a4a`,`#8a4f2c`][e%3]),{x:r+Math.sin(e*.9)*.1*!!e,z:Math.cos(e*.9)*.1*!!e,y:.99+(e?0:.04)})}return t}function m3(e){let t=new D,n=new a;n.moveTo(-e-1.8,-.5),n.lineTo(-e-1.8,8),n.lineTo(e+1.8,8),n.lineTo(e+1.8,-.5),n.lineTo(e,-.5),n.lineTo(e,2.8000000000000003),n.absellipse(0,2.8000000000000003,e,3.6,0,w4,!1),n.lineTo(-e,-.5),n.closePath(),t.dazu(new dt(n,{depth:1.8,bevelEnabled:!1,curveSegments:16}).translate(0,0,-.9),T4),t.dazu(Q(e*2+4.2,.35,2.3,.05,1),U(`#d9a24a`),{y:8.100000000000001});for(let n=0;n<16;n++)t.dazu(H(.22,.26,2.5,6),U(E4[n%3]),{x:-e-1.7+(n+.5)*(e*2+3.4)/16,y:8.350000000000001,rx:w4/2});t.dazu(Q(1.8,1.9,1.1,.05,1),T4,{y:9.5}).dazu(H(.5,.5,1.14,12),U(`#6a4a30`),{y:9.600000000000001,rx:w4/2}).dazu(M([[.05,.6],[.25,.5],[.32,.1],[.45,0]],12),T(`#b98a3a`),{y:9.25,z:.5}).dazu(Q(2.2,.25,1.5,.04,1),U(E4[0]),{y:10.55});for(let n of[-1,1])for(let r of[-1,1])for(let i=0;i<5;i++)n3(t,r*(e+.9),1.2+i*.85,n*1.02,i,1.1);return t}function h3(e){let t=e.gelaende,n=e.guete===`niedrig`?110:170,r=[],i=[],a=[];for(let e=0;e<=n;e++)for(let o=0;o<=n;o++){let s=-420+1040*o/n,c=-620+1040*e/n;r.push(s,0,c);let l=fy.land(s,c);if(i.push(l>60?9:l<-60?-12:t.hoehe(s,c)),o&&e){let t=(e-1)*(n+1)+o-1,r=t+n+1;[t,t+1,r,r+1].some(e=>i[e]<2.5)&&a.push(t,r,t+1,t+1,r,r+1)}}let o=new rn;o.setAttribute(`position`,new E(r,3)),o.setAttribute(`tief`,new E(i,1)),o.setIndex(a);let s=new cr({fog:!0,uniforms:{t:e.wind,uS:{value:e.sonnenRichtung},...O.clone(q.fog)},vertexShader:`attribute float tief; varying float d; varying vec3 w;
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
      }`});e.gruppe.add(new bt(o,s));let c=new bt(new sr(4e3,4e3).rotateX(-w4/2),new xi({color:`#2f86ac`}));c.position.y=-6,e.gruppe.add(c)}function g3(e,t){let n=e.strecke,r=n.laenge,o=.742*r,s=.804*r,c=Math.round((s-o)/1.5),l=[],u=[],d=e=>new x(e),f=t=>{let n=e.rand(t)+.35,r=[[n,-.6],[n,2.4]];for(let e=1;e<14;e++){let t=e/14*w4;r.push([Math.cos(t)*n,2.4+Math.sin(t)*4.1])}return r.push([-n,2.4],[-n,-.6]),r},p=(e,[t,r])=>{let i=n.punkt(e,t);return[i.x,n.punkt(e,0).y+r,i.z]};for(let e=0;e<c;e++){let t=o+(s-o)*e/c,n=o+(s-o)*(e+1)/c,r=f(t),i=f(n);for(let a=0;a<r.length-1;a++){let o=[p(t,r[a]),p(n,i[a]),p(n,i[a+1]),p(t,r[a+1])],s=d(a===0||a===r.length-2?(e+a)%2?`#e9dcc0`:`#d8c8a6`:[`#a99a80`,`#b8a88c`,`#988a72`,`#c0b092`][Math.floor(e4(e*17+a*3)*4)]).multiplyScalar(a>3&&a<r.length-5?.82:1);for(let e of[0,1,2,0,2,3])l.push(...o[e]),u.push(s.r,s.g,s.b)}}let m=new rn;m.setAttribute(`position`,new E(l,3)),m.setAttribute(`color`,new E(u,3)),m.computeVertexNormals();let h=new bt(m,new ta({vertexColors:!0,side:2,roughness:.95}));h.castShadow=h.receiveShadow=!0,e.gruppe.add(h);let g=new D;for(let t=o+3;t<s-2;t+=5.5)for(let r of[-1,1]){let i=n.punkt(t,r*(e.rand(t)-.05)),a=n.punkt(t,0).y+3.3;g.dazu(Q(.3,.42,.42,.06,1),U(`#3a352f`),{x:i.x,y:a,z:i.z,ry:i.w})}e.gruppe.add(g.netz());let _=[];for(let t=o+3;t<s-2;t+=5.5)for(let r of[-1,1]){let i=n.punkt(t,r*(e.rand(t)-.24));_.push(i.x,n.punkt(t,0).y+3.3,i.z)}let v=document.createElement(`canvas`);v.width=v.height=64;let y=v.getContext(`2d`),b=y.createRadialGradient(32,32,0,32,32,32);b.addColorStop(0,`rgba(255,240,190,1)`),b.addColorStop(.25,`rgba(255,205,110,.75)`),b.addColorStop(1,`rgba(255,160,60,0)`),y.fillStyle=b,y.fillRect(0,0,64,64);let S=new rn;S.setAttribute(`position`,new E(_,3)),e.gruppe.add(new i(S,new rr({map:new rt(v),size:2.6,transparent:!0,depthWrite:!1,blending:2})));for(let[t,r]of[[o,-1],[s,1]]){let i=e.rand(t)+.35,o=new D,s=i+5.5,c=9.6,l=new a;l.moveTo(-s,-1.5),l.lineTo(-s,8),l.lineTo(-i,c),l.lineTo(i,c),l.lineTo(s,8),l.lineTo(s,-1.5),l.lineTo(i,-1.5),l.lineTo(i,2.4),l.absellipse(0,2.4,i,4.1,0,w4,!1),l.lineTo(-i,-1.5),l.closePath(),o.dazu(new dt(l,{depth:1.1,bevelEnabled:!1,curveSegments:18}).translate(0,0,-.55),U(`#d9c8a4`,.95));for(let e=0;e<=16;e++){let t=e/16*w4;o.dazu(Q(.95,.72,1.4,.05,1),U([`#efe2c4`,`#e2d2ae`][e%2],.92),{x:Math.cos(t)*(i+.42),y:2.4+Math.sin(t)*4.5,rz:t})}o.dazu(Q(1.1,1.3,1.6,.06,1),U(`#f6ead0`),{y:7.1});for(let e of[-1,1])for(let t=0;t<6;t++)o.dazu(Q(1.05,.52,1.35,.05,1),U([`#e2d2ae`,`#efe2c4`][t%2],.92),{x:e*(i+.45),y:-.6+t*.55});for(let e=0;e<44;e++){let t=(e4(e)*2-1)*(s-.6),n=e4(e+60)*7.199999999999999;Math.abs(t)<i+1.2&&n<7.6||o.dazu(Q(.7+e4(e+9)*.5,.42,1.2,.05,1),U([`#cdb98f`,`#e2d2ae`,`#c0ac84`][e%3],.95),{x:t,y:n})}for(let e=0;e<26;e++)o.dazu(new pn(.4+e4(e+3)*.4,0),U(e%4?`#5f8f3a`:`#e0409a`,.95),{x:(e4(e+21)*2-1)*s,y:9.1-e4(e+5)*1.3,z:r*.5});let u=n.punkt(t,0),d=o.netz();d.position.set(u.x,u.y,u.z),d.rotation.y=u.w,e.gruppe.add(d)}let C=[],w=[],T=[],ee=Math.round((s-o)/3);for(let t=0;t<=ee;t++){let r=o+.2+(s-o-.4)*t/ee,i=e.rand(r)+7;for(let e=0;e<=11;e++){let a=e/11*2-1,o=n.punkt(r,a*i),s=n.punkt(r,0).y;if(C.push(o.x,s+7.4+2.4*(1-a*a)*Math.min(1,t/3,(ee-t)/3)+1.3*cy(o.x*.15,o.z*.15)-.8*Math.abs(a)**4,o.z),w.push(99,0,1,0),t&&e){let n=(t-1)*12+e-1,r=n+11+1;T.push(n,n+1,r,n+1,r+1,r)}}}let O=new rn;O.setAttribute(`position`,new E(C,3)),O.setAttribute(`bahn`,new E(w,4)),O.setAttribute(`extra`,new sa(new Float32Array(C.length/3*2),2)),O.setIndex(T),O.computeVertexNormals(),O.attributes.normal.getY(40)<0&&(O.setIndex(T.map((e,t)=>T[t-t%3+[0,2,1][t%3]])),O.computeVertexNormals());let k=new bt(O,t);k.castShadow=k.receiveShadow=!0,e.gruppe.add(k)}async function _3(e,t,n){let r=e.strecke,i=r.laenge,a=e.gelaende,o=e.rnd,s={},c=e=>s[e]??=[];h3(e),g3(e,n),t4(e,c(`empfang`),.016*i,-1,1.8,4.6,{versuche:14}),t4(e,c(`empfang2`),.968*i,-1,2,5,{versuche:14}),t4(e,c(`gaeste`),.05*i,-1,2,4.8,{versuche:14});for(let t of[.988,.03])t4(e,c(`pergola`),t*i,-1,1.6,2.2,{versuche:5});for(let[t,n]of[[.998,-1],[.955,-1],[.99,1],[.012,1]])t4(e,c(`fahne`),t*i,n,.7,.7,{versuche:4});for(let t of[.962,.978,.022,.04])t4(e,c(`tafel`),t*i,t>.5?1:-1,.8,2,{versuche:4});for(let[t,n]of[[.068,1],[.1,1],[.18,1],[.3,-1],[.6,1],[.66,-1]])t4(e,c(`bank`),t*i,n,.7,1.4,{versuche:4});{let t=.645*i;e.einzel(m3(e.rand(t)+.4),t,0);for(let n of[-1,1]){let i=r.punkt(t,n*(e.rand(t)+1.4));e.belege(i.x,i.z,1.6)}}t4(e,c(`kirche`),.61*i,1,2.5,6,{versuche:8,dreh:.1});{let t=r.punkt(.835*i,e.rand(.835*i)+9);a.nah(t.x,t.z).d>4&&e.einzel(a3(),.835*i,e.rand(.835*i)+9,0,{y:Math.max(1.5,a.hoehe(t.x,t.z)-.3),r:5})}{let t=.5*i,n=e.rand(t)+17,r=e.einzel(c2(),t,-n,0,{r:7});r.rotation.y+=w4-.5;let a=l2().netz();a.position.set(0,8.3,2.6),r.add(a),e.dreher.push({o:a,tempo:.7})}let l=r.plan.abschnitte.find(e=>e.art===`dorfweiss`);for(let t=l.von*i;t<l.bis*i;t+=2.1)for(let n of[1,-1])t4(e,c(`haus`+Math.floor(o()*4)),t,n,.5+o()*.4,3.3,{eben:!0,dreh:(o()-.5)*.1,weg:.1});for(let t=0;t<90;t++)t4(e,c(`haus`+Math.floor(o()*4)),(l.von+o()*(l.bis-l.von))*i,o()<.5?1:-1,7+o()*30,3.8,{s:1+o()*.25,dreh:(o()-.5)*1.2,weg:1});for(let t=0;t<26;t++)t4(e,c(`haus`+Math.floor(o()*4)),o()*i,o()<.5?1:-1,22+o()*60,4,{dreh:(o()-.5)*2,weg:2});t(.6);let u=r.plan.abschnitte.find(e=>e.art===`oliven`),d=()=>new x().setHSL(.17+o()*.05,.3,.78+o()*.14);for(let t=u.von*i+4;t<u.bis*i;t+=6.4)for(let n of[1,-1])for(let r=0;r<6;r++)t4(e,c(`olive`),t,n,1+r*6.2,1.7,{s:.95+o()*.35,dreh:o()*6,farbe:d(),weg:.6});for(let t=0;t<i;t+=2.6)for(let n of[1,-1]){let i=r.abschnitt(t),s=o(),l=.5+o()*o()*22;if(i===`dorfweiss`||i===`tunnel`)continue;let u=r.punkt(t,n*(e.rand(t)+l+1));a.hoehe(u.x,u.z)<1.4||(s<.12?t4(e,c(`pinie`),t,n,l+1,1.5,{s:.8+o()*.5,dreh:o()*6,tief:.1}):s<.2?t4(e,c(`zypresse`),t,n,l,1,{s:.8+o()*.6,dreh:o()*6}):s<.36?t4(e,c(`agave`),t,n,l*.5,.8,{s:.8+o()*.8,dreh:o()*6}):s<.46?t4(e,c(`kaktus`),t,n,l*.6,.9,{s:.8+o()*.8,dreh:o()*6}):s<.6?t4(e,c(`bluete`),t,n,l*.4+.4,1,{s:.7+o()*.6,dreh:o()*6}):s<.7?t4(e,c(`fels`),t,n,l*.8+.5,1.2,{s:.5+o()*.9,dreh:o()*6,tief:.3,farbe:new x(`#fff1d8`)}):s<.8?t4(e,c(`lavendel`),t,n,l*.3,.6,{s:.9+o()*.6,dreh:o()*6}):s<.86&&i!==`klippe`&&t4(e,c(`olive`),t,n,l+1,1.6,{s:.9+o()*.3,dreh:o()*6,farbe:d()}))}let f=r.haupt;for(let t=0;t<900;t++){let t=Math.floor(o()*f.n),n=o()*w4*2,r=20+o()*120,i=f.x[t]+Math.sin(n)*r,s=f.z[t]+Math.cos(n)*r;if(fy.land(i,s)<22||cy(i*.02+8,s*.02)<.45||!e.frei(i,s,1.8,4))continue;e.belege(i,s,1.8);let l=o()<.45?`pinie`:o()<.6?`olive`:`zypresse`;c(l).push({m:g8(i,a.hoehe(i,s,!0)-.15,s,o()*6,.85+o()*.6),farbe:l===`olive`?d():void 0})}for(let t=0;t<500;t++){let n=-160+o()*260,r=-250+o()*440,i=a.hoehe(n,r),s=a.nah(n,r).d;i>.5&&i<2.2&&s>3&&t%3==0&&e.frei(n,r,1.8,1)?(e.belege(n,r,1.8),c(t%4?`schirm`+t%3:`boot`).push({m:g8(n,i-.05,r,o()*6,t%4?1:1.3)})):i<-.6&&i>-3&&c(`riff`).length<46&&c(`riff`).push({m:g8(n,-.9,r,o()*6,.5+o()*.9),farbe:new x(`#e6d9c0`)})}let p=[];for(let t=0;t<9;t++){let n=u3([`#1f6fc0`,`#e2503c`,`#f2b632`,`#2aa198`][t%4]).netz(),r=-60+t*22;n.position.set(66+e4(t)*90,0,r),t>5&&n.position.set(-60+(t-6)*60+30,0,-262-e4(t)*40),n.rotation.y=e4(t+4)*6,n.scale.setScalar(1.2+e4(t+8)*.8),e.gruppe.add(n),p.push(n)}e.bewegt.push((e,t)=>p.forEach((e,n)=>{e.position.y=-.1+Math.sin(t*.9+n)*.16,e.rotation.z=Math.sin(t*.7+n*2)*.06,e.rotation.x=Math.sin(t*.8+n)*.04}));for(let t of[`zentrum`,`serpentinen`,`oliven`,`dorfweiss`,`klippe`])e.streue(t,3,[.4,.8],.5,e=>c(`weg`).push({m:g8(e.x,e.y,e.z,e.w)}));e.streue(`dorfweiss`,16,[.15,.5],.4,e=>c(`kuebel`).push({m:g8(e.x,e.y,e.z,o()*6)})),e.streue(`zentrum`,18,[.3,1.2],.45,e=>c(`kuebel`).push({m:g8(e.x,e.y,e.z,o()*6)}));for(let t of[`dorfweiss`,`zentrum`])e.streue(t,7,[.2,.5],.35,e=>c(`laterne`).push({m:g8(e.x,e.y,e.z,e.w)}));for(let t of r.abgrund)for(let n of[.3,.7]){let i=t.von+(t.bis-t.von)*n,a=r.mische(r.haupt,r.haupt.halb,i);e.einzel(x2(),i,a+3.5,0,{y:r.punkt(i,a+1).y-.38})}t(.8);for(let t=0;t<4;t++)e.bauSchar(()=>r3(t),s[`haus`+t]??[],260,!0,26);for(let t=0;t<3;t++)e.bauSchar(d3(t),s[`schirm`+t]??[],130);e.bauSchar(i3,c(`kirche`),420,!0,60),e.bauSchar(()=>o3(1),c(`pinie`),260,!0,24),e.bauSchar(s3,c(`agave`),75,!0,16),e.bauSchar(c3,c(`kaktus`),80,!0,16),e.bauSchar(l3,c(`bluete`),90,!0,18),e.bauSchar(p3,c(`tafel`),80,!0,18),e.bauSchar(w2(),c(`boot`),130),e.bauSchar(d2(e3),c(`weg`),90),e.bauSchar(g2,c(`kuebel`),80,!0,18),e.bauSchar(_2,c(`laterne`),110),await Promise.all([n4(e,`empfang`,c(`empfang`),260),n4(e,`empfang_2`,c(`empfang2`),260),n4(e,`gaestehaus`,c(`gaeste`),260),n4(e,`pergola`,c(`pergola`),120),n4(e,`fahne`,c(`fahne`),160),n4(e,`azulejobank`,c(`bank`),90),n4(e,`zypresse`,c(`zypresse`),260,{fern:`zypresse_fern`,fernAb:26}),n4(e,`olivenbaum`,c(`olive`),230,{fern:`olivenbaum_fern`,fernAb:24}),n4(e,`fels_gruppe`,c(`fels`),130,{fern:`fels_gruppe_fern`,fernAb:18}),n4(e,`fels_gross`,c(`riff`),200,{fern:`fels_gross_fern`,fernAb:26}),n4(e,`lavendel`,c(`lavendel`),50,{schatten:!1})])}var v3=Math.PI;function y3(e,t,n,r,i,a){let o=[],s=(o,s)=>{let c=o/(i*2)*v3*2+a;if(!s)return[Math.sin(c)*e,t,Math.cos(c)*e];let l=o%2?.7:1,u=.88+.24*e4(a*9+o%(i*2));return[Math.sin(c)*n*l*u,r-(o%2?0:.14*n)*u,Math.cos(c)*n*l*u]};for(let e=0;e<i*2;e++){let t=s(e,!1),n=s(e+1,!1),r=s(e,!0),i=s(e+1,!0);o.push(...t,...r,...n,...n,...r,...i)}let c=new rn;return c.setAttribute(`position`,new E(o,3)),c.computeVertexNormals(),c}function b3(e,t=.09){let n=new D,r=ni(),i=r>.6?8:4,a=r>.6?8:5,o=11*t;n.dazu(H(.06,.3,11*.96,7),B(`#5d412a`),{y:11*.48});for(let t=0;t<i;t++){let r=t/i,s=(11-o)/i,c=o+t*s,l=2.35*(1-r)**.82+.3;n.dazu(y3(.04,c+s*1.75,l*.62,c+s*.42,a,e+t*1.7),U([`#2c5a33`,`#2f6338`,`#275230`][t%3],.95)).dazu(y3(l*.6,c+s*.45,l,c-s*.1,a,e+t*1.7),U([`#4b8a45`,`#437f43`,`#56964a`][(t+1)%3],.95))}return n}function x3(e){let t=new D,n=ni();if(t.dazu(H(.07,.17,6.4,7),U(`#f1ece0`,.85),{y:3.1,rz:.03}),n>.6)for(let n=0;n<9;n++)t.dazu(Q(.2,.06+e4(n+e)*.08,.2,.005,1),U(`#3a352f`),{y:.5+n*.58,x:-n*.017,ry:n*2.1,sx:1.45-n*.08,sz:.7});for(let r=0;r<7;r++){let i=r*2.4+e,a=3.7+r*.52,o=1.25-Math.abs(r-2.5)*.14;t.dazu(new pn(o,+(n>.6)),U([`#a9c44a`,`#c3cf54`,`#8fb344`][r%3],.95),{x:Math.sin(i)*.75,z:Math.cos(i)*.75,y:a,sy:.72,rx:i,ry:i*2})}return t}function S3(){let e=new D;for(let t=0;t<8;t++){let n=t/8*v3*2+e4(t),r=.75+e4(t+4)*.35,i=[],a=(e,t)=>{let i=r*e,a=Math.sin(e*2.5)*.42*r+.03,o=.17*Math.sin(Math.min(1,e*1.25+.12)*v3)*t;return[Math.sin(n)*i+Math.cos(n)*o,a-Math.abs(o)*.35,Math.cos(n)*i-Math.sin(n)*o]};for(let e=0;e<4;e++)for(let t of[-1,1]){let n=[a(e/4,0),a((e+1)/4,0),a((e+1)/4,t),a(e/4,t)];for(let e of t>0?[0,1,2,0,2,3]:[0,2,1,0,3,2])i.push(...n[e])}let o=new rn;o.setAttribute(`position`,new E(i,3)),o.computeVertexNormals(),e.dazu(o,U([`#5f9a35`,`#79b04a`,`#4c8530`][t%3],.9))}return e}function C3(){let e=new D().dazu(H(.36,.5,.55,10),B(`#6b4a2c`),{y:.22}).dazu(H(.35,.35,.03,10),B(`#dcb882`),{y:.51});for(let t of[.12,.22,.3])e.dazu(G(t,.008,14),U(`#a57a48`),{y:.527,rx:v3/2});for(let t=0;t<5;t++)e.dazu(P(.16,7,4),U(`#6f9438`,.95),{x:Math.sin(t*1.9)*.4,z:Math.cos(t*1.9)*.4,y:.12+e4(t)*.2,sy:.6});return e}function w3(){let e=new D().dazu(H(.36,.44,4.2,9),B(`#6a4c30`),{y:.36,rz:v3/2}).dazu(H(.33,.33,.04,9),B(`#d6b07a`),{x:2.12,y:.36,rz:v3/2}).dazu(K([.7,.5,0],[1.1,1.2,.35],.08,5),B(`#6a4c30`));for(let t=0;t<9;t++)e.dazu(P(.3,7,4),U(t%2?`#6d9636`:`#82a848`,.95),{x:-1.9+t*.45,y:.68,z:(e4(t)-.5)*.25,sy:.32,sx:1.2});for(let t=0;t<6;t++)e.dazu(P(.11,7,4),U(`#e2b26a`),{x:-1.4+t*.36,y:.4+t%3*.1,z:.42,sy:.4});return e}function T3(){let t=new D;for(let[n,r]of[`#e9b73a`,`#5aa0c8`,`#e07a4a`].entries()){let i=(n-1)*.95;t.dazu(Q(.72,.4,.62,.03,1),e(r,.6),{x:i,y:.55}).dazu(Q(.72,.34,.62,.03,1),e(`#f6ecd4`,.6),{x:i,y:.94}).dazu(Q(.84,.08,.74,.02,1),U(`#8d8f92`,.5),{x:i,y:1.15}).dazu(Q(.4,.05,.02,.004,1),U(`#2a241e`),{x:i,y:.42,z:.32})}t.dazu(Q(3,.12,.6,.02,1),B(`#8d5e35`),{y:.3});for(let e of[-1.3,1.3])t.dazu(Q(.14,.3,.5,.02,1),B(`#6b4326`),{x:e,y:.13});return t}function E3(){let e=new D;for(let t of[-.6,.6])for(let n of[-1,1])e.dazu(K([t,0,n*.45],[t,1.05,-n*.3],.06,5),B(`#9a6b3e`));e.dazu(K([-.7,.4,0],[.7,.4,0],.05,5),B(`#9a6b3e`)).dazu(H(.2,.22,2.4,9),B(`#7a5431`),{y:.9,rz:v3/2}).dazu(H(.2,.2,.03,9),B(`#dcb882`),{x:1.21,y:.9,rz:v3/2});for(let t=0;t<7;t++)e.dazu(H(.16,.16,.42,8),B(t%2?`#8d6238`:`#a5764a`),{x:1.4+e4(t)*.9,z:e4(t+3)*1.4-.7,y:.16,rx:t%2?v3/2:0,ry:t});return e}function e6(t,n,r){let i=new D,a=Math.round(r/.36);for(let e=0;e<a;e++){let r=.18+e*.36,a=B([`#8d6238`,`#9c6e42`,`#7f5631`][e%3]);for(let e of[-1,1])i.dazu(K([-t/2-.35,r,e*n/2],[t/2+.35,r,e*n/2],.2,7),a).dazu(K([e*t/2,r+.17,-n/2-.35],[e*t/2,r+.17,n/2+.35],.2,7),a)}let o=r+t*.36,s=Math.atan2(o-r,t/2+.6),c=Math.hypot(o-r,t/2+.6)+.35;for(let e of[-1,1])for(let a=0;a<5;a++){let l=(a+.5)/5;i.dazu(Q(c/5+.09,.16,n+1.5,.03,1),U([`#6f8f3c`,`#5f7f38`,`#7f9c48`][a%3],.95),{x:e*(t/2+.6)*(1-l),y:r+.05+(o-r)*l,rz:-e*s})}for(let e of[-1,1])for(let a=0;a<5;a++){let s=t*(1-a/5);i.dazu(Q(s,(o-r)/5,.22,.02,1),B(`#9c6e42`),{y:r+(a+.4)*(o-r)/5,z:e*n/2})}i.dazu(Q(1.1,2,.12,.03,1),B(`#5d3a22`),{x:-t*.18,y:1.05,z:n/2+.22}).dazu(P(.06),U(`#d8b04a`,.4),{x:-t*.18+.4,y:1.05,z:n/2+.32}),i.dazu(Q(1.15,.95,.1,.03,1),U(`#fff2c0`,.3),{x:t*.24,y:1.5,z:n/2+.2});for(let r of[-1,1])i.dazu(Q(.4,1.05,.08,.02,1),e(`#3f8f7a`,.6),{x:t*.24+r*.82,y:1.5,z:n/2+.24});for(let[e,r]of[[1.2,.07],[.07,.95]])i.dazu(Q(e,r,.06,.01,1),B(`#efe0c0`),{x:t*.24,y:1.5,z:n/2+.27});i.dazu(Q(1.4,.24,.3,.03,1),B(`#7a5431`),{x:t*.24,y:.88,z:n/2+.34});for(let e=0;e<6;e++)i.dazu(P(.11,7,5),U([`#e8503c`,`#ffd23c`,`#f4f0ff`][e%3]),{x:t*.24-.5+e*.2,y:1.06,z:n/2+.36});return i.dazu(Q(.75,2,.75,.04,1),U(`#a49a8c`,.95),{x:t*.27,y:o-.1,z:-n*.18}).dazu(Q(.9,.16,.9,.03,1),U(`#857a6c`),{x:t*.27,y:o+.92,z:-n*.18}),i}function t6(){let e=new D,t=1.9;for(let n of[-.4,.4]){e.dazu(G(t,.1,26),B(`#7a5431`),{x:n,ry:v3/2}).dazu(G(t*.72,.06,22),B(`#8d6238`),{x:n,ry:v3/2});for(let r=0;r<4;r++)e.dazu(Q(.1,t*2,.14,.02,1),B(`#6b4326`),{x:n,rx:r/4*v3})}for(let t=0;t<14;t++){let n=t/14*v3*2;e.dazu(Q(.95,.05,.55,.01,1),B(`#a5764a`),{y:Math.cos(n)*1.7999999999999998,z:Math.sin(n)*1.7999999999999998,rx:n+v3/2})}return e.dazu(H(.17,.17,1.5,9),B(`#5d412a`),{rz:v3/2}),e}function n6(e){let t=new D,n=6.6,r=e=>n-4*e*(1-e)*.8;for(let r of[-1,1]){let i=r*(e+1.5);t.dazu(H(.75,1.15,13,12),B(`#6a4c32`),{x:i,y:6});for(let e=0;e<6;e++){let n=e*1.05;t.dazu(K([i+Math.sin(n)*.7,1.1,Math.cos(n)*.7],[i+Math.sin(n)*1.9,-.4,Math.cos(n)*1.9],.26,6),B(`#5f432b`)),t.dazu(K([i,9.5+e*.4,0],[i+Math.sin(n)*3.6,12.4+e%3,Math.cos(n)*3.6],.2,5),B(`#6a4c32`))}for(let e=0;e<11;e++){let n=e*2.4,a=1.2+e%4*1.1;t.dazu(new pn(1.75+e4(e+r)*.7,+(ni()>.6)),U([`#6d9a3a`,`#86ad44`,`#5a8a36`,`#a3b84a`][e%4],.95),{x:i+Math.sin(n)*a,y:12.6+e%5*.85,z:Math.cos(n)*a,sy:.72,ry:n})}for(let e=0;e<12;e++){let r=e/12*v3*2;t.dazu(Q(1.35,.1,1.5,.02,1),B(e%2?`#a5764a`:`#8d6238`),{x:i+Math.sin(r)*1.5,z:Math.cos(r)*1.5,y:6.5,ry:r}),t.dazu(K([i+Math.sin(r)*2.15,n,Math.cos(r)*2.15],[i+Math.sin(r)*2.15,7.6,Math.cos(r)*2.15],.05,4),B(`#7a5431`))}t.dazu(G(2.15,.05,20),U(`#d9c393`),{x:i,y:7.6,rx:v3/2}),t.dazu(Q(1.5,1.5,1.7,.04,1),B(`#b0804e`),{x:i+r*1.15,y:7.35}).dazu(Q(.5,.5,.06,.02,1),U(`#ffe9a8`,.2),{x:i+r*1.15,y:7.5,z:-.88});for(let e of[-1,1])t.dazu(Q(1.9,.1,1.3,.02,1),U(`#b5583a`,.9),{x:i+r*1.15,y:8.45,z:e*.52,rx:e*.62});t.dazu(K([i-r*.6,0,-1.4],[i-r*.4,n,-1.5],.03,4),U(`#d9c393`)).dazu(K([i-+r,0,-1.4],[i-r*.8,n,-1.5],.03,4),U(`#d9c393`));for(let e=1;e<14;e++)t.dazu(Q(.5,.05,.07,.01,1),B(`#a5764a`),{x:i-r*(.8-e*.012),y:e*.47,z:-1.42-e*.007});t.dazu(H(.16,.2,.36,8),U(`#ffd98a`,.1),{x:i-r*1.9,y:5.85,z:-1.1}).dazu(K([i-r*1.9,6,-1.1],[i-r*1.9,n,-1.1],.02,3),U(`#33302c`))}let i=e+.1;for(let e of[-1,1])for(let n=0;n<12;n++){let a=n/12,o=(n+1)/12;t.dazu(K([(a*2-1)*i,r(a),e*.7],[(o*2-1)*i,r(o),e*.7],.04,4),U(`#d9c393`)).dazu(K([(a*2-1)*i,r(a)+1,e*.75],[(o*2-1)*i,r(o)+1,e*.75],.035,4),U(`#d9c393`)).dazu(K([(a*2-1)*i,r(a),e*.7],[(a*2-1)*i,r(a)+1,e*.75],.02,3),U(`#c7ad78`))}for(let e=0;e<38;e++)if(e%13!=8){let n=(e+.5)/38;t.dazu(Q(.4,.06,1.5,.01,1),B([`#a5764a`,`#8d6238`,`#b98a56`][e%3]),{x:(n*2-1)*i,y:r(n),rx:(e%5-2)*.025})}return t}function r6(){let e=new D;for(let t of[-.8,.8])for(let n of[-.8,.8])e.dazu(K([t*1.5,0,n*1.5],[t,3.6,n],.1,6),B(`#7a5431`));e.dazu(Q(2.1,.12,2.1,.02,1),B(`#a5764a`),{y:3.6});for(let[t,n,r]of[[0,1,0],[0,-1,0],[1,0,1],[-1,0,1]])e.dazu(Q(2.1,.8,.08,.02,1),B(`#8d6238`),{x:t,z:n,y:4.05,ry:r*v3/2});for(let t of[-1,1])for(let n of[-1,1])e.dazu(Q(.1,1.7,.1,.02,1),B(`#6b4326`),{x:t,z:n,y:4.4});e.dazu(H(.05,1.9,.9,4),U(`#6f8f3c`,.95),{y:5.7,ry:v3/4}).dazu(new sr(.6,.6),U(`#fff`),{y:4.05,z:1.06},L.pfoteHell);for(let t=0;t<8;t++)e.dazu(Q(.6,.06,.08,.01,1),B(`#a5764a`),{y:.4+t*.42,z:1.35-t*.05});for(let t of[-.3,.3])e.dazu(K([t,0,1.4],[t,3.6,1],.04,5),B(`#8d6238`));return e}function i6(){let e=new D,t=ni()>.6?26:15;e.dazu(H(.05,.26,11,6),B(`#7d5a40`),{y:5.4});for(let n=0;n<t;n++){let r=n/t,i=n*2.4,a=1.9*(1-r)+.25;e.dazu(new pn(.75*(1-r*.6),0),U([`#a8c25a`,`#bccf6a`,`#94b34e`][n%3],.95),{x:Math.sin(i)*a*.75,y:2+r*9,z:Math.cos(i)*a*.75,sy:.42,sx:1.25,sz:1.25,ry:i})}return e}function a6(e,t){let n=e.strecke,r=n.laenge,i=.688*r,a=.812*r,o=.757*r,s=n.kruemmung(o)>0?-1:1,c=Math.round((a-i)/(e.guete===`niedrig`?2.4:1.3));for(let r of[1,-1]){let l=[],u=[];for(let t=0;t<=c;t++){let d=i+(a-i)*t/c,f=e.rand(d),p=r===s?Math.max(0,1-Math.abs(d-o)/6.5):0,m=Math.min(1,Math.min(t,c-t)/5),h=n.punkt(d,r*(f+9)),g=e.gelaende.hoehe(h.x,h.z),_=n.punkt(d,r*(f+1.4)).y-1.2;for(let i=0;i<=13;i++){let a=Math.min(1,i/12),o=sy(d*.16+r*40,a*5),s=sy(d*.42+r*9,a*11),c=1.5+(Math.floor(a*4+o)+((a*4+o)%1)**4)/5*2.6+(o-.3)*1.9+(s-.5)*1.1+Math.min(1,p*2)*4.4+(1-m)*3;c=Math.max(1.3,c),i===13&&(c=11);let h=n.punkt(d,r*(f+c)),v=i===13?e.gelaende.hoehe(h.x,h.z)-.8:_+(g+.6+2.4*sy(d*.2,r*5)-_)*a*(.25+.75*m);if(l.push(h.x,v,h.z),t&&i){let e=(t-1)*14+i-1,n=e+13+1;u.push(...r>0?[e,n,e+1,e+1,n,n+1]:[e,e+1,n,e+1,n+1,n])}}}let d=new rn;d.setAttribute(`position`,new E(l,3)),d.setIndex(u),d=d.toNonIndexed(),d.computeVertexNormals();let f=d.attributes.position.count,p=new Float32Array(f*4);for(let e=0;e<f;e++)p.set([99,0,1,0],e*4);d.setAttribute(`bahn`,new sa(p,4)),d.setAttribute(`extra`,new sa(new Float32Array(f*2),2));let m=new bt(d,t);m.castShadow=m.receiveShadow=!0,e.gruppe.add(m);for(let t=i;t<a;t+=3){let i=n.punkt(t,r*(e.rand(t)+5.2));e.belege(i.x,i.z,3.9)}}}async function o6(e,t,n){let r=e.strecke,i=r.laenge,a=e.gelaende,o=e.rnd;if(e.bach(),a6(e,n),a.bach&&r.plan.bach){let t=r.plan.bach.bei*i,n=a.bachOrt(e.rand(t)+9.5),o=a.bach.w,s=n.x+Math.sin(o)*5.4,c=n.z+Math.cos(o)*5.4,l=e6(5.4,5,3).netz();l.position.set(s,a.bach.y+1.1,c),l.rotation.y=o+v3/2,e.gruppe.add(l),e.belege(s,c,5);let u=t6().netz();u.position.set(n.x+Math.sin(o)*1.9,a.bach.y+1.35,n.z+Math.cos(o)*1.9),u.rotation.order=`YXZ`,u.rotation.y=o+v3/2,e.gruppe.add(u),e.dreher.push({o:u,tempo:.8,achse:`x`}),e.rauch.push(new F(s+1,a.bach.y+7.2,c))}{let t=.585*i;e.einzel(n6(e.rand(t)),t,0,0);for(let n of[-1,1]){let i=r.punkt(t,n*(e.rand(t)+1.8));e.belege(i.x,i.z,3)}}let s={},c=e=>s[e]??=[];for(let[t,n]of[[.965,1],[.048,-1],[.9,-1]])t4(e,c(`huette`),t*i,n,2.6,4,{versuche:8,dreh:.2*n});for(let t of c(`huette`))e.rauch.push(new F(1.45,6.1,-.9).applyMatrix4(t.m));for(let[t,n]of[[.105,1],[.35,-1],[.68,1],[.855,1]])t4(e,c(`hochsitz`),t*i,n,1.6,1.6,{versuche:5});e.streue(`lichtung`,5,[1,5],1.7,e=>c(`biene`).push({m:g8(e.x,e.y,e.z,e.w)})),e.streue(`schonung`,3,[1,3],1.7,e=>c(`biene`).push({m:g8(e.x,e.y,e.z,e.w)})),e.streue(`lichtung`,7,[.6,3],1.7,e=>c(`bock`).push({m:g8(e.x,e.y,e.z,e.w+.4)})),e.streue(`lichtung`,14,[.5,7],1.4,e=>c(`stapel`).push({m:g8(e.x,e.y,e.z,e.w,.95+o()*.3)}));for(let[t,n]of[[`senke`,10],[`hang`,6],[`hochwald`,16],[`klamm`,5],[`schonung`,6]])e.streue(t,n,[.7,6],1.5,e=>c(`stamm`).push({m:g8(e.x,e.y,e.z,o()*6,.8+o()*.5)}));for(let[t,n]of[[`lichtung`,16],[`hang`,6],[`hochwald`,9],[`schonung`,6]])e.streue(t,n,[.5,7],.6,e=>c(`stumpf`).push({m:g8(e.x,e.y,e.z,o()*6,.8+o()*.6)}));for(let t of[`lichtung`,`senke`,`hang`,`hochwald`,`klamm`,`schonung`])e.streue(t,3,[.4,.8],.5,e=>c(`weg`).push({m:g8(e.x,e.y,e.z,e.w)}));for(let[t,n]of[[`lichtung`,5],[`senke`,7],[`klamm`,5]])e.streue(t,n,[.35,.6],.35,e=>c(`laterne`).push({m:g8(e.x,e.y,e.z,e.w)}));let u=[[],[],[]],d=()=>new x().setHSL(.42+o()*.16,.5,.66+o()*.12);for(let t=0;t<i;t+=2.6)for(let n of[1,-1]){let i=r.abschnitt(t),a=i===`klamm`?.85:i===`hang`?.6:.1;if(o()>a)continue;let s=i===`klamm`?o()<.7?0:2:Math.floor(o()*3),c=i===`klamm`?.9+o()*1:.6+o()*.9;t4(e,u[s],t,n,.5+o()*(i===`klamm`?4:8),[2.1,1.4,1.9][s]*c,{s:c,dreh:o()*6,tief:.35*c,farbe:d()})}t(.6);let f=[[],[],[]],p=[],m=[],h=[],g=()=>new x().setHSL(.22+o()*.08,.3+o()*.3,.68+o()*.24),_=(t,n,i)=>{let a=r.abschnitt(t),s=o();if(!(a===`lichtung`&&i<9)){if(a===`schonung`&&s<.7)t4(e,p,t,n,i,.9,{s:.8+o()*.5,dreh:o()*6,farbe:g(),tief:.15});else if(a===`hochwald`&&s<.45||s<.16)t4(e,m,t,n,i,1.5,{s:1+o()*.6,dreh:o()*6,farbe:e.laubFarbe(),tief:.15});else if(s<.36||a===`hang`&&s<.5)t4(e,h,t,n,i,1.2,{s:.75+o()*.6,dreh:o()*6,farbe:new x().setHSL(.12+o()*.12,.45,.72+o()*.2),tief:.2});else{let r=a===`hochwald`?s<.85?2:1:Math.floor(o()*2);t4(e,f[r],t,n,i,r===2?.8:1.25,{s:.75+o()*.75,dreh:o()*6,farbe:g(),tief:.2})}}};for(let e=0;e<i;e+=2.4)for(let t of[1,-1])_(e+o()*2,t,.4+o()*2.4),o()<.85&&_(e+o()*2,t,3+o()*6),o()<.7&&_(e+o()*2,t,9+o()*14);let y=r.haupt;for(let t=0;t<1500;t++){let t=Math.floor(o()*y.n),n=o()*v3*2,r=26+o()*110,i=y.x[t]+Math.sin(n)*r,s=y.z[t]+Math.cos(n)*r;cy(i*.02+40,s*.02)<.36||!e.frei(i,s,1.4,6)||(e.belege(i,s,1.3),(o()<.2?m:o()<.22?h:f[Math.floor(o()*2)]).push({m:g8(i,a.hoehe(i,s,!0)-.25,s,o()*6,.9+o()*.8),farbe:g()}))}let b=_8(ut(),e.wind,.0045),S=e=>[{geo:e.geometrie(),mat:b}];f.forEach((t,n)=>{if(t.length){let r=()=>b3(n*2.3+.4,[.05,.12,.42][n]);e.schar(new e2(S(r()),t,{weit:230,fern:S(mi(.5,r)),fernAb:26}))}}),h.length&&e.schar(new e2(S(i6()),h,{weit:230,fern:S(mi(.5,i6)),fernAb:24})),p.length&&e.schar(new e2(S(x3(1)),p,{weit:170,fern:S(mi(.5,()=>x3(1))),fernAb:24}));{let[t,n,r]=(await Promise.all([`ku_laubbaum`,`ku_laubbaum_fern`,`ku_laubbaum_weit`].map(or))).map(e=>v(e)),i=(t,n)=>t.map(t=>({geo:t.geo,mat:_8(t.mat,e.wind,n,!1,!1,!0)})),a=new ta({vertexColors:!0,roughness:.95});e.schar(new e2(i(t,.01),m,{weit:230,fern:i(n,.008),fernAb:13,weiter:r.map(e=>({geo:y8(e.geo),mat:a})),weiterAb:40}))}t(.78);let C=[],w=[];for(let[t,n]of[[`senke`,300],[`hang`,120],[`hochwald`,240],[`klamm`,130],[`schonung`,220],[`lichtung`,60]])e.streue(t,e.guete===`niedrig`?n/2:n,[.2,9],.32,e=>C.push({m:g8(e.x,e.y,e.z,o()*6,.8+o()*.9),farbe:g()}));for(let[t,n]of[[`senke`,60],[`hochwald`,60],[`hang`,24],[`schonung`,30]])e.streue(t,n,[.3,5],.25,e=>w.push({m:g8(e.x,e.y,e.z,o()*6,.9+o()*1.1)}));e.schar(new e2([{geo:S3().geometrie(),mat:_8(ut(),e.wind,.04)}],C,{weit:60,schatten:!1,hoechst:420})),e.bauSchar(m2(),w,45,!1),e.bauSchar(w3,c(`stamm`),100),e.bauSchar(C3,c(`stumpf`),80),e.bauSchar(p2,c(`stapel`),110),e.bauSchar(E3,c(`bock`),90),e.bauSchar(T3,c(`biene`),90),e.bauSchar(d2(`#d9542f`),c(`weg`),90),e.bauSchar(_2,c(`laterne`),110),e.bauSchar(r6,c(`hochsitz`),160),e.bauSchar(()=>e6(5.6,5.4,2.9),c(`huette`),220,!0,40);for(let[t,n]of[`fels_gross`,`fels_flach`,`fels_gruppe`].entries())await n4(e,n,u[t],130,{fern:n+`_fern`,fernAb:20});{let t=[],n=new N().setFromUnitVectors(new F(0,1,0),e.sonnenRichtung.clone().normalize());for(let[e,a]of[[`hochwald`,26],[`senke`,12],[`schonung`,6]]){let s=r.plan.abschnitte.find(t=>t.art===e);for(let e=0;e<a;e++){let c=(s.von+(e+o())/a*(s.bis-s.von))*i,l=r.punkt(c,(o()-.5)*17);t.push(new yn().compose(new F(l.x,l.y-.5,l.z),n.clone().multiply(new N().setFromAxisAngle(new F(0,1,0),o()*v3)),new F(2+o()*3.4,17,1)))}}a4(e,new sr(1,1).translate(0,.5,0),t,`float a = smoothstep(0.0, 0.5, u.x) * smoothstep(1.0, 0.5, u.x) * smoothstep(0.0, 0.12, u.y) * smoothstep(1.0, 0.45, u.y); a *= 0.55 + 0.45 * n(vec2(u.x * 5.0 + nr, t * 0.25 + nr)); a *= smoothstep(1.5, 7.0, ab) * smoothstep(95.0, 40.0, ab); c = vec4(vec3(1.0, 0.90, 0.62) * a * 0.17, 1.0);`,{hell:!0})}{let t=r.plan.abschnitte.find(e=>e.art===`senke`),n=[];for(let e=0;e<90;e++){let a=(t.von+.01+e/90*(t.bis-t.von-.02))*i,s=r.punkt(a,(o()-.5)*38);n.push(g8(s.x,s.y+.35+o()*1.7,s.z,o()*6,9+o()*8))}a4(e,new sr(1,1).rotateX(-v3/2),n,`float d = length(u - 0.5) * 2.0; float a = smoothstep(1.0, 0.15, d) * (0.35 + 0.65 * n(w.xz * 0.22 + vec2(t * 0.22, nr))); a *= smoothstep(2.0, 9.0, ab); c = vec4(vec3(0.90, 0.94, 0.92), a * 0.62);`,{reihe:3}),e.nebelAn=e=>{let n=r.naechste(r.haupt,e.x,e.z).s/i;return 1-.45*hr.smoothstep(n,t.von-.01,t.von+.05)*(1-hr.smoothstep(n,t.bis-.05,t.bis+.01))}}{let t=.757*i,n=r.kruemmung(t)>0?-1:1,a=n*(e.rand(t)+5.2),o=r.punkt(t,a),s=new sr(3.4,11,6,12),c=s.attributes.position;for(let e=0;e<c.count;e++){let t=c.getY(e)/11+.5;c.setZ(e,(1-t)*(1-t)*1.6+.25*Math.cos(c.getX(e))),c.setX(e,c.getX(e)*(.75+.35*(1-t)))}a4(e,s,[g8(o.x,o.y+5.5-.6,o.z,o.w+(n>0?-v3/2:v3/2))],`float f = n(vec2(u.x * 9.0, u.y * 3.0 + t * 2.6)) * 0.6 + n(vec2(u.x * 21.0, u.y * 6.0 + t * 4.2)) * 0.4; float r2 = smoothstep(0.0, 0.16, u.x) * smoothstep(1.0, 0.84, u.x); c = vec4(mix(vec3(0.55, 0.80, 0.86), vec3(1.0), smoothstep(0.35, 0.7, f + (1.0 - u.y) * 0.2)), r2 * (0.55 + 0.45 * f));`);let u=new D;for(let e=0;e<26;e++){let t=(e%2?1:-1)*(1.9+e4(e)*2.6),n=e4(e+30)*11;u.dazu(new l(1+e4(e+7)*.9,0),U([`#7f7c70`,`#6c6b60`,`#8d8a7c`,`#66763f`][e%4],.95),{x:t,y:n,z:-.9-e4(e+3)*1.2+(1-n/11)*1.2,ry:e,rx:e*2})}for(let e=0;e<9;e++)u.dazu(new l(1.5,0),U([`#5f5e55`,`#6c6b60`][e%2],.95),{x:(e%3-1)*1.6,y:Math.floor(e/3)*3.8+1.4,z:-1.7});let d=u.netz();d.position.set(o.x,o.y-.6,o.z),d.rotation.y=o.w+(n>0?-v3/2:v3/2),e.gruppe.add(d),e.belege(o.x,o.z,4)}}var s6={dorf:{ketten:[[.3,.16,26],[.6,.16,58],[.95,.18,112]],wiese:`#8fb552`,wiese2:`#b3c765`,wald:`#4f8245`,fels:`#8f9c8a`,gipfel:`#c4ccd2`,waldMenge:.55,dunst:`#bcd8ea`,sicht:[150,760,.8],kuppen:[[20,45,60,16,`dorf`],[95,60,45,38,`burg`],[150,50,60,14,`dorf`],[215,50,60,18,`dorf`],[262,55,60,20,`muehlen`],[300,60,55,30,`kloster`],[340,70,50,26,`burg`]],baum:`laub`,baeume:1e3},bardenas:{ketten:[[.28,.13,34],[.6,.14,58],[.94,.17,88]],stufen:13,wiese:`#d9b581`,wiese2:`#c7a468`,wald:`#a89a5c`,fels:`#c98f62`,gipfel:`#f0d3a4`,waldMenge:.22,dunst:`#f0d2b0`,sicht:[140,760,.78],kuppen:[[10,40,46,44,`tafel`],[55,60,38,60,`tafel`],[88,55,55,22,`burg`],[135,45,60,14,`dorf`],[180,60,40,52,`tafel`],[225,50,46,30,`burg`],[262,55,40,58,`tafel`],[300,55,60,12,`dorf`],[335,60,42,46,`tafel`]],baum:`busch`,baeume:420},wald:{ketten:[[.25,.15,52],[.58,.16,104],[.95,.2,178]],wiese:`#7fa04a`,wiese2:`#9db85a`,wald:`#2f6440`,fels:`#8d938c`,gipfel:`#eef2f4`,waldMenge:.95,dunst:`#c3d5d6`,sicht:[90,640,.8],kuppen:[[30,60,50,46,`burg`],[110,45,50,40,`kloster`],[190,60,48,52,`burg`],[270,45,55,38,`dorf`]],baum:`nadel`,baeume:1e3},basar:{ketten:[[.3,.17,26],[.62,.16,54],[.95,.18,96]],wiese:`#c9b173`,wiese2:`#b5a563`,wald:`#7f8f54`,fels:`#c2a27e`,gipfel:`#e6cfb0`,waldMenge:.4,dunst:`#efdcc4`,sicht:[130,720,.8],kuppen:[[0,40,70,26,`stadt`],[48,50,48,44,`burg`],[92,40,70,24,`stadt`],[140,50,60,22,`muehlen`],[184,40,70,28,`stadt`],[232,50,48,42,`burg`],[275,40,70,24,`stadt`],[322,55,60,26,`bogen`]],baum:`zypresse`,baeume:700},kueste:{ketten:[[.3,.16,38],[.62,.16,80],[.95,.18,140]],wiese:`#b8b266`,wiese2:`#98a552`,wald:`#66824a`,fels:`#b3a68c`,gipfel:`#ded8cc`,waldMenge:.45,dunst:`#c4dcea`,sicht:[160,800,.78],kuppen:[[222,45,60,24,`weiss`],[250,60,48,46,`burg`],[280,45,65,26,`weiss`],[305,55,60,24,`muehlen`],[330,45,60,20,`weiss`],[265,90,50,40,`bogen`]],baum:`zypresse`,baeume:700,inseln:[[330,-70,46,22,`leuchtturm`],[400,170,62,38,`weiss`],[250,330,60,34,``],[60,-470,60,30,`weiss`],[250,-360,70,46,``],[470,-250,90,60,``]]}},c6=F,l6=Math.PI,u6=class{pos=[];nor=[];col=[];art=[];m=new yn;n=new Cn;v=new c6;f=new x;form(e,t,n,r,i,a={}){let o=e.attributes.position,s=e.attributes.normal,c=e.index,l=a.s??1;this.f.set(t);let u=this.f;this.m.compose(new c6(n,r,i),new N().setFromEuler(new lt(0,a.ry??0,a.rz??0,`YXZ`)),new c6(l*(a.sx??1),l*(a.sy??1),l*(a.sz??1))),this.n.getNormalMatrix(this.m);for(let e=0,t=c?c.count:o.count;e<t;e++){let t=c?c.getX(e):e;this.v.fromBufferAttribute(o,t).applyMatrix4(this.m),this.pos.push(this.v.x,this.v.y,this.v.z),this.v.fromBufferAttribute(s,t).applyMatrix3(this.n).normalize(),this.nor.push(this.v.x,this.v.y,this.v.z),this.col.push(u.r,u.g,u.b),this.art.push(1)}}},d6=new Si(1,1,1).translate(0,.5,0),f6=new ue(.02,.74,1,4,1).rotateY(l6/4).translate(0,.5,0),p6=new _e(1,1,6,1,!0).translate(0,.5,0),m6=new ue(1,1.06,1,8,1).translate(0,.5,0),h6=new te(1,9,4,0,l6*2,0,l6/2),g6=new pn(1,0);function _6(e,t,n,r,i,a){let o=e=>e4(a*13.7+e),s=(t,n,r,a,s,c)=>{let l=i(t,n)-2,u=o(c)*3;e.form(d6,a,t,l,n,{ry:u,sx:8*r,sy:7*r,sz:6*r}),e.form(f6,s,t,l+7*r,n,{ry:u,sx:9.4*r,sy:3.6*r,sz:7.4*r})};if(t===`dorf`||t===`weiss`||t===`kloster`){let a=t===`weiss`?[`#fffdf6`,`#fbf4e4`,`#ffffff`]:[`#fff0d0`,`#ffe2ba`,`#e8f0e6`,`#ffd8c4`],c=t===`weiss`?[`#c9643a`,`#d67a4c`]:[`#b5583a`,`#9c5236`,`#c06a45`],l=t===`kloster`?5:19;for(let e=0;e<l;e++){let i=o(e)*6.28,l=12+o(e+40)*(t===`kloster`?14:44);s(n+Math.sin(i)*l,r+Math.cos(i)*l,1.05+o(e+80)*.5,a[e%a.length],c[e%c.length],e)}let u=i(n,r)-2,d=1.5;e.form(d6,`#fff8e8`,n,u,r,{ry:.4,sx:10*d,sy:10*d,sz:17*d}),e.form(f6,c[0],n,u+10*d,r,{ry:.4,sx:11*d,sy:6*d,sz:19*d});let f=n+Math.sin(.4)*11*d,p=r+Math.cos(.4)*11*d;if(e.form(d6,`#fffaf0`,f,u,p,{ry:.4,sx:5.5*d,sy:21*d,sz:5.5*d}),e.form(d6,`#5a5148`,f,u+16*d,p,{ry:.4,sx:5.7*d,sy:2.6*d,sz:2.6*d}),e.form(f6,t===`dorf`?`#5f7f8a`:c[1],f,u+21*d,p,{ry:.4,sx:7*d,sy:11*d,sz:7*d}),t===`kloster`)for(let[t,i]of[[-14,6],[14,-8]])e.form(m6,`#fff2d8`,n+t,u,r+i,{sx:4.5,sy:21,sz:4.5}),e.form(p6,`#a84f34`,n+t,u+21,r+i,{sx:6.4,sy:12,sz:6.4})}else if(t===`burg`){let t=[`#c9b797`,`#b8a585`,`#d6c6a6`],a=i(n,r)-4;for(let a=0;a<8;a++){let o=a/8*6.28,s=(a+1)/8*6.28,c=n+Math.sin(o)*25,l=r+Math.cos(o)*25,u=13+(a%3==0?9:0)*(a?1:1.4);e.form(m6,t[a%3],c,i(c,l)-5,l,{sx:4.4,sy:u+6,sz:4.4}),a%3==1&&e.form(p6,`#a8553a`,c,i(c,l)+u+1,l,{sx:5.8,sy:9,sz:5.8});let d=n+Math.sin(s)*25,f=r+Math.cos(s)*25;a!==5&&e.form(d6,t[(a+1)%3],(c+d)/2,i((c+d)/2,(l+f)/2)-5,(l+f)/2,{ry:Math.atan2(d-c,f-l),sx:2.6,sy:14-a%2*3,sz:Math.hypot(d-c,f-l)})}e.form(d6,t[2],n,a,r,{ry:.5,sx:17,sy:26,sz:13}),e.form(d6,t[0],n+8,a,r-5,{ry:.5,sx:9,sy:40,sz:9});for(let i=0;i<4;i++)e.form(d6,t[1],n+8+(i%2?3:-3),a+40,r-5+(i<2?3:-3),{ry:.5,sx:2.4,sy:3,sz:2.4})}else if(t===`stadt`){let t=[`#ffe6bc`,`#f7cfa4`,`#fff2d8`,`#ecc09a`],a=[`#c0603a`,`#e6cfa6`,`#d9784a`];for(let e=0;e<30;e++){let i=o(e)*6.28,c=20+o(e+40)*46;s(n+Math.sin(i)*c,r+Math.cos(i)*c,1.05+o(e+80)*.6,t[e%4],a[e%3],e)}let c=i(n,r)-3,l=`#6ba3a6`;e.form(d6,`#fff0d2`,n,c,r,{sx:30,sy:17,sz:30}),e.form(m6,`#fbe8c6`,n,c+17,r,{sx:12,sy:5,sz:12}),e.form(h6,l,n,c+22,r,{sx:12,sy:10.5,sz:12});for(let[t,i]of[[-10.5,-10.5],[10.5,-10.5],[-10.5,10.5],[10.5,10.5]]){e.form(h6,l,n+t,c+17,r+i,{s:5});let a=n+t*1.75,o=r+i*1.75;e.form(m6,`#fff4dc`,a,c,o,{sx:1.9,sy:44,sz:1.9});for(let t of[27,38])e.form(m6,`#ead3a8`,a,c+t,o,{sx:2.9,sy:1.5,sz:2.9});e.form(p6,`#5f8f94`,a,c+44,o,{sx:2.2,sy:9,sz:2.2})}}else if(t===`muehlen`)for(let t=0;t<3;t++){let a=n+(t-1)*32,o=r+t%2*16,c=i(a,o)-2;e.form(m6,`#fffaf0`,a,c,o,{sx:6,sy:21,sz:6}),e.form(p6,`#8a4a34`,a,c+21,o,{sx:7,sy:7,sz:7});let l=Math.atan2(-n,-r);for(let n=0;n<4;n++)e.form(d6,`#fff2d2`,a+Math.sin(l)*7,c+21,o+Math.cos(l)*7,{ry:l,rz:n*l6/2+.4+t,sx:2.4,sy:14,sz:.5});for(let e=0;e<2;e++)s(a+14+e*11,o+12,1,`#fff2d8`,`#b5583a`,t*3+e)}else if(t===`bogen`){let t=i(n,r);for(let a=0;a<=11;a++){let o=n+(a-5.5)*12,s=t+26;e.form(d6,`#d8c09a`,o,i(o,r)-6,r,{sx:4,sy:s-i(o,r)+6,sz:5}),a<11&&e.form(d6,`#c9b08a`,o+6,s-6,r,{sx:9,sy:3,sz:4.6})}e.form(d6,`#e2cba4`,n,t+25,r,{sx:140,sy:4,sz:6}),e.form(d6,`#d0b78e`,n,t+11,r,{sx:136,sy:2.4,sz:4.4})}else if(t===`leuchtturm`){let t=i(n,r)-1;for(let i=0;i<5;i++)e.form(m6,i%2?`#e2503c`:`#fffaf0`,n,t+i*7,r,{sx:4.4-i*.4,sy:7,sz:4.4-i*.4});e.form(m6,`#ffe9a0`,n,t+35,r,{sx:2.4,sy:4,sz:2.4}),e.form(p6,`#c8402c`,n,t+39,r,{sx:3.4,sy:4,sz:3.4}),s(n+12,r+4,1,`#fffaf0`,`#c9643a`,1)}}function v6(e){let t=s6[e.art],n=l0[e.art],r=e.gelaende,i=vy(r),a=(i.x0+i.x1)/2,o=(i.z0+i.z1)/2,s=(i.x1-i.x0)/2-3,c=(i.z1-i.z0)/2-3,l=e.guete===`niedrig`,u=l?150:230,d=l?16:24,f=e=>Math.min(s/Math.max(1e-6,Math.abs(Math.sin(e))),c/Math.max(1e-6,Math.abs(Math.cos(e)))),p=e=>Math.min(830,Math.max(660,f(e)+280)),m=e.art===`kueste`,h=t.kuppen.map(([e,t,n,r,i])=>{let s=e*l6/180,c=f(s)+t;return[a+Math.sin(s)*c,o+Math.cos(s)*c,n,r,i]}),g=(e,t)=>m?W(-6,90,fy.land(e,t)):1,_=(e,n)=>{let i=f(e)+(p(e)-f(e))*n,s=a+Math.sin(e)*i,c=o+Math.cos(e)*i,l=8+14*cy(s*.01+3,c*.01,3)+n*14;if(t.ketten.forEach(([e,t,r],i)=>{let a=cy(s*(.0085-i*.0012)+i*7,c*(.0085-i*.0012)+i*3,4),o=1-Math.abs(2*a-1);l+=r*Math.exp(-(((n-e)/t)**2))*(.28+.62*o+.5*(sy(s*.011+i*9,c*.011)-.35))}),t.stufen){let e=l/t.stufen,n=e-Math.floor(e);l=(Math.floor(e)+W(.42,.72,n))*t.stufen+n*2}for(let[e,t,n,r,i]of h){let a=Math.hypot(s-e,c-t)/n;if(a<2.4){if(i===`tafel`){let e=a<.55?1:a<.72?1-(a-.55)*2.6:a<1.7?.56*(1-(a-.72)/.98):0;l=Math.max(l,l*.4+r*e*1.5)}else l+=(r+14-l*.35)*Math.exp(-a*a*1.6)}}if(m){l=-14+(l+14)*g(s,c);for(let[e,n,r,i]of t.inseln)l=Math.max(l,-14+(i+14)*Math.exp(-((Math.hypot(s-e,c-n)/r)**2))*(.85+.3*sy(s*.05,c*.05)))}let u=r.hoehe(a+Math.sin(e)*f(e),o+Math.cos(e)*f(e),!0)-1.5;return u+(l-u)*W(0,.13,n)},v=new Float32Array(u*(d+1)),y=e=>(e/d)**1.15;for(let e=0;e<u;e++){let t=e/u*l6*2;for(let n=0;n<=d;n++)v[e*(d+1)+n]=_(t,y(n))}let b=(e,t)=>{let n=e/u*l6*2,r=f(n)+(p(n)-f(n))*y(t);return new c6(a+Math.sin(n)*r,v[e%u*(d+1)+t],o+Math.cos(n)*r)},S=(e,t)=>{let n=Math.atan2(e-a,t-o);n<0&&(n+=l6*2);let i=(Math.hypot(e-a,t-o)-f(n))/(p(n)-f(n));if(i<=0)return r.hoehe(e,t,!0);let s=Math.min(u-1,Math.floor(n/(l6*2)*u)),c=n/(l6*2)*u-s,l=Math.min(d-.001,i**(1/1.15)*d),m=Math.floor(l),h=l-m,g=(e,t)=>v[e%u*(d+1)+t];return(g(s,m)*(1-c)+g(s+1,m)*c)*(1-h)+(g(s,m+1)*(1-c)+g(s+1,m+1)*c)*h},C=new u6,w=new Float32Array(u*(d+1)*3),T=new c6,ee=new c6;for(let e=0;e<u;e++)for(let t=0;t<=d;t++)T.subVectors(b(e+1,t),b((e-1+u)%u,t)),ee.subVectors(b(e,Math.min(d,t+1)),b(e,Math.max(0,t-1))),T.cross(ee).normalize(),T.y<0&&T.negate(),w.set([T.x,T.y,T.z],(e*(d+1)+t)*3);let E=new x(t.wiese),D=new x(t.wiese2),O=new x(t.fels),k=new x(t.gipfel),A=new x,te=t.ketten[2][2],ne=(e,n)=>{let r=b(e,n),i=(e%u*(d+1)+n)*3,a=w[i+1];C.pos.push(r.x,r.y,r.z),C.nor.push(w[i],a,w[i+2]),A.copy(E).lerp(D,W(.35,.65,cy(r.x*.02,r.z*.02,2))).lerp(O,t.stufen?W(.96,.8,a):W(.45,.8,r.y/te)*.8+W(.8,.55,a)*.4).lerp(k,t.stufen?W(.5,.9,Math.sin(r.y*.55)*.5+.5)*W(.97,.8,a):W(.72,.95,r.y/te)),C.col.push(A.r,A.g,A.b),C.art.push(0)};for(let e=0;e<u;e++)for(let t=0;t<d;t++)ne(e,t),ne(e,t+1),ne(e+1,t),ne(e+1,t),ne(e,t+1),ne(e+1,t+1);h.forEach(([e,t,,,n],r)=>{n&&n!==`tafel`&&_6(C,n,e,t,S,r+1)}),t.inseln?.forEach(([e,t,,,n],r)=>{n&&_6(C,n,e,t,S,r+20)});let j=e.rnd,re=Math.round(t.baeume*(l?.45:1)),ie=0;for(let e=0;e<re*5&&ie<re;e++){let n=j()*l6*2,i=f(n)+(j()*190-95),s=a+Math.sin(n)*i,c=o+Math.cos(n)*i;if(cy(s*.016+5,c*.016+9,3)<.5||m&&fy.land(s,c)<30||i<f(n)&&r.nah(s,c).d<88||h.some(([e,t,n,,r])=>Math.hypot(s-e,c-t)<n*(r===`tafel`?.9:.75)))continue;let l=S(s,c)-.6,u=.85+j()*.7,d=A.set(t.wald).offsetHSL((j()-.5)*.05,0,(j()-.35)*.12);ie++,t.baum===`nadel`?(C.form(p6,d,s,l+1,c,{sx:3*u,sy:9*u,sz:3*u}),C.form(p6,d,s,l+5*u,c,{sx:2.1*u,sy:8*u,sz:2.1*u})):t.baum===`zypresse`&&e%3?C.form(g6,d,s,l+4.5*u,c,{sx:1.3*u,sy:5.4*u,sz:1.3*u}):t.baum===`busch`?C.form(g6,d,s,l+.9,c,{ry:e,sx:2*u,sy:1.5*u,sz:2*u}):C.form(g6,d,s,l+3.6*u,c,{ry:e,sx:3.6*u,sy:3*u,sz:3.6*u})}let M=n.sonne,ae=dy(e.art),oe=new cr({side:2,uniforms:{t:e.wind,uS:{value:e.sonnenRichtung},fS:{value:new x(M.farbe)},fD:{value:new x(t.dunst)},fW:{value:new x(t.wald)},sicht:{value:new F(...t.sicht)},uWald:{value:t.waldMenge},...ae},vertexShader:`attribute float art; attribute vec3 farbe; varying vec3 w, n, f; varying float a; void main(){ w = position; n = normal; f = farbe; a = art; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); gl_Position.z = min(gl_Position.z, gl_Position.w * 0.99999); }`,fragmentShader:`uniform float t, uWald; uniform vec3 uS, fS, fD, fW, sicht; varying vec3 w, n, f; varying float a;
      float bh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float bn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(bh(i),bh(i+vec2(1,0)),f.x), mix(bh(i+vec2(0,1)),bh(i+vec2(1,1)),f.x), f.y); }
      ${ly}
      ${uy}
      void main(){ vec3 c = f; float ab = distance(cameraPosition, w);
        if (a < 0.5) { float g = bn(w.xz * 0.02) * 0.6 + bn(w.xz * 0.055 + 7.0) * 0.4; vec4 fe = felderFarbe(w.xz); c = mix(c, fe.rgb, fe.a * smoothstep(0.93, 0.975, n.y) * smoothstep(60.0, 30.0, w.y));
          float wa = smoothstep(0.62 - uWald * 0.38, 0.70 - uWald * 0.38, g) * uWald * smoothstep(0.35, 0.6, n.y); float kr = bn(w.xz * 0.22) * 0.6 + bn(w.xz * 0.5 + 3.0) * 0.4; c = mix(c, fW * (0.68 + 0.62 * kr), min(1.0, wa * 1.1)); c *= 0.9 + 0.2 * bn(w.xz * 0.11); }
        float l = max(dot(normalize(n), uS), 0.0); c *= vec3(0.50, 0.54, 0.62) + fS * (0.16 + 0.62 * l); c *= mix(1.0, wolkenSchatten(w.xz, t), 0.8);
        float d = clamp((ab - sicht.x) / (sicht.y - sicht.x), 0.0, 1.0); d = (1.0 - pow(1.0 - d, 1.45)) * sicht.z * (a > 0.5 ? 0.8 : 0.92) * mix(1.06, 0.82, smoothstep(10.0, 150.0, w.y)); c = mix(c, fD, min(d, 0.94)); gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}),se=Array.from({length:8},()=>[]);for(let e=0;e<C.pos.length/9;e++){let t=(C.pos[e*9]+C.pos[e*9+3]+C.pos[e*9+6])/3-a,n=(C.pos[e*9+2]+C.pos[e*9+5]+C.pos[e*9+8])/3-o;se[Math.floor((Math.atan2(t,n)+l6)/(l6*2)*7.9999)].push(e)}for(let t of se){let n=new rn,r=(e,n)=>{let r=new Float32Array(t.length*3*n);return t.forEach((t,i)=>{for(let a=0;a<3*n;a++)r[i*3*n+a]=e[t*3*n+a]}),new sa(r,n)};n.setAttribute(`position`,r(C.pos,3)),n.setAttribute(`normal`,r(C.nor,3)),n.setAttribute(`farbe`,r(C.col,3)),n.setAttribute(`art`,r(C.art,1)),e.gruppe.add(new bt(n,oe))}}var y6=Math.PI,b6={farbe:`#dfb858`,rau:.95,holz:1},x6=U(`#3a3029`,.9),S6=[`#c9bda6`,`#b5a78e`,`#d8ccb4`,`#a3967e`].map(e=>U(e,.95)),C6=e=>new pn(e,+(ni()>.7)),w6=e=>{let t=new rn;return t.setAttribute(`position`,new E(e,3)),t.computeVertexNormals(),t},T6=(e,t,n,r,i,a)=>{e.dazu(w6([-t/2,n,i,t/2,n,i,0,r,i]),a)};function E6(e,t,n,r,i,a,o=.5,s=!1){let c=Math.atan2(i-r,t/2),l=Math.hypot(i-r,t/2)+o,u=ni()>.5?5:1;for(let d of[-1,1])for(let f=0;f<u;f++){let p=(f+.5)/u,m=d*(t/2+o*Math.cos(c))*(1-p),h=r-o*Math.sin(c)+(i-r+o*Math.sin(c))*p+.08;e.dazu(new Si(l/u+.06,.14,n+.8),U(a[f%a.length],.9),s?{z:m,y:h,ry:y6/2,rz:d*c}:{x:m,y:h,rz:-d*c})}}function eb(e,t,n,r,i,a=.9,o=1.05){e.dazu(Q(a+.24,o+.24,.1),U(i,.7),{x:t,y:n,z:r}).dazu(Q(a,o,.14),U(`#4d6f86`,.25),{x:t,y:n,z:r}).dazu(Q(.07,o,.18),U(`#fff8e8`),{x:t,y:n,z:r}).dazu(Q(a,.07,.18),U(`#fff8e8`),{x:t,y:n+.1,z:r}),e.dazu(Q(a+.2,.2,.28),B(`#a97a4a`),{x:t,y:n-o/2-.2,z:r+.14});for(let i=0;i<4;i++)e.dazu(P(.13,5,3),U([`#e8463a`,`#ff8ab4`,`#ffd23c`][i%3],.9),{x:t-a*.4+i*a*.27,y:n-o/2-.05,z:r+.16})}function tb(t){let n=new D,r=7.4,i=5.4,a=2.9,o=5.3,s=i/2,c=[`#2f6fae`,`#3f8f5a`,`#a8452f`][t%3],l=[[`#b5583a`,`#a84f34`,`#c36a48`],[`#8f5f3c`,`#7d5233`,`#9c6c46`],[`#c9643a`,`#b9552f`,`#d67a4c`]][t%3];n.dazu(Q(r,4.5,i,.05),U(`#fff8ea`,.93),{y:.6499999999999999}).dazu(Q(7.5200000000000005,2.3,5.5200000000000005,.04),U(c,.85),{y:-.6}),E6(n,i,r,a,o,l,.6,!0);for(let e of[-1,1])n.dazu(w6(e>0?[r/2,a,s,r/2,a,-2.7,r/2,o,0]:[-3.7,a,-2.7,-3.7,a,s,-3.7,o,0]),U(`#fff8ea`,.93)).dazu(Q(.12,.8,.7),U(`#4d6f86`,.3),{x:r/2*e,y:1.7999999999999998});n.dazu(Q(1.05,2.05,.14),e(c,.6),{x:.3,y:1.05,z:s}).dazu(Q(1.35,.18,.2),U(`#fff8e8`),{x:.3,y:2.16,z:s}),eb(n,-2.2,1.65,s,c),eb(n,2.4,1.65,s,c);for(let e of[-3.4,-1.1,1.3,3.4])n.dazu(Q(.15,2.5,.15),B(`#c98f56`),{x:e,y:1.1,z:4.050000000000001});n.dazu(Q(7.9,.12,1.9),U(l[1],.9),{y:2.52,z:3.5,rx:.17}).dazu(Q(r,.12,1.5),B(`#b98a5a`),{y:.02,z:3.45});for(let[e,t]of[[-3.4,-1.1],[1.3,3.4]])for(let r of[.45,.85])n.dazu(Q(t-e,.08,.07),B(`#d8a869`),{x:(e+t)/2,y:r,z:4.050000000000001});return n.dazu(Q(.6,1.5,.6),U(`#c98a6a`,.95),{x:2,y:5.2,z:-.7}).dazu(Q(.76,.14,.76),U(`#8a4a32`),{x:2,y:5.95,z:-.7}),n}var nb=new F(2,6.2,-.7);function rb(t=new D,n=0,r=0,i=0){let a=[`#e0563c`,`#3f86b8`,`#4f9a5a`][i%3];t.dazu(Q(1.3,1,1.4),B(`#dba869`),{x:n,y:.5,z:r}).dazu(Q(.56,.6,.06),x6,{x:n,y:.38,z:r+.71}).dazu(H(.28,.28,.06,10),x6,{x:n,y:.68,z:r+.71,rx:y6/2}),t.dazu(w6([n-.65,1,r+.7,n+.65,1,r+.7,n,1.5,r+.7]),B(`#dba869`));for(let i of[-1,1])t.dazu(Q(.98,.1,1.7),e(a,.7),{x:n+i*.38,y:1.3,z:r+.05,rz:-i*.66});return t}function ib(t=new D,n=0,r=0){for(let[i,a]of[`#e2503c`,`#2f8fc0`,`#f0b437`].entries()){let o=n+(i-1)*.5,s=r+i%2*.16;t.dazu(M([[.2,0],[.23,.03],[.17,.16],[.14,.13]],12),e(a,.35),{x:o,z:s}).dazu(i===1?H(.145,.145,.02,10):P(.14,7,4),i===1?U(`#7fd0e8`,.1):U(`#a8683c`,.95),{x:o,z:s,y:.13,sy:i===1?1:.55})}return t}function ab(t){let n=new D,r=[`#e2503c`,`#2f8fc0`,`#3aa35a`,`#f0a92f`,`#8a5ab0`][t%5],i=[L.pfoteHell,L.knochen,L.fisch,L.blume,L.stern][t%5];for(let e of[-.5,.5])n.dazu(Q(.1,1.7,.1),B(`#9a6b3e`),{x:e,y:.8,rz:e*.05});n.dazu(Q(1.5,1.05,.08),e(r,.7),{y:1.35,z:.06,rz:(t%3-1)*.04}).dazu(Q(1.32,.87,.1),B(`#f6e4bd`),{y:1.35,z:.06,rz:(t%3-1)*.04}).dazu(new sr(.76,.76),U(`#fff`),{y:1.35,z:.125},i);for(let t of[-.5,.5])n.dazu(P(.08,6,4),e(`#ffd23c`),{x:t,y:1.68});return n}function ob(e,t,n,r,i,a=`#8d5e35`){e.dazu(new Te(i,.055,4,ni()>.5?14:8),B(a),{x:t,y:n,z:r,ry:y6/2}).dazu(P(.1,6,4),U(`#4a4d50`),{x:t,y:n,z:r});for(let o=0;o<4;o++)e.dazu(new Si(.05,i*1.9,.06),B(a),{x:t,y:n,z:r,rx:o*y6/4})}function sb(t){let n=new D,r=B(`#b67c48`),i=[`#2f6fae`,`#c8432f`,`#3f8f5a`][t%3];n.dazu(Q(1.5,.1,3),r,{y:.85});for(let t of[-1,1]){for(let r of[1.05,1.4])n.dazu(Q(.07,.16,3.1),e(i,.7),{x:t*(.72+(r-1)*.3),y:r});for(let e=0;e<6;e++)n.dazu(Q(.06,.6,.07),r,{x:t*.8,y:1.15,z:-1.3+e*.52,rz:-t*.28});ob(n,t*.92,.55,-.95,.52),ob(n,t*.92,.48,1,.45)}if(n.dazu(K([0,.6,1.4],[.25,.12,3.1],.05,5),r),t===0)n.dazu(P(1,9,6),b6,{y:1.45,sx:.85,sy:.72,sz:1.5}).dazu(P(.6,7,5),{farbe:`#ecc76a`,rau:.95,holz:1},{y:2,z:-.3});else for(let e=0;e<15;e++){let r=(e%3-1)*.42,i=-1.15+Math.floor(e/3)*.56;if(t===1)n.dazu(P(.27,7,5),U(e%3==1?`#7fae4a`:[`#ef8a25`,`#e0731a`][e%2],.7),{x:r,y:1.12+e%2*.12,z:i,sy:.8});else{n.dazu(C6(.3),U(`#5f9440`,.95),{x:r,y:1.1,z:i});for(let t=0;t<3;t++)n.dazu(P(.12,5,3),U([`#ff6a8a`,`#ffd23c`,`#ffffff`,`#a77be0`][(e+t)%4],.85),{x:r+(t-1)*.16,y:1.38+t%2*.08,z:i+t%2*.12})}}return n}function cb(t){let n=new D;n.dazu(K([0,-.3,0],[.1,1.9,0],.17,6),B(`#7d5a3a`));for(let e of[.4,2.5,4.6])n.dazu(K([.1,1.6,0],[Math.sin(e)*.9,2.7,Math.cos(e)*.9],.08,4),B(`#7d5a3a`));for(let e=0;e<7;e++){let t=e*2.4,r=e?.95:0;n.dazu(C6(1-e%3*.1),U([`#5f9a3c`,`#74ad48`,`#528a36`][e%3],.95),{x:Math.sin(t)*r,y:3+e%3*.42-(e?0:-.5),z:Math.cos(t)*r,sy:.85,ry:t})}for(let r=0;r<16;r++){let i=r*2.4,a=-.55+r/16*1.5,o=1.42*Math.sqrt(Math.max(.1,1-(a/1.4)**2));n.dazu(P(.13,5,4),e(t,.45),{x:Math.sin(i)*o,y:3.2+a,z:Math.cos(i)*o})}return n}function lb(e){let t=new D;for(let n=0;n<12;n++){let r=n*2.4,i=.18*Math.sqrt(n)*1.15,a=.35+e4(n)*.3,o=Math.sin(r)*i,s=Math.cos(r)*i;t.dazu(new _e(.03,a,3),U(`#6f9a3a`),{x:o,y:a/2,z:s}).dazu(new Ti(.1,6),U(e[n%e.length],.8),{x:o,y:a,z:s,rx:-1.1,ry:r}).dazu(new Ti(.04,4),U(`#ffd23c`),{x:o,y:a+.02,z:s+.012,rx:-1.1,ry:r})}for(let e=0;e<7;e++)t.dazu(new _e(.05,.45,3),U(e%2?`#7fae42`:`#94bc50`),{x:Math.sin(e*1.9)*.4,y:.2,z:Math.cos(e*1.9)*.4,rz:(e4(e)-.5)*.7});return t}function ub(e){let t=new D;for(let n=0;n<13;n++){let r=n*2.4,i=.06*n*.6,a=.5+e4(n+2)*.55;t.dazu(new _e(.035,a,3),U(e[n%e.length],.9),{x:Math.sin(r)*i,y:a/2-.05,z:Math.cos(r)*i,rx:Math.cos(r)*.35,rz:-Math.sin(r)*.35})}return t}function db(e){let t=new D;for(let n=0;n<6;n++)t.dazu(new l(.2+e4(n)*.32,0),U(e[n%e.length],.95),{x:(e4(n+3)-.5)*1.7,y:.06,z:(e4(n+8)-.5)*1.2,sy:.7,ry:n,rx:n*.4});return t}function fb(e,t){let{h:n,l:r,dick:i}=t,a=t.grast?-1:1,o=[t.hals[0],n+(a>0?t.hals[1]:-n*.55),r*.5+t.hals[2]];e.dazu(P(1,9,6),t.fell,{y:n,sx:i,sy:i*1.02,sz:r*.56});for(let a of[-1,1])for(let o of[-1,1])e.dazu(H(.055,.05,n,5),t.bein,{x:a*i*.55,y:n*.45,z:o*r*.34});e.dazu(K([0,n+i*.3,r*.38],[o[0],o[1],o[2]-.05],i*.36,6),t.fell).dazu(P(1,8,6),t.kopf,{x:o[0],y:o[1],z:o[2]+.06,sx:.12,sy:.13,sz:.22,rx:a>0?.25:.9});for(let n of[-1,1])e.dazu(P(1,5,4),t.kopf,{x:o[0]+n*(.13+t.ohr*.2),y:o[1]+.07+t.ohr*.5,z:o[2]-.05,sx:.05+t.ohr*.06,sy:.04+t.ohr*.45,sz:.04,rz:-n*(t.ohr?.45:1.3)}).dazu(P(.022,5,3),U(`#1c1714`,.3),{x:o[0]+n*.1,y:o[1]+.04,z:o[2]+.14});return e}function pb(e){let t=U(`#f6eedd`,.98),n=new D;fb(n,{fell:t,kopf:U(`#4a3c34`,.9),bein:U(`#4a3c34`),h:.68,l:1.05,dick:.36,hals:[0,.3,.12],ohr:0,grast:e});for(let e=0;e<9;e++){let r=e*2.4;n.dazu(C6(.2),t,{x:Math.sin(r)*.24,y:.76+Math.cos(r*1.7)*.18,z:-.42+e*.105})}return n.dazu(P(.11,5,4),t,{y:.72,z:-.62}),n}function mb(e){let t=new D,n=U([`#fff6e6`,`#b8643a`,`#e2b26a`][e%3],.9);t.dazu(P(.2,8,6),n,{y:.3,sz:1.3}).dazu(P(.1,6,5),n,{y:.54,z:.2}).dazu(K([0,.34,.14],[0,.52,.19],.075,5),n).dazu(new _e(.035,.1,4),U(`#f0a92f`),{y:.53,z:.33,rx:y6/2}).dazu(Q(.03,.09,.13),U(`#e23a2a`),{y:.65,z:.19}).dazu(new _e(.12,.3,5),n,{y:.46,z:-.26,rx:-.7});for(let e of[-1,1])t.dazu(H(.018,.018,.2,3),U(`#f0a92f`),{x:e*.08,y:.1});return t}function hb(e){let t=new D,n=U(e%2?`#fffaf0`:`#a8825a`,.9),r=U(e%2?`#fffaf0`:`#2f7a55`,.7);return t.dazu(P(.24,9,6),n,{y:.1,sz:1.5,sy:.75}).dazu(K([0,.12,.24],[0,.4,.3],.075,5),r).dazu(P(.11,7,5),r,{y:.44,z:.33}).dazu(Q(.1,.035,.16),U(`#f0a02a`),{y:.42,z:.47}).dazu(new _e(.1,.24,4),n,{y:.2,z:-.38,rx:-1}),t}function gb(t){let n=new D;for(let e of[.35,.8])n.dazu(Q(3,.09,.05),B(`#b98a56`),{y:e,z:-.05});for(let r=0;r<9;r++){let i=1.05+r%2*.1,a=e(t[r%t.length],.8),o=-1.33+r*.333;n.dazu(Q(.2,i,.05),a,{x:o,y:i/2}).dazu(new _e(.14,.16,4),a,{x:o,y:i+.07,ry:y6/4,sz:.3})}return n}function _b(e,t,n,r,i,a,o,s){e.dazu(Q(i,a,o),S6[s%4],{x:t,y:n,z:r})}function vb(e,t=9){let n=new D,r=5.2,i=new a,o=e*r;i.moveTo(-o/2,-9);for(let n=0;n<e;n++){let e=-o/2+n*r;i.lineTo(e+.7,-9),i.lineTo(e+.7,t-3.2),i.absarc(e+r/2,t-3.2,r/2-.7,y6,0,!0),i.lineTo(e+r-.7,-9)}i.lineTo(o/2,-9),i.lineTo(o/2,t-.4),i.lineTo(-o/2,t-.4),i.closePath(),n.dazu(new dt(i,{depth:1.6,bevelEnabled:!1,curveSegments:ni()>.5?8:4}).translate(0,0,-.8),S6[0]).dazu(Q(o+.6,.5,2.1),S6[1],{y:t-.3});for(let i=0;i<=e;i++)n.dazu(Q(1.7,.4,2),S6[3],{x:-o/2+i*r,y:t-3.4}),i<e&&n.dazu(Q(.8,.9,1.9),S6[2],{x:-o/2+(i+.5)*r,y:t-1});for(let i=0;i<40;i++)n.dazu(Q(.9,.4,1.72),S6[i%4],{x:-o/2+Math.floor(e4(i)*(e+1))*r+(e4(i+3)-.5)*.5,y:e4(i+7)*(t-3.6)});return n}function yb(e=`#b5583a`){let t=new D,n=U(`#fffaf0`,.92),r=3.4;t.dazu(Q(4.4,5,6.8),n,{y:1}),T6(t,4.4,3.5,5.4,r,n),T6(t,4.4,3.5,5.4,-3.4,n),E6(t,4.4,6.8,3.5,5.4,[e,`#a84f34`],.4),t.dazu(Q(1.6,2.6,1.6),n,{y:6.2,z:2.5999999999999996}).dazu(Q(.7,1.1,1.7),x6,{y:6.5,z:2.5999999999999996}).dazu(Q(1.7,1.1,.7),x6,{y:6.5,z:2.5999999999999996}).dazu(P(.33,7,5),T(`#c99a3a`),{y:6.5,z:2.5999999999999996}).dazu(H(.05,1.3,1.5,4),U(e,.9),{y:8.2,z:2.5999999999999996,ry:y6/4}),t.dazu(Q(1.2,2,.12),B(`#7d4f30`),{y:1,z:r}).dazu(H(.6,.6,.12,12),B(`#7d4f30`),{y:2,z:r,rx:y6/2}).dazu(H(.45,.45,.1,10),U(`#4a8fb8`,.2),{y:3.6,z:3.42,rx:y6/2});for(let e of[-1,1])for(let n of[-1.6,.8])t.dazu(Q(.1,1.5,.6),U(`#4a8fb8`,.2),{x:e*2.2,y:2,z:n});return t}function bb(e=new D,t=0,n=0){let r=U(`#f6e9cd`,.9),i=U(`#d9c39a`,.92);e.dazu(Q(2.6,9,2.6),r,{x:t,y:1.5,z:n}).dazu(H(.95,1.15,13,9),r,{x:t,y:12.4,z:n});for(let r of[11.5,18.2])e.dazu(H(1.65,1.05,.7,10),i,{x:t,y:r,z:n}).dazu(H(1.65,1.65,.55,10),U(`#efdcb4`),{x:t,y:r+.6,z:n});return e.dazu(H(.7,.75,2.6,9),r,{x:t,y:20,z:n}).dazu(H(.03,1,3.6,9),U(`#5f8f94`,.5),{x:t,y:23,z:n}).dazu(P(.2,6,4),{farbe:`#d9a84a`,rau:.3,metall:.8},{x:t,y:24.9,z:n}),e}var xb=[[`#b8322a`,`#f0b437`,`#1f5f78`],[`#1f6f8c`,`#fff0cf`,`#c8432f`],[`#7a2f5a`,`#f0a92f`,`#fff0cf`],[`#2f7f5a`,`#f7dfc0`,`#b8322a`]];function Sb(e,t,n,r,i,a,o,s={}){let[c,l,u]=xb[o%4],d=new yn().makeRotationFromEuler(new lt(s.rx??0,s.ry??0,0,`YXZ`)),f=(i,a,o,c,l,u)=>{let f=new F(i,a,o).applyMatrix4(d);e.dazu(new Si(c,l,.03),U(u,.98),{x:t+f.x,y:n+f.y,z:r+f.z,rx:s.rx,ry:s.ry})};f(0,0,0,i,a,c),f(0,0,.012,i*.82,a*.86,l),f(0,0,.024,i*.7,a*.76,c);for(let e=-1;e<=1;e++)f(0,e*a*.23,.036,i*.36,a*.14,u),f(0,e*a*.23,.048,i*.16,a*.06,l)}function Cb(t){let n=new D,r=[`#2f7fc0`,`#e2503c`,`#2aa198`][t%3];n.dazu(Q(2.6,.2,2.8),B(`#c9a878`),{y:.1});for(let t=0;t<8;t++)n.dazu(Q(.3,2.3,.08),e(t%2?`#fffaf0`:r,.8),{x:-1.05+t*.3,y:1.3,z:1.1}).dazu(Q(.3,2.3,.08),e(t%2?`#fffaf0`:r,.8),{x:-1.05+t*.3,y:1.3,z:-1.1});for(let t of[-1,1])n.dazu(Q(.1,2.3,2.2),e(`#fffaf0`,.8),{x:t*1.2,y:1.3}).dazu(Q(1.62,.1,2.8),e(r,.7),{x:t*.68,y:2.85,rz:-t*.55});return T6(n,2.5,2.45,3.2,1.1,e(`#fffaf0`,.8)),T6(n,2.5,2.45,3.2,-1.1,e(`#fffaf0`,.8)),n.dazu(Q(.85,1.7,.1),x6,{y:1.05,z:1.12}).dazu(Q(.85,1.7,.06),e(r,.6),{x:.75,y:1.05,z:1.4,ry:.9}).dazu(G(.28,.08,10),e(`#ff8a3a`,.5),{x:-.8,y:1.6,z:1.2}),n}var wb=Math.PI,Tb=new yn,$=(e,t,n,r={})=>{let{hoch:i,...a}=r;return{bau:e,r:t,art:{weit:n,...a},hoch:i}},Eb=[`#ffffff`,`#ffd54a`,`#e8503c`,`#a77be0`],e8={haus0:$(()=>tb(0),4.6,280,{fernAb:34}),haus1:$(()=>tb(1),4.6,280,{fernAb:34}),haus2:$(()=>tb(2),4.6,280,{fernAb:34}),stall:$(function(){let e=new D,t=3.4,n=6.4,r=B(`#b04a34`),i=U(`#fff4e0`);e.dazu(Q(7,5,9),r,{y:.8999999999999999}),T6(e,7,t,n,4.5,r),T6(e,7,t,n,-4.5,r),E6(e,7,9,t,n,[`#8a5a3a`,`#7a4e32`,`#96653f`],.6),e.dazu(Q(2.7,2.7,.14),B(`#8f3a28`),{y:1.35,z:4.54});for(let[t,n,r,a,o]of[[-1.35,1.35,.18,2.8,0],[1.35,1.35,.18,2.8,0],[0,2.75,2.9,.18,0],[0,1.35,.16,2.7,0],[-.67,1.35,.14,2.9,.46],[.67,1.35,.14,2.9,-.46]])e.dazu(Q(r,a,.1),i,{x:t,y:n,z:4.64,rz:o});e.dazu(Q(1.3,1.2,.12),x6,{y:4.4,z:4.53}).dazu(P(.5,7,4),b6,{y:4.05,z:4.65,sx:1.2,sy:.6,sz:.6});for(let t of[-.72,.72])e.dazu(Q(.12,1.3,.12),i,{x:t,y:4.4,z:4.6});for(let t of[-2.6,2.6])e.dazu(Q(.9,.8,.1),i,{x:t,y:2,z:4.53}).dazu(Q(.7,.6,.14),U(`#4d6f86`,.3),{x:t,y:2,z:4.53});for(let t of[-1,1])for(let n=0;n<3;n++)e.dazu(Q(.1,.8,1),i,{x:t*7/2,y:2,z:-2.8+n*2.8}).dazu(Q(.14,.6,.8),U(`#4d6f86`,.3),{x:t*7/2,y:2,z:-2.8+n*2.8});return e},5.4,280,{fernAb:40}),tierheim:$(function(){let t=new D,n=2.2;t.dazu(Q(6,4.4,4.4),U(`#fff6e2`,.92),{y:.7}).dazu(Q(6.1,2,4.5),U(`#3aa08a`,.85),{y:-.55}),E6(t,4.4,6,2.9,4.7,[`#3a8f7c`,`#328070`,`#46a08b`],.6,!0);for(let e of[-1,1])t.dazu(w6(e>0?[3,2.9,n,3,2.9,-2.2,3,4.7,0]:[-3,2.9,-2.2,-3,2.9,n,-3,4.7,0]),U(`#fff6e2`,.92));t.dazu(Q(1.1,2.1,.12),e(`#e8a23a`,.6),{x:-1.6,y:1.05,z:n}),eb(t,1.2,1.7,n,`#e8a23a`,1.5,1),t.dazu(Q(1.7,1.7,.16),B(`#c98f56`),{x:-.2,y:4.1,z:2.5500000000000003}).dazu(new sr(1.45,1.45),U(`#fff`),{x:-.2,y:4.1,z:2.6500000000000004},L.pfoteHell);for(let e=0;e<9;e++){let r=3.4+e*.85;t.dazu(Q(.5,1.05,.06),U([`#fff6e2`,`#f2c14e`,`#7fc4b0`][e%3],.85),{x:r,y:.45,z:n}).dazu(Q(.5,1.05,.06),U([`#7fc4b0`,`#fff6e2`,`#f2c14e`][e%3],.85),{x:r,y:.45,z:-2.2-1.6})}for(let e of[n,-2.2-1.6])t.dazu(Q(7.6,.1,.1),B(`#a97a4a`),{x:6.9,y:.65,z:e-.06});return rb(t,5,-2,0),rb(t,7.6,-2.1,1),ib(t,6.2,.9),t},5.5,260,{fernAb:40}),huette0:$(()=>rb(void 0,0,0,0),.9,90),huette1:$(()=>rb(void 0,0,0,1),.9,90),huette2:$(()=>rb(void 0,0,0,2),.9,90),naepfe:$(()=>ib(),.7,60,{fernAb:12}),futter:$(function(){let t=new D;for(let e of[-1.1,1.1])t.dazu(Q(.13,2.3,.13),B(`#a97a4a`),{x:e,y:1,z:-.6}).dazu(Q(.13,2,.13),B(`#a97a4a`),{x:e,y:.9,z:.6});return t.dazu(Q(2.8,.1,1.9),e(`#3aa08a`,.7),{y:2.02,rx:.2}).dazu(Q(2.3,.14,1.3),B(`#d8a869`),{y:.05}).dazu(Q(2.2,1,.07),B(`#c98f56`),{y:.75,z:-.6}),t.dazu(new sr(.7,.7),U(`#fff`),{y:.85,z:-.55},L.pfoteHell).dazu(Q(1.5,.5,.08),B(`#f0dcb4`),{y:2.35,z:.75}).dazu(new sr(.44,.44),U(`#fff`),{x:-.4,y:2.35,z:.8},L.knochen).dazu(new sr(.44,.44),U(`#fff`),{x:.4,y:2.35,z:.8},L.fisch),ib(t,0,.3),t.dazu(M([[.26,0],[.32,.3],[.24,.62],[.3,.7]],9),U(`#d9b98c`,.98),{x:.8,y:.1,z:-.3}),t},1.5,110,{hoch:!0}),bild0:$(()=>ab(0),.7,90,{hoch:!0}),bild1:$(()=>ab(1),.7,90,{hoch:!0}),bild2:$(()=>ab(2),.7,90,{hoch:!0}),bild3:$(()=>ab(3),.7,90,{hoch:!0}),bild4:$(()=>ab(4),.7,90,{hoch:!0}),heu:$(function(){let e=new D;e.dazu(M([[1.35,-.4],[1.5,.25],[1.62,.9],[1.3,1.9],[.72,2.8],[.16,3.3],[.001,3.4]],11),b6).dazu(H(.05,.07,1.2,5),B(`#7a5431`),{y:3.7,rz:.06});for(let t=0;t<9;t++){let n=t*2.4,r=.4+e4(t)*1.8,i=1.6-r*.22;e.dazu(new _e(.16,.7,3),{farbe:t%2?`#f0cc70`:`#c79d42`,rau:.95,holz:1},{x:Math.sin(n)*i,y:r,z:Math.cos(n)*i,rx:2.8,ry:n})}return e},1.7,220,{hoch:!0,fernAb:30}),wagen0:$(()=>sb(0),1.7,120,{hoch:!0}),wagen1:$(()=>sb(1),1.7,120),wagen2:$(()=>sb(2),1.7,120),koerbe:$(function(){let t=new D,n=[[`#d8352a`,`#e2574a`],[`#ef8a25`,`#f2a040`],[`#7fae4a`,`#94c058`],[`#8a4a8f`,`#a060a5`]];for(let r=0;r<4;r++){let i=r%2*.85-.42,a=Math.floor(r/2)*.7-.35;r%3?t.dazu(M([[.24,0],[.36,.3],[.33,.32]],10),{farbe:`#c99a5a`,rau:.95,holz:1},{x:i,z:a}):t.dazu(Q(.74,.34,.56),B(`#d2a066`),{x:i,z:a,y:.17});for(let o=0;o<7;o++)t.dazu(P(.12,6,4),e(n[r][o%2],.5),{x:i+Math.sin(o*.9)*.2*!!o,z:a+Math.cos(o*.9)*.17*!!o,y:.34+(o?0:.1)})}return t},.9,70,{fernAb:14}),beet:$(function(){let t=new D;t.dazu(Q(5.2,.9,6.4),U(`#8a5c38`,.98),{y:-.34});for(let n=0;n<4;n++){let r=-1.9+n*1.27;t.dazu(H(.32,.45,6,5),U(`#74492b`,.98),{x:r,y:.08,rx:y6/2,sz:.5});for(let i=0;i<8;i++){let a=-2.7+i*.77;if(n===1){t.dazu(K([r,.1,a],[r,1.25,a],.03,3),B(`#c79a66`)).dazu(C6(.3),U(`#4f8a3a`,.95),{x:r,y:.75,z:a,sy:1.5});for(let n=0;n<3;n++)t.dazu(P(.09,5,3),e(`#e23a2a`,.4),{x:r+.22*Math.sin(n*2.1),y:.5+n*.24,z:a+.24*Math.cos(n*2.1)})}else if(n===2)for(let e=0;e<4;e++)t.dazu(new _e(.05,.5,3),U(`#6fae3f`,.9),{x:r+Math.sin(e*1.6)*.1,y:.42,z:a+Math.cos(e*1.6)*.1,rx:Math.cos(e*1.6)*.4,rz:-Math.sin(e*1.6)*.4});else t.dazu(C6(.27),U(n?`#a8cf5a`:`#7fb08a`,.85),{x:r,y:.36,z:a,sy:.75,ry:i}).dazu(C6(.16),U(n?`#c4e070`:`#a5cfa8`,.85),{x:r,y:.5,z:a})}}return t},3.5,110,{fernAb:18}),apfel:$(()=>cb(`#e0342a`),2,220,{fein:.75,hoch:!0,fernAb:26}),orange:$(()=>cb(`#ff9a22`),2,220,{fein:.75,hoch:!0,fernAb:26}),zitrone:$(()=>cb(`#ffe042`),2,220,{fein:.75,hoch:!0,fernAb:26}),pappel:$(function(){let e=new D;e.dazu(H(.1,.2,3,5),B(`#8a6a48`),{y:1.2});for(let t=0;t<6;t++)e.dazu(C6(1),U([`#6f9f42`,`#82b04c`,`#5f8f3a`][t%3],.95),{x:Math.sin(t*2)*.12,y:2.4+t*1.5,z:Math.cos(t*2)*.12,sx:1.05-t*.12,sz:1.05-t*.12,sy:1.45,ry:t});return e},1.2,300,{hoch:!0,fernAb:40}),hecke:$(function(){let e=new D;for(let t=0;t<6;t++)e.dazu(C6(.75+e4(t)*.25),U([`#5a8a36`,`#6a9c40`,`#4d7a30`][t%3],.95),{x:-2+t*.8,y:.45,z:(e4(t+5)-.5)*.4,ry:t});for(let t=0;t<14;t++)e.dazu(P(.1,4,3),U(t%2?`#ffffff`:`#ff9ac2`,.85),{x:-2.2+t*.35,y:.75+e4(t)*.45,z:.62-e4(t+3)*.2});return e},2.6,130),blumen:$(()=>lb(Eb),.5,50,{wind:.05,fernAb:14}),mohn:$(()=>lb([`#e8402c`,`#f05a3a`,`#3f6fd0`,`#ffffff`]),.5,50,{wind:.05,fernAb:14}),wuestenblume:$(()=>lb([`#ffd23c`,`#ff9ac2`,`#fff0c0`]),.5,50,{wind:.05,fernAb:14}),hochgras:$(()=>ub([`#8fb545`,`#a9c65a`,`#c9cf74`]),.35,48,{wind:.05,fernAb:14}),duerrgras:$(()=>ub([`#d9bf78`,`#c8a860`,`#b9b066`]),.35,48,{wind:.05,fernAb:14}),schilf:$(h2,.4,90,{wind:.02}),leine:$(function(){let e=new D;for(let t of[-2,2])e.dazu(H(.05,.07,2.3,5),B(`#a97a4a`),{x:t,y:1.05}).dazu(Q(.07,.07,.6),B(`#a97a4a`),{x:t,y:2.15});e.dazu(Q(4,.02,.02),U(`#efe6d2`),{y:2.12});for(let t=0;t<6;t++){let n=.6+e4(t)*.6;e.dazu(Q(.52,n,.025),U([`#fffaf0`,`#e4574a`,`#5a9be0`,`#f2c14e`,`#8fcf9a`,`#f0a3bd`][t],.95),{x:-1.6+t*.64,y:2.1-n/2})}return e},2.2,90,{wind:.05,fernAb:24,hoch:!0}),schaf:$(()=>pb(!1),.8,130,{fein:.75,fernAb:14}),schafg:$(()=>pb(!0),.8,130,{fein:.75,fernAb:14}),ziege:$(function(){let e=new D;fb(e,{fell:U(`#e9d3ae`,.9),kopf:U(`#a5724a`,.9),bein:U(`#8a5c3a`),h:.72,l:1,dick:.25,hals:[0,.42,.14],ohr:.05});for(let t of[-1,1])e.dazu(K([t*.05,1.22,.62],[t*.12,1.48,.48],.025,4),U(`#6f5c48`));return e.dazu(new _e(.04,.16,4),U(`#a5724a`),{y:1,z:.86,rx:y6}),e},.8,130),reh:$(function(){let e=new D;fb(e,{fell:U(`#b9784a`,.9),kopf:U(`#a86a3e`,.9),bein:U(`#8f5a36`),h:.92,l:1.1,dick:.24,hals:[0,.62,.16],ohr:.24}),e.dazu(P(.1,5,4),U(`#fff4e2`),{y:.98,z:-.6});for(let t=0;t<8;t++)e.dazu(P(.03,4,3),U(`#fff0d8`),{x:(t%2?1:-1)*.19,y:1.06,z:-.35+t*.08});return e},.8,130),esel:$(function(){let e=new D;fb(e,{fell:U(`#a39a90`,.95),kopf:U(`#b5aca0`,.95),bein:U(`#8d857c`),h:.98,l:1.4,dick:.33,hals:[0,.5,.2],ohr:.34}),e.dazu(P(.1,6,4),U(`#f4ece0`),{y:1.42,z:1.12,sz:1.1}).dazu(Q(.76,.07,.7),U(`#c8432f`,.95),{y:1.31}).dazu(Q(.78,.08,.14),U(`#f0b437`,.95),{y:1.315}).dazu(K([0,1,-.75],[0,.55,-.92],.03,4),U(`#5c544c`));for(let t of[-1,1])e.dazu(M([[.18,0],[.26,.3],[.24,.34]],8),{farbe:`#c99a5a`,rau:.95,holz:1},{x:t*.5,y:.85,z:0}).dazu(P(.2,6,4),U(t>0?`#ef8a25`:`#7fae4a`),{x:t*.5,y:1.2,sy:.6});return e},1.1,130,{hoch:!0}),huhn0:$(()=>mb(0),.35,70,{fernAb:14}),huhn1:$(()=>mb(1),.35,70,{fernAb:14}),huhn2:$(()=>mb(2),.35,70,{fernAb:14}),ente0:$(()=>hb(0),.4,90),ente1:$(()=>hb(1),.4,90),storch:$(function(){let e=new D,t=U(`#fffaf0`,.9),n=U(`#2a2a30`,.9),r=U(`#e8502c`,.6);e.dazu(P(.2,8,5),t,{sz:2.2}).dazu(K([0,.03,.36],[0,.1,.85],.06,5),t).dazu(P(.09,6,4),t,{y:.1,z:.9}).dazu(new _e(.035,.42,4),r,{y:.08,z:1.15,rx:y6/2});for(let i of[-1,1])e.dazu(Q(.75,.03,.42),t,{x:i*.5,y:.08,rz:i*.12}).dazu(Q(.6,.025,.36),n,{x:i*1.12,y:.13,z:-.06,rz:i*.05}).dazu(Q(.75,.025,.16),n,{x:i*.5,y:.075,z:-.27,rz:i*.12}).dazu(K([i*.05,-.02,-.4],[i*.05,-.02,-1],.018,3),r);return e},.5,300,{fernAb:60,schatten:!1}),flecht:$(function(){let e=new D;for(let t=0;t<5;t++)e.dazu(H(.05,.06,1.3,5),B(`#7a5431`),{x:-1.4+t*.7,y:.5});for(let t=0;t<7;t++)for(let n=0;n<4;n++){let r=(n+t)%2?.06:-.06;e.dazu(K([-1.4+n*.7,.14+t*.13,r],[-.7+n*.7,.14+t*.13,-r],.05,4),B([`#b98a56`,`#a5764a`,`#c79a66`][(t+n)%3]))}return e},.4,130),latten:$(()=>gb([`#fffaf0`,`#fffaf0`,`#bfe0ea`]),.4,130),latten2:$(()=>gb([`#e8503c`,`#f2c14e`,`#4f9ac0`,`#6fae5a`]),.4,130),steg:$(function(){let e=new D,t=[B(`#c98f56`),B(`#b67c48`)];for(let n=0;n<10;n++)e.dazu(Q(1.5,.08,.46),t[n%2],{y:.42,z:n*.5});for(let t of[-.7,.7])for(let n of[.2,2.4,4.6])e.dazu(H(.09,.09,2.4,6),B(`#8d5e35`),{x:t,y:-.2,z:n});return e},1,120),rosen:$(function(){let e=new D;for(let t=0;t<8;t++){let n=t*2.4,r=.36*Math.sqrt(t);if(e.dazu(new Ti(.26+e4(t)*.12,9,.3,5.6),U(t%2?`#5fa04a`:`#74b456`,.6),{x:Math.sin(n)*r,y:.03,z:Math.cos(n)*r,rx:-y6/2,ry:0}),t%3==0)for(let t=0;t<5;t++)e.dazu(new _e(.06,.2,4),U(`#ffc2dc`,.7),{x:Math.sin(n)*r+Math.sin(t*1.26)*.08,y:.1,z:Math.cos(n)*r+Math.cos(t*1.26)*.08,rx:Math.cos(t*1.26)*.7,rz:-Math.sin(t*1.26)*.7})}return e},1,80),traenke:$(function(){let e=new D;return e.dazu(Q(2.4,.55,.8),S6[0],{y:.25}).dazu(Q(2.1,.04,.54),U(`#5fb8d0`,.08),{y:.53}).dazu(Q(.3,1.5,.3),B(`#8d5e35`),{x:0,y:.7,z:-.55}).dazu(K([0,1.15,-.5],[0,1.02,-.05],.05,5),T(`#b0803a`)).dazu(K([0,1,-.06],[0,.55,0],.03,4),U(`#bfeaf4`,.1)),e},1.3,100),vogelhaus:$(function(){let t=new D;t.dazu(H(.05,.07,1.9,5),B(`#8d5e35`),{y:.9}).dazu(Q(.5,.45,.45),e(`#f2c14e`,.7),{y:2.05}).dazu(H(.09,.09,.04,8),x6,{y:2.08,z:.23,rx:y6/2});for(let n of[-1,1])t.dazu(Q(.42,.05,.62),e(`#c8432f`,.7),{x:n*.15,y:2.38,rz:-n*.7});return t},.4,90,{hoch:!0}),ruine:$(function(){let e=new D;for(let t=0;t<9;t++)for(let n=0;n<12;n++){let r=(n+t%2*.5)/12*y6*2,i=5+4*Math.sin(r+.6)**2*(r<y6?1:.4);t>i||t<3&&n===3||e.dazu(Q(1.62,1.02,.8),S6[(n*3+t)%4],{x:Math.cos(r)*2.9,y:t-.6,z:Math.sin(r)*2.9,ry:y6/2-r})}for(let t=0;t<14;t++){let n=1.2+e4(t)*1.6;e.dazu(C6(.5+e4(t+4)*.3),U(t%2?`#5a8a36`:`#6f9f42`,.95),{x:Math.cos(n)*3.3,y:.3+t*.42,z:Math.sin(n)*3.3,sy:1.1})}for(let t=0;t<7;t++)_b(e,4.4+e4(t)*2.6,.1,(e4(t+9)-.5)*5,.9,.7,.7,t);for(let t=0;t<5;t++)_b(e,4+t*1.7,.6-t*.12,-2.2,1.8,2.6-t*.35,.8,t);return e},6,320,{fernAb:60,hoch:!0}),aquaedukt:$(()=>vb(7),12,380,{fernAb:70}),kapelle:$(()=>yb(),4.4,320,{fernAb:50}),kuppel:$(function(){let t=new D,n=U(`#f4e6c8`,.9),r=U(`#d9c39a`,.92),i=U(`#5f9aa0`,.55),a={farbe:`#d9a84a`,rau:.3,metall:.8},o=(e,n,r,o)=>{t.dazu(new te(e,ni()>.5?16:10,6,0,y6*2,0,y6/2),i,{x:n,y:r,z:o,sy:.86}).dazu(H(.05,.09,e*.35,5),a,{x:n,y:r+e*.98,z:o})};t.dazu(Q(15,10,15),n,{y:2.5}).dazu(Q(15.6,.5,15.6),r,{y:7.6}).dazu(H(5.6,6.2,3,12),n,{y:9}).dazu(H(5.8,5.8,.4,12),r,{y:10.5}),o(5.6,0,10.6,0);for(let[e,r]of[[-5,5],[5,5],[-5,-5],[5,-5]])t.dazu(H(2.1,2.2,1,9),n,{x:e,y:8.2,z:r}),o(2.1,e,8.7,r);for(let n=0;n<5;n++)t.dazu(Q(1.5,2.6,.2),U(`#4a6a78`,.4),{x:-5.6+n*2.8,y:2.6,z:7.5}).dazu(H(.75,.75,.2,10),U(`#4a6a78`,.4),{x:-5.6+n*2.8,y:3.9,z:7.5,rx:y6/2}).dazu(Q(2,.24,.4),e(`#1f7f8c`,.5),{x:-5.6+n*2.8,y:5.1,z:7.5});for(let e of[-9.4,9.4])bb(t,e,6.4);return t},11,420,{fernAb:70}),minarett:$(()=>bb(),1.8,420,{fernAb:60}),tauben:$(function(){let e=new D;e.dazu(H(.3,.42,3.2,8),U(`#efe0be`,.9),{y:1.5}).dazu(H(1,.8,1.5,8),U(`#fff4dc`,.9),{y:3.7}).dazu(H(.05,1.35,1.1,8),U(`#c0603a`,.9),{y:5});for(let t=0;t<8;t++){let n=(t+.5)*y6/4;e.dazu(Q(.26,.34,.1),x6,{x:Math.sin(n)*.88,y:3.8,z:Math.cos(n)*.88,ry:n}).dazu(Q(.4,.06,.3),B(`#a9703f`),{x:Math.sin(n)*.98,y:3.55,z:Math.cos(n)*.98,ry:n}),t%2&&e.dazu(P(.13,6,4),U(t%4==1?`#ffffff`:`#a9b4c4`,.8),{x:Math.sin(n)*1.08,y:3.7,z:Math.cos(n)*1.08,sz:1.3,ry:n}).dazu(P(.07,5,3),U(`#8fa0b8`),{x:Math.sin(n)*1.2,y:3.86,z:Math.cos(n)*1.2})}return e},1.3,130,{hoch:!0}),teppiche:$(function(){let e=new D;for(let t of[-2.1,2.1])e.dazu(K([t,0,-.4],[t,2.7,0],.07,5),B(`#7d4f30`)).dazu(K([t,0,.4],[t,2.7,0],.07,5),B(`#7d4f30`));e.dazu(K([-2.3,2.7,0],[2.3,2.7,0],.07,5),B(`#8d5c38`));for(let t=0;t<3;t++)Sb(e,-1.35+t*1.35,1.65,.07,1.2,2,t);for(let t=0;t<5;t++)e.dazu(H(.16,.16,1.3,8),U(xb[t%4][t%3],.98),{x:-1.4+t*.36,y:.16+t%2*.24,z:.85,rx:y6/2});return e},1.6,100,{hoch:!0}),kissen:$(function(){let e=new D;Sb(e,0,.04,0,2.6,1.7,1,{rx:-y6/2});for(let t=0;t<5;t++)e.dazu(Q(.55,.24,.5,.1,2),U([`#c8322a`,`#1f7f8c`,`#f0a92f`,`#7a3f86`,`#fff0cf`][t],.95),{x:-1+t*.5,y:.18+t%2*.08,z:-.5,ry:t*.4});return e.dazu(Q(.8,.24,.5),B(`#8d5c38`),{x:.1,y:.18,z:.35}),ib(e,-.8,.5),e},1.3,70,{fernAb:16}),kruege:$(function(){let t=new D;for(let n=0;n<6;n++){let r=.8+e4(n)*.8;t.dazu(M([[.13,0],[.28,.25],[.23,.52],[.12,.66],[.19,.76]],10),n%3==2?e(n%2?`#1f7f8c`:`#2f5fa0`,.25):U([`#c9703f`,`#b55c33`][n%2],.85),{x:-1.3+n*.52,z:e4(n+4)*.4,sx:r,sy:r,sz:r}),n%3==0&&t.dazu(C6(.3*r),U(`#5f9440`,.95),{x:-1.3+n*.52,y:.95*r,z:e4(n+4)*.4}).dazu(P(.12,5,3),U(`#f04aa0`),{x:-1.2+n*.52,y:1.15*r,z:e4(n+4)*.4+.15})}return t},1.2,70,{fernAb:14}),karren:$(function(){let t=new D;t.dazu(Q(2,.35,1.1),e(`#c8432f`,.6),{y:.95}).dazu(Q(2.02,.1,1.12),e(`#f0b437`,.6),{y:.95});for(let e of[-1,1])ob(t,e*.2,.48,e*.62,.46,`#f0b437`);for(let e of[-.4,.4])t.dazu(K([1,.95,e],[1.8,1.05,e],.04,4),B(`#8d5c38`));t.dazu(K([.9,.8,0],[.9,0,0],.05,4),B(`#8d5c38`));for(let n=0;n<18;n++)t.dazu(P(.14,6,4),e(n%6<3?`#ef8a25`:`#c8283a`,.45),{x:-.8+n%6*.32,y:1.2+(Math.floor(n/6)===1?.12:0),z:-.3+Math.floor(n/6)*.3});t.dazu(H(.035,.035,2.2,5),B(`#8d5c38`),{x:-.8,y:2,z:-.4});for(let n=0;n<8;n++)t.dazu(new _e(1.35,.5,1,1,!0,n/8*y6*2,y6/4),e(n%2?`#fff4de`:`#1f8a8c`,.85),{x:-.8,y:3,z:-.4});return t},1.5,100,{hoch:!0}),reben:$(function(){let e=new D;for(let t of[-3,0,3])e.dazu(H(.05,.06,1.5,4),B(`#8d6a45`),{x:t,y:.6});e.dazu(Q(6,.03,.03),U(`#6a6a66`),{y:1.1});for(let t=0;t<8;t++){let n=-2.7+t*.77;e.dazu(K([n,-.1,0],[n+.08,.7,0],.05,4),B(`#6b4a2c`)).dazu(C6(.42),U([`#6f9f3c`,`#86b048`,`#5f8f36`][t%3],.95),{x:n,y:.98,z:0,sz:.65,sy:.75,ry:t}).dazu(new _e(.1,.3,5),U(`#6a3f86`,.6),{x:n+.12,y:.68,z:.2,rx:y6})}return e},1.4,150,{fernAb:24}),terrasse:$(function(){let e=new D;for(let t=0;t<4;t++)for(let n=0;n<7;n++)e.dazu(Q(.92,.5,.6),S6[(n*2+t*3)%4],{x:-2.7+n*.9+t%2*.2,y:-.55+t*.46,z:e4(n+t*7)*.12,ry:(e4(n*3+t)-.5)*.12});for(let t=0;t<4;t++)e.dazu(C6(.3),U(t%2?`#7f9f5a`:`#d85a9a`,.95),{x:-2.4+t*1.6,y:1.12,z:.1,sy:.6});return e},1.2,170,{fernAb:26}),strand0:$(()=>Cb(0),1.9,200,{fernAb:30}),strand1:$(()=>Cb(1),1.9,200,{fernAb:30}),strand2:$(()=>Cb(2),1.9,200,{fernAb:30}),totholz:$(function(){let e=new D,t=B(`#a08a70`,.95);e.dazu(H(.2,.5,6,8),t,{y:2.7,rz:.04}).dazu(H(.01,.22,.9,5),t,{x:-.12,y:6,rz:.3});for(let[n,r,i]of[[3.4,.6,1.4],[4.4,3.4,1.1],[2.5,4.6,.8]])e.dazu(K([0,n,0],[Math.sin(r)*i,n+.7,Math.cos(r)*i],.09,4),t);for(let[t,n]of[[2.2,.15],[3.6,.12]])e.dazu(H(n,n,.06,7),x6,{y:t,z:.38,rx:y6/2});for(let t=0;t<5;t++)e.dazu(P(.26,7,4),U(t%2?`#e2a04a`:`#f0c070`,.9),{x:.3*Math.sin(t),y:.6+t*.32,z:.36,sy:.3});e.dazu(P(.12,6,5),U(`#2a2a2e`),{x:.34,y:4.1,z:.18,sy:1.7}).dazu(P(.09,6,4),U(`#d8352a`),{x:.36,y:4.34,z:.2});for(let t=0;t<6;t++)e.dazu(P(.22,6,4),U(`#7a9a42`,.95),{x:Math.sin(t*1.05)*.5,y:.1,z:Math.cos(t*1.05)*.5,sy:.6});return e},.8,150,{hoch:!0}),moos:$(function(){let e=new D;for(let t=0;t<4;t++)e.dazu(new l(1-t*.16,0),U([`#8a867a`,`#78756a`,`#98948a`][t%3],.95),{x:(t%2?1:-1)*t*.4,y:.3+(t===0?.15:0),z:e4(t)*.8-.4,ry:t,rx:t*2,sy:.8});for(let t=0;t<6;t++)e.dazu(C6(.5),U(t%2?`#6d9636`:`#82a848`,.98),{x:(e4(t)-.5)*1.6,y:.95-Math.abs(e4(t)-.5)*.5,z:(e4(t+5)-.5)*.9,sy:.32});return e},1.5,120),zelt:$(function(){let t=new D;t.dazu(w6([-1.4,0,1.3,0,1.9,1.3,0,1.9,-1.3,-1.4,0,1.3,0,1.9,-1.3,-1.4,0,-1.3]),e(`#e8a23a`,.85)).dazu(w6([1.4,0,-1.3,0,1.9,-1.3,0,1.9,1.3,1.4,0,-1.3,0,1.9,1.3,1.4,0,1.3]),e(`#d9722f`,.85)).dazu(w6([-1.4,0,-1.3,0,1.9,-1.3,1.4,0,-1.3]),e(`#c9602a`,.85)).dazu(w6([-1.4,0,1.3,-.3,0,1.3,0,1.9,1.3]),e(`#ffe0a0`,.85)).dazu(w6([.3,0,1.3,1.4,0,1.3,0,1.9,1.3]),e(`#ffe0a0`,.85));for(let e=0;e<8;e++)t.dazu(new l(.16,0),U(`#8d877c`),{x:2.4+Math.sin(e*.785)*.55,y:.06,z:1.8+Math.cos(e*.785)*.55});for(let e=0;e<4;e++)t.dazu(K([2.4+Math.sin(e*1.57)*.35,.05,1.8+Math.cos(e*1.57)*.35],[2.4,.6,1.8],.06,4),B(`#7a5431`));return t.dazu(new _e(.2,.55,5),{farbe:`#ff9a2a`,rau:.1},{x:2.4,y:.35,z:1.8}),t},2.6,120),muehle:$(c2,5,400,{fernAb:60}),fluegel:$(l2,1,400,{fernAb:60}),steine:$(()=>db([`#cfc4ae`,`#b5aa94`,`#ddd3be`]),.8,80,{fernAb:16}),brunnen:$(y2,2.4,140,{hoch:!0}),stapel:$(p2,1.3,110),boot:$(w2,2,130)},t8=class{w;nass=[];constructor(e){this.w=e}setz(e,t,n,r,i={}){let a=this.w,o=e8[e],s=a.gelaende,c=i.s??1,l=(i.r??o.r)*c;if(!o)throw Error(`Ding unbekannt: `+e);if(!i.frei&&!a.frei(t,n,l,i.weg??1.2)||a.amAst(t,n,l+.7))return!1;let u=i.y??1e9;if(i.y===void 0){let e=-1e9;for(let[r,i]of[[0,0],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]]){let a=s.hoehe(t+r*l,n+i*l,!0);u=Math.min(u,a),e=Math.max(e,a)}if(e-u>(i.hang??.3+l*.42)||a.art===`kueste`&&u<1.7)return!1}return a.sammler.kennt(e)||a.sammler.art(e,o.bau,o.art),a.sammler.liste(e).push({m:g8(t,u-(i.tief??.05),n,r,c),farbe:i.farbe?new x(i.farbe):void 0}),i.frei||a.belege(t,n,l),!0}rand(e,t,n,r,i={}){let a=this.w,o=typeof t==`string`?[t]:t,s=a.strecke,c=0;a.guete===`niedrig`&&n>12&&(n*=.55);let l=e8[o[0]],u=i.s??[.92,1.12];a.streue(e,n,[r[0]+l.r*u[1]+.6,r[1]+l.r*u[1]+.6],i.r??l.r,e=>{let t=o[c++%o.length],n=e8[t],r=s.naechste(s.haupt,e.x,e.z),l=Math.abs(r.q)-a.rand(r.s);n.hoch&&s.kruemmung(r.s)*e.seite>.011&&l<7||a.art===`kueste`&&e.y<1.7||a.gelaende.nah(e.x,e.z).d<n.r*u[1]*2+.35||(a.sammler.kennt(t)||a.sammler.art(t,n.bau,n.art),a.sammler.liste(t).push({m:g8(e.x,e.y,e.z,i.wirr?a.rnd()*6:e.w+(a.rnd()-.5)*.4,u[0]+a.rnd()*(u[1]-u[0]))}))})}platz(e,t,n,r,i,a={}){let o=this.w,s=o.strecke,c=o.gelaende,l=s.plan.abschnitte.find(t=>t.art===e);if(!l)return 0;let u=(l.bis-l.von+1)%1||1,d=0;for(let e=0;e<t;e++)for(let f=0;f<26;f++){let p=a.bei!==void 0&&f<13?a.bei+(f%2?1:-1)*f*.012:(e+o.rnd())/t,m=((l.von+p*u)%1+1)%1*s.laenge,h=a.seite&&f<18?a.seite:o.rnd()<.5?1:-1;if(s.istAbgrund(m,h))continue;let g=s.punkt(m,h*(o.rand(m)+r+n[0]+o.rnd()*(n[1]-n[0])));if(!o.frei(g.x,g.z,r*.86,Math.min(6,n[0]*.7))||o.amAst(g.x,g.z,r))continue;let _=1e9,v=-1e9;for(let e=0;e<8;e++){let t=c.hoehe(g.x+Math.sin(e*.785)*r*.75,g.z+Math.cos(e*.785)*r*.75,!0);_=Math.min(_,t),v=Math.max(v,t)}if(v-_>(a.hang??.3)*r+.5||o.art===`kueste`&&_<2)continue;let y=Math.atan2(-Math.cos(g.w)*h,Math.sin(g.w)*h),b=Math.cos(y),x=Math.sin(y);i((e,t,n,r=0,i={})=>this.setz(e,g.x+t*b+n*x,g.z-t*x+n*b,y+r,{weg:1.5,...i}),g.x,g.z,y,d),d++;break}return d}regt(e,t){this.w.sammler.regt(e,t)}tier(e,t,n,r){let i=this.w.rnd()*9;e(t,n,r,this.w.rnd()*6,{hang:9,tief:.02})&&this.regt(t,t.startsWith(`huhn`)?(e,t)=>t.multiply(Tb.makeRotationX(Math.max(0,Math.sin(e*2.6+i))*Math.max(0,Math.sin(e*.7+i))*.8)):(e,t)=>t.multiply(Tb.makeRotationY(Math.sin(e*.4+i)*.25)))}hof(e,t,n,r=`apfel`,i){let a=this.w;this.platz(e,t,n,13,(e,t,n,i,o)=>{let s=Math.floor(a.rnd()*3),c=o%2?-1:1;e(`haus`+s,0,0,0,{farbe:[`#ffffff`,`#ffe7b8`,`#ffd2bd`,`#d6e9ff`,`#dff3cf`][Math.floor(a.rnd()*5)]})&&a.rauch.push(nb.clone().applyMatrix4(a.sammler.liste(`haus`+s).at(-1).m)),e(`stall`,c*12,-3,-c*.5),e(`heu`,-c*9,-4),e(`heu`,-c*11.5,-.5),e(`beet`,-c*7.6,6.4),e(`wagen`+o%3,c*6,6.5,1.2),e(`huette`+o%3,c*3.4,6.4,.3),e(`traenke`,c*10,5),e(`vogelhaus`,-c*3,8.5);for(let t=0;t<6;t++)this.tier(e,`huhn`+t%3,c*(1+a.rnd()*7),7.5+a.rnd()*4);for(let t=0;t<4;t++)e(r,(t-1.5)*5,-9-t%2*2.5,t);for(let t=0;t<9;t++)t!==4&&e(o%2?`latten`:`latten2`,-12+t*3,12.4,0,{r:.35})},{bei:i})}weide(e,t,n,r,i=`flecht`,a){let o=this.w;this.platz(e,t,n,11,e=>{for(let t=0;t<6;t++)for(let n of[-1,1])(t!==2||n<0)&&e(i,-7.5+t*3,n*6,0,{r:.3,hang:9,tief:.12});for(let t=0;t<4;t++)for(let n of[-1,1])e(i,n*9,-4.5+t*3,wb/2,{r:.3,hang:9,tief:.12});e(`traenke`,-5.5,3.6),e(`heu`,5.5,-3);for(let t=0;t<10;t++)this.tier(e,r[t%r.length],(o.rnd()-.5)*14,(o.rnd()-.5)*9)},{bei:a,hang:.4})}hain(e,t,n,r){this.platz(e,t,n,10,(e,t,n,i,a)=>{for(let t=0;t<4;t++)for(let n=0;n<3;n++)e(r,-7.5+t*5,-5+n*5,t*2+n,{hang:9,tief:.3,s:.9+this.w.rnd()*.25});e(`koerbe`,0,8.2),e(`wagen1`,5,8.4,1.3),a%2&&e(`huette1`,-5,8)},{hang:.42})}heim(e,t,n,r){this.platz(e,t,n,9,e=>{if(e(`tierheim`,-2.5,-2)){e(`futter`,6,5.4,-.3),e(`naepfe`,-2,5.4),e(`bild0`,-6.5,5,.2);for(let[t,n]of[[-3,6.4],[-1,6.5],[-2,7.2],[5.4,7.6],[6.8,7.4]])this.gastAn(e,t,n)}},{bei:r,hang:.34})}gastAn(e,t,n){if(e(`hochgras`,t,n,0,{s:.6})){let e=this.w.sammler.liste(`hochgras`).pop().m.elements;this.w.gaeste.push({x:e[12],y:e[13]+.03,z:e[14],w:Math.atan2(e[8],e[0])+wb+(this.w.rnd()-.5)})}}weiher(e,t,n,r,i){let a=this.w;this.platz(e,t,n,r+3,(e,t,n)=>{if(!a.gelaende.weiher(t,n,r))return;let i=a.gelaende.mulden.at(-1);this.nass.push(i);for(let t=0;t<4;t++)e(`rosen`,(a.rnd()-.5)*r,(a.rnd()-.5)*r,t,{y:i.y,tief:0});for(let t=0;t<6;t++){let n=`ente`+t%2,o=r*(.25+a.rnd()*.45),s=a.rnd()*6;e(n,.1*t,0,0,{y:i.y,frei:!0})&&this.regt(n,(e,t)=>{let n=s+e*.6/o;t.makeRotationY(n+wb/2).setPosition(i.x+Math.sin(n)*o,i.y+Math.sin(e*2+s)*.02,i.z+Math.cos(n)*o)})}for(let e=0;e<26;e++){let e=a.rnd()*6.28;Math.abs(e-wb)>.5&&this.setz(`schilf`,i.x+Math.sin(e)*(r-.2),i.z+Math.cos(e)*(r-.2),e,{y:i.y-.15,frei:!0,s:.8+a.rnd()*.5})}e(`steg`,0,r+1.6,wb,{y:i.y,frei:!0,tief:0}),a.belege(i.x,i.z,r+1)},{bei:i,hang:.34})}muehle(e,t,n,r){this.platz(e,t,n,6,(e,t,n,r,i)=>{if(!e(`muehle`,0,0,.4))return;let a=this.w.sammler.liste(`muehle`).at(-1).m.elements;this.setz(`fluegel`,a[12]+a[8]*2.6,a[14]+a[10]*2.6,Math.atan2(a[8],a[0]),{y:a[13]+8.3,frei:!0,tief:0})&&this.regt(`fluegel`,(e,t)=>t.multiply(Tb.makeRotationZ(e*(.55+i*.13))))},{bei:r})}eins(e,t,n,r,i={}){this.platz(t,n,r,e8[e].r,t=>t(e,0,0,i.dreh??0,{hang:99,tief:i.tief??.2}),{bei:i.bei,hang:i.hang??.45,seite:i.seite})}stoerche(e,t,n){let r=this.w.strecke,i=r.plan.abschnitte.find(t=>t.art===e);for(let e=0;e<t;e++){let t=r.punkt((i.von+.05)%1*r.laenge,30),a=t.y+n+e*2,o=e*2.1,s=18+e*5;this.setz(`storch`,t.x,t.z,0,{y:a,frei:!0}),this.regt(`storch`,(e,n)=>{let r=o+e*4.5/s;n.makeRotationFromEuler(new lt(0,r+wb/2,-.32,`YXZ`)).setPosition(t.x+Math.sin(r)*s,a+Math.sin(e*.3+o)*2,t.z+Math.cos(r)*s)})}}futtergruppen(e,t){for(let n of this.w.strecke.plan.abschnitte)n.art!==`tunnel`&&n.art!==`klamm`&&this.platz(n.art,e,t,1.7,(e,t,n,r,i)=>{if(e(`naepfe`,0,.2,0,{weg:.5}))for(let[t,n]of[[-1.1,-.5],[.05,-1.05],[1.15,-.4]])this.gastAn(e,t,n);i%2&&e(`bild`+Math.floor(this.w.rnd()*5),-1.9,-1.2,.2)},{hang:.6})}wasser(){if(!this.nass.length)return;let e=this.nass.map(e=>{let t=new Ti(e.r+1.1,34).rotateX(-wb/2).translate(e.x,e.y,e.z),n=t.attributes.position,r=t.attributes.uv;for(let e=0;e<n.count;e++)r.setXY(e,e?.62:0,0);return t});this.w.gruppe.add(new bt(vi(e),v8(this.w.wind,!0)))}},n8=new WeakMap;function r8(e){let t=new t8(e),n=e.belegt.length;n8.set(e,t);let r=e.strecke.laenge;for(let[t,n,i]of{dorf:[[.265,-17,7],[.052,3.6,4],[.088,-3.6,4],[.68,4,6],[.68,-4,6],[.703,4,7],[.703,-4,7],[.725,4,6],[.725,-4,6]],bardenas:[[.418,-7.5,7],[.45,3.6,4],[.505,13,8],[.825,3.4,4],[.785,-3.4,4],[.862,1.6,2.5],[.862,-1.6,2.5]],wald:[[.585,1.8,4],[.585,-1.8,4]],basar:[],kueste:[[.5,-17,7],[.835,9,6],[.645,1.4,2.5],[.645,-1.4,2.5]]}[e.art]){let a=e.strecke.punkt(t*r,n+Math.sign(n)*e.rand(t*r));e.belege(a.x,a.z,i)}if(e.art===`wald`&&e.gelaende.bach){let t=e.gelaende.bachOrt(e.rand(e.strecke.plan.bach.bei*r)+9.5),n=e.gelaende.bach.w;e.belege(t.x+Math.sin(n)*5.4,t.z+Math.cos(n)*5.4,7)}let i=e.belegt.slice(n);if(e.art===`dorf`){t.weiher(`feld`,1,[9,22],9,.3),t.weiher(`bach`,1,[12,24],8,.15),t.heim(`bach`,1,[4,12],.75),t.heim(`wald`,1,[5,14],.3),t.hof(`feld`,3,[12,36],`apfel`),t.weide(`feld`,3,[6,24],[`schaf`,`schafg`,`schafg`]),t.hain(`feld`,2,[10,34],`apfel`),t.muehle(`feld`,1,[22,45],.8),t.hof(`hof`,2,[12,36],`apfel`),t.weide(`hof`,2,[8,30],[`schafg`,`ziege`,`schaf`]),t.hof(`kern`,2,[26,55]),t.hof(`bach`,1,[14,36]),t.weide(`bach`,2,[6,28],[`ziege`,`schaf`]),t.hain(`kern`,2,[22,46],`apfel`),t.muehle(`bach`,1,[24,50]),t.eins(`ruine`,`wald`,1,[8,22],{bei:.65}),t.eins(`kapelle`,`feld`,1,[34,60],{bei:.55}),t.eins(`kapelle`,`wald`,1,[20,40],{bei:.2}),t.hof(`wald`,2,[16,40]);for(let e of[`feld`,`hof`,`bach`,`kern`])t.eins(`heu`,e,9,[5,45]),t.eins(`pappel`,e,9,[22,60]),t.eins(`hecke`,e,8,[6,40]),t.eins(`apfel`,e,5,[8,40]);t.stoerche(`feld`,3,24),t.stoerche(`bach`,2,20)}else if(e.art===`bardenas`){for(let e of[`schaefer`,`fluss`,`ebene`])t.nass.length||t.weiher(e,3,[6,30],6);t.eins(`aquaedukt`,`ebene`,1,[22,44],{bei:.75,hang:.5,tief:-1.2}),t.eins(`ruine`,`ebene`,1,[10,26],{bei:.3}),t.eins(`ruine`,`fluss`,1,[12,30],{bei:.7,hang:.8}),t.eins(`kapelle`,`schaefer`,1,[16,36],{bei:.3}),t.eins(`kapelle`,`fluss`,1,[16,40],{bei:.25,hang:.7}),t.weide(`schaefer`,3,[5,24],[`schaf`,`schafg`,`ziege`,`schafg`]),t.weide(`ebene`,2,[8,30],[`ziege`,`schafg`]),t.heim(`schaefer`,1,[4,14],.7),t.heim(`ebene`,1,[5,16],.55),t.hof(`schaefer`,1,[14,36],`orange`),t.hain(`schaefer`,2,[12,34],`orange`),t.muehle(`ebene`,2,[18,46]),t.muehle(`kante`,1,[14,36]);for(let e of[`ebene`,`schaefer`,`kante`,`fluss`])t.eins(`esel`,e,3,[3,16]),t.eins(`pappel`,e,4,[16,50]);t.stoerche(`ebene`,4,26),t.stoerche(`fluss`,2,26)}else if(e.art===`wald`){t.weiher(`lichtung`,1,[5,14],7,.35),t.heim(`lichtung`,1,[4,12],.72),t.weide(`lichtung`,1,[5,16],[`schafg`,`ziege`,`schaf`],`flecht`,.15),t.eins(`ruine`,`hochwald`,1,[4,12],{bei:.8,hang:.8}),t.eins(`ruine`,`schonung`,1,[5,16],{bei:.6,hang:.8}),t.hof(`schonung`,1,[5,18]),t.eins(`zelt`,`lichtung`,2,[2,8]),t.eins(`zelt`,`hochwald`,2,[2,6],{hang:.7}),t.eins(`zelt`,`schonung`,1,[2,6]);for(let[e,n]of[[`lichtung`,5],[`schonung`,6],[`hochwald`,5],[`senke`,4]])t.eins(`reh`,e,n,[4,15],{hang:1.2});for(let[e,n]of[[`senke`,7],[`hochwald`,8],[`schonung`,4],[`hang`,5],[`lichtung`,3]])t.eins(`totholz`,e,n,[1.6,11],{hang:2})}else if(e.art===`basar`)t.eins(`kuppel`,`platz`,1,[7,26],{bei:.6,hang:.8,tief:.6}),t.eins(`kuppel`,`daecher`,1,[9,34],{bei:.5,hang:.8,tief:.6}),t.eins(`kuppel`,`gewuerze`,1,[9,30],{bei:.4,hang:.8,tief:.6}),t.eins(`minarett`,`stoffe`,2,[6,16]),t.eins(`minarett`,`treppen`,2,[6,18]),t.eins(`minarett`,`hof`,2,[6,18]),t.eins(`tauben`,`platz`,2,[.8,2]),t.eins(`tauben`,`hof`,2,[.8,2.4]),t.eins(`karren`,`platz`,5,[.3,2.4]),t.eins(`karren`,`hof`,3,[.3,2]),t.eins(`teppiche`,`stoffe`,7,[.1,.5]),t.eins(`teppiche`,`hof`,3,[.2,1]),t.eins(`esel`,`platz`,2,[.5,2]),t.eins(`esel`,`hof`,2,[.5,2]),t.eins(`kissen`,`platz`,5,[.3,2]),t.stoerche(`platz`,3,26),i8(t);else{t.weiher(`oliven`,1,[10,26],7),t.heim(`oliven`,1,[4,14],.2),t.heim(`serpentinen`,1,[4,16],.12),t.hof(`oliven`,2,[12,38],`zitrone`),t.hof(`serpentinen`,2,[8,34],`orange`),t.hain(`serpentinen`,3,[8,34],`orange`),t.hain(`zentrum`,2,[10,34],`zitrone`),t.weide(`oliven`,2,[6,26],[`ziege`,`schafg`]),t.weide(`zentrum`,1,[8,26],[`ziege`,`esel`],`latten`),t.muehle(`oliven`,2,[20,48]),t.muehle(`dorfweiss`,1,[30,60]),t.eins(`aquaedukt`,`serpentinen`,1,[24,52],{bei:.6,hang:.5,tief:-1.2}),t.eins(`ruine`,`klippe`,1,[8,26],{hang:.8}),t.eins(`ruine`,`serpentinen`,1,[14,36],{bei:.85,hang:.7}),t.eins(`kapelle`,`serpentinen`,1,[12,34],{bei:.35});for(let[e,n]of[[`serpentinen`,5],[`oliven`,2],[`zentrum`,2]])t.platz(e,n,[5,34],10,e=>{for(let t=0;t<4;t++)for(let n=0;n<3;n++)e(`reben`,-6+n*6,-7+t*3.6,0,{hang:9,tief:.35});for(let t=0;t<3;t++)e(`terrasse`,-6+t*6,7,0,{hang:9,tief:.2})},{hang:.6});for(let n=0,r=0;n<700&&r<16;n++){let n=-160+e.rnd()*260,i=-250+e.rnd()*440,a=e.gelaende.hoehe(n,i);a<1.1||a>2.6||e.gelaende.nah(n,i).d<7||!e.frei(n,i,2.4,3)||(e.belege(n,i,2.4),t.setz(`strand`+r%3,n,i,e.rnd()*6,{y:a-.1,frei:!0})&&r++)}t.stoerche(`serpentinen`,3,26)}for(let t of i)e.belegt.splice(e.belegt.indexOf(t),1)}function i8(e){for(let t of[`platz`,`stoffe`,`treppen`,`daecher`,`hof`,`gewuerze`])e.rand(t,[`kruege`,`koerbe`,`kissen`],9,[0,.4]),e.rand(t,[`bild0`,`bild1`,`bild2`,`bild3`,`bild4`],3,[0,.3]);e.rand(`hof`,[`karren`,`huette1`,`teppiche`],7,[0,1]),e.rand(`gewuerze`,`karren`,5,[0,.3]),e.rand(`treppen`,[`teppiche`,`esel`],6,[0,.4]),e.rand(`stoffe`,`teppiche`,6,[0,.3]),e.rand(`daecher`,[`karren`,`teppiche`],5,[0,.3]),e.rand(`platz`,[`tauben`,`karren`,`teppiche`],7,[.3,2])}function a8(e,t){let n=e.strecke;for(let r=0;r<t;r++){let i=(r+e.rnd())/t*n.laenge,a=r%3?1:-1;if(n.istAbgrund(i,a)||n.kruemmung(i)*-a>.009||n.kruemmung(i+3)*-a>.009||n.kruemmung(i-3)*-a>.009)continue;let o=n.punkt(i,a*(e.rand(i)+.42));e.amAst(o.x,o.z,1.8)||e.guete===`niedrig`&&r%2||e.gaeste.push({x:o.x,y:o.y+.65,z:o.z,w:Math.atan2(-Math.cos(o.w)*a,Math.sin(o.w)*a)+(e.rnd()-.5)*1.6,katze:!0})}}function o8(e){let t=n8.get(e),n=e.strecke.plan.abschnitte.map(e=>e.art),r=[`bild0`,`bild1`,`bild2`,`bild3`,`bild4`];n8.delete(e),t.wasser(),t.futtergruppen(e.art===`basar`?2:3,e.art===`basar`?[.1,.8]:[.5,3.5]);for(let i of n)if(i!==`tunnel`){let n=i===`klamm`||i===`schlucht`,a=e.art===`basar`||i===`dorfweiss`;if(t.rand(i,r,n?2:4,[.4,1.2]),e.art===`basar`)continue;if(a){t.rand(i,`kruege`,9,[0,.7]),t.rand(i,`koerbe`,8,[0,.8]),t.rand(i,`kissen`,4,[.1,1]);continue}t.rand(i,`steine`,12,[.4,14],{wirr:!0,s:[.7,1.5]}),e.art===`dorf`&&(t.rand(i,[`blumen`,`mohn`],60,[0,3.5],{wirr:!0,s:[1,1.9]}),t.rand(i,[`mohn`,`blumen`],40,[4,20],{wirr:!0,s:[1.2,2]}),t.rand(i,`hecke`,4,[.6,5]),t.rand(i,`hochgras`,60,[.2,16],{wirr:!0,s:[.8,1.5]})),e.art===`bardenas`&&(t.rand(i,`wuestenblume`,44,[0,5],{wirr:!0,s:[1,1.8]}),t.rand(i,`duerrgras`,90,[0,14],{wirr:!0,s:[.9,1.7]})),e.art===`wald`&&(t.rand(i,[`blumen`,`mohn`],i===`lichtung`||i===`schonung`?70:24,[.2,12],{wirr:!0,s:[.8,1.4]}),t.rand(i,`moos`,7,[.6,9],{wirr:!0,s:[.6,1.3]})),e.art===`kueste`&&(t.rand(i,[`mohn`,`wuestenblume`],70,[0,7],{wirr:!0,s:[1,1.8]}),t.rand(i,`duerrgras`,60,[.2,16],{wirr:!0,s:[.8,1.5]}))}let i=(e,n)=>{for(let[r,i,a]of n)t.rand(e,r,i,a)};if(e.art===`dorf`)i(`feld`,[[[`wagen0`,`wagen1`],4,[1,6]],[`koerbe`,6,[.4,2]],[`latten2`,6,[2,5]],[`vogelhaus`,3,[.6,2]],[`leine`,2,[3,8]]]),i(`kern`,[[`koerbe`,9,[.3,1.4]],[[`wagen2`,`wagen1`],4,[.5,3]],[`huette0`,3,[.6,3]],[[`huhn0`,`huhn1`,`huhn2`],12,[.8,5]]]),i(`hof`,[[[`wagen1`,`wagen0`],4,[.8,5]],[`koerbe`,6,[.4,2]],[[`huhn0`,`huhn1`,`huhn2`],16,[.8,6]],[[`huette0`,`huette2`],4,[.8,4]],[`leine`,3,[2,7]],[`traenke`,2,[1,4]]]),i(`bach`,[[`flecht`,8,[1,4]],[`wagen2`,3,[1,5]],[`koerbe`,4,[.4,2]],[`huette1`,3,[.8,4]],[`leine`,2,[2,7]]]),i(`wald`,[[`flecht`,8,[1,4]],[`futter`,3,[.8,3]],[`vogelhaus`,4,[.5,2]],[`koerbe`,3,[.4,2]]]);else if(e.art===`bardenas`)i(`ebene`,[[`wagen0`,3,[1,6]],[`flecht`,6,[1.5,6]],[`koerbe`,4,[.4,2]],[`futter`,2,[1,4]]]),i(`schaefer`,[[`wagen1`,3,[1,6]],[`koerbe`,6,[.4,2]],[`traenke`,2,[1,5]],[`leine`,3,[2,7]],[`huette2`,3,[.8,4]],[[`huhn0`,`huhn1`,`huhn2`],12,[1,6]]]),i(`kante`,[[`koerbe`,3,[.4,2]],[`futter`,2,[1,4]],[`huette1`,2,[.8,4]]]),i(`fluss`,[[`futter`,2,[1,4]],[`koerbe`,3,[.4,2]]]);else if(e.art===`wald`){i(`lichtung`,[[`wagen0`,2,[1,6]],[`koerbe`,5,[.4,2]],[`huette0`,3,[.8,4]],[`leine`,2,[2,7]],[[`huhn0`,`huhn1`,`huhn2`],10,[1,6]]]);for(let e of[`senke`,`hang`,`hochwald`,`schonung`])i(e,[[`futter`,2,[.8,3]],[`vogelhaus`,4,[.5,3]],[`koerbe`,2,[.4,2]],[`flecht`,4,[1,4]]])}else if(e.art===`basar`)a8(e,60);else{a8(e,26);for(let e of[`zentrum`,`serpentinen`,`oliven`,`klippe`])i(e,[[`koerbe`,5,[.4,2]],[`huette1`,3,[.8,4]],[`wagen2`,2,[1,5]],[`kruege`,4,[.4,2]],[`leine`,2,[2,6]],[`futter`,1,[1,4]]])}}var s8=null;function c8(){if(s8===null){let e=document.createElement(`canvas`).getContext(`webgl2`);s8=!!e?.getExtension(`WEBGL_multi_draw`),e?.getExtension(`WEBGL_lose_context`)?.loseContext()}return s8}var l8=160,u8=new yn,d8=class{netz;x;nah;fern;stand;regt=[];constructor(e,t,n){let r=e.map(e=>{let t=mi(e.art.fein??.58,e.bau).geometrie();return[t,e.fest?t:mi(.34,e.bau).geometrie()]}),i=e.reduce((e,t)=>e+t.plaetze.length,0),a=this.netz=new Tn(i,r.reduce((e,[t,n])=>e+t.attributes.position.count+n.attributes.position.count,0),0,t);a.sortObjects=!1,a.frustumCulled=!1,a.receiveShadow=!0,a.castShadow=n,this.x=new Float32Array(i*6),this.nah=new Int32Array(i),this.fern=new Int32Array(i),this.stand=new Int8Array(i);let o=new F,s=new N,c=new F,l=new x(1,1,1);e.forEach((e,t)=>{let[n,i]=r[t],u=n.boundingSphere.center.length()+n.boundingSphere.radius,d=a.addGeometry(n),f=i===n?d:a.addGeometry(i),p=[];for(let t of e.plaetze){let n=a.addInstance(d);p.push(n),a.setMatrixAt(n,t.m),a.setColorAt(n,t.farbe??l),a.setVisibleAt(n,!1),t.m.decompose(o,s,c),this.x.set([o.x,o.z,Math.max(c.x,c.y,c.z)*u,e.art.weit,e.art.fernAb??22,0],n*6),this.nah[n]=d,this.fern[n]=f}for(let t of e.regt)this.regt.push({i:p[t.nr],f:t.f,m:e.plaetze[t.nr].m});n.dispose(),i.dispose()})}schritt(e,t,n){let r=this.netz,i=this.x;for(let n=0;n<this.stand.length;n++){let a=n*6,o=Math.hypot(i[a]-e.x,i[a+1]-e.z)-i[a+2],s=o>i[a+3]*t?0:o>i[a+4]*t?1:2;s!==this.stand[n]&&(s&&r.setGeometryIdAt(n,s===2?this.nah[n]:this.fern[n]),!s!=!this.stand[n]&&r.setVisibleAt(n,s>0),this.stand[n]=s)}for(let e of this.regt)this.stand[e.i]&&(u8.copy(e.m),e.f(n,u8),r.setMatrixAt(e.i,u8))}},f8=class{w;arten=new Map;netze=[];frei=0;constructor(e){this.w=e}art(e,t,n){this.arten.has(e)||this.arten.set(e,{art:n,bau:t,plaetze:[],regt:[]})}kennt(e){return this.arten.has(e)}liste(e){let t=this.arten.get(e);if(!t)throw Error(`Kulisse unbekannt: `+e);return t.plaetze}regt(e,t){let n=this.arten.get(e);n.regt.push({nr:n.plaetze.length-1,f:t})}nimm(e,t,n){let r=typeof e!=`function`;this.arten.set(`#`+this.frei++,{art:n,bau:r?()=>e:e,fest:r,plaetze:t,regt:[]})}baue(){let e=[...this.arten.values()].filter(e=>e.plaetze.length),t=c8(),n=e.filter(e=>!e.regt.length&&!e.fest&&(!t||e.plaetze.length>l8)),r=e.filter(e=>!n.includes(e));for(let e of n){let t=e.art.wind?_8(ut(),this.w.wind,e.art.wind):ut(),n=n=>[{geo:mi(n,e.bau).geometrie(),mat:t}];this.w.schar(new e2(n(e.art.fein??.58),e.plaetze,{weit:e.art.weit,schatten:!e.art.wind&&e.art.schatten!==!1,fern:n(.34),fernAb:e.art.fernAb??22}))}let i=r.filter(e=>!e.art.wind),a=r.filter(e=>e.art.wind);i.length&&this.netze.push(new d8(i,ut(),!0)),a.length&&this.netze.push(new d8(a,_8(ut(),this.w.wind,.045),!1));for(let e of this.netze)this.w.gruppe.add(e.netz)}schritt(e,t,n){for(let r of this.netze)r.schritt(e,t,n)}freigeben(){for(let e of this.netze)e.netz.dispose()}},p8={dorf:7,bardenas:21,wald:33,basar:47,kueste:59},m8=F,h8=new m8(0,1,0),g8=(e,t,n,r,i=1,a=0)=>new yn().compose(new m8(e,t,n),new N().setFromEuler(new lt(a,r,0,`YXZ`)),new m8(i,i,i));function _8(e,t,n,r=!1,i=!1,a=!1){let o=e.clone(),s=e.onBeforeCompile;return o.customProgramCacheKey=()=>`wind${n}${r}${i}${a}${s.toString().length}`,o.onBeforeCompile=(o,c)=>{s.call(e,o,c),o.uniforms.uWind=t,o.vertexShader=o.vertexShader.replace(`void main() {`,`uniform float uWind;
void main() {`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      #ifdef USE_INSTANCING
        vec3 wo = (modelMatrix * instanceMatrix * vec4(0.0,0.0,0.0,1.0)).xyz;
      #elif defined(USE_BATCHING)
        vec3 wo = (modelMatrix * batchingMatrix * vec4(0.0,0.0,0.0,1.0)).xyz;
      #else
        vec3 wo = (modelMatrix * vec4(position, 1.0)).xyz;
      #endif
      float wh = ${r?`uv.y`:`max(0.0, position.y)`};
      float wa = sin(uWind * 2.1 + wo.x * 0.35 + wo.z * 0.28) + 0.5 * sin(uWind * 5.3 + wo.x * 1.3);
      transformed.x += wa * wh * ${n.toFixed(3)}; transformed.z += cos(uWind * 1.7 + wo.z * 0.5) * wh * ${(n*.7).toFixed(3)};${a?` vHoch = position.y;`:``}`),a&&(o.vertexShader=o.vertexShader.replace(`void main() {`,`varying float vHoch;
void main() {`)),i&&(o.fragmentShader=o.fragmentShader.replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz); vec3 nonPerturbedNormal = normal;`)),a&&(o.fragmentShader=o.fragmentShader.replace(`void main() {`,`varying float vHoch;
void main() {`).replace(`#include <map_fragment>`,`#include <map_fragment>
      { float l = dot(diffuseColor.rgb, vec3(0.4, 0.5, 0.1)); float m = smoothstep(1.6, 2.6, vHoch) * smoothstep(0.02, 0.1, diffuseColor.r - diffuseColor.b);
        diffuseColor.rgb = mix(diffuseColor.rgb * 1.1, vec3(l * 2.9 + 0.03), m); }`))},o}function v8(e,t=!1){return new cr({side:2,uniforms:{t:e,...O.clone(q.fog)},fog:!0,vertexShader:`varying vec2 u; varying vec3 w;
#include <fog_pars_vertex>
void main(){ u = uv; w = (modelMatrix * vec4(position, 1.0)).xyz; vec4 mvPosition = viewMatrix * vec4(w, 1.0); gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}`,fragmentShader:`uniform float t; varying vec2 u; varying vec3 w;
#include <fog_pars_fragment>
 float r(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); } float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(r(i),r(i+vec2(1,0)),f.x), mix(r(i+vec2(0,1)),r(i+vec2(1,1)),f.x), f.y); }
          void main(){ vec2 q = ${t?`w.xz * 0.7 + vec2(t * 0.16, t * 0.1)`:`vec2(u.x * 6.5, u.y - t * 1.7)`}; float a = n(q * vec2(1.1, 0.42)) * 0.6 + n(q * vec2(2.7, 1.0) + 4.0) * 0.4; vec3 v = normalize(cameraPosition - w); float f = pow(1.0 - max(v.y, 0.0), 3.0);
          vec3 c = mix(vec3(0.05, 0.30, 0.34), vec3(0.16, 0.52, 0.55), a); c = mix(c, vec3(0.62, 0.80, 0.93), f * 0.75 * (0.7 + 0.5 * a)); float s = smoothstep(0.68, 0.74, n(q * vec2(1.6, 0.35) + 9.0) * 0.55 + a * 0.45); float rd = smoothstep(0.36, 0.52, abs(u.x) + (a - 0.5) * 0.2) * smoothstep(0.42, 0.62, n(q * vec2(2.0, 1.2))); c = mix(c, vec3(0.95, 0.99, 1.0), max(s * 0.6, rd * 0.55)); gl_FragColor = vec4(c, 1.0);
          #include <fog_fragment>
          #include <colorspace_fragment>
          }`})}function y8(e){let t=e.toNonIndexed();t.computeBoundingBox();let n=t.boundingBox,r=t.attributes.position,i=n.max.y-n.min.y,a=n.min.y+i*.6,o=new Float32Array(r.count*3),s=new Float32Array(r.count*3),c=new F,l=new x,u=new F,d=new F,f=new F;for(let e=0;e<r.count;e+=3){u.fromBufferAttribute(r,e),d.fromBufferAttribute(r,e+1),f.fromBufferAttribute(r,e+2);let t=((u.y+d.y+f.y)/3-n.min.y)/i,p=t<.34&&Math.hypot((u.x+d.x+f.x)/3,(u.z+d.z+f.z)/3)<i*.16;l.set(p?`#8a6a48`:`#a9b98a`).multiplyScalar(p?.8:.55+t*.6);for(let t=0;t<3;t++)c.fromBufferAttribute(r,e+t),c.y-=a,c.normalize(),c.y+=.35,c.normalize(),s.set([c.x,c.y,c.z],(e+t)*3),o.set([l.r,l.g,l.b],(e+t)*3)}return t.setAttribute(`normal`,new sa(s,3)),t.setAttribute(`color`,new sa(o,3)),t}var b8=class t{art;guete;gruppe=new _t;strecke;gelaende;sonne=new da(0xffffff,3);sonnenRichtung;scharen=[];wind={value:0};himmelT=null;blick=new ie;pv=new yn;belegt=[];rnd;sammler=new f8(this);gaeste=[];thema;constructor(e,t){this.art=e,this.guete=t,this.thema=l0[e],this.strecke=new us(to[e]),this.gelaende=new fy(this.strecke,e),this.rnd=bi(p8[e]),this.sonnenRichtung=new m8(...this.thema.sonne.von).normalize()}static async baue(e,n,r){let i=new t(e,n);return await i.aufbauen(r),i}async aufbauen(e){let{art:t,strecke:r,gelaende:i}=this,a=this.thema,o=s0[a.stimmung];this.sonne.color.set(a.sonne.farbe),this.sonne.intensity=a.sonne.staerke,this.sonne.castShadow=!0,this.sonne.shadow.bias=-5e-4,this.sonne.shadow.normalBias=.035;let s=this.sonne.shadow.camera;s.left=s.bottom=-30,s.right=s.top=30,s.near=1,s.far=160,this.gruppe.add(this.sonne,this.sonne.target),this.gruppe.add(new n(o.hemiOben,a.hemi.unten,a.hemi.staerke));let c=Sy(t,this.sonnenRichtung);this.himmelT=c.schritt,this.gruppe.add(c.netz),r8(this);let l=await hy(t,r,this.wind),u=(e,t)=>{for(let n of by(e,t)){let e=new bt(n,l);e.receiveShadow=!0,this.gruppe.add(e)}};u(yy(i,this.guete===`niedrig`?120:170),6),e(.3),v6(this),u(gy(r),5),u(_y(r),1),this.banden(),this.schanzen(),await this.startbogen(),this.tafeln(),e(.45),t===`dorf`?await this.dorf(e):t===`bardenas`?(this.nadeln(l),await this.bardenas(e)):t===`wald`?await o6(this,e,l):t===`basar`?await S4(this,e):await _3(this,e,l),o8(this),await this.zuschauer(),this.gras(),await this.kraut(),this.sammler.baue(),e(.95)}schar(e){this.scharen.push(e),this.gruppe.add(e.gruppe)}bauSchar(e,t,n,r=!0,i=26,a){if(!t.length)return;if(!a&&t.length<=70){this.sammler.nimm(e,t,{weit:n,fernAb:i,fein:1,schatten:r});return}let o=a??ut(),s=e=>[{geo:e.geometrie(),mat:o}];typeof e==`function`?this.schar(new e2(s(e()),t,{weit:n,schatten:r,fern:s(mi(.34,e)),fernAb:i})):this.schar(new e2(s(e),t,{weit:n,schatten:r}))}einzel(e,t,n,r=0,i={}){let a=this.strecke.punkt(t,n),o=e.netz();return o.castShadow=i.wirft??!0,o.position.set(a.x,i.y??(Math.abs(n)<12?a.y-.05:this.gelaende.hoehe(a.x,a.z,!0)),a.z),o.rotation.y=a.w+r,i.r&&this.belege(a.x,a.z,i.r),this.gruppe.add(o),o}rand(e){return this.strecke.mische(this.strecke.haupt,this.strecke.haupt.halb,e)+this.strecke.rand}streue(e,t,n,r,i){let a=this.strecke,o=a.plan.abschnitte.find(t=>t.art===e);if(!o)return;let s=(o.bis-o.von+1)%1||1;for(let e=0;e<t;e++){let c=(o.von+(e+this.rnd())/t*s)%1*a.laenge,l=this.rnd()<.5?1:-1,u=a.punkt(c,l*(this.rand(c)+n[0]+this.rnd()*(n[1]-n[0])));a.istAbgrund(c,l)||this.amAst(u.x,u.z,r+.6)||!this.frei(u.x,u.z,r,.55)||(this.belege(u.x,u.z,r),i({x:u.x,y:this.gelaende.nah(u.x,u.z).d<1.1?u.y-.12:this.gelaende.hoehe(u.x,u.z,!0),z:u.z,w:Math.atan2(-Math.cos(u.w)*l,Math.sin(u.w)*l),seite:l}))}}rauch=[];bewegt=[];dreher=[];frei(e,t,n,r=.8){if(this.gelaende.nah(e,t).d<n+r||this.gelaende.bachAb(e,t)<n+4.5)return!1;for(let r of this.belegt)if(Math.hypot(r.x-e,r.z-t)<r.r+n)return!1;return!0}laubFarbe(){let e=this.rnd();return new x().setHSL(e<.1?.13:.2+this.rnd()*.1,.75+this.rnd()*.2,.5+this.rnd()*.14)}belege(e,t,n){this.belegt.push({x:e,z:t,r:n})}amAst(e,t,n){return this.strecke.naechste(this.strecke.ast,e,t).d2<(this.strecke.plan.abkuerzung.halb+n)**2}banden(){let t=this.strecke,n=[],r=[],i=[],a=[],o=[new x(`#ffffff`),new x(`#ffffff`),new x(`#e8523c`),new x(`#f5efe2`)],s=0;for(let e of[1,-1]){let a=-9,c=-9;for(let l=0;l<t.laenge;l+=.3){let u=t.mische(t.haupt,t.haupt.halb,l),d=t.kruemmung(l)*-e;if(t.istAbgrund(l,e)){if(l-a>3.4){a=l;let n=t.punkt(l,e*(u+.78));i.push({m:g8(n.x,n.y-.05,n.z,this.rnd()*6,.8+this.rnd()*.5)})}continue}let f=e*(u+t.rand+.42),p=t.punkt(l,f);if(this.amAst(p.x,p.z,.7))continue;let m=1+Math.abs(f)*(d>0?1:-1)*Math.abs(t.kruemmung(l));if(d>.013)(l-a)*m>.98&&(a=l,s++,n.push({m:g8(p.x,p.y-.02,p.z,this.rnd()*6),farbe:o[Math.floor(s/2)%2?2:3]}));else if((l-c)*m>2.36){c=l;let e=t.punkt(l+1.2,f);if(this.amAst(e.x,e.z,1.2))continue;r.push({m:g8(e.x,e.y,e.z,e.w)})}}}let c=t.ast,u=t.plan.abkuerzung.halb;for(let e of[1,-1])for(let n=2;n<c.n-2;n+=2){let r=c.w[n],i=e*(u+.45),o=c.x[n]+Math.cos(r)*i,s=c.z[n]-Math.sin(r)*i,l=t.naechste(t.haupt,o,s);Math.abs(l.q)<t.mische(t.haupt,t.haupt.halb,l.s)+t.rand+.3||a.push({m:g8(o,c.y[n],s,r+this.rnd()*.3)})}let d=e=>()=>{let t=new D;for(let n=0;n<3;n++)t.dazu(new Te(.34,.15,e?4:6,e?7:12).rotateX(Math.PI/2),n===1?U(`#efe9dc`,.75):{farbe:`#3a3733`,rau:.9},{y:.14+n*.27,x:n%2*.03,sy:.95});return t};n.length&&this.schar(new e2([{geo:d(!1)().geometrie(),mat:ut()}],n,{weit:130,fern:[{geo:d(!0)().geometrie(),mat:ut()}],fernAb:18}));let f=new D;if(this.art===`dorf`){for(let e of[-1.1,1.1])f.dazu(z(.12,.95,.12,.02,1),B(`#a9784a`),{z:e,y:.42});f.dazu(z(.06,.19,2.42,.02,1),B(`#d8a869`),{y:.72,x:0}),f.dazu(z(.06,.17,2.42,.02,1),B(`#c8925a`),{y:.42,rx:.015})}else if(this.art===`wald`){for(let e of[-1.12,1.12])f.dazu(H(.1,.12,.95,6),B(`#6b4a2c`),{z:e,y:.42}).dazu(H(.1,.1,.02,6),B(`#d9b27a`),{z:e,y:.905});f.dazu(K([.03,.74,-1.3],[-.02,.72,1.3],.085,6),B(`#8a6138`)).dazu(K([-.02,.4,-1.3],[.03,.42,1.3],.075,6),B(`#7a5431`)).dazu(P(.13,6,4),U(`#6f8f3a`),{z:.3,y:.8,sy:.35,sz:1.6})}else if(this.art===`basar`){f.dazu(z(.34,.62,2.42,.03,1),U(`#e6cfa8`,.92),{y:.26}).dazu(z(.44,.1,2.44,.02,1),U(`#c9764a`,.8),{y:.62});for(let t=0;t<6;t++)for(let n of[-1,1])f.dazu(new Si(.02,.26,.36),e(t%2?`#f6ead2`:`#1f7f8c`,.35),{x:n*.175,z:-1+t*.4,y:.38})}else if(this.art===`kueste`){f.dazu(z(.36,.66,2.42,.04,1),U(`#fbf7ee`,.9),{y:.26});for(let e=0;e<7;e++)f.dazu(H(.1,.13,.52,6),U([`#c9643a`,`#b9552f`,`#d67a4c`][e%3],.85),{z:-1.02+e*.34,y:.62,rz:Math.PI/2,sx:.6})}else{let e=bi(5);for(let t=0;t<9;t++){let n=t<5;f.dazu(new l(.3,0),U([`#d9b98c`,`#c79f6e`,`#e4caa0`,`#b98d60`][t%4],.95),{z:-1+(n?t*.5:(t-5)*.56+.2),y:n?.18:.48,ry:e()*6,rx:e()*6,sx:.8+e()*.25,sy:.75,sz:1.05+e()*.2})}}this.bauSchar(f,r,120);let p=new D;p.dazu(new l(.28,0),U(`#f2ead8`,.9),{y:.16,sy:.8}),this.bauSchar(p,i,110);let m=new D;m.dazu(H(.07,.09,.8,8),B(`#b98a5a`),{y:.35}).dazu(H(.074,.074,.14,8),e(this.thema.wimpel[1],.6),{y:.66}),this.bauSchar(m,a,90)}schanzen(){let t=this.strecke;for(let n of t.schanzen){let r=new D;for(let i=0;i<9;i++){let a=i/9*n.laenge,o=(i+1)/9*n.laenge,s=t.schanzeAn(n.s+a+.001,0),c=t.schanzeAn(n.s+o-.001,0);r.dazu(z(n.breite*2+.1,.09,Math.hypot(o-a,c-s)+0,.02,1),i===8?e(`#e8b13a`,.5):B(i%2?`#c98f56`:`#b67c48`),{z:(a+o)/2,y:(s+c)/2-.03,rx:-Math.atan2(c-s,o-a)})}for(let e of[-1,1]){for(let t of[.35,.65,.97])r.dazu(z(.14,n.hoehe*t*t*(1.6-.6*t),.14,.02,1),B(`#8d5e35`),{x:e*n.breite*.94,z:n.laenge*t,y:n.hoehe*t*t*(1.6-.6*t)/2-.05});r.dazu(si([[0,0],[n.laenge,0],[n.laenge,n.hoehe*.96],[n.laenge*.6,n.hoehe*.42]],.05,.005,!1),B(`#a56f3f`),{x:e*n.breite,ry:-Math.PI/2})}r.dazu(z(n.breite*2,n.hoehe*.85,.06,.01,1),B(`#7d5431`),{z:n.laenge-.05,y:n.hoehe*.44});for(let[i,a]of[[2.2,0],[4.2,0]]){let o=t.schanzeAn(n.s+i,0),s=Math.atan2(t.schanzeAn(n.s+i+.3,0)-o,.3);r.dazu(si([[-1.1,-.55],[0,.35],[1.1,-.55],[1.1,-.1],[0,.8],[-1.1,-.1]],.02,.003,!1),e(`#fff3d8`,.6),{x:a,z:i,y:o+.05,rx:Math.PI/2-s})}for(let i of[-1,1]){for(let a=0;a<9;a++){let o=a/9*n.laenge,s=(a+1)/9*n.laenge,c=t.schanzeAn(n.s+o+.001,0),l=t.schanzeAn(n.s+s-.001,0);r.dazu(K([i*(n.breite-.06),c+.05,o],[i*(n.breite-.06),l+.05,s],.075,6),e(a%2?`#fff6e2`:`#d8352a`,.4));for(let e of[.35,.72])r.dazu(P(.035,6,3),U(`#5b5d5f`),{x:i*n.breite*e,z:(o+s)/2,y:(c+l)/2+.02,sy:.4})}for(let e=0;e<3;e++)r.dazu(new Te(.3,.12,6,12).rotateX(Math.PI/2),U(e%2?`#f3efe6`:`#2c2b2e`,.9),{x:i*(n.breite+.42),y:.1+e*.22,z:n.laenge-.4});r.dazu(H(.05,.07,3.4,7),B(`#efe6d2`,.7),{x:i*(n.breite+.42),y:1.7,z:n.laenge-.4}).dazu(P(.12,8,6),e(`#ffd23c`,.3),{x:i*(n.breite+.42),y:3.45,z:n.laenge-.4}),r.dazu(si([[0,0],[1.25,.32],[0,.72]],.03,.004,!1),e(i>0?`#1f9b8a`:`#e8503c`,.6),{x:i*(n.breite+.42),y:2.6,z:n.laenge-.4,ry:i>0?0:Math.PI})}for(let t=0;t<8;t++)r.dazu(z(n.breite*2/8,.03,.3,.005,1),e(t%2?`#2b2a30`:`#ffc61f`,.4),{x:-n.breite+(t+.5)*(n.breite/4),z:n.laenge-.2,y:n.hoehe+.035,rx:-.2});let i=r.netz(),a=t.punkt(n.s,0);i.position.set(a.x,a.y,a.z),i.rotation.set(-Math.atan2(t.hoeheHaupt(n.s+n.laenge,0)-a.y,n.laenge),a.w,0,`YXZ`),this.gruppe.add(i)}}async startbogen(){let t=this.strecke,n=t.punkt(0,0),r=5.4+t.rand+.9,i=new D,a=this.thema.bogen;for(let t of[-1,1]){i.dazu(z(.55,6.3,.55,.06),e(a,.45),{x:t*r,y:3});for(let n=0;n<4;n++)i.dazu(z(.6,.16,.6,.03),e(`#e6b64a`,.35),{x:t*r,y:.9+n*1.5});i.dazu(P(.36),e(`#e6b64a`,.3),{x:t*r,y:6.45}),i.dazu(new Te(.42,.17,8,18).rotateX(Math.PI/2),{farbe:`#33302c`,rau:.9},{x:t*r,y:.16,sx:1.2,sz:1.2}),i.dazu(new Te(.42,.17,8,18).rotateX(Math.PI/2),U(`#f2ecdf`),{x:t*r,y:.46,sx:1.2,sz:1.2})}i.dazu(z(r*2+.4,1.5,.34,.08),e(a,.42),{y:5.35}),i.dazu(z(r*2+.5,.12,.42,.03),e(`#e6b64a`,.35),{y:6.12}).dazu(z(r*2+.5,.12,.42,.03),e(`#e6b64a`,.35),{y:4.58});for(let t of[-1,1])for(let n of[-1,1])for(let r=0;r<5;r++)for(let a=0;a<3;a++)i.dazu(z(.42,.42,.02,.004,1),e((r+a)%2?`#161412`:`#f6efe0`,.5),{x:t*(4.6+r*.42),y:4.93+a*.42,z:n*.175});let o=i.netz();o.position.set(n.x,n.y,n.z),o.rotation.y=n.w,this.gruppe.add(o);let s=await m(`bilder/veto-games.webp`,!0,!1),c=document.createElement(`canvas`);c.width=1024,c.height=176;let l=c.getContext(`2d`),u=s.image,d=u.width/u.height*168;l.drawImage(u,40,4,d,168),l.fillStyle=`#fff3cf`,l.textBaseline=`middle`,l.font=`700 104px Poppins`,l.shadowColor=`rgba(0,0,0,.45)`,l.shadowOffsetY=5,l.fillText(`VETO-RACE`,40+d+34,94,1024-d-100);let f=new rt(c);f.colorSpace=b,f.anisotropy=8;for(let e of[0,Math.PI]){let t=new bt(new sr(7.9,1.36),new ta({map:f,transparent:!0,roughness:.6}));t.position.set(0,5.35,e?-.18:.18),t.rotation.y=e,o.add(t)}this.wimpel([[-34,1],[-18,1],[14,1],[32,1]])}wimpel(t){let n=this.strecke,r=[],i=this.thema.wimpel.map(e=>new x(e)),a=new D,o=[];for(let[e]of t){let t=n.mische(n.haupt,n.haupt.halb,e)+n.rand+1.1,a=n.punkt(e,t),s=n.punkt(e+5,-t);for(let e of[a,s])o.push({m:g8(e.x,e.y,e.z,e.w)});let c=new m8(a.x,a.y+5.6,a.z),l=new m8(s.x,s.y+5.6,s.z),u=new p([0,.25,.5,.75,1].map(e=>c.clone().lerp(l,e).add(new m8(0,-4*e*(1-e)*.9,0)))),d=new ua(u,20,.018,4).toNonIndexed();d.setAttribute(`color`,new E(new Float32Array(d.attributes.position.count*3).fill(.25),3));let f=d.attributes.uv;for(let e=0;e<f.count;e++)f.setXY(e,0,0);r.push(d);let m=l.clone().sub(c).normalize();for(let e=0;e<22;e++){let t=u.getPoint((e+.5)/22),n=i[e%i.length],a=new rn().setFromPoints([t.clone().addScaledVector(m,-.24),t.clone().addScaledVector(m,.24),t.clone().add(new m8(0,-.55,0))]);a.setAttribute(`uv`,new E([0,0,0,0,0,1],2)),a.setAttribute(`color`,new E([n.r,n.g,n.b,n.r,n.g,n.b,n.r,n.g,n.b],3)),a.computeVertexNormals(),r.push(a)}}a.dazu(H(.06,.08,5.8,8),B(`#c79a66`),{y:2.85}).dazu(P(.11,10,8),e(`#e6b64a`),{y:5.8}),this.bauSchar(a,o,130);let s=new bt(vi(r,!1),_8(new ta({vertexColors:!0,side:2,roughness:.85}),this.wind,.14,!0));s.castShadow=!0,this.gruppe.add(s)}tafeln(){let t=this.strecke,n=[],r=[],i=-99;for(let e=0;e<t.laenge;e+=2){let a=t.kruemmung(e);if(Math.abs(a)<.02||e-i<15)continue;let o=-Math.sign(a);if(t.istAbgrund(e,o))continue;let s=t.punkt(e,o*(t.mische(t.haupt,t.haupt.halb,e)+t.rand+1.35));this.amAst(s.x,s.z,1.6)||(i=e,(a>0?n:r).push({m:g8(s.x,s.y-.1,s.z,s.w+Math.PI+o*-.45)}))}let a=t=>{let n=new D;for(let e of[-.7,.7])n.dazu(H(.05,.05,1.9,8),U(`#6b6f73`,.5),{x:e,y:.9});n.dazu(z(2.2,.86,.06,.03),e(`#c9331f`,.5),{y:1.62,z:.02}),n.dazu(z(2.32,.98,.04,.03),e(`#fff6e4`,.5),{y:1.62});for(let r of[-.62,.02,.66])for(let i of[-1,1])n.dazu(z(.5,.17,.02,.005,1),e(`#fff6e4`,.5),{x:r-.02,y:1.62+i*.155,z:.06,rz:-i*t*.75});return n};this.bauSchar(a(-1),n,150),this.bauSchar(a(1),r,150)}async dorf(e){let t=this.strecke,n=this.gelaende,[r,i,a,o,s,c,l,u,d,f,p,m,h,g,_,y,b,S,C,w,T,ee,O,k,A,te,ne]=(await Promise.all(`ku_althaus.ku_althaus_fern.ku_kirche.ku_kiosk.ku_strommast.ku_wasserturm.ku_autowrack.ku_haltestelle.ku_laubbaum.ku_laubbaum_fern.schuppen.paletten.ku_laubbaum_weit.ku_kirche_fern.ku_strommast_fern.ku_wasserturm_fern.schuppen_fern.bank.blumenbeet.faesser.faesser_fern.reifen.reifen_fern.kisten.kisten_fern.kabeltrommel.kabeltrommel_fern`.split(`.`).map(or))).map(e=>v(e));e(.7);let j={haus:[],kirche:[],kiosk:[],mast:[],turm:[],wrack:[],halt:[],baum:[],schuppen:[],palette:[],ballen:[],bank:[],beet:[],faesser:[],reifen:[],kisten:[],trommel:[]},re=(e,r,i,a,o,s={})=>{for(let c=0;c<(s.versuche??1);c++){let l=i*(t.mische(t.haupt,t.haupt.halb,r)+t.rand+a+o+c*1.5),u=t.punkt(r,l);if(!this.frei(u.x,u.z,o))continue;this.belege(u.x,u.z,o);let d=Math.atan2(Math.cos(u.w)*i,-Math.sin(u.w)*i)+(s.dreh??0),f=1e9;for(let[e,t]of[[0,0],[o*.6,o*.6],[-o*.6,o*.6],[o*.6,-o*.6],[-o*.6,-o*.6]])f=Math.min(f,n.hoehe(u.x+e,u.z+t,!0));return j[e].push({m:g8(u.x,f-(s.tief??.05),u.z,d,s.s??1),farbe:s.farbe?new x(s.farbe):void 0}),!0}return!1},ie=t.laenge;this.dorfBauten();for(let[e,t]of[[.052,1],[.088,-1]])this.einzel(y2(),e*ie,t*(this.rand(e*ie)+3.6),t>0?.5:-.4,{r:3.6});for(let[e,t]of[[.046,1],[.058,1],[.03,-1],[.12,1],[.97,-1]])re(`bank`,e*ie,t,.7,.9,{versuche:5});re(`kirche`,.105*ie,1,6,8.5,{s:1.25,versuche:12}),re(`turm`,.53*ie,1,16,5,{s:.8,versuche:12}),re(`kiosk`,.018*ie,-1,1.6,2.4,{versuche:6}),re(`halt`,.965*ie,1,1.2,2.2,{versuche:6}),re(`wrack`,.31*ie,-1,1.6,2.6,{dreh:.7,versuche:4}),re(`wrack`,.72*ie,1,2,2.6,{dreh:-.5,versuche:4,farbe:`#bcd6ff`}),re(`kirche`,.8*ie,-1,30,8.5,{s:1.1,versuche:10});let M=[`#ffffff`,`#ffe7b8`,`#ffd2bd`,`#d6e9ff`,`#dff3cf`,`#fff3a8`,`#f7c9d8`];for(let e=6;e<ie;e+=6.5){let n=t.abschnitt(e),r=e/ie,i=n===`kern`||r>.42&&r<.5,a=n===`hof`,o=n===`wald`&&!i,s=n===`feld`;for(let t of[1,-1]){let n=this.rnd();i&&n<.66?re(`haus`,e,t,1.4+this.rnd()*3,4.3,{s:1+this.rnd()*.22,dreh:(this.rnd()-.5)*.3,farbe:M[Math.floor(this.rnd()*M.length)]}):i&&n<.8?re(`beet`,e,t,.8,1.1,{dreh:this.rnd()*3}):a&&n<.28?re(`schuppen`,e,t,1.2,2.6,{dreh:(this.rnd()-.5)*.6}):a&&n<.46?re(`haus`,e,t,5+this.rnd()*8,4.3,{s:1.15,farbe:M[Math.floor(this.rnd()*M.length)]}):a&&n<.62?re(`palette`,e,t,.8,1.1,{dreh:this.rnd()*3}):a&&n<.8?re(`ballen`,e,t,.8+this.rnd()*4,1.2,{dreh:this.rnd()*3}):s&&n<.5?re(`ballen`,e,t,5+this.rnd()*20,1.2,{dreh:this.rnd()*3}):s&&n<.6?re(`baum`,e,t,14+this.rnd()*12,2.2,{s:.9,dreh:this.rnd()*6,tief:.15}):o?re(`baum`,e,t,.4+this.rnd()*2.2,1.7,{s:.85+this.rnd()*.55,dreh:this.rnd()*6,tief:.15}):!s&&n<.92&&re(`baum`,e,t,1.8+this.rnd()*5,2.2,{s:.75+this.rnd()*.5,dreh:this.rnd()*6,tief:.15})}for(let t of[1,-1])!s&&this.rnd()<(o?1:.75)&&re(i&&this.rnd()<.55?`haus`:`baum`,e,t,(o?6:15)+this.rnd()*22,i?4.3:2.2,{s:.95+this.rnd()*.4,dreh:this.rnd()*.8,farbe:M[Math.floor(this.rnd()*M.length)],tief:.15})}let ae=e=>t=>{j[e].push({m:g8(t.x,t.y,t.z,this.rnd()*6,.9+this.rnd()*.25)})};this.streue(`hof`,9,[.5,1.6],.7,ae(`faesser`)),this.streue(`hof`,7,[.5,1.6],.8,ae(`kisten`)),this.streue(`hof`,5,[.6,2.4],.9,ae(`trommel`)),this.streue(`hof`,6,[.5,1.6],.7,ae(`reifen`)),this.streue(`kern`,8,[.5,1.4],.7,ae(`faesser`)),this.streue(`kern`,8,[.5,1.4],.8,ae(`kisten`)),this.streue(`kern`,4,[.6,1.6],.7,ae(`reifen`)),this.streue(`wald`,5,[.5,1.5],.7,ae(`reifen`)),this.dorfKlein();let oe=t.haupt;for(let e=0;e<760;e++){let e=Math.floor(this.rnd()*oe.n),t=this.rnd()*Math.PI*2,r=45+this.rnd()*95,i=oe.x[e]+Math.sin(t)*r,a=oe.z[e]+Math.cos(t)*r;cy(i*.02+40,a*.02)<.5||!this.frei(i,a,2.2,14)||(this.belege(i,a,1.6),j.baum.push({m:g8(i,n.hoehe(i,a,!0)-.2,a,this.rnd()*6,.8+this.rnd()*.6),farbe:this.laubFarbe()}))}for(let e of j.baum)e.farbe=this.laubFarbe();let se=[],ce=null;for(let e=20;e<ie*.62;e+=34){let r=-(t.mische(t.haupt,t.haupt.halb,e)+t.rand+1.7),i=t.punkt(e,r);if(this.amAst(i.x,i.z,1.6)||this.gelaende.nah(i.x,i.z).d<.8){ce=null;continue}j.mast.push({m:g8(i.x,n.hoehe(i.x,i.z,!0)-.2,i.z,i.w)});let a=[-.85,.85].map(e=>new m8(i.x+Math.cos(i.w)*e,i.y+8.1,i.z-Math.sin(i.w)*e));ce&&a.forEach((e,t)=>{let n=ce[t];for(let t=0;t<12;t++)for(let r of[t/12,(t+1)/12]){let t=n.clone().lerp(e,r);se.push(t.x,t.y-4*r*(1-r)*1.1,t.z)}}),ce=a}let le=new rn;le.setAttribute(`position`,new E(se,3)),this.gruppe.add(new sn(le,new Cr({color:`#33302c`}))),this.bauSchar(()=>{let e=new D;e.dazu(H(.75,.75,1.2,20).rotateZ(Math.PI/2),{farbe:`#e0b757`,rau:.95,holz:1},{y:.72});for(let t of[-1,1])for(let n of[.6,.4,.2])e.dazu(new Te(n,.025,3,12).rotateY(Math.PI/2),U(`#b98f42`),{x:t*.6,y:.72});for(let t of[-.35,0,.35])e.dazu(new Te(.755,.014,3,16).rotateY(Math.PI/2),U(`#a9803a`),{x:t,y:.72});return e},j.ballen,140);let N=(e,t,n)=>{t.length&&this.schar(new e2(e,t,n))};N(r,j.haus,{weit:260,fern:i,fernAb:30});let ue=new ta({vertexColors:!0,roughness:.95}),de=(e,t)=>e.map(e=>({geo:e.geo,mat:_8(e.mat,this.wind,t,!1,!1,!0)}));N(de(d,.012),j.baum,{weit:240,fern:de(f,.008),fernAb:15,weiter:h.map(e=>({geo:y8(e.geo),mat:ue})),weiterAb:52}),N(a,j.kirche,{weit:400,fern:g,fernAb:60}),N(o,j.kiosk,{weit:150}),N(s,j.mast,{weit:200,fern:_,fernAb:20}),N(c,j.turm,{weit:400,fern:y,fernAb:40}),N(l,j.wrack,{weit:130}),N(u,j.halt,{weit:130}),N(p,j.schuppen,{weit:150,fern:b,fernAb:34}),N(m,j.palette,{weit:70}),N(S,j.bank,{weit:60}),N(C,j.beet,{weit:60}),N(w,j.faesser,{weit:110,fern:T,fernAb:16}),N(ee,j.reifen,{weit:110,fern:O,fernAb:16}),N(k,j.kisten,{weit:110,fern:A,fernAb:14}),N(te,j.trommel,{weit:110,fern:ne,fernAb:16});let fe=new m8;for(let e of j.haus)this.rnd()<.5&&this.rauch.push(fe.set(1.1,5.9,.4).applyMatrix4(e.m).clone());this.waesche(j.haus)}dorfBauten(){let e=this.strecke,t=e.laenge;{let n=.703*t,r=this.rand(n)+.7;this.einzel(o2(r,24),n,0,0,{r:0});for(let t of[-1,1])for(let i of[-14,-6,0,6,14]){let a=e.punkt(n+i,t*(r+3));this.belege(a.x,a.z,4.5)}}this.bach();{let e=.265*t,n=this.rand(e)+17,r=this.einzel(c2(),e,-n,0,{r:7});r.rotation.y+=Math.PI-.55;let i=l2().netz();i.position.set(0,8.3,2.6),r.add(i),this.dreher.push({o:i,tempo:.7})}}bach(){let e=this.strecke,t=e.laenge,n=this.gelaende;if(n.bach&&e.plan.bach){let r=e.plan.bach.bei*t,i=this.rand(r),a=e.punkt(r,0);this.einzel(s2(i,e.plan.bach.laenge,n.bach.y-a.y,(t,n)=>e.punkt(r+n,t).y-a.y),r,0,0,{y:a.y});let o=[],s=[],c=[],u=0;for(let e=-128;e<=128;e+=4,u++){let t=n.bachOrt(e-.5),r=n.bachOrt(e+.5),i=n.bachOrt(e),a=Math.atan2(r.x-t.x,r.z-t.z);for(let t of[-6.5,6.5])o.push(i.x+Math.cos(a)*t,n.bach.y,i.z-Math.sin(a)*t),s.push(t/6.5,e);if(u){let e=u*2;c.push(e-2,e-1,e,e-1,e+1,e)}}let d=new rn;d.setAttribute(`position`,new E(o,3)),d.setAttribute(`uv`,new E(s,2)),d.setIndex(c),d.computeVertexNormals();let f=v8(this.wind);this.gruppe.add(new bt(d,f));let p=[],m=[];for(let e=0;e<150;e++){let t=(this.rnd()-.5)*170;if(Math.abs(t)<i+2.5)continue;let r=(this.rnd()<.5?-1:1)*(3+this.rnd()*2.6),a=n.bachOrt(t),o=a.x+Math.sin(n.bach.w)*r,s=a.z+Math.cos(n.bach.w)*r;(e%3?p:m).push({m:g8(o,Math.max(n.bach.y-.25,n.hoehe(o,s)-.15),s,this.rnd()*6,.7+this.rnd()*.7)})}this.bauSchar(h2(),p,90,!1),this.bauSchar(new D().dazu(new l(.55,0),U(`#a9a294`,.8),{y:.1,sy:.6}),m,90)}}dorfKlein(){let e=(e,t=.9,n=.25,r=!1)=>i=>{e.push({m:g8(i.x,i.y,i.z,r?i.w:this.rnd()*6,t+this.rnd()*n)})},t=[],n=[],r=[],i=[],a=[],o=[],s=[],c=[];this.streue(`feld`,3,[1.2,3],.8,e(c,1,.1,!0)),this.streue(`kern`,13,[.45,.6],.35,e(s,1,.05,!0)),this.streue(`kern`,26,[.45,1.6],.5,e(o)),this.streue(`hof`,9,[.5,1.8],.6,e(r)),this.streue(`wald`,11,[.9,2.2],1.3,e(i,.9,.2,!0)),this.streue(`wald`,60,[.4,5],.35,e(a,.9,.9)),this.streue(`bach`,8,[.5,1.6],.5,e(o));for(let t of[`kern`,`feld`,`wald`,`hof`,`bach`])this.streue(t,3,[.5,.9],.6,e(n,1,.1,!0));let l=this.strecke,u=l.plan.abschnitte.find(e=>e.art===`feld`),d=this.guete===`niedrig`?2:1;for(let e=u.von*l.laenge+14;e<u.bis*l.laenge-10;e+=1.15)for(let n of[1,-1])if(!(sy(e*.028,n*3)<.4))for(let r=0;r<6;r+=d){let i=l.punkt(e+(this.rnd()-.5)*.4,n*(this.rand(e)+1.5+r*1.25+this.rnd()*.4));this.frei(i.x,i.z,.3,.4)&&t.push({m:g8(i.x,this.gelaende.hoehe(i.x,i.z,!0)-.05,i.z,Math.atan2(this.sonnenRichtung.x,this.sonnenRichtung.z)+(this.rnd()-.5)*.7,.85+this.rnd()*.4)})}let f=_8(ut(),this.wind,.035);this.schar(new e2([{geo:u2().geometrie(),mat:f}],t,{weit:95,schatten:!1,hoechst:520})),this.bauSchar(d2(`#d8412f`),n,90),this.bauSchar(f2,r,80),this.bauSchar(p2,i,110),this.bauSchar(m2(),a,45,!1),this.bauSchar(g2,o,80,!0,18),this.bauSchar(_2,s,130),this.bauSchar(v2,c,110)}waesche(e){let t=this.strecke,n=[],r=[],i=new D,a=[`#f7f3ea`,`#e4574a`,`#5a9be0`,`#f2c14e`,`#8fcf9a`,`#f0a3bd`].map(e=>new x(e)),o=0,s=(e,t,r)=>{let i=.35,o=t.clone().sub(e),s=o.length();for(o.normalize();i<s-.5;){let c=.45+this.rnd()*.6,l=.6+this.rnd()*.6;if(i+c>s-.2)break;let u=(i+c/2)/s,d=e.clone().lerp(t,u);d.y-=4*u*(1-u)*r;let f=new sr(c,l,2,3).translate(0,-l/2,0).rotateY(Math.atan2(o.x,o.z)-Math.PI/2).translate(d.x,d.y,d.z),p=f.attributes.uv;for(let e=0;e<p.count;e++)p.setY(e,(1-p.getY(e))*l);let m=a[Math.floor(this.rnd()*a.length)],h=new Float32Array(p.count*3);for(let e=0;e<p.count;e++)h.set([m.r,m.g,m.b],e*3);f.setAttribute(`color`,new sa(h,3)),n.push(f.toNonIndexed()),i+=c+.12}};for(let e=12;e<t.laenge&&o<14;e+=17){let n=e/t.laenge;if(!(n<.16||n>.85||n>.42&&n<.54||n>.66&&n<.78))continue;let i=(o%2?1:-1)*(t.mische(t.haupt,t.haupt.halb,e)+t.rand+2.1),a=t.punkt(e,i),c=t.punkt(e+5.5,i);if(!this.frei(a.x,a.z,.4)||!this.frei(c.x,c.z,.4))continue;o++,this.belege((a.x+c.x)/2,(a.z+c.z)/2,2);let l=new m8(a.x,this.gelaende.hoehe(a.x,a.z,!0)+2.2,a.z),u=new m8(c.x,this.gelaende.hoehe(c.x,c.z,!0)+2.2,c.z);for(let e of[l,u])r.push({m:g8(e.x,e.y-2.2,e.z,a.w)});s(l,u,.18)}for(let e of[.028,.075,.098,.135,.94]){let n=e*t.laenge,r=this.rand(n)+1.1,a=t.punkt(n,r),o=t.punkt(n+2.5,-r);for(let e of[a,o])i.dazu(K([e.x,e.y-.3,e.z],[e.x,e.y+6.3,e.z],.09,6),B(`#a97a4a`));let c=new m8(a.x,a.y+6.1,a.z),l=new m8(o.x,o.y+6.1,o.z);s(c,l,.75);for(let e=0;e<12;e++){let t=e=>{let t=c.clone().lerp(l,e);return[t.x,t.y-4*e*(1-e)*.75,t.z]};i.dazu(K(t(e/12),t((e+1)/12),.02,3),U(`#efe6d2`))}}{let e=i.netz();this.gruppe.add(e)}if(!n.length)return;let c=new bt(vi(n,!1),_8(new ta({vertexColors:!0,side:2,roughness:.9}),this.wind,.16,!0));c.castShadow=!0,c.receiveShadow=!0,this.gruppe.add(c);let l=new D;l.dazu(H(.05,.06,2.35,8),B(`#b98a5a`),{y:1.1}).dazu(z(.6,.07,.07,.01,1),B(`#a97a4a`),{y:2.2}),this.bauSchar(l,r,90)}nadeln(e){let t=this.strecke,n=[],r=(e,t,r,i,a)=>{let o=this.gelaende.nah(e,t).d<34,s=o?24:14,c=o?15:9,l=[],u=[],d=this.gelaende.hoehe(e,t,!0)-2.5;for(let n=0;n<=c;n++){let o=n/c,f=a===0?o<.5?1-1.35*o:o<.86?.325-(o-.5)*.35:o<.95?.34:.26*(1-(o-.95)*12):o<.42?1-o:o<.93?.56-(o-.42)*.09:o<.98?.54:.3;for(let a=0;a<s;a++){let c=a/s*Math.PI*2,p=.82+.36*sy(Math.sin(c)*2.6+e,Math.cos(c)*2.6+t)+.16*(sy(Math.sin(c)*7+e,Math.cos(c)*7+o*2)-.5)+.07*Math.sin(o*38),m=Math.max(0,r*f*p);if(l.push(e+Math.sin(c)*m,d+(i+2.5)*(o===1?.985:o),t+Math.cos(c)*m),n){let e=(n-1)*s+a,t=(n-1)*s+(a+1)%s;u.push(e,t,e+s,e+s,t,t+s)}}}let f=l.length/3;l.push(e,d+(i+2.5)*.99,t);for(let e=0;e<s;e++)u.push(c*s+e,c*s+(e+1)%s,f);let p=new rn;p.setAttribute(`position`,new E(l,3)),p.setIndex(u);let m=l.length/3,h=new Float32Array(m*4);for(let e=0;e<m;e++)h.set([99,0,1,0],e*4);p.setAttribute(`bahn`,new sa(h,4)),p.setAttribute(`extra`,new sa(new Float32Array(m*2),2)),p.computeVertexNormals(),n.push(p)},i=(e,n,i,a,o)=>{let s=t.punkt(e,n);this.frei(s.x,s.z,i*1.05,2)&&(this.belege(s.x,s.z,i*1.05),r(s.x,s.z,i,a,o))},a=t.laenge;i(.075*a,21,9,25,0),i(.05*a,-34,17,17,1),i(.34*a,-24,10,27,0),i(.47*a,24,8,21,0),i(.93*a,-23,9,23,0),i(.62*a,26,11,28,0);for(let e=0;e<260;e++){let e=this.rnd()*a,n=this.rnd()<.5?1:-1,r=this.rnd()<.35?0:1;if(t.istAbgrund(e,n))continue;let o=r?9+this.rnd()*20:4+this.rnd()*5;i(e,n*(16+o+this.rnd()*95),o,r?8+this.rnd()*17:9+this.rnd()*14,r)}let o=t.plan.abschnitte.find(e=>e.art===`schlucht`);for(let e=o.von*a+6;e<o.bis*a-4;e+=9)for(let n of[1,-1]){let i=8+this.rnd()*3.5,a=t.punkt(e,n*(this.rand(e)+i*.98+.6));this.gelaende.nah(a.x,a.z).d<i*.86||this.amAst(a.x,a.z,i)||(this.belege(a.x,a.z,i*.9),r(a.x,a.z,i,11+this.rnd()*9,1))}{let e=(o.von+o.bis)*.5*a,r=t.punkt(e,0),i=S2(this.rand(e)+1.6,1.9,2.6,sy);i.rotateY(r.w).translate(r.x,r.y-.8,r.z);let s=i.attributes.position.count,c=new Float32Array(s*4);for(let e=0;e<s;e++)c.set([99,0,1,0],e*4);i.setAttribute(`bahn`,new sa(c,4)),i.setAttribute(`extra`,new sa(new Float32Array(s*2),2)),n.push(i)}for(let t of by(vi(n,!1),6)){let n=new bt(t,e);n.castShadow=n.receiveShadow=!0,this.gruppe.add(n)}}async bardenas(e){let t=this.strecke,n=this.gelaende,r=(await Promise.all([`fels_gross`,`fels_flach`,`fels_gruppe`,`busch`,`mauerrest`,`olivenbaum`,`lavendel`].map(or))).map(e=>v(e)),i=(await Promise.all([`fels_gross_fern`,`fels_flach_fern`,`fels_gruppe_fern`,`busch_fern`,`mauerrest_fern`,`olivenbaum_fern`].map(or))).map(e=>v(e));e(.7);let a=[[],[],[],[],[],[],[]],o=[2,1.2,1.8,.7,1.3,1.6,.6];await this.bardenasBauten();let s=()=>new x().setHSL(.1+this.rnd()*.03,.3,.8+this.rnd()*.15),c=(e,r,i,c,l=.1)=>{let u=t.punkt(r,i),d=o[e]*c*.7;this.frei(u.x,u.z,d,.5)&&(this.belege(u.x,u.z,d*.8),a[e].push({m:g8(u.x,n.hoehe(u.x,u.z,!0)-l*c,u.z,this.rnd()*6,c),farbe:e<3?s():e===3||e===5?new x().setHSL(.16,.35,.8):void 0}))};for(let e=0;e<t.laenge;e+=3.2)for(let n of[1,-1]){if(t.istAbgrund(e,n))continue;let r=t.mische(t.haupt,t.haupt.halb,e)+t.rand,i=this.rnd(),a=r+1+this.rnd()*this.rnd()*26,o=t.abschnitt(e);o===`fluss`?i<.5?c(1,e,n*(r+.9+this.rnd()*9),.45+this.rnd()*.8,.3):i<.72&&c(3,e,n*(r+1+this.rnd()*12),.6+this.rnd()*.5,.05):o===`schaefer`?i<.34?c(5,e,n*(r+2+this.rnd()*15),.8+this.rnd()*.5,.05):i<.5?c(4,e,n*(r+2.2),1,.05):i<.74?c(6,e,n*(r+.8+this.rnd()*5),.9+this.rnd()*.5,.05):i<.86&&c(3,e,n*a,.7,.05):i<.16?c(0,e,n*(a+2),.6+this.rnd()*1.4,.35):i<.28?c(1,e,n*a,.7+this.rnd()*1.1,.2):i<.4?c(2,e,n*(a+1),.6+this.rnd()*.9,.2):i<.78?c(3,e,n*a,.6+this.rnd()*.9,.05):i<.81?c(4,e,n*(r+2.4),1,.05):i<.88&&c(5,e,n*(r+3+this.rnd()*9),.8+this.rnd()*.4,.05)}r.forEach((e,t)=>{a[t].length&&this.schar(new e2(e,a[t],{weit:[170,85,110,75,95,150,45][t],schatten:t!==6,fern:i[t],fernAb:[26,14,20,11,18,22][t]}))})}async bardenasBauten(){let e=this.strecke,t=e.laenge,n=this.gelaende,r=(e,t,n,r,i)=>{let a=this.einzel(e,t,n,r,{r:i});i===3&&(a.scale.setScalar(1.45),a.position.y+=.35,a.rotation.z=.16)};for(let n of[.225,.292]){let r=n*t,i=e.mische(e.haupt,e.haupt.halb,r);this.einzel(x2(),r,i+3.5,0,{y:e.punkt(r,i+1).y-.38})}{let e=.418*t;r(b2(),e,-(this.rand(e)+7.5),-Math.PI/2+.25,6)}{let e=.45*t;r(y2(),e,this.rand(e)+3.6,.6,3.4)}{let e=.505*t;r(b2(),e,this.rand(e)+13,Math.PI/2,7)}{let e=.825*t;r(w2(),e,this.rand(e)+3.4,.9,3)}{let e=.785*t;r(w2(),e,-(this.rand(e)+3.4),2.4,3)}{let e=.862*t,n=this.rand(e)+1.6,r=new D,i=e=>6.4-4*e*(1-e)*.9;for(let e of[-1,1]){for(let t of[-.8,.8])r.dazu(K([e*n,-1,t],[e*n,7.9,t],.16,7),B(`#8d5e35`));r.dazu(z(.2,.2,2.1,.03,1),B(`#a97a4a`),{x:e*n,y:7.5});for(let t of[-1,1])for(let a=0;a<12;a++){let o=a/12,s=(a+1)/12;r.dazu(K([(o*2-1)*n,i(o)+(e>0?1.1:0),t*.8],[(s*2-1)*n,i(s)+(e>0?1.1:0),t*.8],.035,4),U(`#d9c393`))}}for(let e=0;e<34;e++)e%11!=7&&r.dazu(z(.42,.06,1.7,.01,1),B([`#c98f56`,`#b67c48`,`#a56f3f`][e%3]),{x:((e+.5)/34*2-1)*n,y:i((e+.5)/34),rx:(e%5-2)*.02});this.einzel(r,e,0)}{let r=v(await or(`storch_nest`)),i=[],a=[];for(let[r,o]of[[.03,1],[.955,-1],[.55,-1]]){let s=r*t,c=e.punkt(s,o*(this.rand(s)+4));if(!this.frei(c.x,c.z,.9))continue;this.belege(c.x,c.z,.9);let l=n.hoehe(c.x,c.z,!0);a.push({m:g8(c.x,l,c.z,0)}),i.push({m:g8(c.x,l+6.9,c.z,this.rnd()*6)})}i.length&&this.schar(new e2(r,i,{weit:130})),this.bauSchar(new D().dazu(H(.13,.2,7,8),B(`#a97a4a`),{y:3.4}).dazu(z(1.5,.12,1.5,.02,1),B(`#8d5e35`),{y:6.85}),a,160)}let i=(e,t=.9,n=.3,r=!1)=>i=>{e.push({m:g8(i.x,i.y,i.z,r?i.w:this.rnd()*6,t+this.rnd()*n)})},a=[],o=[],s=[],c=[],l=[],u=[];this.streue(`ebene`,12,[.8,4],.6,i(a,1,.9)),this.streue(`kante`,10,[.6,2],.6,i(a,1,.6)),this.streue(`schlucht`,6,[.4,1],.5,i(a,.9,.4)),this.streue(`fluss`,14,[.8,6],1.1,i(o,.8,.6)),this.streue(`fluss`,40,[.7,9],.5,i(l,.8,.5)),this.streue(`ebene`,16,[.6,9],.6,i(s,.9,.8)),this.streue(`schaefer`,6,[.6,2],.6,i(u));for(let e of[`ebene`,`kante`,`schaefer`,`schlucht`,`fluss`])this.streue(e,3,[.5,.9],.6,i(c,1,.1,!0));this.bauSchar(C2(),a,100),this.bauSchar(T2(),o,90),this.bauSchar(E2(),s,60),this.bauSchar(d2(`#c2452a`),c,90),this.bauSchar(h2(),l,80,!1),this.bauSchar(f2,u,80)}async zuschauer(){let e=this.strecke,t=e.laenge,n=[[`fr_bauer`,`jubeln`,1.75,1],[`zu_mango`,``,.95,0],[`zu_kiki`,``,.62,0],[`zu_fjord`,``,1,0],[`zu_rosso`,``,.62,0],[`si_katze_rot`,``,.6,2],[`si_katze_getigert`,``,.6,2],[`si_katze_dreifarbig`,``,.6,2],[`si_katze_schwarzweiss`,``,.6,2],[`si_mastin`,``,1.05,2],[`si_podenco`,``,.9,2],[`si_galgo`,``,1,2],[`si_mischling_klein`,``,.6,2],[`me_freiwillige_1`,``,1.7,3],[`me_manolo`,``,1.72,3],[`me_baeckerin`,``,1.68,3],[`me_paco`,``,1.7,3],[`me_rocio`,``,1.66,3]],r={dorf:[`fr_bauer`,`zu_mango`,`zu_kiki`,`zu_fjord`,`si_katze_getigert`,`si_mischling_klein`,`me_baeckerin`],bardenas:[`zu_rosso`,`zu_mango`,`si_podenco`,`si_galgo`,`si_katze_rot`,`me_paco`],wald:[`zu_fjord`,`zu_mango`,`si_mastin`,`si_mischling_klein`,`si_katze_getigert`,`me_freiwillige_1`,`fr_bauer`],basar:[`si_katze_rot`,`si_katze_dreifarbig`,`si_katze_schwarzweiss`,`zu_kiki`,`si_mastin`,`me_manolo`,`me_rocio`],kueste:[`si_galgo`,`si_podenco`,`si_katze_dreifarbig`,`zu_rosso`,`si_mischling_klein`,`me_freiwillige_1`,`me_rocio`,`me_paco`]},i=n.filter(e=>r[this.art].includes(e[0])),a=await Promise.all(i.map(async([e])=>or(e))),o=i.map(()=>[]),s=[],c=[[.004,1,26],[.985,-1,26],[e.schanzen[0].s/t+.012,-1,12],[.22,1,9],[.45,-1,9],[.76,1,9],[.9,1,8],[.045,-1,14],[.955,1,14],[.33,1,8],[.6,-1,9]],l=this.art===`bardenas`?.6:1,u=this.belegt.slice();for(let[n,r,a]of c){let c=Math.round(a*l);for(let a=0;a<c;a++){let l=n*t+(a-c/2)*.95+this.rnd()*.3;if(e.istAbgrund(l,r))continue;let d=r*(e.mische(e.haupt,e.haupt.halb,l)+e.rand+1.25+a%2*.9),f=e.punkt(l,d);if(this.amAst(f.x,f.z,1)||u.some(e=>Math.hypot(e.x-f.x,e.z-f.z)<e.r*1.25+.4))continue;let p=Math.floor(this.rnd()*i.length);i[p][3]%2&&this.rnd()<.55&&(p=Math.floor(this.rnd()*i.length));let m=i[p][3]%2,h=f.y-.12,g=m?0:.62;g&&s.push({m:g8(f.x,h,f.z,f.w+this.rnd()*.5)});let _=Math.atan2(-Math.cos(f.w)*r,Math.sin(f.w)*r)+(this.rnd()-.5)*.6;o[p].push({m:g8(f.x,h+g,f.z,_),hopst:.05+this.rnd()*.95}),this.belege(f.x,f.z,.4)}}let d=i.map((e,t)=>e[3]%2?-1:t).filter(e=>e>=0);for(let e of this.gaeste){let t=e.katze?d.filter(e=>i[e][0].startsWith(`si_katze`)):d;o[t[Math.floor(this.rnd()*t.length)]].push({m:g8(e.x,e.y,e.z,e.w),hopst:!e.katze&&this.rnd()<.3?.1+this.rnd()*.5:void 0})}a.forEach((e,t)=>{if(!o[t].length)return;let[,,n]=i[t],r=e.clips.find(e=>/jubel|wink|cheer|freu/i.test(e.name))??e.clips.find(e=>/idle|steh|sitz|warte/i.test(e.name))??e.clips[0],a=v(e,r?.name,.6),s=e.clips.find(e=>e.name===`run`),c=i[t][3]===0&&s?Ev(e.szene,s)?.vorn:null;if(i[t][3]<2)for(let e of a)e.geo.rotateY(c?-Math.atan2(c.x,c.z):Math.PI);let l=new St;for(let e of a)e.geo.computeBoundingBox(),l.union(e.geo.boundingBox);let u=n/(l.max.y-l.min.y);for(let e of a)e.geo.translate(-(l.min.x+l.max.x)/2,-l.min.y,-(l.min.z+l.max.z)/2).scale(u,u,u);this.schar(new e2(a,o[t],{weit:75,schatten:this.guete!==`niedrig`}))});let f=new D;for(let e of[.1,.31,.52])for(let t of[-1,1])f.dazu(z(.8,.15,.03,.01,1),B(`#d2a066`),{y:e,z:t*.33}),f.dazu(z(.03,.15,.66,.01,1),B(`#c08c55`),{y:e,x:t*.39});f.dazu(z(.8,.03,.68,.01,1),B(`#dcae75`),{y:.61}),this.bauSchar(f,s,70)}gras(){let e=this.strecke,t=this.thema.gras,n=[],r=[],i=[],a=bi(3),o=new x(t.unten),s=new x(t.oben);for(let e=0;e<11;e++){let e=a()*6.28,t=a()*.2,c=.13+a()*.2,l=.02,u=Math.sin(e)*t,d=Math.cos(e)*t,f=a()*6.28,p=.05+a()*.14,m=Math.cos(f)*l,h=-Math.sin(f)*l,g=Math.sin(e)*p,_=Math.cos(e)*p,v=[[u-m,0,d-h,0],[u+m,0,d+h,0],[u+g*.4+m*.8,c*.55,d+_*.4+h*.8,.55],[u+g*.4-m*.8,c*.55,d+_*.4-h*.8,.55],[u+g,c,d+_,1]];for(let e of[0,1,2,0,2,3,3,2,4]){let t=v[e];n.push(t[0],t[1],t[2]),r.push(0,1,0);let a=o.clone().lerp(s,t[3]);i.push(a.r,a.g,a.b)}}let c=new rn;c.setAttribute(`position`,new E(n,3)),c.setAttribute(`normal`,new E(r,3)),c.setAttribute(`color`,new E(i,3));let l=_8(new ta({vertexColors:!0,side:2,roughness:.9}),this.wind,.16,!1,!0),u=[],d=[],f=this.guete===`niedrig`?Math.min(3e3,t.n):t.n,p=[`#ffffff`,`#ffd54a`,`#e8503c`,`#a77be0`].map(e=>new x(e));for(let n=0;n<f;n++){let r=this.rnd()*e.laenge,i=this.rnd()<.5?1:-1,a=e.mische(e.haupt,e.haupt.halb,r);if(e.istAbgrund(r,i))continue;let o=a+.7+this.rnd()**1.6*t.weit,s=e.punkt(r,i*o);if(sy(s.x*.23,s.z*.23)<.42||this.amAst(s.x,s.z,.2))continue;let c=o<a+e.rand+1?s.y-.02:this.gelaende.hoehe(s.x,s.z,!0)-.02;if(this.art===`kueste`&&c<1.9)continue;let l=.7+this.rnd()*.9;u.push({m:g8(s.x,c,s.z,this.rnd()*6,l),farbe:new x().setHSL(.15+this.rnd()*.12,.25,.75+this.rnd()*.15)}),t.blumen&&n%6==0&&d.push({m:g8(s.x+.2,c,s.z,this.rnd()*6,l),farbe:p[Math.floor(sy(s.x*.1,s.z*.1)*3.99)]})}if(this.schar(new e2([{geo:c,mat:l}],u,{weit:50,schatten:!1,hoechst:1500})),d.length){let e=[];for(let t=0;t<4;t++)e.push(new Ti(.034,7).rotateX(-1.1).rotateY(t*1.7).translate(Math.sin(t*2.4)*.13,.3+t*.03,Math.cos(t*2.4)*.13));this.schar(new e2([{geo:vi(e),mat:_8(new ta({side:2,roughness:.8}),this.wind,.16,!1,!0)}],d,{weit:45,schatten:!1,hoechst:320}))}}async kraut(){if(this.art!==`dorf`&&this.art!==`wald`)return;let e=this.strecke,t=await m(`texturen/unkraut.webp`,!0,!1),n=[];for(let e=0;e<2;e++)n.push(new sr(1,1).translate(0,.46,0).rotateY(e*Math.PI/2));let r=vi(n),i=r.attributes.normal;for(let e=0;e<i.count;e++)i.setXYZ(e,0,1,0);let a=[];for(let t=0;t<700;t++){let t=this.rnd()*e.laenge,n=this.rnd()<.5?1:-1,r=e.punkt(t,n*(e.mische(e.haupt,e.haupt.halb,t)+e.rand+1.2+this.rnd()*9));this.frei(r.x,r.z,.3,.6)&&a.push({m:g8(r.x,this.gelaende.hoehe(r.x,r.z,!0)-.05,r.z,this.rnd()*6,.7+this.rnd()*.8),farbe:new x().setHSL(.22,.35,.85)})}this.schar(new e2([{geo:r,mat:_8(new ta({map:t,alphaTest:.45,side:2,roughness:.95}),this.wind,.06,!1,!0)}],a,{weit:70,schatten:!1}))}setzeGuete(e){this.guete=e;let t=e===`hoch`?2048:e===`mittel`?1536:1024;this.sonne.shadow.mapSize.set(t,t),this.sonne.shadow.map?.dispose(),this.sonne.shadow.map=null}vogel=null;leben(e,t,n,r){let i=this.art===`bardenas`,a=this.strecke,o=this.guete===`niedrig`?.45:1,s=Math.random;for(let t of this.dreher)t.achse===`x`?t.o.rotation.x+=e*t.tempo:t.o.rotation.z+=e*t.tempo;for(let n of this.bewegt)n(e,t);if(!this.vogel){let e=new rn;e.setAttribute(`position`,new E([0,0,.35,.12,0,-.1,-.12,0,-.1,.05,0,.12,1,0,-.15,.08,0,-.18,-.05,0,.12,-.08,0,-.18,-1,0,-.15,0,0,-.05,.12,0,-.5,-.12,0,-.5],3)),this.vogel=new yr(e,new cr({side:2,uniforms:{t:this.wind,c:{value:new x(this.thema.vogel)}},vertexShader:`uniform float t; void main(){ vec3 p = position; float w = float(gl_InstanceID); p.y += abs(p.x) * sin(t * (7.0 + mod(w, 3.0)) + w * 2.1) * 0.6; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.0); }`,fragmentShader:`uniform vec3 c; void main(){ gl_FragColor = vec4(c, 1.0);
#include <colorspace_fragment>
}`}),28),this.vogel.frustumCulled=!1,this.gruppe.add(this.vogel)}for(let e=0;e<28;e++){let n=Math.floor(e/7),i=t*(.16+n*.05)+e%7*.09+n*3,a=38+n*22+e%3*3,o=r.x+Math.cos(i)*a,s=r.z+Math.sin(i)*a+20;this.vogel.setMatrixAt(e,g8(o,r.y+19+n*9+Math.sin(t+e)*1.2+e%4,s,-i,1.1+n*.5))}this.vogel.instanceMatrix.needsUpdate=!0;for(let t of this.rauch)s()<e*2.2*o&&Math.hypot(t.x-r.x,t.z-r.z)<85&&n.neu({x:t.x,y:t.y,z:t.z,vx:.5,vz:.25,vy:1,dauer:2.8,gr:.4,gr2:1.9,farbe:`#f3efe8`,deck:.42,bild:u.wolke,dreh:s()*6,vdreh:s()-.5});if(s()<e*9*o){let e=(a.orte(r.x,r.z).s+6+s()*34)%a.laenge,o=a.abschnitt(e),c=(s()-.5)*24,l=a.punkt(e,c),d=l.y;[`wald`,`kern`,`hochwald`,`senke`,`hang`,`schonung`,`klamm`].includes(o)?n.neu({x:l.x,y:d+4+s()*3,z:l.z,vx:.8,vz:s()-.5,vy:-.9,dauer:4.5,gr:.17,farbe:[`#d9a53a`,`#9fb04a`,`#c96f2e`][Math.floor(s()*3)],bild:u.blatt,dreh:s()*6,vdreh:3}):[`feld`,`bach`,`hof`,`schaefer`,`lichtung`,`oliven`,`zentrum`,`dorfweiss`,`serpentinen`].includes(o)&&s()<.6?n.neu({x:l.x,y:d+.8+s()*1.4,z:l.z,vx:s()*1.6-.8,vz:s()*1.6-.8,vy:.25,dauer:4,gr:.3,gr2:.26,farbe:[`#ffffff`,`#ffd23c`,`#ff9a4a`,`#8fc8ff`][Math.floor(s()*4)],bild:u.falter,dreh:s()-.5,vdreh:Math.sin(t)*.9}):this.art===`basar`?s()<.4&&n.neu({x:l.x,y:d+1+s()*2,z:l.z,vx:.3,vz:.2,vy:.12,dauer:3,gr:.05,farbe:`#ffe9b0`,deck:.7,bild:u.glanz}):i&&n.neu({x:l.x,y:d+.2,z:l.z,vx:2.4,vz:1.1,vy:.25,dauer:2.6,gr:.6,gr2:2.6,farbe:`#e6cfa4`,deck:.2,bild:u.wolke,dreh:s()*6})}}schritt(e,t,n){this.wind.value=e,this.himmelT?.(e),t.updateMatrixWorld(),this.blick.setFromProjectionMatrix(this.pv.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let r=this.guete===`hoch`?1:this.guete===`mittel`?.75:.5;for(let n of this.scharen)n.schritt(t.position,this.blick,r,e);this.sammler.schritt(t.position,r,e),this.sonne.shadow.camera;let i=60/this.sonne.shadow.mapSize.x,a=new m8().crossVectors(h8,this.sonnenRichtung).normalize(),o=new m8().crossVectors(this.sonnenRichtung,a),s=Math.round(n.dot(a)/i)*i,c=Math.round(n.dot(o)/i)*i,l=n.dot(this.sonnenRichtung),u=a.multiplyScalar(s).addScaledVector(o,c).addScaledVector(this.sonnenRichtung,l);this.sonne.target.position.copy(u),this.sonne.position.copy(u).addScaledVector(this.sonnenRichtung,80)}nebelAn=null;freigeben(){for(let e of this.scharen)e.freigeben();this.sammler.freigeben(),wm(this.gruppe,!0),this.sonne.shadow.map?.dispose()}},x8=class{R;klang;o;t;lage;alt={platz:0,extra:``,rad:-1};warn=0;satzZeit=0;wurzel=document.createElement(`div`);constructor(e,t,n,r){this.R=e,this.klang=t,this.o=r;let i=r.zeitfahren,a=r.teilung!==null,o=n.belegung[r.wer],s=this.wurzel;s.className=`sicht${a?` ${r.teilung} s${r.wer}`:``}`,hi.append(s),s.innerHTML=`<div class="hud${i?` zeit`:``}" hidden><div class="tempo"></div><div class="kapsel obenlinks">${a?`<b class="wer">Spieler ${r.wer+1}</b>`:``}<span>Runde <b class="r">1/${e.wahl.runden}</b></span><span><img class="napf" src="${em()}" alt="Futter"><b class="f">0</b></span><b class="z">0:00,00</b>${i&&r.best?`<span class="best">Bestzeit <b>${mn(r.best)}</b></span>`:``}</div>
      <div class="itemfeld"${i?` hidden`:``}></div><div class="itemname"></div><div class="itemsatz" hidden></div><canvas class="karte2" width="540" height="540"></canvas>${r.wer?``:`<div class="obenrechts"><button class="rund ton" aria-label="Ton an oder aus"></button><button class="rund pz" aria-label="Pause">${ur(`pause`)}</button></div>`}
      <div class="platz"${i?` hidden`:``}>1<small>.</small></div><div class="falsch tafel" hidden>Falsche Richtung</div><div class="gefahr" hidden>${ur(`warnung`)}<span>Der Roboter hat dich im Blick</span></div><div class="tipp">${a?`Gas <b>${ns(o.gas)}</b> · Lenken <b>${ns(o.links)} ${ns(o.rechts)}</b> · Springen und Drift <b>${ns(o.drift)}</b> · Powerup <b>${ns(o.extra)}</b>`:`Leertaste: springen · in der Kurve halten: Drift${i?``:` · E: Powerup einsetzen`}`}</div></div><div class="ansage"></div>`;let c=document.createElement(`div`);c.className=`kopf flug`,c.hidden=!0,r.wer||(c.innerHTML=`<button class="knopf" data-a="ueber">Überspringen</button>`,hi.append(c));let l=di(`.hud`,s);if(a||l.append(n.felder(i)),En({ueber:r.ueberspringen},c),!r.wer){di(`.pz`,s).addEventListener(`click`,r.pause);let e=di(`.ton`,s),n=()=>{e.innerHTML=ur(t.stumm?`stumm`:`ton`)};n(),e.addEventListener(`click`,()=>{t.setzeStumm(!t.stumm),n()})}this.t={platz:di(`.platz`,s),runde:di(`.r`,s),futter:di(`.f`,s),zeit:di(`.z`,s),item:di(`.itemfeld`,s),name:di(`.itemname`,s),satz:di(`.itemsatz`,s),karte:di(`.karte2`,s).getContext(`2d`),bahn:this.zeichneBahn(),tempo:di(`.tempo`,s),falsch:di(`.falsch`,s),gefahr:di(`.gefahr`,s),hud:l,flug:c,ansage:di(`.ansage`,s)},this.t.karte.scale(2,2),setTimeout(()=>di(`.tipp`,s)?.classList.add(`weg`),2e4)}zeichneBahn(){let e=this.R.strecke,t=e.haupt,n=1e9,r=-1e9,i=1e9,a=-1e9;for(let e=0;e<t.n;e++)n=Math.min(n,t.x[e]),r=Math.max(r,t.x[e]),i=Math.min(i,t.z[e]),a=Math.max(a,t.z[e]);let o=230/Math.max(r-n,a-i);this.lage=(e,t)=>[135-(e-(n+r)/2)*o,135-(t-(i+a)/2)*o];let s=document.createElement(`canvas`);s.width=s.height=540;let c=s.getContext(`2d`);c.scale(2,2),c.lineJoin=c.lineCap=`round`;let l=(e,t)=>{c.beginPath();for(let t=0;t<e.n;t+=3)c.lineTo(...this.lage(e.x[t],e.z[t]));t?c.closePath():c.lineTo(...this.lage(e.x[e.n-1],e.z[e.n-1])),c.stroke()};c.strokeStyle=`rgba(12,22,18,.75)`,c.lineWidth=17,l(t,!0),c.lineWidth=11,l(e.ast,!1),c.strokeStyle=`#d9c496`,c.lineWidth=5,l(e.ast,!1),c.strokeStyle=`#fffaf0`,c.lineWidth=9,l(t,!0);let u=this.lage(t.x[0],t.z[0]);return c.fillStyle=`#d23a2b`,c.fillRect(u[0]-10,u[1]-3,20,6),s}sichtbar(e){this.t.hud.hidden=e,this.t.flug.hidden=!e||!!this.o.wer}bild(e,t){let n=this.R,r=n.karts[this.o.wer],i=this.t,a=this.alt,o=(e,t)=>{e.textContent!==t&&(e.textContent=t)};r.platz!==a.platz&&(i.platz.innerHTML=`${r.platz}<small>.</small>`,a.platz&&S8(i.platz,`ruck`),a.platz=r.platz),o(i.runde,`${vn(r.runde+1,1,n.wahl.runden)}/${n.wahl.runden}`),o(i.futter,String(r.futter)),o(i.zeit,mn(r.fertig?r.endzeit:n.zeit));let s=r.extra??``;if(r.auslosen>0){let e=Math.max(0,1.5-r.auslosen),t=Math.floor(17*(e-e*e*.24));s=ia[t*5%ia.length],t!==a.rad&&(a.rad=t,this.klang.mache(`los_rad`))}let c=r.auslosen>0,l=s+(c?`*`:r.anzahl);if(l!==a.extra){let e=!!r.extra&&!c;i.item.innerHTML=s?`<img src="${Ep(s)}" alt="">${e&&r.anzahl>1?`<b>${r.anzahl}</b>`:``}`:``,i.item.classList.toggle(`frisch`,e&&a.extra.endsWith(`*`)),o(i.name,e?ea[r.extra].name:``),e&&a.extra.endsWith(`*`)&&(this.klang.mache(`kiste`),this.o.neu(r.extra)&&(o(i.satz,ea[r.extra].satz),this.satzZeit=6)),e||(this.satzZeit=0),a.extra=l}this.satzZeit-=e,i.satz.hidden=this.satzZeit<=0,i.tempo.classList.toggle(`an`,r.turbo>0||r.zoomies>0),i.falsch.hidden=!(n.phase===`rennen`&&!r.fertig&&r.v>3&&Math.cos(r.w-r.ort.w)<-.4),this.warn-=e,i.gefahr.hidden=this.warn<=0;let u=i.karte;if(u.clearRect(0,0,270,270),u.drawImage(i.bahn,0,0,270,270),t){let[e,n]=this.lage(t.x,t.z);u.beginPath(),u.arc(e,n,9,0,7),u.fillStyle=`rgba(160,232,255,.7)`,u.fill()}for(let e of[...n.karts].sort((e,t)=>e===r?1:t===r?-1:0)){let[t,i]=this.lage(e.x,e.z);u.beginPath(),u.arc(t,i,e===r?11:8,0,7),u.fillStyle=e.daten.farbe,u.fill();let a=e.nr<n.menschen;u.lineWidth=a?4:2,u.strokeStyle=e===r?`#ffe49a`:a?`#ffffff`:`#13201b`,u.stroke()}}warne(){this.warn=3}blitz(){S8(this.t.item,`blitz`)}futterPlus(){let e=this.t.futter.parentElement;S8(e,`plus`);let t=this.t.hud;if(t.querySelectorAll(`.flieg`).length>6)return;let n=e.getBoundingClientRect(),r=this.wurzel.getBoundingClientRect(),i=document.createElement(`img`);i.className=`flieg`,i.src=em(Math.random()<.5?`keks`:`brocken`),i.alt=``,i.style.setProperty(`--x`,`${r.left+r.width/2-n.left-14}px`),i.style.setProperty(`--y`,`${r.top+r.height*.66-n.top}px`),i.style.left=`${n.left-r.left}px`,i.style.top=`${n.top-r.top-4}px`,i.addEventListener(`animationend`,()=>i.remove()),t.append(i)}sage(e,t=!1){this.t.ansage.classList.toggle(`klein`,t),this.t.ansage.innerHTML=`<span>${e}</span>`}};function S8(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}var C8=()=>({gemeldet:!1,je:[0,1].map(()=>({t:0,start:{w:0,neu:!0,y:0}}))}),w8=class{klang;steuerung;renderer;karts=[];buehne;wo=`leer`;szene=new ge;kamera=new h(58,1,.15,900);umgebung;get licht(){return this.umgebung.dorf}welt=null;ort=null;rennen=null;ansicht=null;ehrung=null;anzeigen=[];kamera2=new h(58,1,.15,900);teilung=`oben`;neuesPowerup=()=>!1;fahrt=null;geist=null;geistBild=null;geistSicht=Et();aufnahme=null;rest=0;flug=-1;verfolger=new t0;verfolger2=new t0;vorfuehrung=new o0;ziel=C8();pause=!1;g=`hoch`;autoGuete=!0;get guete(){return this.g}set guete(e){this.g=e,E0(e)}beiPause=()=>{};halt=!1;freieKamera=null;fremd=null;mess={fps:0,cpu:0,n:0,t:0,langsam:0,calls:0,dreiecke:0};constructor(e,t){this.klang=e,this.steuerung=t;let n=di(`#leinwand`),r=this.renderer=new wp({canvas:n,antialias:!0,powerPreference:`high-performance`});n.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.wo===`rennen`&&!this.pause&&this.beiPause()}),r.toneMapping=7,r.shadowMap.enabled=!0,r.shadowMap.type=1,r.info.autoReset=!1;let i=Object.fromEntries([...new Set(eo.map(e=>l0[e].stimmung))].map(e=>[e,c0(r,s0[e])]));this.umgebung=Object.fromEntries(eo.map(e=>[e,i[l0[e].stimmung]])),new ResizeObserver(()=>this.vermesse()).observe(document.documentElement),addEventListener(`orientationchange`,()=>setTimeout(()=>this.vermesse(),200)),this.dreheBuehne(n)}vermesse(){let e=innerWidth,t=innerHeight;e&&t&&(this.renderer.setPixelRatio(Math.min(devicePixelRatio,this.guete===`hoch`?1.75:this.guete===`mittel`?1.35:1)),this.renderer.setSize(e,t,!1),this.formate(),this.buehne&&(this.buehne.kamera.aspect=e/t))}get geteilt(){return!!this.rennen&&this.rennen.menschen>1&&this.flug<0&&!this.freieKamera&&(this.wo===`rennen`||this.wo===`ergebnis`)}formate(){let e=this.geteilt,t=innerWidth/innerHeight*(e?this.teilung===`oben`?2:.5:1);for(let e of[this.kamera,this.kamera2])Math.abs(e.aspect-t)>1e-4&&(e.aspect=t,e.updateProjectionMatrix())}setzeGuete(e){this.guete=e,this.welt?.setzeGuete(e),this.vermesse()}async ladeRacer(e){let t=0,n=await Promise.all(d.map(n=>or(n.tier.modell).then(n=>(e(++t/d.length*.8),n)))),r=await Promise.all(d.map(e=>me(e.tier.modell)));for(let[t,i]of d.entries()){let a=n[t];this.karts.push(new ra(new e0(i.id,new ay(a.szene,a.clips,i.tier,r[t])),i.farbe,t)),t%4==3&&(e(.8+t/d.length*.2),await new Promise(e=>setTimeout(e)))}this.buehne=new Tr(this.umgebung.dorf),this.vermesse()}async ladeWelt(e,t=()=>{}){if(this.ort===e&&this.welt)return this.welt;this.raeume(),this.wo=`leer`,this.welt&&(this.szene.remove(this.welt.gruppe),this.welt.freigeben(),this.welt=null,this.ort=null);let n=await b8.baue(e,this.guete,t);return vt(n.sonne,this.szene),n.setzeGuete(this.guete),this.welt=n,this.ort=e,this.szene.add(n.gruppe),this.szene.environment=this.umgebung[e],this.szene.environmentIntensity=l0[e].umgebung,this.szene.fog=new ii(...l0[e].nebel),n}starte(){let e=performance.now(),t=()=>{requestAnimationFrame(t);let n=performance.now(),r=(n-e)/1e3;e=n,this.halt||this.bild(r)};t()}raeume(){if(this.ansicht){this.szene.remove(this.ansicht.gruppe);for(let e of this.karts)this.ansicht.gruppe.remove(e.gruppe);this.ansicht.freigeben()}this.geistBild&&=(this.szene.remove(this.geistBild.gruppe),wm(this.geistBild.gruppe),null),this.ehrung&&=(this.ehrung.freigeben(this.szene),null),this.ansicht=null,this.rennen=null,this.geist=null,this.aufnahme=null,this.anzeigen=[],this.pause=!1,this.steuerung.zwei=!1,this.flug=-1,this.kamera.view?.enabled&&(this.kamera.view.enabled=!1,this.kamera.updateProjectionMatrix()),this.klang.fahrt(!1,0,0,0,!1)}neuesRennen(e){this.raeume();let t=this.rennen=new fs(this.welt.strecke,e);return this.buehne.karte&&this.buehne.szene.remove(this.buehne.karte.gruppe),this.ansicht=new g0(t,t.feld.map(e=>this.karts[e])),this.szene.add(this.ansicht.gruppe),this.rest=0,this.ziel=C8(),this.verfolger.springe(),this.verfolger2.springe(),t}zeigeVorfuehrung(e,t){let n=this.neuesRennen({spieler:e,runden:99,stufe:1,saat:t,lenkhilfe:!1,autopilot:!0});n.phase=`rennen`;for(let e=0;e<1080;e++)n.schritt(rs);n.ereignisse.length=0,this.wo=`vorfuehrung`}zeigeBuehne(e,t={}){this.wo!==`buehne`&&this.raeume(),this.wo=`buehne`;let n=this.buehne;n.zeige(this.karts[e]),n.spiele(Sn.warten,`warten`),n.dreh=.62,n.hoch=.16,n.ruhe=0,n.weit=t.weit??7.6,n.mitteX=t.x??-.1,n.mitteY=t.y??-.1}zeigeEhrung(e,t,n){this.raeume(),this.buehne.karte&&this.buehne.szene.remove(this.buehne.karte.gruppe),this.ehrung=new th(this.welt,e.map(e=>this.karts[e]),t,n,this.szene),this.wo=`ehrung`}async bereite(e){this.fahrt=e,this.neuesRennen(e.wahl);let t=!!e.wahl.allein;if(this.aufnahme=t?new vs:null,e.geist){let t=d.findIndex(t=>t.id===e.geist.fahrer),n=d[t],r=await or(n.tier.modell);this.geist=new bs(this.welt.strecke,e.geist,t);let i=this.geistBild=new ra(new e0(n.id,new ay(r.szene,r.clips,n.tier,await me(n.tier.modell))),n.farbe,t),a=new ta({color:`#a9ecff`,emissive:`#2a7f9c`,emissiveIntensity:.5,transparent:!0,opacity:.5,roughness:.3});i.fzg.stufe(!0,!1),i.fzg.gruppe.traverse(e=>{let t=e;t.isMesh&&(t.material=a,t.castShadow=t.receiveShadow=!1,t.renderOrder=3)}),this.szene.add(i.gruppe)}hi.innerHTML=``;let n=this.rennen;this.steuerung.zwei=n.menschen>1,this.anzeigen=n.leute.map((r,i)=>new x8(n,this.klang,this.steuerung,{wer:i,teilung:n.menschen>1?this.teilung:null,zeitfahren:t,best:e.best,ueberspringen:()=>this.flug=r0,pause:()=>this.beiPause(),neu:e=>this.neuesPowerup(e)})),this.wo=`rennen`,this.pause=!0,await this.renderer.compileAsync(this.szene,this.kamera).catch(()=>{});for(let t of this.anzeigen)t.sichtbar(e.flug);this.flug=e.flug?0:-1}los(){this.pause=!1,this.flug<0&&this.rennen.starteCountdown()}fahreZuEnde(){let e=this.rennen;for(let t=0;t<18e3&&!e.karts.every(e=>e.fertig);t++)e.phase===`ende`&&(e.phase=`rennen`),e.schritt(rs),e.ereignisse.length=0}bild(e,t=!0){let n=performance.now(),r=Math.min(e,.1),i=this.renderer;this.wo!==`rennen`&&this.steuerung.controller(!1),this.wo===`buehne`?(this.buehne.schritt(Math.min(r,.05)),de(performance.now()/1e3),t&&(i.info.reset(),i.render(this.buehne.szene,this.buehne.kamera))):this.wo===`ehrung`&&this.ehrung?(this.ehrung.schritt(r,this.kamera),this.freieKamera&&this.freieKamera(this.kamera),t&&(i.info.reset(),i.render(this.szene,this.kamera))):this.rennen&&this.ansicht&&this.welt&&this.wo!==`leer`&&(this.formate(),this.pause||this.rechne(r),t&&(i.info.reset(),this.zeichneRennen()));let a=this.mess;t&&(a.calls=i.info.render.calls,a.dreiecke=i.info.render.triangles),a.n++,a.t+=e,a.cpu+=performance.now()-n,a.t>1&&(a.fps=a.n/a.t,a.ms=a.cpu/a.n,a.langsam=a.fps<45&&this.wo===`rennen`&&!document.hidden?a.langsam+1:0,a.n=0,a.t=0,a.cpu=0,this.autoGuete&&a.langsam>=4&&this.guete!==`niedrig`&&!this.halt&&(this.setzeGuete(this.guete===`hoch`?`mittel`:`niedrig`),a.langsam=0))}zeichneRennen(){let e=this.renderer,t=innerWidth,n=innerHeight;if(this.formate(),!this.geteilt){e.render(this.szene,this.kamera);return}let r=this.teilung===`oben`,i=r?t:t/2,a=r?n/2:n;e.setScissorTest(!0);for(let t of[0,1]){let n=r?0:t*i,o=r?(1-t)*a:0;e.setViewport(n,o,i,a),e.setScissor(n,o,i,a),this.stelleWelt(t),this.ansicht.fuer(t),e.render(this.szene,t?this.kamera2:this.kamera)}e.setScissorTest(!1),e.setViewport(0,0,t,n),e.setScissor(0,0,t,n)}stelleWelt(e){let t=this.ansicht,n=e?this.kamera2:this.kamera,r=t.sicht[e],i=this.wo===`vorfuehrung`||this.flug>=0;this.welt.schritt(t.zeit,n,new F(r.x,r.y,r.z).lerp(n.position,+!!i).addScaledVector(n.getWorldDirection(new F).setY(0).normalize(),i?16:12));let a=this.szene.fog,o=l0[this.ort].nebel,s=this.welt.nebelAn?.(n.position)??1;a.near=o[1]*s*s,a.far=o[2]*s}rechne(e){let t=this.rennen,n=this.ansicht,r=this.wo===`rennen`,i=this.wo===`vorfuehrung`;this.rest+=e,this.steuerung.countdown=t.phase===`countdown`;let a=rs,o=rs;for(!i&&this.wo!==`ergebnis`&&(t.menschen>1?[a,o]=this.steuerung.leseZwei():a=this.steuerung.lese(),this.fremd&&(a=this.fremd(t))),this.aufnahme&&(a=_s(a));this.rest>=ds;)this.rest-=ds,t.phase!==`warten`&&(this.aufnahme&&!t.spieler.fertig&&this.aufnahme.nimm(a),this.geist?.schritt()),t.schritt(a,o);for(let e of t.ereignisse)n.ereignis(e),i||this.ton(e);t.ereignisse.length=0;let s=this.rest/ds;if(n.verfolgt=!i&&this.flug<0&&!this.freieKamera,n.feinWeit=this.guete===`niedrig`?.4:1,n.schritt(e,s,this.kamera.position,this.geteilt?this.kamera2.position:void 0),this.geist&&this.geistBild){let t=this.geistSicht,r=this.geist.rennen;n.zuSicht(r.spieler,t,s,r),this.geistBild.schritt(e,n.zeit,t,null,null,!1);let i=n.sicht[0];this.geistBild.gruppe.visible=this.flug<0&&r.phase!==`ende`&&Math.hypot(t.x-i.x,t.z-i.z)>1.7}if(this.stelleKamera(e),this.geteilt||this.stelleWelt(0),this.welt.leben(e,n.zeit,n.fx,this.kamera.position),de(n.zeit),r){for(let t of this.anzeigen)t.bild(e,this.geist?.rennen.spieler??null);let n=t.leute.find(e=>!e.fertig)??t.spieler;this.klang.fahrt(t.phase!==`warten`&&!n.fertig,t.phase===`countdown`?.02+n.gasIst*.24:n.v/n.vmax,n.gasIst,n.drift,n.turbo>0)}}stelleKamera(e){let t=this.rennen,n=this.ansicht,r=this.kamera;if(this.wo===`vorfuehrung`)this.vorfuehrung.schritt(e,r,n.sicht,t.strecke);else if(this.flug>=0){if(this.flug+=e,!i0(this.flug,r,t.strecke)){this.flug=-1,t.starteCountdown(),this.formate();for(let e of[0,1])this.folge(e,0);for(let e of this.anzeigen)e.sichtbar(!1)}}else{for(let n of t.leute.keys())this.folge(n,e);let n=this.ziel;t.alleImZiel&&t.leute.every((e,t)=>n.je[t].t>3)&&this.wo===`rennen`&&!n.gemeldet&&(n.gemeldet=!0,this.wo=`ergebnis`,this.klang.fahrt(!1,0,0,0,!1),this.fahrt?.nachZiel(t,this.aufnahme)),this.wo===`ergebnis`&&t.menschen===1&&(r.view={enabled:!0,fullWidth:1e3,fullHeight:1e3,offsetX:-170*vn((n.je[0].t-3)/.8,0,1),offsetY:0,width:1e3,height:1e3},r.updateProjectionMatrix())}this.freieKamera&&this.freieKamera(r)}folge(e,t){let n=this.rennen,r=n.leute[e],i=this.ansicht.sicht[e],a=e?this.kamera2:this.kamera,o=e?this.verfolger2:this.verfolger;if(r&&i){if(r.fertig){let r=this.ziel.je[e];r.t+=t,a0(r.t,t,a,n.strecke,i,r.start)}else t||o.springe(),o.schritt(t,a,i,n.strecke,e?this.steuerung.rueckblick2:this.steuerung.rueckblick)}}ton(e){let t=this.rennen,n=this.klang,r=this.anzeigen[e.kart]??this.anzeigen[0],i=e.kart>=0&&e.kart<t.menschen,a=e=>{for(let t of this.anzeigen)t.sage(e)};if(e.art===`countdown`){e.wert>0?(a(String(e.wert)),n.mache(`zahl`)):(a(`Los!`),n.mache(`los`));return}let o=e.kart>=0?t.karts[e.kart]:null,s=o&&!i?Math.min(...t.leute.map(e=>Math.hypot(o.x-e.x,o.z-e.z))):0,c=i?1:vn(.5-s/60,0,.5);if(c<=.02)return;let l={treffer:`treffer`,rutschen:`rutschen`,huepfer:`huepfer`,landung:`landung`,turbo:`turbo`,startturbo:`turbo`,bande:`rempler`,rempler:`rempler`,blase:`blase`,blaseweg:`blaseweg`,zoomies:`zoomies`,storch:`storch`,werfen:`werfen`,ablegen:`ablegen`,transporter:`hupe`,turbofeld:`turbofeld`,bellen:`bellen`,umwickelt:`wolle`,entwirrt:`entwirrt`,dose:`dose`,pfuetze:`platsch`};(e.art===`ablegen`||e.art===`werfen`)&&e.was===`roboter`?n.mache(`roboter`,c):l[e.art]&&n.mache(l[e.art],c),i&&(e.art===`futter`&&(n.mache(`futter`),r.futterPlus()),e.art===`kiste`&&(n.mache(`kistenknack`,.9),r.blitz()),e.art===`zielt`&&(n.mache(`warnung`),r.warne()),e.art===`kunststueck`&&(n.mache(`kunst`),r.sage(`Kunststück!`,!0)),e.art===`runde`&&(n.mache(`runde`),(e.wert??0)===t.wahl.runden-1&&n.eile(),r.sage((e.wert??0)===t.wahl.runden-1?`Letzte Runde`:`Runde ${(e.wert??0)+1}`,!0)),e.art===`ziel`&&(n.mache(`ziel`),r.sage(t.wahl.allein?`Im Ziel!`:`${e.wert}. Platz`,!0)),e.art===`startturbo`&&r.sage(`Startturbo!`,!0),e.art===`fehlstart`&&r.sage(`Zu früh!`,!0))}dreheBuehne(e){let t=new Map,n=0;e.addEventListener(`pointerdown`,n=>{t.set(n.pointerId,{x:n.clientX,y:n.clientY}),e.setPointerCapture(n.pointerId)}),e.addEventListener(`pointermove`,e=>{let r=t.get(e.pointerId),i=this.buehne;if(r&&i&&(t.size===1&&(i.dreh-=(e.clientX-r.x)*.008,i.hoch=vn(i.hoch+(e.clientY-r.y)*.005,.02,1.2),i.ruhe=0),r.x=e.clientX,r.y=e.clientY,t.size===2)){let[e,r]=[...t.values()],a=Math.hypot(e.x-r.x,e.y-r.y);n&&(i.weit=vn(i.weit*(n/a),3.4,11)),n=a,i.ruhe=0}});for(let r of[`pointerup`,`pointercancel`])e.addEventListener(r,e=>{t.delete(e.pointerId),n=0});e.addEventListener(`wheel`,e=>{let t=this.buehne;t&&(t.weit=vn(t.weit*(1+e.deltaY*.001),3.4,11),t.ruhe=0)},{passive:!0})}},T8={links:`<path d="M15 5l-7 7 7 7"/>`,rechts:`<path d="M9 5l7 7-7 7"/>`,gas:`<path d="M12 19V5M6 11l6-6 6 6"/>`,bremse:`<path d="M12 5v14M6 13l6 6 6-6"/>`,drift:`<path d="M4 17c5 1 9-2 10-8M10 11l4-4 4 4M5 21h6M14 19h5"/>`,item:`<circle cx="12" cy="12" r="7"/><path d="M12 8v8M8 12h8"/>`},E8={links:`Nach links`,rechts:`Nach rechts`,gas:`Gas`,bremse:`Bremse`,drift:`Springen und Drift`,item:`Powerup`},ex=class{taste;tasten=new Set;autoGas=!1;touch=!1;art=`tasten`;rueckblick=!1;zwei=!1;belegung=So();rueckblick2=!1;countdown=!1;t={links:!1,rechts:!1,gas:!1,bremse:!1,drift:!1,item:!1};schub=0;feld=null;pad=new Set;constructor(e){this.taste=e,addEventListener(`keydown`,e=>{e.target instanceof HTMLInputElement||(this.zwei&&this.belegt(e.code)&&!(e.target instanceof HTMLButtonElement)&&e.preventDefault(),[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`,`ControlLeft`,`ControlRight`].includes(e.code)&&!(e.target instanceof HTMLButtonElement&&e.code===`Space`)&&e.preventDefault(),e.repeat||this.taste(e.code),this.tasten.add(e.code))}),addEventListener(`keyup`,e=>this.tasten.delete(e.code)),addEventListener(`blur`,()=>{this.tasten.clear(),this.loslassen()}),addEventListener(`pointerdown`,e=>{e.pointerType===`touch`&&!this.touch&&this.beruehrt()}),matchMedia(`(pointer: coarse)`).matches&&this.beruehrt()}beruehrt(){this.touch=!0,document.body.classList.add(`beruehrt`),this.feld&&(this.feld.hidden=!1)}an(...e){return e.some(e=>this.tasten.has(e))}loslassen(){for(let e of Object.keys(this.t))this.t[e]=!1;this.schub=0,this.feld?.querySelectorAll(`.an`).forEach(e=>e.classList.remove(`an`))}controller(e){let t=navigator.getGamepads?.().find(e=>e?.connected)??null;if(!t)return null;let n=e=>{let n=!!t.buttons[e]?.pressed,r=this.pad.has(e);return n?this.pad.add(e):this.pad.delete(e),n&&!r};n(9)&&this.taste(`Escape`),n(3)&&e&&this.taste(`KeyC`);for(let[t,r]of[[12,`ArrowUp`],[13,`ArrowDown`],[14,`ArrowLeft`],[15,`ArrowRight`]])n(t)&&!e&&this.taste(r);if(n(0)&&!e){let e=document.activeElement;e instanceof HTMLButtonElement?e.click():this.taste(`Enter`)}return t}belegt(e){return this.zwei&&this.belegung.some(t=>bo.some(n=>t[n]===e))}leseZwei(){this.controller(!0);let e=(navigator.getGamepads?.()??[]).filter(e=>!!e?.connected),t=e.length>1?[e[0],e[1]]:[void 0,e[0]],n=e=>{let n=this.belegung[e],r=t[e],i=e=>r?.buttons[e]?.value??0,a=e=>+!!this.tasten.has(n[e]),o=r?.axes[0]??0,s=Math.abs(o)>.14?Math.sign(o)*((Math.abs(o)-.14)/.86):0,c=!!a(`drift`)||i(5)>.5||i(4)>.5,l=Math.max(a(`bremse`),i(6),i(1)),u=Math.max(a(`gas`),i(7),i(0),this.autoGas&&(this.countdown?c:l<.2)?1:0),d=!!a(`rueckblick`)||i(11)>.5;return e?this.rueckblick2=d:this.rueckblick=d,{gas:u,bremse:l,lenk:vn(a(`rechts`)-a(`links`)+s+ +(i(15)>.5)-+(i(14)>.5),-1,1),drift:c,extra:!!a(`extra`)||i(2)>.5,zurueck:!!a(`zurueck`)||i(8)>.5}};return[n(0),n(1)]}lese(){let e=this.t,t=this.controller(!0),n=e=>t?.buttons[e]?.value??0,r=this.an(`ArrowLeft`,`KeyA`)||e.links||n(14)>.5,i=this.an(`ArrowRight`,`KeyD`)||e.rechts||n(15)>.5,a=Math.max(this.an(`ArrowDown`,`KeyS`)||e.bremse?1:0,n(6),n(1)),o=Math.max(this.an(`ArrowUp`,`KeyW`)||e.gas||this.autoGas&&(this.countdown?e.drift||this.an(`Space`):a<.2)?1:0,n(7),n(0)),s=t?.axes[0]??0,c=Math.abs(s)>.14?Math.sign(s)*((Math.abs(s)-.14)/.86):0;return this.rueckblick=this.an(`KeyB`,`KeyQ`)||n(11)>.5,{gas:o,bremse:a,lenk:vn(!!i-+!!r+c+this.schub,-1,1),drift:this.an(`Space`,`ShiftLeft`,`ShiftRight`)||e.drift||n(5)>.5||n(4)>.5,extra:this.an(`KeyE`,`ControlLeft`,`ControlRight`,`Enter`)||e.item||n(2)>.5,zurueck:this.an(`KeyR`)||n(8)>.5}}felder(e=!1){let t=this.feld=document.createElement(`div`);t.className=`touch`+(this.autoGas?` autogas`:``),t.hidden=!this.touch,this.loslassen();let n=this.art===`schieber`;for(let r of Object.keys(T8)){if(n&&(r===`links`||r===`rechts`)||e&&r===`item`||this.autoGas&&r===`gas`)continue;let i=document.createElement(`div`);i.className=`t `+r,i.dataset.t=r,i.setAttribute(`role`,`button`),i.setAttribute(`aria-label`,E8[r]),i.innerHTML=`<svg viewBox="0 0 24 24">${T8[r]}</svg>`,t.append(i)}let r=new Map,i=(e,n)=>{let i=r.get(e);i!==n&&(i&&(r.delete(e),[...r.values()].includes(i)||(this.t[i]=!1,t.querySelector(`.`+i)?.classList.remove(`an`))),n&&(r.set(e,n),this.t[n]=!0,t.querySelector(`.`+n)?.classList.add(`an`)))};t.addEventListener(`pointerdown`,e=>{let t=e.target.closest(`.t`)?.dataset.t;t&&(e.target.releasePointerCapture?.(e.pointerId),i(e.pointerId,t),e.preventDefault())});let a=new AbortController,o={signal:a.signal};if(n){let e=document.createElement(`div`);e.className=`schieber`,e.setAttribute(`aria-label`,`Lenken`),e.innerHTML=`<i></i>`,t.append(e);let n=-1,r=e.querySelector(`i`),i=t=>{let n=e.getBoundingClientRect(),i=vn((t-n.left-n.width/2)/(n.width*.36),-1,1);this.schub=Math.abs(i)<.08?0:i,r.style.transform=`translateX(${i*n.width*.3}px)`};e.addEventListener(`pointerdown`,t=>{n=t.pointerId,e.classList.add(`an`),i(t.clientX),t.preventDefault()}),addEventListener(`pointermove`,e=>{e.pointerId===n&&i(e.clientX)},o);for(let t of[`pointerup`,`pointercancel`])addEventListener(t,t=>{t.pointerId===n&&(n=-1,this.schub=0,r.style.transform=``,e.classList.remove(`an`))},o)}else addEventListener(`pointermove`,e=>{let n=r.get(e.pointerId);if(n!==`links`&&n!==`rechts`)return;let a=t.querySelector(`.links`).getBoundingClientRect(),o=t.querySelector(`.rechts`).getBoundingClientRect();i(e.pointerId,e.clientX<(a.right+o.left)/2?`links`:`rechts`)},o);for(let e of[`pointerup`,`pointercancel`])addEventListener(e,e=>i(e.pointerId,null),o);return this.raeume?.(),this.raeume=()=>a.abort(),t}raeume=null},tx=`modulepreload`,nx=function(e,t){return new URL(e,t).href},rx={},ix={},ax=function(e){return e.pathname.endsWith(`.css`)},ox=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},sx=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=nx(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=ax(i);return ox(rx,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?ix[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:tx,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete ix[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(ix[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};_r(document.body);var cx=function(e=ym(),t=()=>Date.now()){let n=t=>{try{let n=e.getItem(_m+t);return n?JSON.parse(n):null}catch{return null}},r=(t,n)=>{try{e.setItem(_m+t,JSON.stringify(n))}catch{}},i=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,a=()=>{let e=n(`energie`)??{},r=i(e.punkte,bm.hoechstens),a=Math.max(0,t()-i(e.zeit,t()));return{punkte:Math.max(0,Math.min(bm.hoechstens,Math.floor(r+a/bm.jePunktMs))),hoechstens:bm.hoechstens}};return{spielstand:{lade:async()=>mm(n(`stand`)),speichere:async e=>r(`stand`,e)},einstellungen:{lade:async()=>hm(n(`einstellungen`)),speichere:async e=>r(`einstellungen`,e)},geister:{lade:async e=>gm(n(`geist.`+e)),speichere:async(e,t)=>r(`geist.`+e,t)},energie:{stand:async()=>a(),verbrauche:async e=>{let n=a();return r(`energie`,{punkte:Math.max(0,n.punkte-e),zeit:t()}),!0}},haeppchen:{melde:async e=>{e.art===`level_geschafft`&&e.sterne>0&&r(`gemeldet`,i(n(`gemeldet`),0)+1)},stand:async()=>i(n(`gemeldet`),0)},rangliste:{melde:async(e,t)=>r(`sterne`,t),eigene:async()=>i(n(`sterne`),0)},fehler:{melde:e=>console.warn(`[VETO-RACE]`,e)},uhr:{jetzt:t}}}(),lx=new Cm,ux=new ex(e=>fx?.taste(e)),dx=new w8(lx,ux),fx=new im(dx,cx,lx,ux);addEventListener(`pointerdown`,()=>lx.wecke()),addEventListener(`keydown`,()=>lx.wecke()),addEventListener(`error`,e=>cx.fehler.melde(e.message)),hi.addEventListener(`click`,e=>{e.target.closest(`button`)&&lx.mache(`klick`)});var px=new URLSearchParams(location.search).has(`pruefung`)?(await sx(async()=>{let{pruefung:e}=await import(`./pruefung-B2KHealc.js`);return{pruefung:e}},__vite__mapDeps([0,1]),import.meta.url)).pruefung(dx,fx):null;await fx.lade(),px&&(px.bereit=!0);