// Shared scripts: scroll reveals, light/dark button, theme picker, contact form, project filters.
{
  const root = document.documentElement;
  const y = document.getElementById('y');
  if (y) y.textContent = new Date().getFullYear();

  // Scroll reveals
  const items = document.querySelectorAll('.reveal');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('in'));
  } else {
    root.classList.add('anim');
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.1 });
    items.forEach(el => io.observe(el));
  }

  // Header background once scrolled
  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Light / dark button
  const sysDark = matchMedia('(prefers-color-scheme: dark)');
  const syncDark = () => {
    const s = root.style.colorScheme;
    root.classList.toggle('is-dark', s === 'dark' || (s !== 'light' && sysDark.matches));
  };
  syncDark();
  sysDark.addEventListener('change', syncDark);
  const modeBtn = document.querySelector('.mode');
  if (modeBtn) modeBtn.addEventListener('click', () => {
    const next = root.classList.contains('is-dark') ? 'light' : 'dark';
    root.style.colorScheme = next;
    try { localStorage.setItem('mode', next); } catch (e) {}
    syncDark();
  });

  // Theme picker (only shown when themePicker: true in site.config.js)
  const picker = document.querySelector('.picker');
  if (picker) {
    const custom = document.getElementById('custom-color');
    const set = t => {
      root.dataset.theme = t;
      if (custom) custom.disabled = t !== picker.dataset.start;
      picker.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.t === t)));
      try { sessionStorage.setItem('theme', t); } catch (e) {}
    };
    picker.querySelectorAll('button').forEach(b => b.addEventListener('click', () => set(b.dataset.t)));
    let saved = null;
    try { saved = sessionStorage.getItem('theme'); } catch (e) {}
    set(saved && picker.querySelector(`[data-t="${saved}"]`) ? saved : picker.dataset.start);
  }

  // Contact form
  const form = document.querySelector('.form');
  if (form) {
    const msgs = { name: 'Please enter your name.', email: 'Please enter your email address.', message: 'Please write a message.' };
    const alertBox = form.querySelector('.form-alert');
    const check = f => {
      const err = document.getElementById(f.getAttribute('aria-describedby'));
      let text = '';
      if (!f.value.trim()) text = msgs[f.name];
      else if (f.type === 'email' && !f.checkValidity()) text = 'Please enter a valid email address, like name@example.com.';
      f.classList.toggle('bad', !!text);
      f.setAttribute('aria-invalid', text ? 'true' : 'false');
      if (err) err.textContent = text;
      return !text;
    };
    const fields = [...form.querySelectorAll('[required]')];
    fields.forEach(f => f.addEventListener('input', () => { if (f.classList.contains('bad')) check(f); }));
    form.addEventListener('submit', e => {
      e.preventDefault();
      const bad = fields.filter(f => !check(f));
      alertBox.textContent = 'Please fill in the fields marked with a star before sending.';
      alertBox.hidden = bad.length === 0;
      if (bad.length) { bad[0].focus(); return; }
      const btn = form.querySelector('.send'), done = form.querySelector('.form-done');
      const data = Object.fromEntries(new FormData(form));
      const json = { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify(data) };
      const sends = [];
      if (form.dataset.telegram) sends.push(fetch('api/contact', json).then(r => r.ok));
      if (form.dataset.email) sends.push(fetch('https://formsubmit.co/ajax/' + form.dataset.email, json).then(r => r.ok));
      btn.disabled = true; btn.textContent = 'Sending…';
      Promise.all(sends.map(p => p.catch(() => false))).then(res => {
        if (res.some(Boolean)) { form.reset(); done.hidden = false; done.focus(); btn.textContent = 'Sent'; }
        else { btn.disabled = false; btn.textContent = 'Send'; alertBox.textContent = 'Sorry, the message did not go through. Please try one of the links instead.'; alertBox.hidden = false; }
      });
    });
  }

  // Project filters
  const list = document.querySelector('.pj-list');
  if (list) {
    const cards = [...list.querySelectorAll('.pj')];
    const chips = [...document.querySelectorAll('.filters .chip')];
    const count = document.querySelector('.pj-count');
    const has = (card, f) => f === 'all' || card.dataset.f.split(' ').includes(f);
    const apply = (f, push) => {
      chips.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.f === f)));
      let n = 0;
      cards.forEach(c => { const on = has(c, f); c.hidden = !on; if (on) { n++; c.classList.add('in'); } });
      count.textContent = n + (n === 1 ? ' project' : ' projects');
      if (push) history.replaceState(null, '', f === 'all' ? location.pathname : '#show-' + f);
    };
    chips.forEach(c => {
      c.insertAdjacentHTML('beforeend', ' <span class="n">' + cards.filter(k => has(k, c.dataset.f)).length + '</span>');
      c.addEventListener('click', () => apply(c.dataset.f, true));
    });
    const h = location.hash.replace('#show-', '');
    apply(chips.some(c => c.dataset.f === h) ? h : 'all', false);
  }
}
