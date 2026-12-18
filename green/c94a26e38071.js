/* איורים חדשים לדף המכירה, 15.12. אותה דמות של המצגת, סצנות חדשות לפי הטקסט של הדף. */
(function(){
var NS='http://www.w3.org/2000/svg',INK='#F5D9A6',G='#F5C26B',DK='#121B17',FR='#E08F5C',HT='#F2A06A',PI=Math.PI,sin=Math.sin,cos=Math.cos;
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
if(p.w>0){var S=36,gait=function(u){u=((u%1)+1)%1;return u<.5?[S*(1-4*u),0]:[-S*cos((u-.5)*2*PI),-15*sin((u-.5)*2*PI)]},d=p.x<(this.px==null?p.x:this.px)?-1:p.x>(this.px==null?p.x:this.px)?1:(this.dr||1);if(p.d)d=p.d;this.dr=d;p.k1=mix(p.k1,-d*.5,p.w);p.k2=mix(p.k2,-d*.5,p.w);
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
var ST={stroke:G,'stroke-width':4,fill:'#121B17','stroke-linejoin':'round','stroke-linecap':'round'};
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
function bub(p,w,h,dash){var g=el(p,'g',{});g.r=obj(g,'rect',{x:-w/2,y:-h/2,width:w,height:h,rx:Math.min(20,h/2),fill:'#1A2822'});if(dash)g.r.setAttribute('stroke-dasharray','7 8');return g}
function ln(p,x,y,w,o){return el(p,'path',{d:'M'+x+','+y+'h'+w,stroke:'#F3E1C3','stroke-width':5,'stroke-linecap':'round',opacity:o||.75})}
var S={};
/* 3. הרגש מנהל אותי: הפחד מושך לטלפון, האשמה דוחפת לשולחן */
function aura(f,t){f.au[0].setAttribute('stroke-width',n1(44+10*sin(t*3.1)));f.au[0].setAttribute('opacity',.1);f.au[1].setAttribute('stroke-width',n1(24+5*sin(t*4.3+1)));f.au[1].setAttribute('opacity',.2)}
S.lead={vb:[640,430],d:12,w:[[0,.35,'l'],[4.1,5.98,'l'],[4.101,6.3,'l'],[8.3,12,'l']],key:3,init:function(s){var F=404;floor(s,F,640);
var g=this.bp=el(s,'g',{});el(g,'circle',{cx:92,cy:276,r:150,fill:'url(#ilG)'});obj(g,'rect',{x:34,y:164,width:116,height:226,rx:20,'stroke-width':5,stroke:INK});el(g,'rect',{x:46,y:180,width:92,height:192,rx:8,fill:'#FFE3A3',opacity:.16});
this.ms=[[60,204,52],[76,238,52],[60,272,40]].map(function(a){return obj(g,'rect',{x:a[0],y:a[1],width:a[2],height:24,rx:10,'stroke-width':3,fill:'#21312A'})});
g=this.dk=el(s,'g',{});obj(g,'path',{d:'M30,300H186M46,300V'+F+'M170,300V'+F,'stroke-width':6});obj(g,'path',{d:'M70,292V226Q70,220 76,220H146Q152,220 152,226V292Z'});el(g,'rect',{x:79,y:229,width:64,height:52,rx:4,fill:'#FFE3A3',opacity:.2});[0,1,2].forEach(function(i){ln(g,88,242+i*13,[44,32,40][i],.6)});
this.f=new Fig(s,{fl:F,s:1.12,c:FR,lab:'הפחד',ls:42});this.q=new Fig(s,{fl:F,s:1.12,c:'#C99A73',lab:'האשמה',ls:42,sd:1});this.a=new Fig(s,{fl:F,s:.86});this.dr=[0,1,2,3].map(function(i){return el(s,'path',{stroke:G,'stroke-width':3.5,'stroke-linecap':'round',d:'M0,0h'+(14+i*7)})})},
draw:function(t){var F=404,one=t<6,u=one?t:t-6,o=K(u,[[0,0],[.35,1],[5.55,1],[5.95,0]]),me=this;
set(this.bp,{opacity:one?o:0});set(this.dk,{opacity:one?0:o});
var tug=(u<3.6?.5+.5*sin(u*4.2):0)*K(u,[[0,0],[.5,1],[2.6,1],[3.4,0]]),x,p,pw=K(u,[[0,1],[3.3,1],[3.8,0]]);
if(one){var fx=K(u,[[0,470],[3.7,212,'s'],[6,212]])-tug*7;x=K(u,[[0,610],[3.7,350,'s'],[6,350]]);
var hold=[(fx+x)/2+16,F-182+sin(u*4)*3];
this.f.draw(P('firm',{x:fx,f:K(u,[[0,-1],[4.2,-1]]),w:pw,d:-1,n2:1,H2:hold,e2:1,n1:1,h1:K(u,[[0,[-50,80]],[3.7,[-50,80]],[4.2,[-84,14],'b']]),e1:-.7,ln:-11+K(u,[[3.4,0],[4,9]]),o:o,mc:-.1}),t);aura(this.f,t);
p=P(K(u,[[0,P('scared')],[3.8,P('scared')],[4.4,P('worried')]]),{x:x,f:-1,w:pw,d:-1,n2:1,ln:K(u,[[0,-15],[3.4,-13],[4.1,-4]]),H1:hold,e1:-1,h2:K(u,[[0,[62,74]],[3.5,[58,80]],[4.2,[27,112]]]),e2:-.5,o:o});
this.q.draw(P({x:900,o:0}),t)}
else{x=K(u,[[0,430],[3.7,262,'s'],[6,262]])-tug*5;var gx=x+128+tug*9;
this.q.draw(P('firm',{x:gx,f:-1,w:pw,d:-1,n1:1,n2:1,H1:[x-4,F-154],H2:[x+4,F-128],e1:-1,e2:-1,ln:-15+K(u,[[3.5,0],[4.1,6]]),o:o,mc:-.1}),t);aura(this.q,t);
p=P(K(u,[[0,P('worried')],[3.6,P('worried')],[4.3,P('sad')]]),{x:x,f:-1,w:pw,d:-1,n1:1,n2:1,ln:K(u,[[0,-13],[3.5,-11],[4.1,-4]]),h1:K(u,[[0,[-84,40]],[3.5,[-84,40]],[4.2,[-70,46]]]),h2:K(u,[[0,[-88,12]],[3.5,[-88,12]],[4.2,[-62,54]]]),e1:-.8,e2:-.8,o:o});
this.f.draw(P({x:900,o:0}),t)}
this.a.draw(p,t);
this.dr.forEach(function(e,i){var v=(u*1.7+i*.27)%1;at(e,x+8+i*12+v*34,F-5-i*3,0,1,u<3.5&&u>.3?(1-v)*.8*o:0)});
this.ms.forEach(function(e,i){e.setAttribute('opacity',one&&u>3.9+i*.3?1:.35)})}};
/* צעד 3: מחפשת בהתכתבות, ומגלה שאת המשפט הזה היא הוסיפה */
S.s3={vb:[640,456,-26],d:11,key:7.6,init:function(s){var F=404;floor(s,F,640);el(s,'circle',{cx:140,cy:226,r:190,fill:'url(#ilG)',opacity:.6});obj(s,'rect',{x:42,y:56,width:196,height:338,rx:28,'stroke-width':6,stroke:INK,fill:'#121B17'});el(s,'path',{d:'M118,72h44',stroke:G,'stroke-width':5,'stroke-linecap':'round',opacity:.7});
[[60,94,112,40,0],[108,146,112,40,1],[60,198,90,40,0],[108,250,112,40,1]].forEach(function(a){obj(s,'rect',{x:a[0],y:a[1],width:a[2],height:a[3],rx:13,'stroke-width':2.5,fill:a[4]?'#273A32':'#1A2822'});ln(s,a[0]+14,a[1]+14,a[2]-30,.7);ln(s,a[0]+(a[4]?34:14),a[1]+27,a[2]-58,.5)});
this.a=new Fig(s,{fl:F,s:1});this.b=bub(s,184,60,1);el(this.b,'text',{x:0,y:11,'text-anchor':'middle',fill:'#FFF3DC','font-family':'Heebo,sans-serif','font-weight':700,'font-size':32,direction:'rtl'},'ירד לו ממני');
var g=this.mg=el(s,'g',{});el(g,'circle',{r:46,fill:'#FFE3A3',opacity:.13});obj(g,'path',{d:'M26,-26L58,-58','stroke-width':9,stroke:INK});obj(g,'circle',{r:37,fill:'rgba(255,227,163,.12)','stroke-width':6,stroke:INK});
this.dt=[0,1].map(function(i){return el(s,'circle',{r:8-i*3,fill:'#1A2822',stroke:G,'stroke-width':3.5})})},
draw:function(t){var F=404,mg=K(t,[[0,[170,166]],[.9,[128,170]],[1.5,[176,214]],[2.2,[126,222]],[3,[172,270]],[3.8,[150,334]],[4.8,[150,334]],[5.6,[290,330]],[11,[290,330]]]);
var wig=t>4&&t<4.9?sin(t*38)*4:0,q=K(t,[[4.9,[140,336]],[6.1,[440,30],'io'],[11,[440,30]]]),a=K(t,[[5.2,0],[6,1]]);
var p=P(K(t,[[0,P('neutral')],[3.7,P('neutral')],[4,P('curious'),'o'],[4.9,P('curious')],[6.2,P('flat')],[7,P('flat')],[8,P('curious')],[11,P('curious')]]),{x:K(t,[[0,318],[5,318],[5.7,424]]),f:K(t,[[0,-1],[5.4,-1],[6.2,-.1],[7,-.1]]),gy:K(t,[[0,-.2],[3.8,.9],[5,.9],[6.2,-1],[7.2,-1],[7.8,0]]),ln:K(t,[[0,-7],[3.8,-13],[5,-13],[5.8,0]]),hd:K(t,[[0,0],[3.8,-9],[5,-9],[6,0],[7.5,6]]),hy:K(t,[[0,106],[3.8,94],[5,94],[5.8,108]]),k1:1,k2:1,
h2:K(t,[[0,[30,70]],[5.6,[30,70]],[6.4,[70,18],'b'],[8.4,[70,18]],[9.2,[27,112]]]),e2:K(t,[[0,-1],[5.6,-1],[6.4,1],[8.4,1],[9.2,-.9]])});
p.H1=[mg[0]+56,mg[1]-56];p.e1=K(t,[[0,.7],[5,.7],[5.8,-.3]]);
this.a.draw(p,t);var h=this.a.w1;at(this.mg,h[0]-56,h[1]+56);
at(this.b,q[0]+wig,q[1]-(t>4.9&&t<6.1?0:sin(t*2)*2*a),0,K(t,[[4.9,1],[6.2,1.14,'b']]));this.b.r.setAttribute('fill','#2D433A');this.b.setAttribute('opacity',K(t,[[0,.5],[3.5,.5],[4,1]]));
this.dt.forEach(function(e,i){at(e,436-i*5,72+i*15,0,1,a)})}};
/* צעד 4: מאיפה זה מוכר לי */
S.s4={vb:[640,430],d:10,key:4.2,init:function(s){var F=404;floor(s,F,640);var c=this.c=el(s,'g',{});el(c,'path',{d:'M60,206C22,196 18,140 56,124C46,70 108,40 150,62C178,20 256,22 280,60C332,42 376,84 358,128C396,148 384,204 344,210C326,240 264,246 240,226C206,250 140,248 122,226C98,238 68,230 60,206Z',fill:'#121B17',stroke:G,'stroke-width':4,'stroke-dasharray':'2 11','stroke-linecap':'round'});el(c,'ellipse',{cx:206,cy:140,rx:150,ry:84,fill:'url(#ilG)',opacity:.5});el(c,'path',{d:'M76,208H338',stroke:'url(#ilL)','stroke-width':3});
this.h=new Fig(c,{fl:207,s:.44,c:'#BFA27A',sd:2});this.l=new Fig(c,{fl:207,s:.44});this.dt=[[400,158,9],[422,142,6],[440,130,4]].map(function(a){return el(s,'circle',{cx:a[0],cy:a[1],r:a[2],fill:'#121B17',stroke:G,'stroke-width':3.5})});
this.a=new Fig(s,{fl:F,s:1.02});this.ph=phone(this.a.pr);this.ht=heart(s);this.ar=el(s,'path',{stroke:INK,'stroke-width':7,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'})},
draw:function(t){var F=404,o=K(t,[[.7,0],[1.6,1],[9.2,1],[9.8,0]]);this.c.setAttribute('opacity',o);this.dt.forEach(function(e,i){e.setAttribute('opacity',K(t,[[.3+(2-i)*.2,0],[.6+(2-i)*.2,1],[9.2,1],[9.7,0]]))});
var hx=K(t,[[0,196],[2.4,196],[5.6,72,'s']]);this.h.draw(P('neutral',{x:hx,f:K(t,[[1.9,1],[2.4,-1]]),w:K(t,[[2.3,0],[2.6,1]]),o:K(t,[[3.6,1],[5.4,0]]),h2:K(t,[[0,[34,90]],[2,[34,90]]])}),t);
this.l.draw(P(K(t,[[0,P('happy')],[2.2,P('happy')],[2.8,P('worried')],[5.2,P('worried')],[6,P('sad')]]),{x:282,f:-1,h1:K(t,[[2.4,[-27,112]],[3.1,[-104,12],'o'],[5.2,[-104,20]],[6.2,[-27,112]]]),e1:-.4,ln:K(t,[[2.4,0],[3.1,-9],[5.2,-7],[6.2,3]]),hd:K(t,[[5.4,0],[6.4,-9]])}),t);
var p=P(K(t,[[0,P('worried')],[1.4,P('curious')],[5.6,P('worried')],[7,P('flat')],[8.2,P('calm')]]),{x:486,f:K(t,[[0,-.6],[1,-1],[7,-1],[8,-.4]]),gy:K(t,[[0,.9],[.8,.9],[1.4,-.9],[6.4,-.9],[7.4,.2]]),ln:K(t,[[0,-3],[1.4,2],[6,2],[7,0]]),hd:K(t,[[0,-7],[1.4,4],[6,4],[7,-2]]),h1:K(t,[[0,[-50,42]],[1,[-50,42]],[2,[-44,78]]]),e1:.9,h2:K(t,[[0,[27,112]],[5.4,[27,112]],[6.2,[-9,24],'o']]),e2:-1});
this.a.draw(p,t);var a=this.a;at(this.ph,a.H1[0]-4,a.H1[1]-15,-12);lit(this.ph,K(t,[[0,.9],[1.4,.2]]));
at(this.ht,486+a.sh[0]*1.02,F+(a.sh[1]+24)*1.02,0,1.1*beat(t,1.1),K(t,[[5.4,0],[6.2,1]]));this.ar.setAttribute('d',a.a2.getAttribute('d'));this.ar.setAttribute('transform',a.g.getAttribute('transform'));this.ar.setAttribute('opacity',t>5.6?1:0)}};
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
