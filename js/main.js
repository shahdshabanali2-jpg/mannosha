/**
 * Menna's Motivational Website
 * A comforting safe space for Thanaweya Amma year
 */

(function () {
  'use strict';

  // ============================================
  // DATA: Messages, quotes, moods, easter eggs
  // ============================================

  const COMFORT_MESSAGES = [
    'انتي أقوى مما تتخيلي 💗',
    'كل يوم تعب بيقربك من حلمك',
    ' مش لازم تبقي مثالية… بس كمّلي',
    'هتفتخري بنفسك جدًا بعد كل ده',
    'الثانوية مرحلة… مش نهاية الحياة',
    'أنا مؤمنة بيكي جدًا',
    'خدي نفس وكمّلي واحدة واحدة',
    'التعب ده مش ضعف… ده دليل إنك بتحاولي',
    'بكرة هتفتكري الأيام دي بفخر 🌷',
    ' انا بحبقلبك أقوى من أي امتحان'
  ];

  const MOTIVATION_QUOTES = [
    'النجاح مش صدفة… هو تعب كل يوم 💗',
    'كل سؤال بتحليه بيقربك من حلمك',
    'انتي مش لوحدك في الرحلة دي',
    'الفشل مش نهاية… هو درس',
    'خدي راحة… وارجعي أقوى',
    'حلمك يستاهل كل تعب',
    'انتي أهم من أي درجة',
    'خطوة خطوة… هتوصلي',
    'شهد وعيلتك فخورين بيكي',
    'النهاردة صعب… بكرة أحلى',
    'مش محتاجة تبقي مثالية عشان تنجحي',
    'ثقي في نفسك زي ما بنثق فيكي'
  ];

  const MOOD_MESSAGES = {
    stressed: 'التوتر طبيعي في الثانوية… خدي نفس عميق، اشربي مية، وافتكري إنك عملتي مجهود كبير. مش لازم كل حاجة تبقي مثالية النهاردة 💗',
    tired: 'التعب معناه إنك بتحاولي فعلًا. خدي راحة 10 دقايق، نامي بدري النهاردة لو تقدري. جسمك محتاج راحة عشان دماغك يشتغل 🫶',
    scared: 'الخوف طبيعي… بس افتكري: الامتحان مش هيحدد قيمتك. انتي أقوى من خوفك، وأنا وعيلتك مؤمنين بيكي. هتعدّيها زي ما عدّيتي كل حاجة قبل كده 🌷',
    unmotivated: 'فقدان الشغف بيحصل للكل… خدي يوم أخف، اسمعي أغنية هادية، وافتكري ليه بدأتي. حلمك لسه موجود، والشغف هيرجع خطوة خطوة ✨'
  };

  const FLOATING_NOTE_MESSAGES = [
    'انتي قادرة 💗',
    'خدي نفس',
    'فخورين بيكي',
    'خطوة خطوة',
    'مش لوحدك',
    'شربي مية 🫶',
    'بكرة أحلى',
    'ثقي في نفسك'
  ];

  const STAR_EASTER_EGGS = [
    'نجمة صغيرة… بس رسالتها كبيرة: انتي نور ✨',
    'كل نجمة بتشوفيها بتفكرك إنك هتنجحي 💗',
    'السماء مليانة نجوم… زي إمكانياتك',
    'اضغطي على قلبك… انتي أقوى مما تفتكري',
    'شهد بتقولك: انتي هتعمليها 🌷'
  ];

  const SECRET_NOTES = [
    'سر صغير: انتي محبوبة جدًا 💗',
    'شهد فخورة بيكي النهاردة وكل يوم',
    'عيلتك بتدعيلك دلوقتي',
    'حلمك قريب أكتر مما تفتكري',
    'انتي مش آلة… انتي بنت جميلة بتحاول'
  ];

  const PARTICLE_TYPES = ['✨', '💗', '🌸', '⭐', '💫', '🌷'];

  // Thanaweya Amma exams ~ June 7, 2026 (adjustable)
  const EXAM_DATE = new Date('2026-06-07T08:00:00');

  const CIRCUMFERENCE = 2 * Math.PI * 54; // timer ring radius

  // ============================================
  // DOM Elements
  // ============================================

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  // ============================================
  // Loading Screen
  // ============================================

  function initLoader() {
    const loader = $('#loader');
    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = '';
      }, 2200);
    });
    document.body.style.overflow = 'hidden';
  }

  // ============================================
  // Custom Cursor Glow
  // ============================================

  function initCursorGlow() {
    const glow = $('#cursor-glow');
    if (!glow || window.matchMedia('(max-width: 768px)').matches) return;

    document.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    });
  }

  // ============================================
  // Floating Particles (stars, hearts, sparkles)
  // ============================================

  function createParticle() {
    const container = $('#particles');
    if (!container) return;

    const el = document.createElement('span');
    const type = PARTICLE_TYPES[Math.floor(Math.random() * PARTICLE_TYPES.length)];
    const isStar = type === '⭐' || type === '✨' || type === '💫';

    el.className = 'particle' + (isStar ? ' star' : '');
    el.textContent = type;
    el.style.left = Math.random() * 100 + '%';
    el.style.animationDuration = 8 + Math.random() * 12 + 's';
    el.style.animationDelay = Math.random() * 5 + 's';
    el.style.fontSize = 0.8 + Math.random() * 0.8 + 'rem';

    // Easter egg: click star for cute message
    if (isStar) {
      el.addEventListener('click', () => {
        const msg = STAR_EASTER_EGGS[Math.floor(Math.random() * STAR_EASTER_EGGS.length)];
        showSecretToast(msg);
        spawnMiniHearts(el.getBoundingClientRect().left, el.getBoundingClientRect().top);
      });
    }

    container.appendChild(el);

    setTimeout(() => el.remove(), 20000);
  }

  function initParticles() {
    for (let i = 0; i < 25; i++) {
      setTimeout(createParticle, i * 400);
    }
    setInterval(createParticle, 2500);
  }

  // ============================================
  // Floating Sticky Notes
  // ============================================

  function createFloatingNote() {
    const container = $('#floating-notes');
    if (!container) return;

    const note = document.createElement('div');
    note.className = 'sticky-note';
    note.textContent = FLOATING_NOTE_MESSAGES[Math.floor(Math.random() * FLOATING_NOTE_MESSAGES.length)];
    note.style.top = 10 + Math.random() * 70 + '%';
    note.style.right = 5 + Math.random() * 85 + '%';
    note.style.animationDelay = Math.random() * 4 + 's';

    container.appendChild(note);
    setTimeout(() => note.remove(), 12000);
  }

  function initFloatingNotes() {
    setInterval(createFloatingNote, 6000);
    setTimeout(createFloatingNote, 2000);
  }

  // ============================================
  // Secret Random Notes
  // ============================================

  function initSecretNotes() {
    setInterval(() => {
      if (Math.random() < 0.15) {
        const msg = SECRET_NOTES[Math.floor(Math.random() * SECRET_NOTES.length)];
        showSecretToast(msg);
      }
    }, 45000);
  }

  function showSecretToast(text) {
    const toast = $('#secret-toast');
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4000);
  }

  // ============================================
  // Mini Hearts on Button Click
  // ============================================

  function spawnMiniHearts(x, y) {
    const hearts = ['💗', '💕', '💖', '🌸', '✨'];
    for (let i = 0; i < 5; i++) {
      const heart = document.createElement('span');
      heart.className = 'mini-heart';
      heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
      heart.style.left = (x + (Math.random() - 0.5) * 60) + 'px';
      heart.style.top = (y + (Math.random() - 0.5) * 40) + 'px';
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 1500);
    }
  }

  function initButtonHearts() {
    document.addEventListener('click', (e) => {
      if (e.target.closest('button, .glow-btn, .mood-btn, .playlist-card, .achievement-item')) {
        spawnMiniHearts(e.clientX, e.clientY);
      }
    });
  }

  // ============================================
  // Navigation
  // ============================================

  function initNavbar() {
    const navbar = $('#navbar');
    const toggle = $('#nav-toggle');
    const menu = $('#nav-menu');

    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    toggle?.addEventListener('click', () => {
      toggle.classList.toggle('active');
      menu.classList.toggle('active');
    });

    menu?.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        toggle?.classList.remove('active');
        menu?.classList.remove('active');
      });
    });
  }

  // ============================================
  // Night Mode Toggle
  // ============================================

  function initTheme() {
    const btn = $('#theme-toggle');
    const icon = btn?.querySelector('.theme-icon');
    const saved = localStorage.getItem('menna-theme');

    if (saved === 'dark') {
      document.body.classList.add('dark-mode');
      if (icon) icon.textContent = '☀️';
    }

    btn?.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const isDark = document.body.classList.contains('dark-mode');
      if (icon) icon.textContent = isDark ? '☀️' : '🌙';
      localStorage.setItem('menna-theme', isDark ? 'dark' : 'light');
      spawnMiniHearts(window.innerWidth / 2, 80);
    });
  }

  // ============================================
  // Typewriter Effect
  // ============================================

  function typewriter(el, text, speed = 60) {
    if (!el) return;
    let i = 0;
    el.textContent = '';
    function type() {
      if (i < text.length) {
        el.textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
      }
    }
    type();
  }

  function initTypewriter() {
    const heroSub = $('.hero-subtitle.typewriter');
    if (heroSub) {
      const text = heroSub.dataset.text || heroSub.textContent;
      setTimeout(() => typewriter(heroSub, text, 50), 2500);
    }
  }

  // ============================================
  // Comfort Button (Hero)
  // ============================================

  function initComfortButton() {
    const btn = $('#comfort-btn');
    const box = $('#comfort-message');

    btn?.addEventListener('click', () => {
      const msg = COMFORT_MESSAGES[Math.floor(Math.random() * COMFORT_MESSAGES.length)];
      box.textContent = msg;
      box.classList.add('show');
      spawnMiniHearts(btn.getBoundingClientRect().left + 50, btn.getBoundingClientRect().top);
    });
  }

  // ============================================
  // Countdown Timer
  // ============================================

  function updateCountdown() {
    const now = new Date();
    const diff = EXAM_DATE - now;

    if (diff <= 0) {
      $('#days').textContent = '00';
      $('#hours').textContent = '00';
      $('#minutes').textContent = '00';
      $('#seconds').textContent = '00';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    $('#days').textContent = String(days).padStart(2, '0');
    $('#hours').textContent = String(hours).padStart(2, '0');
    $('#minutes').textContent = String(minutes).padStart(2, '0');
    $('#seconds').textContent = String(seconds).padStart(2, '0');
  }

  function initCountdown() {
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  // ============================================
  // Random Motivation Generator
  // ============================================

  function initQuoteGenerator() {
    const btn = $('#quote-btn');
    const display = $('#quote-display');

    btn?.addEventListener('click', () => {
      let quote;
      do {
        quote = MOTIVATION_QUOTES[Math.floor(Math.random() * MOTIVATION_QUOTES.length)];
      } while (quote === display.textContent && MOTIVATION_QUOTES.length > 1);

      display.style.opacity = '0';
      setTimeout(() => {
        display.textContent = quote;
        display.style.opacity = '1';
      }, 200);
    });
  }

  // ============================================
  // Pomodoro Study Timer
  // ============================================

  let timerInterval = null;
  let timerSeconds = 25 * 60;
  let isStudyMode = true;
  let isRunning = false;

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return { m: String(m).padStart(2, '0'), s: String(s).padStart(2, '0') };
  }

  function updateTimerRing() {
    const progress = $('#timer-progress');
    const total = isStudyMode ? 25 * 60 : 5 * 60;
    const offset = CIRCUMFERENCE - (timerSeconds / total) * CIRCUMFERENCE;
    if (progress) progress.style.strokeDashoffset = offset;
  }

  function updateTimerDisplay() {
    const { m, s } = formatTime(timerSeconds);
    $('#timer-minutes').textContent = m;
    $('#timer-seconds').textContent = s;
    updateTimerRing();
  }

  function switchTimerMode() {
    isStudyMode = !isStudyMode;
    timerSeconds = isStudyMode ? 25 * 60 : 5 * 60;
    $('#timer-mode').textContent = isStudyMode ? 'وقت الدراسة 📚' : 'وقت الراحة ☕';
    updateTimerDisplay();
  }

  function initPomodoro() {
    const startBtn = $('#timer-start');
    const pauseBtn = $('#timer-pause');
    const resetBtn = $('#timer-reset');
    const progress = $('#timer-progress');

    if (progress) {
      progress.style.strokeDasharray = CIRCUMFERENCE;
      progress.style.strokeDashoffset = 0;
    }

    updateTimerDisplay();

    startBtn?.addEventListener('click', () => {
      if (isRunning) return;
      isRunning = true;
      timerInterval = setInterval(() => {
        timerSeconds--;
        updateTimerDisplay();
        if (timerSeconds <= 0) {
          clearInterval(timerInterval);
          isRunning = false;
          showSecretToast(isStudyMode ? 'يا سلام! 25 دقيقة خلصت 🎉 خدي راحة 5 دقايق' : 'راحة خلصت! جاهزة للدراسة؟ 📚');
          switchTimerMode();
          spawnMiniHearts(window.innerWidth / 2, window.innerHeight / 2);
        }
      }, 1000);
    });

    pauseBtn?.addEventListener('click', () => {
      clearInterval(timerInterval);
      isRunning = false;
    });

    resetBtn?.addEventListener('click', () => {
      clearInterval(timerInterval);
      isRunning = false;
      isStudyMode = true;
      timerSeconds = 25 * 60;
      $('#timer-mode').textContent = 'وقت الدراسة 📚';
      updateTimerDisplay();
    });
  }

  // ============================================
  // Playlist Cards
  // ============================================

  function initPlaylist() {
    const toast = $('#playlist-toast');
    $$('.playlist-card').forEach((card) => {
      card.addEventListener('click', () => {
        const name = card.dataset.playlist;
        toast.textContent = `🎵 ${name} — استمتعي بالهدوء أثناء المذاكرة 💗`;
        card.style.transform = 'scale(1.05)';
        setTimeout(() => { card.style.transform = ''; }, 300);
      });
    });
  }

  // ============================================
  // Mood Buttons
  // ============================================

  function initMoodButtons() {
    const box = $('#mood-message');
    $$('.mood-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('.mood-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const mood = btn.dataset.mood;
        box.textContent = MOOD_MESSAGES[mood] || '';
        box.style.display = 'block';
      });
    });
  }

  // ============================================
  // Achievement Tracker + Confetti
  // ============================================

  function initConfetti() {
    const canvas = $('#confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let pieces = [];
    let animId = null;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener('resize', resize);

    const colors = ['#f48fb1', '#ce93d8', '#f8bbd9', '#e1bee7', '#ffd700', '#ff69b4'];

    function burst() {
      for (let i = 0; i < 80; i++) {
        pieces.push({
          x: canvas.width / 2,
          y: canvas.height / 2,
          vx: (Math.random() - 0.5) * 14,
          vy: (Math.random() - 0.5) * 14 - 4,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: 4 + Math.random() * 6,
          rot: Math.random() * 360,
          shape: Math.random() > 0.5 ? 'rect' : 'circle'
        });
      }
      if (!animId) animate();
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.2;
        p.rot += 5;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        if (p.y > canvas.height) pieces.splice(i, 1);
      });
      if (pieces.length > 0) {
        animId = requestAnimationFrame(animate);
      } else {
        animId = null;
      }
    }

    return burst;
  }

  function initAchievements() {
    const confettiBurst = initConfetti();
    const saved = JSON.parse(localStorage.getItem('menna-achievements') || '{}');

    $$('.achievement-check').forEach((check) => {
      const key = check.dataset.achievement;
      if (saved[key]) {
        check.checked = true;
      }
      check.addEventListener('change', () => {
        saved[key] = check.checked;
        localStorage.setItem('menna-achievements', JSON.stringify(saved));
        if (check.checked) {
          confettiBurst?.();
          showSecretToast('برافو عليكي! إنجاز جميل اليوم ✨');
          spawnMiniHearts(check.getBoundingClientRect().left, check.getBoundingClientRect().top);
        }
      });
    });
  }

  // ============================================
  // Family Section Handwritten Effect
  // ============================================

  function initFamilyText() {
    const el = $('#family-text');
    if (!el) return;
    const full = el.textContent.trim();
    el.textContent = '';
    let i = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && i === 0) {
          function type() {
            if (i < full.length) {
              el.textContent += full.charAt(i);
              i++;
              setTimeout(type, 35);
            }
          }
          type();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
  }

  // ============================================
  // Scroll Reveal Animations
  // ============================================

  function initScrollReveal() {
    const reveals = $$('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  }

  // ============================================
  // Not Alone Section - Extra Stars
  // ============================================

  function initNotAloneStars() {
    const section = $('#not-alone');
    if (!section) return;
    for (let i = 0; i < 12; i++) {
      const star = document.createElement('span');
      star.textContent = ['✨', '⭐', '💫'][i % 3];
      star.style.cssText = `
        position:absolute;
        font-size:${0.6 + Math.random() * 0.6}rem;
        top:${Math.random() * 100}%;
        right:${Math.random() * 100}%;
        opacity:0.4;
        animation:starsTwinkle ${2 + Math.random() * 2}s ease-in-out infinite;
        animation-delay:${Math.random() * 2}s;
        pointer-events:none;
      `;
      section.appendChild(star);
    }
  }

  // ============================================
  // Initialize All
  // ============================================

  function init() {
    initLoader();
    initCursorGlow();
    initParticles();
    initFloatingNotes();
    initSecretNotes();
    initButtonHearts();
    initNavbar();
    initTheme();
    initTypewriter();
    initComfortButton();
    initCountdown();
    initQuoteGenerator();
    initPomodoro();
    initPlaylist();
    initMoodButtons();
    initAchievements();
    initFamilyText();
    initScrollReveal();
    initNotAloneStars();

    // Hero reveal on load
    setTimeout(() => {
      $('.hero-content')?.classList.add('visible');
    }, 2400);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
