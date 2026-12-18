/* Directory and site search. Reads window.YVL from assets/data/search-index.js, which is
   a plain script so both pages work when opened from the folder (REQUIREMENTS R6, §5.5, §5.11).
   Loads after site.js and uses its helpers (window.YVLkit). */
(function () {
  'use strict';
  var Y = window.YVL, K = window.YVLkit;
  if (!Y || !K) return;
  var $ = K.$, $$ = K.$$, norm = K.norm, num = K.num, plural = K.plural;
  var doc = document;
  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var I = Y.icons;

  /* ---------------------------------------------------------- matching */
  var STOP = { the: 1, and: 1, of: 1, in: 1, a: 1, an: 1, for: 1, near: 1, me: 1, vegan: 1, vegans: 1, plant: 1, based: 1 };
  var SYN = [
    ['restaurant', 'eatery', 'cafe', 'bistro', 'diner', 'kitchen', 'dining', 'food truck'],
    ['cafe', 'coffee', 'espresso'],
    ['shop', 'store', 'retail', 'boutique', 'market'],
    ['grocery', 'grocer', 'supermarket', 'market'],
    ['bakery', 'bake', 'baked', 'pastry', 'pastries', 'patisserie'],
    ['shoe', 'footwear', 'sneaker', 'boot', 'sandal'],
    ['clothing', 'clothes', 'apparel', 'fashion', 'wear'],
    ['beauty', 'cosmetic', 'makeup', 'skin', 'skincare'],
    ['hotel', 'accommodation', 'stay', 'inn', 'lodge', 'guesthouse', 'bed and breakfast', 'retreat'],
    ['sanctuary', 'rescue', 'refuge'],
    ['festival', 'fest', 'event', 'fair'],
    ['cheese', 'fromage'],
    ['milk', 'mylk'],
    ['ice cream', 'gelato', 'frozen dessert'],
  ];
  var stem = function (w) {
    if (w.length > 4 && /ies$/.test(w)) return w.slice(0, -3) + 'y';
    if (w.length > 4 && /(ss|x|ch|sh)es$/.test(w)) return w.slice(0, -2);
    if (w.length > 3 && /[^s]s$/.test(w)) return w.slice(0, -1);
    return w;
  };
  var SYN_OF = {};
  SYN.forEach(function (group) {
    group.forEach(function (w) {
      var k = stem(w);
      SYN_OF[k] = (SYN_OF[k] || [k]).concat(group.map(stem)).filter(function (x, i, a) { return a.indexOf(x) === i; });
    });
  });
  if (SYN_OF.bakery) SYN_OF.bakery.push('baker');

  /* Each query word becomes a list of alternatives; every word must match somewhere. */
  var parse = function (q) {
    var words = norm(q).split(' ').filter(Boolean);
    var kept = words.filter(function (w) { return !STOP[w]; });
    if (!kept.length) kept = words;
    var terms = kept.map(function (w) { var s = stem(w); return SYN_OF[s] || [s]; });
    /* "oat milk" also finds "Oatmilk". */
    terms.joined = kept.length > 1 ? stem(kept.join('')) : '';
    return terms;
  };
  var has = function (hay, alts) {
    for (var i = 0; i < alts.length; i++) if (hay.indexOf(' ' + alts[i]) > -1) return true;
    return false;
  };
  var hits = function (hay, terms) {
    if (terms.joined && hay.indexOf(' ' + terms.joined) > -1) return true;
    for (var i = 0; i < terms.length; i++) if (!has(hay, terms[i])) return false;
    return true;
  };
  /* The score of a match: the whole name 100, the name's start 60; then each query word 20 in the name, 8 in the type
     and categories (kind), 2 elsewhere. nq is the query as norm() gives it, after a space, as the names are. */
  var score = function (rec, terms, nq) {
    var s = rec.name === nq ? 100 : rec.name.indexOf(nq) === 0 ? 60 : 0;
    terms.forEach(function (alts) { s += has(rec.name, alts) ? 20 : rec.kind && has(rec.kind, alts) ? 8 : 2; });
    return s;
  };

  /* ---------------------------------------------------------- places */
  var P = Y.places; // [name, parent index, depth, file, count]
  var chainOf = function (i) { var c = []; while (i > -1 && P[i]) { c.unshift(i); i = P[i][1]; } return c; };
  var placeLabel = function (i) {
    if (i < 0) return '';
    var c = chainOf(i).map(function (x) { return P[x][0]; });
    return c.length > 1 ? c[c.length - 1] + ', ' + c[0] : c[0];
  };

  /* ---------------------------------------------------------- items */
  /* The words to match are prepared on the first search, not on every page load: the lists open without them. */
  var items = Y.items.map(function (it) { return { it: it }; });
  var prepared = false;
  var prepare = function () {
    if (prepared) return;
    prepared = true;
    items.forEach(function (rec) {
      var it = rec.it;
      var chain = it.pl > -1 ? chainOf(it.pl) : [];
      var catText = (it.c || []).map(function (c) { return Y.cats[c] || ''; }).join(' ');
      rec.name = ' ' + norm(it.n);
      rec.kind = ' ' + norm(it.k + ' ' + catText);
      rec.all = ' ' + norm([it.n, it.k, it.m || '', catText, (it.f || []).join(' '), chain.map(function (x) { return P[x][0]; }).join(' ')].join(' '));
    });
  };
  var byName = function (a, b) { return a.it.n.localeCompare(b.it.n); };

  /* ---------------------------------------------------------- row markup (matches tools/build.cjs in the sibling "after Review" folder) */
  var closedTag = function (it) { return '<span class="status-closed">' + I.closed + (it.x === 2 ? 'Inactive' : 'Closed' + (it.y ? ' ' + esc(it.y) : '')) + '</span>'; };
  var chipList = function (list, more) {
    if (!list.length) return '';
    return '<ul class="chips row__chips">' + list.map(function (c) { return '<li class="chip">' + esc(c) + '</li>'; }).join('') + (more ? '<li class="chip chip--more">+' + more + '</li>' : '') + '</ul>';
  };
  var row = function (it, inType) { /* inType: the type is already the heading above */
    if (it.t === 'o') {
      var sp = (it.c || []).filter(function (c) { return c.indexOf('services/') === 0; }).map(function (c) { return Y.cats[c]; });
      return '<li class="row' + (it.x ? ' row--closed' : '') + '"><div class="row__head"><a class="row__name" href="' + esc(it.h) + '">' + esc(it.n) + '</a></div>' +
        '<p class="row__meta"><span>' + esc(it.k) + '</span>' + (it.pl > -1 ? '<span class="meta__item">' + I.pin + esc(placeLabel(it.pl)) + '</span>' : '') + (it.x ? closedTag(it) : '') + '</p>' +
        chipList(sp.slice(0, 3), sp.length > 3 ? sp.length - 3 : 0) + '</li>';
    }
    return '<li class="row"><div class="row__head"><a class="row__name" href="' + esc(it.h) + '">' + esc(it.n) + '</a></div>' +
      '<p class="row__meta">' + (inType ? '' : '<span>' + esc(it.k || 'Product') + '</span>') + (it.m ? '<span>by ' + esc(it.m) + '</span>' : '') + (it.pl > -1 ? '<span class="meta__item">' + I.pin + esc(P[it.pl][0]) + '</span>' : '') + '</p>' +
      chipList((it.f || []).slice(0, 3), 0) + '</li>';
  };
  var debounce = function (fn, ms) { var t; return function () { clearTimeout(t); t = setTimeout(fn, ms); }; };

  /* ================================================================== DIRECTORY: Food, Lifestyle and Services */
  var form = $('#dir-form');
  if (form) {
    var PAGE = 30;
    var qIn = $('#dir-q'), typeSel = $('#dir-type'), catSel = $('#dir-cat');
    var list = $('#dir-results'), count = $('#dir-count'), empty = $('#dir-empty'), more = $('#dir-more');
    var found = [], listed = [], shown = 0;
    /* Until something is searched or chosen, the category map (#dir-map) stands in place of the list. */
    var map = $('#dir-map'), mapLine = count.textContent;

    var params = new URLSearchParams(location.search);
    qIn.value = params.get('q') || '';
    var defCat = form.getAttribute('data-cat') || '';
    var cat = params.get('cat') || defCat;
    if (cat && !$('option[value="' + cat.replace(/"/g, '') + '"]', catSel)) {
      var o = doc.createElement('option');
      o.value = cat;
      o.textContent = Y.cats[cat] || cat.split('/').pop().replace(/-/g, ' ');
      catSel.insertBefore(o, catSel.options[0].nextSibling);
    }
    catSel.value = cat;

    /* Type: the types of the chosen category that have something to show, in the live site's order. */
    var typeNames = {}, typePages = {};
    Y.browse.forEach(function (b) { var m = /((?:product-types|services)\/[^\/]+)\.html$/.exec(b.h); if (m) { typeNames[m[1]] = b.n; typePages[m[1]] = b.h; } });
    var fillTypes = function (pick) {
      var c = catSel.value, has = {}, folder = /^service/.test(c) ? 'services/' : 'product-types/';
      items.forEach(function (rec) { if (!rec.it.x && (rec.it.c || []).indexOf(c) > -1) rec.it.c.forEach(function (t) { has[t] = true; }); });
      var types = (Y.catTypes[c] || '').split(' ').map(function (t) { return folder + t; }).filter(function (t) { return has[t] && typeNames[t]; });
      typeSel.innerHTML = '<option value="">Select a type</option>' + types.map(function (t) { return '<option value="' + esc(t) + '">' + esc(typeNames[t]) + '</option>'; }).join('');
      typeSel.disabled = !types.length;
      typeSel.value = types.indexOf(pick) > -1 ? pick : '';
    };
    fillTypes(params.get('type'));

    /* The list, grouped by type: categories in the order of the Category list, types in the live site's order. A business stands under each
       of its services. After a search, the type with the best match comes first. */
    var byType = function (out, catV, typeV, searched) {
      var cats = /^top:/.test(catV) ? Array.prototype.map.call(catSel.options, function (o) { return o.value; }).filter(function (c) { return !/^top:/.test(c); }) : [catV];
      var groups = [], at = {};
      var add = function (t, c) { if (!at[t]) { at[t] = { t: t, c: c, list: [], s: 0 }; groups.push(at[t]); } };
      if (typeV) add(typeV, catV);
      else cats.forEach(function (c) {
        (Y.catTypes[c] || '').split(' ').forEach(function (t) { if (t) add((/^service/.test(c) ? 'services/' : 'product-types/') + t, c); });
      });
      out.forEach(function (x) {
        var types = (x.rec.it.c || []).filter(function (t) { return /^(product-types|services)\//.test(t); });
        var mine = types.filter(function (t) { return at[t]; });
        if (!mine.length && types.length) { add(types[0], ''); mine = [types[0]]; }
        mine.forEach(function (t) { at[t].list.push(x.rec.it); at[t].s = Math.max(at[t].s, x.s); });
      });
      groups = groups.filter(function (g) { return g.list.length; });
      if (searched) groups.sort(function (a, b) { return b.s - a.s; });
      var all = [];
      groups.forEach(function (g) { g.list.forEach(function (it, i) { all.push({ g: g, it: it, first: !i }); }); });
      return all;
    };

    var run = function (keepURL) {
      var q = qIn.value.trim(), typeV = typeSel.value, catV = catSel.value;
      var terms = q ? parse(q) : [];
      if (terms.length) prepare();
      var nq = ' ' + norm(q);
      var out = [];
      items.forEach(function (rec) {
        var it = rec.it;
        if (it.x) return; /* closed businesses are not listed */
        if (catV && (it.c || []).indexOf(catV) < 0) return;
        if (typeV && (it.c || []).indexOf(typeV) < 0) return;
        if (terms.length && !hits(rec.all, terms)) return;
        out.push({ rec: rec, s: terms.length ? score(rec, terms, nq) : 0 });
      });
      /* The best match first; with nothing searched, businesses before products; then A to Z. */
      out.sort(function (a, b) {
        return b.s - a.s
          || (terms.length ? 0 : (a.rec.it.t === 'o' ? 0 : 1) - (b.rec.it.t === 'o' ? 0 : 1))
          || byName(a.rec, b.rec);
      });
      found = out.map(function (x) { return x.rec.it; });
      listed = byType(out, catV, typeV, terms.length > 0);
      shown = 0;
      list.innerHTML = '';
      page();
      var atMap = !q && !typeV && catV === defCat;
      map.hidden = !atMap;
      list.hidden = atMap;
      if (atMap) { more.hidden = true; count.textContent = mapLine; }

      if (!keepURL) {
        var p = new URLSearchParams();
        if (q) p.set('q', q);
        if (catV && catV !== defCat) p.set('cat', catV);
        if (typeV) p.set('type', typeV);
        K.setURL(p.toString());
      }
    };

    var page = function (focusNew) {
      var start = shown;
      var next = listed.slice(shown, shown + PAGE);
      var whole = /^top:/.test(catSel.value) && !typeSel.value;
      next.forEach(function (e) {
        if (e.first) {
          var id = 'type-' + e.g.t.replace(/[^a-z0-9]+/gi, '-');
          list.insertAdjacentHTML('beforeend', '<section class="list-section" aria-labelledby="' + id + '"><h2 class="list-section__title" id="' + id + '">' + (typePages[e.g.t] ? '<a href="' + esc(typePages[e.g.t]) + '">' + esc(typeNames[e.g.t]) + '</a>' : esc(e.it.k)) +
            ' <span class="count">' + num(e.g.list.length) + '</span>' + (whole && Y.cats[e.g.c] ? ' <span class="list-section__cat">' + esc(Y.cats[e.g.c]) + '</span>' : '') + '</h2><ol class="rows"></ol></section>');
        }
        list.lastElementChild.lastElementChild.insertAdjacentHTML('beforeend', row(e.it, true));
      });
      shown += next.length;
      var b = 0, p = 0;
      found.forEach(function (it) { if (it.t === 'o') b++; else p++; });
      var parts = [];
      if (b) parts.push(plural(b, 'business', 'businesses'));
      if (p) parts.push(plural(p, 'product', 'products'));
      var line = found.length ? [parts.join(' and ') + '.'] : [];
      if (found.length && shown < listed.length) line.push('Showing the first ' + num(shown) + '.');
      else if (listed.length > PAGE) line.push('Showing all.');
      count.textContent = line.join(' ');
      empty.hidden = found.length > 0;
      more.hidden = shown >= listed.length;
      more.textContent = 'Show ' + Math.min(PAGE, listed.length - shown) + ' more';
      var fresh = focusNew && $$('.row__name', list)[start];
      if (fresh) fresh.focus();
    };

    more.addEventListener('click', function () { page(true); });
    K.clearLink($('#dir-clear'), function () { qIn.value = ''; catSel.value = defCat; fillTypes(); run(); });
    $$('.pantry__more', map).forEach(function (b) {
      var label = b.textContent;
      b.addEventListener('click', function () {
        var open = b.parentNode.classList.toggle('is-open');
        b.setAttribute('aria-expanded', String(open));
        b.textContent = open ? 'Fewer' : label;
      });
    });
    form.addEventListener('submit', function (e) { e.preventDefault(); run(); });
    qIn.addEventListener('input', debounce(run, 180));
    form.addEventListener('change', function (e) { if (e.target === qIn) return; if (e.target === catSel) fillTypes(); run(); });
    run(true);
  }

  /* ================================================================== SITE SEARCH */
  var sForm = $('#search-form');
  if (sForm) {
    var sIn = $('#search-q'), sCount = $('#search-count'), sOut = $('#search-results');
    var art = Y.articles.map(function (a) { return { a: a, name: ' ' + norm(a.n), all: ' ' + norm([a.n, a.x, a.ty.join(' '), a.c].join(' ')) }; });
    var res = Y.resources.map(function (r) { return { r: r, name: ' ' + norm(r.n), all: ' ' + norm([r.n, r.c, r.g].join(' ')) }; });
    var brw = Y.browse.map(function (b) { return { b: b, name: ' ' + norm(b.n), all: ' ' + norm(b.n + ' ' + b.k) }; });
    var plc = P.map(function (p, i) { return { i: i, name: ' ' + norm(p[0]) }; }).filter(function (x) { return P[x.i][4] > 0; });

    var rank = function (list, terms, nq) {
      return list.filter(function (x) { return hits(x.all || x.name, terms); })
        .map(function (x) { return { x: x, s: score(x, terms, nq) }; })
        .sort(function (a, b) { return b.s - a.s; })
        .map(function (y) { return y.x; });
    };
    var meta = function (parts) { return '<p class="meta">' + parts.join('') + '</p>'; };
    var mi = function (html) { return '<span class="meta__item">' + html + '</span>'; };
    var group = function (id, title, total, body, link) {
      return '<section class="result-group" id="rg-' + id + '" aria-labelledby="rg-' + id + '-h"><h2 id="rg-' + id + '-h">' + title + ' <span class="count">' + num(total) + '</span></h2>' + body + (link || '') + '</section>';
    };

    var sRun = function (keepURL) {
      var q = sIn.value.trim();
      if (!keepURL) { var p = new URLSearchParams(); if (q) p.set('q', q); K.setURL(p.toString()); }
      if (!q) { sCount.textContent = ''; sOut.innerHTML = ''; return; }
      prepare();
      var terms = parse(q), nq = ' ' + norm(q);
      var A = rank(art, terms, nq);
      var R = rank(res, terms, nq);
      var B = [], Pr = [];
      items.forEach(function (rec) {
        if (!hits(rec.all, terms)) return;
        (rec.it.t === 'o' ? B : Pr).push({ rec: rec, s: score(rec, terms, nq) });
      });
      /* Closed businesses last, then the best match, then A to Z. */
      var sortRec = function (a, b) { return (a.rec.it.x ? 1 : 0) - (b.rec.it.x ? 1 : 0) || b.s - a.s || byName(a.rec, b.rec); };
      B.sort(sortRec); Pr.sort(sortRec);
      var inQuery = function (x) { return nq.indexOf(x.name + ' ') > -1 || nq.slice(-x.name.length) === x.name; };
      var C = plc.filter(function (x) { return inQuery(x) || hits(x.name, terms); }).sort(function (a, b) {
        return (inQuery(b) - inQuery(a)) || (b.name === nq) - (a.name === nq) || P[b.i][4] - P[a.i][4];
      });
      var placeFirst = C.length && inQuery(C[0]) && nq.trim().split(' ').length > 1;
      var Kb = rank(brw, terms, nq);
      var total = A.length + R.length + B.length + Pr.length + C.length + Kb.length;
      var enc = encodeURIComponent(q);
      var groups = [];
      if (A.length) groups.push(['articles', 'Articles', A.length, '<ul class="result-list">' + A.slice(0, 10).map(function (x) {
        var a = x.a;
        return '<li><a class="result__title" href="' + esc(a.h) + '">' + esc(a.n) + '</a>' +
          meta(['<span class="chip chip--type">' + esc(a.c.replace(/'/g, '’')) + '</span>'].concat([mi(I.calendar + esc(a.d))])) +
          '<p>' + esc(a.x.length > 180 ? a.x.slice(0, 180).replace(/\s+\S*$/, '') + ' …' : a.x) + '</p></li>';
      }).join('') + '</ul>', A.length > 10 ? '<a class="more-link" href="posts.html">All articles</a>' : '']);
      if (R.length) groups.push(['resources', 'Resources', R.length, '<ul class="result-list">' + R.slice(0, 10).map(function (x) {
        var r = x.r;
        return '<li><a class="result__title" href="' + esc(r.h) + '">' + esc(r.n) + '</a>' + meta([mi(esc(r.c)), mi(plural(r.k, 'link', 'links'))]) + '</li>';
      }).join('') + '</ul>', R.length > 10 ? '<a class="more-link" href="resources.html">All resources</a>' : '']);
      if (B.length) groups.push(['businesses', 'Businesses', B.length, '<ol class="rows">' + B.slice(0, 10).map(function (e) { return row(e.rec.it); }).join('') + '</ol>',
        '<a class="more-link" href="services.html?q=' + esc(enc) + '">' + (B.length > 10 ? 'See all ' + num(B.length) + ' in Services' : 'Open in Services') + '</a>']);
      if (Pr.length) groups.push(['products', 'Products', Pr.length, '<ol class="rows">' + Pr.slice(0, 10).map(function (e) { return row(e.rec.it); }).join('') + '</ol>',
        '<a class="more-link" href="food.html?q=' + esc(enc) + '">Search in Food</a> <a class="more-link" href="lifestyle.html?q=' + esc(enc) + '">Search in Lifestyle</a>']);
      if (C.length) groups.push(['cities', 'Cities and countries', C.length, '<ul class="result-list">' + C.slice(0, 10).map(function (x) {
        var p = P[x.i], c = chainOf(x.i);
        var where = c.slice(0, -1).reverse().map(function (y) { return P[y][0]; }).join(', ');
        return '<li><a class="result__title" href="' + esc(p[3]) + '">' + esc(p[0]) + '</a>' + meta((where ? [mi(I.pin + esc(where))] : []).concat([mi(plural(p[4], 'listing', 'listings'))])) + '</li>';
      }).join('') + '</ul>', C.length > 10 ? '<a class="more-link" href="world.html">All cities</a>' : '']);
      if (Kb.length) groups.push(['categories', 'Categories', Kb.length, '<ul class="result-list">' + Kb.slice(0, 12).map(function (x) {
        var b = x.b;
        return '<li><a class="result__title" href="' + esc(b.h) + '">' + esc(b.n) + '</a>' + meta([mi(esc(b.k)), mi(b.k.indexOf('Service') === 0 ? plural(b.cnt, 'listing', 'listings') : plural(b.cnt, 'product', 'products'))]) + '</li>';
      }).join('') + '</ul>', '']);

      if (!total) {
        sCount.innerHTML = 'Nothing matches “<strong></strong>”. Check the spelling, try one shorter word, or browse <a href="food.html">Food</a>, <a href="lifestyle.html">Lifestyle</a> or <a href="services.html">Services</a>.';
        $('strong', sCount).textContent = q;
        sOut.innerHTML = '';
        return;
      }
      sCount.innerHTML = plural(total, 'result', 'results') + ' for “<strong></strong>”.';
      $('strong', sCount).textContent = q;
      var jump = groups.length > 1 ? '<nav class="result-jump" aria-label="Result groups"><ul class="chips">' + groups.map(function (g) {
        return '<li><a class="chip chip--link" href="#rg-' + g[0] + '">' + g[1] + '&nbsp;<span class="count">' + num(g[2]) + '</span></a></li>';
      }).join('') + '</ul></nav>' : '';
      if (placeFirst) groups.sort(function (a, b) { return (b[0] === 'cities') - (a[0] === 'cities'); });
      sOut.innerHTML = jump + groups.map(function (g) { return group(g[0], g[1], g[2], g[3], g[4]); }).join('');
    };

    sIn.value = new URLSearchParams(location.search).get('q') || '';
    sForm.addEventListener('submit', function (e) { e.preventDefault(); sRun(); });
    sIn.addEventListener('input', debounce(sRun, 220));
    sRun(true);
  }
})();
