/* איורים חדשים לדף המכירה, 15.12. אותה דמות של המצגת, סצנות חדשות לפי הטקסט של הדף. */
(function(){
var NS='http://www.w3.org/2000/svg',INK='#F5D9A6',G='#F5C26B',DK='#17100A',FR='#E08F5C',HT='#F2A06A',PI=Math.PI,sin=Math.sin,cos=Math.cos;
function el(p,n,a,txt){var e=document.createElementNS(NS,n);set(e,a);if(txt!=null)e.textContent=txt;p.appendChild(e);return e}
function set(e,a){for(var k in a)e.setAttribute(k,a[k])}
function cl(v,a,b){return v<a?a:v>b?b:v}
var EZ={io:function(u){return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2},o:function(u){return 1-Math.pow(1-u,3)},i:function(u){return u*u*u},l:function(u){return u},
b:function(u){var c=1.9;return 1+(c+1)*Math.pow(u-1,3)+c*Math.pow(u-1,2)},s:function(u){return u*u*(3-2*u)}};
function mix(a,b,u){if(typeof a==='number')return a+(b-a)*u;if(a instanceof Array)return a.map(function(v,i){return v+(b[i]-v)*u});var o={};for(var k in a)o[k]=mix(a[k],b[k],u);return o}
/* ערך לפי זמן: [[זמן, ערך, תנועה], ...] */
function K(t,ks){if(t<=ks[0][0])return ks[0][1];for(var i=1;i<ks.length;i++)if(t<ks[i][0]){var a=ks[i-1],b=ks[i];return mix(a[1],b[1],(EZ[b[2]]||EZ.io)((t-a[0])/(b[0]-a[0])))}return ks[ks.length-1][1]}
var FACE={calm:{},happy:{mc:1,ev:1},joy:{mc:1,mo:.8,ev:1},sad:{br:1,mc:-.9,gy:.5},worried:{br:.95,mc:-.5},scared:{br:1,mc:-.1,mo:.6,eo:1.7},neutral:{mc:0},flat:{mc:-.12,br:.25},
angry:{br:-1,mc:-.7},relieved:{ev:-1,mc:.7},fake:{br:.75,mc:1.1,mo:.55},firm:{br:-.7,mc:.1},curious:{br:.3,mc:.1,eo:1.15}};
var BASE={x:0,up:0,hy:108,ln:0,hd:0,rot:0,f:0,w:0,h1:[-27,112],h2:[27,112],e1:.9,e2:-.9,f1:[-22,0],f2:[22,0],k1:-.5,k2:-.5,br:0,mc:.5,mo:0,eo:1,ev:0,gy:0,pa:0};
function P(){var o={},k;for(k in BASE)o[k]=BASE[k];for(var i=0;i<arguments.length;i++){var a=arguments[i];if(typeof a==='string')a=FACE[a];for(k in a)o[k]=a[k]}return o}
function ik(ax,ay,bx,by,l1,l2,e){var dx=bx-ax,dy=by-ay,d=Math.sqrt(dx*dx+dy*dy)||.01,m=l1+l2-.5;if(d>m){bx=ax+dx*m/d;by=ay+dy*m/d;dx=bx-ax;dy=by-ay;d=m}
var a=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-a*a))*e;return[ax+dx*a/d-dy*h/d,ay+dy*a/d+dx*h/d,bx,by]}
function n1(v){return Math.round(v*10)/10}
function pl(a){for(var s='M',i=0;i<a.length;i+=2)s+=(i?'L':'')+n1(a[i])+','+n1(a[i+1]);return s}
function Fig(par,o){o=o||{};var c=this.c=o.c||INK;this.s=o.s||1;this.fl=o.fl;this.sd=o.sd||0;
var g=this.g=el(par,'g',{'stroke-linecap':'round','stroke-linejoin':'round',fill:'none',stroke:c});
this.au=[el(g,'path',{'stroke-width':30,opacity:.06}),el(g,'path',{'stroke-width':18,opacity:.13})];
this.hg=el(g,'circle',{r:44,fill:c,stroke:'none',opacity:.1});
this.b=el(g,'path',{'stroke-width':7});this.a1=el(g,'path',{'stroke-width':7});
var h=this.h=el(g,'g',{});el(h,'circle',{r:35,fill:DK,'stroke-width':6.5});
this.ey=[0,1].map(function(){return{r:el(h,'circle',{r:8,'stroke-width':3.4}),d:el(h,'ellipse',{rx:4.7,ry:4.7,fill:c,stroke:'none'}),a:el(h,'path',{'stroke-width':4.6}),b:el(h,'path',{'stroke-width':4.4})}});
this.m=el(h,'path',{'stroke-width':4.6});this.top=el(h,'g',{});
this.pr=el(g,'g',{});this.a2=el(g,'path',{'stroke-width':7});this.fr=el(g,'g',{});
if(o.lab){this.lb=el(par,'text',{'text-anchor':'middle',fill:c,'font-family':'Heebo,sans-serif','font-weight':800,'font-size':o.ls||27},o.lab)}}
Fig.prototype.draw=function(p,t){var s=this.s,fl=this.fl,q=t+this.sd,br=sin(q*2.1),ln=(p.ln+sin(q*.9)*.7)*PI/180,hx=0,hy=-p.hy-p.up,
nx=hx+sin(ln)*122,ny=hy-cos(ln)*122-br*1.2,sx=hx+sin(ln)*94,sy=hy-cos(ln)*94-br*1.6,f1=p.f1,f2=p.f2,h1=p.h1,h2=p.h2;
if(p.w>0){var S=36,gait=function(u){u=((u%1)+1)%1;return u<.5?[S*(1-4*u),0]:[-S*cos((u-.5)*2*PI),-15*sin((u-.5)*2*PI)]},d=p.x<(this.px==null?p.x:this.px)?-1:p.x>(this.px==null?p.x:this.px)?1:(this.dr||1);this.dr=d;
var ph=d*p.x/s/(4*S),a=gait(ph),b=gait(ph+.5);f1=mix(f1,[a[0]*d,a[1]],p.w);f2=mix(f2,[b[0]*d,b[1]],p.w);hy+=p.w*(2+3*cos(ph*4*PI));
if(!p.H1&&!p.n1)h1=mix(h1,[-a[0]*d*.95,108-Math.abs(a[0])*.12],p.w);if(!p.H2&&!p.n2)h2=mix(h2,[-b[0]*d*.95,108-Math.abs(b[0])*.12],p.w)}
this.px=p.x;
var W1=p.H1?[(p.H1[0]-p.x)/s,(p.H1[1]-fl)/s]:[sx+h1[0],sy+h1[1]],W2=p.H2?[(p.H2[0]-p.x)/s,(p.H2[1]-fl)/s]:[sx+h2[0],sy+h2[1]],
A=ik(sx,sy,W1[0],W1[1],62,60,p.e1),B=ik(sx,sy,W2[0],W2[1],62,60,p.e2),L=ik(hx,hy,f1[0],f1[1],58,58,p.k1),R=ik(hx,hy,f2[0],f2[1],58,58,p.k2);
var body=pl([L[2],L[3],L[0],L[1],hx,hy,R[0],R[1],R[2],R[3]])+pl([hx,hy,nx,ny]),a1=pl([sx,sy,A[0],A[1],A[2],A[3]]),a2=pl([sx,sy,B[0],B[1],B[2],B[3]]);
this.b.setAttribute('d',body);this.a1.setAttribute('d',a1);this.a2.setAttribute('d',a2);this.au[0].setAttribute('d',body+a1+a2);this.au[1].setAttribute('d',body+a1+a2);
var ha=ln*180/PI*.6+p.hd+sin(q*1.1)*1.2,hr=ha*PI/180,cx=nx+sin(hr)*33,cy=ny-cos(hr)*33;
set(this.h,{transform:'translate('+n1(cx)+' '+n1(cy)+') rotate('+n1(ha)+')'});set(this.hg,{cx:n1(cx),cy:n1(cy)});
var ox=p.f*10,oy=p.gy*5,bl=((q*.37)%1)>.965?.1:1,ring=cl((p.eo-1.2)/.3,0,1),arc=cl(Math.abs(p.ev)*2-.6,0,1);
for(var i=0;i<2;i++){var e=this.ey[i],m=i?1:-1,x=ox+m*(12-Math.abs(p.f)*1.5),y=-4+oy;
set(e.d,{cx:n1(x+p.f*2*ring),cy:n1(y),ry:n1(4.7*Math.min(p.eo,1.15)*bl*(1-ring*.35)),rx:n1(4.7*(1-ring*.35)),opacity:1-arc});set(e.r,{cx:n1(x),cy:n1(y),opacity:ring*(1-arc)});
set(e.a,{d:'M'+n1(x-7)+','+n1(y+(p.ev>0?1:-1))+'q7,'+n1(-9*p.ev)+' 14,0',opacity:arc});
var bw=p.br,by=y-13-Math.abs(bw)*1.5;set(e.b,{d:pl([x-m*7,by-(bw>0?4.5:-4.5)*Math.abs(bw),x+m*8,by+(bw>0?3:-3.5)*Math.abs(bw)]),opacity:cl(Math.abs(bw)*2.2-.3,0,1)})}
var my=15+oy*.8-(p.mc>0?2:0),mw=12-p.mo*1.5,q1=p.mc*9;
this.m.setAttribute('d',p.mo>.06?'M'+n1(ox-mw)+','+my+'Q'+n1(ox)+','+n1(my+q1*.3-p.mo*(p.mc>.3?0:8))+' '+n1(ox+mw)+','+my+'Q'+n1(ox)+','+n1(my+Math.max(q1,0)+p.mo*17)+' '+n1(ox-mw)+','+my+'Z':'M'+n1(ox-mw)+','+n1(my-q1*.25)+'Q'+n1(ox)+','+n1(my+q1)+' '+n1(ox+mw)+','+n1(my-q1*.25));
this.m.setAttribute('fill',p.mo>.3&&p.mc>.3?this.c:'none');
var o=p.o==null?1:p.o;set(this.g,{transform:'translate('+n1(p.x)+' '+n1(fl+(p.dy||0))+') rotate('+n1(p.rot)+') scale('+s+')',opacity:n1(o*100)/100});
if(this.lb)set(this.lb,{x:n1(p.x+cx*s),y:n1(fl+(cy-56)*s),opacity:n1(o*100)/100});
this.H1=[A[2],A[3]];this.H2=[B[2],B[3]];this.sh=[sx,sy];this.hip=[hx,hy];this.hc=[cx,cy];
var my2=this;this.w1=[p.x+A[2]*s,fl+A[3]*s];this.w2=[p.x+B[2]*s,fl+B[3]*s];return my2};
/* ---------- חפצים ---------- */
var ST={stroke:G,'stroke-width':4,fill:'#1E150C','stroke-linejoin':'round','stroke-linecap':'round'};
function obj(p,n,a){var o={},k;for(k in ST)o[k]=ST[k];for(k in a)o[k]=a[k];return el(p,n,o)}
function phone(p){var g=el(p,'g',{});g.gl=el(g,'circle',{r:46,fill:'url(#ilG)',stroke:'none'});obj(g,'rect',{x:-14,y:-25,width:28,height:50,rx:7,'stroke-width':4,stroke:INK});g.sc=el(g,'rect',{x:-9,y:-19,width:18,height:38,rx:3,fill:'#FFE3A3',stroke:'none'});return g}
function at(g,x,y,r,s,o){g.setAttribute('transform','translate('+n1(x)+' '+n1(y)+')'+(r?' rotate('+n1(r)+')':'')+(s!=null&&s!==1?' scale('+Math.max(.001,Math.round(s*1000)/1000)+')':''));if(o!=null)g.setAttribute('opacity',Math.round(cl(o,0,1)*100)/100)}
function lit(ph,v){ph.sc.setAttribute('opacity',.12+.8*v);ph.gl.setAttribute('opacity',v)}
function heart(p){var g=el(p,'g',{});el(g,'circle',{r:34,fill:'url(#ilH)',stroke:'none'});el(g,'path',{d:'M0,16C-22,1 -17,-15 -7,-14C-2,-13 0,-8 0,-6C0,-8 2,-13 7,-14C17,-15 22,1 0,16Z',fill:HT,stroke:'none'});return g}
function beat(t,r){var u=(t*r)%1;return 1+.28*Math.exp(-u*7)+.16*Math.exp(-Math.abs(u-.28)*16)}
function bag(p){var g=el(p,'g',{});g.st=el(g,'path',{stroke:G,'stroke-width':4,fill:'none'});g.b=el(g,'g',{});obj(g.b,'path',{d:'M-27,0H27L31,42Q31,48 25,48H-25Q-31,48 -31,42Z'});obj(g.b,'path',{d:'M-27,0Q0,24 27,0',fill:'none'});el(g.b,'circle',{cx:0,cy:13,r:3.6,fill:G,stroke:'none'});return g}
function clock(p,x,y,r){var g=el(p,'g',{transform:'translate('+x+' '+y+')'});el(g,'circle',{r:r*1.7,fill:'url(#ilG)',opacity:.55});obj(g,'circle',{r:r});for(var i=0;i<12;i++)el(g,'path',{d:'M0,'+(-r+7)+'v'+(i%3?3:6),stroke:G,'stroke-width':i%3?2:3.4,'stroke-linecap':'round',transform:'rotate('+i*30+')'});
g.h=el(g,'path',{d:'M0,0V'+(-r*.48),stroke:'#FFE9BE','stroke-width':5.5,'stroke-linecap':'round'});g.m=el(g,'path',{d:'M0,0V'+(-r*.74),stroke:'#FFE9BE','stroke-width':3.8,'stroke-linecap':'round'});el(g,'circle',{r:4,fill:'#FFE9BE'});
g.set=function(h){g.h.setAttribute('transform','rotate('+n1(h*30)+')');g.m.setAttribute('transform','rotate('+n1((h%1)*360)+')')};return g}
function floor(s,y,w,x){el(s,'ellipse',{cx:x||w/2,cy:y+3,rx:w*.46,ry:24,fill:'url(#ilF)'});el(s,'path',{d:'M'+((x||w/2)-w*.47)+','+(y+3.5)+'h'+w*.94,stroke:'url(#ilL)','stroke-width':3})}
function sweat(p){return el(p,'path',{d:'M0,-9q-7,11 0,15q7,-4 0,-15Z',fill:'#FFE9BE',stroke:'none'})}
function bub(p,w,h,dash){var g=el(p,'g',{});g.r=obj(g,'rect',{x:-w/2,y:-h/2,width:w,height:h,rx:Math.min(20,h/2),fill:'#2E2114'});if(dash)g.r.setAttribute('stroke-dasharray','7 8');return g}
function ln(p,x,y,w,o){return el(p,'path',{d:'M'+x+','+y+'h'+w,stroke:'#F3E1C3','stroke-width':5,'stroke-linecap':'round',opacity:o||.75})}
var S={};
/* 1. הולכת לדלת, והמנהל קורא לה */
S.office={vb:[640,404,-12],d:9,w:[[0,1.3,'l'],[2.2,4.1,'l'],[6.8,9,'l']],key:5.6,init:function(s){var F=366;
this.lg=el(s,'path',{d:'M66,'+F+'L66,112L154,112L154,'+F+'L330,'+(F+22)+'L40,'+(F+22)+'Z',fill:'url(#ilD)'});obj(s,'path',{d:'M58,'+F+'V104H162V'+F,fill:'none','stroke-width':6});this.in=el(s,'rect',{x:64,y:110,width:92,height:F-110,fill:'#F7C873'});
this.dr=obj(s,'path',{fill:'#2B1D10'});this.kn=el(s,'circle',{r:5.5,fill:'#FFE9BE'});
this.ck=clock(s,384,34,35);this.ck.set(17+55/60);floor(s,F,640);
this.b=new Fig(s,{fl:F,s:.98,sd:2,c:'#D9B98A'});this.tie=el(this.b.fr,'path',{fill:G,stroke:'none'});
this.ar=[0,1,2].map(function(i){return el(s,'path',{stroke:G,'stroke-width':4.5,fill:'none','stroke-linecap':'round',d:'M0,'+(-11-i*8)+'q'+(-9-i*4)+','+(11+i*8)+' 0,'+(22+i*16)})});
this.a=new Fig(s,{fl:F,s:.98});this.bg=bag(this.a.fr);this.sw=sweat(this.a.fr)},
draw:function(t){var F=366,
op=K(t,[[2.5,0],[3.5,.62,'io'],[4.4,.62],[5.3,.04,'io']]),w=92*(1-op*.62),dx=op*-4;
this.dr.setAttribute('d','M64,110L'+(64+w)+','+(110+op*20)+'V'+(F+op*10)+'L64,'+F+'Z');set(this.kn,{cx:64+w-13,cy:246});set(this.in,{opacity:op*1.1});set(this.lg,{opacity:op});
var x=K(t,[[0,560],[2.5,214,'s'],[4.1,214],[4.7,244,'o'],[9,244]]),wk=K(t,[[0,1],[2.1,1],[2.5,0]]);
var turn=K(t,[[4.15,-1],[4.75,1,'io']]);
var fc=K(t,[[0,P('happy')],[3.9,P('happy')],[4.15,P('scared'),'o'],[5.4,P('scared')],[6.1,P('worried')],[9,P('worried')]]);
var p=P({});for(var k in fc)p[k]=fc[k];p.x=x;p.w=wk;p.f=turn;p.n2=1;p.up=K(t,[[3.95,0],[4.12,13,'o'],[4.32,0,'i']]);
p.ln=K(t,[[0,-5],[2.3,-5],[2.8,-3],[4.1,-3],[4.3,5,'o'],[5.2,1],[9,1]]);p.hd=K(t,[[4,0],[4.4,5],[6,-3]]);
p.h1=K(t,[[2.2,[-27,110]],[2.75,[-76,74],'o'],[3.5,[-104,64]],[4.0,[-104,64]],[4.35,[-44,72],'o'],[5.4,[-27,108]]]);p.n1=t>2.1;
p.h2=K(t,[[0,[18,46]],[9,[18,46]]]);p.e2=-1;
this.a.draw(p,t);var a=this.a,b=this.bg,bx=a.sh[0]+16,by=a.hip[1]-14,sg=wk*sin(x/23)*5+K(t,[[3.95,0],[4.2,9,'o'],[4.6,-5],[5,0]]);at(b.b,bx+sg,by);b.st.setAttribute('d','M'+n1(a.sh[0]-6)+','+n1(a.sh[1]-3)+'L'+n1(bx+sg-20)+','+n1(by+2)+'M'+n1(a.sh[0]-2)+','+n1(a.sh[1]-3)+'L'+n1(bx+sg+22)+','+n1(by+2));
var su=((t-5)%1.5)/1.5;at(this.sw,a.hc[0]-40,a.hc[1]-22+su*34,0,1,t>5&&t<8.9?sin(su*PI):0);
var B=P('happy',{x:K(t,[[3.1,740],[4.6,520,'o']]),f:-1,w:K(t,[[3.1,1],[4.2,1],[4.6,0]]),n1:1,h1:K(t,[[3.6,[-40,80]],[4.1,[-64,-52],'b'],[9,[-64,-52]]]),e1:-.8,ln:-3});B.mo=t>4&&t<7.2?.25+.3*Math.abs(sin(t*9)):0;B.h1=[B.h1[0]+(t>4?sin(t*7)*20:0),B.h1[1]];B.br=0;
this.b.draw(B,t);var q=this.b,h=q.sh;this.tie.setAttribute('d',pl([h[0]-5,h[1]-6,h[0]+5,h[1]-6,h[0]+8,h[1]+44,h[0],h[1]+56,h[0]-8,h[1]+44])+'Z');
this.ar.forEach(function(e,i){var u=((t*1.1-i*.16)%1+1)%1;at(e,B.x-58-i*13-(1-u)*-4,F-256,0,1,t>4.1&&t<7.4?sin(u*PI)*.95:0)})}};
/* 2. "כן, בטח, אין בעיה" */
S.yes={vb:[640,392],d:9,w:[[0,.5,'l'],[1.6,2.1,'l'],[3.2,5.5,'l'],[6.4,9,'l']],key:6.9,init:function(s){var F=366;floor(s,F,640);this.b=new Fig(s,{fl:F,s:.98,sd:2,c:'#D9B98A'});this.tie=el(this.b.fr,'path',{fill:G,stroke:'none'});
this.bg=bag(s);this.a=new Fig(s,{fl:F,s:.98});this.du=[0,1,2,3].map(function(){return el(s,'circle',{r:5,fill:G})})},
draw:function(t){var F=366,nod=t<2.9?Math.max(0,sin(t*8.5))*K(t,[[0,0],[.4,1],[1.9,1],[2.2,0]]):0;
var fc=K(t,[[0,P('fake')],[4.5,P('fake')],[5.1,P('flat')],[6.1,P('flat')],[6.9,P('sad')],[9,P('sad')]]),p=P({}),k;for(k in fc)p[k]=fc[k];
p.x=218;p.f=K(t,[[5.2,1],[5.9,-.1],[9,-.1]]);p.hd=nod*13+K(t,[[5.8,0],[7,12]]);p.gy+=nod*.8;p.ln=nod*2.5+K(t,[[5,0],[5.8,-2],[7.2,7]]);p.hy=K(t,[[5,108],[7.2,99]]);
var up=K(t,[[.2,0],[.75,1,'b'],[4.6,1],[5.5,0]]);p.h2=mix([27,112],[82,46],up);p.e2=mix(-.9,.9,cl(up,0,1));p.h1=K(t,[[0,[-16,44]],[5.4,[-16,44]],[6.1,[-27,112]]]);p.e1=1;
if(up>.9)p.h2=[82+sin(t*5)*3,46+sin(t*8)*4];this.a.draw(p,t);var a=this.a;
/* התיק מחליק מהכתף ונופל */
var fx=218+(a.sh[0]-17)*.98,fy=F+(a.hip[1]-14)*.98,fall=K(t,[[5.6,0],[6.15,1,'i']]),bo=t>6.15&&t<6.6?sin((t-6.15)/.45*PI)*12:0,bx=fx-fall*58,by=mix(fy,F-47,fall)-bo,b=this.bg;at(b.b,bx,by,fall*-5);
var hx=218+a.sh[0]*.98,hy=F+a.sh[1]*.98;b.st.setAttribute('d',fall<.05?'M'+n1(hx)+','+n1(hy)+'L'+n1(bx-20)+','+n1(by+2)+'M'+n1(hx+2)+','+n1(hy)+'L'+n1(bx+22)+','+n1(by+2):'M'+n1(bx-20)+','+n1(by+2)+'Q'+n1(bx-6)+','+n1(by-60+46*fall)+' '+n1(bx+22)+','+n1(by+2));
this.du.forEach(function(e,i){var u=cl((t-6.15)/.7,0,1);set(e,{cx:n1(bx+(i<2?-1:1)*(30+u*(18+i%2*18))),cy:n1(F-3-sin(u*PI)*(8+i%2*9)),opacity:t>6.15?(1-u)*.8:0})});
var B=P('happy',{x:K(t,[[0,430],[3,430],[5.4,740,'i']]),f:K(t,[[2.7,-1],[3.2,1]]),w:K(t,[[2.7,0],[3,1]]),h1:K(t,[[0,[-27,112]],[1.5,[-27,112]],[1.9,[-62,10],'b'],[2.6,[-62,10]],[3,[-27,112]]]),e1:-.6});this.b.draw(B,t);var h=this.b.sh;this.tie.setAttribute('d',pl([h[0]-5,h[1]-6,h[0]+5,h[1]-6,h[0]+8,h[1]+44,h[0],h[1]+56,h[0]-8,h[1]+44])+'Z')}};
/* 3. הרגש מנהל אותי: הפחד מושך לטלפון, האשמה דוחפת לשולחן */
function aura(f,t){f.au[0].setAttribute('stroke-width',n1(44+10*sin(t*3.1)));f.au[0].setAttribute('opacity',.1);f.au[1].setAttribute('stroke-width',n1(24+5*sin(t*4.3+1)));f.au[1].setAttribute('opacity',.2)}
S.lead={vb:[640,430],d:12,w:[[0,.35,'l'],[4.1,5.98,'l'],[4.101,6.3,'l'],[8.3,12,'l']],key:3,init:function(s){var F=404;floor(s,F,640);
var g=this.bp=el(s,'g',{});el(g,'circle',{cx:92,cy:276,r:150,fill:'url(#ilG)'});obj(g,'rect',{x:34,y:164,width:116,height:226,rx:20,'stroke-width':5,stroke:INK});el(g,'rect',{x:46,y:180,width:92,height:192,rx:8,fill:'#FFE3A3',opacity:.16});
this.ms=[[60,204,52],[76,238,52],[60,272,40]].map(function(a){return obj(g,'rect',{x:a[0],y:a[1],width:a[2],height:24,rx:10,'stroke-width':3,fill:'#3A2A18'})});
g=this.dk=el(s,'g',{});obj(g,'path',{d:'M30,300H186M46,300V'+F+'M170,300V'+F,'stroke-width':6});obj(g,'path',{d:'M70,292V226Q70,220 76,220H146Q152,220 152,226V292Z'});el(g,'rect',{x:79,y:229,width:64,height:52,rx:4,fill:'#FFE3A3',opacity:.2});[0,1,2].forEach(function(i){ln(g,88,242+i*13,[44,32,40][i],.6)});
this.f=new Fig(s,{fl:F,s:1.12,c:FR,lab:'הפחד',ls:31});this.q=new Fig(s,{fl:F,s:1.12,c:'#C99A73',lab:'האשמה',ls:31,sd:1});this.a=new Fig(s,{fl:F,s:.86});this.dr=[0,1,2,3].map(function(i){return el(s,'path',{stroke:G,'stroke-width':3.5,'stroke-linecap':'round',d:'M0,0h'+(14+i*7)})})},
draw:function(t){var F=404,one=t<6,u=one?t:t-6,o=K(u,[[0,0],[.35,1],[5.55,1],[5.95,0]]),me=this;
set(this.bp,{opacity:one?o:0});set(this.dk,{opacity:one?0:o});
var tug=u<3.6?.5+.5*sin(u*4.2):0,x,p,pw=K(u,[[0,1],[3.3,1],[3.8,0]]);
if(one){var fx=K(u,[[0,470],[3.7,212,'s'],[6,212]])-tug*7;x=K(u,[[0,610],[3.7,350,'s'],[6,350]]);
var hold=[(fx+x)/2+16,F-182+sin(u*4)*3];
this.f.draw(P('firm',{x:fx,f:K(u,[[0,-1],[4.2,-1]]),w:pw,n2:1,H2:hold,e2:1,n1:1,h1:K(u,[[0,[-50,80]],[3.7,[-50,80]],[4.2,[-84,14],'b']]),e1:-.7,ln:-11+K(u,[[3.4,0],[4,9]]),o:o,mc:-.1}),t);aura(this.f,t);
p=P(K(u,[[0,P('scared')],[3.8,P('scared')],[4.4,P('worried')]]),{x:x,f:-1,ln:K(u,[[0,19],[3.5,17],[4.1,-5]]),H1:hold,e1:-1,h2:K(u,[[0,[88,34]],[3.5,[84,40]],[4.2,[27,112]]]),e2:-.5,f1:K(u,[[0,[-58,0]],[3.5,[-56,0]],[4.1,[-22,0]]]),f2:K(u,[[0,[-26,0]],[3.5,[-24,0]],[4.1,[22,0]]]),hy:K(u,[[0,96],[3.5,96],[4.1,108]]),k1:.35,k2:.35,o:o});
this.q.draw(P({x:900,o:0}),t)}
else{x=K(u,[[0,430],[3.7,262,'s'],[6,262]])-tug*5;var gx=x+128+tug*9;
this.q.draw(P('firm',{x:gx,f:-1,w:pw,n1:1,n2:1,H1:[x-4,F-154],H2:[x+4,F-128],e1:-1,e2:-1,ln:-15+K(u,[[3.5,0],[4.1,6]]),o:o,mc:-.1}),t);aura(this.q,t);
p=P(K(u,[[0,P('worried')],[3.6,P('worried')],[4.3,P('sad')]]),{x:x,f:-1,ln:K(u,[[0,13],[3.5,12],[4.1,-4]]),h1:K(u,[[0,[-84,40]],[3.5,[-84,40]],[4.2,[-70,46]]]),h2:K(u,[[0,[-88,12]],[3.5,[-88,12]],[4.2,[-62,54]]]),e1:-.8,e2:-.8,f1:K(u,[[0,[-50,0]],[3.5,[-48,0]],[4.1,[-22,0]]]),f2:K(u,[[0,[-22,0]],[3.5,[-20,0]],[4.1,[22,0]]]),hy:K(u,[[0,98],[3.5,98],[4.1,108]]),k1:.35,k2:.35,o:o});
this.f.draw(P({x:900,o:0}),t)}
this.a.draw(p,t);
this.dr.forEach(function(e,i){var v=(u*1.7+i*.27)%1;at(e,x+8+i*12+v*34,F-5-i*3,0,1,u<3.5&&u>.3?(1-v)*.8*o:0)});
this.ms.forEach(function(e,i){e.setAttribute('opacity',one&&u>3.9+i*.3?1:.35)})}};
/* 4. הייתי מתרסקת */
S.crash={vb:[640,372],d:8,key:4.6,init:function(s){var F=346;floor(s,F,640);this.gl=el(s,'ellipse',{cx:380,cy:F,rx:190,ry:26,fill:'url(#ilG)'});this.bb=bub(s,104,58);obj(this.bb,'path',{d:'M-30,27l-22,20l2,-28',fill:'#2E2114'});el(this.bb,'rect',{x:-49,y:8,width:30,height:18.5,fill:'#2E2114'});ln(this.bb,2,0,34,.8);this.ht=heart(this.bb);at(this.ht,-24,0,0,.95);
this.a=new Fig(s,{fl:F,s:.98});this.ph=phone(s);this.du=[0,1,2,3,4,5].map(function(){return el(s,'circle',{r:8,fill:'#D9B98A'})});this.cr=[0,1,2].map(function(i){return el(s,'path',{stroke:G,'stroke-width':4.5,'stroke-linecap':'round',d:['M0,0l-13,-16','M0,-4v-22','M0,0l13,-16'][i]})})},
draw:function(t){var F=346,fc=K(t,[[0,P('happy')],[1.1,P('joy')],[1.9,P('joy')],[2.3,P('flat'),'o'],[3,P('flat')],[3.25,P('scared'),'o'],[3.75,P('sad')],[8,P('sad')]]),p=P(fc);
var r=K(t,[[3,0],[3.18,-4,'o'],[3.75,90,'i'],[3.9,84,'o'],[4.05,90,'i'],[8,90]]),dn=t>3.75;
p.x=236;p.f=K(t,[[0,.7],[2.8,.7],[3.2,0]]);p.gy=K(t,[[0,.7],[2.9,.7],[3.2,0]]);p.rot=r;p.hd=K(t,[[0,8],[1.9,6],[2.3,11],[3,11],[3.4,-6],[3.75,0]]);
p.up=K(t,[[.95,0],[1.12,9,'o'],[1.3,0,'i'],[3.5,0],[3.75,6]]);
p.h1=K(t,[[0,[30,44]],[3,[30,44]],[3.35,[-58,-44],'o'],[3.75,[-74,-20]],[4.15,[-30,102]],[8,[-30,102]]]);p.h2=K(t,[[0,[46,40]],[3,[46,40]],[3.35,[70,-40],'o'],[3.75,[50,44]],[3.95,[16,70]]]);p.e1=K(t,[[3,1],[3.3,.4]]);p.e2=K(t,[[3,-1],[3.3,-.4]]);
p.f1=K(t,[[3,[-22,0]],[3.6,[-10,-4]],[4.1,[-14,0]]]);p.f2=K(t,[[3,[22,0]],[3.5,[34,-16]],[3.8,[18,-4]]]);
p.dy=K(t,[[3.45,0],[3.75,-27,'i'],[3.9,-38,'o'],[4.05,-27,'i']]);p.x=K(t,[[3,236],[3.75,206]]);this.a.draw(p,t);
var h=this.a.w2,v=cl((t-3.1)/1.05,0,1),fl=t>3.1;at(this.ph,fl?mix(h3(this,0),588,v):h[0]+4,fl?mix(h3(this,1),F-10,v*v)-sin(v*PI)*150:h[1]-16,fl?mix(8,810,EZ.o(v)):8);if(!fl)this.lh=[h[0]+4,h[1]-16];lit(this.ph,t>.9?(t<4.2?1:.4):.25);
at(this.bb,K(t,[[.9,330],[1.3,372,'o']]),K(t,[[.9,170],[1.3,92,'b'],[8,86]])+sin(t*2)*3,0,K(t,[[.85,0],[1.3,1,'b'],[7.2,1],[7.6,.9]]),K(t,[[.85,0],[.9,1],[2.95,1],[3.12,0],[4.2,0],[4.55,1]]));at(this.ht,-24,0,0,.95*beat(t,.9));
this.du.forEach(function(e,i){var u=cl((t-3.75)/1.1,0,1);set(e,{cx:n1(250+i*56+(i-2.5)*u*16),cy:n1(F-2-sin(u*PI*.8)*(20+i%3*10)),r:n1(5+u*9),opacity:dn?(1-u)*.45:0})});
this.cr.forEach(function(e,i){at(e,545+i*13-13,F-86,28,1,t>3.8&&t<5.2?1-(t-3.8)/1.4:0)})}};
function h3(o,i){return(o.lh||[290,180])[i]}
/* 5. לשבת איתי בבית: ספה, סרטון ודף עבודה */
S.home={vb:[640,400],d:11,key:6.2,init:function(s){var F=374;el(s,'circle',{cx:566,cy:92,r:88,fill:'url(#ilG)',opacity:1});floor(s,F,640);
obj(s,'path',{d:'M590,'+(F-2)+'V98M562,'+(F-1)+'H618'});obj(s,'path',{d:'M556,100L572,48H608L624,100Z',fill:'#4A3417'});
obj(s,'path',{d:'M318,'+(F-8)+'V286Q318,270 334,270H350V220Q350,202 370,202H528Q548,202 548,220V270H556Q572,270 572,286V'+(F-8)+'Z','stroke-width':5,fill:'#22170C'});obj(s,'path',{d:'M350,300H540',fill:'none'});
obj(s,'path',{d:'M34,300H252M56,300V'+F+'M230,300V'+F,'stroke-width':6});
var g=el(s,'g',{});el(g,'circle',{cx:143,cy:218,r:150,fill:'url(#ilG)',opacity:.8});obj(g,'path',{d:'M44,296H242L228,280H58Z'});obj(g,'rect',{x:52,y:148,width:182,height:130,rx:12,'stroke-width':5,stroke:INK,fill:'#2B1D10'});
el(g,'path',{d:'M70,258h146',stroke:'#F3E1C3','stroke-width':4,opacity:.3,'stroke-linecap':'round'});this.bar=el(g,'path',{stroke:G,'stroke-width':4,'stroke-linecap':'round'});
obj(g,'path',{d:'M118,250V206Q118,194 130,194H156Q168,194 168,206V250',fill:'#3A2813','stroke-width':3});
this.l=new Fig(g,{fl:248,s:.31,sd:3});this.pz=el(g,'g',{});el(this.pz,'rect',{x:55,y:151,width:176,height:124,rx:10,fill:'#120C07',opacity:.5});el(this.pz,'circle',{cx:143,cy:212,r:24,fill:'#120C07',stroke:G,'stroke-width':4});el(this.pz,'path',{d:'M135,202v20M151,202v20',stroke:G,'stroke-width':6,'stroke-linecap':'round'});
this.a=new Fig(s,{fl:F,s:.94});this.nb=el(this.a.pr,'g',{});obj(this.nb,'path',{d:'M-34,-22H34V22H-34Z',fill:'#F3E1C3',stroke:'#B98F57','stroke-width':3});this.wr=[0,1,2].map(function(i){return el(this.nb,'path',{d:'M24,'+(-11+i*11)+'h-48',stroke:'#7A5626','stroke-width':3.6,'stroke-linecap':'round','stroke-dasharray':48})},this);this.pn=el(this.a.fr,'path',{stroke:G,'stroke-width':5})},
draw:function(t){var F=374,pa=K(t,[[3.4,0],[3.7,1],[8.9,1],[9.2,0]]),pr=t<3.5?t/3.5*.34:t<9?.34:.34+(t-9)/2*.16;set(this.pz,{opacity:pa});this.bar.setAttribute('d','M70,258h'+n1(146*pr));
var tk=pa<.5;this.l.draw(P(tk?'calm':'calm',{x:143,hy:62,f:.6,f1:[26,0],f2:[46,0],k1:-1,k2:-1,h1:tk?[38+sin(t*4)*14,30+cos(t*3)*18]:[30,60],h2:tk?[54+cos(t*3.4)*12,36+sin(t*4.4)*20]:[40,62],e1:1,e2:1,mo:tk?.2+.4*Math.abs(sin(t*8)):0}),tk?t:3.5);
var wr=t>4.3&&t<8.4,wp=cl((t-4.4)/3.7,0,.999)*3,row=Math.floor(wp),fr=wp-row;
var p=P(K(t,[[0,P('calm')],[3.5,P('calm')],[4.1,P('neutral')],[5.2,P('flat')],[7.6,P('flat')],[8.6,P('relieved')],[9.6,P('calm')]]),{x:452,hy:84,f1:[-100,0],f2:[-70,0],k1:1,k2:1,ln:K(t,[[0,-2],[3.5,-2],[4.2,-9],[8.3,-9],[9,-1]]),hd:K(t,[[0,0],[3.6,0],[4.2,-12],[8.3,-12],[9,0]]),f:-1,gy:K(t,[[3.5,0],[4.1,1],[8.4,1],[8.9,0]])});
var nx=452-58,ny=F-112;p.H1=[nx-32,ny+6];p.e1=.8;p.H2=wr?[nx+20-fr*44+sin(t*21)*2,ny-9+row*10+cos(t*26)*2]:K(t,[[3.2,[470,262]],[3.4,[nx+20,ny-20]],[4.3,[nx+20,ny-9]],[8.4,[nx-24,ny+11]],[9.2,[470,262]]]);p.e2=-1;
this.a.draw(p,t);var a=this.a;at(this.nb,(nx-452)/.94,(ny-F)/.94,-4);
this.wr.forEach(function(e,i){e.setAttribute('stroke-dashoffset',n1(48*(1-cl(t>8.4?1:t<4.4?0:wp-i,0,1))));e.setAttribute('opacity',t>10.3?0:1)});this.pn.setAttribute('d','M'+n1(a.H2[0]-3)+','+n1(a.H2[1]+6)+'l17,-25')}};
/* 6. נאום במקלחת, והשמפו שומע */
S.shower={vb:[640,430],d:10,key:2.6,init:function(s){var F=404,me=this;el(s,'circle',{cx:330,cy:190,r:210,fill:'url(#ilG)',opacity:.4});
obj(s,'path',{d:'M470,'+(F-100)+'V52Q470,24 442,24H392Q366,24 366,48',fill:'none','stroke-width':6});obj(s,'path',{d:'M330,66Q332,48 366,48Q400,48 402,66Z','stroke-width':4});
this.dp=[];for(var i=0;i<36;i++)this.dp.push(el(s,'path',{d:'M0,0v'+(13+i%4*5),stroke:'#FFE9BE','stroke-width':3,'stroke-linecap':'round'}));
obj(s,'path',{d:'M70,222H182','stroke-width':6});this.bt=el(s,'g',{});obj(this.bt,'path',{d:'M-25,0V-54Q-25,-68 -11,-68H11Q25,-68 25,-54V0Z',fill:'#4A3417',stroke:INK});obj(this.bt,'path',{d:'M-8,-68V-84H-22M-8,-84H8V-68',stroke:INK});el(this.bt,'rect',{x:-25,y:-46,width:50,height:25,fill:G,opacity:.85});el(this.bt,'path',{d:'M-9,-34q4.500,-7 9,0t9,0',stroke:DK,'stroke-width':4,fill:'none','stroke-linecap':'round'});
obj(s,'path',{d:'M146,219q-3,-17 12,-17h4q14,0 11,17Z','stroke-width':3.5});
this.a=new Fig(s,{fl:F-16,s:1.02});this.fo=[[-24,-25,15],[-8,-36,18],[13,-35,17],[27,-22,13],[2,-50,13]].map(function(a){return el(me.a.top,'circle',{cx:a[0],cy:a[1],r:a[2],fill:'#FFF3DC',stroke:'#D9B98A','stroke-width':2.5})});
obj(s,'path',{d:'M196,288H504Q512,288 511,298L500,360Q494,'+(F-8)+' 456,'+(F-8)+'H246Q206,'+(F-8)+' 200,360L189,298Q188,288 196,288Z',fill:'#241809','stroke-width':6,stroke:INK});obj(s,'path',{d:'M242,'+(F-8)+'l-10,14M458,'+(F-8)+'l10,14','stroke-width':7,stroke:INK});
this.bu=[[214,282,15],[240,276,20],[268,283,14],[438,280,18],[464,274,16],[486,283,13],[414,284,12]].map(function(a){return el(s,'circle',{cx:a[0],cy:a[1],r:a[2],fill:'#FFF3DC',stroke:'#D9B98A','stroke-width':2.5})});
this.sp=[0,1,2].map(function(i){return el(s,'path',{stroke:G,'stroke-width':4.5,fill:'none','stroke-linecap':'round',d:'M0,'+(-10-i*7)+'q'+(-9-i*3)+','+(10+i*7)+' 0,'+(20+i*14)})});this.fl=floor},
draw:function(t){var sp=t<7.2,g=K(t,[[0,[-70,30]],[.7,[-84,-30],'b'],[1.4,[-84,-22]],[1.9,[-30,46]],[2.5,[-92,-46],'b'],[3.5,[-88,-34]],[4,[-96,20],'b'],[4.8,[-92,28]],[5.3,[-66,-66],'b'],[6.6,[-72,-74]],[7.3,[-68,94]],[10,[-68,94]]]),
h=K(t,[[0,[40,70]],[.7,[14,40],'b'],[1.9,[12,38]],[2.5,[74,20],'b'],[3.5,[78,30]],[4,[14,36]],[4.8,[12,40]],[5.3,[72,-62],'b'],[6.6,[78,-70]],[7.3,[68,94]]]);
var p=P(K(t,[[0,P('firm')],[4.8,P('firm')],[5.3,P('angry')],[6.6,P('angry')],[7.3,P('neutral')],[8.2,P('curious')],[10,P('curious')]]),{x:350,f:-1,ln:K(t,[[0,-2],[.7,-7],[1.9,0],[2.5,-9],[4,-11],[5.3,3],[6.6,4],[7.3,0],[8,-9],[9.4,-9],[10,-2]]),hd:sp?sin(t*6)*4:K(t,[[7.2,0],[8,-8]]),h1:g,h2:h,e1:-.8,e2:K(t,[[4.8,-.8],[5.3,.8,'o'],[6.6,.8],[7.3,-.9]])});
p.mo=sp?.25+.75*Math.abs(sin(t*7.3)*cos(t*2.7)):0;if(sp)p.mc=.05;this.a.draw(p,t);
this.fo.forEach(function(e,i){at(e,sin(t*2+i)*1.6,cos(t*2.4+i*2)*1.6)});this.bu.forEach(function(e,i){at(e,0,sin(t*1.8+i*1.7)*3)});
this.dp.forEach(function(e,i){var u=(t*1.15+i*.277+i*i*.07)%1,x=316+(i*i*17+i*61)%104,d=(x-366)*.25;var y=72+u*212;at(e,x+d*u,y,-d*.12,1,(y<178&&Math.abs(x-346)<42?0:.8)*(u<.06?u/.06:1))});
var bj=sp?Math.abs(sin(t*7.3))*2.2:0;at(this.bt,108,219-bj,sp?sin(t*9)*1.2:K(t,[[8.2,0],[8.45,-6],[8.75,4],[9.05,0]]));
this.sp.forEach(function(e,i){var u=((t*1.3-i*.17)%1+1)%1;at(e,262-i*14,154,0,1,sp?sin(u*PI)*.95:0)})}};
/* צעד 1: מניחה את הטלפון */
S.s1={vb:[600,400],d:10,key:6.4,init:function(s){var F=374;floor(s,F,600);obj(s,'path',{d:'M92,268H228M160,268V'+(F-3)+'M122,'+(F-1)+'H198','stroke-width':6});this.a=new Fig(s,{fl:F,s:1.02});this.ph=phone(s);this.a2=el(s,'path',{stroke:INK,'stroke-width':7,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'});this.ht=heart(s);this.br=[0,1,2].map(function(i){return el(s,'path',{stroke:'#FFE9BE','stroke-width':4,fill:'none','stroke-linecap':'round',d:'M0,0q-14,-8 -28,0t-28,0'})})},
draw:function(t){var F=374,tr=t<2.8?sin(t*34)*1.6:0,x=K(t,[[0,330],[3.3,330],[4,292,'io'],[5,292],[6,356,'io'],[10,356]]),w=K(t,[[3.2,0],[3.4,1],[3.85,1],[4,0],[5,0],[5.2,1],[5.8,1],[6,0]]);
var b1=sin((t-6.2)*1.5),cm=K(t,[[5.8,0],[6.6,1]]);
var p=P(K(t,[[0,P('scared')],[2.8,P('scared')],[3.4,P('worried')],[5,P('worried')],[6.4,P('relieved')],[10,P('relieved')]]),{x:x,w:w,n1:1,n2:1,f:K(t,[[0,-.8],[5,-.8],[6.2,-.2]]),gy:K(t,[[0,.6],[4.8,.8],[6,0]]),ln:K(t,[[0,-5],[2.8,-5],[4,-3],[4.5,-9],[5,-3],[6.2,0]])-cm*b1*1.5,hd:K(t,[[0,-4],[5,-6],[6.4,0]])-cm*b1*3,up:cm*(b1*2+2),
h1:K(t,[[0,[-60,14]],[3.2,[-60,14]],[4.4,[-104,58]],[4.8,[-104,58]],[5.8,[-27,112]]]),h2:K(t,[[0,[-34,-2]],[2.7,[-34,-2]],[3.1,[30,50],'o'],[4.6,[30,96]],[5.4,[30,96]],[6.3,[-7,24]],[10,[-7,24]]]),e1:K(t,[[0,-.9],[5,-.6],[5.8,.9]]),e2:-1});
if(t<2.8)p.h2=[p.h2[0]+Math.max(0,sin(t*5))*-13,p.h2[1]+tr];
this.a.draw(p,t);var h=this.a.w1,pd=K(t,[[4.5,0],[4.75,1]]);if(t<4.55)this.lp=[h[0]-3,h[1]-19];var q=t<4.55?this.lp:mix(this.lp||[160,240],[160,258],cl((t-4.55)/.25,0,1));at(this.ph,q[0]+tr*.5,q[1],K(t,[[0,-8],[4.2,-8],[4.75,90]]));lit(this.ph,K(t,[[0,1],[4.6,1],[5.6,.08]]));
var hr=K(t,[[0,2.3],[3,2.3]]),sl=t>5.6;at(this.ht,x+this.a.sh[0]*1.02+(sl?0:7),F+(this.a.sh[1]+24)*1.02,0,(sl?.95:1.25)*beat(t,sl?.75:2.2));this.ht.setAttribute('opacity',K(t,[[0,1],[6.2,1],[8,.75]]));
this.a2.setAttribute('d',cm>.02||t>5.4?this.a.a2.getAttribute('d'):'');this.a2.setAttribute('transform',this.a.g.getAttribute('transform'));this.a2.setAttribute('opacity',t>5.4?1:0);
this.br.forEach(function(e,i){var u=((t-6.6)/3+i*.12)%1;at(e,x-42-u*34,F-250+i*13,0,1,t>6.8&&b1<.2?sin(cl((t-6.8)/2.2,0,1)*PI)*.95:0)})}};
/* צעד 2: שלוש שעות, ומה הרגשתי */
S.s2={vb:[600,410],d:10,key:7.2,init:function(s){var F=384;this.ck=clock(s,128,92,54);floor(s,F,600);obj(s,'path',{d:'M178,300H520M204,300V'+F+'M494,300V'+F,'stroke-width':7});this.f=new Fig(s,{fl:F,s:.86,c:FR,lab:'הפחד',sd:1,ls:29});this.a=new Fig(s,{fl:F,s:.96});this.tm=el(this.a.pr,'circle',{r:36,fill:'url(#ilH)',stroke:'none'});this.ph=phone(this.a.fr)},
draw:function(t){var F=384;this.ck.set(14.05+K(t,[[.3,0],[3.6,3,'io']]));
var o=K(t,[[4.2,0],[5.2,1],[9.4,1],[9.9,0]]),n=K(t,[[5.4,0],[6.2,1]]);
this.f.draw(P('worried',{x:430,hy:100,f:K(t,[[4,-.9],[10,-.9]]),f1:[-66,0],f2:[-48,0],k1:1,k2:1,h1:[-34,78],h2:[-18,82],e1:.8,e2:-.8,ln:-6,o:o,gy:.2}),t);aura(this.f,t);this.f.au[0].setAttribute('opacity',.08);
var p=P(K(t,[[0,P('neutral')],[1.4,P('neutral')],[3.4,P('worried')],[5.4,P('worried')],[6.3,P('curious')],[10,P('curious')]]),{x:292,hy:89,f:K(t,[[0,-.8],[.7,-.8],[1,-.5],[4.6,-.6],[5.7,1],[10,1]]),gy:K(t,[[0,.9],[.5,.9],[.9,-.6],[1.8,-.6],[2.3,.9],[4.8,.9],[5.6,0]]),f1:[-74,0],f2:[-54,0],k1:1,k2:1,ln:K(t,[[0,-5],[3.6,-9],[5.8,2]]),hd:K(t,[[0,-8],[3.6,-11],[5.8,6]]),
h1:[-52,52+Math.max(0,sin(t*3))*3],e1:.9,h2:K(t,[[0,[-40,62]],[3.4,[-40,62]],[4.1,[-7,34],'o'],[10,[-7,34]]]),e2:-1});
this.a.draw(p,t);var a=this.a;at(this.ph,a.H1[0]-4,a.H1[1]-14,-14);lit(this.ph,K(t,[[0,.9],[1.5,.2],[2.4,.2],[2.5,.8],[3.3,.15]]));
at(this.tm,a.hip[0]-4,a.hip[1]-62,0,1+.15*sin(t*5),K(t,[[3.3,0],[4.1,1],[10,.85]]))}};
/* צעד 3: מחפשת בהתכתבות, ומגלה שאת המשפט הזה היא הוסיפה */
S.s3={vb:[640,456,-26],d:11,key:7.6,init:function(s){var F=404;floor(s,F,640);el(s,'circle',{cx:140,cy:226,r:190,fill:'url(#ilG)',opacity:.6});obj(s,'rect',{x:42,y:56,width:196,height:338,rx:28,'stroke-width':6,stroke:INK,fill:'#1A120A'});el(s,'path',{d:'M118,72h44',stroke:G,'stroke-width':5,'stroke-linecap':'round',opacity:.7});
[[60,94,112,40,0],[108,146,112,40,1],[60,198,90,40,0],[108,250,112,40,1]].forEach(function(a){obj(s,'rect',{x:a[0],y:a[1],width:a[2],height:a[3],rx:13,'stroke-width':2.5,fill:a[4]?'#4A3417':'#2E2114'});ln(s,a[0]+14,a[1]+14,a[2]-30,.7);ln(s,a[0]+(a[4]?34:14),a[1]+27,a[2]-58,.5)});
this.a=new Fig(s,{fl:F,s:1});this.b=bub(s,158,52,1);el(this.b,'text',{x:0,y:8,'text-anchor':'middle',fill:'#FFF3DC','font-family':'Heebo,sans-serif','font-weight':700,'font-size':25,direction:'rtl'},'ירד לו ממני');
var g=this.mg=el(s,'g',{});el(g,'circle',{r:46,fill:'#FFE3A3',opacity:.13});obj(g,'path',{d:'M26,-26L58,-58','stroke-width':9,stroke:INK});obj(g,'circle',{r:37,fill:'rgba(255,227,163,.12)','stroke-width':6,stroke:INK});
this.dt=[0,1].map(function(i){return el(s,'circle',{r:8-i*3,fill:'#2E2114',stroke:G,'stroke-width':3.5})})},
draw:function(t){var F=404,mg=K(t,[[0,[170,166]],[.9,[128,170]],[1.5,[176,214]],[2.2,[126,222]],[3,[172,270]],[3.8,[150,334]],[4.8,[150,334]],[5.6,[290,330]],[11,[290,330]]]);
var wig=t>4&&t<4.9?sin(t*38)*4:0,q=K(t,[[4.9,[140,336]],[6.1,[440,30],'io'],[11,[440,30]]]),a=K(t,[[5.2,0],[6,1]]);
var p=P(K(t,[[0,P('neutral')],[3.7,P('neutral')],[4,P('curious'),'o'],[4.9,P('curious')],[6.2,P('flat')],[7,P('flat')],[8,P('curious')],[11,P('curious')]]),{x:K(t,[[0,318],[5,318],[5.7,424]]),f:K(t,[[0,-1],[5.4,-1],[6.2,-.1],[7,-.1]]),gy:K(t,[[0,-.2],[3.8,.9],[5,.9],[6.2,-1],[7.2,-1],[7.8,0]]),ln:K(t,[[0,-7],[3.8,-13],[5,-13],[5.8,0]]),hd:K(t,[[0,0],[3.8,-9],[5,-9],[6,0],[7.5,6]]),hy:K(t,[[0,106],[3.8,94],[5,94],[5.8,108]]),k1:1,k2:1,
h2:K(t,[[0,[30,70]],[5.6,[30,70]],[6.4,[70,18],'b'],[8.4,[70,18]],[9.2,[27,112]]]),e2:K(t,[[0,-1],[5.6,-1],[6.4,1],[8.4,1],[9.2,-.9]])});
p.H1=[mg[0]+56,mg[1]-56];p.e1=K(t,[[0,.7],[5,.7],[5.8,-.3]]);
this.a.draw(p,t);var h=this.a.w1;at(this.mg,h[0]-56,h[1]+56);
at(this.b,q[0]+wig,q[1]-(t>4.9&&t<6.1?0:sin(t*2)*2*a),0,K(t,[[4.9,1],[6.2,1.14,'b']]));this.b.r.setAttribute('fill','#5A3B16');this.b.setAttribute('opacity',K(t,[[0,.5],[3.5,.5],[4,1]]));
this.dt.forEach(function(e,i){at(e,436-i*5,72+i*15,0,1,a)})}};
/* צעד 4: מאיפה זה מוכר לי */
S.s4={vb:[640,430],d:10,key:4.2,init:function(s){var F=404;floor(s,F,640);var c=this.c=el(s,'g',{});el(c,'path',{d:'M60,206C22,196 18,140 56,124C46,70 108,40 150,62C178,20 256,22 280,60C332,42 376,84 358,128C396,148 384,204 344,210C326,240 264,246 240,226C206,250 140,248 122,226C98,238 68,230 60,206Z',fill:'#1E150C',stroke:G,'stroke-width':4,'stroke-dasharray':'2 11','stroke-linecap':'round'});el(c,'ellipse',{cx:206,cy:140,rx:150,ry:84,fill:'url(#ilG)',opacity:.5});el(c,'path',{d:'M76,208H338',stroke:'url(#ilL)','stroke-width':3});
this.h=new Fig(c,{fl:207,s:.44,c:'#BFA27A',sd:2});this.l=new Fig(c,{fl:207,s:.44});this.dt=[[400,158,9],[422,142,6],[440,130,4]].map(function(a){return el(s,'circle',{cx:a[0],cy:a[1],r:a[2],fill:'#1E150C',stroke:G,'stroke-width':3.5})});
this.a=new Fig(s,{fl:F,s:1.02});this.ph=phone(this.a.pr);this.ht=heart(s);this.ar=el(s,'path',{stroke:INK,'stroke-width':7,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'})},
draw:function(t){var F=404,o=K(t,[[.7,0],[1.6,1],[9.2,1],[9.8,0]]);this.c.setAttribute('opacity',o);this.dt.forEach(function(e,i){e.setAttribute('opacity',K(t,[[.3+(2-i)*.2,0],[.6+(2-i)*.2,1],[9.2,1],[9.7,0]]))});
var hx=K(t,[[0,196],[2.4,196],[5.6,72,'s']]);this.h.draw(P('neutral',{x:hx,f:K(t,[[1.9,1],[2.4,-1]]),w:K(t,[[2.3,0],[2.6,1]]),o:K(t,[[3.6,1],[5.4,0]]),h2:K(t,[[0,[34,90]],[2,[34,90]]])}),t);
this.l.draw(P(K(t,[[0,P('happy')],[2.2,P('happy')],[2.8,P('worried')],[5.2,P('worried')],[6,P('sad')]]),{x:282,f:-1,h1:K(t,[[2.4,[-27,112]],[3.1,[-104,12],'o'],[5.2,[-104,20]],[6.2,[-27,112]]]),e1:-.4,ln:K(t,[[2.4,0],[3.1,-9],[5.2,-7],[6.2,3]]),hd:K(t,[[5.4,0],[6.4,-9]])}),t);
var p=P(K(t,[[0,P('worried')],[1.4,P('curious')],[5.6,P('worried')],[7,P('flat')],[8.2,P('calm')]]),{x:486,f:K(t,[[0,-.6],[1,-1],[7,-1],[8,-.4]]),gy:K(t,[[0,.9],[.8,.9],[1.4,-.9],[6.4,-.9],[7.4,.2]]),ln:K(t,[[0,-3],[1.4,2],[6,2],[7,0]]),hd:K(t,[[0,-7],[1.4,4],[6,4],[7,-2]]),h1:K(t,[[0,[-50,42]],[1,[-50,42]],[2,[-44,78]]]),e1:.9,h2:K(t,[[0,[27,112]],[5.4,[27,112]],[6.2,[-9,24],'o']]),e2:-1});
this.a.draw(p,t);var a=this.a;at(this.ph,a.H1[0]-4,a.H1[1]-15,-12);lit(this.ph,K(t,[[0,.9],[1.4,.2]]));
at(this.ht,486+a.sh[0]*1.02,F+(a.sh[1]+24)*1.02,0,1.1*beat(t,1.1),K(t,[[5.4,0],[6.2,1]]));this.ar.setAttribute('d',a.a2.getAttribute('d'));this.ar.setAttribute('transform',a.g.getAttribute('transform'));this.ar.setAttribute('opacity',t>5.6?1:0)}};
/* צעד 5: הפחד עדיין לידי, ואני בוחרת לשלוח */
S.s5={vb:[640,410],d:10,key:5.6,init:function(s){var F=384;floor(s,F,640);this.f=new Fig(s,{fl:F,s:.74,c:FR,lab:'הפחד',sd:1,ls:29});this.a=new Fig(s,{fl:F,s:1.02});this.ph=phone(this.a.pr);this.tr=el(s,'path',{stroke:G,'stroke-width':3.5,fill:'none','stroke-dasharray':'3 12','stroke-linecap':'round',d:'M270,196C230,120 170,90 112,96'});this.m=bub(s,118,58);ln(this.m,-40,-8,80,.9);ln(this.m,-8,9,48,.7);this.tk=el(this.m,'path',{d:'M-44,10l5,6l10,-12M-34,14l2,2l10,-12',stroke:'#FFE9BE','stroke-width':3.4,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'})},
draw:function(t){var F=384,u=K(t,[[4.3,0],[5.7,1,'io']]);
this.f.draw(P(K(t,[[0,P('scared')],[5.6,P('scared')],[7,P('worried')]]),{x:456+sin(t*23)*(t<6?.9:.2),f:-1,H1:[370,F-158],e1:.7,H2:[364,F-128],e2:.7,ln:-5,hy:104}),t);aura(this.f,t);this.f.au[0].setAttribute('opacity',.08);
var tp=t>2.5&&t<3.9;
var p=P(K(t,[[0,P('worried')],[1.2,P('curious')],[2.2,P('firm')],[4.4,P('firm')],[6,P('relieved')],[7.4,P('calm')]]),{x:352,f:K(t,[[0,-.6],[.5,1],[1.6,1],[2.2,-.9],[6,-.9],[6.8,1],[8.4,1],[9.4,-.6]]),gy:K(t,[[0,.6],[.5,.3],[1.8,.3],[2.3,.8],[4,.8],[4.6,-.6],[6,-.6],[6.6,.3]]),ln:K(t,[[2,0],[2.6,-4],[4.2,-4],[5.6,0]]),hd:K(t,[[0,0],[.6,7],[1,2],[1.4,7],[2,0],[2.6,-7],[4.2,-7],[5,3],[6.6,5],[8.4,5],[9.2,0]]),
h1:K(t,[[0,[-30,96]],[1.9,[-30,96]],[2.5,[-62,34],'o'],[4.1,[-62,34]],[4.35,[-76,18],'o'],[6,[-58,52]],[7.4,[-30,96]]]),e1:.9,h2:K(t,[[0,[27,100]],[2,[27,100]],[2.5,[-36,26]],[4,[-36,26]],[4.8,[27,104]]]),e2:-1});
if(tp)p.h2=[p.h2[0]-Math.abs(sin(t*13))*9,p.h2[1]+sin(t*9)*5];if(t>3.95&&t<4.25)p.h2=[-56,28];
this.a.draw(p,t);var a=this.a;at(this.ph,a.H1[0]-3,a.H1[1]-18,-8);lit(this.ph,K(t,[[1.9,.15],[2.5,1],[6,1],[7.4,.2]]));
var mx=mix(mix(270,230,u),mix(230,104,u),u),my=mix(mix(212,110,u),mix(110,92,u),u);at(this.m,mx,my+(u>=1?sin(t*2)*3:0),0,K(t,[[4.2,.12],[5.7,1,'b']]),t>4.25?K(t,[[4.25,0],[4.5,1],[9.3,1],[9.8,0]]):0);this.tr.setAttribute('opacity',K(t,[[4.4,0],[5.4,.8],[6.6,0]]));this.tk.setAttribute('opacity',t>6?1:0)}};
/* ---------- הפעלה ---------- */
function halt(){return document.documentElement.classList.contains('a11y-stop')||(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)}
if(!document.getElementById('ilG')){var ds=document.createElementNS(NS,'svg');set(ds,{width:0,height:0,'aria-hidden':'true',style:'position:absolute;width:0;height:0'});ds.innerHTML='<defs><radialGradient id="ilG"><stop offset="0" stop-color="#F5C26B" stop-opacity=".34"/><stop offset=".5" stop-color="#F5C26B" stop-opacity=".1"/><stop offset="1" stop-color="#F5C26B" stop-opacity="0"/></radialGradient><radialGradient id="ilH"><stop offset="0" stop-color="#F2A06A" stop-opacity=".75"/><stop offset="1" stop-color="#F2A06A" stop-opacity="0"/></radialGradient><radialGradient id="ilF"><stop offset="0" stop-color="#F5C26B" stop-opacity=".3"/><stop offset="1" stop-color="#F5C26B" stop-opacity="0"/></radialGradient><linearGradient id="ilL" gradientUnits="userSpaceOnUse" x1="20" x2="620"><stop offset="0" stop-color="#F5C26B" stop-opacity="0"/><stop offset=".5" stop-color="#F5C26B" stop-opacity=".75"/><stop offset="1" stop-color="#F5C26B" stop-opacity="0"/></linearGradient><linearGradient id="ilD" x1="0" x2="1"><stop offset="0" stop-color="#FFDf9E" stop-opacity=".5"/><stop offset="1" stop-color="#FFDf9E" stop-opacity="0"/></linearGradient></defs>';document.body.appendChild(ds)}
var all=[];[].forEach.call(document.querySelectorAll('[data-ill]'),function(h){var c=S[h.getAttribute('data-ill')];if(!c)return;var o=Object.create(c),s=o.svg=document.createElementNS(NS,'svg');set(s,{viewBox:'0 '+(c.vb[2]||0)+' '+c.vb[0]+' '+c.vb[1],'aria-hidden':'true',focusable:'false'});o.init(s);h.appendChild(s);o.t=0;o.on=false;o.draw(c.key);o.host=h;h._ill=o;all.push(o)});
var raf=0,last=0;function frame(now){raf=0;var dt=Math.min(.05,(now-last)/1000||0);last=now;var any=false,st=halt();all.forEach(function(o){if(!o.on)return;if(st){if(!o.still){o.still=1;o.draw(o.key);o.svg.style.opacity=1}any=true;return}o.still=0;any=true;/* w = [[שניות אמת, זמן בסצנה], ...]: הרגע החשוב מגיע מוקדם */var D=o.w?o.w[o.w.length-1][0]:o.d;o.t=(o.t+dt)%D;o.draw(o.w?K(o.t,o.w):o.t);o.svg.style.opacity=o.t<.35?o.t/.35:o.t>D-.4?(D-o.t)/.4:1});if(any)raf=requestAnimationFrame(frame)}
function kick(){if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}}
window.__ill=all;
if(!('IntersectionObserver' in window)){all.forEach(function(o){o.on=true});kick();return}
var io=new IntersectionObserver(function(en){en.forEach(function(x){var o=x.target._ill;if(x.isIntersecting&&!o.on){o.t=0}o.on=x.isIntersecting});kick()},{threshold:.15});all.forEach(function(o){io.observe(o.host)});
})();
