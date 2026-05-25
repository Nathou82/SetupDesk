/* ============================================================
   SetupDesk — script.js
   Vanilla JS — no dependencies
   ============================================================ */

'use strict';

/* ---- Navbar scroll ---- */
(function () {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
})();

/* ---- Back to top ---- */
(function () {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

/* ---- Hamburger / Mobile Menu ---- */
(function () {
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (!hamburger || !mobileMenu) return;
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
})();

/* ---- Search Overlay ---- */
(function () {
  const btnSearch = document.querySelectorAll('[data-search-toggle]');
  const overlay   = document.querySelector('.search-overlay');
  const input     = overlay ? overlay.querySelector('input') : null;
  if (!overlay) return;

  const searchData = [
    { icon: '<i class="bi bi-display-fill" style="color:var(--color-blue)"></i>', text: 'Meilleur setup gaming 2026' },
    { icon: '<i class="bi bi-pc-display-horizontal" style="color:var(--color-green)"></i>', text: 'Bureau assis-debout réglable' },
    { icon: '<i class="bi bi-mouse2" style="color:var(--color-cyan)"></i>', text: 'Souris gaming sans fil' },
    { icon: '<i class="bi bi-keyboard-fill" style="color:var(--color-violet)"></i>', text: 'Clavier mécanique RGB' },
    { icon: '<i class="bi bi-lightbulb-fill" style="color:var(--color-amber)"></i>', text: 'Éclairage RGB setup' },
    { icon: '<i class="bi bi-mic-fill" style="color:var(--color-pink)"></i>', text: 'Microphone streaming' },
    { icon: '<i class="bi bi-display-fill" style="color:var(--color-blue)"></i>', text: 'Moniteur gaming 144Hz' },
    { icon: '<i class="bi bi-headphones" style="color:var(--color-pink)"></i>', text: 'Casque gaming sans fil' },
    { icon: '<i class="bi bi-camera-video" style="color:var(--color-cyan)"></i>', text: 'Webcam HD streaming' },
    { icon: '<i class="bi bi-plug-fill" style="color:var(--color-blue)"></i>', text: 'Bras écran réglable' },
  ];

  const open  = () => { overlay.classList.add('open'); input && input.focus(); };
  const close = () => { overlay.classList.remove('open'); if (input) input.value = ''; };

  btnSearch.forEach(b => b.addEventListener('click', open));
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); open(); } });

  if (input) {
    const results = overlay.querySelector('.search-results');
    const render  = (q) => {
      if (!results) return;
      const filtered = q ? searchData.filter(s => s.text.toLowerCase().includes(q.toLowerCase())) : searchData;
      results.innerHTML = filtered.map(s =>
        `<div class="search-result-item" tabindex="0">
          <span class="icon">${s.icon}</span>
          <span>${s.text}</span>
        </div>`
      ).join('');
    };
    input.addEventListener('input', e => render(e.target.value));
    render('');
  }
})();

/* ---- Reveal on Scroll ---- */
(function () {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => io.observe(el));
})();

/* ---- Tabs / Filter ---- */
(function () {
  document.querySelectorAll('[data-tab-group]').forEach(group => {
    const tabs    = group.querySelectorAll('[data-tab]');
    const targets = group.querySelectorAll('[data-tab-target]');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const name = tab.dataset.tab;
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        targets.forEach(t => {
          t.style.display = (t.dataset.tabTarget === name || name === 'all') ? '' : 'none';
        });
      });
    });
  });

  // Simple .tab filter for products
  document.querySelectorAll('.tabs').forEach(tabsEl => {
    if (tabsEl.dataset.filterTarget) {
      const targetEl = document.querySelector(tabsEl.dataset.filterTarget);
      if (!targetEl) return;
      const cards = Array.from(targetEl.querySelectorAll('[data-category]'));
      tabsEl.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', () => {
          tabsEl.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
          tab.classList.add('active');
          const filter = tab.dataset.filter;
          cards.forEach(c => {
            c.style.display = (!filter || filter === 'all' || c.dataset.category === filter) ? '' : 'none';
          });
        });
      });
    }
  });
})();

