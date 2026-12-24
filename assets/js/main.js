// Mobile navigation, footer year and reveal-on-scroll. No dependencies.
(function () {
  document.documentElement.classList.add('js');

  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Project screenshots open enlarged; without <dialog> support the link opens the image itself.
  var shots = document.querySelectorAll('[data-shot]');
  if (shots.length && window.HTMLDialogElement) {
    var dialog = document.createElement('dialog');
    dialog.className = 'shot-dialog';
    dialog.innerHTML = '<img alt=""><button type="button" aria-label="Close">×</button>';
    document.body.appendChild(dialog);
    dialog.addEventListener('click', function () { dialog.close(); });
    shots.forEach(function (link) {
      link.addEventListener('click', function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        var img = dialog.querySelector('img');
        img.src = link.href;
        img.alt = link.querySelector('img').alt;
        dialog.showModal();
      });
    });
  }

  var items = document.querySelectorAll('.reveal');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduce) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  items.forEach(function (el) { io.observe(el); });
})();
