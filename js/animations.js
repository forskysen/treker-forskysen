/*
 * animations.js
 * Анимации на GSAP: переключение вкладок, закрытие окон, «хлопушка», нажатия, свайп недели, фоновое свечение.
 */
function go(v){if(v===view||busy)return;busy=true;var o=['habits','ideas','stats','settings'],dx=o.indexOf(v)>o.indexOf(view)?30:-30;view=v;
document.querySelectorAll('.tab').forEach(function(t){t.classList.toggle('on',t.dataset.tab===v)});movePill();
gsap.to('#app',{opacity:0,x:-dx,duration:.18,ease:'power2.in',onComplete:function(){render('all');window.scrollTo(0,0);gsap.fromTo('#app',{opacity:0,x:dx},{opacity:1,x:0,duration:.35,ease:'power3.out',onComplete:function(){busy=false}})}})}
function closeSheet(){gsap.to('#sheet',{yPercent:100,duration:.35,ease:'power3.in'});gsap.to('#ov',{backgroundColor:'rgba(0,0,0,0)',duration:.35,onComplete:function(){$('#ov').classList.remove('open');gsap.set('#ov',{clearProps:'backgroundColor'});gsap.set('#sheet',{clearProps:'transform'})}})}
function popRing(id,burst){var r=document.querySelector('[data-act='+id+']');if(!r)return;
if(burst){var b=r.getBoundingClientRect(),cx=b.left+b.width/2,cy=b.top+b.height/2,col=getComputedStyle(r.closest('.card')).getPropertyValue('--c')||'#fff';
for(var i=0;i<10;i++){var p=document.createElement('div');p.style.cssText='position:fixed;left:'+cx+'px;top:'+cy+'px;width:8px;height:8px;margin:-4px;border-radius:50%;pointer-events:none;z-index:30;background:'+col;document.body.appendChild(p);var an=i/10*Math.PI*2,rd=40+Math.random()*30;gsap.to(p,{x:Math.cos(an)*rd,y:Math.sin(an)*rd,opacity:0,scale:.3,duration:.7,ease:'power2.out',onComplete:p.remove.bind(p)})}}
if(r.classList.contains('run'))return;
gsap.fromTo(r,{scale:.7},{scale:1,duration:.6,ease:'elastic.out(1,.45)'});
var s=r.querySelector('svg');if(s&&r.classList.contains('done'))gsap.from(s,{scale:0,rotation:-60,duration:.45,ease:'back.out(3)'})}
function swipe(el){var x0=null;el.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
el.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50){var dr=dx>0?-1:1;off+=dr;render('week',dr)}})}
function burstAt(el,col){var b=el.getBoundingClientRect(),cx=b.left+b.width/2,cy=b.top+b.height/2;for(var i=0;i<12;i++){var q=document.createElement('div');q.style.cssText='position:fixed;z-index:40;pointer-events:none;border-radius:50%;width:8px;height:8px;margin:-4px;left:'+cx+'px;top:'+cy+'px;background:'+col;document.body.appendChild(q);var an=i/12*Math.PI*2,rd=40+Math.random()*30;gsap.to(q,{x:Math.cos(an)*rd,y:Math.sin(an)*rd,opacity:0,scale:.3,duration:.7,ease:'power2.out',onComplete:q.remove.bind(q)})}}
document.addEventListener('pointerdown',function(e){var t=e.target.closest('.ring,.sq,.tab,.day,.btn,.chip,.sw');if(!t||t.classList.contains('run'))return;pressed=t;gsap.to(t,{scale:.9,duration:.12,overwrite:'auto'})});
function rel(){if(pressed){gsap.to(pressed,{scale:1,duration:.4,ease:'back.out(3)',overwrite:'auto'});pressed=null}}
document.addEventListener('pointerup',rel);document.addEventListener('pointercancel',rel);
window.addEventListener('resize',function(){movePill(true)});
(function(){if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
document.querySelectorAll('.amb i').forEach(function(b,i){gsap.to(b,{x:(i%2?-1:1)*(90+i*40),y:(i===1?-1:1)*(70+i*30),scale:1.18,duration:14+i*5,yoyo:true,repeat:-1,ease:'sine.inOut'})});
document.addEventListener('mouseover',function(e){var c=e.target.closest&&e.target.closest('.card');if(!c||c.contains(e.relatedTarget))return;gsap.to(c,{y:-4,duration:.25,ease:'power2.out',overwrite:'auto'})});
document.addEventListener('mouseout',function(e){var c=e.target.closest&&e.target.closest('.card');if(!c||c.contains(e.relatedTarget))return;gsap.to(c,{y:0,duration:.35,ease:'power3.out',overwrite:'auto'})});
})();
