(() => {
  'use strict';

  const PHONE = '21625822419';
  const LANGS = ['ar', 'fr', 'en'];

  const I18N = {
    ar: {
      title: 'أزياء وخياطة على ذوقك',
      intro: 'اختاري القطعة والمقاس، وأرسلي طلبك عبر واتساب.',
      browse: 'شاهدي المنتجات', contact: 'تواصلي معنا',
      search: 'ابحثي عن قطعة',
      allCats: 'كل التصنيفات',
      all: 'الكل', available: 'متوفر', soldout: 'غير متوفر',
      size: 'المقاس', qty: 'الكمية', order: 'اطلب عبر WhatsApp',
      empty: 'لا توجد قطع مطابقة. غيّري البحث أو الفلتر.',
      loading: 'جارٍ تحميل المنتجات…',
      error: 'تعذّر تحميل المنتجات. حاولي مرة أخرى لاحقاً.',
      address: 'حي الرياض، 5000 المنستير',
      currency: 'د.ت', close: 'إغلاق',
      hello: 'مرحباً، أريد طلب:', product: 'المنتج', price: 'السعر'
    },
    fr: {
      title: 'Mode et couture à votre choix',
      intro: 'Choisissez une pièce et une taille, puis envoyez votre commande sur WhatsApp.',
      browse: 'Voir les produits', contact: 'Nous contacter',
      search: 'Rechercher une pièce',
      allCats: 'Toutes les catégories',
      all: 'Tout', available: 'Disponible', soldout: 'Épuisé',
      size: 'Taille', qty: 'Quantité', order: 'Commander via WhatsApp',
      empty: 'Aucune pièce trouvée. Essayez une autre recherche ou un autre filtre.',
      loading: 'Chargement des produits…',
      error: 'Impossible de charger les produits. Réessayez plus tard.',
      address: 'Cité Erriadh, 5000 Monastir',
      currency: 'DT', close: 'Fermer',
      hello: 'Bonjour, je souhaite commander :', product: 'Produit', price: 'Prix'
    },
    en: {
      title: 'Clothing and tailoring, made your way',
      intro: 'Pick a piece and a size, then send your order on WhatsApp.',
      browse: 'Browse products', contact: 'Contact us',
      search: 'Search for a piece',
      allCats: 'All categories',
      all: 'All', available: 'Available', soldout: 'Sold out',
      size: 'Size', qty: 'Quantity', order: 'Order via WhatsApp',
      empty: 'No matching pieces. Try another search or filter.',
      loading: 'Loading products…',
      error: 'Could not load products. Please try again later.',
      address: 'Cité Erriadh, 5000 Monastir',
      currency: 'TND', close: 'Close',
      hello: 'Hello, I would like to order:', product: 'Product', price: 'Price'
    }
  };

  const PLACEHOLDER = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">' +
    '<rect width="400" height="500" fill="#ead9d6"/>' +
    '<g fill="none" stroke="#1d363a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M200 230v-22a24 24 0 1 0-24-24"/>' +
    '<path d="M200 230L90 310a14 14 0 0 0 8 26h204a14 14 0 0 0 8-26z"/></g></svg>'
  );

  const $ = (id) => document.getElementById(id);
  const state = {
    lang: 'ar', products: [], cats: [], loading: true, error: false,
    q: '', cat: '', avail: 'all',
    current: null, size: '', qty: 1, imgIdx: 0, trigger: null
  };
  const t = () => I18N[state.lang];

  // ---------- helpers ----------
  const el = (tag, props = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    kids.forEach((c) => c && n.append(c));
    return n;
  };

  const loc = (v) => {
    if (v == null) return '';
    if (typeof v === 'object') return v[state.lang] || v.en || v.fr || v.ar || '';
    return String(v);
  };
  const allLangs = (v) => (v && typeof v === 'object' ? Object.values(v).join(' ') : String(v ?? ''));
  const fold = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const toBool = (v) => v === true || /^(yes|true|1|oui|نعم)$/i.test(String(v).trim());
  const keyOf = (v) => (v && typeof v === 'object' ? (v.en || v.fr || v.ar || '') : String(v ?? '')).trim();

  function fixUrl(u) {
    u = String(u).trim();
    if (!u) return '';
    if (/(drive|docs)\.google\.com/.test(u)) {
      const m = u.match(/\/d\/([\w-]+)/) || u.match(/[?&]id=([\w-]+)/);
      if (m) return `https://drive.google.com/thumbnail?id=${m[1]}&sz=w1200`;
    }
    return u;
  }

  // Categories: data.categories = [{id, name:{ar,fr,en}}]; product.category = category id.
  // Old-style products (category as {ar,fr,en} object or text) still work.
  function build(d) {
    const list = Array.isArray(d) ? d : d.products || [];
    const cats = (!Array.isArray(d) && Array.isArray(d.categories) ? d.categories : [])
      .map((c) => ({ id: String(c.id), name: c.name }));
    const byId = new Map(cats.map((c) => [c.id, c]));
    const products = list.map((p, i) => {
      let cid = '';
      if (p.category) {
        const k = keyOf(p.category);
        if (typeof p.category === 'string' && byId.has(k)) cid = k;
        else if (k) {
          cid = k;
          if (!byId.has(k)) { const c = { id: k, name: p.category }; cats.push(c); byId.set(k, c); }
        }
      }
      const imgs = (Array.isArray(p.images) ? p.images : String(p.images ?? p.image ?? '').split('|'))
        .map(fixUrl).filter(Boolean);
      const sizes = (Array.isArray(p.sizes) ? p.sizes : String(p.sizes ?? '').split(','))
        .map((s) => String(s).trim()).filter(Boolean);
      return {
        id: p.id ?? `p${i}`, name: p.name, description: p.description, cat: cid,
        price: p.price, sizes, images: imgs.length ? imgs : [PLACEHOLDER], available: toBool(p.available)
      };
    });
    state.cats = cats; state.products = products;
  }

  const catOf = (p) => state.cats.find((c) => c.id === p.cat);
  const catName = (p) => { const c = catOf(p); return c ? loc(c.name) : ''; };
  const priceText = (p) => `${p.price} ${t().currency}`;

  function safeImg(img, src) {
    img.addEventListener('error', () => { if (img.src !== PLACEHOLDER) img.src = PLACEHOLDER; });
    img.src = src;
    return img;
  }

  // ---------- static text ----------
  function applyStatic() {
    document.querySelectorAll('[data-i18n]').forEach((n) => { n.textContent = t()[n.dataset.i18n]; });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((n) => { n.placeholder = t()[n.dataset.i18nPlaceholder]; });
    document.querySelectorAll('[data-i18n-label]').forEach((n) => { n.setAttribute('aria-label', t()[n.dataset.i18nLabel]); });
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === state.lang)));
  }

  function renderFilters() {
    const avail = $('avail');
    avail.replaceChildren(
      el('option', { value: 'all', text: t().all }),
      el('option', { value: 'yes', text: t().available }),
      el('option', { value: 'no', text: t().soldout }));
    avail.value = state.avail;
    avail.setAttribute('aria-label', `${t().available} / ${t().soldout}`);

    const used = state.cats.filter((c) => state.products.some((p) => p.cat === c.id));
    if (state.cat && !used.some((c) => c.id === state.cat)) state.cat = '';
    const chip = (id, text) => el('button', { type: 'button', 'aria-pressed': String(state.cat === id), text,
      onclick: () => { state.cat = id; renderFilters(); render(); } });
    $('cats').hidden = !used.length;
    $('cats').replaceChildren(chip('', t().allCats), ...used.map((c) => chip(c.id, loc(c.name))));
  }

  // ---------- grid ----------
  function card(p) {
    const b = el('button', { type: 'button', class: 'card' + (p.available ? '' : ' out') });
    b.append(safeImg(el('img', { alt: '', loading: 'lazy' }), p.images[0]));
    if (!p.available) b.append(el('span', { class: 'badge', text: t().soldout }));
    const cn = catName(p);
    if (cn) b.append(el('span', { class: 'cat', text: cn }));
    b.append(el('h3', { text: loc(p.name) }), el('p', { class: 'price', text: priceText(p) }));
    b.addEventListener('click', () => openModal(p, b));
    return b;
  }

  function render() {
    const q = fold(state.q.trim());
    const list = state.products.filter((p) => {
      if (state.cat && p.cat !== state.cat) return false;
      if (state.avail === 'yes' && !p.available) return false;
      if (state.avail === 'no' && p.available) return false;
      if (!q) return true;
      const c = catOf(p);
      return fold(`${allLangs(p.name)} ${c ? allLangs(c.name) : ''} ${allLangs(p.description)}`).includes(q);
    });
    $('grid').replaceChildren(...list.map(card));
    $('status').textContent = state.loading ? t().loading : state.error ? t().error : list.length ? '' : t().empty;
  }

  // ---------- modal ----------
  function orderLink() {
    const p = state.current;
    const lines = [t().hello, `${t().product}: ${loc(p.name)}`];
    if (state.size) lines.push(`${t().size}: ${state.size}`);
    lines.push(`${t().qty}: ${state.qty}`, `${t().price}: ${priceText(p)}`);
    return `https://wa.me/${PHONE}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  function renderModal() {
    const p = state.current;
    if (!p) return;
    $('m-name').textContent = loc(p.name);
    $('m-cat').textContent = catName(p);
    $('m-price').textContent = priceText(p);
    $('m-desc').textContent = loc(p.description);
    const main = $('m-img');
    main.alt = loc(p.name);
    safeImg(main, p.images[state.imgIdx] || PLACEHOLDER);

    $('m-thumbs').replaceChildren(...(p.images.length > 1 ? p.images.map((src, i) => {
      const b = el('button', { type: 'button', 'aria-label': `${i + 1}` });
      if (i === state.imgIdx) b.setAttribute('aria-current', 'true');
      b.append(safeImg(el('img', { alt: '' }), src));
      b.addEventListener('click', () => { state.imgIdx = i; renderModal(); });
      return b;
    }) : []));

    $('m-soldout').hidden = p.available;
    $('m-soldout').textContent = t().soldout;

    $('m-size-box').hidden = !p.sizes.length;
    $('m-sizes').setAttribute('role', 'radiogroup');
    $('m-sizes').replaceChildren(...p.sizes.map((s) => {
      const b = el('button', { type: 'button', role: 'radio', 'aria-checked': String(s === state.size), text: s });
      b.addEventListener('click', () => { state.size = s; renderModal(); });
      return b;
    }));

    $('q-val').textContent = state.qty;
    const a = $('m-order');
    if (p.available) {
      a.href = orderLink();
      a.classList.remove('disabled');
      a.removeAttribute('aria-disabled');
      a.removeAttribute('tabindex');
    } else {
      a.removeAttribute('href');
      a.classList.add('disabled');
      a.setAttribute('aria-disabled', 'true');
      a.setAttribute('tabindex', '-1');
    }
  }

  function openModal(p, trigger) {
    state.current = p; state.trigger = trigger;
    state.size = p.sizes[0] || ''; state.qty = 1; state.imgIdx = 0;
    renderModal();
    $('modal').hidden = false;
    document.body.classList.add('lock');
    $('m-close').focus();
  }

  function closeModal() {
    $('modal').hidden = true;
    document.body.classList.remove('lock');
    state.current = null;
    if (state.trigger) state.trigger.focus();
  }

  // ---------- language ----------
  function setLang(l) {
    if (!LANGS.includes(l)) l = 'ar';
    state.lang = l;
    try { localStorage.setItem('lang', l); } catch (e) { /* storage unavailable */ }
    document.documentElement.lang = l;
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    applyStatic();
    renderFilters();
    render();
    renderModal();
  }

  // ---------- init ----------
  async function load() {
    try {
      const r = await fetch('products.json', { cache: 'no-cache' });
      if (!r.ok) throw new Error(r.status);
      build(await r.json());
    } catch (e) {
      state.error = true;
    }
    state.loading = false;
    renderFilters();
    render();
  }

  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  $('q').addEventListener('input', (e) => { state.q = e.target.value; render(); });
  $('avail').addEventListener('change', (e) => { state.avail = e.target.value; render(); });
  $('m-close').addEventListener('click', closeModal);
  $('modal').addEventListener('click', (e) => { if (e.target === $('modal')) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('modal').hidden) closeModal(); });
  $('q-minus').addEventListener('click', () => { state.qty = Math.max(1, state.qty - 1); renderModal(); });
  $('q-plus').addEventListener('click', () => { state.qty = Math.min(20, state.qty + 1); renderModal(); });

  let saved = 'ar';
  try { saved = localStorage.getItem('lang') || 'ar'; } catch (e) { /* ignore */ }
  setLang(saved);
  load();
})();
