
(function(){
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,DPR=Math.min(2,window.devicePixelRatio||1);
var src=document.querySelector('.d3-ph img');[].forEach.call(document.querySelectorAll('.lnx-linimg'),function(i){if(src)i.src=src.src});
var hasIO='IntersectionObserver' in window;
function onView(el,fn,th){if(!el)return;if(!hasIO){fn(true);return}var io=new IntersectionObserver(function(es){es.forEach(function(e){fn(e.isIntersecting)})},{threshold:th||.4});io.observe(el)}
function fit(c){var r=c.getBoundingClientRect();c.width=Math.max(1,r.width*DPR);c.height=Math.max(1,r.height*DPR);var x=c.getContext('2d');x.setTransform(DPR,0,0,DPR,0,0);return {x:x,w:r.width,h:r.height}}
function rnd(a,b){return a+Math.random()*(b-a)}
var GOLD=['#F5C26B','#FFE3A3','#E8A84A','#FFF4DC','#D4AF37','#FFD27A'];
function pick(a){return a[Math.floor(Math.random()*a.length)]}
var SPR={};function sprite(c){if(SPR[c])return SPR[c];var s=document.createElement('canvas');s.width=s.height=64;var x=s.getContext('2d');x.fillStyle=c;x.shadowColor='#F5C26B';x.shadowBlur=10;x.beginPath();for(var i=0;i<8;i++){var g=i*Math.PI/4,rr=i%2?7:22;x.lineTo(32+Math.cos(g)*rr,32+Math.sin(g)*rr)}x.closePath();x.fill();return SPR[c]=s}
function star(x,px,py,r,c,a){var s=sprite(c),d=r*3.6;x.globalAlpha=a;x.drawImage(s,px-d/2,py-d/2,d,d);x.globalAlpha=1}

/* reveal + highlight */
[].forEach.call(document.querySelectorAll('.lnx-rv,.lnx-hl'),function(el,i){if(el.classList.contains('lnx-rv'))el.style.transitionDelay=(i%4)*.04+'s';var done=false;onView(el,function(v){if(v&&!done){done=true;el.classList.add('lnx-on')}},.3)});

[].forEach.call(document.querySelectorAll('.lnx-breathe'),function(el){onView(el,function(v){el.classList.toggle('lnx-go',v)},.25)});

/* round 2 gadgets */
(function(){
 // glitch
 var g=document.querySelector('.ln .lnx-gl');if(g&&!RM){var gt=0;onView(g,function(v){clearInterval(gt);if(v)gt=setInterval(function(){g.classList.remove('go');void g.offsetWidth;g.classList.add('go')},2600)},.5)}
 // stamps on the "what's left" cards + drag aside
 [].forEach.call(document.querySelectorAll('.ln .ways .way'),function(w){var s=document.createElement('span');s.className='lnx-stamp';s.textContent='לא עובד';w.appendChild(s);
  var sx=0,dx=0,on=false;w.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'&&e.button)return;on=true;sx=e.clientX;dx=0;w.style.transition='none'});
  w.addEventListener('pointermove',function(e){if(!on)return;dx=e.clientX-sx;if(Math.abs(dx)>6)w.style.transform='translateX('+dx*.6+'px) rotate('+(dx/30)+'deg)'});
  function up(){if(!on)return;on=false;w.style.transition='transform .45s cubic-bezier(.34,1.56,.64,1)';w.style.transform=''}
  w.addEventListener('pointerup',up);w.addEventListener('pointercancel',up);w.addEventListener('pointerleave',up)});
 // sparks when a checklist item is ticked
 var bc=null,bx,P=[],run=false;function bsz(){var f=fit(bc);bx=f.x}
 function spark(x,y){if(RM)return;if(!bc){bc=document.createElement('canvas');bc.id='lnxBurst';document.body.appendChild(bc);bsz();addEventListener('resize',bsz)}
  for(var i=0;i<34;i++){var a=Math.random()*6.283,s=2+Math.random()*4.5;P.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:0,m:28+Math.random()*22,r:1.5+Math.random()*2.2})}
  if(!run){run=true;(function d(){bx.clearRect(0,0,innerWidth,innerHeight);bx.globalCompositeOperation='lighter';for(var i=P.length-1;i>=0;i--){var p=P[i];if(++p.l>p.m){P.splice(i,1);continue}p.vx*=.93;p.vy=p.vy*.93+.07;p.x+=p.vx;p.y+=p.vy;bx.globalAlpha=1-p.l/p.m;bx.fillStyle=p.l%4<2?'#FFE3A3':'#F5C26B';bx.beginPath();bx.arc(p.x,p.y,p.r,0,6.283);bx.fill()}bx.globalAlpha=1;if(P.length)requestAnimationFrame(d);else{run=false;bx.clearRect(0,0,innerWidth,innerHeight)}})()}}
 [].forEach.call(document.querySelectorAll('.ln .it'),function(it){it.addEventListener('click',function(){setTimeout(function(){if(it.classList.contains('on')){var b=it.querySelector('.bx').getBoundingClientRect();spark(b.left+b.width/2,b.top+b.height/2)}},20)})});
 // screenshots tilt
 [].forEach.call(document.querySelectorAll('.ln .shots .sh'),function(sh){if(RM)return;var gl=document.createElement('i');gl.className='lnx-glare';sh.appendChild(gl);
  function tl(px,py){var r=sh.getBoundingClientRect(),x=Math.max(0,Math.min(1,(px-r.left)/r.width)),y=Math.max(0,Math.min(1,(py-r.top)/r.height));sh.style.transform='perspective(800px) rotateY('+((x-.5)*16)+'deg) rotateX('+((.5-y)*12)+'deg) scale(1.03)';sh.style.setProperty('--gx',x*100+'%');sh.style.setProperty('--gy',y*100+'%');sh.classList.add('lnx-t')}
  function rs(){sh.style.transform='';sh.classList.remove('lnx-t')}
  sh.addEventListener('pointermove',function(e){if(e.pointerType==='mouse')tl(e.clientX,e.clientY)});sh.addEventListener('pointerleave',rs);
  sh.addEventListener('touchmove',function(e){var t=e.touches[0];tl(t.clientX,t.clientY)},{passive:true});sh.addEventListener('touchend',rs)});
 // buttons ripple + ring
 document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.ln .btn');if(!b||RM)return;var r=b.getBoundingClientRect(),s=document.createElement('span');s.className='lnx-rp';s.style.left=(e.clientX-r.left)+'px';s.style.top=(e.clientY-r.top)+'px';b.appendChild(s);setTimeout(function(){s.remove()},700);
  var w=document.createElement('span');w.className='lnx-wave';w.style.left=r.left+'px';w.style.top=r.top+'px';w.style.width=r.width+'px';w.style.height=r.height+'px';document.querySelector('.ln').appendChild(w);setTimeout(function(){w.remove()},800)},true);
})();

