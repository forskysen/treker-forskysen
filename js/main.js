/*
 * main.js
 * Точка входа: первая отрисовка и регистрация офлайн-режима.
 */
render('all');

if('serviceWorker' in navigator&&location.protocol==='https:'){
  window.addEventListener('load',function(){try{navigator.serviceWorker.register('sw.js').catch(function(){})}catch(e){}});
}
