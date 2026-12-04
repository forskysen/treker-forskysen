/*
 * gsap-fallback.js
 * Запасной вариант, если GSAP не загрузился (анимации просто пропускаются), и переключатель «Анимации».
 */
if(!window.gsap){var nf=function(t,a,b){var o=b||a;if(o&&o.onComplete)o.onComplete();return{}};window.gsap={to:nf,from:nf,fromTo:nf,set:function(){},killTweensOf:function(){},globalTimeline:{timeScale:function(){}}}}
try{if(localStorage.getItem('anim_off')==='1')gsap.globalTimeline.timeScale(20)}catch(e){}