/* reaction cubes pop one by one while scrolling */
(function(){var cs=[].slice.call(document.querySelectorAll('.fx-seq .fx-r'));if(!cs.length)return;if(!('IntersectionObserver' in window)){cs.forEach(function(c){c.classList.add('fx-pp')});return}var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('fx-pp');io.unobserve(e.target)}})},{rootMargin:'0px 0px -22% 0px',threshold:.25});cs.forEach(function(c){io.observe(c)})})();

/* overthinking drum */
(function(){var d=document.getElementById('lnxDrum');if(!d)return;var inn=d.querySelector('.lnx-dr-in'),its=[].slice.call(inn.children),N=its.length,A=360/N,R=0,k=0,tm=0;
function rad(){var h=its[0].offsetHeight||96;R=Math.round(h/2/Math.tan(Math.PI/N))+6;its.forEach(function(it,i){it.style.transform='rotateX('+(-i*A)+'deg) translateZ('+R+'px)'});set()}
function set(){inn.style.transform='translateZ(-'+R+'px) rotateX('+(k*A)+'deg)';its.forEach(function(it,i){it.classList.toggle('lnx-front',((k%N)+N)%N===i)})}
function step(){k++;set()} function dwell(){var it=its[((k%N)+N)%N],w=(it.textContent||'').trim().split(/\s+/).length;return Math.max(1600,w*170+600)} function loop(){clearTimeout(tm);tm=setTimeout(function(){step();loop()},dwell())} d.addEventListener('click',function(){step();if(tm)loop()}); addEventListener('resize',rad);rad(); if(RM)return;onView(d,function(v){clearTimeout(tm);tm=0;if(v)loop()},.3)})();

