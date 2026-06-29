    (function () {
      var nav = document.querySelector('.nav');
      var hero = document.querySelector('.hero');
      var toggle = document.querySelector('.nav-toggle');
      function onScroll() {
        // glass effect starts once the top of the hero image reaches the top of the nav
        var past = hero ? hero.getBoundingClientRect().top <= 0 : window.scrollY > 20;
        nav.classList.toggle('is-scrolled', past);
      }
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();

      if (toggle) {
        toggle.addEventListener('click', function () {
          var open = nav.classList.toggle('is-open');
          toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
          toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        });
        nav.querySelectorAll('ul a').forEach(function (link) {
          link.addEventListener('click', function () {
            nav.classList.remove('is-open');
            toggle.setAttribute('aria-expanded', 'false');
            toggle.setAttribute('aria-label', 'Open menu');
          });
        });
      }
    })();