/* ---- Favourites (localStorage) ---- */
(function () {
  let favs = JSON.parse(localStorage.getItem('sd_favs') || '[]');

  const save = () => localStorage.setItem('sd_favs', JSON.stringify(favs));

  document.querySelectorAll('.product-fav').forEach(btn => {
    const id = btn.dataset.id;
    if (!id) return;
    if (favs.includes(id)) btn.classList.add('active');
    btn.addEventListener('click', () => {
      if (favs.includes(id)) {
        favs = favs.filter(f => f !== id);
        btn.classList.remove('active');
        showToast('Retiré des favoris');
      } else {
        favs.push(id);
        btn.classList.add('active');
        showToast('Ajouté aux favoris !');
      }
      save();
    });
  });
})();

/* ---- Toast notification ---- */
function showToast(msg, duration = 2500) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), duration);
}
window.showToast = showToast;

/* ---- FAQ Accordion ---- */
(function () {
  document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
})();

/* ---- Counter animation ---- */
(function () {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const target = parseInt(e.target.dataset.counter, 10);
      let current = 0;
      const step  = Math.ceil(target / 60);
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        e.target.textContent = current.toLocaleString('fr-FR') + (e.target.dataset.suffix || '');
      }, 16);
    });
  }, { threshold: 0.5 });
  counters.forEach(el => io.observe(el));
})();