/* 1 sparkles orbiting the circled words in the headline, bursting out every few seconds */
(function(){var hw=document.getElementById('lnxHw');if(!hw||RM||true)return;var h1=hw.querySelector('h1'),mk=hw.querySelector('.mark'),cb=hw.querySelector('.lnx-cb'),cf=hw.querySelector('.lnx-cf'),xb,xf,W,H,CX,CY,RX,RY,S,P=[],rings=[],orb=[],next=170,vis=true,running=false;
function size(){var b=fit(cb),f=fit(cf);xb=b.x;xf=f.x;W=b.w;H=b.h;var r=cb.getBoundingClientRect(),m=h1.getBoundingClientRect(),ww=Math.min(m.width,innerWidth-24);CX=m.left+m.width/2-r.left;CY=m.top+m.height/2-r.top;RX=ww/2*1.0;RY=m.height/2*1.18;S=Math.max(1,Math.min(1.4,innerWidth/380));make()}
function make(){orb=[];for(var i=0;i<54;i++)orb.push({a:i/54*6.283+rnd(-.06,.06),k:rnd(.94,1.12),sp:rnd(.007,.012),r:rnd(4,7.5)*S,c:pick(GOLD),tw:rnd(0,6.28),ex:0,vx:0,vy:0,ox:CX,oy:CY,px:CX,py:CY})}
function spark(){var a=rnd(0,6.283),s=rnd(4,10)*S;P.push({x:CX+Math.cos(a)*RX*rnd(.2,.9),y:CY+Math.sin(a)*RY*rnd(.2,.9),vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:0,m:rnd(55,95),c:pick(GOLD),r:rnd(2,3.4)*S,f:Math.random()<.5,cr:Math.random()<.35})}
function burst(){mk.classList.remove('lnx-kick');void mk.offsetWidth;mk.classList.add('lnx-kick');orb.forEach(function(o){var a=Math.atan2(o.oy-CY,o.ox-CX),s=rnd(5,11)*S;o.vx=Math.cos(a)*s;o.vy=Math.sin(a)*s;o.ex=1});rings.push({l:0,m:38});for(var k=0;k<110;k++)spark()}
function frame(){if(!vis){running=false;return}xb.clearRect(0,0,W,H);xf.clearRect(0,0,W,H);if(--next<=0){burst();next=270}
 for(var i=rings.length-1;i>=0;i--){var q=rings[i],p=++q.l/q.m;if(p>=1){rings.splice(i,1);continue}xb.strokeStyle='rgba(255,227,163,'+((1-p)*.75)+')';xb.lineWidth=3*(1-p)+.5;xb.beginPath();xb.ellipse(CX,CY,RX*.9+p*RX*.5,RY*.9+p*RY*.6,0,0,6.283);xb.stroke()}
 orb.forEach(function(o){var front;o.a+=o.sp;o.tw+=.12;o.px=o.ox;o.py=o.oy;var ex=CX+Math.cos(o.a)*RX*o.k,ey=CY+Math.sin(o.a)*RY*o.k;front=Math.sin(o.a)>0;
  if(o.ex>0){o.ox+=o.vx;o.oy+=o.vy;o.vx*=.95;o.vy*=.95;o.ex-=.0065;if(o.ex<.6){var k=.05+(.6-o.ex)*.12;o.ox+=(ex-o.ox)*k;o.oy+=(ey-o.oy)*k}if(o.ex<0)o.ex=0;if(o.ex>.45)front=true}else{o.ox=ex;o.oy=ey}
  var c=front?xf:xb,a=(front?1:.55)*(.7+.3*Math.sin(o.tw));c.globalCompositeOperation='lighter';c.strokeStyle='rgba(245,194,107,'+a*.45+')';c.lineWidth=o.r*.35;c.lineCap='round';c.beginPath();c.moveTo(o.px-(o.ox-o.px)*3,o.py-(o.oy-o.py)*3);c.lineTo(o.ox,o.oy);c.stroke();star(c,o.ox,o.oy,o.r*(front?1:.75),o.c,a)});
 for(var j=P.length-1;j>=0;j--){var e=P[j],c=e.f?xf:xb,lp=++e.l/e.m;if(lp>=1){if(e.cr)for(var n=0;n<2;n++)P.push({x:e.x,y:e.y,vx:rnd(-.7,.7),vy:rnd(-.7,.7),l:0,m:rnd(25,45),c:'#FFF4DC',r:rnd(2,3.5)*S,f:e.f,st:1});P.splice(j,1);continue}
  if(e.st){e.x+=e.vx;e.y+=e.vy;star(c,e.x,e.y,e.r*2*(1-lp*.5),e.c,Math.sin(lp*Math.PI));continue}
  var px=e.x,py=e.y;e.vx*=.955;e.vy=e.vy*.955+.07;e.x+=e.vx;e.y+=e.vy;c.globalAlpha=1-lp;c.strokeStyle=e.c;c.lineWidth=e.r;c.lineCap='round';c.beginPath();c.moveTo(px-e.vx*2.2,py-e.vy*2.2);c.lineTo(e.x,e.y);c.stroke();c.fillStyle='#FFF4DC';c.beginPath();c.arc(e.x,e.y,e.r*.75,0,6.283);c.fill();c.globalAlpha=1}
 xb.globalCompositeOperation=xf.globalCompositeOperation='source-over';requestAnimationFrame(frame)}
function start(){if(!running){running=true;requestAnimationFrame(frame)}}
h1.addEventListener('click',function(){burst();next=270});addEventListener('resize',size);size();setTimeout(size,900);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(size);
onView(hw,function(v){vis=v;if(v)start()},0);start()})();

