/**
 * Menna — Premium Emotional Productivity App
 */
(function () {
  'use strict';

  const EXAM_DATE = new Date('2026-07-16T00:00:00');
  const POMO_STUDY = 25 * 60;
  const POMO_BREAK = 5 * 60;
  const POMO_CIRC = 2 * Math.PI * 52;
  const RING_CIRC = 264;

  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];

  const COMFORT = [
    'انتي أقوى مما تتخيلي',
    'كل يوم تعب بيقربك من حلمك',
    'مش لازم تبقي مثالية… بس كمّلي',
    'هتفتخري بنفسك جدًا بعد كل ده',
    'الثانوية مرحلة… مش نهاية الحياة',
    'أنا مؤمن بيكي جدًا',
    'خدي نفس وكمّلي واحدة واحدة',
    'التعب دليل إنك بتحاولي',
    'قلبك أقوى من أي امتحان'
  ];

  const QUOTES = [
    'النجاح مش صدفة… هو تعب كل يوم',
    'كل سؤال بتحليه بيقربك من حلمك',
    'انتي مش لوحدك في الرحلة دي',
    'حلمك يستاهل كل تعب',
    'انتي أهم من أي درجة',
    'شهد وعيلتك فخورين بيكي',
    'ثقي في نفسك زي ما بنثق فيكي'
  ];

  const MOODS = {
    stressed: [
      'التوتر طبيعي في الثانوية. خدي نفسًا عميقًا — أربع ثواني شهيق، ستة زفير. اشربي مية. مش لازم كل حاجة تبقى مثالية النهاردة.',
      'ضغطك معناه إنك تهتمي. قسّمي المذاكرة لقطع صغيرة. أنا وشهد وعيلتك مؤمنين بيكي.'
    ],
    tired: [
      'التعب معناه إنك بتحاولي فعلًا. خدي 10 دقائق راحة بدون شاشة. جسمك محتاج راحة عشان دماغك يشتغل.',
      'مفيش عيب إنك ترتاحي. النوم الكويس جزء من النجاح مش ترف.'
    ],
    scared: [
      'الخوف طبيعي. الامتحان مش هيحدد قيمتك أبدًا. انتي أقوى من خوفك — عدّيتي صعوبات قبل كده وهتعدّي دي.',
      'خدي ورقة واكتبي تلات حاجات عملتيها صح النهاردة. التركيز على اللي عندك يهدّي الخوف.'
    ],
    unmotivated: [
      'فقدان الشغف بيحصل للكل. ابدئي بـ 5 دقائق بس. حلمك لسه موجود — الشغف بيرجع خطوة خطوة.',
      'مش محتاجة تحفيز كبير. محتاجة بداية صغيرة. افتحي كتاب واحد واقرئي صفحة واحدة.'
    ]
  };

  const BREAK_REMINDERS = [
    { icon: '💧', text: 'وقت المية — اشربي كوباية دلوقتي' },
    { icon: '🧘', text: 'وقفّي ومدّي جسمك دقيقة' },
    { icon: '👁', text: 'ريحي عينيك — بصّي لحاجة بعيدة 20 ثانية' },
    { icon: '🌬', text: 'خدي 5 أنفاس بطيئة وعميقة' }
  ];

  const HEART_ICONS = ['💗', '💕', '💖', '🩷', '🌸', '✨', '💝', '🤍'];
  const HEART_COLORS = ['#f48fb1', '#f8bbd9', '#e891b8', '#ce93d8', '#ffccbc', '#ffcdd2'];

  const LOVE_FLOAT_MSGS = [
    '💗 انتي قادرة',
    '💕 فخورين بيكي',
    '🌸 خطوة خطوة',
    '✨ مش لوحدك',
    '💖 شهد معاكي',
    '💗 خدي نفس',
    '💕 بتحاولي — وده يكفي'
  ];

  let prevCountdown = { d: '', h: '', m: '', s: '' };
  let pomoSec = POMO_STUDY;
  let pomoStudy = true;
  let pomoRunning = false;
  let pomoTimer = null;
  let journalTab = 'notes';
  let journalDebounce = null;
  let breakIndex = 0;

  // ─── Utilities ─────────────────────────────────────────

  function showToast(msg, duration = 3500) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), duration);
  }

  function spawnHearts(x, y, count = 12, burst = false) {
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'mini-particle' + (burst ? ' heart-burst' : '');
      p.textContent = HEART_ICONS[Math.floor(Math.random() * HEART_ICONS.length)];
      p.style.left = x + 'px';
      p.style.top = y + 'px';
      p.style.color = HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)];
      if (burst) {
        const angle = (Math.PI * 2 * i) / count;
        const dist = 40 + Math.random() * 50;
        p.style.setProperty('--hx', Math.cos(angle) * dist + 'px');
        p.style.setProperty('--hy', Math.sin(angle) * dist - 40 + 'px');
      } else {
        p.style.left = (x + (Math.random() - 0.5) * 70) + 'px';
        p.style.top = (y + (Math.random() - 0.5) * 40) + 'px';
      }
      document.body.appendChild(p);
      setTimeout(() => p.remove(), burst ? 1600 : 1400);
    }
  }

  function spawnParticles(x, y, count = 10) {
    spawnHearts(x, y, count, true);
  }

  function emotionBurst(type = 'love') {
    const el = $('#emotion-burst');
    if (!el) return;
    el.className = 'emotion-burst active burst-' + type;
    setTimeout(() => { el.className = 'emotion-burst'; }, 1200);
  }

  function spawnClickHeart(x, y) {
    const h = document.createElement('span');
    h.className = 'click-heart';
    h.textContent = HEART_ICONS[Math.floor(Math.random() * 4)];
    h.style.left = x + 'px';
    h.style.top = y + 'px';
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 900);
  }

  function animateCounter(el, target, opts = {}) {
    if (!el) return;
    const { suffix = '', decimals = 0 } = opts;
    const start = parseFloat(el.textContent) || 0;
    const dur = 800;
    const t0 = performance.now();
    function step(now) {
      const p = Math.min((now - t0) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      const val = start + (target - start) * ease;
      const shown = decimals ? val.toFixed(decimals) : Math.round(val);
      el.innerHTML = shown + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function setRing(id, percent) {
    const ring = $(id);
    if (!ring) return;
    const offset = RING_CIRC - (Math.min(100, percent) / 100) * RING_CIRC;
    ring.style.strokeDashoffset = offset;
  }

  function formatArTime(d = new Date()) {
    return d.toLocaleString('ar-EG', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function tickCountEl(id, val) {
    const el = $(id);
    if (!el || el.textContent === val) return;
    el.textContent = val;
    el.classList.remove('tick');
    void el.offsetWidth;
    el.classList.add('tick');
  }

  // ─── Loader ───────────────────────────────────────────

  function initLoader() {
    document.body.style.overflow = 'hidden';
    window.addEventListener('load', () => {
      setTimeout(() => {
        $('#loader')?.classList.add('hidden');
        document.body.style.overflow = '';
        $('.hero-grid')?.classList.add('visible');
      }, 2000);
    });
  }

  // ─── Cursor ───────────────────────────────────────────

  function initCursor() {
    const glow = $('#cursor-glow');
    const heart = $('#cursor-heart');
    if (window.innerWidth < 769) return;
    document.addEventListener('mousemove', (e) => {
      if (glow) {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
      }
      if (heart) {
        heart.style.left = e.clientX + 14 + 'px';
        heart.style.top = e.clientY - 8 + 'px';
      }
    });
  }

  // ─── Floating hearts (ambient) ────────────────────────

  function initFloatingHearts() {
    const layer = $('#hearts-layer');
    if (!layer) return;

    function addHeart() {
      const h = document.createElement('span');
      h.className = 'floating-heart';
      h.textContent = HEART_ICONS[Math.floor(Math.random() * HEART_ICONS.length)];
      h.style.left = Math.random() * 100 + '%';
      h.style.fontSize = 0.9 + Math.random() * 1.2 + 'rem';
      h.style.animationDuration = 12 + Math.random() * 14 + 's';
      h.style.animationDelay = Math.random() * 2 + 's';
      layer.appendChild(h);
      setTimeout(() => h.remove(), 28000);
    }

    for (let i = 0; i < 8; i++) setTimeout(addHeart, i * 800);
    setInterval(addHeart, 2800);
  }

  // ─── Love float messages ──────────────────────────────

  function initLoveFloats() {
    const box = $('#love-floats');
    if (!box) return;

    function show() {
      const msg = document.createElement('div');
      msg.className = 'love-float-msg';
      msg.textContent = LOVE_FLOAT_MSGS[Math.floor(Math.random() * LOVE_FLOAT_MSGS.length)];
      msg.style.top = 15 + Math.random() * 60 + '%';
      msg.style.right = 5 + Math.random() * 70 + '%';
      box.appendChild(msg);
      setTimeout(() => msg.remove(), 6000);
    }

    setInterval(show, 14000);
    setTimeout(show, 5000);
  }

  // ─── Particles (hearts & sparkles) ────────────────────

  function initParticles() {
    const box = $('#particles');
    if (!box) return;

    function add() {
      const isHeart = Math.random() > 0.35;
      const p = document.createElement('span');
      p.className = 'particle' + (isHeart ? ' heart-particle' : '');
      p.textContent = isHeart
        ? HEART_ICONS[Math.floor(Math.random() * HEART_ICONS.length)]
        : '✦';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDuration = 12 + Math.random() * 10 + 's';
      if (isHeart) p.style.color = HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)];
      box.appendChild(p);
      setTimeout(() => p.remove(), 22000);
    }

    for (let i = 0; i < 15; i++) setTimeout(add, i * 400);
    setInterval(add, 3500);
  }

  // ─── Global heart clicks ────────────────────────────────

  function initGlobalHearts() {
    document.addEventListener('click', (e) => {
      const interactive = e.target.closest(
        'button, .btn, .glass, .mood-chip, .task-item, .achievement-row, .wellness-card, .reason-card, .family-card'
      );
      if (interactive) {
        spawnClickHeart(e.clientX, e.clientY);
        if (Math.random() > 0.6) spawnHearts(e.clientX, e.clientY, 5, true);
      }
    });
  }

  // ─── Love burst button ────────────────────────────────

  function initLoveBurst() {
    $('#love-burst-btn')?.addEventListener('click', (e) => {
      emotionBurst('love');
      spawnHearts(e.clientX, e.clientY, 20, true);
      spawnHearts(window.innerWidth / 2, window.innerHeight / 2, 15, true);
      showToast('💗 حب كتير ليكي — انتي تستاهلي');
      const msgs = [
        'انتي محبوبة جدًا',
        'قلبك جميل وقوي',
        'شهد فخورة بيكي',
        'الدنيا أحلى بيكي فيها',
        'انتي نور'
      ];
      const box = $('#comfort-message');
      if (box) {
        box.textContent = '💗 ' + msgs[Math.floor(Math.random() * msgs.length)];
        box.classList.add('show');
      }
    });
  }

  // ─── Navbar + active section ──────────────────────────

  function initNav() {
    const nav = $('#navbar');
    const toggle = $('#nav-toggle');
    const links = $('#nav-links');
    const sections = $$('section[id]');

    window.addEventListener('scroll', () => {
      nav?.classList.toggle('scrolled', window.scrollY > 40);

      let current = '';
      sections.forEach((sec) => {
        if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
      });
      $$('.nav-links a').forEach((a) => {
        a.classList.toggle('active', a.dataset.section === current);
      });
    });

    toggle?.addEventListener('click', () => {
      toggle.classList.toggle('open');
      links?.classList.toggle('open');
      toggle.setAttribute('aria-expanded', links?.classList.contains('open'));
    });

    $$('.nav-links a').forEach((a) => {
      a.addEventListener('click', () => {
        toggle?.classList.remove('open');
        links?.classList.remove('open');
      });
    });
  }

  // ─── Theme ────────────────────────────────────────────

  function initTheme() {
    if (Storage.get('theme') === 'dark') document.body.classList.add('dark-mode');
    $('#theme-toggle')?.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      Storage.set('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
    });
  }

  // ─── Scroll reveal ────────────────────────────────────

  function initReveal() {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    $$('.reveal, .reveal-stagger').forEach((el) => obs.observe(el));
  }

  // ─── Countdown (July 16, 2026) ────────────────────────

  function initCountdown() {
    function update() {
      const now = new Date();
      const diff = EXAM_DATE - now;

      if (diff <= 0) {
        ['days', 'hours', 'minutes', 'seconds'].forEach((id) => tickCountEl('#' + id, '00'));
        return;
      }

      const d = pad(Math.floor(diff / 86400000));
      const h = pad(Math.floor((diff % 86400000) / 3600000));
      const m = pad(Math.floor((diff % 3600000) / 60000));
      const s = pad(Math.floor((diff % 60000) / 1000));

      if (prevCountdown.d !== d) tickCountEl('#days', d);
      if (prevCountdown.h !== h) tickCountEl('#hours', h);
      if (prevCountdown.m !== m) tickCountEl('#minutes', m);
      if (prevCountdown.s !== s) tickCountEl('#seconds', s);
      prevCountdown = { d, h, m, s };

      const mini = $('#mini-days');
      if (mini) mini.textContent = parseInt(d, 10);
    }
    update();
    setInterval(update, 1000);
  }

  // ─── Study stats ──────────────────────────────────────

  function getStats() {
    return Storage.getDaily('stats', {
      hours: 0,
      tasksDone: 0,
      achievements: 0,
      pomoSessions: 0
    });
  }

  function saveStats(stats) {
    Storage.setDaily('stats', stats);
  }

  function getStreak() {
    const streak = Storage.get('streak', { last: '', count: 0 });
    const today = Storage.todayKey();
    if (streak.last === today) return streak.count;
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yKey = yesterday.toISOString().slice(0, 10);
    if (streak.last === yKey) return streak.count;
    return streak.last ? 0 : streak.count;
  }

  function recordStudyDay() {
    const today = Storage.todayKey();
    const streak = Storage.get('streak', { last: '', count: 0 });
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yKey = yesterday.toISOString().slice(0, 10);

    if (streak.last === today) return streak.count;
    streak.count = streak.last === yKey ? streak.count + 1 : 1;
    streak.last = today;
    Storage.set('streak', streak);
    return streak.count;
  }

  function updateStatsUI() {
    const stats = getStats();
    const tasks = Storage.get('tasks', []);
    const today = Storage.todayKey();
    const todayTasks = tasks.filter((t) => t.date === today);
    const done = todayTasks.filter((t) => t.done).length;
    const total = todayTasks.length || 1;
    const productivity = Math.min(100, Math.round((done / total) * 50 + stats.hours * 8 + stats.achievements * 15));
    const streak = getStreak();

    animateCounter($('#stat-hours'), Math.round(stats.hours * 10) / 10, { decimals: 1 });
    animateCounter($('#stat-tasks'), done);
    animateCounter($('#stat-score'), productivity, { suffix: '<span class="stat-pct">%</span>' });
    animateCounter($('#stat-streak'), streak);

    setRing('#ring-hours', Math.min(100, stats.hours / 4 * 100));
    setRing('#ring-tasks', total ? (done / total) * 100 : 0);
    setRing('#ring-score', productivity);
    setRing('#ring-streak', Math.min(100, streak * 14));
  }

  function addStudyHours(minutes) {
    const stats = getStats();
    stats.hours = (stats.hours || 0) + minutes / 60;
    stats.pomoSessions = (stats.pomoSessions || 0) + 1;
    saveStats(stats);
    recordStudyDay();
    updateStatsUI();
  }

  // ─── Pomodoro ─────────────────────────────────────────

  function initPomodoro() {
    const progress = $('#timer-progress');
    if (progress) {
      progress.style.strokeDasharray = POMO_CIRC;
      progress.style.strokeDashoffset = 0;
    }

    function render() {
      const m = pad(Math.floor(pomoSec / 60));
      const s = pad(pomoSec % 60);
      $('#timer-minutes').textContent = m;
      $('#timer-seconds').textContent = s;
      const total = pomoStudy ? POMO_STUDY : POMO_BREAK;
      if (progress) {
        progress.style.strokeDashoffset = POMO_CIRC - (pomoSec / total) * POMO_CIRC;
      }
    }

    function tick() {
      pomoSec--;
      render();
      if (pomoSec <= 0) {
        clearInterval(pomoTimer);
        pomoRunning = false;
        if (pomoStudy) {
          addStudyHours(25);
          showToast('أحسنتِ! 25 دقيقة اكتملت — خدي راحة 5 دقائق');
        } else {
          showToast('راحة انتهت — جاهزة للتركيز؟');
        }
        pomoStudy = !pomoStudy;
        pomoSec = pomoStudy ? POMO_STUDY : POMO_BREAK;
        $('#timer-mode').textContent = pomoStudy ? 'وقت الدراسة' : 'وقت الراحة';
        render();
        spawnParticles(window.innerWidth / 2, window.innerHeight / 2, 10);
      }
    }

    render();

    $('#timer-start')?.addEventListener('click', () => {
      if (pomoRunning) return;
      pomoRunning = true;
      pomoTimer = setInterval(tick, 1000);
    });

    $('#timer-pause')?.addEventListener('click', () => {
      clearInterval(pomoTimer);
      pomoRunning = false;
    });

    $('#timer-reset')?.addEventListener('click', () => {
      clearInterval(pomoTimer);
      pomoRunning = false;
      pomoStudy = true;
      pomoSec = POMO_STUDY;
      $('#timer-mode').textContent = 'وقت الدراسة';
      render();
    });
  }

  // ─── Tasks ────────────────────────────────────────────

  function renderTasks() {
    const list = $('#task-list');
    if (!list) return;
    const tasks = Storage.get('tasks', []);
    const today = Storage.todayKey();
    const todayTasks = tasks.filter((t) => t.date === today);

    if (!todayTasks.length) {
      list.innerHTML = '<li class="task-empty">لا توجد مهام — أضيفي أول مهمة لليوم</li>';
    } else {
      list.innerHTML = todayTasks
        .map(
          (t) => `
        <li class="task-item ${t.done ? 'done' : ''}" data-id="${t.id}">
          <button class="task-check" aria-label="إكمال"></button>
          <span class="task-text">${escapeHtml(t.text)}</span>
          <button class="task-delete" aria-label="حذف">×</button>
        </li>`
        )
        .join('');
    }

    const done = todayTasks.filter((t) => t.done).length;
    const pct = todayTasks.length ? Math.round((done / todayTasks.length) * 100) : 0;
    $('#tasks-percent').textContent = pct + '%';
    $('#tasks-progress-fill').style.width = pct + '%';

    const stats = getStats();
    stats.tasksDone = done;
    saveStats(stats);
    updateStatsUI();
  }

  function escapeHtml(s) {
    const d = document.createElement('div');
    d.textContent = s;
    return d.innerHTML;
  }

  function initTasks() {
    renderTasks();

    $('#task-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = $('#task-input');
      const text = input?.value.trim();
      if (!text) return;
      const tasks = Storage.get('tasks', []);
      tasks.push({
        id: Date.now().toString(),
        text,
        done: false,
        date: Storage.todayKey()
      });
      Storage.set('tasks', tasks);
      input.value = '';
      renderTasks();
      showToast('تمت إضافة المهمة');
    });

    $('#task-list')?.addEventListener('click', (e) => {
      const item = e.target.closest('.task-item');
      if (!item) return;
      const id = item.dataset.id;
      let tasks = Storage.get('tasks', []);

      if (e.target.classList.contains('task-delete')) {
        tasks = tasks.filter((t) => t.id !== id);
        Storage.set('tasks', tasks);
        renderTasks();
        return;
      }

      if (e.target.classList.contains('task-check') || e.target.closest('.task-check')) {
        tasks = tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
        Storage.set('tasks', tasks);
        renderTasks();
        if (tasks.find((t) => t.id === id)?.done) {
          spawnParticles(e.clientX, e.clientY);
          confettiBurst();
        }
      }
    });
  }

  // ─── Journal ──────────────────────────────────────────

  function loadJournalTab() {
    const data = Storage.get('journal', {});
    const area = $('#journal-textarea');
    if (area) area.value = data[journalTab]?.draft || '';
    $('#journal-timestamp').textContent = data[journalTab]?.updated
      ? 'آخر تحديث: ' + data[journalTab].updated
      : '';
    renderJournalList();
  }

  function saveJournalDraft() {
    const data = Storage.get('journal', {});
    const text = $('#journal-textarea')?.value || '';
    if (!data[journalTab]) data[journalTab] = {};
    data[journalTab].draft = text;
    data[journalTab].updated = formatArTime();
    Storage.set('journal', data);
    $('#journal-timestamp').textContent = 'آخر تحديث: ' + data[journalTab].updated;
    const badge = $('#autosave-badge');
    badge?.classList.add('show');
    setTimeout(() => badge?.classList.remove('show'), 2000);
  }

  function saveJournalEntry() {
    const text = $('#journal-textarea')?.value.trim();
    if (!text) return showToast('اكتبي شيئًا أولًا');
    const data = Storage.get('journal', {});
    if (!data[journalTab]) data[journalTab] = { entries: [] };
    if (!data[journalTab].entries) data[journalTab].entries = [];
    data[journalTab].entries.unshift({
      text,
      time: new Date().toISOString(),
      label: formatArTime()
    });
    data[journalTab].draft = '';
    Storage.set('journal', data);
    $('#journal-textarea').value = '';
    renderJournalList();
    showToast('تم حفظ الملاحظة');
    spawnParticles(window.innerWidth / 2, 400);
  }

  function renderJournalList() {
    const list = $('#journal-saved-list');
    if (!list) return;
    const entries = Storage.get('journal', {})[journalTab]?.entries || [];
    list.innerHTML = entries
      .slice(0, 5)
      .map(
        (e) =>
          `<li class="journal-saved-item"><time>${e.label}</time>${escapeHtml(e.text.slice(0, 120))}${e.text.length > 120 ? '…' : ''}</li>`
      )
      .join('');
  }

  function initJournal() {
    loadJournalTab();

    $$('.journal-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        saveJournalDraft();
        $$('.journal-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        journalTab = tab.dataset.tab;
        loadJournalTab();
      });
    });

    $('#journal-textarea')?.addEventListener('input', () => {
      clearTimeout(journalDebounce);
      journalDebounce = setTimeout(saveJournalDraft, 600);
    });

    $('#journal-save')?.addEventListener('click', saveJournalEntry);
    $('#journal-clear')?.addEventListener('click', () => {
      if (confirm('مسح النص الحالي؟')) {
        $('#journal-textarea').value = '';
        saveJournalDraft();
      }
    });
  }

  // ─── Future letter ────────────────────────────────────

  function initFutureLetter() {
    const lock = $('#future-lock');
    const edit = $('#future-edit');
    const read = $('#future-read');
    const panel = $('#future-panel');

    function getSaved() {
      return Storage.get('future_letter', null);
    }

    function showLock() {
      lock?.classList.remove('hidden');
      edit?.classList.add('hidden');
      read?.classList.add('hidden');
    }

    function showRead() {
      const saved = getSaved();
      lock?.classList.add('hidden');
      edit?.classList.add('hidden');
      read?.classList.remove('hidden');
      $('#future-content').textContent = saved?.text || '';
    }

    function showEdit() {
      const saved = getSaved();
      lock?.classList.add('hidden');
      read?.classList.add('hidden');
      edit?.classList.remove('hidden');
      $('#future-textarea').value = saved?.text || '';
    }

    if (getSaved()?.text) showRead();
    else showLock();

    $('#future-unlock')?.addEventListener('click', () => {
      panel?.classList.add('unlocking');
      setTimeout(() => {
        panel?.classList.remove('unlocking');
        if (getSaved()?.text) showRead();
        else showEdit();
      }, 500);
    });

    $('#future-save')?.addEventListener('click', () => {
      const text = $('#future-textarea')?.value.trim();
      if (!text) return showToast('اكتبي رسالتك أولًا');
      Storage.set('future_letter', { text, date: new Date().toISOString() });
      showRead();
      showToast('رسالتك محفوظة ومقفولة بأمان');
      spawnParticles(window.innerWidth / 2, 350, 8);
    });

    $('#future-cancel')?.addEventListener('click', () => {
      getSaved()?.text ? showRead() : showLock();
    });

    $('#future-edit-btn')?.addEventListener('click', showEdit);
  }

  // ─── Mood ─────────────────────────────────────────────

  function initMood() {
    $$('.mood-chip').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        $$('.mood-chip').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const mood = btn.dataset.mood;
        const msgs = MOODS[mood] || [];
        const msg = msgs[Math.floor(Math.random() * msgs.length)];
        const textEl = $('#mood-response-text');
        const box = $('#mood-response');
        if (textEl) textEl.textContent = '💗 ' + msg;
        if (box) box.classList.add('show');
        emotionBurst(mood);
        spawnHearts(e.clientX, e.clientY, 14, true);
        spawnHearts(window.innerWidth / 2, window.innerHeight / 2, 8, true);
      });
    });
  }

  // ─── Comfort & quotes ─────────────────────────────────

  function initComfort() {
    $('#comfort-btn')?.addEventListener('click', (e) => {
      const msg = COMFORT[Math.floor(Math.random() * COMFORT.length)];
      const box = $('#comfort-message');
      if (box) {
        box.textContent = '💗 ' + msg;
        box.classList.add('show');
      }
      emotionBurst('love');
      spawnHearts(e.clientX, e.clientY, 16, true);
    });

    $('#quote-btn')?.addEventListener('click', (e) => {
      const el = $('#quote-display');
      const q = QUOTES[Math.floor(Math.random() * QUOTES.length)];
      el.style.opacity = '0';
      setTimeout(() => {
        el.textContent = '💗 ' + q;
        el.style.opacity = '1';
      }, 200);
      if (e.clientX) spawnHearts(e.clientX, e.clientY, 8, true);
    });
  }

  // ─── Break reminders on scroll ────────────────────────

  function initBreakReminders() {
    const el = $('#break-reminder');
    let shown = 0;
    const maxPerSession = 4;
    const milestones = [0.25, 0.5, 0.75];
    const hit = new Set();

    window.addEventListener(
      'scroll',
      () => {
        if (shown >= maxPerSession) return;
        const ratio = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
        milestones.forEach((m, i) => {
          if (ratio >= m && !hit.has(i)) {
            hit.add(i);
            shown++;
            const r = BREAK_REMINDERS[breakIndex % BREAK_REMINDERS.length];
            breakIndex++;
            if (el) {
              el.innerHTML = `<span>${r.icon}</span> ${r.text}`;
              el.classList.add('show');
              spawnHearts(window.innerWidth / 2, window.innerHeight - 100, 6, true);
              setTimeout(() => el.classList.remove('show'), 5000);
            }
          }
        });
      },
      { passive: true }
    );
  }

  // ─── Achievements + confetti ──────────────────────────

  function confettiBurst() {
    const canvas = $('#confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#f48fb1', '#f8bbd9', '#e1bee7', '#ffccbc', '#fce4ec', '#ce93d8'];
    const pieces = Array.from({ length: 60 }, () => ({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 12,
      vy: (Math.random() - 0.5) * 12 - 3,
      c: colors[Math.floor(Math.random() * colors.length)],
      s: 3 + Math.random() * 4
    }));
    let frame;
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.15;
        if (p.y < canvas.height) alive = true;
        ctx.fillStyle = p.c;
        ctx.fillRect(p.x, p.y, p.s, p.s * 0.6);
      });
      if (alive) frame = requestAnimationFrame(draw);
      else cancelAnimationFrame(frame);
    }
    draw();
  }

  function initAchievements() {
    const saved = Storage.getDaily('achievements', {});
    $$('.achievement-check').forEach((cb) => {
      if (saved[cb.dataset.key]) cb.checked = true;
      cb.addEventListener('change', () => {
        const ach = Storage.getDaily('achievements', {});
        ach[cb.dataset.key] = cb.checked;
        Storage.setDaily('achievements', ach);
        const stats = getStats();
        stats.achievements = Object.values(ach).filter(Boolean).length;
        saveStats(stats);
        updateStatsUI();
        if (cb.checked) {
          confettiBurst();
          showToast('إنجاز رائع اليوم!');
          spawnParticles(
            cb.getBoundingClientRect().left,
            cb.getBoundingClientRect().top
          );
        }
      });
    });
  }

  // ─── Hero typewriter eyebrow ──────────────────────────

  function initHeroEyebrow() {
    const el = $('#hero-eyebrow');
    if (!el) return;
    const text = el.textContent;
    el.textContent = '';
    let i = 0;
    setTimeout(function type() {
      if (i < text.length) {
        el.textContent += text[i++];
        setTimeout(type, 40);
      }
    }, 2200);
  }

  // ─── Init ─────────────────────────────────────────────

  function init() {
    initLoader();
    initCursor();
    initParticles();
    initFloatingHearts();
    initLoveFloats();
    initGlobalHearts();
    initLoveBurst();
    initNav();
    initTheme();
    initReveal();
    initCountdown();
    initPomodoro();
    initTasks();
    initJournal();
    initFutureLetter();
    initMood();
    initComfort();
    initBreakReminders();
    initAchievements();
    initHeroEyebrow();
    updateStatsUI();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
