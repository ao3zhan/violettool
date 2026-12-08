(function () {
  'use strict';

  var menuButton = document.querySelector('.menu-toggle');
  var menu = document.getElementById('main-menu');

  function closeMenu() {
    if (!menuButton || !menu) return;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', '展开导航菜单');
    menu.classList.remove('is-open');
  }

  if (menuButton && menu) {
    menuButton.addEventListener('click', function () {
      var willOpen = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(willOpen));
      menuButton.setAttribute('aria-label', willOpen ? '关闭导航菜单' : '展开导航菜单');
      menu.classList.toggle('is-open', willOpen);
    });

    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) closeMenu();
    });
  }

  function pad(value) {
    return String(value).padStart(2, '0');
  }

  var today = new Date();
  var base = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  document.querySelectorAll('time[data-day-offset]').forEach(function (time) {
    var date = new Date(base.getTime());
    date.setDate(date.getDate() - Number(time.getAttribute('data-day-offset')));
    var clock = time.getAttribute('data-time') || '20:00:00';
    var value = date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
    time.setAttribute('datetime', value + 'T' + clock + '+08:00');
    time.textContent = value + ' ' + clock;
  });

  var backTop = document.getElementById('interaction-back-top');
  if (backTop) {
    backTop.addEventListener('click', function () {
      var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });

    var toggleBackTop = function () {
      backTop.classList.toggle('is-visible', window.pageYOffset > 480);
    };
    window.addEventListener('scroll', toggleBackTop, { passive: true });
    toggleBackTop();
  }

  var year = document.getElementById('copyright-year');
  if (year) year.textContent = String(today.getFullYear());
}());
