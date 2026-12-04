/*
 * settings.js
 * Экран «Настройки»: переключатель анимаций, перенос данных (экспорт/импорт), сброс.
 */
function settingsHTML(){
return'<div class="top"><span style="width:44px"></span><h1>Настройки</h1><span style="width:44px"></span></div><div class="sec"><div class="panel"><h3>Анимации</h3><div class="seg"><button class="'+(animOff()?'':'on')+'" data-anim="on">Включены</button><button class="'+(animOff()?'on':'')+'" data-anim="off">Выключены</button></div></div><div class="panel"><h3>Перенос данных</h3><div style="color:var(--mut);font-size:14px;margin-bottom:10px">Данные хранятся только в этом браузере. Скопируй текст ниже, чтобы сохранить копию, или вставь свой и нажми «Загрузить».</div><textarea id="bk">'+esc(JSON.stringify({habits:S.habits,log:S.log,ideas:S.ideas,pick:S.pick,freq:S.freq,next:S.next}))+'</textarea><button class="btn" data-imp="1">Загрузить из текста</button><button class="btn alt" data-reset="1">Сбросить всё</button></div></div>'}

document.addEventListener('click',function(e){var t=e.target.closest('[data-anim]');if(!t)return;var d=t.dataset;
if(d.anim){try{localStorage.setItem('anim_off',d.anim==='off'?'1':'0')}catch(e){}gsap.globalTimeline.timeScale(d.anim==='off'?20:1);render()}
});
