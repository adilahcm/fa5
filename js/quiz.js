// ===================== DARK MODE =====================
(function () {
  var saved = localStorage.getItem('fa5_theme') || 'light';
  if (saved === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
})();

var LETTERS = ['A', 'B', 'C', 'D'];

var state = {
  questions: [],
  current: 0,
  score: 0,
  answered: false,
  selectedFilter: 'all'
};

function shuffle(arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

function getFilteredQuestions(topicFilter) {
  if (topicFilter === 'all') return shuffle(quizQuestions);
  var tid = parseInt(topicFilter, 10);
  return shuffle(quizQuestions.filter(function (q) { return q.topicId === tid; }));
}

function updateProgressBar() {
  var total = state.questions.length;
  var done  = state.current;
  var pct   = total === 0 ? 0 : Math.round((done / total) * 100);
  document.getElementById('quiz-bar-fill').style.width = pct + '%';
  document.getElementById('quiz-counter').textContent = done + ' / ' + total;
}

function showQuestion() {
  var q = state.questions[state.current];
  state.answered = false;

  document.getElementById('question-text').textContent =
    'S' + (state.current + 1) + '. ' + q.question;

  var optionsList = document.getElementById('options-list');
  optionsList.innerHTML = '';

  q.options.forEach(function (opt, idx) {
    var li = document.createElement('li');
    var btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.setAttribute('data-idx', idx);
    btn.innerHTML =
      '<span class="option-letter">' + LETTERS[idx] + '</span>' +
      '<span>' + opt + '</span>';

    btn.addEventListener('click', function () {
      if (state.answered) return;
      selectAnswer(idx, q);
    });

    li.appendChild(btn);
    optionsList.appendChild(li);
  });

  // Hide explanation
  var expBox = document.getElementById('explanation-box');
  expBox.style.display = 'none';
  expBox.className = 'explanation-box';
  expBox.textContent = '';

  // Hide answer status
  document.getElementById('answer-status').textContent = '';

  // Update next button text
  var btnNext = document.getElementById('btn-next');
  btnNext.textContent = state.current === state.questions.length - 1
    ? 'Lihat Keputusan'
    : 'Soalan Seterusnya →';

  // Hide actions until answered
  document.getElementById('quiz-actions').style.display = 'none';

  updateProgressBar();
}

function selectAnswer(selectedIdx, q) {
  state.answered = true;
  var correct = q.answer;

  // Disable all options + highlight
  var optBtns = document.querySelectorAll('.option-btn');
  optBtns.forEach(function (btn) {
    btn.disabled = true;
    var idx = parseInt(btn.getAttribute('data-idx'), 10);
    if (idx === correct) {
      btn.classList.add('correct');
    } else if (idx === selectedIdx && selectedIdx !== correct) {
      btn.classList.add('wrong');
    }
  });

  var isCorrect = selectedIdx === correct;
  if (isCorrect) state.score++;

  // Show explanation
  var expBox = document.getElementById('explanation-box');
  expBox.textContent = '💡 ' + q.explanation;
  expBox.className = 'explanation-box ' + (isCorrect ? 'correct' : 'wrong');
  expBox.style.display = 'block';

  // Answer status
  var statusEl = document.getElementById('answer-status');
  statusEl.textContent = isCorrect ? '✅ Betul!' : '❌ Salah!';
  statusEl.style.color = isCorrect ? 'var(--color-success)' : 'var(--color-danger)';
  statusEl.style.fontWeight = '600';

  document.getElementById('quiz-actions').style.display = 'flex';
}

function showScore() {
  // Hide quiz elements
  document.getElementById('question-card').style.display = 'none';
  document.getElementById('quiz-actions').style.display = 'none';
  document.getElementById('quiz-progress-bar').style.display = 'none';

  var total = state.questions.length;
  var score = state.score;
  var pct = Math.round((score / total) * 100);

  var msg;
  if (pct === 100) msg = '🎉 Cemerlang! Semua soalan betul!';
  else if (pct >= 80)  msg = '👍 Bagus! Teruskan usaha awak!';
  else if (pct >= 60)  msg = '📚 Okay! Ulangkaji bahagian yang lemah.';
  else                 msg = '💪 Jangan putus asa! Cuba lagi.';

  var scoreCard = document.getElementById('score-card');
  scoreCard.innerHTML =
    '<div class="score-big">' + score + '/' + total + '</div>' +
    '<div class="score-label">Skor Anda (' + pct + '%)</div>' +
    '<div class="score-msg">' + msg + '</div>' +
    '<button class="btn btn-primary" id="btn-retry" style="margin-right:0.5rem;">↺ Cuba Lagi</button>' +
    '<a href="topics.html" class="btn btn-secondary">Kembali ke Topik</a>';

  scoreCard.style.display = 'block';

  scoreCard.querySelector('#btn-retry').addEventListener('click', function () {
    startQuiz();
  });

  document.getElementById('btn-restart').style.display = 'inline-block';
  updateProgressBar();
  document.getElementById('quiz-counter').textContent = total + ' / ' + total;
  document.getElementById('quiz-bar-fill').style.width = '100%';
}

function startQuiz() {
  state.questions = getFilteredQuestions(state.selectedFilter);
  state.current = 0;
  state.score = 0;
  state.answered = false;

  document.getElementById('start-card').style.display = 'none';
  document.getElementById('score-card').style.display = 'none';
  document.getElementById('question-card').style.display = 'block';
  document.getElementById('quiz-progress-bar').style.display = 'flex';
  document.getElementById('btn-restart').style.display = 'inline-block';

  showQuestion();
}

document.addEventListener('DOMContentLoaded', function () {

  // Dark mode toggle
  var toggleBtn = document.getElementById('dark-toggle');
  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      toggleBtn.textContent = '☀️';
    } else {
      document.documentElement.removeAttribute('data-theme');
      toggleBtn.textContent = '🌙';
    }
    localStorage.setItem('fa5_theme', theme);
  }
  applyTheme(localStorage.getItem('fa5_theme') || 'light');
  toggleBtn.addEventListener('click', function () {
    var t = localStorage.getItem('fa5_theme') || 'light';
    applyTheme(t === 'dark' ? 'light' : 'dark');
  });

  // Filter buttons
  document.getElementById('filter-bar').addEventListener('click', function (e) {
    var btn = e.target.closest('.filter-btn');
    if (!btn) return;
    document.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.remove('active'); });
    btn.classList.add('active');
    state.selectedFilter = btn.getAttribute('data-topic');
  });

  // Start button
  document.getElementById('btn-start').addEventListener('click', function () {
    startQuiz();
  });

  // Next button
  document.getElementById('btn-next').addEventListener('click', function () {
    if (!state.answered) return;
    state.current++;
    if (state.current >= state.questions.length) {
      showScore();
    } else {
      showQuestion();
    }
  });

  // Restart button (in nav area)
  document.getElementById('btn-restart').addEventListener('click', function () {
    document.getElementById('score-card').style.display = 'none';
    document.getElementById('start-card').style.display = 'block';
    document.getElementById('question-card').style.display = 'none';
    document.getElementById('quiz-actions').style.display = 'none';
    document.getElementById('quiz-progress-bar').style.display = 'none';
    document.getElementById('btn-restart').style.display = 'none';
    // Reset filter
    document.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.remove('active'); });
    document.querySelector('.filter-btn[data-topic="all"]').classList.add('active');
    state.selectedFilter = 'all';
  });

});
