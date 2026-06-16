// ============================================
// ENGLISH TEACHER APP — Main Application
// Telegram Mini App | Client-side only
// ============================================

// ===== TELEGRAM WEB APP INIT =====
const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
  tg.setHeaderColor('#6C63FF');
}

// ===== STATE =====
const STATE = {
  currentLesson: null,
  currentScreen: 'dashboard',
  quiz: {
    questions: [],
    index: 0,
    score: 0,
    answered: false
  },
  theme: localStorage.getItem('theme') || 'light'
};

// ===== PROGRESS DATA (LocalStorage) =====
const STORAGE_KEY = 'english_teacher_progress';

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return {
    completed: {},    // { lessonId: true }
    stars: {},        // { lessonId: numStars }
    quizScores: {},   // { lessonId: percent }
    lessonProgress: {},// { lessonId: scrollPercent }
    totalStars: 0
  };
}

function saveProgress(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

let progress = loadProgress();

// ===== ACHIEVEMENTS CONFIG =====
const ACHIEVEMENTS = [
  { id: 'first',   icon: '🌱', name: 'Birinchi qadam', condition: p => Object.keys(p.completed).length >= 1 },
  { id: 'five',    icon: '🔥', name: '5 dars', condition: p => Object.keys(p.completed).length >= 5 },
  { id: 'ten',     icon: '⚡', name: '10 dars', condition: p => Object.keys(p.completed).length >= 10 },
  { id: 'halfway', icon: '🏅', name: 'Yarmi tugallandi', condition: p => Object.keys(p.completed).length >= 13 },
  { id: 'allstar', icon: '⭐', name: '25 yulduz', condition: p => p.totalStars >= 25 },
  { id: 'master',  icon: '🏆', name: 'O\'qituvchi darajasi', condition: p => Object.keys(p.completed).length >= 25 }
];

// ===== DOM HELPERS =====
const $ = id => document.getElementById(id);
const screens = {
  dashboard: $('screen-dashboard'),
  lesson: $('screen-lesson'),
  quiz: $('screen-quiz'),
  complete: $('screen-complete')
};

function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[name].classList.add('active');
  STATE.currentScreen = name;
  window.scrollTo(0, 0);

  // Header back button
  const backBtn = $('btn-back');
  const brand = $('header-brand');
  if (name === 'dashboard') {
    backBtn.classList.add('hidden');
    brand.classList.remove('hidden');
  } else {
    backBtn.classList.remove('hidden');
    brand.classList.add('hidden');
  }
}

// ===== THEME =====
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  STATE.theme = theme;
  localStorage.setItem('theme', theme);
  $('theme-toggle').querySelector('.theme-icon').textContent = theme === 'dark' ? '☀️' : '🌙';
  if (tg) tg.setHeaderColor(theme === 'dark' ? '#0F1B2D' : '#6C63FF');
}

$('theme-toggle').addEventListener('click', () => {
  applyTheme(STATE.theme === 'light' ? 'dark' : 'light');
});

// ===== BACK BUTTON =====
$('btn-back').addEventListener('click', () => {
  if (STATE.currentScreen === 'lesson') showScreen('dashboard');
  else if (STATE.currentScreen === 'quiz') showScreen('lesson');
  else if (STATE.currentScreen === 'complete') showScreen('dashboard');
  else showScreen('dashboard');
});

// ===== GREETING =====
function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Xayrli tong! ☀️';
  if (h < 17) return 'Xayrli kun! 🌤️';
  return 'Xayrli kech! 🌙';
}

// ===== DASHBOARD =====
function renderDashboard() {
  $('greeting-text').textContent = getGreeting();

  const done = Object.keys(progress.completed).length;
  const total = LESSONS_DATA.length;
  const pct = Math.round((done / total) * 100);

  $('overall-pct').textContent = pct + '%';
  $('overall-bar').style.width = pct + '%';
  $('stat-done').textContent = done;
  $('stat-stars').textContent = progress.totalStars || 0;
  $('total-stars').textContent = progress.totalStars || 0;

  renderAchievements();
  renderLessonsGrid();
}

function renderAchievements() {
  const row = $('achievements-row');
  row.innerHTML = '';
  ACHIEVEMENTS.forEach(ach => {
    const earned = ach.condition(progress);
    const div = document.createElement('div');
    div.className = 'badge' + (earned ? ' earned' : ' badge-locked');
    div.innerHTML = `<span class="badge-icon">${ach.icon}</span><span class="badge-name">${ach.name}</span>`;
    if (earned) div.title = 'Qo\'lga kiritildi!';
    row.appendChild(div);
  });
}