/* 7 shock */
(function(){var box=document.getElementById('lnxShock');if(!box||RM)return;var cv=box.querySelector('canvas'),timer;
function bolt(x,ax,ay,bx,by,d){var pts=[[ax,ay]],n=10;for(var i=1;i<n;i++){var q=i/n;pts.push([ax+(bx-ax)*q+(Math.random()-.5)*d,ay+(by-ay)*q+(Math.random()-.5)*d])}pts.push([bx,by]);x.beginPath();pts.forEach(function(p,i){i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])});x.stroke();
 if(Math.random()<.6){var k=pts[3+Math.floor(Math.random()*5)];x.save();x.lineWidth*=.5;x.beginPath();x.moveTo(k[0],k[1]);x.lineTo(k[0]+(Math.random()-.5)*90,k[1]+(Math.random()-.5)*70);x.stroke();x.restore()}}
function zap(){var f=fit(cv),x=f.x,W=f.w,H=f.h,fr=0;box.classList.remove('lnx-z');void box.offsetWidth;box.classList.add('lnx-z');
 (function d(){x.clearRect(0,0,W,H);if(fr%3!==2){x.strokeStyle='#FFF4DC';x.shadowColor='#F5C26B';x.shadowBlur=18;x.lineCap='round';for(var b=0;b<3;b++){x.lineWidth=2.2;var s=Math.random()<.5;bolt(x,s?30:W-30,30+Math.random()*(H-60),s?W-30:30,30+Math.random()*(H-60),46)}}if(++fr<16)requestAnimationFrame(d);else x.clearRect(0,0,W,H)})()}
var live=false,lf=0,lx,lW,lH;function crackle(){if(!live){lx&&lx.clearRect(0,0,lW,lH);return}if(lf++%3===0){var f=fit(cv);lx=f.x;lW=f.w;lH=f.h;lx.clearRect(0,0,lW,lH);lx.strokeStyle='rgba(255,244,220,'+(.55+Math.random()*.45)+')';lx.shadowColor='#F5C26B';lx.shadowBlur=14;lx.lineCap='round';lx.lineWidth=1.6+Math.random();
 var n=1+Math.floor(Math.random()*2);for(var b=0;b<n;b++){var side=Math.floor(Math.random()*4),x1,y1,x2,y2;if(side<2){x1=30+Math.random()*(lW-60);y1=side?lH-30:30;x2=x1+(Math.random()-.5)*160;y2=y1+(side?-1:1)*(20+Math.random()*50)}else{y1=30+Math.random()*(lH-60);x1=side===2?30:lW-30;y2=y1+(Math.random()-.5)*90;x2=x1+(side===2?1:-1)*(25+Math.random()*60)}bolt(lx,x1,y1,x2,y2,22)}}requestAnimationFrame(crackle)}
