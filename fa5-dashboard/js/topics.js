const STATUS_KEY = 'fa5_topic_status';

const STATUS_LABELS = {
  belum: 'Belum Baca',
  sedang: 'Sedang Belajar',
  selesai: 'Selesai'
};

function loadStatus() {
  const raw = localStorage.getItem(STATUS_KEY);
  if (raw) {
    return JSON.parse(raw);
  }
  const defaults = {};
  topics.forEach(function (topic) {
    defaults[topic.id] = 'belum';
  });
  return defaults;
}

function saveStatus(statusObj) {
  localStorage.setItem(STATUS_KEY, JSON.stringify(statusObj));
}

function cycleStatus(current) {
  if (current === 'belum') return 'sedang';
  if (current === 'sedang') return 'selesai';
  return 'belum';
}

function renderTopics() {
  const grid = document.getElementById('topics-grid');
  const statusObj = loadStatus();

  topics.forEach(function (topic) {
    const status = statusObj[topic.id] || 'belum';

    const card = document.createElement('div');
    card.className = 'card topic-card';

    const title = document.createElement('h3');
    title.className = 'card-title';
    title.textContent = topic.title;

    const desc = document.createElement('p');
    desc.className = 'topic-desc';
    desc.textContent = topic.description;

    const badge = document.createElement('span');
    badge.className = 'badge ' + status;
    badge.textContent = STATUS_LABELS[status];

    const actions = document.createElement('div');
    actions.className = 'topic-actions';

    const cycleBtn = document.createElement('button');
    cycleBtn.className = 'btn btn-primary';
    cycleBtn.textContent = 'Tukar Status';
    cycleBtn.addEventListener('click', function () {
      const currentStatus = loadStatus();
      const next = cycleStatus(currentStatus[topic.id] || 'belum');
      currentStatus[topic.id] = next;
      saveStatus(currentStatus);
      badge.className = 'badge ' + next;
      badge.textContent = STATUS_LABELS[next];
    });

    const noteLink = document.createElement('a');
    noteLink.className = 'btn btn-secondary';
    noteLink.href = topic.noteUrl;
    noteLink.textContent = 'Lihat Nota';

    actions.appendChild(cycleBtn);
    actions.appendChild(noteLink);

    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(badge);
    card.appendChild(actions);

    grid.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', renderTopics);
