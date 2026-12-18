
(function(){
var NS='http://www.w3.org/2000/svg',RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function rnd(a,b){return a+Math.random()*(b-a)}
function lerp(a,b,t){return a+(b-a)*t}
function ease(t){t=Math.max(0,Math.min(1,t));return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
function seg(t,a,b){return ease((t-a)/(b-a))}
function P(x,y){return {x:x,y:y}}
function mix(a,b,t){return P(lerp(a.x,b.x,t),lerp(a.y,b.y,t))}
var DEFS='<defs><filter id="z4gl" filterUnits="userSpaceOnUse" x="-420" y="-520" width="900" height="700"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'+
 '<radialGradient id="z4pool"><stop offset="0" stop-color="#F5C26B" stop-opacity=".18"/><stop offset="1" stop-color="#F5C26B" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="z4cold"><stop offset="0" stop-color="#FFF4DC" stop-opacity=".55"/><stop offset="1" stop-color="#FFF4DC" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="z4blue"><stop offset="0" stop-color="#bfe3ff" stop-opacity=".5"/><stop offset="1" stop-color="#bfe3ff" stop-opacity="0"/></radialGradient>'+
 '<linearGradient id="z4fl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#F5C26B" stop-opacity="0"/><stop offset=".5" stop-color="#F5C26B" stop-opacity=".55"/><stop offset="1" stop-color="#F5C26B" stop-opacity="0"/></linearGradient></defs>';
var FURN='#39564A';
// ---------- figure ----------
function figMarkup(p){return '<g fill="none" stroke-linecap="round" stroke-linejoin="round" filter="url(#z4gl)">'+
 '<path id="'+p+'far" stroke="#9c7d48" stroke-width="7"/><circle id="'+p+'fh" r="6" fill="#9c7d48"/>'+
 '<path id="'+p+'legs" stroke="#F5C26B" stroke-width="8"/><path id="'+p+'torso" stroke="#F5C26B" stroke-width="8"/>'+
 '<circle id="'+p+'head" r="21" stroke="#F5C26B" stroke-width="6" fill="#121B17"/>'+
 '<path id="'+p+'eye" stroke="#FFE3A3" stroke-width="3.5"/><path id="'+p+'mouth" stroke="#FFE3A3" stroke-width="3.5"/>'+
 '<path id="'+p+'near" stroke="#F5C26B" stroke-width="8"/><circle id="'+p+'nh" r="7" fill="#F5C26B"/></g>'}
function ik(S,T,bend,L1,L2){L1=L1||66;L2=L2||66;var dx=T.x-S.x,dy=T.y-S.y,d=Math.min(Math.hypot(dx,dy),L1+L2-.5),a=Math.atan2(dy,dx),b=Math.acos(Math.max(-1,Math.min(1,(L1*L1+d*d-L2*L2)/(2*L1*d))));var e=P(S.x+L1*Math.cos(a+bend*b),S.y+L1*Math.sin(a+bend*b)),h=P(S.x+d*Math.cos(a),S.y+d*Math.sin(a));return {d:'M'+S.x.toFixed(1)+','+S.y.toFixed(1)+' L'+e.x.toFixed(1)+','+e.y.toFixed(1)+' L'+h.x.toFixed(1)+','+h.y.toFixed(1),h:h}}
function drawFig(g,p,o){var $=function(n){return g.querySelector('#'+p+n)};var r=o.lean*Math.PI/180,d=P(Math.sin(r),-Math.cos(r)),H=o.hip,S=P(H.x+d.x*66,H.y+d.y*66),N=P(H.x+d.x*75,H.y+d.y*75),hd=P(N.x+d.x*22+(o.hx||0),N.y+d.y*22+(o.hy||0));
 $('torso').setAttribute('d','M'+H.x+','+H.y+' L'+N.x.toFixed(1)+','+N.y.toFixed(1));$('legs').setAttribute('d',o.legs);
 $('head').setAttribute('cx',hd.x.toFixed(1));$('head').setAttribute('cy',hd.y.toFixed(1));
 var nt=typeof o.near==='function'?o.near(hd,S):o.near,ft=typeof o.far==='function'?o.far(hd,S):o.far;
 function arm(S0,T,bend,E){if(!E)return ik(S0,T,bend,o.L,o.L);return {d:'M'+S0.x.toFixed(1)+','+S0.y.toFixed(1)+' L'+E.x.toFixed(1)+','+E.y.toFixed(1)+' L'+T.x.toFixed(1)+','+T.y.toFixed(1),h:T}}
 var a=arm(S,nt,o.bn||1,o.eN&&o.eN(hd,S)),b=arm(P(S.x-4*(o.fd||1),S.y+2),ft,o.bf||1,o.eF&&o.eF(hd,S));$('near').setAttribute('d',a.d);$('nh').setAttribute('cx',a.h.x.toFixed(1));$('nh').setAttribute('cy',a.h.y.toFixed(1));$('far').setAttribute('d',b.d);$('fh').setAttribute('cx',b.h.x.toFixed(1));$('fh').setAttribute('cy',b.h.y.toFixed(1));
 var fd=o.fd||1,eo=o.eye||P(8*fd,-5),mo=o.mo||P(12*fd,8),ex=hd.x+eo.x,ey=hd.y+eo.y,mx=hd.x+mo.x,my=hd.y+mo.y,f=o.face||'n';
 var E,M;
 if(f==='relief'){E='M'+(ex-5)+','+ey+' Q'+ex+','+(ey+5)+' '+(ex+5)+','+ey;M='M'+(mx-7)+','+(my-1)+' Q'+mx+','+(my+7)+' '+(mx+6)+','+(my-3)}
 else if(f==='worried'){E='M'+ex+','+(ey-1)+' l0,2.5';M='M'+(mx-7)+','+my+' l3,-3 l3,3 l3,-3 l3,3'}
 else if(f==='shock'){E='M'+(ex-3.5)+','+ey+' a3.5,3.5 0 1 0 7,0 a3.5,3.5 0 1 0 -7,0';M='M'+(mx-3)+','+my+' a4,5 0 1 0 8,0 a4,5 0 1 0 -8,0'}
 else if(f==='blink'){E='M'+(ex-4)+','+ey+' l8,0';M='M'+(mx-6)+','+my+' L'+(mx+5)+','+my}
 else if(f==='chew'){E='M'+(ex-5)+','+ey+' Q'+ex+','+(ey+5)+' '+(ex+5)+','+ey;M='M'+(mx-5)+','+my+' a4,'+(2+Math.abs(Math.sin(o.t*14))*3)+' 0 1 0 8,0'}
 else {E='M'+ex+','+(ey-1)+' l0,2.5';M='M'+(mx-6)+','+my+' L'+(mx+5)+','+my}
 $('eye').setAttribute('d',E);$('mouth').setAttribute('d',M);return {hd:hd,S:S,N:N,hand:a.h,fhand:b.h}}
// ---------- thought cloud ----------
function cloudMarkup(p){var c=[[0,0,40],[36,-10,30],[-36,-8,28],[16,22,26],[-18,22,24]];return '<g id="'+p+'cl"><clipPath id="'+p+'cc">'+c.map(function(q){return '<circle cx="'+q[0]+'" cy="'+q[1]+'" r="'+q[2]+'"/>'}).join('')+'</clipPath>'+
 '<g stroke="#F5C26B" stroke-width="7" fill="#121B17">'+c.map(function(q){return '<circle cx="'+q[0]+'" cy="'+q[1]+'" r="'+q[2]+'"/>'}).join('')+'</g><g fill="#121B17">'+c.map(function(q){return '<circle cx="'+q[0]+'" cy="'+q[1]+'" r="'+(q[2]-1)+'"/>'}).join('')+'</g>'+
 '<g clip-path="url(#'+p+'cc)"><path id="'+p+'s1" fill="none" stroke="#FFE3A3" stroke-width="2.6"/><path id="'+p+'s2" fill="none" stroke="#E86A4A" stroke-width="2.2" opacity=".9"/><text id="'+p+'sy" font-family="Heebo,Arial" font-weight="900" font-size="22" fill="#F5C26B" text-anchor="middle"></text></g></g>'+
 '<circle id="'+p+'b1" r="6" fill="#121B17" stroke="#F5C26B" stroke-width="4"/><circle id="'+p+'b2" r="9" fill="#121B17" stroke="#F5C26B" stroke-width="4"/>'}
function scribble(){var s='M'+rnd(-30,30).toFixed(0)+','+rnd(-25,25).toFixed(0);for(var i=0;i<16;i++)s+=' L'+rnd(-55,55).toFixed(0)+','+rnd(-35,40).toFixed(0);return s}
function drawCloud(g,p,hd,s,now,st,side){var $=function(n){return g.querySelector('#'+p+n)};side=side||-1;var bx=hd.x+side*95,by=hd.y-85;
 $('cl').setAttribute('transform','translate('+bx.toFixed(1)+' '+by.toFixed(1)+') scale('+Math.max(0,s).toFixed(3)+')');$('cl').style.opacity=s>0.02?1:0;
 $('b1').setAttribute('cx',(hd.x+side*26).toFixed(1));$('b1').setAttribute('cy',(hd.y-30).toFixed(1));$('b2').setAttribute('cx',(hd.x+side*50).toFixed(1));$('b2').setAttribute('cy',(hd.y-52).toFixed(1));
 $('b1').style.opacity=Math.min(1,s*3);$('b2').style.opacity=Math.min(1,Math.max(0,s*3-.5));
 if(s>.05&&now-st.ls>90){st.ls=now;$('s1').setAttribute('d',scribble());$('s2').setAttribute('d',scribble());var sy=['?','!','?!','#','@'];$('sy').textContent=sy[Math.floor(Math.random()*5)];$('sy').setAttribute('x',rnd(-30,30).toFixed(0));$('sy').setAttribute('y',rnd(-10,25).toFixed(0))}}
function setup(id,markup,dur,frame){var svg=document.getElementById(id);if(!svg)return;svg.innerHTML=DEFS+markup;var t0=performance.now(),vis=true,st={ls:0};
 var run=false;function loop(now){if(!vis&&!RM){run=false;return}var t=RM?dur*.45:((now-t0)/1000*(id==='z4B'?1.6:1))%dur;frame(svg,t,now,st);if(!RM)requestAnimationFrame(loop);else run=false}
 function go(){if(!run){run=true;requestAnimationFrame(loop)}}
 if('IntersectionObserver' in window){var fst=true,hid=0;new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&(fst||!vis)){if(fst||performance.now()-hid>2500)t0=performance.now();fst=false}if(!v&&vis)hid=performance.now();vis=v;if(vis)go()},{rootMargin:'80px 0px'}).observe(svg)}
 svg.addEventListener('click',function(){t0=performance.now()});
 go()}
function floor(){return '<rect x="-280" y="1" width="540" height="2" fill="url(#z4fl)"/>'}

