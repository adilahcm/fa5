// ===================== DARK MODE =====================
(function () {
  var saved = localStorage.getItem('fa5_theme') || 'light';
  if (saved === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
})();

document.addEventListener('DOMContentLoaded', function () {

  // --- Dark Mode Toggle ---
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

  var currentTheme = localStorage.getItem('fa5_theme') || 'light';
  applyTheme(currentTheme);

  toggleBtn.addEventListener('click', function () {
    var t = localStorage.getItem('fa5_theme') || 'light';
    applyTheme(t === 'dark' ? 'light' : 'dark');
  });

  // --- Student Name ---
  var STUDENT_KEY = 'fa5_student_name';
  var studentName = localStorage.getItem(STUDENT_KEY);
  if (!studentName) {
    studentName = prompt('Sila masukkan nama anda:') || 'Pelajar';
    localStorage.setItem(STUDENT_KEY, studentName);
  }
  document.getElementById('student-name').textContent = studentName;

  // --- Helpers ---
  function formatDate(dateStr) {
    var d = new Date(dateStr);
    var months = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun',
                  'Jul', 'Ogos', 'Sep', 'Okt', 'Nov', 'Dis'];
    return d.getDate() + ' ' + months[d.getMonth()] + ' ' + d.getFullYear();
  }

  function daysFromNow(dateStr) {
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var target = new Date(dateStr);
    target.setHours(0, 0, 0, 0);
    return Math.round((target - today) / (1000 * 60 * 60 * 24));
  }

  // --- Progress Summary ---
  var STATUS_KEY = 'fa5_topic_status';
  var statusObj = {};
  try {
    statusObj = JSON.parse(localStorage.getItem(STATUS_KEY)) || {};
  } catch (e) {
    statusObj = {};
  }

  var total = topics.length;
  var selesaiCount = Object.values(statusObj).filter(function (v) { return v === 'selesai'; }).length;
  var sedangCount  = Object.values(statusObj).filter(function (v) { return v === 'sedang'; }).length;
  var belumCount   = total - selesaiCount - sedangCount;
  var pct = Math.round((selesaiCount / total) * 100);

  // Stat cards
  document.getElementById('stat-selesai').textContent = selesaiCount;
  document.getElementById('stat-sedang').textContent  = sedangCount;
  document.getElementById('stat-belum').textContent   = belumCount;

  // Progress bar
  document.getElementById('progress-label').textContent =
    selesaiCount + ' / ' + total + ' Topik Selesai (' + pct + '%)';
  document.getElementById('progress-bar').style.width = pct + '%';

  // Motivational message
  var motivations = [
    { max: 0,  msg: '"Jom mulakan perjalanan belajar awak! Langkah pertama yang paling penting. 💪"' },
    { max: 1,  msg: '"Permulaan yang baik! Teruskan momentum awak. 🚀"' },
    { max: 2,  msg: '"Dua topik selesai! Awak dah ada asas yang kuat. 📚"' },
    { max: 3,  msg: '"Separuh perjalanan dah ditempuh. Jangan berhenti sekarang! 🔥"' },
    { max: 4,  msg: '"Hampir sampai! Satu lagi topik — awak boleh buat! ⚡"' },
    { max: 5,  msg: '"Tahniah! Semua topik selesai! Awak sedia untuk peperiksaan! 🎉"' }
  ];
  var motivMsg = motivations.find(function (m) { return selesaiCount <= m.max; });
  if (!motivMsg) motivMsg = motivations[motivations.length - 1];
  document.getElementById('progress-motivation').textContent = motivMsg.msg;

  // --- Countdown (next upcoming event) ---
  var today = new Date();
  today.setHours(0, 0, 0, 0);

  var upcoming = dueDates
    .map(function (d) { return { label: d.label, date: d.date, days: daysFromNow(d.date) }; })
    .filter(function (d) { return d.days >= 0; })
    .sort(function (a, b) { return a.days - b.days; });

  if (upcoming.length > 0) {
    var next = upcoming[0];
    var countdownEl = document.getElementById('next-event-countdown');
    var countdownText = document.getElementById('countdown-text');
    var dayWord = next.days === 0 ? 'Hari ini' :
                  next.days === 1 ? 'Esok' :
                  next.days + ' hari lagi';
    countdownText.textContent = next.label + ' — ' + dayWord + ' (' + formatDate(next.date) + ')';
    countdownEl.style.display = 'inline-flex';
  }

  // --- Due Dates ---
  var dueList = document.getElementById('due-dates-list');
  var sortedDueDates = dueDates.slice().sort(function (a, b) {
    return new Date(a.date) - new Date(b.date);
  });

  sortedDueDates.forEach(function (item) {
    var days = daysFromNow(item.date);
    var div = document.createElement('div');
    div.className = 'due-item';

    var label = document.createElement('span');
    label.className = 'due-item-label';
    label.textContent = item.label;

    var right = document.createElement('div');
    right.className = 'due-item-right';

    var dateSpan = document.createElement('span');
    dateSpan.className = 'due-item-date';
    dateSpan.textContent = formatDate(item.date);

    var countdownSpan = document.createElement('span');
    countdownSpan.className = 'due-item-countdown';

    if (days < 0) {
      countdownSpan.textContent = 'Lepas tarikh';
      countdownSpan.classList.add('overdue');
      label.style.textDecoration = 'line-through';
      label.style.opacity = '0.6';
    } else if (days === 0) {
      countdownSpan.textContent = 'Hari ini!';
      countdownSpan.classList.add('urgent');
    } else if (days <= 3) {
      countdownSpan.textContent = days + ' hari lagi';
      countdownSpan.classList.add('urgent');
    } else if (days <= 7) {
      countdownSpan.textContent = days + ' hari lagi';
      countdownSpan.classList.add('soon');
    } else {
      countdownSpan.textContent = days + ' hari lagi';
      countdownSpan.classList.add('ok');
    }

    right.appendChild(dateSpan);
    right.appendChild(countdownSpan);
    div.appendChild(label);
    div.appendChild(right);
    dueList.appendChild(div);
  });

  // --- Announcements ---
  var annList = document.getElementById('announcements-list');
  announcements.forEach(function (item) {
    var div = document.createElement('div');
    div.className = 'ann-item';

    var msg = document.createElement('p');
    msg.textContent = item.message;

    var date = document.createElement('div');
    date.className = 'ann-date';
    date.textContent = formatDate(item.date);

    div.appendChild(msg);
    div.appendChild(date);
    annList.appendChild(div);
  });

});
