(() => {
  'use strict';
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const motionButton = document.querySelector('.motion-toggle');
  let userMotionOff = false;
  try { userMotionOff = localStorage.getItem('nam-anh-motion') === 'off'; } catch (_) {}
  let motionEnabled = !reducedMotion.matches && !userMotionOff;

  // Menu mở bằng nút, đóng khi chọn mục, bấm ra ngoài hoặc nhấn Escape.
  const header = document.querySelector('.site-header');
  const menuButton = document.querySelector('.menu-btn');
  const nav = document.querySelector('.site-nav');
  const navLinks = [...nav.querySelectorAll('a[href^="#"]')];
  function setMenu(open, returnFocus = false) {
    menuButton.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    header.classList.remove('is-hidden');
    if (returnFocus) menuButton.focus();
  }
  menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
  navLinks.forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', event => {
    if (nav.classList.contains('is-open') && !header.contains(event.target)) setMenu(false);
  });

  // Nội dung mở rộng được giữ đầy đủ trong HTML và hoạt động khi tắt JS.
  const workItems = [...document.querySelectorAll('.work-item')];
  workItems.forEach(item => item.addEventListener('toggle', () => {
    if (item.open) workItems.forEach(other => { if (other !== item) other.open = false; });
  }));

  // Chuyển các bước quy trình; tạm dừng khi đọc, dùng bàn phím hoặc rời tab.
  const tabs = [...document.querySelectorAll('.process-tab')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  const process = document.querySelector('.process-layout');
  const count = document.querySelector('.process-count');
  const progress = document.querySelector('.process-progress > span');
  const pauseButton = document.querySelector('.process-pause');
  const duration = 6500;
  let current = 0, manualPause = false, processInView = false, hoverPause = false;
  let timer, runVersion = 0;

  function showPanel(index, focus = false) {
    current = (index + tabs.length) % tabs.length;
    tabs.forEach((tab, i) => {
      const active = i === current;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[i].hidden = !active;
    });
    count.textContent = `${String(current + 1).padStart(2, '0')} / ${String(tabs.length).padStart(2, '0')}`;
    if (focus) tabs[current].focus();
  }

  function schedule() {
    window.clearTimeout(timer);
    const ticket = ++runVersion;
    progress.style.transition = 'none';
    progress.style.transform = 'scaleX(0)';
    if (!motionEnabled || manualPause || !processInView || document.hidden || hoverPause || process.contains(document.activeElement)) return;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (ticket !== runVersion) return;
      progress.style.transition = `transform ${duration}ms linear`;
      progress.style.transform = 'scaleX(1)';
    }));
    timer = window.setTimeout(() => { showPanel(current + 1); schedule(); }, duration);
  }

  function updatePauseButton() {
    pauseButton.disabled = !motionEnabled;
    pauseButton.setAttribute('aria-pressed', String(manualPause || !motionEnabled));
    pauseButton.textContent = !motionEnabled ? 'Tự chạy đã tắt' : manualPause ? 'Phát tiếp' : 'Tạm dừng';
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => { showPanel(index); schedule(); });
    tab.addEventListener('keydown', event => {
      let next = null;
      if (['ArrowRight', 'ArrowDown'].includes(event.key)) next = current + 1;
      if (['ArrowLeft', 'ArrowUp'].includes(event.key)) next = current - 1;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== null) { event.preventDefault(); showPanel(next, true); schedule(); }
    });
  });
  pauseButton.addEventListener('click', () => { manualPause = !manualPause; updatePauseButton(); schedule(); });
  process.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { hoverPause = true; schedule(); } });
  process.addEventListener('pointerleave', () => { hoverPause = false; schedule(); });
  process.addEventListener('focusin', schedule);
  process.addEventListener('focusout', () => requestAnimationFrame(schedule));
  document.addEventListener('visibilitychange', schedule);
  if ('IntersectionObserver' in window) {
    const processObserver = new IntersectionObserver(([entry]) => { processInView = entry.isIntersecting; schedule(); }, {threshold: .15});
    processObserver.observe(process);
  } else { processInView = true; }
  showPanel(0);

  // Chỉ bật hiệu ứng ẩn/hiện sau khi observer đã được khởi tạo.
  const revealItems = [...document.querySelectorAll('.reveal')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, io) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    }, {threshold: .06, rootMargin: '0px 0px -30px 0px'});
    revealItems.forEach(element => {
      if (element.getBoundingClientRect().top < window.innerHeight - 30) element.classList.add('is-visible');
      else observer.observe(element);
    });
    document.querySelectorAll('.skills-grid > .reveal').forEach((item, i) => item.style.setProperty('--reveal-delay', `${i % 2 * 80}ms`));
    root.classList.add('has-reveal');
  }

  // Cuộn gốc của trình duyệt: mỗi khung hình chỉ cập nhật một lần.
  const hero = document.querySelector('.hero');
  const ribbon = document.querySelector('.type-ribbon');
  const projectCards = [...document.querySelectorAll('.project-card')];
  const projectIndex = document.querySelector('.project-index-current');
  const navTargets = navLinks.map(link => document.querySelector(link.getAttribute('href')));
  const experience = document.querySelector('.experience-section');
  const experienceStage = experience.querySelector('.experience-stage');
  const experienceHeading = experience.querySelector('.experience-intro h2');
  const experienceIntro = experience.querySelector('.experience-intro');
  const experienceRail = experience.querySelector('.experience-rail');
  const experienceProgress = experience.querySelector('.experience-progress span');
  const experienceMedia = window.matchMedia('(min-width: 1025px) and (min-height: 650px)');
  const clamp01 = value => Math.max(0, Math.min(1, value));

  // Ở desktop, một khoảng cuộn ghim section: tiêu đề thu nhỏ và hai công việc
  // lần lượt trượt ngang, rồi trượt dọc. Ở mobile và khi tắt chuyển động,
  // CSS giữ cả hai công việc trong luồng đọc bình thường.
  function setExperienceMode() {
    const active = motionEnabled && experienceMedia.matches;
    experience.classList.toggle('is-animated', active);
    if (!active) {
      experienceHeading.style.removeProperty('transform');
      experienceRail.style.removeProperty('transform');
      experienceIntro.style.removeProperty('--experience-intro-progress');
      experienceProgress.style.removeProperty('width');
    }
  }

  function updateExperience() {
    if (!experience.classList.contains('is-animated')) return;
    const stageHeight = experienceStage.clientHeight;
    const distance = Math.max(1, experience.offsetHeight - stageHeight);
    const progress = clamp01(-experience.getBoundingClientRect().top / distance);
    const enter = clamp01(progress / .44);
    const next = clamp01((progress - .44) / .56);
    experienceHeading.style.transform = `translate3d(0, ${Math.round(10 * enter)}px, 0) scale(${(1 - .71 * enter).toFixed(4)})`;
    experienceRail.style.transform = `translate3d(${(-66.6667 * enter).toFixed(4)}%, ${Math.round(-stageHeight * next)}px, 0)`;
    experienceIntro.style.setProperty('--experience-intro-progress', enter.toFixed(4));
    experienceProgress.style.width = `${(progress * 100).toFixed(2)}%`;
  }
  let lastY = window.scrollY, scheduled = false, activeLink = '';
  function updateScroll() {
    scheduled = false;
    const y = window.scrollY;
    const range = document.documentElement.scrollHeight - window.innerHeight;
    root.style.setProperty('--scroll-progress', String(range > 0 ? Math.max(0, Math.min(1, y / range)) : 0));
    header.classList.toggle('is-scrolled', y > 30);
    if (!nav.classList.contains('is-open') && !header.contains(document.activeElement)) {
      if (y < 120 || y < lastY - 5) header.classList.remove('is-hidden');
      else if (y > lastY + 5) header.classList.add('is-hidden');
    }
    lastY = y;
    if (motionEnabled && window.innerWidth > 600) {
      const amount = Math.min(y / Math.max(hero.offsetHeight, 1), 1);
      root.style.setProperty('--hero-shift', `${amount * 16}px`);
      root.style.setProperty('--orbit-turn', `${amount * 18}deg`);
      const ribbonProgress = Math.max(0, Math.min(1, (window.innerHeight - ribbon.getBoundingClientRect().top) / (window.innerHeight + ribbon.offsetHeight)));
      root.style.setProperty('--ribbon-offset', `${ribbonProgress * -180}px`);
    } else {
      root.style.setProperty('--hero-shift', '0px'); root.style.setProperty('--orbit-turn', '0deg'); root.style.setProperty('--ribbon-offset', '0px');
    }
    let visibleProject = 0;
    projectCards.forEach((card, index) => { if (card.getBoundingClientRect().top <= window.innerHeight * .5) visibleProject = index; });
    projectIndex.textContent = String(visibleProject + 1).padStart(2, '0');
    let selected = '';
    navTargets.forEach(section => { if (section && section.getBoundingClientRect().top <= 180) selected = `#${section.id}`; });
    if (selected !== activeLink) {
      activeLink = selected;
      navLinks.forEach(link => { if (link.getAttribute('href') === selected) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); });
    }
    updateExperience();
  }
  function requestScrollUpdate() { if (!scheduled) { scheduled = true; requestAnimationFrame(updateScroll); } }
  window.addEventListener('scroll', requestScrollUpdate, {passive:true});
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && nav.classList.contains('is-open')) setMenu(false);
    document.querySelector('.process-tabs').setAttribute('aria-orientation', window.innerWidth <= 600 ? 'horizontal' : 'vertical');
    setExperienceMode();
    requestScrollUpdate();
  }, {passive:true});

  function applyMotion() {
    motionEnabled = !reducedMotion.matches && !userMotionOff;
    root.classList.toggle('motion-enabled', motionEnabled);
    root.classList.toggle('motion-off', !motionEnabled);
    motionButton.setAttribute('aria-pressed', String(!motionEnabled));
    motionButton.textContent = reducedMotion.matches ? 'Đã giảm chuyển động' : motionEnabled ? 'Tắt chuyển động' : 'Bật chuyển động';
    motionButton.disabled = reducedMotion.matches;
    setExperienceMode();
    updatePauseButton(); schedule(); requestScrollUpdate();
  }
  motionButton.addEventListener('click', () => {
    userMotionOff = !userMotionOff;
    try { localStorage.setItem('nam-anh-motion', userMotionOff ? 'off' : 'on'); } catch (_) {}
    applyMotion();
  });
  reducedMotion.addEventListener?.('change', applyMotion);
  applyMotion();
  document.querySelector('.process-tabs').setAttribute('aria-orientation', window.innerWidth <= 600 ? 'horizontal' : 'vertical');

  const contactButton = document.querySelector('.quick-contact');
  const contactPanel = document.querySelector('.contact-panel');
  function setContact(open, returnFocus = false) {
    contactButton.setAttribute('aria-expanded', String(open));
    contactPanel.hidden = !open;
    if (open) contactPanel.querySelector('.contact-close').focus();
    else if (returnFocus) contactButton.focus();
  }
  contactButton.addEventListener('click', () => setContact(contactPanel.hidden));
  contactPanel.querySelector('.contact-close').addEventListener('click', () => setContact(false, true));
  document.addEventListener('click', event => {
    if (!contactPanel.hidden && !contactPanel.contains(event.target) && !contactButton.contains(event.target)) setContact(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (!contactPanel.hidden) setContact(false, true);
    if (nav.classList.contains('is-open')) setMenu(false, true);
  });
})();
