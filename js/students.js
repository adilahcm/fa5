// ===================== DARK MODE =====================
(function () {
  var saved = localStorage.getItem('fa5_theme') || 'light';
  if (saved === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
})();

var STUDENTS_KEY = 'fa5_students';
var TOPIC_SHORT = ['Leases', 'Impairment', 'Consolidated', 'Intra-Group', 'Events'];

function loadStudents() {
  try {
    return JSON.parse(localStorage.getItem(STUDENTS_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveStudents(arr) {
  localStorage.setItem(STUDENTS_KEY, JSON.stringify(arr));
}

function getStatusEmoji(status) {
  if (status === 'selesai') return '✅';
  if (status === 'sedang')  return '🔄';
  return '⬜';
}

function calcProgress(topicStatus) {
  if (!topicStatus) return 0;
  var done = Object.values(topicStatus).filter(function (v) { return v === 'selesai'; }).length;
  return Math.round((done / topics.length) * 100);
}

function renderStats(students) {
  var statsEl = document.getElementById('student-stats');
  var total = students.length;
  var allDone = students.filter(function (s) {
    return calcProgress(s.topicStatus) === 100;
  }).length;
  var avgPct = total === 0 ? 0 : Math.round(
    students.reduce(function (sum, s) { return sum + calcProgress(s.topicStatus); }, 0) / total
  );

  statsEl.innerHTML = '';

  var items = [
    { num: total,   lbl: 'Jumlah Pelajar' },
    { num: allDone, lbl: 'Semua Topik Selesai' },
    { num: avgPct + '%', lbl: 'Purata Kemajuan' }
  ];
  items.forEach(function (item) {
    var card = document.createElement('div');
    card.className = 'stat-card';
    card.innerHTML = '<div class="stat-num">' + item.num + '</div><div class="stat-lbl">' + item.lbl + '</div>';
    statsEl.appendChild(card);
  });
}

function renderTable(students) {
  var tbody = document.getElementById('students-tbody');
  var empty = document.getElementById('students-empty');
  tbody.innerHTML = '';

  if (students.length === 0) {
    empty.style.display = 'block';
    return;
  }
  empty.style.display = 'none';

  students.forEach(function (student, idx) {
    var pct = calcProgress(student.topicStatus);
    var tr = document.createElement('tr');

    var cells = [
      '<td>' + (idx + 1) + '</td>',
      '<td><strong>' + escHtml(student.name) + '</strong>' +
        (student.matric ? '<br><span style="font-size:0.78rem;color:var(--color-muted);">' + escHtml(student.matric) + '</span>' : '') +
      '</td>'
    ];

    // Topic status cells
    topics.forEach(function (topic) {
      var st = (student.topicStatus && student.topicStatus[topic.id]) || 'belum';
      cells.push('<td style="text-align:center;font-size:1rem;">' + getStatusEmoji(st) + '</td>');
    });

    // Progress mini bar
    cells.push(
      '<td><div class="student-progress-mini">' +
        '<div class="progress-bar-bg"><div class="progress-bar-fill" style="width:' + pct + '%"></div></div>' +
        '<span>' + pct + '%</span>' +
      '</div></td>'
    );

    // Delete button
    cells.push(
      '<td><button class="btn btn-danger" data-id="' + student.id + '" style="padding:0.25rem 0.6rem;font-size:0.75rem;">Padam</button></td>'
    );

    tr.innerHTML = cells.join('');
    tbody.appendChild(tr);
  });

  // Delete handlers
  tbody.querySelectorAll('[data-id]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-id');
      if (!confirm('Padam pelajar ini?')) return;
      var students = loadStudents().filter(function (s) { return s.id !== id; });
      saveStudents(students);
      renderAll();
    });
  });
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderAll(filterText) {
  var students = loadStudents();
  if (filterText) {
    var q = filterText.toLowerCase();
    students = students.filter(function (s) {
      return s.name.toLowerCase().includes(q) || (s.matric || '').toLowerCase().includes(q);
    });
  }
  renderStats(loadStudents()); // stats always use full list
  renderTable(students);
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

  renderAll();

  // Search
  var searchInput = document.getElementById('search-input');
  var clearBtn = document.getElementById('btn-clear-search');

  searchInput.addEventListener('input', function () {
    var val = searchInput.value.trim();
    clearBtn.style.display = val ? 'inline-block' : 'none';
    renderAll(val);
  });

  clearBtn.addEventListener('click', function () {
    searchInput.value = '';
    clearBtn.style.display = 'none';
    renderAll();
  });

  // Modal
  var modalOverlay = document.getElementById('modal-overlay');
  var inputName   = document.getElementById('input-name');
  var inputMatric = document.getElementById('input-matric');

  document.getElementById('btn-add-student').addEventListener('click', function () {
    inputName.value = '';
    inputMatric.value = '';
    modalOverlay.classList.add('open');
    inputName.focus();
  });

  document.getElementById('btn-cancel-modal').addEventListener('click', function () {
    modalOverlay.classList.remove('open');
  });

  modalOverlay.addEventListener('click', function (e) {
    if (e.target === modalOverlay) modalOverlay.classList.remove('open');
  });

  document.getElementById('btn-save-student').addEventListener('click', function () {
    var name = inputName.value.trim();
    if (!name) { inputName.focus(); return; }
    var students = loadStudents();

    // Default topic status — all 'belum'
    var topicStatus = {};
    topics.forEach(function (t) { topicStatus[t.id] = 'belum'; });

    students.push({
      id: Date.now().toString(),
      name: name,
      matric: inputMatric.value.trim(),
      topicStatus: topicStatus
    });
    saveStudents(students);
    modalOverlay.classList.remove('open');
    renderAll(searchInput.value.trim() || undefined);
  });

  // Allow Enter key in modal inputs
  [inputName, inputMatric].forEach(function (inp) {
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') document.getElementById('btn-save-student').click();
    });
  });
});
