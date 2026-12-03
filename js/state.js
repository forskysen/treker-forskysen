/*
 * state.js
 * Состояние приложения (localStorage), стартовый набор привычек, работа с датами, подсчёт выполнения, секундомер.
 */
function seed(){return{habits:[
{id:'a1',name:'Встать с кровати',emoji:'☀️',color:'#f59e0b',type:'check',goal:1},
{id:'a2',name:'Заправить кровать',emoji:'🛏️',color:'#a855f7',type:'check',goal:1},
{id:'a3',name:'Умыться',emoji:'💧',color:'#22a58a',type:'check',goal:1},
{id:'a4',name:'Почистить зубы',emoji:'🪥',color:'#22a58a',type:'count',goal:2},
{id:'a5',name:'Растяжка',emoji:'🧘',color:'#22a58a',type:'timer',goal:5}],log:{},run:null}}
var S;try{S=JSON.parse(localStorage.getItem('habits_v1'))}catch(e){}
if(!S||!S.habits)S=seed();S.ideas=S.ideas||[];S.pick=S.pick||{};S.freq=S.freq||'mid';S.next=S.next||'';
function save(){try{localStorage.setItem('habits_v1',JSON.stringify(S))}catch(e){}}
function key(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function addDays(d,n){var x=new Date(d);x.setDate(x.getDate()+n);return x}
var today=new Date();today.setHours(12,0,0,0);
var TK=key(today),sel=TK,off=0,view='habits',edit=null,form=null;
function elapsed(){return S.run?Math.floor((Date.now()-S.run.start)/1000):0}
function val(h,k){if(S.run&&S.run.id===h.id&&S.run.key===k)return S.run.base+elapsed();return(S.log[k]&&S.log[k][h.id])||0}
function goal(h){return h.type==='timer'?h.goal*60:h.type==='count'?h.goal:1}
function isDone(h,k){return val(h,k)>=goal(h)}
function setVal(h,k,v){(S.log[k]=S.log[k]||{})[h.id]=v}
function stopRun(){if(!S.run)return;var h=S.habits.find(function(x){return x.id===S.run.id});if(h)setVal(h,S.run.key,S.run.base+elapsed());S.run=null}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function mmss(s){return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
