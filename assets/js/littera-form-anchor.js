/* Надёжная навигация к форме заявки.
   Не используем нативную плавную прокрутку по #form: высота блока отзывов
   меняется после асинхронной загрузки внешнего виджета, из-за чего браузер
   может остановить прокрутку на прежней координате — в области отзывов. */
(function () {
  'use strict';

  var formSection = document.getElementById('form');
  var reviewsSection = document.getElementById('reviews');
  if (!formSection) return;

  var alignmentActive = false;
  var alignTimer = null;
  var lastAlignAt = 0;

  function scrollImmediatelyToForm() {
    if (!alignmentActive || window.location.hash !== '#form') return;

    var top = formSection.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop || 0);
    var root = document.documentElement;
    var previousValue = root.style.getPropertyValue('scroll-behavior');
    var previousPriority = root.style.getPropertyPriority('scroll-behavior');

    // Временно отключаем глобальный smooth-scroll, чтобы браузер не прерывал
    // движение к старой координате при изменении высоты виджета отзывов.
    root.style.setProperty('scroll-behavior', 'auto', 'important');
    window.scrollTo(0, Math.max(0, Math.round(top)));
    if (previousValue) {
      root.style.setProperty('scroll-behavior', previousValue, previousPriority);
    } else {
      root.style.removeProperty('scroll-behavior');
    }
    lastAlignAt = Date.now();
  }

  function scheduleAlignment(delay) {
    if (!alignmentActive) return;
    if (alignTimer) window.clearTimeout(alignTimer);
    alignTimer = window.setTimeout(function () {
      alignTimer = null;
      scrollImmediatelyToForm();
    }, typeof delay === 'number' ? delay : 120);
  }

  function activateAlignment() {
    if (window.location.hash !== '#form') return;
    alignmentActive = true;
    // Несколько последовательных измерений закрывают начальную загрузку,
    // применение шрифтов и позднее изменение размеров виджета отзывов.
    scrollImmediatelyToForm();
    scheduleAlignment(80);
    window.setTimeout(function () { scheduleAlignment(80); }, 350);
    window.setTimeout(function () { scheduleAlignment(80); }, 900);
  }

  function goToForm(event) {
    var link = event.target && event.target.closest
      ? event.target.closest('a[href="#form"]')
      : null;
    if (!link) return;

    event.preventDefault();
    if (window.location.hash !== '#form') {
      window.history.pushState(null, '', window.location.pathname + window.location.search + '#form');
    }
    activateAlignment();
  }

  // Перехватываем обе кнопки CTA до нативного перехода по якорю.
  document.addEventListener('click', goToForm, true);

  // Для прямого открытия URL с #form и возврата после POST.
  if (window.location.hash === '#form') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', activateAlignment, { once: true });
    } else {
      activateAlignment();
    }
  }
  window.addEventListener('hashchange', activateAlignment);
  window.addEventListener('pageshow', function () {
    if (window.location.hash === '#form') activateAlignment();
  });

  // Отслеживаем позднюю загрузку/перерисовку отзывов: когда блок меняет
  // высоту, повторно совмещаем верх формы с верхом окна.
  if (window.ResizeObserver) {
    var resizeObserver = new ResizeObserver(function () {
      if (alignmentActive && window.location.hash === '#form') scheduleAlignment(160);
    });
    if (reviewsSection) resizeObserver.observe(reviewsSection);
    resizeObserver.observe(formSection);
  }

  // Пользователь начал самостоятельную прокрутку — больше не вмешиваемся.
  function cancelAlignment() {
    alignmentActive = false;
    if (alignTimer) {
      window.clearTimeout(alignTimer);
      alignTimer = null;
    }
  }
  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(function (name) {
    window.addEventListener(name, function (event) {
      if (name === 'keydown' && !['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) return;
      cancelAlignment();
    }, { passive: true, capture: true });
  });
})();