box.addEventListener('click',zap);onView(box,function(v){clearInterval(timer);if(v){if(!live){live=true;requestAnimationFrame(crackle)}}else live=false},.3)})();

/* 8 crack tile */
(function(){var m=document.getElementById('lnxCrk');if(!m||RM)return;var t=m.querySelector('.lnx-t'),b=m.querySelector('.lnx-b'),cr=m.querySelector('.lnx-crack'),q=0;
function up(){q=0;var r=m.getBoundingClientRect(),vh=innerHeight,p=(vh*.8-r.top)/(vh*.35);p=Math.max(0,Math.min(1,p));var c=Math.min(1,p/.35),o=Math.max(0,(p-.35)/.65),e=o*o*(3-2*o);
 cr.style.opacity=(c*(1-e)).toFixed(2);cr.style.transform='scaleX('+c.toFixed(3)+')';t.style.transform='translateY('+(-e*102)+'%)';b.style.transform='translateY('+(e*102)+'%)'}
addEventListener('scroll',function(){if(!q)q=requestAnimationFrame(up)},{passive:true});addEventListener('resize',up);up()})();

/* 9 typing thoughts */
(function(){var p=document.getElementById('lnxThink');if(!p||RM)return;var qs=[].slice.call(p.querySelectorAll('.dk-q')),T=qs.map(function(q){return q.textContent}),done=false;
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
qs.forEach(function(q,i){q.classList.add('lnx-wait');q.innerHTML='<span class="lnx-ghost">'+esc(T[i])+'</span>'});
function go(){var i=0;(function next(){if(i>=qs.length){setTimeout(function(){qs.forEach(function(q,k){q.classList.remove('lnx-old');q.textContent=T[k]})},500);return}
 qs.forEach(function(q,k){if(k<i){q.classList.add('lnx-old');q.textContent=T[k]}});var q=qs[i],s=T[i],j=0,sp=Math.max(7,16-i*3);q.classList.remove('lnx-wait');
 (function type(){j++;q.innerHTML=esc(s.slice(0,j))+'<i class="lnx-cur"></i><span class="lnx-ghost">'+esc(s.slice(j))+'</span>';if(j<s.length)setTimeout(type,sp+Math.random()*sp*.6);else{i++;setTimeout(next,160)}})()})()}
onView(p,function(v){if(v&&!done){done=true;go()}},.2)})();

/* 10 price: 4,400 rolls like a slot machine, gets cut, and 397 drops */
(function(){var sum=document.getElementById('lnSum');if(!sum)return;var box=sum.parentNode,w=document.createElement('span');w.className='lnx-num';box.insertBefore(w,sum);w.appendChild(sum);var n=box.querySelector('.nis');if(n)w.appendChild(n);
 if(RM){sum.textContent='4,400';box.classList.add('lnx-cut');return}
 var D=['4',',','4','0','0'],vals=[4,4,0,0];sum.innerHTML=D.map(function(d){if(d===',')return '<span class="lnx-sc">,</span>';var s='';for(var r=0;r<3;r++)for(var k=0;k<10;k++)s+='<span>'+k+'</span>';return '<span class="lnx-col"><span class="lnx-strip">'+s+'</span></span>'}).join('');
 var strips=[].slice.call(sum.querySelectorAll('.lnx-strip'));
 window.lnxSlot=function(){strips.forEach(function(st,i){st.style.transition='transform '+(.9+i*.3)+'s cubic-bezier(.2,.9,.25,1.05)';st.style.transform='translateY(-'+(20+vals[i])+'em)'});setTimeout(function(){box.classList.add('lnx-cut')},2100)};
 sum.parentNode.parentNode.addEventListener('click',function(){box.classList.remove('lnx-cut');strips.forEach(function(st){st.style.transition='none';st.style.transform='none'});void sum.offsetWidth;window.lnxSlot()})})();
