/*
 * timer.js
 * Окно таймера с дугой и обновление времени на карточке.
 */
var TM={h:null,key:null,rem:true,L:0,sec:-1,lit:-1,cel:false,run:undefined,k:{v:0},raf:0};
var TA0=220,TSW=280,TR=120,TN=48;
function tpt(a,r){var t=a*Math.PI/180;return[150+r*Math.sin(t),150-r*Math.cos(t)]}
function tmTot(){var h=TM.h;return(S.run&&S.run.id===h.id&&S.run.key===TM.key)?S.run.base+(Date.now()-S.run.start)/1000:val(h,TM.key)}
function startTimer(h){if(!(S.run&&S.run.id===h.id&&S.run.key===sel)){var b=val(h,sel);stopRun();S.run={id:h.id,key:sel,start:Date.now(),base:b}}save();openTimer(h,sel)}
function openTimer(h,k){
TM.h=h;TM.key=k;TM.sec=-1;TM.lit=-1;TM.run=undefined;TM.rem=true;TM.cel=isDone(h,k);TM.k.v=0;TM.L=TR*TSW*Math.PI/180;
var L=TM.L,p0=tpt(TA0,TR),p1=tpt(TA0+TSW,TR);
var d='M'+p0[0].toFixed(2)+' '+p0[1].toFixed(2)+'A'+TR+' '+TR+' 0 1 1 '+p1[0].toFixed(2)+' '+p1[1].toFixed(2);
var tk='';for(var i=0;i<TN;i++){var a=TA0+TSW*i/(TN-1),o=tpt(a,TR+17),n=tpt(a,TR+(i%6===0?30:24));tk+=`<line class='tk' x1='${o[0].toFixed(1)}' y1='${o[1].toFixed(1)}' x2='${n[0].toFixed(1)}' y2='${n[1].toFixed(1)}'/>`}
var el=document.getElementById('tm');if(!el){el=document.createElement('div');el.id='tm';document.body.appendChild(el)}
el.style.setProperty('--c',h.color);el.classList.remove('paused');
var ds=`stroke-dasharray:${L} ${L};stroke-dashoffset:${L}`;
el.innerHTML=`<div class='tmglow'></div><button class='tmx' data-tmclose='1' aria-label='Закрыть'><svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.5' stroke-linecap='round'><path d='M6 6l12 12M18 6L6 18'/></svg></button><div class='tmname'>${esc(h.name)}</div><div class='gauge'><svg viewBox='-10 -10 320 320'><defs><linearGradient id='gg' gradientUnits='userSpaceOnUse' x1='40' y1='250' x2='260' y2='50'><stop offset='0' style='stop-color:color-mix(in srgb,var(--c) 45%,#fff)'/><stop offset='1' style='stop-color:var(--c)'/></linearGradient><filter id='gl' x='-30%' y='-30%' width='160%' height='160%'><feGaussianBlur stdDeviation='7'/></filter></defs>${tk}<path class='trk' d='${d}'/><path class='prg gl' filter='url(#gl)' style='${ds}' d='${d}'/><path class='prg main' style='${ds}' d='${d}'/><circle class='knob' r='10' cx='${p0[0]}' cy='${p0[1]}'/><circle class='knob2' r='4.5' cx='${p0[0]}' cy='${p0[1]}'/></svg><div class='gc' data-tmmode='1'><div class='ge'>${icoOf(h)}</div><div class='gt'>0:00</div><div class='gs'></div><div class='gm'></div></div></div><div class='tmbtns'><button class='tb2' data-tmpause='1'></button><button class='tb2 fin' data-tmfin='1'>Завершить</button></div>`;
el.style.display='flex';
gsap.fromTo(el,{opacity:0},{opacity:1,duration:.35});
gsap.fromTo('#tm .gauge',{scale:.7,opacity:0},{scale:1,opacity:1,duration:.7,ease:'back.out(1.6)'});
gsap.to(TM.k,{v:1,duration:1.3,ease:'power3.out'});
gsap.from('#tm .tk',{opacity:0,duration:.4,stagger:.012,delay:.1,clearProps:'opacity'});
gsap.from('#tm .tmname,#tm .tmbtns > *',{y:20,opacity:0,duration:.5,stagger:.08,delay:.2,ease:'power3.out'});
gsap.to('#tm .tmglow',{scale:1.18,opacity:.9,duration:2.6,yoyo:true,repeat:-1,ease:'sine.inOut'});
gsap.to('#tm .knob',{attr:{r:13},duration:.8,yoyo:true,repeat:-1,ease:'sine.inOut'});
cancelAnimationFrame(TM.raf);(function loop(){if(!TM.h)return;tmUpdate();TM.raf=requestAnimationFrame(loop)})()}
function tmUpdate(){var h=TM.h,el=document.getElementById('tm');if(!h||!el)return;
var tot=tmTot(),g=goal(h),p=Math.min(tot/g,1)*TM.k.v,off=TM.L*(1-p);
var m=el.querySelector('.prg.main'),gl=el.querySelector('.prg.gl');m.style.strokeDashoffset=off;gl.style.strokeDashoffset=off;
var pp=tpt(TA0+TSW*p,TR),kn=el.querySelector('.knob'),k2=el.querySelector('.knob2');kn.setAttribute('cx',pp[0]);kn.setAttribute('cy',pp[1]);k2.setAttribute('cx',pp[0]);k2.setAttribute('cy',pp[1]);
var lit=p<=0?0:Math.min(TN,Math.floor(p*(TN-1))+1);
if(lit!==TM.lit){el.querySelectorAll('.tk').forEach(function(t,i){t.classList.toggle('on',i<lit)});TM.lit=lit}
var run=!!(S.run&&S.run.id===h.id&&S.run.key===TM.key);
if(run!==TM.run){TM.run=run;el.classList.toggle('paused',!run);el.querySelector('[data-tmpause]').innerHTML=(run?IC.pause:IC.play).replace(/#fff/g,'currentColor')+(run?'Пауза':'Продолжить');TM.sec=-1}
var sec=Math.floor(tot);
if(sec!==TM.sec){TM.sec=sec;var over=tot>=g;
el.querySelector('.gt').textContent=over?'+'+mmss(Math.floor(tot-g)):mmss(TM.rem?Math.ceil(g-tot):sec);
el.querySelector('.gs').textContent=over?'Цель выполнена ✓':!run?'пауза':TM.rem?'осталось':'потрачено';
el.querySelector('.gm').textContent=over?'всего '+mmss(sec):'из '+h.goal+' мин';
if(over&&!TM.cel){TM.cel=true;tmCelebrate()}}}
function tmCelebrate(){var g=document.querySelector('#tm .gauge');if(!g)return;var b=g.getBoundingClientRect(),cx=b.left+b.width/2,cy=b.top+b.height/2;
for(var i=0;i<18;i++){var q=document.createElement('div');q.style.cssText='position:fixed;z-index:40;pointer-events:none;border-radius:50%;width:9px;height:9px;margin:-4px;left:'+cx+'px;top:'+cy+'px;background:'+TM.h.color;document.body.appendChild(q);var an=i/18*Math.PI*2,rd=110+Math.random()*80;gsap.to(q,{x:Math.cos(an)*rd,y:Math.sin(an)*rd,opacity:0,scale:.2,duration:1,ease:'power2.out',onComplete:q.remove.bind(q)})}
gsap.fromTo(g,{scale:1},{scale:1.07,duration:.25,yoyo:true,repeat:1,ease:'power2.out'});
try{if(navigator.vibrate)navigator.vibrate(60)}catch(e){}}
function closeTimer(){var el=document.getElementById('tm');if(!el||!TM.h)return;cancelAnimationFrame(TM.raf);TM.h=null;gsap.killTweensOf('#tm .tmglow');gsap.killTweensOf('#tm .knob');
gsap.to(el,{opacity:0,scale:1.04,duration:.3,ease:'power2.in',onComplete:function(){el.style.display='none';gsap.set(el,{clearProps:'transform,opacity'})}});render()}
document.addEventListener('click',function(e){var t=e.target.closest('[data-tmclose],[data-tmpause],[data-tmfin],[data-tmmode]');if(!t||!TM.h)return;
if(t.dataset.tmclose)closeTimer();
else if(t.dataset.tmpause){var h=TM.h,run=S.run&&S.run.id===h.id&&S.run.key===TM.key;if(run)stopRun();else{var b=val(h,TM.key);stopRun();S.run={id:h.id,key:TM.key,start:Date.now(),base:b}}save();render()}
else if(t.dataset.tmfin){stopRun();save();closeTimer()}
else if(t.dataset.tmmode){TM.rem=!TM.rem;TM.sec=-1;gsap.fromTo('#tm .gt',{scale:.88},{scale:1,duration:.45,ease:'back.out(3)'})}
});
setInterval(function(){if(!S.run||view!=='habits'||S.run.key!==sel)return;var h=S.habits.find(function(x){return x.id===S.run.id});if(!h)return;var s=document.querySelector('[data-sub='+h.id+']');if(s)s.textContent=sub(h,sel);var r=document.querySelector('[data-act='+h.id+']');if(r&&r.classList.contains('done')!==isDone(h,sel)){render();popRing(h.id,true)}},1000);