function renderLessonsGrid() {
  const grid = $('lessons-grid');
  grid.innerHTML = '';

  LESSONS_DATA.forEach((lesson, idx) => {
    const isCompleted = !!progress.completed[lesson.id];
    const isFirst = idx === 0;
    const prevCompleted = idx === 0 || !!progress.completed[LESSONS_DATA[idx - 1].id];
    const isUnlocked = isFirst || prevCompleted;
    const isLocked = !isUnlocked;
    const stars = progress.stars[lesson.id] || 0;
    const quizScore = progress.quizScores[lesson.id] || 0;

    const card = document.createElement('div');
    card.className = `lesson-card ${isCompleted ? 'completed' : ''} ${isUnlocked ? 'unlocked' : 'locked'}`;

    const statusIcon = isCompleted ? '✅' : isLocked ? '🔒' : '▶️';
    const colorClass = lesson.color;

    card.innerHTML = `
      <div class="lesson-card-num ${colorClass}">${lesson.emoji}</div>
      <div class="lesson-card-body">
        <div class="lesson-card-title">Dars ${lesson.id}: ${lesson.title}</div>
        <div class="lesson-card-sub">${lesson.subtitle}</div>
        ${isCompleted ? `
          <div class="lesson-mini-bar" style="margin-top:6px">
            <div class="lesson-mini-fill" style="width:${quizScore}%"></div>
          </div>` : ''}
      </div>
      <div class="lesson-card-right">
        <div class="lesson-status-icon">${statusIcon}</div>
        ${stars > 0 ? `<div class="lesson-stars">${'⭐'.repeat(stars)}</div>` : ''}
      </div>
    `;

    if (isUnlocked) {
      card.addEventListener('click', () => openLesson(lesson.id));
    } else {
      card.addEventListener('click', () => showToast('🔒 Avvalgi darsni tugating!'));
    }

    grid.appendChild(card);
  });
}

// ===== LESSON SCREEN =====
function openLesson(lessonId) {
  const lesson = LESSONS_DATA.find(l => l.id === lessonId);
  if (!lesson) return;
  STATE.currentLesson = lesson;

  const container = $('lesson-content');
  container.innerHTML = '';

  // Build lesson HTML
  let html = `
    <div class="lesson-hero">
      <div class="lesson-hero-num">DARS ${lesson.id} / ${LESSONS_DATA.length}</div>
      <div class="lesson-hero-title">${lesson.emoji} ${lesson.title}</div>
      <div class="lesson-hero-sub">${lesson.subtitle}</div>
    </div>
  `;

  // Render each section
  lesson.sections.forEach(sec => {
    html += renderSection(sec);
  });

  // Start quiz button
  html += `<button class="btn-start-quiz" onclick="startQuiz()">🎯 Testni boshlash</button>`;

  container.innerHTML = html;
  showScreen('lesson');
}

function renderSection(sec) {
  switch (sec.type) {
    case 'teacher':
      return `
        <div class="teacher-bubble">
          <div class="teacher-avatar">🧑‍🏫</div>
          <div class="bubble-content">
            <div class="bubble-name">O'qituvchi</div>
            <div class="bubble-text">${sec.text}</div>
          </div>
        </div>`;

    case 'rule':
      return `
        <div class="lesson-section">
          <h3>${sec.title}</h3>
          <div class="rule-box">${sec.text.replace(/\n/g, '<br>')}</div>
        </div>`;

    case 'content':
      let contentHtml = `<div class="lesson-section"><h3>${sec.title}</h3>`;
      if (sec.body) contentHtml += `<p>${sec.body}</p>`;
      if (sec.table) {
        contentHtml += `<table class="grammar-table"><thead><tr>`;
        sec.table.headers.forEach(h => contentHtml += `<th>${h}</th>`);
        contentHtml += `</tr></thead><tbody>`;
        sec.table.rows.forEach(row => {
          contentHtml += '<tr>';
          row.forEach(cell => contentHtml += `<td>${cell}</td>`);
          contentHtml += '</tr>';
        });
        contentHtml += `</tbody></table>`;
      }
      contentHtml += `</div>`;
      return contentHtml;

    case 'examples':
      let exHtml = `<div class="lesson-section"><h3>${sec.title}</h3><ul class="examples-list">`;
      sec.items.forEach(item => {
        exHtml += `<li><span class="en">${item.en}</span><span class="uz">${item.uz}</span></li>`;
      });
      exHtml += `</ul></div>`;
      return exHtml;

    case 'note':
      return `<div class="note-box"><strong>📝 Eslatma</strong>${sec.text}</div>`;

    case 'mistake':
      return `<div class="mistake-box"><strong>⚠️ Keng tarqalgan xatolar</strong>${sec.text}</div>`;

    case 'pronun':
      return `<div class="pronun-box"><strong>🔊 Talaffuz</strong>${sec.text}</div>`;

    default:
      return '';
  }
}