/* ---- Setup Generator ---- */
(function () {
  const form      = document.querySelector('.generator-form');
  const resultEl  = document.querySelector('.gen-result');
  const budgetSlider = document.getElementById('gen-budget');
  const budgetDisplay = document.getElementById('gen-budget-display');

  if (budgetSlider && budgetDisplay) {
    const update = () => {
      budgetDisplay.textContent = parseInt(budgetSlider.value).toLocaleString('fr-FR') + ' €';
    };
    budgetSlider.addEventListener('input', update);
    update();
  }

  // Option selection
  document.querySelectorAll('.gen-option').forEach(opt => {
    opt.addEventListener('click', () => {
      const group = opt.closest('.gen-options');
      if (!group) return;
      group.querySelectorAll('.gen-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
    });
  });

  const products = {
    gaming: {
      rgb: [
        { icon: '<i class="bi bi-display-fill" style="color:var(--color-blue)"></i>', name: 'KTC Gaming Monitor 165Hz', link: 'https://amzn.to/4eZYb3j', price: 155 },
        { icon: '<i class="bi bi-keyboard-fill" style="color:var(--color-violet)"></i>', name: 'MSI Forge Mechanical Keyboard', link: 'https://amzn.to/4eZYhbb', price: 43 },
        { icon: '<i class="bi bi-mouse2" style="color:var(--color-cyan)"></i>', name: 'Razer Basilisk Gaming Mouse', link: 'https://amzn.to/4dt5pvB', price: 43 },
        { icon: '<i class="bi bi-lightbulb-fill" style="color:var(--color-amber)"></i>', name: 'XUNATA RGB LED Lights', link: 'https://amzn.to/4dMZ5xV', price: 16 },
        { icon: '<i class="bi bi-headphones" style="color:var(--color-pink)"></i>', name: 'Logitech G733 LIGHTSPEED', link: 'https://amzn.to/4dH9Hym', price: 150 },
        { icon: '<i class="bi bi-pc-display-horizontal" style="color:var(--color-green)"></i>', name: 'Coleshome Bureau Gaming RGB', link: 'https://amzn.to/4unK24K', price: 149 },
      ],
      minimal: [
        { icon: '<i class="bi bi-display-fill" style="color:var(--color-blue)"></i>', name: 'MSI MP252 Monitor Pro', link: 'https://amzn.to/42PAuUb', price: 139 },
        { icon: '<i class="bi bi-keyboard-fill" style="color:var(--color-violet)"></i>', name: 'G-Lab Titanium Keyboard', link: 'https://amzn.to/4duGCr4', price: 69 },
        { icon: '<i class="bi bi-mouse2" style="color:var(--color-cyan)"></i>', name: 'ATTACK SHARK X11SE', link: 'https://amzn.to/4u431R6', price: 28 },
        { icon: '<i class="bi bi-headphones" style="color:var(--color-pink)"></i>', name: 'Casque Gaming Sans Fil', link: 'https://amzn.to/4v6k9Gu', price: 79 },
        { icon: '<i class="bi bi-pc-display-horizontal" style="color:var(--color-green)"></i>', name: 'iSunirm Gaming Desk', link: 'https://amzn.to/4wOBl4W', price: 179 },
        { icon: '<i class="bi bi-display-fill" style="color:var(--color-blue)"></i>', name: 'Acer EK241YGbif Monitor', link: 'https://amzn.to/3REP8uT', price: 119 },
      ],
    },
    productivite: {
      rgb: [
        { icon: '<i class="bi bi-display-fill" style="color:var(--color-blue)"></i>', name: 'KOORUI Monitor 24" 144Hz', link: 'https://amzn.to/4tTPsUc', price: 105 },
        { icon: '<i class="bi bi-keyboard-fill" style="color:var(--color-violet)"></i>', name: 'RK Royal Kludge R75', link: 'https://amzn.to/3Pp6v2i', price: 89 },
        { icon: '<i class="bi bi-mouse2" style="color:var(--color-cyan)"></i>', name: 'Logitech LIGHTSPEED Bluetooth', link: 'https://amzn.to/4dCzrf6', price: 69 },
        { icon: '<i class="bi bi-mic-fill" style="color:var(--color-pink)"></i>', name: 'FIFINE Microphone RGB', link: 'https://amzn.to/4v7N8Kc', price: 60 },
        { icon: '<i class="bi bi-lightbulb-fill" style="color:var(--color-amber)"></i>', name: 'Xiaomi Monitor Light Bar', link: 'https://amzn.to/4fF54XW', price: 39 },
        { icon: '<i class="bi bi-pc-display-horizontal" style="color:var(--color-green)"></i>', name: 'Agilestic Bureau Électrique', link: 'https://amzn.to/4wSiVk8', price: 150 },
      ],
      minimal: [
        { icon: '<i class="bi bi-display-fill" style="color:var(--color-blue)"></i>', name: 'KOORUI Monitor Slim', link: 'https://amzn.to/4tSiQde', price: 113 },
        { icon: '<i class="bi bi-keyboard-fill" style="color:var(--color-violet)"></i>', name: 'iClever Clavier Bluetooth', link: 'https://amzn.to/4dMQb3n', price: 49 },
        { icon: '<i class="bi bi-mouse2" style="color:var(--color-cyan)"></i>', name: 'RisoPhy Souris Ergonomique', link: 'https://amzn.to/4tTPI5C', price: 39 },
        { icon: '<i class="bi bi-mic-fill" style="color:var(--color-pink)"></i>', name: 'TONOR Microphone Pro', link: 'https://amzn.to/4vaCliv', price: 79 },
        { icon: '<i class="bi bi-pc-display-horizontal" style="color:var(--color-green)"></i>', name: 'SANODESK Bureau Réglable', link: 'https://amzn.to/4wTgFZY', price: 142 },
        { icon: '<i class="bi bi-camera-video" style="color:var(--color-cyan)"></i>', name: 'Logitech Webcam HD', link: 'https://amzn.to/4wMQ2Wd', price: 115 },
      ],
    },
  };

  const btnGenerate = document.getElementById('btn-generate');
  if (!btnGenerate || !resultEl) return;

  btnGenerate.addEventListener('click', () => {
    const style    = document.querySelector('.gen-options[data-group="style"] .gen-option.selected')?.dataset.value || 'gaming';
    const lighting = document.querySelector('.gen-options[data-group="lighting"] .gen-option.selected')?.dataset.value || 'rgb';
    const budget   = parseInt(budgetSlider?.value || 500, 10);

    const pool = products[style]?.[lighting] || products.gaming.rgb;
    let selected = [...pool];

    // Budget filtering
    let total = selected.reduce((s, p) => s + p.price, 0);
    if (total > budget) {
      selected = selected.slice(0, 4);
      total = selected.reduce((s, p) => s + p.price, 0);
    }

    const resultGrid = resultEl.querySelector('.gen-result-grid');
    const totalAmt   = resultEl.querySelector('.total-amount');

    if (resultGrid) {
      resultGrid.innerHTML = selected.map(p =>
        `<div class="gen-product-item">
          <div class="gen-product-icon">${p.icon}</div>
          <div class="gen-product-info">
            <h4>${p.name}</h4>
            <p style="color:var(--color-amber);font-weight:700;">${p.price} €</p>
          </div>
          <a href="${p.link}" target="_blank" rel="nofollow sponsored" style="margin-left:auto;padding:6px 12px;background:linear-gradient(135deg,#ff9900,#ff6600);border-radius:6px;font-size:0.72rem;font-weight:700;color:#fff;white-space:nowrap;">Amazon →</a>
        </div>`
      ).join('');
    }
    if (totalAmt) totalAmt.textContent = total.toLocaleString('fr-FR') + ' €';

    resultEl.classList.add('visible');
    resultEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast('Setup généré avec succès !');
  });

  const btnReset = document.getElementById('btn-reset');
  if (btnReset) {
    btnReset.addEventListener('click', () => {
      resultEl.classList.remove('visible');
      document.querySelectorAll('.gen-option').forEach(o => o.classList.remove('selected'));
    });
  }
})();

/* ---- Compare Toggle ---- */
(function () {
  document.querySelectorAll('[data-compare-add]').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.textContent = btn.textContent === '+ Comparer' ? '✓ Ajouté' : '+ Comparer';
      btn.style.background = btn.textContent === '✓ Ajouté' ? 'rgba(16,185,129,0.2)' : '';
      btn.style.borderColor = btn.textContent === '✓ Ajouté' ? 'var(--color-green)' : '';
      btn.style.color = btn.textContent === '✓ Ajouté' ? 'var(--color-green)' : '';
      showToast(btn.textContent === '✓ Ajouté' ? '✓ Produit ajouté au comparatif' : 'Produit retiré');
    });
  });
})();

