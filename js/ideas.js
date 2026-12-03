/*
 * ideas.js
 * Вкладка «Идеи»: случайная задача дня, список идей, обработчики кнопок.
 */
function gap(){var r={fast:[1,2],mid:[2,3],slow:[4,6]}[S.freq]||[2,3];return r[0]+Math.floor(Math.random()*(r[1]-r[0]+1))}
function pickFor(k){var id=S.pick[k];if(!id)return null;return S.ideas.find(function(i){return i.id===id})||null}
function ensurePick(){if(S.pick[TK]!==undefined)return;if(S.next&&TK<S.next)return;var pool=S.ideas.filter(function(i){return!i.done});if(!pool.length)return;var alt=pool.filter(function(i){return i.id!==S.lastId});if(alt.length)pool=alt;var it=pool[Math.floor(Math.random()*pool.length)];S.pick[TK]=it.id;S.lastId=it.id;S.next=key(addDays(today,gap()));save()}
function ideaCard(k){if(k===TK)ensurePick();var it=pickFor(k);if(!it)return'';var live=k===TK&&!it.done;
return `<div class='card idea${it.done?' did':''}' style='--c:#ec4899'><div class='ic'>✨</div><div class='tx'><span class='tag'>${k===TK?'Попробуй сегодня':'Задача дня'}</span><b>${esc(it.text)}</b></div>${live?`<button class='mini' data-idea='skip' aria-label='Другая задача'>↻</button><button class='ring' data-idea='done' aria-label='Сделал'>${IC.ok}</button>`:it.done?`<span class='ring done'>${IC.ok}</span>`:''}</div>`}
function ideasHTML(){var open=S.ideas.filter(function(i){return!i.done}).length;
var h=`<div class='top'><span style='width:44px'></span><h1>Идеи и задачи</h1><span style='width:44px'></span></div><div class='sec'>`;
h+=`<div class='panel'><h3>Новая идея</h3><div class='addrow'><input type='text' id='i-new' placeholder='Что хочется попробовать?' maxlength='140'><button class='btn addb' data-iadd='1' aria-label='Добавить'>+</button></div><div class='hint'>Приложение само будет предлагать одну из этих задач в случайный день.</div><label>Как часто предлагать</label><div class='seg s3'>${[['fast','Чаще · 1–2 дня'],['mid','2–3 дня'],['slow','Реже · 4–6']].map(function(t){return`<button class='${S.freq===t[0]?'on':''}' data-ifreq='${t[0]}'>${t[1]}</button>`}).join('')}</div>${open?`<button class='btn alt' data-inow='1'>🎲 Предложить сейчас</button>`:''}</div>`;
h+=`<div class='panel'><h3>Список · осталось ${open}</h3>`;
if(!S.ideas.length)h+=`<div class='hint' style='margin:0'>Пока пусто. Запиши первую идею выше ✨</div>`;
S.ideas.forEach(function(i){h+=`<div class='irow'><button class='ichk${i.done?' on':''}' data-itoggle='${i.id}' aria-label='Отметить'>${i.done?'✓':''}</button><span class='itx${i.done?' dn':''}'>${esc(i.text)}${S.pick[TK]===i.id&&!i.done?`<span class='tdy'>сегодня</span>`:''}</span><button class='idel' data-idelete='${i.id}' aria-label='Удалить'>✕</button></div>`});
return h+'</div></div>'}

document.addEventListener('click',function(e){var t=e.target.closest('[data-iadd],[data-itoggle],[data-idelete],[data-ifreq],[data-inow],[data-idea]');if(!t)return;var d=t.dataset;
if(d.iadd!==undefined){var inp=$('#i-new'),v=inp.value.trim();if(!v){inp.focus();return}S.ideas.unshift({id:'i'+Date.now().toString(36),text:v,done:false});save();render();var nn=$('#i-new');if(nn)nn.focus()}
else if(d.itoggle){var a=S.ideas.find(function(i){return i.id===d.itoggle});if(a){a.done=!a.done;save();render()}}
else if(d.idelete){S.ideas=S.ideas.filter(function(i){return i.id!==d.idelete});Object.keys(S.pick).forEach(function(k){if(S.pick[k]===d.idelete)delete S.pick[k]});save();render()}
else if(d.ifreq){S.freq=d.ifreq;save();render()}
else if(d.inow!==undefined){var cur=pickFor(TK),pool=S.ideas.filter(function(i){return!i.done&&(!cur||i.id!==cur.id)});if(!pool.length&&!(cur&&!cur.done)){alert('Нет невыполненных идей');return}if(pool.length){var pk=pool[Math.floor(Math.random()*pool.length)];S.pick[TK]=pk.id;S.lastId=pk.id}S.next=key(addDays(today,gap()));save();sel=TK;if(view==='habits')render('cards');else go('habits')}
else if(d.idea==='done'){var it=pickFor(TK);if(!it)return;burstAt(t,'#ec4899');it.done=true;save();setTimeout(function(){render('cards')},380)}
else if(d.idea==='skip'){var c2=pickFor(TK),pl=S.ideas.filter(function(i){return!i.done&&(!c2||i.id!==c2.id)});if(!pl.length){alert('Других невыполненных задач нет. Добавь новые во вкладке «Идеи».');return}var np=pl[Math.floor(Math.random()*pl.length)];S.pick[TK]=np.id;S.lastId=np.id;save();render();gsap.from('.card.idea',{y:-20,opacity:0,scale:.9,duration:.5,ease:'back.out(2)'})}
});
document.addEventListener('keydown',function(e){if(e.target&&e.target.id==='i-new'&&e.key==='Enter'){e.preventDefault();var b=document.querySelector('[data-iadd]');if(b)b.click()}});
