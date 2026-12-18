(function () {
  'use strict';
  var root = document.getElementById('littera-manual-reviews');
  if (!root) return;

  var allowedSources = {
    'Google': 'https://www.google.com/maps/',
    '2ГИС': 'https://2gis.ru/',
    'Яндекс': 'https://yandex.ru/maps/'
  };

  function addText(parent, tag, className, value) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = value;
    parent.appendChild(node);
    return node;
  }

  fetch('/assets/data/reviews.json', { credentials: 'same-origin', cache: 'no-cache' })
    .then(function (response) {
      if (!response.ok) throw new Error('Reviews unavailable');
      return response.json();
    })
    .then(function (reviews) {
      if (!Array.isArray(reviews)) throw new Error('Invalid reviews data');
      var valid = reviews.filter(function (r) {
        return r && typeof r.author === 'string' && typeof r.text === 'string' &&
          typeof r.source === 'string' && allowedSources[r.source] &&
          Number.isInteger(Number(r.rating)) && Number(r.rating) >= 1 && Number(r.rating) <= 5;
      });
      if (!valid.length) return;
      valid.forEach(function (review) {
        var card = document.createElement('article');
        card.className = 'littera-review-card';
        addText(card, 'h3', '', review.author.slice(0, 100));
        addText(card, 'div', 'littera-review-meta', String(review.date || ''));
        addText(card, 'div', 'littera-review-stars', '★'.repeat(Number(review.rating)) + '☆'.repeat(5 - Number(review.rating)));
        addText(card, 'p', 'littera-review-text', review.text.slice(0, 4000));
        var source = document.createElement('a');
        source.className = 'littera-review-source';
        source.textContent = 'Источник: ' + review.source;
        source.href = typeof review.url === 'string' && review.url.indexOf(allowedSources[review.source]) === 0
          ? review.url : allowedSources[review.source];
        source.target = '_blank';
        source.rel = 'noopener noreferrer';
        card.appendChild(source);
        root.appendChild(card);
      });
    })
    .catch(function () {
      // The official platform widget remains available if the manual list cannot load.
    });
})();