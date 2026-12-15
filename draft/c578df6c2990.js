(function(){
var H=document.documentElement,W=window,dead=0,ok=0;
function fail(){if(dead||ok)return;dead=1;W.__wowWant=0;W.__wowOld=null}
if(!W.__wowWant)return;
var T=setTimeout(fail,6000),B='https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/',L=[['gsap.min.js','sha384-3vCAhD+a3BOliP3QqjQINn6ZWiZxoqu0WFxX5ZQZgqekDZuSb1mJBrrLMmu94H8f'],['ScrollTrigger.min.js','sha384-H2WL1iy/jKQQ7MTHU2hskZKNHTYWWD/KgKE1vCNnaWY8An2ESTh23KN/fTp8XS3j'],['SplitText.min.js','sha384-e98MX/fxZrUXA/6T+aCptryLfHgR2FpEmWxDbbPloHT0Qg79dEXKdLJ/iwD2lzxs']],n=L.length;
L.forEach(function(x,i){var s=document.createElement('script');s.src=B+x[0];s.integrity=x[1];s.crossOrigin='anonymous';s.async=false;
 s.onload=function(){if(--n===0)ready()};s.onerror=function(){if(i<2)fail();else if(--n===0)ready()};(document.head||H).appendChild(s)});
function ready(){if(dead||!W.gsap||!W.ScrollTrigger)return fail();ok=1;clearTimeout(T);document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go()}
function go(){
 var R=document.querySelector('.ln');if(!R)return;
 gsap.registerPlugin(ScrollTrigger);var ST=W.SplitText;if(ST)gsap.registerPlugin(ST);
 ScrollTrigger.config({ignoreMobileResize:true});
 var $=function(s,c){return(c||R).querySelector(s)},$$=function(s,c){return gsap.utils.toArray((c||R).querySelectorAll(s))};
 var EO='expo.out',bar=$('.h6-bar'),barH=function(){return bar?bar.offsetHeight:0};
 R.style.setProperty('--wbh',barH()+'px');
 var fonts=Promise.race([document.fonts&&document.fonts.ready||0,new Promise(function(r){setTimeout(r,350)})]);
 var mm=gsap.matchMedia(),undo=[];
 mm.add('(prefers-reduced-motion: no-preference)',function(ctx){
  R.classList.add('wow-on');
  var later=function(f){fonts.then(function(){if(R.classList.contains('wow-on'))ctx.add(f)})};
  [hero,heads,kinetic,night,loop,ways,light,prod,ladder,price,glass].forEach(function(f){try{f(later)}catch(e){console.warn('wow',e)}});
  later(function(){ScrollTrigger.refresh()});
  return function(){R.classList.remove('wow-on');W.__wowLoop=0;undo.forEach(function(f){try{f()}catch(e){}});undo=[]};
 });
 addEventListener('load',function(){ScrollTrigger.refresh()});
 if(W.MutationObserver)new MutationObserver(function(){if(H.classList.contains('a11y-stop')&&R.classList.contains('wow-on'))mm.revert()}).observe(H,{attributes:true,attributeFilter:['class']});

 /* 1. hero: nothing hidden, nothing jumps; a short pulse on what is already on screen (<0.8s), depth on scroll */
 function hero(later){
  var hs=$('.h6-hero');if(!hs)return;
  var ring=$('.h6-ring',hs),img=ring&&$('img',ring),chips=$$('.h6-chip',hs),acc=$('.h6-h1 .h6-acc',hs);
  if((W.scrollY||0)<hs.offsetHeight*.5){
   var tl=gsap.timeline();
   if(ring)tl.to(ring,{'--rs':1.06,'--ro':1,duration:.3,ease:'power2.out'},0).to(ring,{'--rs':1,duration:.45,ease:'power2.inOut'},.3);
   if(chips.length)tl.to(chips,{scale:1.12,duration:.18,stagger:.08,ease:'power2.out',yoyo:true,repeat:1},.05);
   if(acc){acc.addEventListener('animationend',function(){acc.classList.remove('wow-hsw')},{once:true});acc.classList.add('wow-hsw')}
   undo.push(function(){if(acc)acc.classList.remove('wow-hsw')});
  }
  later(function(){
   gsap.timeline({scrollTrigger:{trigger:hs,start:'top top',end:'bottom top',scrub:.6}})
    .to(img,{yPercent:12,scale:1.08,ease:'none'},0).to(ring,{'--spin':1,ease:'none'},0)
    .to(chips,{y:function(i){return[-60,-30,-90][i%3]},ease:'none'},0)
    .to($('.h6-tx',hs),{y:-30,opacity:.6,ease:'none'},0);
  });
 }
 /* 2. headlines rise word by word + one gold light sweep */
 function heads(later){
  if(!ST)return;
  later(function(){
   $$('h2,h3.hk').forEach(function(h){
    if(h.closest('.h6-hero,.h6-light,#h6Faq,.ln-obj,.h6-founder,[data-wow-skip]')||h.offsetParent===null)return;
    h.removeAttribute('data-r');h.classList.add('in','fx-hin');
    [].slice.call(h.querySelectorAll('.fxw')).forEach(function(w){w.parentNode.replaceChild(document.createTextNode(w.textContent),w)});h.normalize();
    [].slice.call(h.querySelectorAll('span')).forEach(function(x){x.classList.add('fx-hin')});
    h.classList.add('wow-rising');var s=ST.create(h,{type:'words',mask:'words',wordsClass:'wow-split'});
    gsap.from(s.words,{yPercent:120,rotate:4,duration:.85,ease:EO,stagger:.05,
     scrollTrigger:{trigger:h,start:'top 88%',once:true},
     onComplete:function(){s.revert();h.classList.remove('wow-rising');var e=h.querySelector('em');if(e){e.addEventListener('animationend',function(){e.classList.remove('wow-sw')},{once:true});e.classList.add('wow-sw')}}});
   });
  });
 }
 /* 4. "לא נעים לך ___": the scroll types her three endings one under the other; at the end all three stand together.
    No pin (a pinned block left an empty screen above it): it types while it passes through the screen. */
 function kinetic(){
  var k=$('.wow-k');if(!k)return;
  var lines=$$('.wow-k2 .wl',k).map(function(l){return{l:l,c:[].slice.call(l.querySelectorAll('.c'))}}),N=lines.length,o={t:0},bars=$$('.wow-k3 b',k),TY=.62;
  if(!N)return;
  function draw(){var t=o.t,cur=Math.min(N-1,Math.floor(t)),all=t>=N-1+TY+.12;
   lines.forEach(function(q,i){var f=Math.max(0,Math.min(1,(t-i)/TY)),m=Math.round(q.c.length*f);
    q.c.forEach(function(c,j){c.classList.toggle('on',j<m);c.classList.toggle('last',!all&&i===cur&&m>0&&j===m-1);c.classList.toggle('first',!all&&i===cur&&m===0&&j===0)});
    q.l.classList.toggle('dim',!all&&i<cur);
    if(bars[i])bars[i].style.setProperty('--p',f)});
   k.classList.toggle('all',all);
   var q=lines[cur],f=Math.max(0,Math.min(1,(t-cur)/TY));k.style.setProperty('--kg',all?1:f)}
  gsap.to(o,{t:N,duration:N*.7,ease:'none',onUpdate:draw,scrollTrigger:{trigger:k,start:'top 80%',toggleActions:'play none none reset'}});
  draw();
  undo.push(function(){k.classList.remove('all')});
 }
 /* 5. the night falls, the thoughts surface from blur */
 function night(){
  var z=$('.wow-night');if(!z)return;
  gsap.timeline({scrollTrigger:{trigger:z,start:'top 80%',end:'bottom 20%',scrub:.6}})
   .fromTo(z,{'--nt':0},{'--nt':1,duration:.12,ease:'none'}).to(z,{'--nt':1,duration:.76}).to(z,{'--nt':0,duration:.12,ease:'none'});
  $$('.h6-thinks',z).forEach(function(t){t.removeAttribute('data-r');t.classList.add('in')});
  $$('.h6-tb',z).forEach(function(t){
   gsap.fromTo(t,{filter:'blur(10px)',opacity:.1,scale:.92},{filter:'blur(0px)',opacity:1,scale:1,ease:'none',
    scrollTrigger:{trigger:t,start:'top 92%',end:'top 62%',scrub:.5}});
  });
 }
 /* 6. the gold dot goes round with the thumb while the loop passes through the screen (no pin: a pinned loop was
    ~1,000px of frozen screen), each stage lights; a faster 2nd lap thickens the line */
 function loop(){
  var L=$('#lnLoop');return;var sec=L.closest('section');
  W.__wowLoop=1;
  var dot=$('#lnDot',L),halo=$('#lnHalo',L),lr=$('.lr',L),nodes=$$('.node',L),o={a:0};
  function put(){var r=(-90-o.a*360)*Math.PI/180,x=150+118*Math.cos(r),y=150+118*Math.sin(r),k=Math.round(o.a*5)%5;
   dot.setAttribute('cx',x);dot.setAttribute('cy',y);halo.setAttribute('cx',x);halo.setAttribute('cy',y);
   nodes.forEach(function(n,i){n.classList.toggle('on',i===k)});L.classList.toggle('wow-lap2',o.a>1)}
  gsap.timeline({scrollTrigger:{trigger:sec,start:'top 72%',end:'bottom 28%',scrub:.5}})
   .to(o,{a:1,duration:1,ease:'none',onUpdate:put})
   .to(o,{a:2,duration:.45,ease:'power1.in',onUpdate:put})
   .to(lr,{attr:{'stroke-width':3.6},stroke:'#F5C26B',duration:.45,ease:'none'},'<');
  put();
  undo.push(function(){L.classList.remove('wow-lap2')});
 }
 /* 7. the options stack 40px apart (each question stays readable), the older ones sink into the dark and drop their stamp */
 function ways(){
  var c=$$('.ways .way');if(c.length<2)return;var w0=$('.ways');w0.removeAttribute('data-r');w0.classList.add('in');
  var top=barH()+18;c.forEach(function(w,i){w.style.setProperty('--i',i);w.style.setProperty('--wt',top+'px')});
  c.slice(0,-1).forEach(function(w,i){
   gsap.fromTo(w,{scale:1,'--dim':0},{scale:.95,'--dim':.42,ease:'none',transformOrigin:'50% 0%',
    onUpdate:function(){w.classList.toggle('wow-dim',this.progress()>.3)},
    scrollTrigger:{trigger:c[i+1],start:'top 90%',end:function(){return'top '+(top+(i+1)*60)+'px'},scrub:.4}});
  });
  undo.push(function(){c.forEach(function(w){w.style.removeProperty('--i');w.style.removeProperty('--wt');w.classList.remove('wow-dim')})});
 }
 /* 8. the light turns on, then the sentence fills word by word. The circle is fully open before the
    "אני יודעת, כי זה לקח לי 8 שנים" line and the button reach the screen, so they are never cut. */
 function light(later){
  var s=$('.h6-light');if(!s)return;var pu=$('.punch',s);
  gsap.fromTo(s,{clipPath:'circle(6% at 50% 26%)'},{clipPath:'circle(150% at 50% 26%)',ease:'power1.in',
   scrollTrigger:{trigger:s,start:'top bottom',end:function(){var vh=innerHeight,p=pu?pu.getBoundingClientRect().top-s.getBoundingClientRect().top:vh;
    return'top '+Math.round(Math.min(vh-24,Math.max(vh*.6,vh-p+8)))+'px'},scrub:.4}});
  var fill=function(el){if(!el||!ST)return;el.removeAttribute('data-r');el.classList.add('in');
   later(function(){var x=ST.create(el,{type:'words'});
    gsap.fromTo(x.words,{opacity:.16},{opacity:1,ease:'none',stagger:.1,scrollTrigger:{trigger:el,start:'top 80%',end:'bottom 45%',scrub:.4}})})};
  fill($('.hk',s));fill($('.blk .v',s));
 }
 /* 9. "שליטה" and "ברגשות" come in from both sides and meet in a gold glow; a gold line draws between them */
 function prod(){
  var b=$('.wow-prod');if(!b)return;var t1=$('.wow-pt',b),t2=$('.wow-pt.g',b);
  gsap.timeline({scrollTrigger:{trigger:b,start:'top 82%',end:'center 52%',scrub:.5}})
   .fromTo(b,{'--bo':0,'--bs':1.35,'--pl':0},{'--bo':1,'--bs':1,'--pl':1,ease:'none',duration:1},0)
   .fromTo(t1,{xPercent:24,opacity:.3,scale:.84},{xPercent:0,opacity:1,scale:1,ease:'power2.out',duration:.75},0)
   .fromTo(t2,{xPercent:-24,opacity:.3,scale:.84},{xPercent:0,opacity:1,scale:1,ease:'power2.out',duration:.8},.12);
  ScrollTrigger.create({trigger:b,start:'center 50%',once:true,onEnter:function(){
   gsap.fromTo(t2,{textShadow:'0 0 38px rgba(245,194,107,.6), 0 4px 40px rgba(0,0,0,.6)'},{textShadow:'0 0 80px rgba(255,227,163,1), 0 4px 40px rgba(0,0,0,.6)',duration:.45,yoyo:true,repeat:1,ease:'power2.out'})}});
 }
 /* 10. nothing is hidden: the rows and the gold total are on screen from the start. The total is sticky, so it
    shows up as soon as the price card does; at that moment it climbs once from the first row to 8,347 in 0.55s
    (time, not scroll). When the rows reach the screen their amounts light up one after the other (0.5s). */
 function ladder(){
  var ul=$('.r7c-lad'),tot=$('.h8-tot');if(!ul||!tot)return;var box=ul.closest('.r7c-price')||ul,pill=tot.closest('.r7c-tot')||tot;
  var orig=tot.textContent,li=$$('li',ul),fmt=new Intl.NumberFormat('en-US'),bs=li.map(function(l){return $('b',l)}).filter(Boolean);
  var val=li.map(function(l){return+(($('b',l)||{}).textContent||'').replace(/\D/g,'')}),sum=val.reduce(function(x,y){return x+y},0),o={v:sum};
  if(sum&&fmt.format(sum)!==orig.trim())console.warn('wow ladder sum',sum,orig);
  var show=function(){tot.textContent=fmt.format(Math.round(o.v))};
  ScrollTrigger.create({trigger:box,start:'top 96%',once:true,onEnter:function(){
   if(pill.getBoundingClientRect().bottom<0)return;
   gsap.timeline().fromTo(o,{v:val[0]||0},{v:sum,duration:.55,ease:'power2.out',onUpdate:show,onComplete:function(){tot.textContent=orig}})
    .fromTo(tot,{scale:1.14},{scale:1,duration:.3,ease:'power2.out'},.5)}});
  if(bs.length)ScrollTrigger.create({trigger:ul,start:'top 88%',once:true,onEnter:function(){
   gsap.fromTo(bs,{color:'#FFF4DA',textShadow:'0 0 18px rgba(255,227,163,.95)'},{color:'#F5C26B',textShadow:'0 0 0 rgba(255,227,163,0)',duration:.28,stagger:.045,ease:'power1.out',clearProps:'color,textShadow'})}});
  undo.push(function(){gsap.killTweensOf([o,tot].concat(bs));tot.textContent=orig;gsap.set([tot].concat(bs),{clearProps:'all'})});
 }
 /* 11. Lin, 8.12: "8,347, אחריו 4,400 מתחתיו, אחריו 550, אחריו 397, ורק בסוף נטרק 297".
    Lin, 10.12: the money came up too late. So every number is on screen, readable and crossed out from the start;
    each one only slams (from 1.3x to its size, a small shake, the cross re-drawn) in ~0.4s at the moment it reaches
    the screen, and the one above it dims. Arrivals that come together go 0.1s apart, in order (never more than
    0.3s late), so 297 still lands last and biggest, and the whole stack takes well under 0.8s. Nothing waits. */
 function price(){
  var ul=$('.r7c-nots');if(!ul)return;var li=$$('li',ul).filter(function(l){return l.offsetParent!==null});if(!li.length)return;
  var a=$('#lnPrice .amt')||$('.amt'),p=a&&$('[data-pr]',a);
  ul.classList.add('wow-stage');
  var parts=li.map(function(l){return{l:l,x:$('.r7c-x',l),big:$('.h7-big',l),done:0}}),calls=[],next=0;
  function go(fn){var now=gsap.ticker.time,at=Math.min(Math.max(now,next),now+.3);next=at+.1;calls.push(gsap.delayedCall(at-now,fn))}
  function dimPrev(i){if(i>0)gsap.to(parts[i-1].l,{opacity:.62,duration:.25,ease:'power1.out'})}
  function slam(i){var q=parts[i];dimPrev(i);
   gsap.timeline()
    .fromTo(q.big,{scale:1.3},{scale:1,duration:.26,ease:'power3.out'},0)
    .fromTo(q.x,{'--x':0,'--x2':0},{'--x':1,duration:.1,ease:'power2.in'},.12).to(q.x,{'--x2':1,duration:.1,ease:'power2.in'},.22)
    .to(q.l,{keyframes:{x:[-6,5,-3,0]},duration:.18,ease:'none'},.2)}
  parts.forEach(function(q,i){ScrollTrigger.create({trigger:q.l,start:'top 94%',once:true,onEnter:function(){if(!q.done){q.done=1;go(function(){slam(i)})}}})});
  if(p)ScrollTrigger.create({trigger:a,start:'top 94%',once:true,onEnter:function(){go(function(){dimPrev(parts.length);
   gsap.fromTo(p,{scale:1.35},{scale:1,duration:.32,ease:'power3.out'});
   a.classList.remove('h7-slam');void a.offsetWidth;a.classList.add('h7-slam')})}});
  undo.push(function(){calls.forEach(function(c){c.kill()});parts.forEach(function(q){var e=[q.l,q.big,q.x].filter(Boolean);gsap.killTweensOf(e);gsap.set(e,{clearProps:'all'})});
   if(p){gsap.killTweensOf(p);gsap.set(p,{clearProps:'all'})}ul.classList.remove('wow-stage')});
 }
 /* 12. liquid glass top bar: a gold light runs along its edge as you scroll */
 function glass(){
  if(!bar)return;
  gsap.fromTo(bar,{'--gx':'-40%'},{'--gx':'140%',ease:'none',scrollTrigger:{trigger:document.body,start:'top top',end:'bottom bottom',scrub:.3}});
 }
}
})();