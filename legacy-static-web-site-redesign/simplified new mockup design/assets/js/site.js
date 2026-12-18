/* Yuveganlife site behaviour. Plain script, no modules and no network calls, so every
   page works when opened straight from the folder (REQUIREMENTS R6). search.js loads after
   this file and uses the helpers it shares (window.YVLkit). */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var $ = function (sel, el) { return (el || doc).querySelector(sel); };
  var $$ = function (sel, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(sel)); };
  var wide = window.matchMedia('(min-width: 900px)');

  /* A polite live region for short confirmations ("Link copied"). */
  var live = doc.createElement('p');
  live.className = 'sr-only';
  live.setAttribute('aria-live', 'polite');
  doc.body.appendChild(live);
  function announce(text) { live.textContent = ''; setTimeout(function () { live.textContent = text; }, 60); }

  /* ---------------------------------------------------------- helpers, shared with search.js */
  var norm = function (s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
  };
  var num = function (n) { return Number(n).toLocaleString('en-US'); };
  /* "1 article", "2,140 articles" */
  var plural = function (n, one, many) { return num(n) + ' ' + (n === 1 ? one : many); };
  /* The address keeps the filters (resources.html?cat=vegan-cuisine), so a link can open the page with them chosen. */
  var setURL = function (query) {
    query = String(query || '');
    try { history.replaceState(null, '', location.pathname + (query ? '?' + query : '') + location.hash); } catch (e) { /* some browsers refuse on file:// */ }
  };
  /* "Clear filters": the list changes in place and the page goes to its top (the left bar), not back to the photo.
     A ctrl-, cmd- or shift-click still opens the link. */
  var clearLink = function (a, reset) {
    a.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      reset();
      $('#browse').scrollIntoView();
    });
  };
  window.YVLkit = { $: $, $$: $$, norm: norm, num: num, plural: plural, setURL: setURL, clearLink: clearLink };

  /* ---------------------------------------------------------- the menu on phones and tablets */
  /* The Menu button opens the menu as a full-screen list. While it is open, the page behind it is inert and Tab stays
     inside the header. */
  var toggle = $('.nav-toggle');
  if (toggle) {
    var behind = [$('main'), $('.site-footer')].filter(Boolean);
    var setNav = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      doc.body.classList.toggle('nav-open', open);
      $('.sr-only', toggle).textContent = open ? 'Close menu' : 'Menu';
      behind.forEach(function (el) { el.inert = open; });
    };
    toggle.addEventListener('click', function () { setNav(toggle.getAttribute('aria-expanded') !== 'true'); });
    doc.addEventListener('keydown', function (e) {
      if (!doc.body.classList.contains('nav-open')) return;
      if (e.key === 'Escape') { setNav(false); toggle.focus(); return; }
      if (e.key !== 'Tab') return;
      var focusable = $$('.site-header a, .site-header button').filter(function (el) { return el.getClientRects().length && !el.disabled; });
      var i = focusable.indexOf(doc.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); focusable[focusable.length - 1].focus(); }
      else if (!e.shiftKey && (i === -1 || i === focusable.length - 1)) { e.preventDefault(); focusable[0].focus(); }
    });
    $$('.site-nav a').forEach(function (a) { a.addEventListener('click', function () { setNav(false); }); });
    wide.addEventListener('change', function () { if (wide.matches) setNav(false); });
  }

  /* ---------------------------------------------------------- the Directory menu */
  /* Hovering or clicking Directory opens Food, Lifestyle and Services; a click elsewhere, Escape or the header sliding
     away closes it. In the phone menu the three are always listed, so the button only labels them. */
  var dirLi = $('.site-nav .has-sub'), dirBtn = dirLi && $('.sub-toggle', dirLi);
  var setDir = function (open) { dirLi.classList.toggle('is-open', open); dirBtn.setAttribute('aria-expanded', String(open)); };
  if (dirBtn) {
    var syncDir = function () { dirLi.classList.remove('is-open'); dirBtn.setAttribute('aria-expanded', String(!wide.matches)); };
    /* A mouse click while hovering keeps the menu open (hover already opened it); a tap or the keyboard toggles it. */
    var pointer = '', leaveTimer;
    dirBtn.addEventListener('pointerdown', function (e) { pointer = e.pointerType; });
    dirBtn.addEventListener('click', function () { if (wide.matches) setDir(pointer === 'mouse' ? true : !dirLi.classList.contains('is-open')); pointer = ''; });
    /* With a mouse, resting on Directory opens the menu and moving away closes it; a click still works too. Touch taps only use the click. */
    dirLi.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && wide.matches) { clearTimeout(leaveTimer); setDir(true); } });
    dirLi.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && wide.matches) leaveTimer = setTimeout(function () { setDir(false); }, 180); });
    doc.addEventListener('click', function (e) { if (wide.matches && !dirLi.contains(e.target)) setDir(false); });
    dirLi.addEventListener('keydown', function (e) { if (e.key === 'Escape' && dirLi.classList.contains('is-open')) { setDir(false); dirBtn.focus(); } });
    dirLi.addEventListener('focusout', function (e) { if (wide.matches && e.relatedTarget && !dirLi.contains(e.relatedTarget)) setDir(false); });
    wide.addEventListener('change', syncDir);
    syncDir();
  }

  /* ---------------------------------------------------------- header */
  /* One scroll handler, once per frame. html.is-scrolled past 8px: the clear bar over a cover photo turns solid.
     html.header-hidden: the header slides away while reading down the page and comes back on the first scroll up;
     the Directory menu closes with it. The header's height is read once, and again only on resize. */
  var header = $('.site-header');
  var headerH = header ? header.offsetHeight : 0, lastY = window.scrollY, ticking = false;
  var setHidden = function (hide) {
    root.classList.toggle('header-hidden', hide);
    if (hide && dirBtn && dirLi.classList.contains('is-open')) setDir(false);
  };
  var onScroll = function () {
    ticking = false;
    var y = window.scrollY, dy = y - lastY;
    root.classList.toggle('is-scrolled', y > 8);
    if (!header) return;
    if (doc.body.classList.contains('nav-open') || header.contains(doc.activeElement) || y < headerH * 3) { setHidden(false); lastY = y; }
    else if (dy > 10) { setHidden(true); lastY = y; }
    else if (dy < -6) { setHidden(false); lastY = y; }
  };
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  if (header) {
    window.addEventListener('resize', function () { headerH = header.offsetHeight; }, { passive: true });
    header.addEventListener('focusin', function () { setHidden(false); });
  }
  onScroll();

  /* Home: while the search on the photo is on screen, the header Search steps aside (site.css, "header"). */
  var heroSearch = $('.hero-search');
  if (heroSearch) {
    new IntersectionObserver(function (entries) {
      doc.body.classList.toggle('hero-search-visible', entries[0].isIntersecting);
    }, { rootMargin: '-80px 0px 0px 0px' }).observe(heroSearch);
  }

  /* ---------------------------------------------------------- left-side menu */
  /* Always open beside the content on wide screens; a closed "Browse" panel on phones. */
  var sides = $$('details[data-side]');
  var syncSides = function () { sides.forEach(function (d) { d.open = wide.matches; }); };
  syncSides();
  wide.addEventListener('change', syncSides);
  sides.forEach(function (d) {
    d.addEventListener('click', function (e) { if (!wide.matches && e.target.closest('a[href^="#"]')) d.open = false; });
  });

  /* ---------------------------------------------------------- table of contents */
  var toc = $('[data-toc]');
  if (toc) {
    var links = $$('a', toc);
    var heads = links.map(function (a) { return doc.getElementById(decodeURIComponent(a.hash.slice(1))); }).filter(Boolean);
    var current = null;
    var mark = function (id) {
      if (id === current) return;
      current = id;
      links.forEach(function (a) {
        if (a.hash.slice(1) === id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    };
    var io = new IntersectionObserver(function () {
      var y = window.innerHeight * 0.35, best = null;
      heads.forEach(function (h) { if (h.getBoundingClientRect().top < y) best = h.id; });
      if (window.scrollY < 40) best = null; /* at the top of the page, the first section */
      mark(best || (heads[0] && heads[0].id));
    }, { rootMargin: '0px 0px -60% 0px' });
    heads.forEach(function (h) { io.observe(h); });
    links.forEach(function (a) { a.addEventListener('click', function () { mark(a.hash.slice(1)); }); }); /* short pages may not scroll */
  }

  /* ---------------------------------------------------------- sortable tables */
  var sortIcon = '<svg class="icon icon--sort" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 5v14M5 8l3-3 3 3M16 19V5M13 16l3 3 3-3"/></svg>';
  var cellValue = function (cell) {
    var t = (cell ? cell.textContent : '').replace(/\s+/g, ' ').trim();
    if (cell && cell.getAttribute('data-sort')) return { num: +cell.getAttribute('data-sort'), text: t }; /* dates carry a number to sort by */
    var n = t.replace(/[,$%\s]/g, '');
    if (/^[-+]?\d+(\.\d+)?$/.test(n)) return { num: parseFloat(n), text: t };
    return { num: null, text: t.toLowerCase() };
  };
  /* One heading row, one button per heading. Each click reads the column's values once, then sorts by them. */
  $$('table.sortable').forEach(function (table) {
    if (!table.tHead || !table.tBodies.length) return;
    var ths = table.tHead.rows[0].cells;
    Array.prototype.forEach.call(ths, function (th, index) {
      th.innerHTML = '<button class="sort-btn" type="button">' + th.innerHTML + sortIcon + '</button>';
      $('button', th).addEventListener('click', function () {
        var dir = th.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';
        Array.prototype.forEach.call(ths, function (c) { c.removeAttribute('aria-sort'); });
        th.setAttribute('aria-sort', dir);
        var body = table.tBodies[0];
        var rows = Array.prototype.map.call(body.rows, function (r) { return { row: r, v: cellValue(r.cells[index]) }; });
        rows.sort(function (a, b) {
          var x = a.v, y = b.v, r;
          if (!x.text || !y.text) return (x.text ? 0 : 1) - (y.text ? 0 : 1); /* empty cells stay last, both ways */
          if (x.num !== null && y.num !== null) r = x.num - y.num;
          else if (x.num !== null) r = -1;
          else if (y.num !== null) r = 1;
          else r = x.text.localeCompare(y.text);
          return dir === 'ascending' ? r : -r;
        });
        rows.forEach(function (o) { body.appendChild(o.row); });
        announce('Sorted by ' + th.textContent.trim() + ', ' + dir + '.');
      });
    });
  });

  /* ---------------------------------------------------------- wide entity tables: a sideways scroll bar that stays at the bottom of the window */
  /* Measured again whenever the box or its table changes size: a new window width, the fonts arriving, a filter. */
  $$('.ent-wrap').forEach(function (box) {
    var bar = doc.createElement('div'), inner = doc.createElement('div'), width = -1;
    bar.className = 'ent-bar';
    bar.setAttribute('aria-hidden', 'true');
    bar.tabIndex = -1;
    bar.appendChild(inner);
    box.after(bar);
    var check = function () {
      var isWide = box.scrollWidth > box.clientWidth + 1;
      box.classList.toggle('is-wide', isWide);
      bar.hidden = !isWide;
      if (box.scrollWidth !== width) { width = box.scrollWidth; inner.style.width = width + 'px'; }
    };
    bar.addEventListener('scroll', function () { if (box.scrollLeft !== bar.scrollLeft) box.scrollLeft = bar.scrollLeft; });
    box.addEventListener('scroll', function () { if (bar.scrollLeft !== box.scrollLeft) bar.scrollLeft = box.scrollLeft; });
    check();
    var watch = new ResizeObserver(check);
    watch.observe(box);
    if (box.firstElementChild) watch.observe(box.firstElementChild);
  });

  /* ---------------------------------------------------------- screenshot viewer */
  var viewer = $('#viewer');
  if (viewer) {
    var shots = $$('a[data-viewer]');
    var vImg = $('#viewer-img'), vCap = $('#viewer-caption'), vCount = $('#viewer-count');
    var prev = $('[data-viewer-prev]', viewer), next = $('[data-viewer-next]', viewer), close = $('[data-viewer-close]', viewer);
    var at = 0, opener = null;
    var captionOf = function (a) {
      var fig = a.closest('figure');
      if (fig && $('figcaption', fig)) return $('figcaption', fig).textContent.trim();
      var box = a.closest('li, td, p');
      var text = (box || a).textContent.replace(/\s+/g, ' ').trim();
      return text.length > 220 ? text.slice(0, 217) + '…' : text;
    };
    var show = function (i) {
      at = (i + shots.length) % shots.length;
      var a = shots[at];
      var img = $('img', a);
      vImg.src = a.getAttribute('href');
      vImg.alt = img ? img.alt : a.textContent.trim();
      vCap.textContent = captionOf(a);
      vCount.textContent = shots.length > 1 ? 'Image ' + (at + 1) + ' of ' + shots.length : '';
    };
    prev.hidden = next.hidden = shots.length < 2;
    shots.forEach(function (a, i) {
      a.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button > 0) return;
        e.preventDefault();
        opener = a;
        show(i);
        viewer.showModal();
        close.focus();
      });
    });
    prev.addEventListener('click', function () { show(at - 1); });
    next.addEventListener('click', function () { show(at + 1); });
    close.addEventListener('click', function () { viewer.close(); });
    viewer.addEventListener('click', function (e) { if (e.target === viewer) viewer.close(); });
    viewer.addEventListener('keydown', function (e) {
      if (shots.length < 2) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(at - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(at + 1); }
    });
    viewer.addEventListener('close', function () {
      vImg.removeAttribute('src');
      if (opener) opener.focus();
    });
  }

  /* ---------------------------------------------------------- filter a list as you type */
  /* <input data-filter="#list"> filters the [data-filter-item]s of #list, in their [data-filter-group]s and
     [data-filter-section]s; a match in a group's or section's title shows all of it. On the input, data-filter-noun
     names what is counted ("place places"; links when left out), data-filter-scope a dropdown whose value shows that
     group only (Resources: Category), data-filter-swap a block shown in place of the list until something is typed. */
  $$('input[data-filter]').forEach(function (input) {
    var box = $(input.getAttribute('data-filter'));
    if (!box) return;
    var wrap = input.closest('.list-filter');
    var status = wrap && $('[data-filter-status]', wrap);
    var empty = box.parentNode.querySelector('[data-filter-empty]');
    var nouns = (input.getAttribute('data-filter-noun') || 'link links').split(' ');
    var swap = input.hasAttribute('data-filter-swap') && $(input.getAttribute('data-filter-swap'));
    var scope = input.hasAttribute('data-filter-scope') && $(input.getAttribute('data-filter-scope'));
    var headText = function (el) { var h = $('h2, h3', el); return h ? norm(h.textContent) : ''; };
    /* The list, read once: its sections, their groups and items, each with the words to match. */
    var sections = $$('[data-filter-section]', box);
    var parts = (sections.length ? sections : [box]).map(function (sec) {
      return {
        el: sec,
        head: sections.length && sec.getAttribute('data-filter-section') !== 'rows' ? headText(sec) : null, /* "rows": search the rows only, not the section's title */
        groups: $$('[data-filter-group]', sec).map(function (g) {
          return {
            el: g,
            head: g.tagName !== 'UL' ? headText(g) : null,
            items: $$('[data-filter-item]', g).map(function (it) { var a = $('a', it); return { el: it, text: norm(it.textContent), key: a && a.getAttribute('href') }; })
          };
        })
      };
    });
    var run = function () {
      var q = norm(input.value), words = q.split(' ');
      var match = function (text) { return !q || words.every(function (w) { return text.indexOf(w) > -1; }); };
      var shown = 0, seen = {}; /* a business listed under several types counts once */
      if (swap) { box.hidden = !q; swap.hidden = !!q; }
      parts.forEach(function (sec) {
        var secHit = q && sec.head !== null && match(sec.head);
        var anyGroup = false;
        sec.groups.forEach(function (g) {
          if (scope && scope.value && g.el.id !== scope.value) { g.el.hidden = true; return; }
          var gHit = secHit || (q && g.head !== null && match(g.head));
          var any = false;
          g.items.forEach(function (it) {
            var ok = gHit || match(it.text);
            it.el.hidden = !ok;
            if (ok) { any = true; if (!it.key || !seen[it.key]) shown++; if (it.key) seen[it.key] = true; }
          });
          /* With nothing typed, show every group: some provinces have listings but no city. */
          g.el.hidden = !!q && !any && !gHit;
          if (!g.el.hidden) anyGroup = true;
          if (gHit && !any) shown++; /* a province with no city listed, such as Saskatchewan */
        });
        if (secHit && !anyGroup) shown++; /* a country with no city listed, such as Argentina */
        if (sections.length) sec.el.hidden = !!q && !anyGroup && !secHit;
      });
      if (empty) empty.hidden = shown > 0 || !q;
      if (status) status.textContent = q ? (shown ? plural(shown, nouns[0] + ' matches', nouns[1] + ' match') + ' “' + input.value.trim() + '”.' : '') : '';
    };
    input.addEventListener('input', run);
    if (input.value) run(); /* the page opens with the full list; a box the browser refilled is applied */
  });

  /* ---------------------------------------------------------- Resources: Category and Page dropdowns in the left bar */
  var resCat = $('#res-cat'), resPage = $('#res-page'), resInput = $('#resource-filter');
  if (resCat && resPage && resInput) {
    var resTopics = $(resInput.getAttribute('data-filter'));
    var resFirst = resPage.options[0];
    var resGroups = $$('optgroup', resPage);
    /* The list again, with the chosen category alone and as wide as the search box, so names stay on one line. */
    var resRun = function () { resTopics.classList.toggle('topics--one', !!resCat.value); resInput.dispatchEvent(new Event('input')); };
    /* Page lists only the pages of the chosen category. */
    var resPages = function () {
      var fit = resGroups.filter(function (g) { return !resCat.value || g.getAttribute('data-cat') === resCat.value; });
      resPage.replaceChildren.apply(resPage, [resFirst].concat(fit));
      resPage.value = '';
    };
    var resSet = function (cat) { resCat.value = cat || ''; if (resCat.selectedIndex < 0) resCat.value = ''; resInput.value = ''; resPages(); resRun(); };
    var resURL = function () { setURL(resCat.value ? 'cat=' + resCat.value : ''); };
    resCat.addEventListener('change', function () { resPages(); resRun(); resURL(); });
    /* Choosing a page opens it. Arrow keys on the closed list only change the choice; Enter opens it. */
    var resKey = '';
    var resGo = function () { if (resPage.value) location.href = resPage.value; };
    resPage.addEventListener('pointerdown', function () { resKey = ''; });
    resPage.addEventListener('keydown', function (e) {
      resKey = e.key;
      if (e.key === 'Enter' && resPage.value) { e.preventDefault(); resGo(); }
    });
    resPage.addEventListener('change', function () { if (!resKey || resKey === 'Enter') resGo(); });
    clearLink($('#res-clear'), function () { resSet(''); resURL(); });
    /* On arrival, and on coming back with the browser's Back button: the category in the address, or the full list. */
    window.addEventListener('pageshow', function (e) { if (e.persisted) resSet(new URLSearchParams(location.search).get('cat')); });
    resSet(new URLSearchParams(location.search).get('cat'));
  }

  /* ---------------------------------------------------------- Articles: one category (posts.html?cat=…) */
  var blogStatus = $('#blog-status');
  if (blogStatus) {
    var cat = new URLSearchParams(location.search).get('cat');
    var key = cat ? 'cat=' + cat : '';
    var label = '';
    $$('.side a').forEach(function (a) {
      if ((a.getAttribute('href').split('?')[1] || '') === key) { a.setAttribute('aria-current', 'page'); label = $('span', a).textContent; }
      else a.removeAttribute('aria-current');
    });
    if (cat) {
      var n = 0;
      $$('[data-cat]', $('.with-side__main')).forEach(function (card) {
        var ok = card.getAttribute('data-cat') === cat;
        card.hidden = !ok;
        if (ok) n++;
      });
      $$('[data-block]').forEach(function (b) { b.hidden = !$('[data-cat]:not([hidden])', b); });
      blogStatus.hidden = false;
      blogStatus.innerHTML = n
        ? 'Showing ' + plural(n, 'article', 'articles') + ' in <strong></strong>. <a href="posts.html">Show all articles</a>'
        : 'No articles in <strong></strong> yet. <a href="posts.html">Show all articles</a>';
      $('strong', blogStatus).textContent = label || cat;
      if (label) doc.title = label + ' | Articles | Yuveganlife';
    }
  }

  /* ---------------------------------------------------------- copy link, print */
  $$('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var url = btn.getAttribute('data-copy');
      var done = function () {
        var span = $('span', btn), was = span.textContent;
        span.textContent = 'Link copied';
        announce('Link copied');
        setTimeout(function () { span.textContent = was; }, 2200);
      };
      var fallback = function () {
        var t = doc.createElement('textarea');
        t.value = url; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
        doc.body.appendChild(t); t.select();
        try { doc.execCommand('copy'); done(); } catch (e) { window.prompt('Copy this link:', url); }
        doc.body.removeChild(t);
      };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(done, fallback);
      else fallback();
    });
  });
  $$('[data-print]').forEach(function (btn) { btn.addEventListener('click', function () { window.print(); }); });

  /* Chart data tables print open, then close again. */
  var reopened = [];
  window.addEventListener('beforeprint', function () {
    reopened = $$('details.chart__data:not([open])');
    reopened.forEach(function (d) { d.open = true; });
  });
  window.addEventListener('afterprint', function () { reopened.forEach(function (d) { d.open = false; }); });
})();
