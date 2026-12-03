/*
 * schedule.js
 * Расписание привычек: в какие дни привычка нужна и как это подписывается.
 */
function dayWord(n){var a=n%10,b=n%100;return a===1&&b!==11?'день':(a>=2&&a<=4&&(b<12||b>14))?'дня':'дней'}
function due(h,k){var s=h.sched;if(h.created&&k<h.created)return false;if(!s||s.t==='daily')return true;var p=k.split('-'),d=new Date(+p[0],+p[1]-1,+p[2],12);
if(s.t==='week')return s.d.indexOf(d.getDay())>=0;
if(s.t==='int'){var q=(s.start||h.created||k).split('-'),b=new Date(+q[0],+q[1]-1,+q[2],12),diff=Math.round((d-b)/864e5);return diff>=0&&diff%s.n===0}
return true}
function dueList(k){return S.habits.filter(function(h){return due(h,k)||val(h,k)>0})}
function schedText(h){var s=h.sched;if(!s||s.t==='daily')return'Каждый день';
if(s.t==='week'){var d=s.d.slice().sort(function(a,b){return(a||7)-(b||7)});if(d.length===7)return'Каждый день';return d.map(function(x){return WD[x]}).join(', ')}
if(s.t==='int')return s.n===1?'Каждый день':s.n===7?'Раз в неделю':'Каждые '+s.n+' '+dayWord(s.n);return'Каждый день'}