/* ===== A: couch scroll then frantic cleaning ===== */
(function(){
 var MESS=[
  {id:'Am1',c:P(138,-69),k:P(140,-92),tv:8.8,m:'<g transform="rotate(-14 140 -69)"><path d="M124,-69 L121,-112 L159,-112 L156,-69 Z" fill="#E86A4A" stroke="#F5C26B" stroke-width="3" stroke-linejoin="round"/><path d="M121,-112 l6,-6 l6,6 l7,-6 l6,6 l7,-6 l6,6" fill="none" stroke="#F5C26B" stroke-width="3" stroke-linejoin="round"/><circle cx="140" cy="-91" r="8" fill="#FFE3A3" opacity=".85"/></g><ellipse cx="164" cy="-72" rx="6" ry="3" fill="#F5C26B"/><ellipse cx="176" cy="-71" rx="5" ry="2.5" fill="#F5C26B"/>'},
  {id:'Am2',c:P(186,-69),k:P(186,-88),tv:9.03,m:'<rect x="177" y="-103" width="18" height="34" rx="3" fill="#9c7d48" stroke="#F5C26B" stroke-width="3"/><path d="M180,-92 L192,-92" stroke="#FFE3A3" stroke-width="2.5"/>'},
  {id:'Am3',c:P(100,-69),k:P(100,-78),tv:9.26,m:'<ellipse cx="100" cy="-72" rx="25" ry="5" fill="#1A2822" stroke="#FFE3A3" stroke-width="3"/><path d="M84,-76 L116,-79 L94,-90 Z" fill="#F5C26B" stroke="#FFE3A3" stroke-width="2" stroke-linejoin="round"/><circle cx="96" cy="-81" r="2.6" fill="#E86A4A"/><circle cx="105" cy="-79" r="2.3" fill="#E86A4A"/>'},
  {id:'Am4',c:P(222,-78),k:P(222,-90),tv:9.49,m:'<ellipse cx="222" cy="-81" rx="21" ry="4.5" fill="#1A2822" stroke="#FFE3A3" stroke-width="3"/><ellipse cx="222" cy="-87" rx="19" ry="4" fill="#1A2822" stroke="#FFE3A3" stroke-width="3"/><path d="M210,-95 Q222,-105 234,-95" fill="#202F29" stroke="#F5C26B" stroke-width="3"/><path d="M231,-99 l10,-14" stroke="#FFE3A3" stroke-width="2.5" stroke-linecap="round"/>'},
  {id:'Am6',c:P(222,-69),k:P(226,-80),tv:9.72,m:'<path d="M244,-78 L258,-120" stroke="#F5C26B" stroke-width="4" stroke-linecap="round"/><path d="M247,-86 L254,-108" stroke="#E86A4A" stroke-width="3" stroke-linecap="round" opacity=".7"/><rect x="198" y="-78" width="48" height="9" rx="2" fill="#202F29" stroke="#F5C26B" stroke-width="3"/>'},
  {id:'Am5',c:P(160,-69),k:P(160,-76),tv:9.95,m:'<path d="M150,-70 l4,-9 l6,4 l5,-8 l6,7 l-2,6 Z" fill="#FFE3A3" stroke="#F5C26B" stroke-width="2.5" stroke-linejoin="round" opacity=".9"/>'}],
  CR='';(function(){var x=[84,118,128,170,196,205,240,112,150,232];for(var i=0;i<x.length;i++)CR+='<circle cx="'+x[i]+'" cy="'+(-70-(i%3)*1.5)+'" r="'+(1.8+(i%2))+'" fill="#F5C26B"/>'})();
 // ---- keyframed body: t, hip, lean, front foot A, back foot B ----
 var K=[[0,-120,-84,-86,-22,-112,-44,-10],[6,-120,-84,-86,-22,-112,-44,-10],[6.25,-118,-90,-76,-18,-118,-40,-14],
  [6.95,-95,-76,-6,-42,0,-58,0],[7.15,-95,-76,-4,-42,0,-58,0],[7.4,-92,-76,28,-42,0,-58,0],[7.8,-50,-114,8,-42,0,-58,0],
  [8.05,-18,-115,12,-42,0,-6,0],[8.35,14,-112,14,40,0,-6,0],[8.65,16,-112,62,40,0,-6,0],[10.3,16,-112,62,40,0,-6,0],
  [10.55,14,-114,2,40,0,-6,0],[10.8,-12,-115,-10,-42,0,-6,0],[11.1,-50,-114,-4,-42,0,-58,0],[11.3,-80,-90,28,-42,0,-58,0],
  [11.45,-95,-76,2,-42,0,-58,0],[11.95,-120,-84,-86,-22,-112,-44,-10],[12,-120,-84,-86,-22,-112,-44,-10]];
 function kf(L,t){for(var i=0;i<L.length-1;i++)if(t<L[i+1][0])return {i:i,w:seg(t,L[i][0],L[i+1][0])};return {i:L.length-2,w:1}}
 function ik2(S,T,bend,L1,L2){var dx=T.x-S.x,dy=T.y-S.y,d=Math.max(1,Math.min(Math.hypot(dx,dy),L1+L2-.5)),a=Math.atan2(dy,dx),b=Math.acos(Math.max(-1,Math.min(1,(L1*L1+d*d-L2*L2)/(2*L1*d))));return {e:P(S.x+L1*Math.cos(a+bend*b),S.y+L1*Math.sin(a+bend*b)),h:P(S.x+d*Math.cos(a),S.y+d*Math.sin(a))}}
 function limb(S,T,fc,bR,L1,L2){var r=ik2(S,T,bR,L1,L2),l=ik2(S,T,-bR,L1,L2);return {e:mix(r.e,l.e,(1-fc)/2),h:r.h}}
 function f2(p){return p.x.toFixed(1)+','+p.y.toFixed(1)}
 function TM(p){return P(p.x*1.2-30,p.y*1.2)}
 var STAR='M0,-9 L2.2,-2.2 L9,0 L2.2,2.2 L0,9 L-2.2,2.2 L-9,0 L-2.2,-2.2 Z';
 setup('z4A','<ellipse cx="-20" cy="-140" rx="240" ry="150" fill="url(#z4pool)"/>'+
  '<g stroke="#7a5a2a" stroke-width="5" stroke-linejoin="round"><rect x="-252" y="-152" width="104" height="92" rx="16" fill="#1D2B25"/><rect x="-146" y="-152" width="104" height="92" rx="16" fill="#1D2B25"/>'+
  '<rect x="-258" y="-68" width="222" height="38" rx="10" fill="#253730"/><path d="M-147,-66 L-147,-32" stroke-width="3"/>'+
  '<path d="M-286,-90 Q-286,-114 -264,-114 Q-242,-114 -242,-90 L-242,-26 L-286,-26 Z" fill="#202F29"/><path d="M-52,-90 Q-52,-114 -30,-114 Q-8,-114 -8,-90 L-8,-26 L-52,-26 Z" fill="#202F29"/>'+
  '<rect x="-286" y="-32" width="278" height="16" rx="6" fill="#1A2822"/></g>'+
  '<path d="M-272,-16 L-275,0 M-22,-16 L-19,0" stroke="'+FURN+'" stroke-width="8" stroke-linecap="round"/>'+
  '<ellipse cx="-226" cy="-78" rx="26" ry="12" fill="#1A2822" stroke="'+FURN+'" stroke-width="4"/>'+
  '<g transform="translate(-30 0) scale(1.2)"><path d="M82,-60 L82,0 M232,-60 L232,0 M82,-30 L232,-30" stroke="'+FURN+'" stroke-width="7" stroke-linecap="round" fill="none"/><rect x="66" y="-66" width="182" height="9" rx="4" fill="#1A2822" stroke="'+FURN+'" stroke-width="5"/>'+
  '<g id="Acr">'+CR+'</g>'+MESS.map(function(q){return '<g id="'+q.id+'">'+q.m+'</g>'}).join('')+
  '<g id="Astars" fill="#FFE3A3" filter="url(#z4gl)"></g></g>'+
  '<ellipse id="Aglow" rx="70" ry="52" fill="url(#z4blue)"/>'+
  '<g id="Afig">'+figMarkup('A')+'</g>'+
  '<g id="Aph"><rect x="-9" y="-16" width="18" height="32" rx="3" fill="#bfe3ff" stroke="#F5C26B" stroke-width="2"/><clipPath id="Aphc"><rect x="-6" y="-12" width="12" height="24"/></clipPath><g clip-path="url(#Aphc)"><g id="Aphl" fill="#4a6a88"></g></g></g>'+
  '<rect id="Acloth" width="20" height="10" rx="3" fill="#FFE3A3" opacity="0"/>'+
  '<g id="Afx" fill="none" stroke="#FFE3A3" stroke-width="3" stroke-linecap="round"></g><path id="Asweat" fill="#9fd6ff" opacity="0"/>'+
  cloudMarkup('Ac')+floor(),12,function(svg,t,now,st){
  var $=function(n){return svg.querySelector('#'+n)};
  var q=kf(K,t),A=K[q.i],B=K[q.i+1],w=q.w;
  var lift=function(x0,x1){return Math.abs(x1-x0)>10?-16*Math.sin(Math.PI*w):0};
  var aW=seg(t,8.6,8.75)*(1-seg(t,10.2,10.3)),aS=seg(t,8.55,8.8)*(1-seg(t,10.15,10.35));
  function tg(t){var nx=null,pv=null;for(var ip=0;ip<MESS.length;ip++){if(MESS[ip].tv>t){nx=MESS[ip];pv=ip?MESS[ip-1]:null;break}}return TM(nx?(pv?mix(pv.k,nx.k,seg(t,pv.tv,nx.tv-.1)):nx.k):P(140,-80))}
  function sh(t){return Math.max(0,(tg(t).x-100)*.45)}
  var tgt=tg(t),dx=sh(t)*aS,dA=Math.min(10,Math.abs(sh(t)-sh(t-.05))*1.6)*aS,dB=Math.min(10,Math.abs(sh(t-.07)-sh(t-.12))*1.6)*aS;
  var H=P(lerp(A[1],B[1],w)+dx,lerp(A[2],B[2],w)+2*aW*Math.sin(t*34)),lean=lerp(A[3],B[3],w);
  var fa=P(lerp(A[4],B[4],w)+dx,lerp(A[5],B[5],w)+lift(A[4],B[4])-dA),fb=P(lerp(A[6],B[6],w)+dx,lerp(A[7],B[7],w)+lift(A[6],B[6])-dB);
  var calm=1-seg(t,5.7,6);if(t>=11.95)calm=1;fa.y+=Math.sin(t*2.2)*3*calm;
  var lw=Math.max(0,Math.min(1,(-lean-30)/50));
  var fc=1-2*seg(t,10.45,10.6)+2*seg(t,11.02,11.18);
  var r=lean*Math.PI/180,dv=P(Math.sin(r),-Math.cos(r)),S=P(H.x+dv.x*66,H.y+dv.y*66),hd=P(H.x+dv.x*97,H.y+dv.y*97),S2=P(S.x-4*fc,S.y+2);
  var la=limb(H,fa,fc,-1,56,68),lb=limb(H,fb,fc,-1,56,68);
  var legs='M'+f2(H)+' L'+f2(la.e)+' L'+f2(la.h)+' M'+f2(H)+' L'+f2(lb.e)+' L'+f2(lb.h);
  // arm targets
  var flick=Math.pow(Math.max(0,Math.sin(t*Math.PI/0.7)),6)*lw,swA=(seg(t,7.8,7.9)*(1-seg(t,8.25,8.35))+seg(t,10.55,10.65)*(1-seg(t,11,11.1)))*Math.sin((t-7.8)*Math.PI/0.27)*14;
  var SPOT=P(-150,-84);
  var NT={PH:P(hd.x+40,hd.y-44-flick*3),CH:P(S.x+26,S.y+34),SP:SPOT,KN:P(la.e.x+2,la.e.y-9),RS:P(S.x+14*fc+swA,S.y+64),WP:P(S.x+36+46*aW*Math.sin(t*17),-86)},
      FT={PH:P(hd.x+34,hd.y-46),CH:P(S.x+20,S.y+38),SP:P(lb.e.x,lb.e.y-9),KN:P(lb.e.x,lb.e.y-9),RS:P(S2.x+8*fc-swA,S2.y+64),WP:tgt};
  var NK=[[0,'PH'],[6.25,'PH'],[6.8,'CH'],[7.12,'SP'],[7.4,'KN'],[7.8,'RS'],[8.35,'RS'],[8.65,'WP'],[10.3,'WP'],[10.55,'RS'],[11.1,'RS'],[11.45,'SP'],[11.95,'PH'],[12,'PH']],
      FK=[[0,'PH'],[6.25,'PH'],[6.95,'KN'],[7.4,'KN'],[7.8,'RS'],[8.35,'RS'],[8.65,'WP'],[10.3,'WP'],[10.55,'RS'],[11.1,'RS'],[11.45,'KN'],[11.95,'PH'],[12,'PH']];
  var qn=kf(NK,t),qf=kf(FK,t),nT=mix(NT[NK[qn.i][1]],NT[NK[qn.i+1][1]],qn.w),fT=mix(FT[FK[qf.i][1]],FT[FK[qf.i+1][1]],qf.w);
  var an=limb(S,nT,fc,1,70,70),af=limb(S2,fT,fc,1,70,70);
  var eN=mix(an.e,P(S.x+34,S.y+2),lw),eF=mix(af.e,P(S.x+26,S.y-2),lw);
  var face=t<6?((t%3.3)<.14?'blink':'n'):(t<6.9?'shock':(t<10.35?'worried':(t<11.9?'relief':'n')));
  var F=drawFig(svg,'A',{hip:H,lean:lean,legs:legs,t:t,face:face,fd:Math.abs(fc)<.01?.01:fc,eye:mix(P(8*fc,-5),P(-2,-9),lw),mo:mix(P(12*fc,8),P(10,-4),lw),
   near:an.h,far:af.h,eN:function(){return eN},eF:function(){return eF}});
  // phone: held over the face, set down on the couch, picked up again at the end
  var rot=seg(t,6.85,7.12)*(1-seg(t,11.45,11.75)),onC=t>=7.12&&t<11.45;
  var pp=onC?P(SPOT.x,SPOT.y+8):P(F.hand.x,F.hand.y-14*(1-rot)+8*rot);
  $('Aph').setAttribute('transform','translate('+f2(pp).replace(',',' ')+') rotate('+(90*rot).toFixed(1)+')');
  var so=Math.floor(t/0.7)*7+7*seg(t%0.7,0,.18),pl='';
  for(var k=-1;k<6;k++){var y=-12+k*7-(so%7);pl+='<rect x="-5" y="'+y.toFixed(1)+'" width="'+(k%2?10:7)+'" height="3" rx="1"/>'}
  $('Aphl').innerHTML=pl;$('Aphl').setAttribute('opacity',(1-rot).toFixed(2));
  var gl=$('Aglow');gl.setAttribute('cx',(F.hd.x+22).toFixed(1));gl.setAttribute('cy',(F.hd.y-28).toFixed(1));gl.setAttribute('opacity',((1-rot)*lw*(.75+.25*Math.sin(t*3))).toFixed(2));
  // thought cloud: small, while scrolling
  var cs=t<6?.5:.5*(1-seg(t,6,6.2));if(t>11.6)cs=.5*seg(t,11.6,12);
  drawCloud(svg,'Ac',P(F.hd.x+78,F.hd.y-8),cs,now,st,1);
  // mess: items vanish one by one, crumbs wiped last, table sparkles
  var cl=t<11.95;
  MESS.forEach(function(q){var s=cl?1-seg(t,q.tv-.05,q.tv+.2):1,e=$(q.id);e.setAttribute('opacity',s.toFixed(2));e.setAttribute('transform','translate('+q.c.x+' '+q.c.y+') scale('+Math.max(.01,s).toFixed(3)+') translate('+(-q.c.x)+' '+(-q.c.y)+')')});
  $('Acr').setAttribute('opacity',(cl?1-seg(t,9.85,10.3):1).toFixed(2));
  var sp='';if(t>=10.15&&t<11.9){var P4=[[96,-82],[150,-90],[206,-80],[124,-100],[234,-94]];for(var j=0;j<P4.length;j++){var ph=(t-10.15)*2.2-j*.3,s2=Math.max(0,Math.sin(Math.min(Math.PI,Math.max(0,ph))));if(s2>0)sp+='<path d="'+STAR+'" transform="translate('+P4[j][0]+' '+P4[j][1]+') scale('+(s2*1.25).toFixed(2)+')"/>'}}
  $('Astars').innerHTML=sp;
  var co=$('Acloth');co.setAttribute('opacity',aW.toFixed(2));co.setAttribute('x',(F.hand.x-10).toFixed(1));co.setAttribute('y',(F.hand.y+2).toFixed(1));
  // startle lines, wipe streaks, sweat
  var fx='';
  if(t>=6&&t<6.6){var jo=1-seg(t,6.35,6.6);for(var m=0;m<3;m++){var a2=-2.2+m*.55;fx+='<path opacity="'+jo.toFixed(2)+'" d="M'+(F.hd.x+Math.cos(a2)*30).toFixed(1)+','+(F.hd.y+Math.sin(a2)*30).toFixed(1)+' L'+(F.hd.x+Math.cos(a2)*44).toFixed(1)+','+(F.hd.y+Math.sin(a2)*44).toFixed(1)+'"/>'}}
  if(aW>.5){var dir=Math.cos(t*17)>0?-1:1;for(var n=0;n<2;n++)fx+='<path opacity=".7" d="M'+(F.hand.x+dir*16).toFixed(1)+','+(F.hand.y-6+n*12).toFixed(1)+' l'+(dir*16)+',0"/>'}
  $('Afx').innerHTML=fx;
  var swt=$('Asweat');if(t>8.7&&t<10.3){var q2=((t-8.7)*1.3)%1,sx=F.hd.x-18,sy=F.hd.y-10+q2*24;swt.setAttribute('d','M'+sx.toFixed(1)+','+(sy-7).toFixed(1)+' q5,7 0,10 q-5,-3 0,-10z');swt.setAttribute('opacity',(1-q2).toFixed(2))}else swt.setAttribute('opacity',0);
 });
})();

