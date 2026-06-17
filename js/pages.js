'use strict';

function initNavToggle() {
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  if (!navToggle || !navLinks) return;

  navToggle.addEventListener('click', function () {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
    });
  });
}

function renderCategoryTools(categoryId, basePath) {
  var grid = document.getElementById('toolsGrid');
  if (!grid) return;

  var tools = getToolsByCategory(categoryId);
  tools.forEach(function (tool) {
    var card = document.createElement('a');
    card.href = resolveHref(basePath, tool.href);
    card.className = 'tool-link-card';
    card.innerHTML =
      '<span class="tool-link-card__icon">' + tool.icon + '</span>' +
      '<span class="tool-link-card__name">' + tool.name + '</span>';
    grid.appendChild(card);
  });
}

function getCategoryMeta(categoryId) {
  return CATEGORIES_DATA.find(function (c) { return c.id === categoryId; });
}
