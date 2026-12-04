/*
 * sheet.js
 * Окно создания и редактирования привычки: иконка и свой стикер, тип, цель, расписание, цвет.
 */
function openSheet(id){
edit=id;var h=id?S.habits.find(function(x){return x.id===id}):null;
form=h?JSON.parse(JSON.stringify(h)):{name:'',emoji:'⭐',color:PAL[1],type:'check',goal:1,sched:{t:'daily'},created:key(today)};
sheet()}
function esc2(s){return esc(s).replace(/'/g,'&#39;')}
var EMO2=['☀️','🛏️','🪥','💧','🧘','🏃','📚','💪','🍎','😴','💊','✍️','🧹','🧺','🍳','🛒','🌱','🐶','🚴','🏊','🎸','🎮','💻','📞','🧠','🙏','🥗','☕','🚿','🧼','🪴','🗑️','💰','📝','🎨','🌙','🔥','⭐','❤️','🎯'];
function grabForm(){var n=$('#f-name');if(n)form.name=n.value;var g=$('#f-goal');if(g)form.goal=Math.max(1,parseInt(g.value)||1);
if(form.sched&&form.sched.t==='int'){var iv=$('#f-int');if(iv)form.sched.n=Math.max(1,Math.min(365,parseInt(iv.value)||1));var st=$('#f-start');if(st&&st.value)form.sched.start=st.value}}
function sheet(){
var f=form;if(!f.sched)f.sched={t:'daily'};var sc=f.sched;
var prev=f.img?`<img class='ico' src='${f.img}' alt=''>`:esc(f.emoji);
var h=`<h2>${edit?'Изменить привычку':'Новая привычка'}</h2><label>Название</label><input type='text' id='f-name' value='${esc2(f.name)}' placeholder='Например, Убраться в доме'><label>Иконка или свой стикер</label><div class='icrow'><div class='emprev' id='emprev'>${prev}</div><input type='text' id='f-emo' placeholder='Свой эмодзи' value='${f.img?'':esc2(f.emoji)}' maxlength='10'><button class='chip' data-imgbtn='1' aria-label='Загрузить картинку'>🖼️</button>${f.img?`<button class='chip' data-imgclr='1' aria-label='Убрать картинку'>✕</button>`:''}</div><input type='file' id='f-file' accept='image/*' hidden><div class='row emgrid'>${EMO2.map(function(e){return`<button class='chip${!f.img&&f.emoji===e?' on':''}' data-emo='${e}'>${e}</button>`}).join('')}</div>`;
h+=`<label>Тип</label><div class='seg'>${[['check','Отметка'],['count','Счётчик'],['timer','Таймер']].map(function(t){return`<button class='${f.type===t[0]?'on':''}' data-type='${t[0]}'>${t[1]}</button>`}).join('')}</div>`;
if(f.type!=='check')h+=`<label>${f.type==='count'?'Сколько раз в день':'Сколько минут в день'}</label><input type='number' id='f-goal' min='1' max='999' value='${f.goal}' inputmode='numeric'>`;
h+=`<label>Расписание</label><div class='seg'>${[['daily','Каждый день'],['week','По дням'],['int','Каждые N дн.']].map(function(t){return`<button class='${sc.t===t[0]?'on':''}' data-sch='${t[0]}'>${t[1]}</button>`}).join('')}</div>`;
if(sc.t==='week')h+=`<div class='row' style='margin-top:10px'>${[[1,'Пн'],[2,'Вт'],[3,'Ср'],[4,'Чт'],[5,'Пт'],[6,'Сб'],[0,'Вс']].map(function(w){return`<button class='chip${sc.d.indexOf(w[0])>=0?' on':''}' data-wd='${w[0]}' style='font-size:15px'>${w[1]}</button>`}).join('')}</div>`;
if(sc.t==='int')h+=`<div class='row' style='margin-top:10px;align-items:center'><span>Каждые</span><input type='number' id='f-int' min='1' max='365' value='${sc.n}' inputmode='numeric' style='width:90px'><span>дн., начиная с</span><input type='date' id='f-start' value='${sc.start}' style='flex:1;min-width:140px'></div>`;
h+=`<label>Цвет</label><div class='row'>${PAL.map(function(c){return`<button class='sw${f.color===c?' on':''}' style='background:${c}' data-col='${c}' aria-label='цвет'></button>`}).join('')}</div><button class='btn' data-save='1'>Сохранить</button><button class='btn alt' data-close='1'>Отмена</button>`;
if(edit)h+=`<button class='btn red' data-del='1'>Удалить привычку</button>`;
$('#sheet').innerHTML=h;var ov=$('#ov');if(!ov.classList.contains('open')){ov.classList.add('open');gsap.fromTo('#ov',{backgroundColor:'rgba(0,0,0,0)'},{backgroundColor:'rgba(0,0,0,.55)',duration:.3});gsap.fromTo('#sheet',{yPercent:100},{yPercent:0,duration:.55,ease:'power4.out'});gsap.from('#sheet > *',{y:16,opacity:0,duration:.4,stagger:.035,delay:.1,ease:'power2.out'})}
gsap.from('.chip.on,.sw.on,.seg button.on',{scale:.85,duration:.35,ease:'back.out(3)'})}

document.addEventListener('click',function(e){var t=e.target.closest('[data-sch],[data-wd],[data-imgbtn],[data-imgclr]');if(!t)return;var d=t.dataset;
if(d.sch!==undefined){if(form.sched&&form.sched.t===d.sch)return;grabForm();var dow=today.getDay();form.sched=d.sch==='week'?{t:'week',d:[dow]}:d.sch==='int'?{t:'int',n:2,start:key(today)}:{t:'daily'};sheet()}
else if(d.wd!==undefined){grabForm();var ix=form.sched.d.indexOf(+d.wd);if(ix>=0)form.sched.d.splice(ix,1);else form.sched.d.push(+d.wd);sheet()}
else if(d.imgbtn!==undefined){var fi=$('#f-file');if(fi)fi.click()}
else if(d.imgclr!==undefined){grabForm();form.img=null;sheet()}
});
document.addEventListener('input',function(e){if(e.target.id!=='f-emo'||!form)return;var v=e.target.value.trim(),arr=(window.Intl&&Intl.Segmenter)?Array.from(new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(v),function(s){return s.segment}):Array.from(v);form.emoji=arr[0]||'⭐';form.img=null;var pv=$('#emprev');if(pv)pv.textContent=form.emoji});
document.addEventListener('change',function(e){if(e.target.id!=='f-file')return;var fl=e.target.files&&e.target.files[0];if(!fl)return;var rd=new FileReader();rd.onload=function(){var im=new Image();im.onload=function(){try{var c=document.createElement('canvas'),s=128;c.width=c.height=s;var cx=c.getContext('2d'),k=s/Math.max(im.width,im.height),w=im.width*k,hh=im.height*k;cx.drawImage(im,(s-w)/2,(s-hh)/2,w,hh);grabForm();form.img=c.toDataURL('image/png');sheet()}catch(er){alert('Не удалось загрузить картинку')}};im.onerror=function(){alert('Не удалось открыть картинку')};im.src=rd.result};rd.readAsDataURL(fl)});
