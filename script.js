document.addEventListener('DOMContentLoaded', function () {
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    });
  }

  if (typeof initLogoLoops === 'function') {
    initLogoLoops({ basePath: '' });
  }

  var categoriesGrid = document.getElementById('categoriesGrid');
  if (categoriesGrid && typeof CATEGORIES_DATA !== 'undefined') {
    CATEGORIES_DATA.forEach(function (cat) {
      var count = getToolsByCategory(cat.id).length;
      var card = document.createElement('a');
      card.href = cat.href;
      card.className = 'category-card category-card--' + cat.gradient;
      card.innerHTML =
        '<div class="category-card__icon">' + cat.icon + '</div>' +
        '<h3 class="category-card__title">' + cat.name + '</h3>' +
        '<p class="category-card__desc">' + cat.description + '</p>' +
        '<span class="category-card__count">' + count + ' tools</span>' +
        '<span class="category-card__arrow">→</span>';
      categoriesGrid.appendChild(card);
    });
  }
});