/* ===== B: chatting at 2 a.m. ===== */
setup('z4B','<rect x="-270" y="-370" width="100" height="90" rx="6" fill="none" stroke="'+FURN+'" stroke-width="6"/><path d="M-220,-370 L-220,-280 M-270,-325 L-170,-325" stroke="'+FURN+'" stroke-width="4"/><circle cx="-200" cy="-345" r="13" fill="#FFE3A3" opacity=".85" filter="url(#z4gl)"/><circle cx="-194" cy="-349" r="11" fill="#121B17"/>'+
 '<ellipse id="Bglow" cx="-185" cy="-120" rx="90" ry="70" fill="url(#z4blue)"/>'+
 '<path d="M-260,-55 L80,-55 M-255,-55 L-255,0 M75,-55 L75,0 M-260,-55 L-260,-110" stroke="'+FURN+'" stroke-width="8" stroke-linecap="round" fill="none"/>'+
 '<ellipse cx="-215" cy="-72" rx="34" ry="13" fill="#1A2822" stroke="'+FURN+'" stroke-width="4"/>'+
 '<g id="Bfig">'+figMarkup('B')+'</g>'+
 '<path d="M-130,-62 Q-60,-100 10,-80 Q50,-70 72,-60 L72,-55 L-130,-55 Z" fill="#1A2822" stroke="#7a5a2a" stroke-width="4"/>'+
 '<rect id="Bphone" width="16" height="28" rx="3" fill="#bfe3ff" stroke="#F5C26B" stroke-width="2"/>'+
 '<g><rect x="110" y="-60" width="70" height="60" fill="none" stroke="'+FURN+'" stroke-width="6"/><text x="145" y="-74" text-anchor="middle" font-family="Heebo,Arial" font-weight="800" font-size="20" fill="#E86A4A" filter="url(#z4gl)" style="direction:ltr">02:00</text></g>'+
 '<g transform="translate(150 -250)"><rect x="-108" y="-120" width="216" height="230" rx="18" fill="#121B17" stroke="#F5C26B" stroke-width="3"/><g id="Bchat" font-family="Heebo,Arial" font-size="13" font-weight="700"></g></g>'+floor(),10,function(svg,t,now,st){
 var H=P(-80,-78),legs='M-80,-78 L-10,-74 L55,-70 M-84,-72 L-10,-66 L55,-62';
 var blink=(t%3.1)<.12,face=blink?'blink':(t>5.5?'worried':'n');
 var F=drawFig(svg,'B',{hip:H,lean:-86,legs:legs,face:face,eye:P(-2,-9),mo:P(10,-4),fd:-1,
  eN:function(hd,S){return P(S.x+34,S.y+2)},eF:function(hd,S){return P(S.x+26,S.y-2)},
  near:function(hd,S){return P(hd.x+40+Math.sin(t*8)*(t>.4&&t<1.8?1.5:0),hd.y-44)},far:function(hd,S){return P(hd.x+34,hd.y-46)}});
 var ph=svg.querySelector('#Bphone');ph.setAttribute('x',(F.hand.x-8).toFixed(1));ph.setAttribute('y',(F.hand.y-30).toFixed(1));
 svg.querySelector('#Bglow').setAttribute('cx',(F.hd.x+20).toFixed(1));svg.querySelector('#Bglow').setAttribute('cy',(F.hd.y-30).toFixed(1));svg.querySelector('#Bglow').style.opacity=.7+.3*Math.sin(t*3);
 var c='';function bub(x,y,w,h,fill,txt,tc,al,fs){c+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" fill="'+fill+'" opacity="'+al+'"/>'+(txt?'<text x="'+(x+w-10)+'" y="'+(y+h/2+5)+'" fill="'+tc+'" text-anchor="start" opacity="'+al+'" style="direction:rtl'+(fs?';font-size:'+fs+'px':'')+'">&#8207;'+txt+'&#8207;</text>':'')}
 var q=t>.4?Math.min(1,(t-.4)*3):0,typed=Math.min(1,Math.max(0,(t-.4)/1.4));if(st.lt!==undefined&&t<st.lt)st.n=(st.n||0)+1;st.lt=t;var QS=['למה כל דבר קטן מוציא אותי מהכלים?','איך לא לקחת כל דבר ללב?','איך לשלוט ברגשות?'];var qt=QS[(st.n||0)%3];
 if(t>.4)bub(-98,-105,196,30,'#F5C26B',qt.slice(0,Math.ceil(qt.length*typed)),'#121B17',q,qt.length>28?11:0);
 if(t>2&&t<2.9){var dd='';for(var k=0;k<3;k++)dd+='<circle cx="'+(-60+k*12)+'" cy="'+(-50)+'" r="4" fill="#cfc4b8" opacity="'+(.4+.6*Math.abs(Math.sin(t*8+k)))+'"/>';c+='<rect x="-82" y="-64" width="60" height="28" rx="10" fill="#1D2B25"/>'+dd}
 if(t>2.9){var a=Math.min(1,(t-2.9)*3);bub(-98,-64,196,30,'#1D2B25','הנה כמה דברים שיכולים לעזור:','#E9DFD3',a);
  for(var k=0;k<4;k++){var ak=Math.min(1,Math.max(0,(t-3.3-k*.45)*3));c+='<text x="94" y="'+(-12+k*26)+'" fill="#9d8c7b" text-anchor="start" style="direction:ltr" opacity="'+ak+'" font-size="13">'+(k+1)+'.</text><rect x="'+(-80+k*8)+'" y="'+(-24+k*26)+'" width="'+(140-k*14)+'" height="10" rx="5" fill="#39564A" opacity="'+ak+'"/>'}}
 svg.querySelector('#Bchat').innerHTML=c});

/* ===== C: "we need to talk" ===== */
setup('z4C','<ellipse cx="-40" cy="-140" rx="220" ry="150" fill="url(#z4pool)"/>'+
 '<path d="M-160,0 L-160,-90 M-50,0 L-50,-90 M-172,-90 L-38,-90 M-160,-90 L-160,-205" stroke="'+FURN+'" stroke-width="8" stroke-linecap="round" fill="none"/>'+
 '<path d="M-5,0 L-5,-80 M170,0 L170,-80 M-18,-80 L184,-80" stroke="'+FURN+'" stroke-width="8" stroke-linecap="round" fill="none"/>'+
 '<path d="M20,-84 L90,-84 L104,-150 L34,-150 Z" fill="#121B17" stroke="#7a5a2a" stroke-width="4"/><path d="M40,-140 L95,-140" stroke="#F5C26B" stroke-width="2" opacity=".5"/>'+
 '<g id="Cphone"><rect x="118" y="-98" width="34" height="16" rx="3" fill="#1A2822" stroke="#7a5a2a" stroke-width="3"/><rect id="Cscr" x="121" y="-95" width="28" height="10" rx="2" fill="#bfe3ff" opacity="0"/></g>'+
 '<g id="Cbuzz" stroke="#FFE3A3" stroke-width="3" stroke-linecap="round" opacity="0"><path d="M112,-104 l-6,-6 M158,-104 l6,-6 M135,-110 l0,-8"/></g>'+
 '<g id="Cnote" opacity="0"><rect x="20" y="-250" width="220" height="56" rx="14" fill="rgba(26,38,33,.95)" stroke="#F5C26B" stroke-width="2.5"/><rect x="200" y="-240" width="30" height="30" rx="8" fill="#F5C26B"/><text x="215" y="-219" text-anchor="middle" font-family="Heebo,Arial" font-weight="900" font-size="20" fill="#121B17">!</text><text x="192" y="-228" text-anchor="start" font-family="Heebo,Arial" font-size="12" fill="#9d8c7b" style="direction:rtl">עכשיו</text><text x="192" y="-208" text-anchor="start" font-family="Heebo,Arial" font-weight="800" font-size="15" fill="#fff" style="direction:rtl">משהו קטן קורה...</text></g>'+
 '<g id="Crings" fill="none" stroke="#E86A4A" stroke-width="3"></g>'+
 '<g id="Cfig">'+figMarkup('C')+'</g><path id="Cbelly" fill="none" stroke="#FFE3A3" stroke-width="2.5" stroke-linecap="round" opacity="0"/><path id="Csweat" fill="#9fd6ff" opacity="0"/>'+floor(),9,function(svg,t,now,st){
 var buzz=t>=1.5&&t<2.6,note=seg(t,1.6,1.9)*(1-seg(t,8.2,8.8)),look=seg(t,2.2,2.8),panic=t>=2.8&&t<8.2;
 svg.querySelector('#Cphone').setAttribute('transform',buzz?'translate('+rnd(-2,2).toFixed(1)+' 0)':'');svg.querySelector('#Cbuzz').setAttribute('opacity',buzz&&Math.floor(t*10)%2?1:0);
 svg.querySelector('#Cscr').setAttribute('opacity',t>1.5&&t<8.4?1:0);svg.querySelector('#Cnote').setAttribute('opacity',note.toFixed(2));svg.querySelector('#Cnote').setAttribute('transform','translate(0 '+((1-note)*20).toFixed(1)+')');
 var rate=panic?2.2+ (t-2.8)*.35:0,beat=panic?Math.pow(Math.max(0,Math.sin(t*Math.PI*rate)),8):0;
 var H=P(-120+beat*3,-100),legs='M'+H.x+','+H.y+' L-55,-100 L-45,-4 M-61,-100 L-59,-4';
 var F=drawFig(svg,'C',{hip:H,lean:8+look*14+beat*3,legs:legs,face:panic?(t>4.5?'shock':'worried'):'n',bn:1,bf:1,
  near:function(hd,S){return panic?P(S.x+6,S.y+26):P(40+Math.sin(t*12)*4,-92)},far:function(hd,S){return panic?P(S.x+2,S.y+40):P(28+Math.cos(t*12)*4,-92)}});
 var rg='';if(panic){for(var k=0;k<3;k++){var q=((t-2.8)*rate*.5+k/3)%1;rg+='<circle cx="'+(F.S.x+6).toFixed(0)+'" cy="'+(F.S.y+22).toFixed(0)+'" r="'+(6+q*34).toFixed(1)+'" opacity="'+(1-q).toFixed(2)+'"/>'}}svg.querySelector('#Crings').innerHTML=rg;
 var bl=svg.querySelector('#Cbelly');if(panic){var cx=F.S.x+2,cy=F.S.y+50,a=t*6,s='';for(var i=0;i<14;i++){var r=3+i*1.1,an=a+i*.6;s+=(i?'L':'M')+(cx+Math.cos(an)*r).toFixed(1)+','+(cy+Math.sin(an)*r*.6).toFixed(1)}bl.setAttribute('d',s);bl.setAttribute('opacity',.85)}else bl.setAttribute('opacity',0);
 var sw=svg.querySelector('#Csweat');if(t>4){var q2=((t-4)*1.1)%1,sx=F.hd.x+20,sy=F.hd.y-8+q2*22;sw.setAttribute('d','M'+sx.toFixed(1)+','+(sy-7).toFixed(1)+' q5,7 0,10 q-5,-3 0,-10z');sw.setAttribute('opacity',panic?(1-q2).toFixed(2):0)}else sw.setAttribute('opacity',0)});

/* ===== D: alone at night, drink and smoke, then face in hands ===== */
(function(){
 var DUR=15,TT=-86;
 function kf(L,t){for(var i=0;i<L.length-1;i++)if(t<L[i+1][0])return {i:i,w:seg(t,L[i][0],L[i+1][0])};return {i:L.length-2,w:1}}
 function ik2(S,T,bend,L1,L2){var dx=T.x-S.x,dy=T.y-S.y,d=Math.max(1,Math.min(Math.hypot(dx,dy),L1+L2-.5)),a=Math.atan2(dy,dx),b=Math.acos(Math.max(-1,Math.min(1,(L1*L1+d*d-L2*L2)/(2*L1*d))));return {e:P(S.x+L1*Math.cos(a+bend*b),S.y+L1*Math.sin(a+bend*b)),h:P(S.x+d*Math.cos(a),S.y+d*Math.sin(a))}}
 function rot(v,deg){var r=deg*Math.PI/180,c=Math.cos(r),s=Math.sin(r);return P(v.x*c-v.y*s,v.x*s+v.y*c)}
 function add(a,b){return P(a.x+b.x,a.y+b.y)}
 function f1(n){return n.toFixed(1)}
 // body keys: t, lean
 var BK=[[0,4],[0.6,4],[1.0,38],[1.35,4],[2.6,4],[2.95,38],[3.35,38],[3.75,6],[12.6,6],[13.1,26],[13.4,38],[13.7,38],[14.1,24],[14.6,4],[15,4]];
 var NK=[[0,'PH'],[12.6,'PH'],[13.1,'LAP'],[14.4,'LAP'],[15,'PH']],
     FK=[[0,'LAP'],[0.6,'LAP'],[1.0,'GT'],[1.3,'GK'],[1.6,'GM'],[2.4,'GM'],[2.7,'GK'],[2.95,'GT'],[3.35,'CT'],[3.75,'CR'],[4.0,'CM'],[4.6,'CM'],[4.9,'CR'],[9.0,'CR'],[9.25,'CM'],[9.75,'CM'],[10.0,'CR'],[13.3,'CR'],[13.6,'CT'],[14.0,'LAP'],[15,'LAP']];
 var GLT=P(48,TT),BOTT=P(20,TT),ASH=P(-8,TT),CIGA=P(-18,TT-6),GH=P(0,-14),BH=P(0,-48),CH=P(4,6);
 setup('z4D','<ellipse cx="-60" cy="-150" rx="230" ry="150" fill="url(#z4pool)" opacity=".7"/>'+
  '<g><rect x="-272" y="-372" width="104" height="92" rx="6" fill="#0d0a14" stroke="'+FURN+'" stroke-width="6"/><circle cx="-238" cy="-342" r="15" fill="#FFE3A3" opacity=".9" filter="url(#z4gl)"/><circle cx="-231" cy="-347" r="13" fill="#0d0a14"/>'+
  '<g id="Dstars" fill="#FFE3A3"><circle cx="-195" cy="-355" r="1.6"/><circle cx="-185" cy="-300" r="1.3"/><circle cx="-258" cy="-298" r="1.2"/><circle cx="-205" cy="-320" r="1.1"/></g>'+
  '<path d="M-220,-372 L-220,-280 M-272,-326 L-168,-326" stroke="'+FURN+'" stroke-width="4"/></g>'+
  '<ellipse id="Dlamp" cx="205" cy="-170" rx="80" ry="110" fill="url(#z4pool)"/>'+
  '<path d="M205,-212 L205,-2 M183,0 L227,0" stroke="'+FURN+'" stroke-width="6" stroke-linecap="round"/><path d="M179,-262 L231,-262 L245,-212 L165,-212 Z" fill="#1A2822" stroke="'+FURN+'" stroke-width="5" stroke-linejoin="round"/><path d="M171,-212 L239,-212" stroke="#F5C26B" stroke-width="3" opacity=".6" filter="url(#z4gl)"/>'+
  '<g stroke="#7a5a2a" stroke-width="5" stroke-linejoin="round">'+
  '<rect x="-196" y="-212" width="106" height="104" rx="18" fill="#1D2B25"/>'+
  '<rect x="-206" y="-116" width="186" height="58" rx="12" fill="#253730"/>'+
  '<path d="M-250,-158 Q-250,-184 -226,-184 Q-202,-184 -202,-158 L-202,-30 L-250,-30 Z" fill="#202F29"/>'+
  '<rect x="-250" y="-60" width="236" height="30" rx="8" fill="#1A2822"/></g>'+
  '<path d="M-236,-30 L-240,0 M-30,-30 L-26,0" stroke="'+FURN+'" stroke-width="8" stroke-linecap="round"/>'+
  '<path d="M-14,-76 L-14,0 M82,-76 L82,0" stroke="'+FURN+'" stroke-width="7" stroke-linecap="round"/><rect x="-28" y="-84" width="124" height="9" rx="4" fill="#1A2822" stroke="'+FURN+'" stroke-width="5"/>'+
  '<g id="Dfig">'+figMarkup('D')+'</g>'+
  '<g id="Dph" opacity="0"><rect x="-8" y="-14" width="16" height="28" rx="3" fill="#bfe3ff" stroke="#F5C26B" stroke-width="3"/></g>'+
  '<ellipse cx="-8" cy="-89" rx="15" ry="4" fill="#202F29" stroke="#9c7d48" stroke-width="3"/>'+
  '<g id="Dbot"><path d="M-9,0 L-9,-34 Q-9,-42 -4,-46 L-4,-58 L4,-58 L4,-46 Q9,-42 9,-34 L9,0 Z" fill="#22332C" stroke="#F5C26B" stroke-width="3" stroke-linejoin="round"/><rect x="-6" y="-28" width="12" height="14" rx="2" fill="#E86A4A" opacity=".8"/></g>'+
  '<g id="Dgl"><clipPath id="Dglc"><path d="M-12,-36 L-9,0 L9,0 L12,-36 Z"/></clipPath><rect id="Dliq" x="-14" width="28" fill="#E8A33A" opacity=".85" clip-path="url(#Dglc)"/><path d="M-12.5,-36 L-9.5,0 L9.5,0 L12.5,-36" fill="rgba(255,244,220,.08)" stroke="#FFE3A3" stroke-width="2.5" stroke-linejoin="round"/></g>'+
  '<path id="Dstream" stroke="#E8A33A" stroke-width="3" stroke-linecap="round" fill="none" opacity="0"/>'+
  '<g id="Dlit" opacity="0"><rect x="-4" y="-10" width="8" height="13" rx="2" fill="#9c7d48" stroke="#F5C26B" stroke-width="2"/><path id="Dflame" fill="#FFE3A3" filter="url(#z4gl)"/></g>'+
  '<path id="Dcig" stroke="#FFF4DC" stroke-width="3.2" stroke-linecap="round"/><circle id="Demb" r="2.6" fill="#E86A4A" filter="url(#z4gl)"/>'+
  '<g id="Dsmk" fill="none" stroke="#cfc4b8" stroke-linecap="round"></g>'+
  cloudMarkup('Dc')+
  '<g id="Dpan" opacity="0" font-family="Heebo,Arial"><rect x="38" y="-398" width="214" height="254" rx="24" fill="#120e18" stroke="#F5C26B" stroke-width="4"/>'+
  '<rect x="48" y="-388" width="194" height="42" rx="12" fill="#2A2030"/><circle cx="222" cy="-367" r="13" fill="#9c7d48"/><circle cx="222" cy="-371" r="5" fill="#2A2030"/><path d="M213,-357 Q222,-366 231,-357" fill="#2A2030"/>'+
  '<text x="164" y="-361" text-anchor="middle" direction="rtl" style="direction:rtl;unicode-bidi:embed" font-size="18" font-weight="800" fill="#FFF4DC">&#8207;האקס&#8207;</text>'+
  '<text id="Dclk" x="84" y="-361" text-anchor="middle" font-size="17" font-weight="800" fill="#F5C26B">23:14</text>'+
  '<g id="Dmsg" opacity="0"><rect x="56" y="-330" width="176" height="86" rx="14" fill="#2f5d40"/>'+
  '<text x="144" y="-299" text-anchor="middle" direction="rtl" style="direction:rtl;unicode-bidi:embed" font-size="20" font-weight="800" fill="#FFF4DC">&#8207;אני מתגעגעת...&#8207;</text>'+
  '<text x="144" y="-272" text-anchor="middle" direction="rtl" style="direction:rtl;unicode-bidi:embed" font-size="20" font-weight="800" fill="#FFF4DC">&#8207;אולי נחזור?&#8207;</text>'+
  '<text x="104" y="-252" text-anchor="middle" font-size="12" fill="#cfe3d4">23:14</text>'+
  '<path d="M66,-257 l3.5,3.5 l7,-8" fill="none" stroke="#9aa3ad" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path id="Dck2" opacity="0" d="M71,-257 l3.5,3.5 l7,-8" fill="none" stroke="#9aa3ad" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g>'+
  '<rect x="86" y="-198" width="156" height="38" rx="19" fill="#2A2030"/><text id="Dtyp" x="164" y="-173" text-anchor="middle" direction="rtl" style="direction:rtl;unicode-bidi:embed" font-size="11.5" font-weight="700" fill="#FFF4DC"></text>'+
  '<circle cx="64" cy="-179" r="17" fill="#3d6b4a"/><path d="M57,-179 L71,-186 L68,-179 L71,-172 Z" fill="#FFF4DC"/></g>'+
  floor(),DUR,function(svg,t,now,st){
  var $=function(n){return svg.querySelector('#'+n)};
  var qb=kf(BK,t),lean=lerp(BK[qb.i][1],BK[qb.i+1][1],qb.w);
  var dw=seg(t,1.55,1.8)*(1-seg(t,2.35,2.6)),ww=0;
  var shake=ww*Math.sin(Math.max(0,t-22.2)*Math.PI*2/1.1)*6*(1-seg(t,22.8,23.1));
  lean+=Math.sin(t*1.6)*1.2*(1-ww); // slow breathing sway
  var H=P(-100,-118),r=lean*Math.PI/180,dv=P(Math.sin(r),-Math.cos(r)),S=P(H.x+dv.x*66,H.y+dv.y*66),S2=P(S.x-4,S.y+2);
  var hx=shake-6*dw+6*ww,hy=-4*dw+16*ww,hd=P(H.x+dv.x*97+hx,H.y+dv.y*97+hy);
  var eye=mix(mix(P(8,-5),P(6,-9),dw),P(7,1),ww),mo=mix(mix(P(12,8),P(13,2),dw),P(8,12),ww),mouth=add(hd,mo);
  var legs='M-100,-118 L-38,-116 L-30,-2 M-104,-114 L-48,-110 L-42,-2';
  // object states
  var level=lerp(.82,.5,seg(t,1.7,2.4));
  var gAng=-72*dw, bAng=128*seg(t,1.95,2.25)*(1-seg(t,2.85,3.1));
  var NT={LAP:P(S.x+26,S.y+62),GT:add(GLT,rot(GH,0)),GC:P(S.x+74,S.y+66),GK:P(S.x+50,S.y+58),GM:add(mouth,P(19,7)),
   PK:P(S.x+16,S.y+20),PH:P(S.x+46,S.y+30),LT:null,FC:P(hd.x+12,hd.y+4)};
  var FT={LAP:P(S2.x+14,S2.y+64),BT:add(BOTT,BH),BP:null,CT:P(CIGA.x+4,CIGA.y+6),CM:add(mouth,CH),CR:P(S2.x+52,S2.y+40),TY:P(S2.x+48,S2.y+30),GT:add(GLT,GH),GK:P(S2.x+50,S2.y+58),GM:add(mouth,P(19,7)),FC:P(hd.x+8,hd.y+9)};
  // pour: bottle mouth above glass rim (glass held at GC)
  var gcBase=add(NT.GC,P(0,14)),rim=P(gcBase.x,gcBase.y-36);
  var bpMouthOff=rot(P(0,-10),128);FT.BP=P(rim.x-6-bpMouthOff.x,rim.y-30-bpMouthOff.y);
  var qn=kf(NK,t),qf=kf(FK,t);
  // cigarette tip (needed for lighter target): computed from far-hand target at this time
  var fT=mix(FT[FK[qf.i][1]],FT[FK[qf.i+1][1]],qf.w);
  var cigDir=-14,cigLen=20;
  NT.LT=add(add(add(fT,P(-4,-6)),rot(P(cigLen,0),cigDir)),P(2,16));
  var nT=mix(NT[NK[qn.i][1]],NT[NK[qn.i+1][1]],qn.w);
  var an=ik2(S,nT,1,70,70),af=ik2(S2,fT,1,70,70);
  var kneeE=P(-36,-124),eN=mix(an.e,kneeE,ww),eF=mix(af.e,P(-46,-120),ww);
  var blink=(t%3.7)<.14;
  var face=(t>=7&&t<14.6)?'worried':(dw>.5?'blink':(blink?'blink':'n'));
  var F=drawFig(svg,'D',{hip:H,lean:lean,legs:legs,face:face,hx:hx,hy:hy,eye:eye,mo:mo,bn:1,bf:1,
   near:an.h,far:af.h,eN:function(){return eN},eF:function(){return eF}});
  // glass
  var inHandG=t>=1.0&&t<2.95,gb,ga=0;
  if(inHandG){ga=gAng;gb=add(F.fhand,rot(P(0,14),ga))}else gb=GLT;
  $('Dgl').setAttribute('transform','translate('+f1(gb.x)+' '+f1(gb.y)+') rotate('+f1(ga)+')');
  var lh=level*36;$('Dliq').setAttribute('y',f1(-lh));$('Dliq').setAttribute('height',f1(lh+1));
  // bottle
  var inHandB=false,bb,ba=0;
  if(inHandB){ba=bAng;bb=add(F.fhand,rot(P(0,48),ba))}else bb=BOTT;
  $('Dbot').setAttribute('transform','translate('+f1(bb.x)+' '+f1(bb.y)+') rotate('+f1(ba)+')');
  var pour=seg(t,2.15,2.3)*(1-seg(t,2.8,2.95)),bm=add(bb,rot(P(0,-58),ba)),gr=add(gb,rot(P(0,-36*level),ga));
  $('Dstream').setAttribute('d','M'+f1(bm.x)+','+f1(bm.y)+' Q'+f1(bm.x+6)+','+f1((bm.y+gr.y)/2)+' '+f1(gr.x)+','+f1(gr.y));$('Dstream').setAttribute('opacity',(pour*.9).toFixed(2));
  // cigarette
  var inHandC=t>=3.35&&t<13.6,cb,ca=cigDir;
  if(inHandC)cb=add(F.fhand,P(-4,-6));else{cb=CIGA;ca=-10}
  var tip=add(cb,rot(P(cigLen,0),ca));
  $('Dcig').setAttribute('d','M'+f1(cb.x)+','+f1(cb.y)+' L'+f1(tip.x)+','+f1(tip.y));
  var lit=true,inh=seg(t,4.05,4.25)*(1-seg(t,4.45,4.6))+seg(t,9.3,9.45)*(1-seg(t,9.6,9.75));
  var em=$('Demb');em.setAttribute('cx',f1(tip.x));em.setAttribute('cy',f1(tip.y));em.setAttribute('r',(2.4+inh*1.6).toFixed(1));em.setAttribute('opacity',lit?(.6+.4*inh).toFixed(2):0);
  // lighter + flame
  var lo=0,fl=0;
  $('Dlit').setAttribute('opacity',lo.toFixed(2));$('Dlit').setAttribute('transform','translate('+f1(F.hand.x)+' '+f1(F.hand.y-6)+')');
  var fh=10+Math.sin(t*40)*2.5;$('Dflame').setAttribute('d',fl>0?'M0,-10 Q5,'+f1(-10-fh*.5)+' 0,'+f1(-10-fh)+' Q-5,'+f1(-10-fh*.5)+' 0,-10 Z':'');
  // smoke: wisp from the tip, puffs after exhaling
  var sm='',wo=1;
  if(wo>0){for(var w2=0;w2<2;w2++){var d='M'+f1(tip.x)+','+f1(tip.y-3);for(var j=1;j<=11;j++){var x=tip.x+Math.sin(j*.7-t*2.4+w2*2)*j*.9+j*1.2,y=tip.y-3-j*8.5;d+=' L'+f1(x)+','+f1(y)}sm+='<path d="'+d+'" stroke-width="'+(2.4-w2*.6)+'" opacity="'+(.6*wo*(1-w2*.35)).toFixed(2)+'"/>'}}
  var EX=[[4.75,5.45],[9.9,10.6]];
  for(var e=0;e<EX.length;e++)for(var et=EX[e][0];et<EX[e][1];et+=.12){var age=(t-et)/1.4;if(age>0&&age<1){var px=mouth.x+6+age*46+Math.sin(age*6+et)*5,py=mouth.y-age*60;sm+='<circle cx="'+f1(px)+'" cy="'+f1(py)+'" r="'+f1(3+age*11)+'" stroke-width="2" opacity="'+(.6*(1-age)).toFixed(2)+'"/>'}}
  $('Dsmk').innerHTML=sm;
  // thought cloud grows while drinking and smoking
  var cs=1.02*seg(t,12.75,13.5)*(1-seg(t,14.2,14.7));
  // phone: message to the ex, sent, delivered, never read
  var hasP=true,pp=add(F.hand,P(0,-12));$('Dph').setAttribute('opacity',hasP?1:0);$('Dph').setAttribute('transform','translate('+f1(pp.x)+' '+f1(pp.y)+') rotate(-8)');
  var pa=seg(t,0.15,0.5)*(1-seg(t,12.2,12.55)),pc=P(145,-264),pq=mix(pp,pc,pa),pn=$('Dpan');
  pn.setAttribute('opacity',pa.toFixed(2));pn.setAttribute('transform','translate('+f1(pq.x)+' '+f1(pq.y)+') scale('+Math.max(.01,pa).toFixed(3)+') translate(-145 272)');
  if(pa>0){var FULL='אני מתגעגעת... אולי נחזור?',nc=Math.round(FULL.length*seg(t,0.7,5.0)),sent=t>=5.5;
   $('Dtyp').textContent=sent?'':'\u200F'+FULL.slice(0,nc)+((t%0.8<0.4&&t<5.3)?'|':'')+'\u200F';
   $('Dmsg').setAttribute('opacity',seg(t,5.5,5.8).toFixed(2));$('Dck2').setAttribute('opacity',t>=6.2?1:0);
   var CL=['23:14','23:31','23:58','00:42','01:27','02:16'],ci=t<6.6?0:Math.min(5,1+Math.floor((t-6.6)/1.05));$('Dclk').textContent=CL[ci];}

  drawCloud(svg,'Dc',P(F.hd.x+6,F.hd.y),cs,now,st,1);
 });
})();


/* ===== F: small trigger, 0 to 100, cursing and blaming, gibberish, then a mess and storming out ===== */
(function(){
 var DUR=14;
 function kf(L,t){for(var i=0;i<L.length-1;i++)if(t<L[i+1][0])return {i:i,w:seg(t,L[i][0],L[i+1][0])};return {i:L.length-2,w:1}}
 function ik2(S,T,bend,L1,L2){var dx=T.x-S.x,dy=T.y-S.y,d=Math.max(1,Math.min(Math.hypot(dx,dy),L1+L2-.5)),a=Math.atan2(dy,dx),b=Math.acos(Math.max(-1,Math.min(1,(L1*L1+d*d-L2*L2)/(2*L1*d))));return {e:P(S.x+L1*Math.cos(a+bend*b),S.y+L1*Math.sin(a+bend*b)),h:P(S.x+d*Math.cos(a),S.y+d*Math.sin(a))}}
 function add(a,b){return P(a.x+b.x,a.y+b.y)}
 function f1(n){return n.toFixed(1)}
 function hr(i,k){var x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)}
 function pop(x){x=Math.max(0,Math.min(1,x));var c=1.70158;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)}
 function legsP(H,a,b,bend){var A=ik2(H,a,bend,56,68),B=ik2(H,b,bend,56,68);return 'M'+f1(H.x)+','+f1(H.y)+' L'+f1(A.e.x)+','+f1(A.e.y)+' L'+f1(A.h.x)+','+f1(A.h.y)+' M'+f1(H.x)+','+f1(H.y)+' L'+f1(B.e.x)+','+f1(B.e.y)+' L'+f1(B.h.x)+','+f1(B.h.y)}
 function hx2(h){return [parseInt(h.substr(1,2),16),parseInt(h.substr(3,2),16),parseInt(h.substr(5,2),16)]}
 function col(a,b,t){var A=hx2(a),B=hx2(b);return 'rgb('+A.map(function(v,i){return Math.round(lerp(v,B[i],t))}).join(',')+')'}
 function recolor(m){return m.replace(/#F5C26B/g,'#cdbda6').replace(/#9c7d48/g,'#857563').replace(/#FFE3A3/g,'#f1e7d6')}
 // projectile: start p0, velocity v, gravity g, floor y=fy -> position at time dt, and landing time
 function fly(p0,v,g,fy,dt){var tl=(-v.y+Math.sqrt(v.y*v.y+2*g*(fy-p0.y)))/g,tt=Math.max(0,Math.min(dt,tl));return {p:P(p0.x+v.x*tt,p0.y+v.y*tt+.5*g*tt*tt),landed:dt>=tl}}
 var BC=P(18,-300),RX=118,RY=70,GC=P(-228,-322),GR=40;
 // tokens: curses first, then broken single letters (gibberish). No real words.
 var CU=['#','@','!','%','&','*','$','!','#','@','%','!'],
     GB=['ש','?','ק','ט','!','מ','ל','ג','ר','?','צ','א','ח','ב','!','פ','ע','נ','ד','?','כ'];
 var TK=[],i,j=0;
 for(i=0;i<CU.length;i++){var c=i%4,r=Math.floor(i/4);TK.push({ch:CU[i],kind:'c',te:2.4+i*.18,sz:34,fill:i%2?'#FFE3A3':'#E86A4A',
   slot:P(BC.x+(-.6+c*.4)*RX+(hr(i,1)-.5)*18,BC.y+(-.42+r*.42)*RY+(hr(i,2)-.5)*12),rot:(hr(i,3)-.5)*40,out:4.8+i*.03})}
 for(i=0;i<GB.length;i++){var sp=i%4===3,k=j;if(!sp)j++;var c2=k%5,r2=Math.floor(k/5);TK.push({ch:GB[i],kind:sp?'s':'g',te:5.0+i*.105,sz:sp?28:30,fill:hr(i,9)<.35?'#E86A4A':(hr(i,8)<.5?'#FFE3A3':'#F5C26B'),
   slot:P(BC.x+(-.64+c2*.32)*RX+(hr(i,11)-.5)*16,BC.y+(-.5+r2*.34)*RY+(hr(i,12)-.5)*10),rot:(hr(i,13)-.5)*80,
   vx:60+hr(i,14)*90,vy:-140-hr(i,15)*60,spin:(hr(i,16)-.5)*800})}
 var tkM='<g id="Ftk" font-family="Heebo,Arial" font-weight="900" text-anchor="middle" dominant-baseline="central" filter="url(#z4gl)">'+TK.map(function(q,n){return '<text id="Ft'+n+'" font-size="'+q.sz+'" fill="'+q.fill+'" opacity="0">'+q.ch+'</text>'}).join('')+'</g>';
 // scribble that grows inside the bubble, then tangles into a knot
 var NS2=44,SQ=[],SK=[];for(i=0;i<NS2;i++){SQ.push(P((hr(i,21)*2-1)*RX*.72,(hr(i,22)*2-1)*RY*.55));var th=i*2.39,rr=5+hr(i,23)*15;SK.push(P(Math.cos(th)*rr*1.25,Math.sin(th)*rr))}
 function smooth(pts){if(pts.length<2)return '';var s='M'+f1(pts[0].x)+','+f1(pts[0].y);for(var n=1;n<pts.length-1;n++){var m=mix(pts[n],pts[n+1],.5);s+=' Q'+f1(pts[n].x)+','+f1(pts[n].y)+' '+f1(m.x)+','+f1(m.y)}var L=pts[pts.length-1];return s+' L'+f1(L.x)+','+f1(L.y)}
 function burst(s,t,wob){var N=22,d='';for(var n=0;n<N;n++){var a=n/N*Math.PI*2,rr=(n%2?.8:1)+(hr(n,31)-.5)*.08+wob*Math.sin(t*37+n*1.7)*.035;d+=(n?' L':'M')+f1(BC.x+Math.cos(a)*RX*rr*s)+','+f1(BC.y+Math.sin(a)*RY*rr*s)}return d+' Z'}
 var tick='';for(i=0;i<=10;i++){var a=Math.PI+i/10*Math.PI,r1=GR+7,r0=GR+(i%5?11:15);tick+='M'+f1(GC.x+Math.cos(a)*r1)+','+f1(GC.y+Math.sin(a)*r1)+' L'+f1(GC.x+Math.cos(a)*r0)+','+f1(GC.y+Math.sin(a)*r0)+' '}
 // body keys (standing part): t, hip x, hip y, lean, front foot x, back foot x
 var BK=[[0,-140,-114,0,-125,-155],[2.0,-140,-114,0,-125,-155],[2.25,-112,-108,18,-62,-150],[4.8,-112,-108,18,-62,-150],[5.1,-118,-111,10,-82,-150],[7.4,-118,-111,10,-82,-150],
  [7.95,-84,-110,24,-52,-128],[8.45,-84,-110,24,-52,-128],[8.85,-92,-112,-6,-104,-80]];
 var NK=[[0,'HG'],[2.0,'HG'],[2.25,'PT'],[4.8,'PT'],[5.1,'FL'],[7.2,'FL'],[7.45,'FI'],[7.7,'FI'],[7.95,'SA'],[8.02,'SA'],[8.32,'SB'],[8.5,'SB'],[8.85,'HG']];
 var VK=[[0,160,-114,0],[2.1,160,-114,0],[2.45,184,-102,17],[9.2,184,-102,17],[10.2,178,-108,7],[12.7,178,-108,7],[13.6,160,-114,0],[14,160,-114,0]];
 var WK0=8.85,WK1=11.5,TB=P(-5,-66),CHX=-222,KICK=9.42;
 var CUP0=P(4,-72),CUPV=P(190,-230),CUPT=8.2,PL0=P(-24,-75),PLV=P(150,-150),PLT=8.14,GRV=1000;
 setup('z4F','<ellipse cx="-20" cy="-140" rx="250" ry="150" fill="url(#z4pool)"/>'+
  '<radialGradient id="Fred"><stop offset="0" stop-color="#E86A4A" stop-opacity=".55"/><stop offset="1" stop-color="#E86A4A" stop-opacity="0"/></radialGradient>'+
  // wall gauge 0 -> 100
  '<rect x="-284" y="-382" width="112" height="84" rx="14" fill="#121B17" stroke="'+FURN+'" stroke-width="4"/>'+
  '<path d="'+tick+'" stroke="#7a5a2a" stroke-width="2.5" stroke-linecap="round"/>'+
  '<path d="M'+(GC.x-GR)+','+GC.y+' A'+GR+','+GR+' 0 0 1 '+(GC.x+GR)+','+GC.y+'" fill="none" stroke="#1D2B25" stroke-width="9" stroke-linecap="round"/>'+
  '<path id="Fgv" fill="none" stroke-width="9" stroke-linecap="round" filter="url(#z4gl)"/>'+
  '<text x="'+(GC.x-GR)+'" y="'+(GC.y+19)+'" text-anchor="middle" font-family="Heebo,Arial" font-weight="800" font-size="14" fill="#9d8c7b" style="direction:ltr;unicode-bidi:embed">0</text>'+
  '<text id="Fg100" x="'+(GC.x+GR)+'" y="'+(GC.y+19)+'" text-anchor="middle" font-family="Heebo,Arial" font-weight="800" font-size="14" fill="#9d8c7b" style="direction:ltr;unicode-bidi:embed">100</text>'+
  '<path id="Fneedle" stroke="#FFE3A3" stroke-width="4" stroke-linecap="round" filter="url(#z4gl)"/><circle cx="'+GC.x+'" cy="'+GC.y+'" r="6" fill="#F5C26B"/>'+
  // chair (gets kicked over on the way out)
  '<g id="Fch" stroke="'+FURN+'" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M4,0 L4,-82 M4,-50 L38,-50 L38,0 M4,-27 L38,-27" /><path d="M4,-53 L40,-53" stroke-width="9"/></g>'+
  // small table with a cup and a plate
  '<path d="M'+(TB.x-34)+','+(TB.y+4)+' L'+(TB.x-34)+',0 M'+(TB.x+34)+','+(TB.y+4)+' L'+(TB.x+34)+',0" stroke="'+FURN+'" stroke-width="7" stroke-linecap="round"/><rect x="'+(TB.x-46)+'" y="'+(TB.y-6)+'" width="92" height="9" rx="4" fill="#1A2822" stroke="'+FURN+'" stroke-width="5"/>'+
  '<g id="Fpl"><ellipse cx="0" cy="0" rx="15" ry="3.6" fill="#1A2822" stroke="#FFE3A3" stroke-width="2.6"/></g>'+
  '<g id="Fcup"><path d="M-8,0 L-9,-22 L9,-22 L8,0 Z" fill="#22342C" stroke="#F5C26B" stroke-width="2.6" stroke-linejoin="round"/><path d="M9,-17 q8,1 7,7 q-1,5 -8,4" fill="none" stroke="#F5C26B" stroke-width="2.4"/><path d="M-6,-26 q3,-5 0,-9 M2,-26 q3,-5 0,-9" fill="none" stroke="#cfc4b8" stroke-width="1.6" stroke-linecap="round" opacity=".6"/></g>'+
  '<g id="Fmess" fill="none" stroke-linecap="round" stroke-linejoin="round"></g>'+
  // victim (smaller, softer colour)
  '<g id="Fvg">'+recolor(figMarkup('Fv'))+'</g>'+
  '<g id="Fvsay" opacity="0"><rect x="-38" y="-16" width="76" height="32" rx="14" fill="#1D2B25" stroke="#cdbda6" stroke-width="2.5"/><path d="M14,15 L22,28 L4,15" fill="#1D2B25" stroke="#cdbda6" stroke-width="2.5" stroke-linejoin="round"/><path d="M5,14 L20,14" stroke="#1D2B25" stroke-width="4"/><circle cx="-14" cy="0" r="3.5" fill="#f1e7d6"/><circle cx="0" cy="0" r="3.5" fill="#f1e7d6"/><circle cx="14" cy="0" r="3.5" fill="#f1e7d6"/></g>'+
  '<g id="Fhurt" fill="none" stroke="#E86A4A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" filter="url(#z4gl)"></g>'+
  '<clipPath id="Fclip"><rect x="-300" y="-420" width="580" height="440"/></clipPath><g id="Fme" clip-path="url(#Fclip)"><ellipse id="Fglow" rx="62" ry="54" fill="url(#Fred)" opacity="0"/>'+
  '<g id="Fheat" fill="none" stroke="#E86A4A" stroke-width="3" stroke-linecap="round"></g>'+
  '<g id="Ffig">'+figMarkup('F')+'</g>'+
  '<path id="Ffing" stroke="#F5C26B" stroke-width="5" stroke-linecap="round" filter="url(#z4gl)" opacity="0"/></g>'+
  '<g id="Fbub" opacity="0"><path id="Fbb" fill="#121B17" stroke="#F5C26B" stroke-width="5" stroke-linejoin="round" filter="url(#z4gl)"/><path id="Ftf" fill="#121B17"/><path id="Fts" fill="none" stroke="#F5C26B" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>'+
  '<path id="Fscr" fill="none" stroke="#E86A4A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/></g>'+
  tkM+
  '<g id="Ffx" fill="none" stroke-linecap="round"></g>'+
  floor(),DUR,function(svg,t,now,st){
  if(RM)t=6.6;
  var $=function(n){return svg.querySelector('#'+n)};
  var back=t>=12.9,away=t>=WK1&&!back;   // he is gone between WK1 and 12.9, then fades back in calm
  // ---- gauge: 0 -> 100 in a blink, stays up while he is in the room ----
  var v=t<2?.03+.01*Math.sin(t*3):(t<2.25?lerp(.03,1,seg(t,2,2.25)):(t<11.3?1-.035*Math.abs(Math.sin(t*31)):lerp(1,.03,seg(t,11.3,12.8))));
  var ga=Math.PI+v*Math.PI,gp=P(GC.x+Math.cos(ga)*GR,GC.y+Math.sin(ga)*GR);
  $('Fgv').setAttribute('d','M'+(GC.x-GR)+','+GC.y+' A'+GR+','+GR+' 0 0 1 '+f1(gp.x)+','+f1(gp.y));$('Fgv').setAttribute('stroke',col('#F5C26B','#E86A4A',Math.min(1,v*1.3)));
  $('Fneedle').setAttribute('d','M'+GC.x+','+GC.y+' L'+f1(GC.x+Math.cos(ga)*(GR-4))+','+f1(GC.y+Math.sin(ga)*(GR-4)));
  $('Fg100').setAttribute('fill',v>.9?'#E86A4A':'#9d8c7b');
  var rage=back?0:seg(t,2,2.22),yell=t>=2.25&&t<7.4,walk=t>=WK0&&!back;
  // ---- main figure ----
  var H,lean,fa,fb,fd=1,nT,fT,ph=0;
  var tb=back?0:t;
  if(!walk){
   var qb=kf(BK,tb),A=BK[qb.i],B=BK[qb.i+1],w=qb.w,lift=function(x0,x1){return Math.abs(x1-x0)>10?-14*Math.sin(Math.PI*w):0};
   var shk=yell?Math.sin(t*23):0;
   H=P(lerp(A[1],B[1],w),lerp(A[2],B[2],w)+(yell?Math.abs(Math.sin(t*9))*-3:0)+Math.sin(t*1.8)*1.2*(1-rage));lean=lerp(A[3],B[3],w)+shk*1.8;
   fa=P(lerp(A[4],B[4],w),lift(A[4],B[4]));fb=P(lerp(A[5],B[5],w),lift(A[5],B[5])*.5);
   fd=tb<8.5?1:lerp(1,-1,seg(tb,8.5,8.85));
  }else{
   // storming out to the left, facing away from the other person
   var wp=(t-WK0)/(WK1-WK0);ph=(t-WK0)*Math.PI*2*1.6;
   H=P(-92-300*wp,-112-Math.abs(Math.sin(ph))*4);lean=-9+Math.sin(ph*2)*1.5;fd=-1;
   var sx=24*Math.sin(ph);fa=P(H.x-sx,-7*Math.max(0,Math.cos(ph)));fb=P(H.x+sx,-7*Math.max(0,-Math.cos(ph)));
  }
  var fdd=Math.abs(fd)<.05?(fd<0?-.05:.05):fd;
  var r=lean*Math.PI/180,dv=P(Math.sin(r),-Math.cos(r)),S=P(H.x+dv.x*66,H.y+dv.y*66),hd=P(H.x+dv.x*97,H.y+dv.y*97),mouth=add(hd,P(12*fdd,8));
  var jab=t>2.3&&t<4.85?Math.pow(Math.max(0,Math.sin((t-2.3)*Math.PI*2*1.6)),3):0;
  if(!walk){
   var sw=seg(tb,8.02,8.32);
   var TG={HG:[P(S.x+8*fdd,S.y+124),P(S.x+2*fdd,S.y+124)],
    PT:[P(S.x+118+jab*12,S.y+10-jab*2),P(S.x+40+3*Math.sin(t*28),S.y+42+2*Math.sin(t*31))],
    FL:[P(S.x+76+28*Math.sin(t*9),S.y-36+40*Math.sin(t*11.7+1)),P(S.x+56+24*Math.sin(t*8+2),S.y-56+36*Math.cos(t*8.7))],
    FI:[P(S.x+34,S.y+72+2*Math.sin(t*30)),P(S.x+22,S.y+78)],
    SA:[P(TB.x-58,TB.y-26),P(S.x+30,S.y+60)],SB:[P(TB.x+78,TB.y-34),P(S.x+30,S.y+60)]};
   var qn=kf(NK,tb),T0=TG[NK[qn.i][1]],T1=TG[NK[qn.i+1][1]];nT=mix(T0[0],T1[0],qn.w);fT=mix(T0[1],T1[1],qn.w);
  }else{
   // fists pumping while stomping off
   nT=P(S.x-34*Math.sin(ph)-6,S.y+96-10*Math.abs(Math.sin(ph)));fT=P(S.x+34*Math.sin(ph)-6,S.y+96-10*Math.abs(Math.sin(ph)));
  }
  var face;if(back||t<2)face=((t+.7)%3.2)<.14?'blink':'n';else if(t<2.2)face='shock';else face='x';
  var F=drawFig(svg,'F',{hip:H,lean:lean,legs:legsP(H,fa,fb,fdd>0?-1:1),t:t,face:face==='x'?'n':face,fd:fdd,bn:fdd>0?1:-1,bf:fdd>0?1:-1,near:nT,far:fT});
  if(face==='x'){var ex=F.hd.x+8*fdd,ey=F.hd.y-5,mx=F.hd.x+12*fdd,my=F.hd.y+8,shout=t<8.5,op=3.5+3.5*Math.abs(Math.sin(t*13+Math.sin(t*5)));
   $('Feye').setAttribute('d','M'+f1(ex)+','+f1(ey-1)+' l0,2.5 M'+f1(ex-8*fdd)+','+f1(ey-10)+' L'+f1(ex+5*fdd)+','+f1(ey-4));
   $('Fmouth').setAttribute('d',shout?'M'+f1(mx-5)+','+f1(my)+' a5,'+f1(op)+' 0 1 0 10,0 a5,'+f1(op)+' 0 1 0 -10,0':'M'+f1(mx-6)+','+f1(my+3)+' Q'+f1(mx)+','+f1(my-3)+' '+f1(mx+6)+','+f1(my+3))}
  $('Fhead').setAttribute('stroke',col('#F5C26B','#E86A4A',rage));$('Ftorso').setAttribute('stroke',col('#F5C26B','#E86A4A',rage*.45));
  $('Fme').setAttribute('opacity',back?seg(t,12.9,13.6).toFixed(2):(away?0:(1-seg(H.x,-250,-330)).toFixed(2)));
  var gl=$('Fglow');gl.setAttribute('cx',f1(F.hd.x));gl.setAttribute('cy',f1(F.hd.y-6));gl.setAttribute('opacity',(rage*(.75+.25*Math.sin(t*9))).toFixed(2));
  // pointing finger
  var pw=seg(t,2.2,2.4)*(1-seg(t,4.75,4.95)),hn=F.hand,ar=P(hn.x-S.x,hn.y-S.y),al=Math.hypot(ar.x,ar.y)||1;
  $('Ffing').setAttribute('d','M'+f1(hn.x)+','+f1(hn.y)+' l'+f1(ar.x/al*17)+','+f1(ar.y/al*17));$('Ffing').setAttribute('opacity',pw.toFixed(2));
  // heat lines rising from the head
  var ht='';if(rage>.02){for(var k=0;k<3;k++){var q=((t*1.3)+k/3)%1,bx=F.hd.x-14+k*14,by=F.hd.y-30-q*34,d='M'+f1(bx)+','+f1(by);for(var m=1;m<=4;m++)d+=' L'+f1(bx+(m%2?5:-5))+','+f1(by-m*5);ht+='<path d="'+d+'" opacity="'+(rage*(1-q)).toFixed(2)+'"/>'}}$('Fheat').innerHTML=ht;
  // snap burst, sweep streaks, kick impact
  var fx='';if(t>=2&&t<2.6){var bo=1-seg(t,2.25,2.6),br=34+seg(t,2,2.35)*20;for(var n=0;n<8;n++){var a2=n/8*Math.PI*2+.2;fx+='<path stroke="'+(n%2?'#FFE3A3':'#E86A4A')+'" stroke-width="3.5" opacity="'+bo.toFixed(2)+'" d="M'+f1(F.hd.x+Math.cos(a2)*br)+','+f1(F.hd.y+Math.sin(a2)*br)+' l'+f1(Math.cos(a2)*14)+','+f1(Math.sin(a2)*14)+'"/>'}}
  if(t>=8.05&&t<8.5){var so=1-seg(t,8.3,8.5);for(var n3=0;n3<3;n3++)fx+='<path stroke="#FFE3A3" stroke-width="3" opacity="'+(so*.8).toFixed(2)+'" d="M'+f1(F.hand.x-14-n3*6)+','+f1(F.hand.y-8+n3*9)+' l-26,0"/>'}
  if(t>=KICK&&t<KICK+.45){var ko=1-seg(t,KICK+.15,KICK+.45);for(var n4=0;n4<5;n4++){var a4=Math.PI*.55+n4*.42;fx+='<path stroke="#E86A4A" stroke-width="3.5" opacity="'+ko.toFixed(2)+'" d="M'+f1(CHX+44+Math.cos(a4)*16)+','+f1(-40+Math.sin(a4)*16)+' l'+f1(Math.cos(a4)*13)+','+f1(Math.sin(a4)*13)+'"/>'}}
  $('Ffx').innerHTML=fx;
  // ---- victim ----
  var qv=kf(VK,t),VA=VK[qv.i],VB=VK[qv.i+1],vx=lerp(VA[1],VB[1],qv.w)+jab*5,vhy=lerp(VA[2],VB[2],qv.w),vl=lerp(VA[3],VB[3],qv.w)+jab*5;
  var cw=seg(t,2.15,2.45)*(1-seg(t,9.2,9.9));
  var VH=P(0,vhy),vr=vl*Math.PI/180,vd=P(Math.sin(vr),-Math.cos(vr)),VS=P(vd.x*66,vhy+vd.y*66),vhd=P(vd.x*97,vhy+vd.y*97);
  var vft=lerp(-14,-26,cw),vbt=lerp(14,20,cw);
  var gW=cw,hW=seg(t,9.2,9.9)*(1-seg(t,12.9,13.6)),aW=Math.max(0,1-gW-hW);
  function vp(a,b,c){return P(VS.x+a.x*aW+b.x*gW+c.x*hW,VS.y+a.y*aW+b.y*gW+c.y*hW)}
  var vN=vp(P(-8,124),P(-32,-12),P(-8,40)),vF=vp(P(-2,124),P(-24,6),P(-2,52)),vEN=vp(P(-6,64),P(-42,40),P(-38,58)),vEF=vp(P(-2,64),P(-34,56),P(-32,68));
  var vface=t<2.15?(((t+1.9)%3.6)<.14?'blink':'n'):(t<5?'shock':(t<13.4?'worried':'n'));
  var vdown=seg(t,10,10.6)*(1-seg(t,12.8,13.4));
  drawFig(svg,'Fv',{hip:VH,lean:vl,legs:legsP(VH,P(vft,0),P(vbt,0),1),face:vface,fd:-1,bn:-1,bf:-1,near:vN,far:vF,eN:function(){return vEN},eF:function(){return vEF},eye:mix(P(-8,-5),P(-7,-1),vdown),mo:mix(P(-12,8),P(-10,11),vdown)});
  $('Fvg').setAttribute('transform','translate('+f1(vx)+' 0) scale(.82)');
  var say=seg(t,.6,.85)*(1-seg(t,1.75,1.95));$('Fvsay').setAttribute('opacity',say.toFixed(2));$('Fvsay').setAttribute('transform','translate('+f1(vx-46)+' -236) scale('+(.6+.4*pop(say)).toFixed(3)+')');
  var hu='';if(jab>.05){var cx=vx-14,cy=-150;for(var h2=0;h2<3;h2++){var a3=Math.PI+(h2-1)*.6;hu+='<path opacity="'+jab.toFixed(2)+'" d="M'+f1(cx+Math.cos(a3)*20)+','+f1(cy+Math.sin(a3)*20)+' l'+f1(Math.cos(a3)*7+3)+','+f1(Math.sin(a3)*7-4)+' l'+f1(Math.cos(a3)*7-3)+','+f1(Math.sin(a3)*7+4)+'"/>'}}$('Fhurt').innerHTML=hu;
  // ---- the mess: cup and plate swept off the table, chair kicked over ----
  var reset=seg(t,13.0,13.6),clear=1-seg(t,12.3,12.9);
  var cf=fly(CUP0,CUPV,GRV,-2,t-CUPT),pf=fly(PL0,PLV,GRV,-2,t-PLT),cupIn=t<CUPT||back,plIn=t<PLT||back;
  var cu=$('Fcup'),pl=$('Fpl');
  if(cupIn){cu.setAttribute('transform','translate('+CUP0.x+' '+CUP0.y+')');cu.setAttribute('opacity',back?reset.toFixed(2):1)}
  else{cu.setAttribute('transform','translate('+f1(cf.p.x)+' '+f1(cf.p.y)+') rotate('+f1((t-CUPT)*760)+')');cu.setAttribute('opacity',cf.landed?0:1)}
  if(plIn){pl.setAttribute('transform','translate('+PL0.x+' '+PL0.y+')');pl.setAttribute('opacity',back?reset.toFixed(2):1)}
  else{pl.setAttribute('transform','translate('+f1(pf.p.x)+' '+f1(pf.p.y)+') rotate('+f1((t-PLT)*-540)+')');pl.setAttribute('opacity',pf.landed?0:1)}
  var ms='';if(!back){
   if(cf.landed){var lx=cf.p.x,age=t-(CUPT+.674);var sp2=Math.min(1,age*6);
    ms+='<ellipse cx="'+f1(lx-2)+'" cy="-2" rx="'+f1(10+26*sp2)+'" ry="4.5" fill="#8a5a2c" stroke="none" opacity="'+(clear*.85).toFixed(2)+'"/>';
    ms+='<g transform="translate('+f1(lx+4)+' -2) rotate(-78)" opacity="'+clear.toFixed(2)+'"><path d="M-8,0 L-9,-13 L-3,-9 L2,-15 L9,-11 L8,0 Z" fill="#22342C" stroke="#F5C26B" stroke-width="2.4" stroke-linejoin="round"/><path d="M9,-8 q8,1 7,6" fill="none" stroke="#F5C26B" stroke-width="2.4"/></g>';
    var SH=[[-30,-3,-20,1],[-16,-3,35,.8],[24,-3,60,.9],[36,-3,-10,.7]];for(var s1=0;s1<SH.length;s1++){var dx2=SH[s1][0]*sp2;ms+='<path transform="translate('+f1(lx+dx2)+' '+SH[s1][1]+') rotate('+SH[s1][2]+') scale('+SH[s1][3]+')" d="M-7,1 L-1,-9 L7,1 Z" fill="#22342C" stroke="#F5C26B" stroke-width="2.2" stroke-linejoin="round" opacity="'+clear.toFixed(2)+'"/>'}
    if(age<.4)for(var s3=0;s3<4;s3++){var a5=-Math.PI*(.15+s3*.23);ms+='<path stroke="#FFE3A3" stroke-width="3" opacity="'+(1-age/.4).toFixed(2)+'" d="M'+f1(lx+Math.cos(a5)*14)+','+f1(-6+Math.sin(a5)*14)+' l'+f1(Math.cos(a5)*12)+','+f1(Math.sin(a5)*12)+'"/>'}}
   if(pf.landed){var px=pf.p.x,pa=Math.min(1,(t-(PLT+.565))*6);
    ms+='<path d="M'+f1(px-16-6*pa)+',-3 Q'+f1(px-8-6*pa)+',-8 '+f1(px-1-6*pa)+',-3" stroke="#FFE3A3" stroke-width="2.6" opacity="'+clear.toFixed(2)+'"/><path d="M'+f1(px+2+7*pa)+',-3 Q'+f1(px+9+7*pa)+',-8 '+f1(px+16+7*pa)+',-3" stroke="#FFE3A3" stroke-width="2.6" opacity="'+clear.toFixed(2)+'"/>'}}
  $('Fmess').innerHTML=ms;
  var kf2=t<KICK?0:Math.min(1,Math.pow((t-KICK)/.45,2)),bnc=t>KICK+.45?Math.sin(Math.min(1,(t-KICK-.45)/.25)*Math.PI)*6*(1-seg(t,KICK+.45,KICK+.7)):0;
  var chA=t>=13.0?0:-(90*kf2-bnc),chO=t<12.3?1:(t<13.0?clear:reset);
  $('Fch').setAttribute('transform','translate('+CHX+' 0) rotate('+f1(chA)+')');$('Fch').setAttribute('opacity',chO.toFixed(2));
  // ---- speech burst ----
  var knot=seg(t,7.2,7.7),bs=t<2.3?0:(t<7.2?pop((t-2.3)/.35):lerp(1,.42,knot))*(1-seg(t,7.75,8.05));
  var bub=$('Fbub');bub.setAttribute('opacity',bs>.01?Math.min(1,bs*2).toFixed(2):0);
  if(bs>.01){$('Fbb').setAttribute('d',burst(bs,t,yell?1:0));
   var b1=P(BC.x+Math.cos(2.2)*RX*.86*bs,BC.y+Math.sin(2.2)*RY*.86*bs),b2=P(BC.x+Math.cos(2.5)*RX*.86*bs,BC.y+Math.sin(2.5)*RY*.86*bs),tp=mix(add(mouth,P(9,-8)),P(BC.x-RX*.5*bs,BC.y+RY*1.2*bs),knot);
   $('Ftf').setAttribute('d','M'+f1(b1.x)+','+f1(b1.y)+' L'+f1(tp.x)+','+f1(tp.y)+' L'+f1(b2.x)+','+f1(b2.y)+' Z');
   $('Fts').setAttribute('d','M'+f1(b1.x)+','+f1(b1.y)+' L'+f1(tp.x)+','+f1(tp.y)+' L'+f1(b2.x)+','+f1(b2.y));
   var gr=seg(t,5.1,7.1),nv=Math.max(0,Math.floor(NS2*gr)),pts=[];for(var p=0;p<nv;p++){var qq=mix(SQ[p],SK[p],knot),js=yell?1.5:0;pts.push(P(BC.x+qq.x+Math.sin(t*20+p)*js,BC.y+qq.y+Math.cos(t*17+p)*js))}
   if(knot>0){for(;p<NS2;p++){var kk=SK[p];pts.push(mix(P(BC.x+kk.x*.2,BC.y+kk.y*.2),P(BC.x+kk.x,BC.y+kk.y),knot))}}
   $('Fscr').setAttribute('d',smooth(pts));$('Fscr').setAttribute('stroke-width',f1(2.4+knot*1.6))}
  // ---- flying / tumbling glyphs (they never land: they burst or fade in the air) ----
  var lc=[P(-63,-192),P(-89,-198)];
  for(var n2=0;n2<TK.length;n2++){var q2=TK[n2],e2=$('Ft'+n2),dt=t-q2.te;
   if(dt<0||t>=8.2){e2.setAttribute('opacity',0);continue}
   var M0=q2.kind==='c'?lc[0]:lc[1],pos,rot,sc=1,op2=1;
   if(q2.kind==='s'){pos=P(M0.x+10+q2.vx*dt,M0.y+q2.vy*dt+.5*420*dt*dt);rot=q2.rot+q2.spin*dt;sc=(.5+.5*seg(dt,0,.15))*(1-.4*seg(dt,.3,.8));op2=1-seg(dt,.3,.8)}
   else{var fl=seg(dt,0,.3);pos=mix(M0,q2.slot,fl);pos.y-=26*Math.sin(Math.PI*fl);sc=.35+.65*pop(dt/.3);rot=q2.rot*fl+(q2.kind==='g'?22*Math.sin(t*6+n2):6*Math.sin(t*11+n2));
    if(q2.kind==='c'){if(yell&&t<q2.out)pos=P(pos.x+Math.sin(t*30+n2)*1.2,pos.y);var vo=seg(t,q2.out,q2.out+.25);sc*=1+.5*vo;op2=1-vo}
    if(q2.kind==='g'&&knot>0){var sa=knot*4+n2,sr=(1-knot)*60;pos=mix(pos,P(BC.x+Math.cos(sa)*sr*.5,BC.y+Math.sin(sa)*sr*.4),knot);sc*=1-.8*knot;op2=1-seg(t,7.3,7.7);rot+=knot*360}}
   e2.setAttribute('opacity',(Math.min(1,dt*8)*op2).toFixed(2));e2.setAttribute('transform','translate('+f1(pos.x)+' '+f1(pos.y)+') rotate('+f1(rot)+') scale('+Math.max(.01,sc).toFixed(3)+')')}
 });
})();

/* ===== G: trying to be good, but everyone sees only the monster ===== */
(function(){
 var DUR=13,MX=-118;
 function kf(L,t){for(var i=0;i<L.length-1;i++)if(t<L[i+1][0])return {i:i,w:seg(t,L[i][0],L[i+1][0])};return {i:L.length-2,w:1}}
 function ik2(S,T,bend,L1,L2){var dx=T.x-S.x,dy=T.y-S.y,d=Math.max(1,Math.min(Math.hypot(dx,dy),L1+L2-.5)),a=Math.atan2(dy,dx),b=Math.acos(Math.max(-1,Math.min(1,(L1*L1+d*d-L2*L2)/(2*L1*d))));return {e:P(S.x+L1*Math.cos(a+bend*b),S.y+L1*Math.sin(a+bend*b)),h:P(S.x+d*Math.cos(a),S.y+d*Math.sin(a))}}
 function add(a,b){return P(a.x+b.x,a.y+b.y)}
 function f1(n){return n.toFixed(1)}
 function pop(x){x=Math.max(0,Math.min(1,x));var c=1.70158;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)}
 function legsP(H,a,b,bend){var A=ik2(H,a,bend,56,68),B=ik2(H,b,bend,56,68);return 'M'+f1(H.x)+','+f1(H.y)+' L'+f1(A.e.x)+','+f1(A.e.y)+' L'+f1(A.h.x)+','+f1(A.h.y)+' M'+f1(H.x)+','+f1(H.y)+' L'+f1(B.e.x)+','+f1(B.e.y)+' L'+f1(B.h.x)+','+f1(B.h.y)}
 function dim(m){return m.replace(/ filter="url\(#z4gl\)"/g,'').replace(/#F5C26B/g,'#a8998a').replace(/#9c7d48/g,'#6e6256').replace(/#FFE3A3/g,'#ddd2c2')}
 var MON='M-55,0 L-48,-95 L-75,-120 L-62,-150 L-100,-175 L-88,-200 L-128,-225 L-150,-250 L-160,-300 L-178,-334 L-160,-318 L-160,-350 L-148,-318 L-134,-342 L-136,-305 L-120,-262 L-88,-262 L-80,-290 L-112,-362 L-62,-312 L-40,-324 L-20,-310 L0,-328 L20,-310 L40,-324 L62,-312 L112,-362 L80,-290 L88,-262 L120,-256 L150,-242 L172,-236 L204,-252 L184,-230 L212,-226 L186,-214 L204,-196 L170,-208 L140,-212 L112,-214 L120,-200 L88,-175 L100,-150 L62,-120 L48,-95 L55,0 L18,0 L0,-70 L-18,0 Z';
 var HEART='M0,9 C-15,-1 -17,-14 -9,-17 C-4,-19 0,-15 0,-11 C0,-15 4,-19 9,-17 C17,-14 15,-1 0,9 Z';
 var OT=[{x:52,s:.84,look:4.4,turn:5.4},{x:132,s:.8,look:4.6,turn:5.8},{x:208,s:.86,look:4.8,turn:6.2}];
 var oM='';for(var i=0;i<3;i++)oM+='<g id="Go'+i+'">'+dim(figMarkup('Go'+i))+'</g>';
 var BK=[[0,0],[0.6,0],[1.3,5],[6.0,5],[6.5,11],[7.2,11],[8.2,15],[11.4,15],[12.4,0],[13,0]];
 var NK=[[0,'HG'],[0.6,'HG'],[1.3,'OF'],[6.0,'OF'],[6.5,'RE'],[7.2,'RE'],[8.2,'HG'],[13,'HG']];
 setup('z4G','<defs><radialGradient id="Gwall"><stop offset="0" stop-color="#F5C26B" stop-opacity=".34"/><stop offset=".6" stop-color="#F5C26B" stop-opacity=".14"/><stop offset="1" stop-color="#F5C26B" stop-opacity="0"/></radialGradient>'+
  '<radialGradient id="Gvg" gradientUnits="userSpaceOnUse" cx="-115" cy="-120" r="1100"><stop offset="0" stop-color="#121B17" stop-opacity="0"/><stop offset=".42" stop-color="#121B17" stop-opacity="0"/><stop offset="1" stop-color="#121B17" stop-opacity=".97"/></radialGradient>'+
  '<radialGradient id="Ghg"><stop offset="0" stop-color="#E86A4A" stop-opacity=".6"/><stop offset="1" stop-color="#E86A4A" stop-opacity="0"/></radialGradient>'+
  '<linearGradient id="Gcone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF4DC" stop-opacity="0"/><stop offset="1" stop-color="#FFF4DC" stop-opacity=".16"/></linearGradient></defs>'+
  '<ellipse id="Gwl" cx="-90" cy="-200" rx="260" ry="210" fill="url(#Gwall)"/>'+
  floor()+
  '<g id="Gmon" opacity="0"><path d="'+MON+'" fill="#030101" fill-opacity=".93" stroke="#E86A4A" stroke-opacity=".5" stroke-width="2.5" stroke-linejoin="round"/>'+
  '<g id="Gmface"><path d="M-40,-254 Q0,-226 40,-254 Q0,-262 -40,-254 Z" fill="#3a0d08"/><path d="M-34,-253 L-26,-241 L-18,-252 L-10,-239 L-2,-250 L6,-239 L14,-251 L22,-241 L32,-253" fill="none" stroke="#FFE3A3" stroke-width="3" stroke-linejoin="round" opacity=".85"/>'+
  '<g id="Geyes" filter="url(#z4gl)"><path d="M-46,-292 L-14,-280 L-20,-272 Z" fill="#E86A4A"/><path d="M46,-292 L14,-280 L20,-272 Z" fill="#E86A4A"/><circle cx="-23" cy="-279" r="2.6" fill="#FFE3A3"/><circle cx="23" cy="-279" r="2.6" fill="#FFE3A3"/></g></g></g>'+
  oM+
  '<rect x="-310" y="-410" width="600" height="440" fill="url(#Gvg)"/>'+
  '<path id="Gcn" d="M-150,-400 L-80,-400 L-30,0 L-200,0 Z" fill="url(#Gcone)" opacity="0"/>'+
  '<ellipse id="Gsp" cx="-115" cy="-2" rx="95" ry="16" fill="url(#z4cold)" opacity="0"/>'+
  '<g id="Gfig">'+figMarkup('Gm')+'</g>'+
  '<ellipse id="Ghgl" rx="46" ry="42" fill="url(#Ghg)" opacity="0"/>'+
  '<path id="Ght" d="'+HEART+'" fill="#E86A4A" stroke="#FFE3A3" stroke-width="2.5" stroke-linejoin="round" filter="url(#z4gl)" opacity="0"/>',DUR,function(svg,t,now,st){
  if(RM)t=6.1;
  var $=function(n){return svg.querySelector('#'+n)};
  var alone=seg(t,7.4,9.0)*(1-seg(t,11.3,12.6));
  // ---- main figure ----
  var qb=kf(BK,t),lean=lerp(BK[qb.i][1],BK[qb.i+1][1],qb.w)+Math.sin(t*1.7)*1.1;
  var sl=seg(t,7.2,8.2)*(1-seg(t,11.4,12.4));
  var H=P(-118,-114+3*sl),r=lean*Math.PI/180,dv=P(Math.sin(r),-Math.cos(r)),S=P(H.x+dv.x*66,H.y+dv.y*66),hyo=7*sl;
  var TG={HG:[P(S.x+12,S.y+124),P(S.x+4,S.y+124)],OF:[P(S.x+96,S.y+20),P(S.x+86,S.y+28)],RE:[P(S.x+114,S.y+6),P(S.x+100,S.y+16)]};
  var qn=kf(NK,t),T0=TG[NK[qn.i][1]],T1=TG[NK[qn.i+1][1]],nT=mix(T0[0],T1[0],qn.w),fT=mix(T0[1],T1[1],qn.w);
  var look=seg(t,3.3,3.7)*(1-seg(t,4.4,4.8));
  var face=t>=6.5&&t<12.2?(((t+.4)%3.3)<.14?'blink':'worried'):(((t+.4)%3.3)<.14?'blink':'relief');
  var F=drawFig(svg,'Gm',{hip:H,lean:lean,legs:legsP(H,P(-100,0),P(-134,0),-1),face:face,fd:1,bn:1,bf:1,hy:hyo,hx:2*sl,
   eye:mix(mix(P(8,-5),P(7,-1),sl),P(9,-6),look),mo:mix(P(12,8),P(10,11),sl),near:nT,far:fT});
  // ---- heart in the hands ----
  var hh=seg(t,1.0,1.35)*(1-seg(t,12.2,12.7)),hdim=sl,beat=Math.pow(Math.max(0,Math.sin(t*Math.PI*1.5)),10)*(1-hdim);
  var hp=add(mix(F.hand,F.fhand,.5),P(4,-16+10*sl));
  var ht=$('Ght');ht.setAttribute('opacity',(hh*(1-.55*hdim)).toFixed(2));ht.setAttribute('transform','translate('+f1(hp.x)+' '+f1(hp.y)+') scale('+(Math.max(.01,pop(hh/1)*1.35*(1+.12*beat)*(1-.25*hdim))).toFixed(3)+')');
  ht.setAttribute('fill',hdim>.5?'#8a4a3a':'#E86A4A');
  var hg=$('Ghgl');hg.setAttribute('cx',f1(hp.x));hg.setAttribute('cy',f1(hp.y));hg.setAttribute('opacity',(hh*(.65+.35*beat)*(1-.8*hdim)).toFixed(2));
  // ---- monster shadow on the wall ----
  var gr=seg(t,2.8,4.3)*(1-seg(t,7.6,8.6)),mo=$('Gmon');
  var gw=gr>0?1+.025*Math.sin(t*5):1;
  mo.setAttribute('opacity',Math.min(1,gr*1.6).toFixed(2));
  mo.setAttribute('transform','translate('+MX+' 0) scale('+f1(.86*gw*100)/100+' '+(Math.max(.01,pop(gr))*(1+.015*Math.sin(t*3.1))).toFixed(3)+')');
  var ey=seg(t,3.9,4.2);$('Geyes').setAttribute('opacity',(ey*(.8+.2*Math.sin(t*9))).toFixed(2));$('Gmface').setAttribute('opacity',seg(t,3.6,4.1).toFixed(2));
  // ---- the others: look at the shadow, not the heart, then turn away ----
  for(var i=0;i<3;i++){var o=OT[i],lu=seg(t,o.look,o.look+.35)*(1-seg(t,o.turn+.1,o.turn+.4)),tu=seg(t,o.turn,o.turn+.35)*(1-seg(t,11.4,12.2)),
    wk=seg(t,o.turn+.2,o.turn+1.9)*(1-seg(t,11.4,12.2)),ox=o.x+46*wk,fd=lerp(-1,1,tu),fdd=Math.abs(fd)<.05?(fd<0?-.05:.05):fd;
   var ol=10*lu+3*wk*tu*(1-alone),Hh=P(0,-114),rr=ol*Math.PI/180,od=P(Math.sin(rr),-Math.cos(rr)),Ss=P(od.x*66,-114+od.y*66),ohd=P(od.x*97,-114+od.y*97);
   var walking=t>o.turn+.2&&t<o.turn+1.9,ph=(t-o.turn)*Math.PI*2.6,st2=walking?11*Math.sin(ph):0,lf=walking?-6*Math.max(0,Math.cos(ph)):0,lb=walking?-6*Math.max(0,-Math.cos(ph)):0;
   var fa=P(-11*fdd+st2,lf),fb=P(11*fdd-st2,lb);
   var hn=mix(P(Ss.x-10*fdd,Ss.y+124),P(Ss.x-20,Ss.y+30),lu),hf=mix(P(Ss.x-3*fdd,Ss.y+124),P(Ss.x-14,Ss.y+42),lu);
   var ofc=lu>.5?'shock':(tu>.5&&tu<1?'worried':'n');if(t<o.look&&((t+i*1.1)%3.4)<.13)ofc='blink';
   drawFig(svg,'Go'+i,{hip:Hh,lean:ol,legs:legsP(Hh,fa,fb,fdd<0?1:-1),face:ofc,fd:fdd,bn:-1,bf:-1,
    eye:mix(P(8*fdd,-5),P(-6,-10),lu),mo:P(11*fdd,8),near:hn,far:hf});
   var g=$('Go'+i);g.setAttribute('transform','translate('+f1(ox)+' 0) scale('+o.s+')');g.setAttribute('opacity',(.85*(1-seg(t,7.6,8.8))+.85*seg(t,11.6,12.6)*(t>11?1:0)).toFixed(2))}
  // ---- the light closes in: alone in a small pool ----
  $('Gvg').setAttribute('r',f1(lerp(1100,230,alone)));
  $('Gcn').setAttribute('opacity',alone.toFixed(2));$('Gsp').setAttribute('opacity',(alone*.8).toFixed(2));
  $('Gwl').setAttribute('opacity',(1-.6*alone).toFixed(2));
 });
})();

/* ===== H: the soda bottle. Small thing, shake. Again and again. Calm outside, pressure inside. One tiny touch -> everything bursts out ===== */
(function(){
 var DUR=12.5;
 function kf(L,t){for(var i=0;i<L.length-1;i++)if(t<L[i+1][0])return {i:i,w:seg(t,L[i][0],L[i+1][0])};return {i:L.length-2,w:1}}
 function ik2(S,T,bend,L1,L2){var dx=T.x-S.x,dy=T.y-S.y,d=Math.max(1,Math.min(Math.hypot(dx,dy),L1+L2-.5)),a=Math.atan2(dy,dx),b=Math.acos(Math.max(-1,Math.min(1,(L1*L1+d*d-L2*L2)/(2*L1*d))));return {e:P(S.x+L1*Math.cos(a+bend*b),S.y+L1*Math.sin(a+bend*b)),h:P(S.x+d*Math.cos(a),S.y+d*Math.sin(a))}}
 function add(a,b){return P(a.x+b.x,a.y+b.y)}
 function f1(n){return n.toFixed(1)}
 function hr(i,k){var x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)}
 function pop(x){x=Math.max(0,Math.min(1,x));var c=1.70158;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)}
 function legsP(H,a,b,bend){var A=ik2(H,a,bend,56,68),B=ik2(H,b,bend,56,68);return 'M'+f1(H.x)+','+f1(H.y)+' L'+f1(A.e.x)+','+f1(A.e.y)+' L'+f1(A.h.x)+','+f1(A.h.y)+' M'+f1(H.x)+','+f1(H.y)+' L'+f1(B.e.x)+','+f1(B.e.y)+' L'+f1(B.h.x)+','+f1(B.h.y)}
 // projectile with floor: start p0, velocity v, gravity g, floor fy
 function fly(p0,v,g,fy,dt){var tl=(-v.y+Math.sqrt(Math.max(0,v.y*v.y+2*g*(fy-p0.y))))/g,tt=Math.max(0,Math.min(dt,tl));return {p:P(p0.x+v.x*tt,p0.y+v.y*tt+.5*g*tt*tt),v:P(v.x,v.y+g*tt),landed:dt>=tl,tl:tl}}
 // ---- timeline ----
 var CUE=[.5,1.85,3.2,4.55,5.9],SHK=.35,SHL=.65,NSH=CUE.length;
 var TOUCH0=7.35,TOUCH1=7.6,TURN1=7.86,POP=7.9,DROOP0=9.0,DROOP1=9.6,RS0=11.0,RS1=11.8;
 var CPOS=[P(186,-300),P(150,-246),P(200,-212),P(158,-332),P(196,-272)],CTYP=['d','s','d','w','d'],FCUE=P(176,-262);
 var B0=P(-22,-80),SC=1.2,MOUTH=P(0,-119),CAPC=P(0,-125);
 // ---- bottle pose (deterministic in t, also used to find where the spray left from) ----
 function shakeEnv(t){for(var k=0;k<NSH;k++){var s0=CUE[k]+SHK,u=(t-s0)/SHL;if(u>=0&&u<=1)return {k:k,u:u,e:Math.sin(Math.PI*u)}}return null}
 function pose(t){var b=P(B0.x,B0.y),r=0,sh=shakeEnv(t);
  if(sh){var w=sh.u*Math.PI*2*3.5;b.y+=sh.e*15*Math.sin(w);b.x+=sh.e*4*Math.sin(w*2);r+=sh.e*14*Math.sin(w+1.2)}
  if(t>6.95&&t<POP)r+=Math.sin(t*70)*.7*seg(t,6.95,7.4);
  var pr=seg(t,POP-.02,POP+.1),dr=seg(t,DROOP0,DROOP1),rs=seg(t,RS0,RS1);
  if(t>=POP-.02){r=28*pr;b=add(b,P(8*pr,-8*pr));var jt=(1-seg(t,8.5,9.0))*pr;r+=Math.sin(t*55)*3*jt;b.y+=Math.sin(t*47)*2*jt;
   r=lerp(r,10,dr);b=mix(b,P(-26,-66),dr);r=lerp(r,0,rs);b=mix(b,B0,rs)}
  return {b:b,r:r}}
 function W(ps,l){var a=ps.r*Math.PI/180,c=Math.cos(a),s=Math.sin(a),x=l.x*SC,y=l.y*SC;return P(ps.b.x+x*c-y*s,ps.b.y+x*s+y*c)}
 // pressure inside (0..1), grows one step with every shake
 function press(t){if(t>=POP)return Math.max(0,1-seg(t,POP,POP+.5));var p=0;for(var k=0;k<NSH;k++){var s0=CUE[k]+SHK;p+=.2*seg(t,s0+.05,s0+SHL)}return p}
 function level(t){if(t<POP)return 96;var d=lerp(96,24,seg(t,POP,POP+1.1));return lerp(d,96,seg(t,RS0+.2,RS1+.1))}
 // bottle outline (local, bottom at 0), sides bulge out with pressure
 function bottleD(b){var w=23;return 'M'+(-w+6)+',0 Q'+(-w)+',0 '+(-w)+',-6 Q'+f1(-w-2*b)+',-40 '+(-w)+',-74 C'+(-w)+',-90 -8,-92 -8,-104 L-8,-117 L8,-117 L8,-104 C8,-92 '+w+',-90 '+w+',-74 Q'+f1(w+2*b)+',-40 '+w+',-6 Q'+w+',0 '+(w-6)+',0 Z'}
 // ---- particles (seeded) ----
 var ND=96,DR=[],NF=34,FO=[],i;
 for(i=0;i<ND;i++){var wide=hr(i,7)<.16;DR.push({te:POP+Math.pow(hr(i,1),1.8)*1.15,sp:wide?(hr(i,2)-.5)*4.4:(hr(i,2)-.5)*1.3,v:380+hr(i,3)*440,sz:2.2+hr(i,4)*3.6,c:hr(i,5)<.55?'#E86A4A':'#FFE3A3'})}
 for(i=0;i<NF;i++)FO.push({te:POP+hr(i,21)*1.2,sp:(hr(i,22)-.5)*.9,v:170+hr(i,23)*260,r:6+hr(i,24)*10});
 var NB=80,BU=[];for(i=0;i<NB;i++)BU.push({x:(hr(i,31)*2-1),rate:.32+hr(i,32)*.45,ph:hr(i,33),r:1.4+hr(i,34)*2.6,on:hr(i,35)});
 var DRIP=[9.35,9.75,10.1,10.4,10.7];
 // ---- markup ----
 var cueM='<g id="Hcue" opacity="0"><rect x="-34" y="-15" width="68" height="30" rx="13" fill="#131C18" stroke="#9d8c7b" stroke-width="2.5"/><path d="M22,13 L40,26 L12,14" fill="#131C18" stroke="#9d8c7b" stroke-width="2.5" stroke-linejoin="round"/><path d="M12,13 L24,13" stroke="#131C18" stroke-width="4"/>'+
  '<g id="Hcd" fill="#cdbda6"><circle cx="-13" cy="0" r="3.4"/><circle cx="0" cy="0" r="3.4"/><circle cx="13" cy="0" r="3.4"/></g>'+
  '<path id="Hcs" d="M-12,-8 L-2,-1 L-7,2 L10,9 M3,-7 l7,-4 M-14,6 l-6,3" fill="none" stroke="#cdbda6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'+
  '<path id="Hcw" d="M-16,2 q4,-8 8,0 t8,0 t8,0 t8,0" fill="none" stroke="#cdbda6" stroke-width="3" stroke-linecap="round"/>'+
  '<circle id="Hc1" cx="0" cy="0" r="3.4" fill="#cdbda6"/></g>';
 var bottleM='<g id="Hbt"><clipPath id="Hbc"><path id="Hbcp"/></clipPath>'+
  '<path id="Hgl" fill="#FFE3A3" fill-opacity=".07"/>'+
  '<g clip-path="url(#Hbc)"><rect id="Hprs" x="-40" width="80" fill="#E86A4A" opacity="0"/>'+
  '<path id="Hliq" fill="#c4502f" fill-opacity=".62"/><g id="Hbub" fill="#FFE3A3"></g><g id="Hfoam" fill="#FFE3A3"></g>'+
  '<rect x="-40" y="-54" width="80" height="22" fill="#1A2822" fill-opacity=".92"/><path d="M-40,-54 L40,-54 M-40,-32 L40,-32" stroke="#F5C26B" stroke-width="2.2"/>'+
  '<path d="M-12,-43 q3,-5 6,0 t6,0 t6,0 t6,0" fill="none" stroke="#FFE3A3" stroke-width="2" stroke-linecap="round" opacity=".8"/>'+
  '<path id="Hhi" d="M-15,-14 L-15,-66" stroke="#FFF4DC" stroke-width="3" stroke-linecap="round" opacity=".28"/></g>'+
  '<path id="Hol" fill="none" stroke="#FFE3A3" stroke-width="3.2" stroke-linejoin="round" filter="url(#z4gl)"/>'+
  '<path d="M-10,-117 L10,-117" stroke="#FFE3A3" stroke-width="3.2" stroke-linecap="round"/>'+
  '<g id="Htrk" fill="none" stroke="#FFE3A3" stroke-width="3.4" stroke-linecap="round" opacity=".85"></g>'+
  '<g id="Hcap"><rect x="-10.5" y="-131" width="21" height="13" rx="2.5" fill="#E86A4A" stroke="#F5C26B" stroke-width="2.2"/><path id="Hrdg" stroke="#7a2c1c" stroke-width="1.8"/></g></g>';
 setup('z4H','<ellipse cx="-30" cy="-150" rx="250" ry="150" fill="url(#z4pool)"/>'+
  '<radialGradient id="Hred"><stop offset="0" stop-color="#E86A4A" stop-opacity=".6"/><stop offset="1" stop-color="#E86A4A" stop-opacity="0"/></radialGradient>'+
  '<radialGradient id="Hcrm"><stop offset="0" stop-color="#FFE3A3" stop-opacity=".55"/><stop offset="1" stop-color="#FFE3A3" stop-opacity="0"/></radialGradient>'+
  '<clipPath id="Hclip"><rect x="-300" y="-400" width="580" height="420"/></clipPath>'+
  floor()+
  '<g id="Hmess" clip-path="url(#Hclip)"></g>'+
  cueM+
  '<g id="Hpm"><rect x="62" y="-222" width="18" height="124" rx="9" fill="#121B17" stroke="'+FURN+'" stroke-width="3"/>'+[0,1,2,3,4].map(function(k){return '<rect id="Hpp'+k+'" x="66" y="'+(-124-k*23)+'" width="10" height="18" rx="3" fill="#1D2B25"/>'}).join('')+'<g fill="none" stroke="#9d8c7b" stroke-width="2"><circle cx="66" cy="-236" r="4"/><circle cx="76" cy="-240" r="3"/><circle cx="71" cy="-249" r="2.4"/></g></g>'+
  '<g id="Hfig">'+figMarkup('H')+'</g>'+
  '<ellipse id="Hglow" rx="80" ry="80" fill="url(#Hred)" opacity="0"/>'+
  bottleM+
  '<g fill="none" stroke-linecap="round" stroke-linejoin="round" filter="url(#z4gl)"><path id="Hnear2" stroke="#F5C26B" stroke-width="8"/><circle id="Hnh2" r="7" fill="#F5C26B" stroke="none"/></g>'+
  '<g id="Hshk" fill="none" stroke="#FFE3A3" stroke-width="3" stroke-linecap="round"></g>'+
  '<g id="Hspr" clip-path="url(#Hclip)"></g>'+
  '<g clip-path="url(#Hclip)"><g id="Hcapf" opacity="0"><rect x="-10.5" y="-6.5" width="21" height="13" rx="2.5" fill="#E86A4A" stroke="#F5C26B" stroke-width="2.2"/><path d="M-5,-5 L-5,5 M0,-5 L0,5 M5,-5 L5,5" stroke="#7a2c1c" stroke-width="1.8"/></g></g>'+
  '<g id="Hfx" fill="none" stroke-linecap="round" clip-path="url(#Hclip)"></g>',DUR,function(svg,t,now,st){
  if(RM)t=8.22;
  var $=function(n){return svg.querySelector('#'+n)};
  var ps=pose(t),p=press(t),sh=shakeEnv(t),env=sh?sh.e:0,lv=level(t);
  var popd=t>=POP&&t<RS1,startle=seg(t,POP,POP+.12)*(1-seg(t,8.9,9.5)),sad=seg(t,8.9,9.5)*(1-seg(t,RS0+.3,RS1));
  // ---- figure ----
  var H=P(-136-8*startle,-114+Math.sin(t*1.8)*1.2-4*sad),lean=-10*startle+5*sad+env*2*Math.sin(t*40),r=lean*Math.PI/180,dv=P(Math.sin(r),-Math.cos(r)),S=P(H.x+dv.x*66,H.y+dv.y*66);
  var hold=W(ps,P(0,-66)),fT=W(ps,P(0,-20));
  var tch=seg(t,TOUCH0,TOUCH1)*(1-seg(t,POP,POP+.08)),capTop=W(ps,P(3,-136));
  var nT=mix(hold,capTop,tch);
  var up=P(S.x+44,S.y-58);if(t>=POP)nT=mix(mix(capTop,up,seg(t,POP,POP+.1)),hold,seg(t,9.1,9.7));
  var face;
  if(t>=POP&&t<8.95)face='shock';else if(t>=8.95&&t<RS1-.2)face=(((t+.3)%2.6)<.13?'blink':'worried');else face=(((t+.6)%3.1)<.13?'blink':'relief');
  // glance at the cue (polite little look), eyes on the cap when touching
  var gl=0;for(var k=0;k<NSH;k++)gl=Math.max(gl,seg(t,CUE[k],CUE[k]+.15)*(1-seg(t,CUE[k]+.4,CUE[k]+.6)));gl=Math.max(gl,seg(t,7.0,7.15)*(1-seg(t,7.3,7.45)));
  var eye=mix(mix(P(8,-5),P(10,-7),gl),P(9,-2),tch*(t<POP?1:0));
  var F=drawFig(svg,'H',{hip:H,lean:lean,legs:legsP(H,P(-118+4*startle,0),P(-156,0),-1),t:t,face:face,fd:1,bn:1,bf:1,hy:env*2*Math.sin(t*44),eye:eye,
   mo:mix(P(12,8),P(10,11),sad),near:nT,far:fT});
  $('Hnear2').setAttribute('d',$('Hnear').getAttribute('d'));$('Hnh2').setAttribute('cx',f1(F.hand.x));$('Hnh2').setAttribute('cy',f1(F.hand.y));
  // ---- bottle ----
  var bt=$('Hbt'),strain=t<POP?Math.max(0,p-.55)*Math.sin(t*63)*.6:0;
  bt.setAttribute('transform','translate('+f1(ps.b.x)+' '+f1(ps.b.y)+') rotate('+f1(ps.r)+') scale('+SC+')');
  var bd=bottleD(t<POP?p*5+strain:lerp(5,0,seg(t,POP,POP+.25))*(1-seg(t,POP,POP+.25)));
  $('Hbcp').setAttribute('d',bd);$('Hgl').setAttribute('d',bd);$('Hol').setAttribute('d',bd);
  // liquid surface: sloshes when shaken, keeps level in world (counter the tilt a bit)
  var sl=env*7*Math.sin(t*26)+(-ps.r*.6),wv=env*3+(popd?2:0),lq='M-40,'+f1(-lv+sl*-1);
  for(var x=-40;x<=40;x+=8){var yy=-lv+sl*x/40+Math.sin(x*.25+t*(9+env*14))*wv;lq+=' L'+x+','+f1(yy)}
  $('Hliq').setAttribute('d',lq+' L40,4 L-40,4 Z');
  // pressure: the gas over the liquid turns red, more each shake
  var pr=$('Hprs');pr.setAttribute('y',-120);pr.setAttribute('height',f1(Math.max(0,120-lv+6)));pr.setAttribute('opacity',(p*.55+(t<POP&&t>6.95?.12*Math.abs(Math.sin(t*9)):0)).toFixed(2));
  // bubbles rising: more and faster with every shake
  var nb=t<POP?Math.round(6+p*(NB-6)):Math.round(NB*Math.max(0,1-seg(t,POP,POP+.7))),bh='',spd=1+p*1.4+env*1.6;
  for(var b=0;b<nb;b++){var q=BU[b],ph=(q.ph+t*q.rate*spd)%1,top=lv-4,by=-(3+ph*(top-3)),wob=Math.sin(t*6+b)*1.2*(1+env*2);
   var hw=by<-74?Math.max(4,lerp(21,8,(-by-74)/26)):21;
   bh+='<circle cx="'+f1(q.x*hw*.92+wob)+'" cy="'+f1(by)+'" r="'+f1(q.r*(.7+.5*ph)*(1+p*.35))+'" fill-opacity="'+(.35+.5*ph).toFixed(2)+'"/>'}
  $('Hbub').innerHTML=bh;
  // foam head on top of the liquid grows with pressure
  var fth=t<POP?2+p*15:lerp(17,4,seg(t,POP,POP+1.1)),fm='';if(t>=RS0)fth=lerp(fth,2,seg(t,RS0,RS1));
  for(var n=0;n<11;n++){var fx=-20+n*4,fy=-lv+sl*fx/40;for(var m=0;m<3;m++){var rr=2+fth*.18*(1+hr(n,m+40));fm+='<circle cx="'+f1(fx+hr(n,m+50)*3)+'" cy="'+f1(fy-1+m*fth*.32+Math.sin(t*12+n+m)*env*1.5)+'" r="'+f1(rr)+'" fill-opacity="'+(.5+.15*m).toFixed(2)+'"/>'}}
  $('Hfoam').innerHTML=fm;
  // cap: strains, turns a hair, then gone (flies), back on reset
  var turn=seg(t,TOUCH1,TURN1),cl=t<POP?-(p*1.6+turn*1.5)+(p>.7?Math.sin(t*80)*.5:0):0,co=t<POP?1:seg(t,RS0+.4,RS1);
  var cap=$('Hcap');cap.setAttribute('transform','translate(0 '+f1(cl)+')');cap.setAttribute('opacity',co.toFixed(2));
  var ro=turn*3.4,rg='';for(var j=-2;j<=2;j++){var xx=j*4.2+ro;if(xx>-9&&xx<9)rg+='M'+f1(xx)+',-129 L'+f1(xx)+',-120 '}$('Hrdg').setAttribute('d',rg);
  // foam trickles down the outside after the burst
  var tk='',tr=seg(t,8.5,9.8)*(1-seg(t,RS0,RS0+.5));if(tr>0){var TR=[[-8,-117,-12,-96,-21,-82,-23,-60],[8,-117,11,-98,20,-84,23,-50],[4,-117,6,-108,12,-95,16,-88]];
   for(var a=0;a<TR.length;a++){var T=TR[a],ln=tr*(a===2?.6:1);var e2=P(lerp(T[4],T[6],ln),lerp(T[5],T[7],ln));tk+='<path d="M'+T[0]+','+T[1]+' Q'+T[2]+','+T[3]+' '+f1(lerp(T[2],e2.x,.6))+','+f1(lerp(T[3],e2.y,.6))+' L'+f1(e2.x)+','+f1(e2.y)+'"/><circle cx="'+f1(e2.x)+'" cy="'+f1(e2.y+2)+'" r="3" fill="#FFE3A3" stroke="none"/>'}}
  $('Htrk').innerHTML=tk;
  // shake motion marks
  var sk='';if(env>.05){var tp=W(ps,P(0,-80)),o=(env*.9).toFixed(2);for(var s2=-1;s2<=1;s2+=2){for(var l=0;l<2;l++){var cx=tp.x+s2*(34+l*10),cy=tp.y+(l?18:-6);sk+='<path opacity="'+o+'" d="M'+f1(cx)+','+f1(cy-12)+' q'+f1(s2*7)+',12 0,24"/>'}}}
  $('Hshk').innerHTML=sk;
  // ---- the small cues from off-frame ----
  var cu=$('Hcue'),cs=0,ci=-1;for(var c=0;c<NSH;c++){var v=seg(t,CUE[c],CUE[c]+.12)*(1-seg(t,CUE[c]+.75,CUE[c]+.95));if(v>0){cs=v;ci=c}}
  var fin=seg(t,7.0,7.12)*(1-seg(t,8.0,8.04));
  if(fin>0){cs=fin;ci=5}
  if(ci>=0){var cp=ci<5?CPOS[ci]:FCUE,scl=(ci<5?.6+.4*pop(cs):(.38+.22*pop(cs)))*(t>=8.0?1+seg(t,8.0,8.04)*.5:1);
   cu.setAttribute('transform','translate('+cp.x+' '+cp.y+') scale('+scl.toFixed(3)+')');cu.setAttribute('opacity',(Math.min(1,cs*1.4)*.82).toFixed(2));
   var ty=ci<5?CTYP[ci]:'1';$('Hcd').setAttribute('opacity',ty==='d'?1:0);$('Hcs').setAttribute('opacity',ty==='s'?1:0);$('Hcw').setAttribute('opacity',ty==='w'?1:0);$('Hc1').setAttribute('opacity',ty==='1'?1:0)}
  else cu.setAttribute('opacity',0);
  // ---- the burst ----
  var mo=W(pose(t),MOUTH),gw=$('Hglow'),ga=seg(t,POP-.05,POP+.05)*(1-seg(t,8.3,9.0));
  gw.setAttribute('cx',f1(mo.x));gw.setAttribute('cy',f1(mo.y-30));gw.setAttribute('opacity',(ga*.9+(t<POP?p*.0:0)).toFixed(2));
  var sp='',fx2='',ms='',G=900,clear=1-seg(t,RS0,RS0+.6);
  if(t>=POP&&t<RS0+.7){
   var pp=pose(POP+.1),ax=(pp.r-90)*Math.PI/180;
   // jet fan out of the mouth
   var jl=215*seg(t,POP,POP+.09)*(1-seg(t,8.45,9.05)),jo=1-seg(t,8.7,9.1);
   if(jl>2){var a0=(pose(t).r-90)*Math.PI/180,dx=Math.cos(a0),dy=Math.sin(a0),nx=-dy,ny=dx,tip=P(mo.x+dx*jl,mo.y+dy*jl),fw=10+jl*.26;
    sp+='<path d="M'+f1(mo.x-nx*6)+','+f1(mo.y-ny*6)+' L'+f1(tip.x-nx*fw)+','+f1(tip.y-ny*fw)+' Q'+f1(tip.x+dx*20)+','+f1(tip.y+dy*20)+' '+f1(tip.x+nx*fw)+','+f1(tip.y+ny*fw)+' L'+f1(mo.x+nx*6)+','+f1(mo.y+ny*6)+' Z" fill="url(#Hcrm)" opacity="'+jo.toFixed(2)+'"/>';
    for(var z=-1;z<=1;z++){var e3=P(tip.x+nx*z*fw*.55,tip.y+ny*z*fw*.55);sp+='<path d="M'+f1(mo.x)+','+f1(mo.y)+' Q'+f1(lerp(mo.x,e3.x,.5)+Math.sin(t*40+z)*5)+','+f1(lerp(mo.y,e3.y,.5))+' '+f1(e3.x)+','+f1(e3.y)+'" stroke="'+(z?'#E86A4A':'#FFE3A3')+'" stroke-width="'+(z?5:7)+'" fill="none" stroke-linecap="round" opacity="'+(jo*.9).toFixed(2)+'" filter="url(#z4gl)"/>'}}
   // foam blobs
   for(var f=0;f<NF;f++){var q2=FO[f],dt=t-q2.te;if(dt<0||dt>1.15)continue;var o2=W(pose(q2.te),MOUTH),a2=(pose(q2.te).r-90)*Math.PI/180+q2.sp,fl=fly(o2,P(Math.cos(a2)*q2.v,Math.sin(a2)*q2.v),520,-4,dt);
    var fo=(1-seg(dt,.6,1.3))*Math.min(1,dt*10);sp+='<circle cx="'+f1(fl.p.x)+'" cy="'+f1(fl.p.y)+'" r="'+f1(q2.r*(.4+.6*Math.min(1,dt*3))*(1-seg(dt,.55,1.15)))+'" fill="#FFE3A3" opacity="'+(Math.min(1,dt*10)*.9).toFixed(2)+'"/>'}
   // droplets: streaks while flying, splats where they land
   for(var d=0;d<ND;d++){var q3=DR[d],dt3=t-q3.te;if(dt3<0)continue;var ps3=pose(q3.te),o3=W(ps3,MOUTH),a3=(ps3.r-90)*Math.PI/180+q3.sp,sv=q3.v*(1-.4*(q3.te-POP)),fl3=fly(o3,P(Math.cos(a3)*sv,Math.sin(a3)*sv),G,-1,dt3);
    if(!fl3.landed){if(dt3<2.2){var vv=fl3.v,vl=Math.hypot(vv.x,vv.y)||1,ln3=Math.min(22,vl*.025);sp+='<path d="M'+f1(fl3.p.x)+','+f1(fl3.p.y)+' l'+f1(-vv.x/vl*ln3)+','+f1(-vv.y/vl*ln3)+'" stroke="'+q3.c+'" stroke-width="'+f1(q3.sz)+'" stroke-linecap="round"/>'}}
    else{var ag=Math.min(1,(dt3-fl3.tl)*8);if(fl3.p.x>-300&&fl3.p.x<285)ms+='<ellipse cx="'+f1(fl3.p.x)+'" cy="-1" rx="'+f1(q3.sz*(.8+1.4*ag))+'" ry="'+f1(q3.sz*.45)+'" fill="'+q3.c+'" opacity="'+(clear*.75).toFixed(2)+'"/>'}}
   // pop flash at the mouth
   if(t<POP+.35){var bo=1-seg(t,POP+.12,POP+.35),br=16+seg(t,POP,POP+.2)*26;for(var n2=0;n2<10;n2++){var a4=n2/10*Math.PI*2;fx2+='<path stroke="'+(n2%2?'#FFE3A3':'#E86A4A')+'" stroke-width="3.5" opacity="'+bo.toFixed(2)+'" filter="url(#z4gl)" d="M'+f1(mo.x+Math.cos(a4)*br)+','+f1(mo.y+Math.sin(a4)*br)+' l'+f1(Math.cos(a4)*14)+','+f1(Math.sin(a4)*14)+'"/>'}}
   // startle jolt lines around the head
   if(t<POP+.5){var jo2=1-seg(t,POP+.25,POP+.5);for(var n3=0;n3<5;n3++){var a5=-Math.PI*(.1+n3*.2);fx2+='<path stroke="#FFE3A3" stroke-width="3" opacity="'+jo2.toFixed(2)+'" d="M'+f1(F.hd.x+Math.cos(a5)*30)+','+f1(F.hd.y+Math.sin(a5)*30)+' l'+f1(Math.cos(a5)*11)+','+f1(Math.sin(a5)*11)+'"/>'}}
   // the tiny cue bubble gets hit
   if(t>=8.0&&t<8.35){var hb=1-seg(t,8.12,8.35);for(var n4=0;n4<7;n4++){var a6=n4/7*Math.PI*2+.3;fx2+='<path stroke="#E86A4A" stroke-width="3" opacity="'+hb.toFixed(2)+'" d="M'+f1(FCUE.x+Math.cos(a6)*16)+','+f1(FCUE.y+Math.sin(a6)*12)+' l'+f1(Math.cos(a6)*12)+','+f1(Math.sin(a6)*12)+'"/>'}}
   // drips from the bottom of the bottle into a puddle
   var pud=0;for(var dd=0;dd<DRIP.length;dd++){var dt4=t-DRIP[dd];if(dt4<0)continue;var o4=W(pose(DRIP[dd]),P(14,-2)),fl4=fly(o4,P(0,0),G,-1,dt4);
    if(!fl4.landed)fx2+='<path d="M'+f1(fl4.p.x)+','+f1(fl4.p.y-5)+' q3,5 0,7 q-3,-2 0,-7" fill="#E86A4A" stroke="#E86A4A" stroke-width="2"/>';else pud++}
   var pw=seg(t,8.4,9.4);ms+='<ellipse cx="'+f1(B0.x+10)+'" cy="-1" rx="'+f1(pw*44+pud*5)+'" ry="'+f1(pw*4+pud*.4)+'" fill="#c4502f" opacity="'+(clear*.7).toFixed(2)+'"/>';
   // cap flying off
   var cf=$('Hcapf'),dc=t-POP,c0=W(pp,CAPC),cv=P(Math.cos(ax)*760+40,Math.sin(ax)*760),cpp=P(c0.x+cv.x*dc,c0.y+cv.y*dc+.5*G*dc*dc);
   cf.setAttribute('opacity',dc<.7&&cpp.y>-440?1:0);cf.setAttribute('transform','translate('+f1(cpp.x)+' '+f1(cpp.y)+') rotate('+f1(pp.r+dc*900)+')')}
  else $('Hcapf').setAttribute('opacity',0);
  // hiss right before the burst
  if(t>=TOUCH1&&t<POP){var hs=seg(t,TOUCH1,TURN1),cc=W(ps,P(0,-124));for(var n5=-1;n5<=1;n5+=2)fx2+='<path stroke="#FFE3A3" stroke-width="2.4" opacity="'+(hs*.8).toFixed(2)+'" d="M'+f1(cc.x+n5*16)+','+f1(cc.y-4)+' q'+(n5*6)+',-4 '+(n5*10)+',-12"/>'}
  // pressure meter next to the bottle: one more step with every shake
  var pmo=t<POP?1:(t<RS0+.2?Math.max(0,1-seg(t,POP+.05,POP+.35)):seg(t,RS0+.4,RS1));$('Hpm').setAttribute('opacity',pmo.toFixed(2));
  var cols=['#F5C26B','#F2A55E','#EE8A54','#E86A4A','#E86A4A'];
  for(var k2=0;k2<5;k2++){var fk=t<POP?Math.max(0,Math.min(1,p*5-k2)):(t<RS0?1:0),blink=(t<POP&&k2===4&&fk>=1)?.55+.45*Math.abs(Math.sin(t*10)):1;var pe=$('Hpp'+k2);pe.setAttribute('fill',fk>.5?cols[k2]:'#1D2B25');pe.setAttribute('opacity',(fk>.5?blink:1).toFixed(2));pe.setAttribute('filter',fk>.5?'url(#z4gl)':'none')}
  $('Hspr').innerHTML=sp;$('Hfx').innerHTML=fx2;$('Hmess').innerHTML=ms;
 });
})();

