/* ============================================================
   D'LYR — Jeux VR : vidéo, avis, plus de jeux, marquee
   ============================================================ */
(function () {
  const I = window.DLYR_ICONS || {};

  /* ---- Jeu courant (body[data-game]) ---- */
  const ALL = window.DLYR_GAMES || [];
  const slug = document.body.dataset.game || 'outbreak-lab';
  const TK = 'dlyr-trailer-t-' + slug;

  /* ---- Prix d'appel ---- */
  const P = window.DLYR_PRIX || {};
  if (P.vr) {
    const cta = document.querySelector('.jhero__cta');
    if (cta && !cta.querySelector('.jhero__price')) {
      cta.insertAdjacentHTML('beforeend', `<p class="jhero__price">${P.vr}</p>`);
    }
    const meta = document.querySelector('.jhero__meta');
    if (meta && !meta.querySelector('[data-tarif]')) {
      const dur = [...meta.querySelectorAll('.jmeta')].find(m => /Durée|Duration/.test(m.textContent));
      const html = `<div class="jmeta" data-tarif><span class="jmeta__k">Tarif</span><span class="jmeta__v">${P.vr}</span></div>`;
      dur ? dur.insertAdjacentHTML('afterend', html) : meta.insertAdjacentHTML('beforeend', html);
    }
  }

  // flèche
  const ar = document.querySelector('[data-arrow]');
  if (ar) ar.innerHTML = I.arrow || '';

  /* ---- Bande-annonce vidéo ---- */
  const vid = document.querySelector('[data-video]');
  if (vid && vid.querySelector('.jhero__player')) {
    const player = vid.querySelector('.jhero__player');
    const start = () => {
      if (!player || vid.classList.contains('is-playing')) return;
      vid.classList.add('is-playing');
      player.controls = true;
      const t = parseFloat(localStorage.getItem(TK) || '0');
      if (t > 0 && t < (player.duration || Infinity) - 2) player.currentTime = t;
      player.play();
    };
    vid.addEventListener('click', (e) => { if (!vid.classList.contains('is-playing')) { e.preventDefault(); start(); } });
    vid.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && !vid.classList.contains('is-playing')) { e.preventDefault(); start(); } });
    if (player) {
      player.addEventListener('timeupdate', () => { try { localStorage.setItem(TK, String(player.currentTime)); } catch (_) {} });
      player.addEventListener('ended', () => {
        try { localStorage.setItem(TK, '0'); } catch (_) {}
        vid.classList.remove('is-playing');
        player.controls = false;
      });
    }
  }

  /* ---- Galerie carrousel ---- */
  const gal = document.querySelector('[data-jgal]');
  if (gal) {
    const vp = gal.querySelector('.jgal__viewport');
    const step = () => ((gal.querySelector('.jg')?.offsetWidth || 240) + 16);
    gal.querySelector('.jgal__nav--next').addEventListener('click', () => vp.scrollBy({ left: step(), behavior: 'smooth' }));
    gal.querySelector('.jgal__nav--prev').addEventListener('click', () => vp.scrollBy({ left: -step(), behavior: 'smooth' }));
  }

  /* ---- Avis carousel ---- */
  /*  Vrais avis Google de la fiche D'LYR (30/12/2026), à la place des avis
      d'exemple. Mêmes avis que sur l'accueil (GOOGLE_REVIEWS dans home.js). */
  const AVIS = [
    { n: "Katia BERNARDINI", t: "Très bonne expérience de VR entre collègues. Cadre acceuillant et atypique pour passer de bons moments." },
    { n: "Clara Le Corre", t: "Expérience validée chez D’lyr, nous avons apprécié la diversité des modes proposés, on a choisi Titanic, l’immersion a dépassé mes attentes ! Gros plus sur l’espace accueil / bar qui fait une forte impression & donne envie de s’attarder boire un verre :) On reviendra tester d’autres modes entre amis!!" },
    { n: "Vincent Dussard", t: "Super expérience dès l'accueil ! À notre arrivée on a été reçu par une équipe au top, clairement passionnée! L'entrée et la zone d'attente sont magnifiques et super confortable, ça change clairement du standing des autres du genre (escape games etc) Et l'expérience en elle même est super immersive, on a eu l'occasion de tester deux jeux; un escape game intelligent et bien adapté à la VR et mon préféré, l'immersif du Titanic, un vrai voyage dans le temps! On a hâte d'entendre l'avancé du projet avec les nouveaux jeux et les futurs événements !" },
    { n: "Yann", t: "Super expérience de réalité virtuelle, nous sommes venus entre amis et avons passé un excellent moment. Différents jeux possibles, il y en a pour tous les goûts ! L’accueil est au top avec le sourire et des explications claires. On passe un excellent moment, un espace parfait également je pense pour organiser un team building." },
    { n: "Margaux Combes", t: "L'immersion en réalité virtuelle est tout simplement bluffante et l'espace est vraiment impressionnant. L'équipe est accueillante, passionnée et prend le temps de bien tout expliquer avant de se lancer. Vous pouvez y aller les yeux fermés. Je recommande à 100 % !" },
    { n: "Oscar", t: "Super expérience, je recommande accueil chaleureux, bonne ambiance, très intuitif à prendre en main, je vous conseille fortement l’expérience Harbor Siege en amis ou entre collègues c’est très fun 😂" },
  ];
  (function avis() {
    const root = document.querySelector('[data-javis]'); if (!root) return;
    const track = root.querySelector('[data-javis-track]');
    const dots = document.querySelector('[data-javis-dots]');
    track.innerHTML = AVIS.map(a => `
      <div class="jrcard">
        <div class="ph ph--dark jrcard__img"><img class="ph__img" loading="lazy" src="uploads/home/hero-accueil.jpg" alt=""></div>
        <div class="jrcard__body">
          <span class="jrcard__name">${a.n}</span>
          <span class="jrcard__stars">★★★★★</span>
          <p class="jrcard__text">"${a.t}"</p>
        </div>
      </div>`).join('');
    dots.innerHTML = AVIS.map((_, i) => `<button${i === 0 ? ' class="on"' : ''} aria-label="Avis ${i + 1}"></button>`).join('');
    let idx = 0; const n = AVIS.length;
    function go(i) { idx = (i + n) % n; track.style.transform = `translateX(-${idx * 100}%)`; dots.querySelectorAll('button').forEach((b, k) => b.classList.toggle('on', k === idx)); }
    root.querySelector('.rev__nav--next').addEventListener('click', () => go(idx + 1));
    root.querySelector('.rev__nav--prev').addEventListener('click', () => go(idx - 1));
    dots.querySelectorAll('button').forEach((b, k) => b.addEventListener('click', () => go(k)));
    let t = setInterval(() => go(idx + 1), 6000);
    const restart = () => { clearInterval(t); t = setInterval(() => go(idx + 1), 6000); };
    root.addEventListener('mouseenter', () => clearInterval(t));
    root.addEventListener('mouseleave', restart);
    if (window.DLYR_swipe) window.DLYR_swipe(root.querySelector('.javis__viewport'), {
      left: () => { go(idx + 1); restart(); },
      right: () => { go(idx - 1); restart(); },
    });
  })();

  /* ---- Plus de jeux ---- */
  const GAMES = ALL.filter(g => g.slug !== slug && !g.hidden).slice(0, 3).map(g => ({
    name: g.name, genre: g.genre,
    dur: g.dur ? g.dur + ' min' : '', pl: g.pl || '',
    href: 'jeu-' + g.slug + '.html', img: g.img
  }));
  const grid = document.querySelector('.jmore__grid');
  if (grid) grid.innerHTML = GAMES.map(g => `
    <a class="jcard" href="${g.href}">
      <div class="ph ph--dark">${g.img ? `<img class="ph__img" src="${g.img}" alt="${g.name}">` : `<span class="ph__label">Visuel · ${g.name}</span>`}</div>
      <span class="jcard__scrim"></span>
      <span class="jcard__tag tag-genre">${g.genre}</span>
      <span class="jcard__name">${g.name}</span>
      <span class="jcard__meta">${g.dur ? `<span>Durée ${g.dur}</span>` : ''}${g.pl ? `<span>${g.pl}</span>` : ''}</span>
    </a>`).join('');

  /* ---- Marquee gaming ---- */
  const gmq = document.querySelector('[data-gmq]');
  const gi = {
    pad: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 8h10a4 4 0 0 1 4 4l-1 5a2.5 2.5 0 0 1-4.4 1L13 16h-2l-2.6 2a2.5 2.5 0 0 1-4.4-1l-1-5a4 4 0 0 1 4-4zm0 3v2H5v2h2v2h2v-2h2v-2H9v-2H7zm9 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm2 3a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/></svg>',
    head: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="7" rx="2" fill="currentColor"/><rect x="17" y="13" width="4" height="7" rx="2" fill="currentColor"/></svg>',
    vr: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 8h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-4l-2-2h-4l-2 2H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2z"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 17.8 6.8 19.1l1-5.8-4.3-4.1 5.9-.9z"/></svg>',
  };
  if (gmq) {
    const seq = [['Jeux VR', gi.vr], ['Action', gi.pad], ['Immersion', gi.head], ['Free Roaming', gi.star]];
    gmq.innerHTML = seq.map(([txt, ic]) => `<span class="marquee__item">${ic} ${txt}</span>`).join('');
  }
})();

/* ---------- Note Google en direct (pages jeux) — 30/12/2026 ----------
   Même source que l'accueil (home.js, googleRating) : dernier relevé de la
   fiche Google. La valeur écrite dans la page reste affichée en cas d'échec. */
(function noteGoogle() {
  const els = document.querySelectorAll('.javis [data-g-note]');
  if (!els.length) return;
  const en = document.documentElement.lang === 'en';
  fetch('https://yeuvlnlkkonxstkgdrxf.supabase.co/rest/v1/rpc/public_google_rating', {
    method: 'POST',
    headers: { apikey: 'sb_publishable_oKOLGd461XVPULJR0jB5xg_O2EA1uLj', 'Content-Type': 'application/json' },
    body: '{}'
  })
    .then(r => r.ok ? r.json() : null)
    .then(d => {
      const g = Array.isArray(d) ? d[0] : null;
      const note = g ? Number(g.note) : NaN;
      if (!(note > 0 && note <= 5)) return;
      const txt = en ? note.toFixed(1) : note.toFixed(1).replace('.', ',');
      els.forEach(el => { el.textContent = txt; });
    })
    .catch(() => {});
})();