// ===== QUIZ =====
function startQuiz() {
  const lesson = STATE.currentLesson;
  STATE.quiz = {
    questions: [...lesson.quiz],
    index: 0,
    score: 0,
    answered: false,
    lessonId: lesson.id
  };
  renderQuizQuestion();
  showScreen('quiz');
}

function renderQuizQuestion() {
  const { questions, index, score } = STATE.quiz;
  const q = questions[index];
  const total = questions.length;
  const pct = Math.round((index / total) * 100);

  const wrap = $('quiz-wrap');
  wrap.innerHTML = `
    <div class="quiz-header">
      <span class="quiz-progress-text">Savol ${index + 1} / ${total}</span>
      <span class="quiz-score-badge">✅ ${score}</span>
    </div>
    <div class="quiz-progress-bar">
      <div class="quiz-progress-fill" id="quiz-pbar" style="width:${pct}%"></div>
    </div>
    <div class="quiz-question-card">
      <div class="quiz-q-num">SAVOL ${index + 1}</div>
      <div class="quiz-question">${q.question}</div>
    </div>
    ${q.type === 'mcq' ? renderMCQ(q) : renderFill(q)}
    <div class="quiz-feedback" id="quiz-feedback"></div>
    <button class="btn-next" id="btn-next" onclick="nextQuestion()">
      ${index + 1 < total ? 'Keyingisi →' : '🏁 Natijani ko\'rish'}
    </button>
  `;

  STATE.quiz.answered = false;
}

function renderMCQ(q) {
  const letters = ['A', 'B', 'C', 'D'];
  let html = '<div class="quiz-options">';
  q.options.forEach((opt, i) => {
    html += `
      <button class="quiz-option" onclick="selectMCQ(this, ${i})" data-index="${i}">
        <span class="option-letter">${letters[i]}</span>
        ${opt}
      </button>`;
  });
  html += '</div>';
  return html;
}

function renderFill(q) {
  return `
    <input type="text" class="fill-input" id="fill-input" 
      placeholder="Javobingizni yozing..." 
      autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">
    <button class="btn-check" onclick="checkFill()">✔ Tekshirish</button>
  `;
}

function selectMCQ(btn, selectedIndex) {
  if (STATE.quiz.answered) return;
  STATE.quiz.answered = true;

  const q = STATE.quiz.questions[STATE.quiz.index];
  const correct = q.answer;
  const allBtns = document.querySelectorAll('.quiz-option');
  const isCorrect = selectedIndex === correct;

  allBtns.forEach((b, i) => {
    b.disabled = true;
    if (i === correct) b.classList.add('reveal-correct');
  });

  btn.classList.remove('reveal-correct');
  btn.classList.add(isCorrect ? 'correct' : 'wrong');

  if (isCorrect) STATE.quiz.score++;

  showFeedback(isCorrect, q.explain);
  $('btn-next').classList.add('visible');
}

function checkFill() {
  if (STATE.quiz.answered) return;
  const input = $('fill-input');
  const userAnswer = input.value.trim().toLowerCase();
  const q = STATE.quiz.questions[STATE.quiz.index];
  const correctAnswer = q.answer.toLowerCase();

  // Accept multiple possible answers separated by /
  const possibleAnswers = correctAnswer.split('/').map(a => a.trim());
  const isCorrect = possibleAnswers.includes(userAnswer);

  STATE.quiz.answered = true;
  input.disabled = true;
  input.classList.add(isCorrect ? 'correct' : 'wrong');
  document.querySelector('.btn-check').disabled = true;

  if (isCorrect) STATE.quiz.score++;

  showFeedback(isCorrect, q.explain, isCorrect ? null : `To'g'ri javob: "${q.answer}"`);
  $('btn-next').classList.add('visible');
}

function showFeedback(isCorrect, explain, extra) {
  const fb = $('quiz-feedback');
  fb.className = 'quiz-feedback ' + (isCorrect ? 'correct' : 'wrong');
  fb.innerHTML = isCorrect
    ? `✅ <strong>Barakalla! To'g'ri!</strong><div class="feedback-explain">${explain}</div>`
    : `❌ <strong>Noto'g'ri.</strong>${extra ? `<div class="feedback-explain">${extra}</div>` : ''}<div class="feedback-explain">${explain}</div>`;
}