/* ===== E: awake in bed at night, thoughts racing ===== */
(function(){
 var DUR=13;
 function kf(L,t){for(var i=0;i<L.length-1;i++)if(t<L[i+1][0])return {i:i,w:seg(t,L[i][0],L[i+1][0])};return {i:L.length-2,w:1}}
 function add(a,b){return P(a.x+b.x,a.y+b.y)}
 function f1(n){return n.toFixed(1)}
 function pop(x){x=Math.max(0,Math.min(1,x));var c=1.70158;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)}
 // body keys: t, lean, knees-up, on-side
 var BK=[[0,86,0,0],[3.6,86,0,0],[4.1,80,1,1],[4.8,80,1,1],[5.3,86,0,0],[9.5,86,0,0],[9.9,82,.6,.4],[10.4,85,0,0],[10.9,80,1,1],[11.6,80,1,1],[12.2,86,0,0],[13,86,0,0]];
 // near arm keys: R rest on chest, C hand under cheek, F arm over forehead
 var NK=[[0,'R'],[3.6,'R'],[4.1,'C'],[4.8,'C'],[5.3,'R'],[5.8,'F'],[9,'F'],[9.5,'R'],[10.6,'R'],[10.9,'C'],[11.6,'C'],[12.2,'R'],[13,'R']];
 var TXT=[['די, נמאס לי מעצמי.'],['כל דבר קטן','משפיע עליי ככה.'],['מה נסגר איתי?'],['למה אמרתי','את זה?'],['בא לי קצת שקט.']],NB=TXT.length,LIFE=2.9,GAP=DUR/NB,
  SA=P(-60,-352),SB=P(126,-290),SPOT=[SA,SB,SA,SB,SA];
 var CLK=[[0,72],[3.25,150],[6.5,227],[9.75,295]];
 function hm(m){m=Math.round(m);var h=Math.floor(m/60),mm=m%60;return (h<10?'0':'')+h+':'+(mm<10?'0':'')+mm}
 var bub='';for(var i=0;i<NB;i++){var nl=TXT[i].length,bh=nl*28+18,tl='';for(var l=0;l<nl;l++)tl+='<text text-anchor="middle" direction="rtl" font-family="Heebo,Arial" font-weight="800" font-size="24" fill="#121B17" style="direction:rtl;unicode-bidi:embed" x="0" y="'+(8-(nl-1)*14+l*28)+'">&#8207;'+TXT[i][l]+'&#8207;</text>';
  bub+='<g id="Eb'+i+'" opacity="0"><path id="Ebt'+i+'" fill="#F5C26B"/><rect id="Ebr'+i+'" y="'+(-bh/2)+'" height="'+bh+'" rx="16" fill="#F5C26B" filter="url(#z4gl)"/><g id="Ebx'+i+'">'+tl+'</g></g>'}
 setup('z4E','<ellipse cx="-40" cy="-150" rx="240" ry="150" fill="url(#z4pool)" opacity=".55"/>'+
  '<path d="M-286,-292 L-190,-292 L-40,-120 L-230,-120 Z" fill="url(#z4cold)" opacity=".12"/>'+
  '<g><rect x="-286" y="-380" width="96" height="88" rx="6" fill="#0d0a14" stroke="'+FURN+'" stroke-width="6"/><circle cx="-256" cy="-352" r="14" fill="#FFE3A3" opacity=".9" filter="url(#z4gl)"/><circle cx="-249" cy="-357" r="12" fill="#0d0a14"/>'+
  '<g fill="#FFE3A3"><circle cx="-212" cy="-362" r="1.6"/><circle cx="-205" cy="-312" r="1.3"/><circle cx="-270" cy="-308" r="1.2"/></g>'+
  '<path d="M-238,-380 L-238,-292 M-286,-336 L-190,-336" stroke="'+FURN+'" stroke-width="4"/></g>'+
  '<g id="Escn" transform="translate(-40 0) scale(1.25)"><g stroke="#7a5a2a" stroke-width="5" stroke-linejoin="round"><path d="M92,-40 L92,-170 Q92,-186 108,-186 Q124,-186 124,-170 L124,-40 Z" fill="#202F29"/>'+
  '<path d="M-214,-40 L-214,-120 Q-214,-132 -202,-132 Q-190,-132 -190,-120 L-190,-40 Z" fill="#202F29"/>'+
  '<rect x="-196" y="-98" width="292" height="34" rx="10" fill="#1D2B25"/><rect x="-206" y="-66" width="322" height="24" rx="6" fill="#1A2822"/></g>'+
  '<path d="M-196,-42 L-199,0 M108,-42 L111,0" stroke="'+FURN+'" stroke-width="8" stroke-linecap="round"/>'+
  '<ellipse cx="50" cy="-106" rx="38" ry="13" fill="#253730" stroke="'+FURN+'" stroke-width="4"/>'+
  // bedside table + digital clock
  '<path d="M142,-82 L142,0 M222,-82 L222,0" stroke="'+FURN+'" stroke-width="7" stroke-linecap="round"/><rect x="132" y="-90" width="100" height="10" rx="4" fill="#1A2822" stroke="'+FURN+'" stroke-width="5"/>'+
  '<g id="Efig">'+figMarkup('E')+'</g>'+
  '<path id="Eblk" fill="#253730" stroke="#7a5a2a" stroke-width="5" stroke-linejoin="round"/><path id="Efold" fill="none" stroke="#7a5a2a" stroke-width="3" stroke-linecap="round"/>'+
  '<path id="Etear" fill="#9fd6ff" opacity="0" filter="url(#z4gl)"/></g>'+
  cloudMarkup('Ec')+bub+floor(),DUR,function(svg,t,now,st){
  var $=function(n){return svg.querySelector('#'+n)};
  var qb=kf(BK,t),A=BK[qb.i],B=BK[qb.i+1],w=qb.w;
  var lean=lerp(A[1],B[1],w)+Math.sin(t*1.3)*.6,ku=lerp(A[2],B[2],w),sd=lerp(A[3],B[3],w);
  var look=seg(t,2.2,2.6)*(1-seg(t,3.1,3.5))+seg(t,7.2,7.5)*(1-seg(t,8.4,8.8))*.5;
  var H=P(-60,-110-3*sd),r=lean*Math.PI/180,dv=P(Math.sin(r),-Math.cos(r)),S=P(H.x+dv.x*66,H.y+dv.y*66),S2=P(S.x-4,S.y+2);
  var hx=-3*sd,hy=2*sd,hd=P(H.x+dv.x*97+hx,H.y+dv.y*97+hy);
  var eye=mix(mix(P(2,-9),P(-5,-8),look),P(-9,-3),sd),mo=mix(mix(P(-10,-3),P(-13,1),look),P(-12,8),sd);
  var NT={R:[P(S.x-56,S.y+12),P(S.x-12,S.y-8)],C:[P(S.x-14,S.y+30),P(hd.x-8,hd.y+16)],F:[P(S.x-6,S.y-52),P(hd.x+6,hd.y-25)]};
  var qn=kf(NK,t),n0=NT[NK[qn.i][1]],n1=NT[NK[qn.i+1][1]],eN=mix(n0[0],n1[0],qn.w),hN=mix(n0[1],n1[1],qn.w);
  var eF=P(S2.x-50,S2.y+16),hF=P(S2.x-6,S2.y-2);
  var face=((t+1.3)%4.3)<.13?'blink':'worried';
  var F=drawFig(svg,'E',{hip:H,lean:lean,legs:'',face:face,hx:hx,hy:hy,eye:eye,mo:mo,fd:1,
   near:hN,far:hF,eN:function(){return eN},eF:function(){return eF}});
  // blanket with knee bump
  var kx=-128,kh=46*ku;
  $('Eblk').setAttribute('d','M-192,-90 L-192,-112 Q-190,-124 -172,-124 L-160,-124 Q'+kx+','+f1(-124-kh*1.6)+' -96,-124 L-74,-124 Q-58,-124 -58,-110 L-58,-90 Z');
  $('Efold').setAttribute('d','M-176,-112 Q-160,-104 -146,-114 M-92,-114 Q-82,-106 -72,-112');
  // tear slides down from the eye
  var tw=seg(t,6.4,8.2),to=seg(t,6.3,6.5)*(1-seg(t,8,8.4)),ex=hd.x+eye.x+3,ey=hd.y+eye.y+5+tw*22;
  $('Etear').setAttribute('d','M'+f1(ex)+','+f1(ey-6)+' q6,8 0,12 q-6,-4 0,-12z');$('Etear').setAttribute('opacity',to.toFixed(2));
  // thought cloud full of chaos
  var hW=P(hd.x*1.25-40,hd.y*1.25),cs=1.12+Math.sin(t*5)*.04;drawCloud(svg,'Ec',hW,cs,now,st,-1);
  var cc=P(hW.x-95,hW.y-85);
  // Hebrew thought bubbles popping one after another
  if(!st.bw)st.bw=[];
  for(var i=0;i<NB;i++){var age=((t-(0.3+i*GAP))%DUR+DUR)%DUR,g=$('Eb'+i),bh2=TXT[i].length*28+18;
   if(age>=LIFE){g.setAttribute('opacity',0);continue}
   if(age<.4||!st.bw[i]){try{st.bw[i]=$('Ebx'+i).getBBox().width}catch(e){st.bw[i]=0}}
   var bw=(st.bw[i]||TXT[i][0].length*13)+34,sp=SPOT[i],sc=pop(age/.35),op=Math.min(1,age/.12)*(1-seg(age,LIFE-.4,LIFE));
   $('Ebr'+i).setAttribute('x',f1(-bw/2));$('Ebr'+i).setAttribute('width',f1(bw));
   var dx=cc.x-sp.x,dy=cc.y-sp.y,dl=Math.hypot(dx,dy)||1,ux=dx/dl,uy=dy/dl,bx=ux*Math.min(bw/2-14,Math.abs(dx)),by=uy>0?bh2/2-3:-bh2/2+3;
   $('Ebt'+i).setAttribute('d','M'+f1(bx-9)+','+by+' L'+f1(bx+ux*26)+','+f1(by+uy*26)+' L'+f1(bx+9)+','+by+' Z');
   g.setAttribute('opacity',op.toFixed(2));g.setAttribute('transform','translate('+sp.x+' '+f1(sp.y+Math.sin(t*2+i)*2)+') scale('+sc.toFixed(3)+')')}
 });
})();
})();
