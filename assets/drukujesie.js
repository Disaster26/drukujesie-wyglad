/* Drukujesie.pl, wygląd 2027. Wykonanie: Wylinka
   Pole skryptów "przed </body>". Skrypt tylko układa istniejące moduły i obsługuje menu,
   cen, koszyka i zamówień nie dotyka. */
(function () {
  'use strict';
  var d = document, q = function (s, k) { return (k || d).querySelector(s); };
  var qq = function (s, k) { return Array.prototype.slice.call((k || d).querySelectorAll(s)); };
  var el = function (t, k, h) { var e = d.createElement(t); if (k) e.className = k; if (h != null) e.innerHTML = h; return e; };
  var baza = window.DK_BAZA || '/';
  var telefon = '<a href="tel:+48731977433">+48 731 977 433</a>';

  /* ---- układ, tylko raz ---- */
  function bok(tresc) {
    return el('aside', 'dk-bok', (tresc || '') +
      '<h2>Masz pytanie do zamówienia?</h2><p>Biuro obsługi klienta odbiera w godzinach 8:00-15:00.</p>' +
      '<ul><li>' + telefon + '</li><li><a href="mailto:kontakt@drukujesie.pl">kontakt@drukujesie.pl</a></li></ul>');
  }
  function linki(tytul, poz) {
    return '<h2>' + tytul + '</h2><ul>' + poz.map(function (p) { return '<li><a href="' + baza + p[0] + '">' + p[1] + '</a></li>'; }).join('') + '</ul>';
  }
  var POMOC = [['informacje/jak-przygotowac-projekt', 'Jak przygotować projekt'], ['informacje/terminy-realizacji', 'Terminy realizacji'], ['informacje/wysylka-i-platnosci', 'Wysyłka i płatności'], ['informacje/reklamacje-i-zwroty', 'Reklamacje i zwroty'], ['centrum-pomocy', 'Centrum pomocy']];
  var OFERTA = [['produkty/ulotki', 'Ulotki'], ['produkty/wizytowki', 'Wizytówki'], ['produkty/kalendarze', 'Kalendarze'], ['produkty/plakaty', 'Plakaty'], ['produkty/kostka-mikrofonowa', 'Kostki mikrofonowe'], ['produkty', 'Wszystkie produkty']];

  function ulozKarte(k) {
    var sek = q('.fc-tb0jd7xqc', k), h1 = q('.h1', k), gal = q('.gallery-list', k), opis = q('.product-descr', k);
    if (!sek || !h1) return;
    k.classList.add('dk-karta');
    var gora = q('.dk-gora', k), nat = !!gora;
    if (nat) {
      /* układ z edytora: skrypt tylko sprawdza, czy produkt ma zdjęcia */
      if (!q('.gal-ph', gora)) gora.classList.add('dk-bez');
    } else {
      gora = el('div', 'dk-gora'); var tekst = el('div', 'dk-naglowek');
      if (gal && q('.gal-ph', gal)) { gora.appendChild(gal); } else gora.classList.add('dk-bez');
      tekst.appendChild(h1);
      var lead = opis && q('.dk-lead', opis);
      if (lead) tekst.appendChild(lead);
      tekst.appendChild(el('ul', 'dk-atuty', '<li>Darmowa dostawa w całej Polsce</li><li>Sprawdzamy każdy plik przed drukiem</li><li>GLS, InPost Kurier i Paczkomat</li>'));
      gora.appendChild(tekst);
      k.insertBefore(gora, sek);
    }
    var ilu = opis ? opis.textContent.trim().length : 0;
    var dol = el('div', 'dk-dolk'), wst = q('.fc-utnsizimq', k);
    /* dłuższy wstęp z panelu schodzi pod kalkulator, żeby cena była od razu widoczna */
    if (wst && wst.textContent.trim() && opis) { var wt = el('div', 'dk-wstep txt'); while (wst.firstChild) wt.appendChild(wst.firstChild); opis.insertBefore(wt, opis.firstChild); }
    if (opis && ilu > 0) { dol.appendChild(opis.parentNode.classList.contains('fc-box') ? opis.parentNode : opis); } else dol.appendChild(el('div'));
    dol.appendChild(bok(linki('Zanim zamówisz', POMOC.slice(0, 4))));
    k.appendChild(dol);
    if (!q('.product-params .field', k) && !q('.product-params .param-item', k)) k.classList.add('dk-wycena');
    if (q('.circulations', k) && !k.classList.contains('dk-wycena')) {
      var pasek = el('div', 'dk-pasek', '<span>Cena brutto<b></b></span><button type="button" class="btn">Podsumowanie</button>');
      d.body.appendChild(pasek);
    }
  }
  function ulozStrone(tresc, h1, sciezka, boczne) {
    var kont = tresc.closest('.container');
    kont.classList.add('dk-strona');
    if (!sciezka) kont.classList.add('dk-odgory');
    var uk = el('div', 'dk-uklad'), lewa = el('div', 'dk-tresc');
    kont.insertBefore(uk, kont.firstChild);
    if (sciezka) kont.insertBefore(sciezka, uk);
    kont.insertBefore(h1, uk);
    lewa.appendChild(tresc);
    uk.appendChild(lewa);
    uk.appendChild(bok(boczne));
  }
  function opisy() {
    qq('.sticky-btn-link').forEach(function (a) { a.setAttribute('aria-label', 'Zadzwoń do drukarni'); var i = q('img', a); if (i) { i.width = 24; i.height = 24; } });
    qq('.product-params .field input.txt-inp, .product-prices input.txt-inp, .dk-karta .amount-box input').forEach(function (i) {
      if (i.getAttribute('aria-label')) return;
      var f = i.closest('.field'), l = f && q('.label', f); i.setAttribute('aria-label', l ? l.textContent.replace(/\s+/g, ' ').trim() : 'Własny nakład, sztuk');
    });
  }
  function pola() {
    qq('#theme input[type=text], #theme input[type=email], #theme input[type=password], #theme textarea').forEach(function (i) {
      if (i.getAttribute('aria-label') || i.closest('label') || (i.id && q('label[for="' + i.id + '"]'))) return;
      var f = i.closest('.fld, .field'), l = f && q('label, .label', f), t = l ? l.textContent : i.placeholder || { email: 'Adres e-mail' }[i.name];
      if (t) i.setAttribute('aria-label', t.replace(/[\s*:]+/g, ' ').trim());
    });
  }
  function uloz() {
    if (d.documentElement.hasAttribute('data-dk')) return;
    d.documentElement.setAttribute('data-dk', '1');
    var tu = location.pathname, k;
    /* menu: aktywna pozycja, "Wszystkie: X", kategorie na telefonie */
    qq('.menu .mn-item-main').forEach(function (a) {
      var h = a.getAttribute('href') || '';
      if (h && (tu === h || tu === h + '/' || tu.indexOf(h + '/') === 0)) a.classList.add('dk-tu');
    });
    qq('.sub-menu .sub-menu-item').forEach(function (a) {
      var l = q('.sub-lists .sub-list[data-id="' + a.getAttribute('data-id') + '"]');
      if (!l) return;
      var w = el('a', 'dk-wsz'); w.href = a.href; w.textContent = a.textContent.trim();
      l.insertBefore(w, l.firstChild);
      if (!q('.sub-col a', l)) l.appendChild(el('p', 'dk-op', 'Wybierz parametry i nakład, a cena policzy się od razu.'));
    });
    var glowne = q('.menu .mn-is-sub'), pod = qq('.sub-menu .sub-menu-item');
    if (glowne && pod.length) {
      k = el('div', 'dk-kat');
      pod.forEach(function (a) { var n = el('a'); n.href = a.href; n.textContent = a.textContent.trim(); k.appendChild(n); });
      glowne.appendChild(k);
      q('.menu .menu-items').appendChild(el('div', 'dk-mtel', telefon + '<a href="mailto:kontakt@drukujesie.pl">kontakt@drukujesie.pl</a>'));
    }
    qq('.head-icon').forEach(function (i) { i.setAttribute('role', 'button'); i.setAttribute('tabindex', '0'); });
    qq('.quest-head').forEach(function (i) { if (q('a, button', i)) return; i.setAttribute('role', 'button'); i.setAttribute('tabindex', '0'); });
    var szukaj = q('.search-txt'); if (szukaj) szukaj.setAttribute('aria-label', 'Szukaj produktu');
    /* karta produktu */
    k = q('main .fc-tazox0f2w'); if (k) ulozKarte(k);
    /* strony informacyjne: tytuł nad treścią */
    var hs = q('main .fc-spkogwxaw .h1'), ts = q('main .fc-np716kujq > .txt');
    if (hs && ts) { var st = hs.closest('.view'); ulozStrone(ts, hs, q('.path', st), linki('Informacje dla klienta', POMOC)); st.remove(); }
    /* artykuły i strony miast */
    var ar = q('main .article-descr'), ha = q('main .article-h1');
    if (ar && ha) ulozStrone(ar, ha, q('main .fc-t1yz7b1bs .path'), linki('Co możemy wydrukować', OFERTA));
    /* logowanie i rejestracja */
    k = q('.login-form-box, .register-form-box');
    if (k && !q('main')) { d.body.classList.add('dk-konto-tlo'); k.closest('.container').classList.add('dk-wejscie');
      /* jeden H1: ukryte kroki logowania dostają H2 */
      qq('h1', k.closest('.container')).slice(1).forEach(function (h) { var n = el('h2', h.className, h.innerHTML); h.parentNode.replaceChild(n, h); }); }
    /* rok w stopce zmienia się sam */
    qq('#theme > footer .text, #theme > footer .dk-dol, #theme > footer span').forEach(function (x) {
      if (!x.children.length && /©\s*\d{4}/.test(x.textContent)) x.textContent = x.textContent.replace(/©\s*\d{4}/, '© ' + Math.max(2026, new Date().getFullYear()));
    });
    /* konto po zalogowaniu: tło i zaznaczona zakładka */
    k = q('.fc-vg30e1lb6');
    if (k) { d.body.classList.add('dk-panel-tlo'); qq('a', k).forEach(function (a) { if (a.getAttribute('href') === tu.replace(/\/$/, '')) a.classList.add('on'); }); }
    if (q('.fc-wzbuqb6ze')) { d.body.classList.add('dk-zak-tlo'); k = q('.checkout-head'); if (k) { k.setAttribute('role', 'heading'); k.setAttribute('aria-level', '1'); } }
    k = q('.cart'); if (k) { d.body.classList.add('dk-zak-tlo'); q('.cart > #order-form') && q('.cart > #order-form').classList.add('dk-zak'); }
    if (k && !q('.cart h1')) k.insertBefore(el('h1', 'h1 dk-wrap dk-kosz-h', 'Koszyk'), k.firstChild);
  }

  /* ---- zachowania ---- */
  function dzialaj() {
    var menu = q('nav.menu'), szukaj = q('#theme > header .search-box'), cien = null;
    var telefonowy = function () { return window.innerWidth < 1024; };
    /* rozwijane menu na każdej szerokości komputera */
    qq('.sub-menu .sub-menu-item').forEach(function (a) {
      var f = function () {
        qq('.sub-menu-item.on, .sub-list.on').forEach(function (x) { x.classList.remove('on'); });
        a.classList.add('on');
        var l = q('.sub-list[data-id="' + a.getAttribute('data-id') + '"]'); if (l) l.classList.add('on');
      };
      a.addEventListener('mouseenter', f); a.addEventListener('focus', f);
    });
    var zamknij = function () { if (menu) menu.classList.remove('on'); if (szukaj) szukaj.classList.remove('on'); qq('.mn-main-sub.on').forEach(function (x) { x.classList.remove('on'); }); };
    if (menu) new MutationObserver(function () {
      var o = menu.classList.contains('on') && telefonowy();
      /* menu mieści się na ekranie także wtedy, gdy nad nagłówkiem jest pasek */
      var mh = o ? Math.max(240, window.innerHeight - menu.getBoundingClientRect().top) + 'px' : '';
      if (menu.style.maxHeight !== mh) menu.style.maxHeight = mh;
      if (o && !cien) { cien = el('div', 'dk-cien'); d.body.appendChild(cien); }
      if (!o && cien) { cien.remove(); cien = null; }
    }).observe(menu, { attributes: true, attributeFilter: ['class'] });
    d.addEventListener('click', function (e) {
      if (!e.target.closest('#theme > header')) zamknij();
      else if (e.target.closest('nav.menu a')) zamknij();
    });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { zamknij(); var z = q('.frame .frame-close'); if (z) z.click(); }
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.head-icon, .quest-head, .gal-ph')) { e.preventDefault(); e.target.click(); }
    });
    var y0 = 0;
    addEventListener('scroll', function () {
      if (menu && menu.classList.contains('on')) { if (!y0) y0 = scrollY; if (Math.abs(scrollY - y0) > 80) { zamknij(); y0 = 0; } } else y0 = 0;
    }, { passive: true });
    if (szukaj) new MutationObserver(function () { if (szukaj.classList.contains('on') && telefonowy()) q('.search-txt', szukaj).focus(); }).observe(szukaj, { attributes: true, attributeFilter: ['class'] });
    /* film dopiero po kliknięciu */
    qq('.dk-film [data-film]').forEach(function (b) {
      b.addEventListener('click', function () {
        var f = el('iframe'); f.src = 'https://www.youtube-nocookie.com/embed/' + b.getAttribute('data-film') + '?autoplay=1';
        f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen = true; f.title = 'Film: jak pracujemy';
        var r = b.closest('.dk-film'); r.innerHTML = ''; r.appendChild(f);
      });
    });
    /* pasek z ceną na telefonie: pokazuje to, co policzył sklep */
    var pasek = q('.dk-pasek'), suma = q('.fc-tb0kfweqs'), cena = q('.fc-tb0kfweqs .product-price-box-gross'), par = q('.fc-tb0jd7xqc');
    if (pasek && suma && cena && 'IntersectionObserver' in window) {
      var w1 = false, w2 = false;
      var pokaz = function () {
        q('b', pasek).textContent = cena.textContent.replace(/\s+/g, ' ').trim();
        var o = w1 && !w2; pasek.classList.toggle('on', o); d.body.classList.toggle('dk-jest-pasek', o);
      };
      new IntersectionObserver(function (l) { w1 = l[0].isIntersecting; pokaz(); }).observe(par);
      new IntersectionObserver(function (l) { w2 = l[0].isIntersecting || l[0].boundingClientRect.top < 0; pokaz(); }).observe(suma);
      new MutationObserver(pokaz).observe(suma, { childList: true, subtree: true, characterData: true });
      q('.btn', pasek).addEventListener('click', function () { suma.scrollIntoView({ block: 'start' }); });
    }
  }
  /* konfiguracja bez ceny: zamiast 0,00 zł zostaje komunikat sklepu */
  function dostepnosc() {
    var n = q('.circulations-unavailable'), k = q('.dk-karta'); if (!n || !k) return;
    var f = function () { k.classList.toggle('dk-niedost', getComputedStyle(n).display !== 'none'); };
    new MutationObserver(f).observe(q('.product-prices'), { attributes: true, childList: true, subtree: true }); f();
  }
  uloz(); opisy(); pola(); dzialaj(); dostepnosc();
})();