function nextQuestion() {
  STATE.quiz.index++;
  if (STATE.quiz.index >= STATE.quiz.questions.length) {
    showCompletion();
  } else {
    renderQuizQuestion();
    window.scrollTo(0, 0);
  }
}

// ===== COMPLETION =====
function showCompletion() {
  const { score, questions, lessonId } = STATE.quiz;
  const total = questions.length;
  const percent = Math.round((score / total) * 100);
  const stars = percent >= 90 ? 3 : percent >= 60 ? 2 : 1;
  const lesson = STATE.currentLesson;

  // Save progress
  progress.completed[lessonId] = true;
  const oldStars = progress.stars[lessonId] || 0;
  progress.stars[lessonId] = Math.max(oldStars, stars);
  progress.quizScores[lessonId] = percent;
  progress.totalStars = Object.values(progress.stars).reduce((a, b) => a + b, 0);
  saveProgress(progress);

  // Check next lesson
  const nextLesson = LESSONS_DATA.find(l => l.id === lessonId + 1);

  const motivationalMessages = [
    "Zo'r natija! Davom eting! 🚀",
    "Ajoyib! Siz zo'r o'quvchisiz! 🌟",
    "Barakalla! Bilimingiz oshib bormoqda! 📈",
    "Hammasi yaxshi! Keyingi darsga! 💪",
    "Siz ingliz tilini o'rganib olasiz! 🎯"
  ];
  const msg = motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];

  $('complete-wrap').innerHTML = `
    <div class="complete-hero">
      <span class="complete-stars">${'⭐'.repeat(stars)}</span>
      <h2 class="complete-title">Dars tugallandi!</h2>
      <p class="complete-msg">${msg}</p>
    </div>
    <div class="complete-score-card">
      <div class="score-item">
        <span class="score-num primary">${percent}%</span>
        <span class="score-lbl">Natija</span>
      </div>
      <div class="score-item">
        <span class="score-num green">${score}/${total}</span>
        <span class="score-lbl">To'g'ri</span>
      </div>
      <div class="score-item">
        <span class="score-num gold">${stars}⭐</span>
        <span class="score-lbl">Yulduz</span>
      </div>
    </div>
    <div class="complete-buttons">
      ${nextLesson ? `
        <button class="btn-primary" onclick="openLesson(${nextLesson.id})">
          ➡️ Keyingi dars: ${nextLesson.title}
        </button>` : `
        <button class="btn-primary" onclick="showScreen('dashboard')">
          🏆 Barcha darslar tugallandi!
        </button>`}
      <button class="btn-secondary" onclick="startQuiz()">🔄 Qayta urinish</button>
      <button class="btn-secondary" onclick="showScreen('dashboard')">🏠 Bosh sahifa</button>
    </div>
  `;

  showScreen('complete');
  triggerConfetti();
  renderDashboard(); // update stats in background
}

// ===== CONFETTI =====
function triggerConfetti() {
  const wrap = document.createElement('div');
  wrap.className = 'confetti-wrap';
  document.body.appendChild(wrap);

  const colors = ['#6C63FF', '#FFB800', '#FF6B6B', '#22C55E', '#3B82F6', '#EC4899'];

  for (let i = 0; i < 60; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.cssText = `
      left: ${Math.random() * 100}%;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      width: ${Math.random() * 8 + 6}px;
      height: ${Math.random() * 8 + 6}px;
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      animation-duration: ${Math.random() * 2 + 1.5}s;
      animation-delay: ${Math.random() * 0.8}s;
    `;
    wrap.appendChild(piece);
  }

  setTimeout(() => wrap.remove(), 4000);
}

// ===== TOAST =====
function showToast(msg, duration = 2500) {
  const toast = $('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

// ===== SPLASH SCREEN =====
function hideSplash() {
  setTimeout(() => {
    const splash = $('splash');
    splash.classList.add('hide');
    setTimeout(() => {
      splash.style.display = 'none';
      $('app').classList.remove('hidden');
      renderDashboard();

      // Welcome toast for new users
      const done = Object.keys(progress.completed).length;
      if (done === 0) {
        setTimeout(() => showToast("👋 Xush kelibsiz! 1-darsdan boshlang!"), 500);
      } else {
        setTimeout(() => showToast(`🔥 Davom eting! ${done}/25 dars tugallandi!`), 500);
      }
    }, 600);
  }, 2000);
}

// ===== INIT =====
applyTheme(STATE.theme);
hideSplash();
