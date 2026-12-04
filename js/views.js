/*
 * views.js
 * Остальные экраны и мелкие виды: статистика, прогресс дня, иконка привычки.
 */
function icoOf(h){return h.img?`<img class='ico' src='${h.img}' alt=''>`:esc(h.emoji)}
function animOff(){try{return localStorage.getItem('anim_off')==='1'}catch(e){return false}}
function progHTML(){var dl=dueList(sel);if(!dl.length)return'';var n=dl.filter(function(x){return isDone(x,sel)}).length,p=Math.round(n/dl.length*100);
return `<div class='prog'><div class='pt'><b>${n} из ${dl.length}</b><span>${n===dl.length?'всё сделано 🎉':'выполнено'}</span><em>${p}%</em></div><div class='pbar'><i style='width:${p}%'></i></div></div>`}
function streak(h){var d=new Date(today),n=0,i=0;while(i<800){var k=key(d);if(due(h,k)||val(h,k)>0){if(isDone(h,k))n++;else if(i>0)break}d=addDays(d,-1);i++}return n}
function statsHTML(){
var h='<div class="top"><span style="width:44px"></span><h1>Статистика</h1><span style="width:44px"></span></div><div class="sec">';
h+='<div class="panel"><h3>Выполнено за 7 дней</h3><div class="bars">';
for(var i=-6;i<=0;i++){var d=addDays(today,i),k=key(d),dl=dueList(k),n=dl.filter(function(x){return isDone(x,k)}).length,p=dl.length?Math.round(n/dl.length*100):0;
h+='<div class="bar"><span>'+p+'%</span><div style="height:'+Math.max(p*0.8,4)+'px"></div><span>'+WD[d.getDay()]+'</span></div>'}
h+='</div></div><div class="panel"><h3>По привычкам</h3>';
if(!S.habits.length)h+='<div class="empty">Нет данных</div>';
S.habits.forEach(function(x){
var c=0,dots='';for(var i=-13;i<=0;i++){var k=key(addDays(today,i)),dn=isDone(x,k);dots+='<u class="'+(dn?'on':'')+'"></u>'}
var tt=0;for(var j=-29;j<=0;j++){var kj=key(addDays(today,j));if(due(x,kj)){tt++;if(isDone(x,kj))c++}}
h+='<div class="srow" style="--c:'+x.color+'"><div class="ic" style="font-size:26px">'+icoOf(x)+'</div><div class="m"><b>'+esc(x.name)+'</b><span>🔥 серия: '+streak(x)+' дн.</span><div class="dots">'+dots+'</div></div><div class="p">'+(tt?Math.round(c/tt*100):0)+'%<div style="font-size:11px;color:var(--mut);font-weight:400">30 дней</div></div></div>'});
return h+'</div></div>'}
