/* はしびろ歯科医院 - script.js */
(function () {
  'use strict';

  // ---- mobile nav toggle ----
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('globalNav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
      toggle.classList.toggle('active');
    });
    // close menu when a link is tapped
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.classList.remove('active');
      });
    });
  }

  // ---- page-top button ----
  var pageTop = document.getElementById('pageTop');
  if (pageTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 500) {
        pageTop.classList.add('show');
      } else {
        pageTop.classList.remove('show');
      }
    }, { passive: true });
  }
})();