(function(){if(RM)return;var amt=document.querySelector('.ln #lnPrice .amt');if(!amt)return;amt.classList.add('lnx-pre');var cv=document.createElement('canvas');amt.appendChild(cv);var done=false;
function burst(){var f=fit(cv),x=f.x,W=f.w,H=f.h,P=[];for(var i=0;i<80;i++){var a=Math.random()*6.283,s=2+Math.random()*6.5;P.push({x:W/2,y:H/2,vx:Math.cos(a)*s,vy:Math.sin(a)*s-1,l:0,m:40+Math.random()*30,r:1.5+Math.random()*2.2})}
 (function d(){x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';var al=0;P.forEach(function(p){if(p.l++>p.m)return;al++;p.vx*=.95;p.vy=p.vy*.95+.08;p.x+=p.vx;p.y+=p.vy;x.globalAlpha=1-p.l/p.m;x.fillStyle=p.l%6<3?'#FFE3A3':'#F5C26B';x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill()});if(al)requestAnimationFrame(d);else x.clearRect(0,0,W,H)})()}
onView(amt,function(v){if(v&&!done){done=true;amt.classList.add('lnx-drop');setTimeout(burst,380)}},.6)})();

/* 11 words out of the fog */
(function(){var h=document.getElementById('lnxBw');if(!h||RM)return;var k=0;
function wrap(node){[].slice.call(node.childNodes).forEach(function(c){if(c.nodeType===3){var parts=c.textContent.split(/(\s+)/),fr=document.createDocumentFragment();parts.forEach(function(w){if(!w)return;if(/^\s+$/.test(w)){fr.appendChild(document.createTextNode(w));return}var s=document.createElement('span');s.className='lnx-wd';s.style.transitionDelay=(k++*.05)+'s';s.textContent=w;fr.appendChild(s)});node.replaceChild(fr,c)}else if(c.nodeType===1)wrap(c)})}
wrap(h);h.classList.add('lnx-bw');var done=false;onView(h,function(v){if(v&&!done){done=true;h.classList.add('lnx-on')}},.6)})();

/* 12 trail + progress */
(function(){var pr=document.createElement('div');pr.id='lnxProg';document.body.appendChild(pr);var q=0;function pg(){q=0;var d=document.documentElement;pr.style.width=(scrollY/Math.max(1,d.scrollHeight-innerHeight)*100)+'%'}addEventListener('scroll',function(){if(!q)q=requestAnimationFrame(pg)},{passive:true});pg();
if(RM)return;var cv=document.createElement('canvas');cv.id='lnxTrail';document.body.appendChild(cv);var x,W,H,P=[],run=false;function sz(){var f=fit(cv);x=f.x;W=f.w;H=f.h}sz();addEventListener('resize',sz);
function add(px,py){for(var i=0;i<2;i++)P.push({x:px+(Math.random()-.5)*8,y:py+(Math.random()-.5)*8,vx:(Math.random()-.5)*1.2,vy:Math.random()*.8+.2,l:0,m:30+Math.random()*25,r:2+Math.random()*3,c:Math.random()<.5?'#FFE3A3':'#F5C26B'});if(P.length>240)P.splice(0,P.length-240);if(!run){run=true;requestAnimationFrame(loop)}}
function loop(){x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';for(var i=P.length-1;i>=0;i--){var p=P[i];if(++p.l>p.m){P.splice(i,1);continue}p.x+=p.vx;p.y+=p.vy;p.vy+=.03;var a=1-p.l/p.m;x.globalAlpha=a;x.fillStyle=p.c;var r=p.r*(.6+.4*a);x.beginPath();for(var k=0;k<8;k++){var g=k*Math.PI/4,rr=k%2?r*.3:r;x.lineTo(p.x+Math.cos(g)*rr,p.y+Math.sin(g)*rr)}x.closePath();x.fill()}x.globalAlpha=1;if(P.length)requestAnimationFrame(loop);else{run=false;x.clearRect(0,0,W,H)}}
var last=0;addEventListener('pointermove',function(e){var n=performance.now();if(n-last<16)return;last=n;add(e.clientX,e.clientY)},{passive:true});
addEventListener('touchmove',function(e){var t=e.touches[0];if(t)add(t.clientX,t.clientY)},{passive:true})})();
})();
