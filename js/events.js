/*
 * events.js
 * Главный обработчик нажатий: отметки, смена дня, сохранение привычки, импорт и сброс данных.
 */
document.addEventListener('click',function(e){
var t=e.target.closest('[data-wk],[data-tab],[data-day],[data-act],[data-edit],[data-new],[data-emo],[data-type],[data-col],[data-save],[data-close],[data-del],[data-imp],[data-reset]');
if(!t){if(e.target.id==='ov')closeSheet();return}
var d=t.dataset;
if(d.wk){var wd=+d.wk;off+=wd;render('week',wd)}else if(d.tab)go(d.tab);
else if(d.day){if(sel!==d.day){sel=d.day;render('cards')}}
else if(d.new!==undefined)openSheet(null);
else if(d.edit)openSheet(d.edit);
else if(d.act){var h=S.habits.find(function(x){return x.id===d.act});var was=isDone(h,sel);setTimeout(function(){popRing(h.id,!was&&isDone(h,sel))},0);
if(h.type==='check')setVal(h,sel,isDone(h,sel)?0:1);
else if(h.type==='count')setVal(h,sel,isDone(h,sel)?0:val(h,sel)+1);
else{startTimer(h)}
save();render()}
else if(d.emo){grabForm();form.emoji=d.emo;form.img=null;sheet()}
else if(d.type){grabForm();form.type=d.type;sheet()}
else if(d.col){grabForm();form.color=d.col;sheet()}
else if(d.close!==undefined)closeSheet();
else if(d.save!==undefined){grabForm();if(!form.name.trim()){$('#f-name').focus();return}if(form.sched&&form.sched.t==='week'&&!form.sched.d.length){alert('Выбери хотя бы один день недели');return}
form.name=form.name.trim();if(form.type==='check')form.goal=1;
if(edit){var i=S.habits.findIndex(function(x){return x.id===edit});S.habits[i]=Object.assign(S.habits[i],form)}
else{form.id='h'+Date.now().toString(36);S.habits.push(form)}
save();closeSheet();view='habits';render('cards')}
else if(d.del!==undefined){if(confirm('Удалить привычку и её историю?')){if(S.run&&S.run.id===edit)S.run=null;S.habits=S.habits.filter(function(x){return x.id!==edit});save();closeSheet();render('cards')}}
else if(d.imp!==undefined){try{var o=JSON.parse($('#bk').value);if(!o.habits||!o.log)throw 0;S={habits:o.habits,log:o.log,run:null,ideas:o.ideas||[],pick:o.pick||{},freq:o.freq||'mid',next:o.next||''};save();alert('Данные загружены');view='habits';render()}catch(x){alert('Не удалось прочитать текст')}}
else if(d.reset!==undefined){if(confirm('Удалить все привычки и историю?')){S=seed();S.habits=[];S.ideas=[];S.pick={};S.freq='mid';S.next='';save();render()}}
});