/* ---- Contact Form ---- */
(function () {
  const form = document.querySelector('.contact-form form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    showToast('Message envoyé ! Merci.');
    form.reset();
  });
})();

/* ---- Newsletter Form ---- */
(function () {
  document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (input && input.value) {
        showToast('Inscription confirmée !');
        input.value = '';
      }
    });
  });
})();

/* ---- Animate hero numbers ---- */
(function () {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const nums = hero.querySelectorAll('[data-counter]');
  if (!nums.length) return;
  setTimeout(() => {
    nums.forEach(el => {
      const target = parseInt(el.dataset.counter, 10);
      let current = 0;
      const step = Math.ceil(target / 50);
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = current.toLocaleString('fr-FR') + (el.dataset.suffix || '');
      }, 20);
    });
  }, 600);
})();

/* ---- Scroll indicator ---- */
(function () {
  const el = document.querySelector('.scroll-indicator');
  if (!el) return;
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    el.style.width = (scrollTop / docH * 100) + '%';
  }, { passive: true });
})();

/* ---- Image lazy loading (native fallback polyfill) ---- */
(function () {
  if ('loading' in HTMLImageElement.prototype) return;
  const imgs = document.querySelectorAll('img[loading="lazy"]');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.src = e.target.dataset.src || e.target.src;
        io.unobserve(e.target);
      }
    });
  });
  imgs.forEach(img => io.observe(img));
})();

/* ---- RGB Mode Toggle ---- */
(function () {
  const btn = document.getElementById('rgb-toggle');
  if (!btn) return;
  let active = false;
  btn.addEventListener('click', () => {
    active = !active;
    document.body.classList.toggle('rgb-mode', active);
    btn.innerHTML = active ? '<i class="bi bi-stars"></i> RGB ON' : '<i class="bi bi-stars"></i> RGB';
    showToast(active ? 'Mode RGB activé !' : 'Mode RGB désactivé');
  });
})();

/* ---- Smooth anchor links ---- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ---- Category filter chips ---- */
(function () {
  const chips = document.querySelectorAll('.filter-chip');
  if (!chips.length) return;
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const filter = chip.dataset.filter;
      document.querySelectorAll('.product-card[data-category]').forEach(card => {
        card.style.display = (!filter || filter === 'all' || card.dataset.category === filter) ? '' : 'none';
      });
      const visible = document.querySelectorAll('.product-card[data-category]:not([style*="none"])').length;
      const countEl = document.getElementById('product-count');
      if (countEl) countEl.innerHTML = `Affichage de <strong>${visible}</strong> produits`;
    });
  });
})();

/* ---- Active nav link ---- */
(function () {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  const current = page === '' ? 'index.html' : page;
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    const href = a.getAttribute('href') || '';
    const linkPage = href.split('#')[0] || 'index.html';
    const normalized = linkPage === '' || linkPage === './' ? 'index.html' : linkPage;
    if (normalized === current) a.classList.add('active');
  });
})();
