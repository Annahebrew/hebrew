(() => {
  'use strict';
  const key = 'annahebrew-analytics-v1';
  let choice = null, started = false;
  try { choice = localStorage.getItem(key); } catch (_) {}
  const box = document.getElementById('analytics-choice');
  const status = document.getElementById('analytics-status');
  function start() {
    if (started || choice !== 'yes') return;
    started = true;
    window.ym = window.ym || function(){ (window.ym.a = window.ym.a || []).push(arguments); };
    window.ym.l = Date.now();
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://mc.yandex.ru/metrika/tag.js?id=115245619';
    document.head.appendChild(script);
    window.ym(115245619, 'init', {clickmap:false, webvisor:false, accurateTrackBounce:true, trackLinks:true, url:location.origin+location.pathname, referrer:document.referrer.split(/[?#]/)[0]});
  }
  function render() {
    box.hidden = choice === 'yes' || choice === 'no';
    status.textContent = choice === 'yes' ? 'Статистика разрешена' : choice === 'no' ? 'Статистика отключена' : 'Выбор не сделан';
  }
  function save(value) {
    choice = value;
    try { localStorage.setItem(key, value); } catch (_) {}
    if (value === 'no' && started) {
      if (typeof window.ym === 'function') window.ym(115245619, 'destruct');
      location.reload();
      return;
    }
    render(); start();
  }
  document.getElementById('analytics-yes').addEventListener('click', () => save('yes'));
  document.getElementById('analytics-no').addEventListener('click', () => save('no'));
  document.getElementById('analytics-settings').addEventListener('click', () => { box.hidden = !box.hidden; });
  render(); start();
})();
