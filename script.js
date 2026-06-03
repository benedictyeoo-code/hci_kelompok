/* ============================================================
   ALGORIUS — script.js
   ============================================================ */

// ============================================================
// COURSE DATA
// ============================================================
const courseData = {
  c: {
    name: 'C Programming Language',
    tag: '// c',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg',
    level: 'Beginner',
    modules: 6,
    desc: 'Di dalam course ini, kita akan mengupas tuntas tentang fondasi awal dari sebuah koding yang secara ajaib mengatur semua perangkat lunak. Kita akan membahas mulai dari koding aritmatika dasar, variable, dan looping atau alur kontrol. Yang selanjutnya akan diteruskan ke materi yang tak kalah penting yang disebut pointer.',
    curriculum: [
      { num: 1, title: 'Introduction to C', meta: '2 videos · 1 exercise' },
      { num: 2, title: 'Variables and Data Types', meta: '2 videos · 1 exercise' },
      { num: 3, title: 'If-Condition and Arithmetic Operator', meta: '3 videos · 2 exercises' },
      { num: 4, title: 'Looping', meta: '2 videos · 2 exercises' },
      { num: 5, title: 'Array & String', meta: '3 videos · 1 exercise' },
      { num: 6, title: 'Function', meta: '2 videos · 1 exercise' },
    ]
  },
  cpp: {
    name: 'C++ Programming',
    tag: '// c++',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',
    level: 'Intermediate',
    modules: 7,
    desc: 'Level up from C into object-oriented mastery. Learn classes, inheritance, STL, memory management, and competitive programming strategies. Build production-grade applications with one of the most powerful languages ever created.',
    curriculum: [
      { num: 1, title: 'Introduction to C++', meta: '2 videos · 1 exercise' },
      { num: 2, title: 'Classes and Objects', meta: '3 videos · 2 exercises' },
      { num: 3, title: 'Inheritance & Polymorphism', meta: '3 videos · 2 exercises' },
      { num: 4, title: 'STL Containers', meta: '2 videos · 2 exercises' },
      { num: 5, title: 'Templates', meta: '2 videos · 1 exercise' },
      { num: 6, title: 'Memory Management', meta: '2 videos · 1 exercise' },
      { num: 7, title: 'Sorting & Searching', meta: '3 videos · 2 exercises' },
    ]
  },
  python: {
    name: 'Python',
    tag: '// python',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
    level: 'Beginner',
    modules: 8,
    desc: 'Clean syntax, powerful libraries, and endless possibilities. Python is the go-to language for data science, automation, and modern web backends. Start from zero and build real projects from day one.',
    curriculum: [
      { num: 1, title: 'Introduction to Python', meta: '2 videos · 1 exercise' },
      { num: 2, title: 'Variables & Data Types', meta: '2 videos · 1 exercise' },
      { num: 3, title: 'Control Flow', meta: '3 videos · 2 exercises' },
      { num: 4, title: 'Functions', meta: '2 videos · 2 exercises' },
      { num: 5, title: 'Lists & Tuples', meta: '2 videos · 1 exercise' },
      { num: 6, title: 'Dictionaries & Sets', meta: '2 videos · 1 exercise' },
      { num: 7, title: 'File I/O', meta: '2 videos · 1 exercise' },
      { num: 8, title: 'Modules & Packages', meta: '2 videos · 1 exercise' },
    ]
  },
  html: {
    name: 'HTML',
    tag: '// html',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
    level: 'Beginner',
    modules: 5,
    desc: 'The building block of every website on the internet. Learn how to structure content, work with semantic HTML5 elements, forms, and accessibility best practices. The first step to becoming a web developer.',
    curriculum: [
      { num: 1, title: 'Introduction to HTML', meta: '2 videos · 1 exercise' },
      { num: 2, title: 'Text Elements & Headings', meta: '2 videos · 1 exercise' },
      { num: 3, title: 'Links & Images', meta: '2 videos · 1 exercise' },
      { num: 4, title: 'Lists & Tables', meta: '2 videos · 2 exercises' },
      { num: 5, title: 'Forms & Inputs', meta: '3 videos · 2 exercises' },
    ]
  },
  js: {
    name: 'JavaScript',
    tag: '// javascript',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    level: 'Intermediate',
    modules: 9,
    desc: 'Make the web interactive, dynamic, and alive. JavaScript powers everything from simple dropdowns to complex SPAs. Learn modern ES6+ syntax, DOM manipulation, async programming, and real-world project patterns.',
    curriculum: [
      { num: 1, title: 'Introduction to JavaScript', meta: '2 videos · 1 exercise' },
      { num: 2, title: 'Variables & Data Types', meta: '2 videos · 1 exercise' },
      { num: 3, title: 'Functions & Scope', meta: '3 videos · 2 exercises' },
      { num: 4, title: 'DOM Manipulation', meta: '3 videos · 2 exercises' },
      { num: 5, title: 'Events', meta: '2 videos · 2 exercises' },
      { num: 6, title: 'Arrays & Objects', meta: '3 videos · 2 exercises' },
      { num: 7, title: 'Async & Promises', meta: '3 videos · 2 exercises' },
      { num: 8, title: 'Fetch & APIs', meta: '2 videos · 2 exercises' },
      { num: 9, title: 'ES6+ Features', meta: '3 videos · 1 exercise' },
    ]
  },
  sql: {
    name: 'SQL',
    tag: '// sql',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
    level: 'Intermediate',
    modules: 6,
    desc: 'Query, manage, and master relational databases. SQL is an essential skill for developers, analysts, and data engineers. Learn SELECT, JOINs, aggregations, subqueries, and database design from scratch.',
    curriculum: [
      { num: 1, title: 'Introduction to SQL', meta: '2 videos · 1 exercise' },
      { num: 2, title: 'SELECT & Filtering', meta: '2 videos · 2 exercises' },
      { num: 3, title: 'Sorting & Aggregation', meta: '2 videos · 2 exercises' },
      { num: 4, title: 'JOINs', meta: '3 videos · 2 exercises' },
      { num: 5, title: 'Subqueries', meta: '2 videos · 1 exercise' },
      { num: 6, title: 'Database Design', meta: '2 videos · 1 exercise' },
    ]
  },
  css: {
    name: 'CSS',
    tag: '// css',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
    level: 'Beginner',
    modules: 7,
    desc: 'Di course CSS kalian akan diajarkan cara mengatur warna, teks, jarak, tata letak, dan penyesuaian layar agar tampilannya menjadi cantik, dan nyaman dilihat di perangkat apa pun.',
    curriculum: [
      { num: 1, title: 'Introduction to CSS', meta: '2 videos · 1 exercise' },
      { num: 2, title: 'Selectors & Specificity', meta: '2 videos · 1 exercise' },
      { num: 3, title: 'Box Model', meta: '2 videos · 2 exercises' },
      { num: 4, title: 'Flexbox', meta: '3 videos · 2 exercises' },
      { num: 5, title: 'CSS Grid', meta: '3 videos · 2 exercises' },
      { num: 6, title: 'Responsive Design', meta: '2 videos · 2 exercises' },
      { num: 7, title: 'Animations & Transitions', meta: '2 videos · 1 exercise' },
    ]
  },
  java: {
    name: 'Java',
    tag: '// java',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
    level: 'Intermediate',
    modules: 8,
    desc: 'Robust, cross-platform object-oriented programming at scale. Java powers Android apps, enterprise backends, and big data systems. Learn OOP principles, collections, exceptions, and real-world application development.',
    curriculum: [
      { num: 1, title: 'Introduction to Java', meta: '2 videos · 1 exercise' },
      { num: 2, title: 'Variables & Data Types', meta: '2 videos · 1 exercise' },
      { num: 3, title: 'Control Flow', meta: '2 videos · 2 exercises' },
      { num: 4, title: 'Classes & Objects', meta: '3 videos · 2 exercises' },
      { num: 5, title: 'Inheritance & Interfaces', meta: '3 videos · 2 exercises' },
      { num: 6, title: 'Collections Framework', meta: '3 videos · 2 exercises' },
      { num: 7, title: 'Exception Handling', meta: '2 videos · 1 exercise' },
      { num: 8, title: 'File I/O & Streams', meta: '2 videos · 1 exercise' },
    ]
  }
};

