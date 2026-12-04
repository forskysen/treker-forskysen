/*
 * render.js
 * Главная функция отрисовки экрана, шапка и неделя, нижняя панель, анимации появления.
 */
function sub(h,k){var v=val(h,k);
if(h.type==='count')return schedText(h)+', '+v+'/'+h.goal;
if(h.type==='timer'){var run=S.run&&S.run.id===h.id&&S.run.key===k;return schedText(h)+', '+(run?mmss(v)+' / ':Math.floor(v/60)+'/')+h.goal+' мин'}
return schedText(h)}
function title(){if(sel===TK)return'Сегодня';var p=sel.split('-');var d=new Date(+p[0],+p[1]-1,+p[2]);return d.getDate()+'.'+String(d.getMonth()+1).padStart(2,'0')+' · '+WD[d.getDay()]}
function render(anim,dir){
var h='';
if(view==='habits'){
h+='<div class="top"><span style="width:44px"></span><h1>'+title()+'</h1><button class="sq" data-new="1" aria-label="Добавить">'+IC.plus.replace(/#fff/g,'currentColor')+'</button></div>';
h+='<div class="week" id="week"><button class="wk" data-wk="-1" aria-label="Назад">‹</button>';
for(var i=-5;i<=1;i++){var d=addDays(today,i+off*7),k=key(d);
var dl=dueList(k),all=dl.length&&dl.every(function(x){return isDone(x,k)});
h+='<button class="day'+(k===sel?' sel':'')+(all?' full':'')+'" data-day="'+k+'"><span>'+WD[d.getDay()]+'</span><i>'+d.getDate()+'</i></button>'}
h+='<button class="wk" data-wk="1" aria-label="Вперёд">›</button></div>'+progHTML()+'<div class="list">';
if(!S.habits.length)h+='<div class="empty">Привычек пока нет.<br>Нажми «+», чтобы создать первую.</div>';else if(!dueList(sel).length&&!pickFor(sel))h+='<div class="empty">На этот день ничего не запланировано 🌿</div>';h+=ideaCard(sel);
dueList(sel).forEach(function(x){
var dn=isDone(x,sel),run=S.run&&S.run.id===x.id&&S.run.key===sel;
var icon=dn?IC.ok:x.type==='timer'?(run?IC.clock:IC.play):IC.plus;
h+='<div class="card" style="--c:'+x.color+'"><div class="ic">'+icoOf(x)+'</div><button class="tx" data-edit="'+x.id+'"><b>'+esc(x.name)+'</b><span data-sub="'+x.id+'">'+sub(x,sel)+'</span></button><button class="ring'+(dn?' done':'')+(run?' run':'')+'" data-act="'+x.id+'" aria-label="Отметить">'+icon+'</button></div>'});
h+='</div>'}
else if(view==='stats')h=statsHTML();else if(view==='ideas')h=ideasHTML();
else h=settingsHTML();
gsap.killTweensOf('.ring');$('#app').innerHTML=h;
$('#tb').innerHTML=TABS.map(function(t){return'<button class="tab'+(view===t[0]?' on':'')+'" data-tab="'+t[0]+'">'+t[2]+'<span>'+t[1]+'</span></button>'}).join('');
var w=$('#week');if(w)swipe(w);afterRender(anim,dir)}
function $(s){return document.querySelector(s)}
var busy=false,first=true,pressed=null;
function movePill(now){var on=document.querySelector('.tab.on'),nav=$('#tabs');if(!on||!nav)return;var a=on.getBoundingClientRect(),b=nav.getBoundingClientRect();gsap.to('#pill',{x:a.left-b.left-nav.clientLeft,y:a.top-b.top-nav.clientTop,width:a.width,height:a.height,duration:now?0:.5,ease:'power3.out'})}
function afterRender(anim,dir){
movePill(first);first=false;
if(view==='habits'){
if(anim==='all')gsap.from('.top h1',{opacity:0,y:-8,duration:.4});
if(anim==='all'||anim==='week')gsap.from('.day',{x:(dir||0)*40,y:dir?0:-14,opacity:0,duration:.45,stagger:.04,ease:'power3.out'});
if(anim==='all'||anim==='cards')gsap.from('.prog',{y:14,opacity:0,duration:.5});
var pb=document.querySelector('.pbar i');if(pb){var cw=pb.style.width;gsap.fromTo(pb,{width:window.lastP||'0%'},{width:cw,duration:.8,ease:'power3.out'});window.lastP=cw}
if(anim==='all'||anim==='cards')gsap.from('.card',{y:26,opacity:0,scale:.96,duration:.5,stagger:.07,ease:'power3.out'});
if(anim==='cards')gsap.from('.day.sel',{scale:.85,duration:.45,ease:'back.out(3)'});
if(document.querySelector('.ring.run'))gsap.to('.ring.run',{scale:1.1,duration:.7,yoyo:true,repeat:-1,ease:'sine.inOut'});
}else if(anim==='all'){
gsap.from('.panel',{y:24,opacity:0,duration:.5,stagger:.1,ease:'power3.out'});
if(view==='stats'){gsap.from('.bar div',{height:0,duration:.9,stagger:.06,delay:.15,ease:'power3.out'});gsap.from('.srow',{x:-16,opacity:0,duration:.4,stagger:.05,delay:.2});gsap.from('.dots u',{scale:0,duration:.3,stagger:.004,delay:.3})}
}}
