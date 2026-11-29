(function () {
  'use strict';
  // Adresse qui reçoit les demandes (devis, rendez-vous, réservations, reprises).
  var FORM_ENDPOINT = 'https://formsubmit.co/ajax/ruduki@gmail.com';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var el = function (tag, attrs, text) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (text != null) e.textContent = text;
    return e;
  };

  var slug = function (s) {
    return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  };

  /* ---------- Menu mobile ---------- */
  var burger = $('.burger'), nav = $('#menu');
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  });
  $$('#menu > a').forEach(function (a) {
    a.addEventListener('click', function () { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); closeMega(); });
  });

  /* ---------- Méga-menu Accessoires ---------- */
  var accBtn = $('.nav-acc'), mega = $('#mega');
  function closeMega() { mega.hidden = true; accBtn.setAttribute('aria-expanded', 'false'); }
  accBtn.addEventListener('click', function () {
    var open = mega.hidden;
    mega.hidden = !open;
    accBtn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMega(); });
  document.addEventListener('click', function (e) {
    if (!mega.hidden && !mega.contains(e.target) && !accBtn.contains(e.target)) closeMega();
  });

  // Sur téléphone, le méga-menu s'ouvre dans le menu, juste sous « Accessoires ».
  var header = $('.header'), mq = window.matchMedia('(max-width: 960px)');
  function placeMega() {
    if (mq.matches) { if (mega.parentNode !== nav) nav.insertBefore(mega, accBtn.nextSibling); }
    else if (mega.parentNode !== header) header.appendChild(mega);
  }
  placeMega();
  if (mq.addEventListener) mq.addEventListener('change', placeMega); else mq.addListener(placeMega);

  /* ---------- Catalogue accessoires ---------- */
  var BRANDS = window.BRANDS || [], CABLES = window.CABLES || [], CASQUES = window.CASQUES || [], ECOUTEURS = window.ECOUTEURS || [];
  var TABS = [['coques', 'Coques'], ['verres', 'Verres trempés'], ['cables', 'Câbles'], ['casques', 'Casques'], ['ecouteurs', 'Écouteurs']];
  var state = { tab: 'coques', brand: 'iphone' };

  function goAcc(tab, brand) {
    state.tab = tab; if (brand) state.brand = brand;
    renderAcc(); closeMega();
    nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false');
  }

  function fillMenu(key, items) {
    var ul = $('[data-menu="' + key + '"]');
    items.forEach(function (it) {
      var li = el('li'), a = el('a', { href: '#accessoires' }, it.name);
      a.addEventListener('click', function () { goAcc(it.tab, it.brand); });
      li.appendChild(a); ul.appendChild(li);
    });
  }
  fillMenu('coques', BRANDS.map(function (b) { return { name: b.name, tab: 'coques', brand: b.id }; }));
  fillMenu('verres', BRANDS.map(function (b) { return { name: b.name, tab: 'verres', brand: b.id }; }));
  fillMenu('cables', CABLES.map(function (c) { return { name: c, tab: 'cables' }; }));
  fillMenu('casques', CASQUES.map(function (c) { return { name: c, tab: 'casques' }; }));
  fillMenu('ecouteurs', ECOUTEURS.map(function (c) { return { name: c, tab: 'ecouteurs' }; }));
  $$('[data-close]').forEach(function (a) { a.addEventListener('click', closeMega); });

  var tabsBox = $('#acc-tabs');
  TABS.forEach(function (t) {
    var b = el('button', { type: 'button', class: 'tab', 'data-tab': t[0] }, t[1]);
    b.addEventListener('click', function () { state.tab = t[0]; renderAcc(); });
    tabsBox.appendChild(b);
  });
  var brandsBox = $('#acc-brands');
  BRANDS.forEach(function (br) {
    var b = el('button', { type: 'button', 'data-brand': br.id }, br.name);
    b.addEventListener('click', function () { state.brand = br.id; renderAcc(); });
    brandsBox.appendChild(b);
  });

  function renderAcc() {
    $$('#acc-tabs .tab').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.tab === state.tab)); });
    var models = state.tab === 'coques' || state.tab === 'verres';
    $('#acc-brands-wrap').hidden = !models;
    var list = $('#acc-list'); list.textContent = '';
    if (models) {
      var cur = BRANDS.filter(function (b) { return b.id === state.brand; })[0] || BRANDS[0];
      $$('#acc-brands button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.brand === cur.id)); });
      $('#acc-title').textContent = (state.tab === 'coques' ? 'Coques ' : 'Verres trempés ') + cur.name;
      var n = 0;
      cur.groups.forEach(function (g) {
        var box = el('div', { class: 'group' });
        box.appendChild(el('h4', null, g.s));
        var ul = el('ul', { class: 'models' });
        g.m.forEach(function (m) { n++; ul.appendChild(el('li', null, (g.p ? g.p + ' ' : '') + m)); });
        box.appendChild(ul); list.appendChild(box);
      });
      $('#acc-count').textContent = n + ' modèles · prix en boutique';
    } else {
      var items = state.tab === 'cables' ? CABLES : state.tab === 'casques' ? CASQUES : ECOUTEURS;
      $('#acc-title').textContent = TABS.filter(function (t) { return t[0] === state.tab; })[0][1];
      $('#acc-count').textContent = items.length + ' articles · prix en boutique';
      var isCab = state.tab === 'cables';
      var ul2 = el('ul', { class: isCab ? 'cable-grid' : 'models simple' });
      items.forEach(function (x) {
        var li = el('li');
        if (isCab) {
          var pair = el('div', { class: 'pair' });
          [['blanc', 'Blanc'], ['noir', 'Noir']].forEach(function (c) {
            var fig = el('figure');
            fig.appendChild(el('img', { src: 'img/cables/' + slug(x) + '-' + c[0] + '.' + ((window.CABLE_PHOTOS || {})[x] || 'svg'), alt: 'Câble ' + x + ' ' + c[1].toLowerCase(), width: '800', height: '600', loading: 'lazy' }));
            fig.appendChild(el('figcaption', null, c[1]));
            pair.appendChild(fig);
          });
          li.appendChild(pair);
          li.appendChild(el('span', null, x.replace(/-/g, '\u2011')));
        } else { li.textContent = x; }
        ul2.appendChild(li);
      });
      list.appendChild(ul2);
    }
  }
  renderAcc();

  /* ---------- Vente : produits (products.json) ---------- */
  var products = [], saleFilter = 'all';
  function renderProducts() {
    var box = $('#products'); box.textContent = '';
    var shown = products.filter(function (p) { return saleFilter === 'all' || p.categorie === saleFilter; });
    $('#products-empty').hidden = shown.length > 0;
    shown.forEach(function (p) {
      var card = el('article', { class: 'card product' });
      if (p.photo) card.appendChild(el('img', { src: p.photo, alt: p.nom, loading: 'lazy', width: '600', height: '600' }));
      card.appendChild(el('span', { class: 'badge' + (p.vendu ? ' sold' : '') }, p.vendu ? 'Vendu' : 'En stock'));
      card.appendChild(el('h3', null, p.nom));
      card.appendChild(el('p', { class: 'meta' }, [p.etat, p.stockage, p.ram, p.couleur, p.batterie ? 'Batterie ' + p.batterie : '', p.garantie ? 'Garantie ' + p.garantie : ''].filter(Boolean).join(' · ')));
      card.appendChild(el('p', { class: 'price' }, p.prix ? p.prix + ' €' : 'Prix en boutique'));
      if (!p.vendu) {
        var act = el('div', { class: 'actions' });
        var r = el('button', { type: 'button', class: 'btn btn-primary' }, 'Réserver en boutique');
        r.addEventListener('click', function () { reserve(p, card, r); });
        act.appendChild(r);
        act.appendChild(el('a', { class: 'btn btn-ghost', href: 'tel:+33188272148' }, 'Appeler'));
        card.appendChild(act);
      }
      box.appendChild(card);
    });
  }
  $$('[data-sale]').forEach(function (b) {
    b.addEventListener('click', function () {
      saleFilter = b.dataset.sale;
      $$('[data-sale]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      renderProducts();
    });
  });
  fetch('products.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : []; })
    .then(function (d) { products = Array.isArray(d) ? d : []; renderProducts(); })
    .catch(function () { renderProducts(); });

  function reserve(p, card, btn) {
    var tel = window.prompt('Votre numéro de téléphone pour réserver « ' + p.nom + ' » :');
    if (!tel || tel.replace(/\D/g, '').length < 8) return;
    btn.disabled = true;
    send({ _subject: 'Nouvelle réservation – ' + p.nom, 'Produit': p.nom, 'Prix': p.prix ? p.prix + ' €' : '', 'Téléphone du client': tel })
      .then(function () { btn.textContent = 'Réservé ! Nous vous rappelons.'; })
      .catch(function () { btn.disabled = false; btn.textContent = 'Erreur – appelez-nous'; });
  }

  /* ---------- Rendez-vous : dates et heures ---------- */
  var dateIn = $('#rdv-date'), heure = $('#rdv-heure');
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var today = new Date();
  dateIn.min = today.getFullYear() + '-' + pad(today.getMonth() + 1) + '-' + pad(today.getDate());
  for (var h = 10; h < 20; h++) { ['00', '30'].forEach(function (m) { heure.appendChild(el('option', null, h + ':' + m)); }); }
  dateIn.addEventListener('change', function () {
    var d = new Date(dateIn.value + 'T12:00:00');
    dateIn.setCustomValidity(d.getDay() === 0 ? 'La boutique est fermée le dimanche. Choisissez un jour du lundi au samedi.' : '');
  });

  /* ---------- Envoi des formulaires ---------- */
  function send(data) {
    data._template = 'table';
    data._captcha = 'false';
    data['Envoyé le'] = new Date().toLocaleString('fr-FR');
    return fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    }).then(function (r) { if (!r.ok) throw new Error('send'); return r.json(); });
  }
  var SUBJECTS = {
    devis: function (d) { return 'Nouvelle demande de devis – ' + d['Appareil'] + ' ' + d['Marque et modèle']; },
    rdv: function (d) { return 'Nouveau rendez-vous – ' + d['Date'] + ' ' + d['Heure']; },
    reprise: function (d) { return 'Nouvelle demande de reprise – ' + d['Marque et modèle']; }
  };
  var THANKS = {
    devis: 'Merci ! Nous vous rappelons rapidement avec un prix.',
    rdv: 'Rendez-vous demandé ! Nous vous appelons pour le confirmer.',
    reprise: 'Merci ! Nous vous rappelons avec une offre de reprise.'
  };
  $$('form[data-form]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!f.reportValidity()) return;
      var kind = f.dataset.form, msg = $('.form-msg', f), btn = $('button[type=submit]', f);
      var data = {};
      new FormData(f).forEach(function (v, k) { data[k] = v; });
      data._subject = SUBJECTS[kind](data);
      btn.disabled = true; msg.className = 'form-msg'; msg.textContent = 'Envoi…';
      send(data).then(function () {
        msg.className = 'form-msg ok'; msg.textContent = THANKS[kind]; f.reset();
      }).catch(function () {
        msg.className = 'form-msg err'; msg.textContent = 'L’envoi n’a pas fonctionné. Appelez-nous au 01 88 27 21 48.';
      }).then(function () { btn.disabled = false; });
    });
  });
})();