// ============================================================
// PAGE NAVIGATION
// ============================================================
function showPage(pageId) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active');
  });

  // Show target page
  const target = document.getElementById('page-' + pageId);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Close dropdown
  closeDropdown();

  // Update nav visibility
  updateNav(pageId);
}

function updateNav(pageId) {
  const navRight = document.getElementById('nav-right');
  if (pageId === 'lesson') {
    // Keep nav minimal in lesson
  }
}

// ============================================================
// DROPDOWN
// ============================================================
function toggleDropdown() {
  const menu = document.getElementById('dropdown-menu');
  const arrow = document.getElementById('drop-arrow');
  const isOpen = menu.classList.contains('open');
  if (isOpen) {
    menu.classList.remove('open');
    arrow.style.transform = 'rotate(0deg)';
  } else {
    menu.classList.add('open');
    arrow.style.transform = 'rotate(180deg)';
  }
}

function closeDropdown() {
  const menu = document.getElementById('dropdown-menu');
  const arrow = document.getElementById('drop-arrow');
  menu.classList.remove('open');
  arrow.style.transform = 'rotate(0deg)';
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
  const dropdown = document.querySelector('.courses-dropdown');
  if (dropdown && !dropdown.contains(e.target)) {
    closeDropdown();
  }
});

// ============================================================
// COURSE DETAIL
// ============================================================
function showCourse(courseKey) {
  const course = courseData[courseKey];
  if (!course) return;

  // Store current course
  window.currentCourse = courseKey;

  // Populate detail page
  document.getElementById('cd-tag').textContent = course.tag;
  document.getElementById('cd-title').textContent = course.name;
  document.getElementById('cd-desc').textContent = course.desc;
  document.getElementById('cd-modules-count').textContent = course.modules + ' modules';
  document.getElementById('cd-level').textContent = course.level;

  // Icon
  const iconEl = document.getElementById('cd-icon');
  iconEl.innerHTML = `<img src="${course.icon}" alt="${course.name}" />`;

  // Curriculum
  const currList = document.getElementById('curriculum-list');
  currList.innerHTML = '';
  course.curriculum.forEach(item => {
    const el = document.createElement('div');
    el.className = 'curr-item';
    el.innerHTML = `
      <div class="curr-num">${item.num}</div>
      <div class="curr-title">${item.title}</div>
      <div class="curr-meta">${item.meta}</div>
    `;
    el.onclick = () => showLesson(item.title);
    currList.appendChild(el);
  });

  showPage('course-detail');
}

