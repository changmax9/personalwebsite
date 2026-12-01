(function () {
  'use strict';

  var STORAGE_KEY = 'typo-mashiro-theme';
  var root = document.documentElement;

  /* ------------------------------------------------------------------
   * 1. Dark / Light Mode (Typo prefers-color-scheme + manual toggle)
   * ------------------------------------------------------------------ */
  function getPreferredTheme() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (e) {}
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    var toggle = document.getElementById('theme-toggle');
    if (toggle) {
      var isDark = theme === 'dark';
      toggle.setAttribute('aria-pressed', String(isDark));
      toggle.setAttribute(
        'aria-label',
        isDark ? 'Switch to light mode' : 'Switch to dark mode'
      );
      toggle.setAttribute(
        'title',
        isDark ? 'Switch to light mode' : 'Switch to dark mode'
      );
    }
  }

  applyTheme(getPreferredTheme());

  var toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      var current = root.getAttribute('data-theme') || getPreferredTheme();
      var next = current === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {}
      applyTheme(next);
    });
  }

  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var onSystemChange = function (e) {
      try {
        if (localStorage.getItem(STORAGE_KEY)) return;
      } catch (err) {}
      applyTheme(e.matches ? 'dark' : 'light');
    };
    if (mq.addEventListener) {
      mq.addEventListener('change', onSystemChange);
    } else if (mq.addListener) {
      mq.addListener(onSystemChange);
    }
  }

  /* ------------------------------------------------------------------
   * 2. Mobile Navigation Toggle
   * ------------------------------------------------------------------ */
  var navToggle = document.getElementById('nav-toggle');
  var navMenu = document.getElementById('site-nav');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var open = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------
   * 3. Code Block Copy Buttons (Mashiro craft, pure vanilla JS)
   * ------------------------------------------------------------------ */
  var codeBlocks = document.querySelectorAll('.article-entry figure.highlight, .article-entry pre:not(.highlight pre)');
  codeBlocks.forEach(function (block) {
    if (block.closest('figure.highlight') && block.tagName === 'PRE') return;
    if (block.querySelector('.copy-button')) return;

    var codeTarget = block.querySelector('td.code pre') || block.querySelector('code') || block;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-button';
    btn.textContent = 'Copy';
    btn.setAttribute('aria-label', 'Copy code to clipboard');

    btn.addEventListener('click', function () {
      var text = codeTarget.innerText || codeTarget.textContent || '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(showCopied, fallbackCopy);
      } else {
        fallbackCopy();
      }

      function fallbackCopy() {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          showCopied();
        } catch (err) {}
        document.body.removeChild(ta);
      }

      function showCopied() {
        btn.textContent = 'Copied';
        btn.classList.add('is-copied');
        setTimeout(function () {
          btn.textContent = 'Copy';
          btn.classList.remove('is-copied');
        }, 1400);
      }
    });

    block.style.position = 'relative';
    block.appendChild(btn);
  });

  /* ------------------------------------------------------------------
   * 3b. Responsive Table Wrapper (prevents booktabs overflow on mobile)
   * ------------------------------------------------------------------ */
  var articleTables = document.querySelectorAll('.article-entry table');
  articleTables.forEach(function (tbl) {
    if (tbl.closest('.highlight') || tbl.closest('.table-wrap')) return;
    var wrap = document.createElement('div');
    wrap.className = 'table-wrap';
    tbl.parentNode.insertBefore(wrap, tbl);
    wrap.appendChild(tbl);
  });

  /* ------------------------------------------------------------------
   * 4. Automatic Image Captions & Lightbox (Vanilla Mashiro Fancybox)
   * ------------------------------------------------------------------ */
  if (document.body.getAttribute('data-lightbox') !== 'false') {
    var imgs = document.querySelectorAll('.article-entry img');
    if (imgs.length > 0) {
      var overlay = null;
      var overlayImg = null;
      var overlayCap = null;

      function ensureOverlay() {
        if (overlay) return;
        overlay = document.createElement('div');
        overlay.className = 'lightbox-overlay';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-label', 'Image preview');
        overlay.innerHTML =
          '<button type="button" class="lightbox-close" aria-label="Close image preview">&times;</button>' +
          '<figure class="lightbox-figure"><img class="lightbox-img" alt="" /><figcaption class="lightbox-caption"></figcaption></figure>';
        document.body.appendChild(overlay);
        overlayImg = overlay.querySelector('.lightbox-img');
        overlayCap = overlay.querySelector('.lightbox-caption');

        var close = function () {
          overlay.classList.remove('is-open');
          document.body.style.overflow = '';
        };
        overlay.addEventListener('click', function (e) {
          if (e.target === overlay || e.target.classList.contains('lightbox-close')) {
            close();
          }
        });
        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
            close();
          }
        });
      }

      imgs.forEach(function (img) {
        var parent = img.parentElement;
        var alt = img.getAttribute('alt') || '';
        if (alt && parent && !parent.querySelector('.caption') && !parent.closest('figure')) {
          var cap = document.createElement('span');
          cap.className = 'caption';
          cap.textContent = alt;
          img.insertAdjacentElement('afterend', cap);
        }
        img.classList.add('is-zoomable');
        img.addEventListener('click', function (e) {
          if (parent && parent.tagName === 'A' && !parent.classList.contains('lightbox-trigger')) {
            return;
          }
          e.preventDefault();
          ensureOverlay();
          overlayImg.src = (parent && parent.classList.contains('lightbox-trigger') && parent.href) || img.src;
          overlayImg.alt = alt;
          overlayCap.textContent = alt;
          overlayCap.style.display = alt ? 'block' : 'none';
          overlay.classList.add('is-open');
          document.body.style.overflow = 'hidden';
        });
      });
    }
  }
})();
