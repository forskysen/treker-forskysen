/*
 * keyboard.js
 * Горячие клавиши для компьютера: Esc, Пробел, стрелки.
 */
document.addEventListener('keydown',function(e){
var tg=(e.target&&e.target.tagName)||'';
if(e.key==='Escape'){if(TM.h)closeTimer();else if($('#ov').classList.contains('open'))closeSheet()}
else if(TM.h&&(e.key===' '||e.key==='Enter')&&!e.target.closest('button')){e.preventDefault();var pb=document.querySelector('[data-tmpause]');if(pb)pb.click()}
else if(!TM.h&&view==='habits'&&!$('#ov').classList.contains('open')&&!/INPUT|TEXTAREA/.test(tg)){if(e.key==='ArrowLeft'){off--;render('week',-1)}else if(e.key==='ArrowRight'){off++;render('week',1)}}
});
