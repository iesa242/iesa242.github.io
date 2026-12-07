/* Mohamed Thameezudeen — personal site */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

  const PROFILE = {
    name: 'Mohamed Thameezudeen',
    github: 'https://github.com/iesa242',
    githubUser: 'iesa242',
    linkedin: 'https://www.linkedin.com/in/mohamed-thameezudeen/',
    email: 'mohamediesa3@gmail.com',
  };

  /* ------------------------------------------------------------------ boot */
  function boot(done) {
    const el = $('#boot');
    let seen = false;
    try { seen = sessionStorage.getItem('mt-boot') === '1'; } catch (e) { /* storage blocked */ }
    if (!el) return done();
    if (reduce || seen) { el.remove(); return done(); }

    const log = $('#boot-log');
    const fill = $('#boot-fill');
    const lines = [
      '&gt; establishing secure session…',
      '&gt; handshake <b>ok</b> · tls 1.3',
      '&gt; verifying integrity… <b>ok</b>',
      '&gt; loading profile: mohamed_thameezudeen',
      '&gt; <b>access granted.</b>',
    ];
    let i = 0;
    let finished = false;
    let timer;

    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      removeEventListener('keydown', finish);
      try { sessionStorage.setItem('mt-boot', '1'); } catch (e) { /* ignore */ }
      el.classList.add('done');
      setTimeout(() => el.remove(), 750);
      done();
    };
    const next = () => {
      if (i >= lines.length) { timer = setTimeout(finish, 280); return; }
      const p = document.createElement('p');
      p.innerHTML = lines[i++];
      log.appendChild(p);
      fill.style.width = `${(i / lines.length) * 100}%`;
      timer = setTimeout(next, 150 + Math.random() * 130);
    };
    el.addEventListener('click', finish);
    addEventListener('keydown', finish);
    next();
  }

  /* -------------------------------------------------------- hero name fit */
  function heroName() {
    const h1 = $('#hero-name');
    if (!h1) return { play() {} };
    const lines = $$('.hero-line', h1);
    const finals = lines.map((l) => l.textContent);
    let ratio = 0; // widest line width per 1px of font-size

    const measure = () => {
      h1.style.fontSize = '100px';
      lines.forEach((l, i) => { l.textContent = finals[i]; });
      const widest = Math.max(...lines.map((l) => l.getBoundingClientRect().width));
      ratio = widest / 100;
    };
    const fit = () => {
      if (!ratio) return;
      const avail = h1.parentElement.clientWidth
        - parseFloat(getComputedStyle(h1.parentElement).paddingLeft)
        - parseFloat(getComputedStyle(h1.parentElement).paddingRight);
      const byWidth = avail / ratio;
      const byHeight = innerHeight * 0.2; // keep two lines + the rest above the fold
      h1.style.fontSize = `${Math.max(34, Math.min(byWidth, byHeight, 230))}px`;
    };

    const ready = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    ready.then(() => { measure(); fit(); });
    addEventListener('resize', fit);

    const GLYPHS = 'ABCDEFGHJKLNPRSTUVXYZ0123456789#%$/';
    const scramble = (el, final, delay) => {
      const dur = 1100;
      let start = 0;
      let last = 0;
      const tick = (now) => {
        if (!start) start = now + delay;
        const t = Math.max(0, Math.min(1, (now - start) / dur));
        if (now - last > 38 || t === 1) {
          last = now;
          const solved = Math.floor(t * final.length);
          let s = final.slice(0, solved);
          for (let k = solved; k < final.length; k++) s += GLYPHS[(Math.random() * GLYPHS.length) | 0];
          el.textContent = s;
        }
        if (t < 1) requestAnimationFrame(tick); else el.textContent = final;
      };
      requestAnimationFrame(tick);
    };

    return {
      play() {
        if (reduce) return;
        ready.then(() => lines.forEach((l, i) => scramble(l, finals[i], i * 220)));
      },
    };
  }

  /* -------------------------------------------------------------- rotator */
  function rotator() {
    const el = $('#rotator');
    if (!el || reduce) return;
    const phrases = [
      'securing systems.',
      'building full-stack apps.',
      'training AI models.',
      'troubleshooting networks.',
      'breaking things to learn how they work.',
    ];
    let p = 0;
    let c = phrases[0].length;
    let deleting = true;
    const step = () => {
      const word = phrases[p];
      c += deleting ? -1 : 1;
      el.textContent = word.slice(0, c);
      let wait = deleting ? 28 : 55 + Math.random() * 40;
      if (!deleting && c === word.length) { deleting = true; wait = 2100; }
      else if (deleting && c === 0) { deleting = false; p = (p + 1) % phrases.length; wait = 320; }
      setTimeout(step, wait);
    };
    setTimeout(step, 2600);
  }

  /* ------------------------------------------------------- drifting leaves */
  function leaves() {
    const canvas = $('#net');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const TONES = ['#1b7f3b', '#2f9e4f', '#6dbb5a', '#a3c96a', '#3d6b4a', '#c9b458'];
    let w = 0, h = 0, items = [], raf = 0, lastScroll = scrollY, scrollPush = 0;
    const mouse = { x: -9999, y: -9999 };

    const make = (anywhere) => {
      const depth = Math.random(); // 0 = far and small, 1 = near and large
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : -50 - Math.random() * 80,
        size: 9 + depth * 20,
        depth,
        rot: Math.random() * 6.283,
        vr: (Math.random() - 0.5) * 0.01,
        sway: Math.random() * 6.283,
        swaySpeed: 0.006 + Math.random() * 0.01,
        tumble: Math.random() * 6.283,
        tumbleSpeed: 0.004 + Math.random() * 0.012,
        vy: 0.16 + depth * 0.42,
        px: 0, py: 0, // pushes from the pointer
        tone: TONES[(Math.random() * TONES.length) | 0],
        alpha: 0.16 + depth * 0.3,
      };
    };

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(14, Math.min(40, Math.round((w * h) / 42000)));
      items = Array.from({ length: count }, () => make(true));
      if (reduce) draw();
    };

    const drawLeaf = (l) => {
      const s = l.size;
      ctx.save();
      ctx.translate(l.x, l.y);
      ctx.rotate(l.rot);
      ctx.scale(0.45 + Math.abs(Math.cos(l.tumble)) * 0.55, 1); // tumbling in the air
      ctx.globalAlpha = l.alpha;
      ctx.fillStyle = l.tone;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.78, -s * 0.5, s * 0.62, s * 0.5, 0, s);
      ctx.bezierCurveTo(-s * 0.62, s * 0.5, -s * 0.78, -s * 0.5, 0, -s);
      ctx.fill();
      // midrib, stem and veins
      ctx.strokeStyle = 'rgba(255, 255, 255, .55)';
      ctx.lineWidth = Math.max(0.6, s * 0.045);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.8); ctx.lineTo(0, s * 1.28);
      for (let k = -1; k <= 1; k++) {
        const y = k * s * 0.34;
        ctx.moveTo(0, y); ctx.lineTo(s * 0.34, y - s * 0.24);
        ctx.moveTo(0, y); ctx.lineTo(-s * 0.34, y - s * 0.24);
      }
      ctx.stroke();
      ctx.restore();
    };

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (const l of items) drawLeaf(l);
    }

    const step = () => {
      for (const l of items) {
        l.sway += l.swaySpeed;
        l.tumble += l.tumbleSpeed;
        l.rot += l.vr + Math.sin(l.sway) * 0.004;

        // a breeze from the pointer
        const dx = l.x - mouse.x, dy = l.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 150 * 150 && d2 > 1) {
          const d = Math.sqrt(d2);
          const f = (1 - d / 150) * 0.9;
          l.px += (dx / d) * f; l.py += (dy / d) * f;
          l.rot += f * 0.06;
        }
        l.px *= 0.94; l.py *= 0.94;

        l.x += Math.sin(l.sway) * (0.35 + l.depth * 0.5) + 0.12 + l.px;
        l.y += l.vy + l.py - scrollPush * (0.15 + l.depth * 0.35); // parallax while scrolling

        if (l.y > h + 60) Object.assign(l, make(false));
        else if (l.y < -160) l.y = h + 40;
        if (l.x > w + 60) l.x = -50; else if (l.x < -60) l.x = w + 50;
      }
      scrollPush *= 0.8;
      draw();
      raf = document.hidden ? 0 : requestAnimationFrame(step);
    };
    const start = () => { if (!raf && !reduce) raf = requestAnimationFrame(step); };

    resize();
    let rt;
    addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(resize, 150); });
    addEventListener('pointermove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
    addEventListener('scroll', () => {
      const dy = scrollY - lastScroll; lastScroll = scrollY;
      scrollPush = Math.max(-40, Math.min(40, scrollPush + dy * 0.25));
    }, { passive: true });
    document.addEventListener('visibilitychange', start);
    start();
  }

  /* ----------------------------------------------------- reveal on scroll */
  function reveals() {
    const els = $$('.reveal');
    if (reduce || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target;
        el.classList.add('in');
        io.unobserve(el);
        // drop the reveal transition afterwards so hover/tilt transitions feel snappy
        setTimeout(() => el.classList.remove('reveal', 'in'), 1400);
        $$('[data-count]', el).forEach(count);
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach((e) => io.observe(e));
  }

  function count(el) {
    const target = +el.dataset.count;
    if (reduce || !target) return;
    const from = target > 100 ? target - 26 : 0;
    const dur = 1300;
    let start = 0;
    const tick = (now) => {
      if (!start) start = now;
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(from + (target - from) * eased);
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------------------------------------------------------------- chrome */
  function chrome() {
    const nav = $('#nav');
    const fill = $('#progress-fill');
    const tl = $('#timeline');
    const tlFill = $('#tl-fill');
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      nav.classList.toggle('scrolled', y > 30);
      fill.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      if (tl && tlFill) {
        const r = tl.getBoundingClientRect();
        const p = (innerHeight * 0.62 - r.top) / r.height;
        tlFill.style.transform = `scaleY(${Math.max(0, Math.min(1, p))})`;
      }
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', update);
    update();

    // active nav link
    const links = $$('.nav-links a');
    const byId = Object.fromEntries(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          links.forEach((a) => a.classList.remove('active'));
          byId[e.target.id] && byId[e.target.id].classList.add('active');
        }
      }
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(byId).forEach((id) => { const s = document.getElementById(id); s && io.observe(s); });

    // mobile menu
    const toggle = $('#nav-toggle');
    const menu = $('#nav-links');
    const setOpen = (open) => {
      menu.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    };
    toggle.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });

    const year = $('#year');
    if (year) year.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------- pointer-driven polish */
  function pointerFx() {
    if (!finePointer || reduce) return;

    // ambient glow that trails the cursor
    const glow = $('#cursor-glow');
    let gx = innerWidth / 2, gy = innerHeight / 2, tx = gx, ty = gy, on = false;
    addEventListener('pointermove', (e) => {
      tx = e.clientX; ty = e.clientY;
      if (!on) { on = true; glow.classList.add('on'); }
    }, { passive: true });
    const follow = () => {
      gx += (tx - gx) * 0.12; gy += (ty - gy) * 0.12;
      glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
      requestAnimationFrame(follow);
    };
    follow();

    // tilt + spotlight on cards
    $$('.tilt').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', `${px * 100}%`);
        card.style.setProperty('--my', `${py * 100}%`);
        const max = card.classList.contains('card--feature') ? 2 : 4;
        card.style.transform = `perspective(1100px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });

    // magnetic buttons
    $$('.magnetic').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${dx * 0.18}px, ${dy * 0.28}px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  /* -------------------------------------------------------------- terminal */
  function terminal() {
    const body = $('#term-body');
    const out = $('#term-out');
    const input = $('#term-input');
    if (!body || !out || !input) return;

    const history = [];
    let hIndex = 0;
    let touched = false;

    const link = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;

    const commands = {
      help: () => [
        '<span class="w">Available commands</span>',
        '  <span class="k">whoami</span>       who is this guy?',
        '  <span class="k">neofetch</span>     system summary, but for a person',
        '  <span class="k">projects</span>     things I\'ve built',
        '  <span class="k">skills</span>       languages, frameworks, tools',
        '  <span class="k">experience</span>   work history',
        '  <span class="k">education</span>    school &amp; certifications',
        '  <span class="k">awards</span>       wins &amp; milestones',
        '  <span class="k">contact</span>      how to reach me',
        '  <span class="k">github</span> / <span class="k">linkedin</span>   open my profiles',
        '  <span class="k">clear</span>        wipe the screen',
        '',
        '<span class="d">tip: ↑/↓ for history, Tab to autocomplete. There are a few hidden ones too.</span>',
      ].join('\n'),

      whoami: () => [
        '<span class="w">Mohamed Thameezudeen</span> — he/him',
        'Final-year Computer Science student @ Sacramento State.',
        'Headed for <span class="k">cybersecurity</span>. Full-stack developer, AI trainer,',
        'and the person friends call when the Wi-Fi stops working.',
      ].join('\n'),

      about: () => commands.whoami(),

      neofetch: () => `<div class="neo"><pre>
 ███╗   ███╗████████╗
 ████╗ ████║╚══██╔══╝
 ██╔████╔██║   ██║
 ██║╚██╔╝██║   ██║
 ██║ ╚═╝ ██║   ██║
 ╚═╝     ╚═╝   ╚═╝</pre><dl><dt>user</dt><dd>mohamed@sacramento</dd><dt>role</dt><dd>CS student · aspiring security professional</dd><dt>school</dt><dd>Sacramento State — B.S. CS, Dec 2026</dd><dt>shell</dt><dd>JavaScript, TypeScript, Python, Java, C, C++</dd><dt>stack</dt><dd>Next.js · React · MERN · Supabase</dd><dt>now</dt><dd>AI Trainer @ Handshake</dd><dt>studying</dt><dd>Security+ · Network+ · Google Cybersecurity</dd><dt>uptime</dt><dd>3+ yrs of hands-on tech support</dd><dt>status</dt><dd><span class="k">open to work</span></dd><div class="swatches"><i style="background:#1b7f3b"></i><i style="background:#9be58a"></i><i style="background:#ffc46b"></i><i style="background:#ff5f57"></i><i style="background:#f4f2ec"></i><i style="background:#16251c"></i></div></dl></div>`,

      projects: () => [
        `<span class="a">★</span> <span class="w">Sentra Guide</span>        assistive computer-vision cane — <span class="a">1st place, Capital Hacks 5.0</span> — ${link('https://docs.google.com/presentation/d/1YVKEa6YSNDZY5uoK6RXyPcbn5VOsfBgCVnW3ip2RYsY/edit?usp=sharing', 'slides')}`,
        `<span class="k">●</span> <span class="w">NexaConvert</span>         Next.js conversions &amp; finance tools — ${link('https://nexaconvert.com', 'nexaconvert.com')}`,
        `<span class="k">●</span> <span class="w">American Adirai Forum</span>  community site with member accounts — ${link('https://americanadiraiforum.com', 'americanadiraiforum.com')}`,
        '<span class="k">●</span> <span class="w">Eyebrow Hub</span>         booking platform for a real client',
        '<span class="k">●</span> <span class="w">DiverseSmile</span>        MERN dental clinic management system',
        '',
        '<span class="d">scroll down to "Selected work" for the full story.</span>',
      ].join('\n'),

      skills: () => [
        '<span class="k">languages  </span> JavaScript · TypeScript · Python · Java · C · C++',
        '<span class="k">frameworks </span> Next.js · React · MERN · Supabase',
        '<span class="k">it/security</span> troubleshooting · network basics · device setup · role-based access',
        '<span class="k">tools      </span> Git · VS Code · Jira · Figma · Google Stitch',
        '<span class="k">ai         </span> model evaluation · data annotation · quality assurance',
      ].join('\n'),

      experience: () => [
        '<span class="d">2026-04 → now    </span> <span class="w">AI Trainer</span> @ Handshake',
        '<span class="d">2024-07 → 2026-10</span> <span class="w">Sales Rep / Store Manager</span> @ Metro by T-Mobile',
        '<span class="d">2024-04 → 2024-07</span> <span class="w">Account Manager</span> @ Verizon',
        '<span class="d">2022-06 → 2023-08</span> <span class="w">Sales Representative</span> @ Cricket Wireless',
      ].join('\n'),

      education: () => [
        '<span class="w">California State University, Sacramento</span> — B.S. Computer Science <span class="d">(Aug 2024 – Dec 2026)</span>',
        '<span class="w">Sacramento City College</span> — CS Transfer Certificate <span class="d">(Jun 2022 – May 2024)</span>',
        '',
        '<span class="a">in progress:</span> CompTIA Security+ · CompTIA Network+ · Google Cybersecurity Certificate',
      ].join('\n'),

      awards: () => [
        '<span class="a">[WIN]  </span> 1st place, Health &amp; Accessibility track — Capital Hacks 5.0 (Nov 2026)',
        '<span class="k">[SHOW] </span> Eyebrow Hub at Sac State\'s CS Senior Project Showcase',
        '<span class="k">[BUILD]</span> First hackathon — Sacramento\'s first AWS Hackathon',
      ].join('\n'),

      contact: () => [
        `<span class="k">email   </span> ${link(`mailto:${PROFILE.email}`, PROFILE.email)}`,
        `<span class="k">linkedin</span> ${link(PROFILE.linkedin, 'in/mohamed-thameezudeen')}`,
        `<span class="k">github  </span> ${link(PROFILE.github, '@' + PROFILE.githubUser)}`,
      ].join('\n'),

      github: () => { window.open(PROFILE.github, '_blank', 'noopener'); return `opening ${link(PROFILE.github, 'github.com/' + PROFILE.githubUser)} …`; },
      linkedin: () => { window.open(PROFILE.linkedin, '_blank', 'noopener'); return `opening ${link(PROFILE.linkedin, 'LinkedIn')} …`; },
      email: () => commands.contact(),

      ls: () => '<span class="k">about.txt</span>  <span class="k">projects/</span>  <span class="k">skills.json</span>  <span class="k">experience.log</span>  <span class="k">contact.vcf</span>  <span class="d">.secrets</span>',
      pwd: () => '/home/guest/mohamed',
      date: () => new Date().toString(),
      cat: (arg) => {
        const map = { 'about.txt': 'whoami', 'skills.json': 'skills', 'experience.log': 'experience', 'contact.vcf': 'contact', 'projects': 'projects', 'projects/': 'projects' };
        if (!arg) return '<span class="err">cat: missing file operand</span>';
        if (arg === '.secrets') return '<span class="err">cat: .secrets: Permission denied</span> <span class="d">— nice try. least privilege, always.</span>';
        return map[arg] ? commands[map[arg]]() : `<span class="err">cat: ${escapeHtml(arg)}: No such file or directory</span>`;
      },
      echo: (arg, raw) => escapeHtml(raw),
      sudo: (arg, raw) => {
        if (/hire[-\s]?me/i.test(raw)) {
          return [
            '<span class="d">[sudo] password for recruiter: ********</span>',
            '<span class="k">✔ access granted.</span>',
            '',
            '<span class="w">Excellent decision.</span> Let\'s talk:',
            `  ${link(`mailto:${PROFILE.email}?subject=Let's%20talk`, PROFILE.email)}`,
            `  ${link(PROFILE.linkedin, 'Message me on LinkedIn')}`,
          ].join('\n');
        }
        return '<span class="err">guest is not in the sudoers file. This incident will be reported.</span>';
      },
      hack: () => '<span class="k">I only do that with written authorization.</span> <span class="d">Blue team at heart.</span>',
      exit: () => '<span class="d">there is no escape. try</span> <span class="k">help</span><span class="d">.</span>',
      rm: () => '<span class="err">rm: refusing to remove a perfectly good portfolio.</span>',
    };

    function escapeHtml(s) {
      return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    function print(cmdText, resultHtml) {
      const block = document.createElement('div');
      const cmd = document.createElement('div');
      cmd.className = 'cmd';
      const b = document.createElement('b');
      b.textContent = 'guest@mt:~$ ';
      cmd.append(b, document.createTextNode(cmdText));
      block.appendChild(cmd);
      if (resultHtml) {
        const res = document.createElement('div');
        res.className = 'res';
        res.innerHTML = resultHtml; // built from our own strings; user input is escaped
        block.appendChild(res);
      }
      out.appendChild(block);
      body.scrollTop = body.scrollHeight;
    }

    function run(raw) {
      const text = raw.trim();
      if (!text) { print('', ''); return; }
      history.push(text); hIndex = history.length;
      const [name, ...rest] = text.split(/\s+/);
      const key = name.toLowerCase();
      if (key === 'clear' || key === 'cls') { out.innerHTML = ''; return; }
      const fn = Object.prototype.hasOwnProperty.call(commands, key) ? commands[key] : null;
      const argText = text.slice(name.length).trim();
      print(text, fn ? fn(rest[0], argText) : `<span class="err">command not found: ${escapeHtml(name)}</span> <span class="d">— type</span> <span class="k">help</span>`);
    }

    function typeAndRun(text, speed = 55) {
      return new Promise((resolve) => {
        if (reduce) { run(text); return resolve(); }
        let i = 0;
        input.value = '';
        const step = () => {
          if (touched) { input.value = ''; return resolve(); }
          input.value = text.slice(0, ++i);
          if (i < text.length) setTimeout(step, speed + Math.random() * 40);
          else setTimeout(() => { input.value = ''; run(text); resolve(); }, 260);
        };
        step();
      });
    }

    input.addEventListener('keydown', (e) => {
      touched = true;
      if (e.key === 'Enter') {
        run(input.value); input.value = '';
      } else if (e.key === 'ArrowUp') {
        if (hIndex > 0) { hIndex--; input.value = history[hIndex]; e.preventDefault(); }
      } else if (e.key === 'ArrowDown') {
        if (hIndex < history.length) { hIndex++; input.value = history[hIndex] || ''; e.preventDefault(); }
      } else if (e.key === 'Tab') {
        const v = input.value.trim().toLowerCase();
        if (v) {
          const hit = Object.keys(commands).concat('clear').filter((c) => c.startsWith(v));
          if (hit.length === 1) { input.value = hit[0]; e.preventDefault(); }
          else if (hit.length > 1) { print(input.value, hit.map((c) => `<span class="k">${c}</span>`).join('  ')); e.preventDefault(); }
        }
      } else if (e.key === 'l' && e.ctrlKey) {
        out.innerHTML = ''; e.preventDefault();
      }
    });

    body.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      if (String(getSelection())) return; // don't steal a text selection
      input.focus({ preventScroll: true });
    });

    $('#term-chips').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-cmd]');
      if (!btn) return;
      touched = true;
      run(btn.dataset.cmd);
    });

    // greeting + a short self-running demo the first time it scrolls into view
    out.innerHTML = '<div class="res"><span class="d">MT-OS 2026.11 — session opened for</span> <span class="k">guest</span><span class="d">. Type</span> <span class="k">help</span> <span class="d">to look around.</span></div>';
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (touched) return;
      setTimeout(async () => {
        await typeAndRun('whoami');
        if (!touched) setTimeout(() => { if (!touched) typeAndRun('neofetch'); }, 700);
      }, 500);
    }, { threshold: 0.45 });
    io.observe(body);
  }

  /* ----------------------------------------------------------- live chart */
  function liveChart() {
    const line = $('#chart-line');
    const area = $('#chart-area');
    const read = $('#chart-read');
    const svg = $('#chart');
    if (!line || !svg) return;
    const W = 400, H = 180, N = 44;
    let v = 100;
    const pts = [];
    const next = () => { v += (Math.random() - 0.46) * 3.2; v = Math.max(82, Math.min(128, v)); return v; };
    for (let i = 0; i < N; i++) pts.push(next());

    const render = () => {
      const min = Math.min(...pts) - 2, max = Math.max(...pts) + 2;
      const xy = pts.map((p, i) => [(i / (N - 1)) * W, H - 14 - ((p - min) / (max - min)) * (H - 40)]);
      const d = xy.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
      line.setAttribute('d', d);
      area.setAttribute('d', `${d} L${W} ${H} L0 ${H} Z`);
      const pct = ((pts[N - 1] - pts[0]) / pts[0]) * 100;
      read.textContent = `${pct >= 0 ? '▲ +' : '▼ '}${pct.toFixed(2)}%`;
      read.style.color = pct >= 0 ? 'var(--acc)' : '#d43a2f';
    };
    render();
    if (reduce) return;
    let visible = false;
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(svg);
    setInterval(() => { if (!visible || document.hidden) return; pts.shift(); pts.push(next()); render(); }, 900);
  }

  /* --------------------------------------------------------------- github */
  function github() {
    const grid = $('#gh-grid');
    if (!grid) return;
    const src = $('#gh-src');
    const total = $('#gh-total');
    const months = $('#gh-months');
    const tip = $('#gh-tip');
    const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const get = (url) => fetch(url).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });

    // profile numbers
    get(`https://api.github.com/users/${PROFILE.githubUser}`).then((u) => {
      if (u.bio) $('#gh-bio').textContent = u.bio;
      if (typeof u.public_repos === 'number') $('#gh-repos').textContent = u.public_repos;
      if (typeof u.followers === 'number') $('#gh-followers').textContent = u.followers;
      if (u.created_at) $('#gh-since').textContent = new Date(u.created_at).getFullYear();
    }).catch(() => { /* keep the baked-in numbers */ });

    // contribution calendar (last 12 months)
    const render = (days) => {
      grid.innerHTML = '';
      months.innerHTML = '';
      const first = new Date(days[0].date + 'T00:00:00');
      const pad = first.getDay(); // rows are Sun..Sat
      for (let i = 0; i < pad; i++) grid.appendChild(document.createElement('i')).className = 'pad';
      let lastMonth = -1;
      days.forEach((d, idx) => {
        const cell = document.createElement('i');
        cell.dataset.level = d.level;
        const date = new Date(d.date + 'T00:00:00');
        cell.dataset.tip = `${d.count} contribution${d.count === 1 ? '' : 's'} on ${MONTHS[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
        cell.style.setProperty('--i', Math.floor((idx + pad) / 7));
        grid.appendChild(cell);
        const col = Math.floor((idx + pad) / 7);
        if (date.getMonth() !== lastMonth && date.getDate() <= 7) {
          lastMonth = date.getMonth();
          const m = document.createElement('span');
          m.textContent = MONTHS[lastMonth];
          m.style.gridColumn = col + 1;
          months.appendChild(m);
        }
      });
      const cols = Math.ceil((days.length + pad) / 7);
      grid.style.setProperty('--cols', cols);
      months.style.setProperty('--cols', cols);
      const wrap = grid.closest('.gh-scroll');
      if (wrap) wrap.scrollLeft = wrap.scrollWidth; // show the most recent weeks on small screens
    };

    grid.addEventListener('pointerover', (e) => {
      const cell = e.target.closest('i[data-tip]');
      if (!cell) { tip.textContent = 'Hover a square to see that day.'; return; }
      tip.textContent = cell.dataset.tip;
    });
    grid.addEventListener('pointerleave', () => { tip.textContent = 'Hover a square to see that day.'; });

    get(`https://github-contributions-api.jogruber.de/v4/${PROFILE.githubUser}?y=last`)
      .then((data) => {
        if (!data || !Array.isArray(data.contributions) || !data.contributions.length) throw new Error('empty');
        render(data.contributions);
        const n = data.total && (data.total.lastYear ?? Object.values(data.total)[0]);
        total.textContent = typeof n === 'number' ? n.toLocaleString() : data.contributions.reduce((s, d) => s + d.count, 0).toLocaleString();
        const active = data.contributions.filter((d) => d.count > 0).length;
        $('#gh-active').textContent = active;
        const best = data.contributions.reduce((m, d) => (d.count > m.count ? d : m), data.contributions[0]);
        $('#gh-best').textContent = best.count;
        src.textContent = '● live from GitHub';
        src.style.color = 'var(--acc)';
      })
      .catch(() => {
        $('#gh-contrib').classList.add('failed');
        src.textContent = '○ contribution data unavailable right now';
      });
  }

  /* ----------------------------------------------------------- copy email */
  function copyMail() {
    const btn = $('#copy-mail');
    const label = $('#copy-label');
    if (!btn) return;
    btn.addEventListener('click', async () => {
      const mail = btn.dataset.mail;
      try {
        await navigator.clipboard.writeText(mail);
        label.textContent = 'copied ✓';
      } catch (e) {
        location.href = `mailto:${mail}`;
        return;
      }
      setTimeout(() => { label.textContent = 'click to copy'; }, 1800);
    });
  }

  /* ------------------------------------------------------------------ init */
  const name = heroName();
  reveals();
  chrome();
  leaves();
  pointerFx();
  terminal();
  liveChart();
  github();
  copyMail();
  boot(() => { name.play(); rotator(); });
})();