// ============================================================
// LESSON
// ============================================================
function showLesson(moduleTitle) {
  const course = courseData[window.currentCourse || 'c'];

  // Update sidebar info
  document.getElementById('ls-lang').textContent =
    window.currentCourse ? window.currentCourse.toUpperCase() : 'C';
  document.getElementById('ls-module').textContent =
    moduleTitle || (course.curriculum[0] ? course.curriculum[0].title : 'Introduction');

  // Reset to first lesson
  switchLesson('video1', null);
  showPage('lesson');
}

function switchLesson(lessonId, btn) {
  // Hide all lesson content
  document.querySelectorAll('.lesson-content').forEach(c => c.classList.remove('active'));

  // Show target
  const target = document.getElementById('lesson-' + lessonId);
  if (target) target.classList.add('active');

  // Update sidebar buttons
  document.querySelectorAll('.ls-item').forEach(b => b.classList.remove('active'));
  if (btn) {
    btn.classList.add('active');
  } else {
    // Auto-select correct sidebar button
    const sidebarBtns = document.querySelectorAll('.ls-item');
    if (lessonId === 'video1') sidebarBtns[0]?.classList.add('active');
    if (lessonId === 'video2') sidebarBtns[1]?.classList.add('active');
    if (lessonId === 'exercise') sidebarBtns[2]?.classList.add('active');
  }

  // Reset editor output
  if (lessonId !== 'exercise') {
    const output = document.getElementById('editor-output');
    if (output) output.style.display = 'none';
  }
}

// ============================================================
// VIDEO PLAYER (mock interaction)
// ============================================================
const videoTimers = {
  1: {
    current: 217, // 3:37
    duration: 635, // 10:35
    interval: null,
    playing: false
  },
  2: {
    current: 0,
    duration: 520, // contoh 8:40
    interval: null,
    playing: false
  }
};

function formatVideoTime(seconds) {
  const m = Math.floor(seconds / 60);
  let s = seconds % 60;

  if (s < 10) {
    s = '0' + s;
  }

  return m + ':' + s;
}

