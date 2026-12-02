document.addEventListener('DOMContentLoaded', function () {

  // --- Student Name ---
  var STUDENT_KEY = 'fa5_student_name';
  var studentName = localStorage.getItem(STUDENT_KEY);
  if (!studentName) {
    studentName = prompt('Sila masukkan nama anda:') || 'Student';
    localStorage.setItem(STUDENT_KEY, studentName);
  }
  document.getElementById('student-name').textContent = studentName;

  // --- Due Dates ---
  var today = new Date();
  today.setHours(0, 0, 0, 0);

  // Sort by nearest date first
  var sortedDueDates = dueDates.slice().sort(function (a, b) {
    return new Date(a.date) - new Date(b.date);
  });

  var dueDatesList = document.getElementById('due-dates-list');
  sortedDueDates.forEach(function (item) {
    var itemDate = new Date(item.date);
    itemDate.setHours(0, 0, 0, 0);

    var li = document.createElement('li');
    li.style.display = 'flex';
    li.style.justifyContent = 'space-between';
    li.style.alignItems = 'center';
    li.style.padding = '0.4rem 0';
    li.style.borderBottom = '1px solid var(--color-border)';

    var label = document.createElement('span');
    label.textContent = item.label;

    var dateSpan = document.createElement('span');
    dateSpan.textContent = item.date;
    dateSpan.style.fontSize = '0.85rem';
    dateSpan.style.fontWeight = '500';

    if (itemDate <= today) {
      li.classList.add('due-overdue');
      label.style.fontWeight = '600';
    } else {
      dateSpan.style.color = 'var(--color-muted)';
    }

    li.appendChild(label);
    li.appendChild(dateSpan);
    dueDatesList.appendChild(li);
  });

  // Remove border from last item
  var lastDue = dueDatesList.lastElementChild;
  if (lastDue) lastDue.style.borderBottom = 'none';

  // --- Announcements ---
  var announcementsList = document.getElementById('announcements-list');
  announcements.forEach(function (item) {
    var li = document.createElement('li');
    li.style.borderBottom = '1px solid var(--color-border)';
    li.style.paddingBottom = '0.5rem';

    var msg = document.createElement('p');
    msg.textContent = item.message;

    var date = document.createElement('span');
    date.textContent = item.date;
    date.style.fontSize = '0.8rem';
    date.style.color = 'var(--color-muted)';
    date.style.display = 'block';
    date.style.marginTop = '0.2rem';

    li.appendChild(msg);
    li.appendChild(date);
    announcementsList.appendChild(li);
  });

  // Remove border from last item
  var lastAnn = announcementsList.lastElementChild;
  if (lastAnn) lastAnn.style.borderBottom = 'none';

  // --- Progress Summary ---
  var STATUS_KEY = 'fa5_topic_status';
  var statusObj = {};
  try {
    statusObj = JSON.parse(localStorage.getItem(STATUS_KEY)) || {};
  } catch (e) {
    statusObj = {};
  }

  var selesaiCount = Object.values(statusObj).filter(function (v) {
    return v === 'selesai';
  }).length;

  document.getElementById('progress-summary').textContent =
    selesaiCount + ' / 5 topik selesai';
});
