/* Zachowanie podglądu: odtwarza stany modułów sklepu. Nie trafia na drukujesie.pl. */
(function () {
  var d = document, q = function (s, k) { return (k || d).querySelector(s); }, qq = function (s, k) { return Array.prototype.slice.call((k || d).querySelectorAll(s)); };
  var B = window.DK_BAZA, on = function (s, t, f) { qq(s).forEach(function (e) { e.addEventListener(t, function (z) { f.call(e, z); }); }); };
  function okno(html, klasa) {
    var s = d.createElement('div'); s.id = 'loader-blocker'; var f = d.createElement('div'); f.className = 'frame ' + (klasa || ''); f.setAttribute('role', 'dialog'); f.setAttribute('aria-modal', 'true');
    f.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:210;background:#fff;box-sizing:border-box';
    f.innerHTML = '<a href="" class="frame-close" aria-label="Zamknij"></a><div class="content">' + html + '</div>'; s.style.cssText = 'inset:0;z-index:200';
    var z = function (e) { if (e) e.preventDefault(); s.remove(); f.remove(); }; s.onclick = z; q('.frame-close', f).onclick = z; d.body.appendChild(s); d.body.appendChild(f); q('.frame-close', f).focus(); return f;
  }
  var info = function (t, x) { okno('<div class="popup-head">' + t + '</div><p style="margin:0">' + x + '</p>'); };
  on('.head-icon.menu-show-btn', 'click', function () { q('.search-box').classList.remove('on'); q('nav.menu').classList.toggle('on'); });
  on('.head-icon.search-show-btn', 'click', function () { q('nav.menu').classList.remove('on'); q('.search-box').classList.toggle('on'); });
  on('.js-link', 'click', function () { location.href = B + this.getAttribute('data-link').replace(/^\//, '') + '/'; });
  var g = q('.mn-is-sub'), p = q('.mn-main-sub');
  if (g && p) { var cz; [g, p].forEach(function (e) { e.addEventListener('mouseenter', function () { if (innerWidth < 1024) return; clearTimeout(cz); p.classList.add('on'); }); e.addEventListener('mouseleave', function () { cz = setTimeout(function () { p.classList.remove('on'); }, 120); }); });
    var a1 = q('.sub-menu-item'); if (a1) { a1.classList.add('on'); var l1 = q('.sub-list'); if (l1) l1.classList.add('on'); } }
  /* wyszukiwarka */
  on('.search-txt', 'input', function () {
    var w = this.value.trim().toLowerCase(), t = q('.search-tags', this.closest('.search-box')); if (w.length < 2) { t.style.display = 'none'; return; }
    var r = (window.DK_SZUKAJ || []).filter(function (x) { return x[0].toLowerCase().indexOf(w) > -1; }).slice(0, 8);
    t.innerHTML = r.map(function (x) { return '<a class="item" href="' + B + x[1] + '/">' + x[0] + '</a>'; }).join('') || '<div class="dk-brak">Brak produktów o tej nazwie</div>'; t.style.display = 'block';
  });
  on('.search-btn', 'click', function () { var a = q('.search-tags a'); if (a) location.href = a.href; });
  on('.search-txt', 'keydown', function (e) { if (e.key === 'Enter') { var a = q('.search-tags a'); if (a) location.href = a.href; } });
  d.addEventListener('click', function (e) { if (!e.target.closest('.search-box')) qq('.search-tags').forEach(function (t) { t.style.display = 'none'; }); });
  on('.product-filter', 'input', function () { var w = this.value.toLowerCase(); qq('.products .prod').forEach(function (x) { x.classList.toggle('rem', x.textContent.toLowerCase().indexOf(w) < 0); }); });
  on('.quest-item .quest-head', 'click', function () { var t = q('.txt', this.parentNode), o = this.parentNode.classList.toggle('on'); t.style.display = o ? 'block' : 'none'; });
  /* powiększanie zdjęć */
  on('.gal-ph.lightbox', 'click', function (e) {
    e.preventDefault(); var l = qq('.gal-ph.lightbox', this.closest('.gallery-list')), i = l.indexOf(this);
    var f = okno('<img class="main-img" alt=""><a href="" class="arr-left" aria-label="Poprzednie"></a><a href="" class="arr-right" aria-label="Następne"></a>', 'lightbox-frame'), im = q('img', f);
    var pok = function (k) { i = (i + k + l.length) % l.length; im.src = l[i].getAttribute('data-lightbox'); im.alt = q('img', l[i]).alt; }; pok(0);
    if (l.length < 2) { q('.arr-left', f).remove(); q('.arr-right', f).remove(); } else { q('.arr-left', f).onclick = function (z) { z.preventDefault(); pok(-1); }; q('.arr-right', f).onclick = function (z) { z.preventDefault(); pok(1); }; }
    var x0; f.addEventListener('touchstart', function (z) { x0 = z.touches[0].clientX; }, { passive: true }); f.addEventListener('touchend', function (z) { var r = z.changedTouches[0].clientX - x0; if (Math.abs(r) > 40) pok(r < 0 ? 1 : -1); });
    f.addEventListener('keydown', function (z) { if (z.key === 'ArrowRight') pok(1); if (z.key === 'ArrowLeft') pok(-1); });
  });
  qq('.gal-ph.lightbox').forEach(function (x) { x.setAttribute('tabindex', '0'); x.setAttribute('role', 'button'); });
  /* karta produktu */
  var kom = 'W podglądzie cennik pokazuje konfigurację podstawową. Po publikacji ceny liczy kalkulator sklepu, tak jak dotychczas.', ulotki = /ulotki-reklamowe/.test(location.pathname), dane = null, szt = 0;
  qq('.circulation-more').forEach(function (x) { x.style.display = 'none'; });
  function uwaga() { var c = q('.product-prices'); if (c && !q('.dk-uwaga', c) && !dane) { var n = d.createElement('p'); n.className = 'dk-uwaga dk-przyp'; n.textContent = kom; c.appendChild(n); } }
  function zl(x) { return (x / 100).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function podsum() { var r = q('.circ-item.on'); if (!r) return; q('.fc-xzaklf0ji .product-price-box-net').innerHTML = q('.circ-net', r).textContent; q('.fc-xzaklf0ji .product-price-box-gross').innerHTML = q('.circ-gross', r).textContent; }
  var KP = { 'Jednostronny kolor': '1k', 'Dwustronny kolor': '2k', 'Jednostronny czarny': '1c', 'Dwustronny czarny': '2c' };
  function licz() {
    if (!ulotki) return uwaga();
    if (!dane) { fetch(B + 'assets/ceny-ulotki.json').then(function (r) { return r.json(); }).then(function (j) { dane = j; licz(); }).catch(uwaga); return; }
    var v = qq('.field:is([data-type=select],[data-type^=imgpanel]) > .input > .value').map(function (x) { return x.textContent.trim(); }), fm = q('.field[data-type^=buttons] .on').textContent.trim().split(' ')[0];
    var pa = v[0].replace(/Kreda (\S+) (\d+)g/, function (m, a, b) { return (a === 'mat' ? 'mat' : 'blysk') + b; });
    var fo = v[2] === 'brak' ? 'brak' : (/soft/.test(v[2]) ? 'soft' : /mat/.test(v[2]) ? 'mat' : 'blysk') + (/dwu/.test(v[2]) ? 2 : 1);
    var kl = Object.keys(dane.c), k = [fm, pa, KP[v[1]], fo].join('|'), c = dane.c[k], cn = q('.circulations'), w = qq('.circ-item');
    var ns = q('.circulations-unavailable'); ns.style.display = c ? 'none' : 'block'; cn.style.display = c ? '' : 'none'; if (!c) return;
    w.forEach(function (r, i) { if (!c[i]) { r.style.display = 'none'; return; } r.style.display = ''; q('.circ-count span', r).textContent = dane.n[i]; q('.circ-net', r).innerHTML = '<span>' + zl(c[i][0]) + '</span> zł'; q('.circ-gross', r).innerHTML = '<span>' + zl(c[i][1]) + '</span> zł'; });
    podsum();
  }
  on('.button-item', 'click', function () { if (this.classList.contains('own-size-param')) { okno('<div class="popup-head">Wpisz rozmiar</div><div class="fld"><label>Szerokość, mm</label><input class="txt-inp" inputmode="numeric"></div><div class="fld"><label>Wysokość, mm</label><input class="txt-inp" inputmode="numeric"></div><p>' + 'Format własny liczy kalkulator sklepu po publikacji.' + '</p>'); return; } qq('.on', this.parentNode).forEach(function (x) { x.classList.remove('on'); }); this.classList.add('on'); licz(); });
  on('.field:is([data-type=select],[data-type^=imgpanel]) > .input > .value', 'click', function (e) { if (this.classList.contains('value-one')) return; var s = q('.inputs', this.parentNode), o = getComputedStyle(s).display !== 'none'; qq('.field .inputs').forEach(function (x) { x.style.display = 'none'; }); s.style.display = o ? 'none' : 'block'; e.stopPropagation(); });
  on('.inputs .image-item', 'click', function (e) { if (e.target.closest('.zoom')) { e.stopPropagation(); okno('<img class="main-img" alt="" src="' + q('img', this).src + '">', 'lightbox-frame'); return; } q('.value', this.closest('.input')).textContent = this.getAttribute('data-name'); this.closest('.inputs').style.display = 'none'; licz(); });
  on('.field .inputs-select span', 'click', function () { if (this.classList.contains('disable')) return; q('.value', this.closest('.input')).textContent = this.textContent; this.parentNode.style.display = 'none'; licz(); });
  d.addEventListener('click', function () { qq('.field .inputs').forEach(function (x) { x.style.display = 'none'; }); });
  qq('.field:is([data-type=select],[data-type^=imgpanel]) > .input > .value:not(.value-one), .button-item, .circ-item').forEach(function (x) { x.setAttribute('tabindex', '0'); x.setAttribute('role', 'button'); x.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); x.click(); } }); });
  on('.circ-item', 'click', function () { qq('.circ-item').forEach(function (x) { x.classList.remove('on'); }); this.classList.add('on'); podsum(); });
  on('.input-plus, .input-minus', 'click', function () { var i = q('input', this.parentNode), v = (parseInt(i.value, 10) || 0) + (this.classList.contains('input-plus') ? 1 : -1); i.value = Math.max(1, v); });
  on('.amount-field .btn', 'click', function () { uwaga(); });
  on('.shipping-btns .shipping-box:not(.shipping-disable)', 'click', function () { qq('.shipping-box').forEach(function (x) { x.classList.remove('on'); }); this.classList.add('on'); uwaga(); });
  on('.cart-btn', 'click', function () { info('To jest podgląd', 'W działającym sklepie produkt trafi teraz do koszyka. <a href="' + B + 'podglad-konta/koszyk/">Zobacz wygląd koszyka z produktami</a>.'); });
  /* formularze: tylko wygląd błędów, nic nie jest wysyłane */
  function sprawdz(f) {
    var ok = true;
    qq('.fld', f).forEach(function (x) { var i = q('.txt-inp', x), w = q('sup', x) || f.id === 'userLoginForm'; if (!i || !w) return; var m = q('.valid-msg', x); if (m) m.remove(); x.classList.remove('error-fld'); if (!i.value.trim()) { ok = false; x.classList.add('error-fld'); m = d.createElement('div'); m.className = 'valid-msg'; m.textContent = 'To pole jest wymagane'; x.appendChild(m); } });
    qq('.therms', f).forEach(function (x) { var b = !q('input', x).checked; x.classList.toggle('therm-error', b); if (b) ok = false; });
    if (ok) info('To jest podgląd', 'Formularz wygląda i sprawdza pola tak jak w sklepie, ale niczego nie wysyła.');
  }
  on('form', 'submit', function (e) { e.preventDefault(); sprawdz(this); });
  on('form .btn', 'click', function (e) { e.preventDefault(); sprawdz(this.closest('form')); });
  on('.login-form .switch-btn', 'click', function () { var r = q('.reset-form'); if (r) { this.closest('form').style.display = 'none'; r.style.display = 'block'; } });
  on('.reset-form .switch-btn', 'click', function () { this.closest('form').style.display = 'none'; q('.login-form').style.display = 'block'; });
  on('.address-set, .addr-i-btns .btn, .fc-0rn93zegg .btn, .filter-btn, .refresh-btn, .uploads-area, .order-head-btns div.btn, #orderFormBtn, .uploads-area .btn, .dk-ramka > .btn, .fc-68qqb98yi .btn, .order-code-btn', 'click', function (e) { e.preventDefault(); info('To jest podgląd', 'Ten przycisk działa w sklepie bez zmian. Tutaj pokazujemy tylko jego wygląd.'); });
  if (d.body.dataset.kom) info('Podgląd', d.body.dataset.kom);
})();
