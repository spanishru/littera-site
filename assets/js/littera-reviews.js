(function () {
  'use strict';

  var root = document.getElementById('littera-google-reviews');
  if (!root) return;

  var fallback = document.querySelector('.littera-revys-widget');
  var pageSize = 9;
  var visibleCount = pageSize;
  var reviews = [];
  var currentLocale = document.documentElement.lang || 'ru';

  try {
    var savedLocale = localStorage.getItem('littera_lang');
    if (savedLocale) currentLocale = savedLocale;
  } catch (e) {}

  function make(tag, className, value) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined && value !== null) node.textContent = String(value);
    return node;
  }

  function formatDate(value) {
    if (!value) return '';
    var date = new Date(value);
    if (isNaN(date.getTime())) return '';
    try {
      return new Intl.DateTimeFormat(currentLocale, {
        year: 'numeric', month: 'long', day: 'numeric'
      }).format(date);
    } catch (e) {
      return new Intl.DateTimeFormat('ru-RU', {
        year: 'numeric', month: 'long', day: 'numeric'
      }).format(date);
    }
  }

  function makeGoogleLink() {
    var link = make('a', 'littera-google-review-source', 'Открыть отзыв в Google');
    link.href = 'https://search.google.com/local/reviews?placeid=ChIJOSS99M8lqF0RI0w9NQ4JKc0';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }

  function renderReview(review) {
    var card = make('article', 'littera-google-review-card');
    var head = make('div', 'littera-google-review-head');

    if (typeof review.photo === 'string' && review.photo.indexOf('https://lh3.googleusercontent.com/') === 0) {
      var avatar = make('img', 'littera-google-review-avatar');
      avatar.src = review.photo;
      avatar.alt = '';
      avatar.loading = 'lazy';
      avatar.referrerPolicy = 'no-referrer';
      head.appendChild(avatar);
    }

    var identity = make('div', 'littera-google-review-identity');
    identity.appendChild(make('strong', 'littera-google-review-author', review.author || 'Google user'));
    if (review.publishedAt) {
      var time = make('time', 'littera-google-review-date', formatDate(review.publishedAt));
      time.dateTime = review.publishedAt;
      identity.appendChild(time);
    }
    head.appendChild(identity);
    card.appendChild(head);

    card.appendChild(make('div', 'littera-google-review-stars',
      '★'.repeat(Number(review.rating)) + '☆'.repeat(5 - Number(review.rating))));

    if (review.hasText && typeof review.text === 'string' && review.text.trim()) {
      var body = make('p', 'littera-google-review-text', review.text);
      card.appendChild(body);

      if (typeof review.translation === 'string' && review.translation.trim()) {
        var translationBar = make('div', 'littera-google-review-translation');
        var state = make('span', 'littera-google-review-translation-label', 'Оригинал');
        var toggle = make('button', 'littera-google-review-translation-toggle', 'Показать перевод Google');
        toggle.type = 'button';
        toggle.addEventListener('click', function () {
          var showingTranslation = body.textContent === review.text;
          body.textContent = showingTranslation ? review.translation : review.text;
          state.textContent = showingTranslation ? 'Перевод Google' : 'Оригинал';
          toggle.textContent = showingTranslation ? 'Показать оригинал' : 'Показать перевод Google';
        });
        translationBar.appendChild(state);
        translationBar.appendChild(toggle);
        card.appendChild(translationBar);
      }
    } else {
      card.appendChild(make('p', 'littera-google-review-no-text', 'Текстовый комментарий не оставлен.'));
    }

    if (typeof review.reply === 'string' && review.reply.trim()) {
      var reply = make('div', 'littera-google-review-reply');
      reply.appendChild(make('strong', 'littera-google-review-reply-title', 'Ответ бюро переводов Littera'));
      reply.appendChild(make('p', 'littera-google-review-reply-text', review.reply.trim()));
      if (review.replyPublishedAt) {
        reply.appendChild(make('time', 'littera-google-review-reply-date',
          'Ответ от ' + formatDate(review.replyPublishedAt)));
      }
      card.appendChild(reply);
    }

    card.appendChild(makeGoogleLink());
    return card;
  }

  function render() {
    root.textContent = '';
    if (!reviews.length) {
      root.appendChild(make('p', 'littera-google-review-status', 'Отзывы Google пока не удалось загрузить.'));
      return;
    }

    var total = reviews.length;
    var totalRating = reviews.reduce(function (sum, review) {
      return sum + Number(review.rating);
    }, 0);
    var average = (totalRating / total).toFixed(2).replace('.', ',');

    var summary = make('div', 'littera-google-review-summary');
    var score = make('strong', 'littera-google-review-average', average);
    summary.appendChild(score);
    summary.appendChild(make('span', 'littera-google-review-summary-stars', '★★★★★'));
    summary.appendChild(make('span', 'littera-google-review-summary-count', 'На основе ' + total + ' отзывов Google'));
    root.appendChild(summary);

    var list = make('div', 'littera-google-review-list');
    reviews.slice(0, visibleCount).forEach(function (review) {
      list.appendChild(renderReview(review));
    });
    root.appendChild(list);

    if (visibleCount < total) {
      var moreWrap = make('div', 'littera-google-review-more-wrap');
      var more = make('button', 'littera-google-review-more',
        'Показать ещё отзывы (' + (total - visibleCount) + ')');
      more.type = 'button';
      more.addEventListener('click', function () {
        visibleCount = Math.min(visibleCount + pageSize, total);
        render();
      });
      moreWrap.appendChild(more);
      root.appendChild(moreWrap);
    }
  }

  fetch('/assets/data/reviews.json', { credentials: 'same-origin', cache: 'no-cache' })
    .then(function (response) {
      if (!response.ok) throw new Error('Reviews unavailable');
      return response.json();
    })
    .then(function (payload) {
      var sourceReviews = Array.isArray(payload) ? payload : payload && payload.reviews;
      if (!Array.isArray(sourceReviews)) throw new Error('Invalid reviews data');

      reviews = sourceReviews.filter(function (review) {
        return review &&
          typeof review.id === 'string' &&
          typeof review.author === 'string' &&
          Number.isInteger(Number(review.rating)) &&
          Number(review.rating) >= 1 && Number(review.rating) <= 5;
      }).sort(function (a, b) {
        return new Date(b.publishedAt || 0).getTime() - new Date(a.publishedAt || 0).getTime();
      });

      if (!reviews.length) throw new Error('No valid reviews');
      render();
    })
    .catch(function () {
      root.textContent = 'Не удалось загрузить список отзывов Google.';
      if (fallback) fallback.hidden = false;
    });
})();