function togglePlay(num) {
  const video = videoTimers[num];

  const overlay = document.querySelector(`#lesson-video${num} .vp-overlay`);
  const fill = document.querySelector(`#lesson-video${num} .vp-fill`);
  const timeText = document.querySelector(`#lesson-video${num} .vp-time`);
  const playBtn = document.querySelector(`#lesson-video${num} .vp-play`);
  const ctrlBtn = document.querySelector(`#lesson-video${num} .vp-ctrl`);

  if (!video || !overlay || !fill || !timeText) return;

  if (video.playing === false) {
    video.playing = true;

    overlay.style.opacity = '0';
    overlay.style.pointerEvents = 'none';

    if (playBtn) playBtn.textContent = '⏸';
    if (ctrlBtn) ctrlBtn.textContent = '⏸';

    showToast('▶ Playing');

    video.interval = setInterval(() => {
      video.current++;

      const percent = (video.current / video.duration) * 100;
      fill.style.width = percent + '%';

      timeText.textContent =
        formatVideoTime(video.current) + ' / ' + formatVideoTime(video.duration);

      if (video.current >= video.duration) {
        clearInterval(video.interval);
        video.playing = false;
        video.current = video.duration;

        overlay.style.opacity = '1';
        overlay.style.pointerEvents = 'auto';

        if (playBtn) playBtn.textContent = '▶';
        if (ctrlBtn) ctrlBtn.textContent = '▶';

        showToast('Video finished');
      }
    }, 1000);

  } else {
    video.playing = false;
    clearInterval(video.interval);

    overlay.style.opacity = '0';
    overlay.style.pointerEvents = 'none';

    if (playBtn) playBtn.textContent = '▶';
    if (ctrlBtn) ctrlBtn.textContent = '▶';

    showToast('⏸ Paused');
  }
}

// ============================================================
// CODE EDITOR
// ============================================================
function runCode() {
  const output = document.getElementById('editor-output');
  const content = document.getElementById('eo-content');

  output.style.display = 'block';
  content.textContent = '';

  // Simulate compilation
  content.textContent = 'Compiling... ';
  setTimeout(() => {
    content.innerHTML = '<span style="color:var(--green)">✓ Compiled successfully</span>\n<span style="color:var(--text-muted)">Running...</span>';
    setTimeout(() => {
      content.innerHTML = '<span style="color:var(--green)">✓ Compiled successfully</span>\n<span style="color:var(--green)">Welcome to C programming!</span>\n<span style="color:var(--text-dim)">Process finished with exit code 0</span>';
    }, 600);
  }, 400);

  showToast('▶ Code running...');
}

function submitCode() {
  const output = document.getElementById('editor-output');
  const content = document.getElementById('eo-content');

  output.style.display = 'block';
  content.innerHTML = 'Submitting...';

  setTimeout(() => {
    content.innerHTML = `<span style="color:var(--green)">✓ Correct! All test cases passed.</span>
<span style="color:var(--text-muted)">Test 1: Output matches expected ✓</span>
<span style="color:var(--text-muted)">Test 2: No compilation errors ✓</span>
<span style="color:var(--green)">🎉 Exercise completed! +50 XP</span>`;

    // Mark exercise as completed in sidebar
    const exerciseBtn = document.querySelectorAll('.ls-item')[2];
    if (exerciseBtn) exerciseBtn.classList.add('completed');

    showToast('🎉 Exercise completed!');
  }, 800);
}

// ============================================================
// FORM VALIDATION
// ============================================================

function clearErrors(fields) {
  fields.forEach(id => {
    const errEl = document.getElementById('err-' + id);
    const inputEl = document.getElementById(id);
    if (errEl) errEl.textContent = '';
    if (inputEl) inputEl.classList.remove('input-error');
  });
}

function setError(id, msg) {
  const errEl = document.getElementById('err-' + id);
  const inputEl = document.getElementById(id);
  if (errEl) errEl.textContent = msg;
  if (inputEl) inputEl.classList.add('input-error');
}

