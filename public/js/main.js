(function () {
  'use strict';

  var root = document.documentElement;
  var themeToggle = document.querySelector('.theme-toggle');
  var navToggle = document.querySelector('.nav__toggle');
  var navMenu = document.querySelector('.nav__menu');
  var navLinks = document.querySelectorAll('.nav__link');
  var heroName = document.querySelector('.hero__name-text');
  var siteHeader = document.querySelector('.site-header');

  function getPreferredTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {
      /* ignore */
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next);
    });
  }

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (event) {
    try {
      if (!localStorage.getItem('theme')) {
        setTheme(event.matches ? 'dark' : 'light');
      }
    } catch (e) {
      /* ignore */
    }
  });

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var open = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* Sticky header shadow on scroll */
  if (siteHeader) {
    function updateHeader() {
      siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
    }
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();
  }

  /* Smooth scroll with sticky header offset (same-page anchors only) */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (event) {
      var id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      var headerOffset = parseInt(getComputedStyle(root).getPropertyValue('--header-h'), 10) || 72;
      var top = target.getBoundingClientRect().top + window.scrollY - headerOffset + 1;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* Active nav link on scroll (home page only) */
  var sections = document.querySelectorAll('section[id], .hero');
  if (sections.length && window.location.pathname === '/') {
    function updateActiveNav() {
      var scrollPos = window.scrollY + 120;
      var current = '';
      sections.forEach(function (section) {
        if (section.offsetTop <= scrollPos) {
          current = section.id ? '#' + section.id : '#top';
        }
      });
      navLinks.forEach(function (link) {
        var href = link.getAttribute('href') || '';
        var hash = current.replace('#', '');
        var isMatch = href === '/#' + hash || href === '#' + hash;
        link.classList.toggle('is-active', isMatch);
      });
    }
    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();
  }

  /* Intersection Observer scroll reveal */
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    document.querySelectorAll('.reveal, .reveal-stagger').forEach(function (el) {
      revealObserver.observe(el);
    });

    /* Stagger child cards in grids */
    document.querySelectorAll('.skills__grid, .projects__grid').forEach(function (grid) {
      Array.prototype.forEach.call(grid.children, function (child, index) {
        child.classList.add('reveal');
        child.style.transitionDelay = (index * 0.08) + 's';
        revealObserver.observe(child);
      });
    });
  } else {
    document.querySelectorAll('.reveal, .reveal-stagger').forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* Hero name typing effect */
  if (heroName && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var fullName = heroName.dataset.heroName || heroName.textContent.trim();
    heroName.textContent = '';
    heroName.style.opacity = '1';
    var index = 0;
    var typeInterval = window.setInterval(function () {
      heroName.textContent = fullName.slice(0, index + 1);
      index += 1;
      if (index >= fullName.length) {
        window.clearInterval(typeInterval);
        heroName.classList.add('is-done');
      }
    }, 65);
  } else if (heroName) {
    heroName.classList.add('is-done');
  }
})();