function validateSignup() {
  const fields = ['su-username','su-password','su-confirm','su-email','su-agree'];
  clearErrors(fields);

  const username = document.getElementById('su-username').value.trim();
  const password = document.getElementById('su-password').value;
  const confirm  = document.getElementById('su-confirm').value;
  const email    = document.getElementById('su-email').value.trim();
  const agreed   = document.getElementById('su-agree').checked;

  let valid = true;

  if (!username) {
    setError('su-username', '✖ Username is required');
    valid = false;
  } else if (username.length < 3) {
    setError('su-username', '✖ Username must be at least 3 characters');
    valid = false;
  } else if (/\s/.test(username)) {
    setError('su-username', '✖ Username cannot contain spaces');
    valid = false;
  }

  if (!password) {
    setError('su-password', '✖ Password is required');
    valid = false;
  } else if (password.length < 8) {
    setError('su-password', '✖ Password must be at least 8 characters');
    valid = false;
  }

  if (!confirm) {
    setError('su-confirm', '✖ Please confirm your password');
    valid = false;
  } else if (confirm !== password) {
    setError('su-confirm', '✖ Passwords do not match');
    valid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    setError('su-email', '✖ Email is required');
    valid = false;
  } else if (!emailRegex.test(email)) {
    setError('su-email', '✖ Please enter a valid email address');
    valid = false;
  }

  if (!agreed) {
    setError('su-agree', '✖ You must agree to the Terms and Privacy Policy');
    valid = false;
  }

  if (valid) {
    showToast('🎉 Account created! Welcome to Algorius.');
    setTimeout(() => showPage('courses'), 1000);
  }
}

function validateLogin() {
  const fields = ['li-identifier','li-password'];
  clearErrors(fields);

  const identifier = document.getElementById('li-identifier').value.trim();
  const password   = document.getElementById('li-password').value;

  let valid = true;

  if (!identifier) {
    setError('li-identifier', '✖ Username or email is required');
    valid = false;
  }

  if (!password) {
    setError('li-password', '✖ Password is required');
    valid = false;
  } else if (password.length < 8) {
    setError('li-password', '✖ Password must be at least 8 characters');
    valid = false;
  }

  if (valid) {
    showToast('✓ Logged in! Welcome back.');
    setTimeout(() => showPage('courses'), 1000);
  }
}

// ============================================================
// AUTH TABS
// ============================================================
function switchTab(tab) {
  // Update tabs
  document.getElementById('tab-signup').classList.remove('active');
  document.getElementById('tab-login').classList.remove('active');
  document.getElementById('tab-' + tab).classList.add('active');

  // Update forms
  document.getElementById('form-signup').classList.remove('active');
  document.getElementById('form-login').classList.remove('active');
  document.getElementById('form-' + tab).classList.add('active');

  // Clear all errors and input states when switching
  document.querySelectorAll('.field-error').forEach(el => el.textContent = '');
  document.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));
}

// ============================================================
// PAYMENT METHODS
// ============================================================
document.addEventListener('click', (e) => {
  if (e.target.closest('.pm-btn')) {
    document.querySelectorAll('.pm-btn').forEach(b => b.classList.remove('active'));
    e.target.closest('.pm-btn').classList.add('active');
  }
});

function showPaymentSuccess() {
  showToast('🎉 Payment successful! Welcome to Algorius Premium!');
  setTimeout(() => showPage('courses'), 1500);
}

// ============================================================
// TOAST NOTIFICATIONS
// ============================================================
let toastTimeout;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2500);
}

// ============================================================
// HERO CODE RAIN ANIMATION
// ============================================================
function initCodeRain() {
  const container = document.getElementById('code-rain');
  if (!container) return;

  const snippets = [
    'int', 'main()', 'printf', 'return', 'while', 'for', 'if', 'else',
    '#include', 'void', 'class', 'def', 'import', 'const', 'let', 'var',
    'function', 'SELECT', 'FROM', 'WHERE', 'JOIN', '{ }', '[ ]', '=>',
    '0x1A', '0xFF', 'NULL', 'true', 'false', '&&', '||', '!='
  ];

  const cols = Math.floor(window.innerWidth / 60);

  for (let i = 0; i < cols; i++) {
    const col = document.createElement('div');
    col.className = 'code-rain-col';
    col.style.left = (i * 60 + Math.random() * 20) + 'px';
    col.style.animationDuration = (8 + Math.random() * 12) + 's';
    col.style.animationDelay = (-Math.random() * 20) + 's';
    col.style.fontSize = (10 + Math.random() * 4) + 'px';
    col.style.opacity = (0.2 + Math.random() * 0.4).toString();

    // Random snippet
    col.textContent = snippets[Math.floor(Math.random() * snippets.length)];
    container.appendChild(col);
  }
}

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  // Show home page by default
  showPage('home');

  // Init code rain
  initCodeRain();

  // Add scroll effect to navbar
  window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 20) {
      navbar.style.background = 'rgba(9,9,14,0.97)';
    } else {
      navbar.style.background = 'rgba(9,9,14,0.85)';
    }
  });

  // Animate elements on scroll (simple intersection observer)
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.why-card, .course-card, .featured-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
});