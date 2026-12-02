// ===================== DARK MODE =====================
(function () {
  var saved = localStorage.getItem('fa5_theme') || 'light';
  if (saved === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
})();

// ===================== KEYS =====================
const STATUS_KEY       = 'fa5_topic_status';
const FLASHCARD_KEY    = 'fa5_flashcard_progress';

// ===================== STATUS =====================
const STATUS_LABELS = {
  belum:   'Belum Baca',
  sedang:  'Sedang Belajar',
  selesai: 'Selesai ✓'
};

function loadStatus() {
  try { return JSON.parse(localStorage.getItem(STATUS_KEY)) || {}; }
  catch (e) { return {}; }
}

function saveStatus(obj) {
  localStorage.setItem(STATUS_KEY, JSON.stringify(obj));
}

function cycleStatus(current) {
  if (current === 'belum')  return 'sedang';
  if (current === 'sedang') return 'selesai';
  return 'belum';
}

// ===================== FLASHCARD PROGRESS =====================
function loadFlashcardProgress() {
  try { return JSON.parse(localStorage.getItem(FLASHCARD_KEY)) || {}; }
  catch (e) { return {}; }
}

function saveFlashcardProgress(obj) {
  localStorage.setItem(FLASHCARD_KEY, JSON.stringify(obj));
}

// ===================== KEYWORD TOOLTIP STATE =====================
var activeTooltip = null; // { el: tooltipElement, cleanup: fn }

function closeActiveTooltip() {
  if (activeTooltip) {
    activeTooltip.el.style.display = 'none';
    activeTooltip = null;
  }
}

// ===================== RENDER =====================
function renderTopics() {
  const grid      = document.getElementById('topics-grid');
  const statusObj = loadStatus();

  topics.forEach(function (topic) {
    const status  = statusObj[topic.id] || 'belum';
    const topicId = String(topic.id);

    const card = document.createElement('div');
    card.className = 'card topic-card';

    // ── Header: title + standard badge ──
    const header = document.createElement('div');
    header.className = 'topic-card-header';

    const title = document.createElement('h3');
    title.textContent = topic.title;

    const stdBadge = document.createElement('span');
    stdBadge.className = 'badge-standard';
    stdBadge.textContent = topic.standard;

    header.appendChild(title);
    header.appendChild(stdBadge);

    // ── Description ──
    const desc = document.createElement('p');
    desc.className = 'topic-desc';
    desc.textContent = topic.description;

    // ── Subtopics ──
    const subList = document.createElement('ul');
    subList.className = 'subtopics-list';
    (topic.subtopics || []).forEach(function (sub) {
      const li = document.createElement('li');
      li.textContent = sub;
      subList.appendChild(li);
    });

    // ── Keywords section ──
    const keywordsSection = document.createElement('div');
    keywordsSection.className = 'keywords-section';

    const kwLabel = document.createElement('span');
    kwLabel.className = 'keywords-label';
    kwLabel.textContent = '🏷️ Keywords:';
    keywordsSection.appendChild(kwLabel);

    const kwRow = document.createElement('div');
    kwRow.className = 'keywords-row';

    (topic.keywords || []).forEach(function (kw) {
      const tagWrap = document.createElement('span');
      tagWrap.className = 'keyword-tag-wrap';

      const tag = document.createElement('button');
      tag.className = 'keyword-tag';
      tag.textContent = kw.term;

      const tooltip = document.createElement('div');
      tooltip.className = 'keyword-tooltip';
      tooltip.innerHTML = '<strong>' + kw.term + '</strong><p>' + kw.definition + '</p>';
      tooltip.style.display = 'none';

      tag.addEventListener('click', function (e) {
        e.stopPropagation();
        // Close any other open tooltip
        if (activeTooltip && activeTooltip.el !== tooltip) {
          closeActiveTooltip();
        }
        // Toggle this tooltip
        if (tooltip.style.display === 'none') {
          tooltip.style.display = 'block';
          activeTooltip = { el: tooltip };
        } else {
          tooltip.style.display = 'none';
          activeTooltip = null;
        }
      });

      tagWrap.appendChild(tag);
      tagWrap.appendChild(tooltip);
      kwRow.appendChild(tagWrap);
    });

    keywordsSection.appendChild(kwRow);

    // ── Status badge ──
    const badge = document.createElement('span');
    badge.className = 'badge ' + status;
    badge.textContent = STATUS_LABELS[status];

    // ── Actions row ──
    const actions = document.createElement('div');
    actions.className = 'topic-actions';

    const cycleBtn = document.createElement('button');
    cycleBtn.className = 'btn btn-primary';
    cycleBtn.textContent = 'Tukar Status';
    cycleBtn.addEventListener('click', function () {
      const current = loadStatus();
      const next = cycleStatus(current[topic.id] || 'belum');
      current[topic.id] = next;
      saveStatus(current);
      badge.className = 'badge ' + next;
      badge.textContent = STATUS_LABELS[next];
    });

    const noteLink = document.createElement('a');
    noteLink.className = 'btn btn-secondary';
    noteLink.href = topic.noteUrl;
    noteLink.textContent = '📄 Lihat Nota';

    const mindmapBtn = document.createElement('a');
    mindmapBtn.className = 'btn btn-mindmap';
    mindmapBtn.href = 'mindmap.html?topic=' + topic.id;
    mindmapBtn.textContent = '🗺️ Mind Map';

    const flashcardToggleBtn = document.createElement('button');
    flashcardToggleBtn.className = 'btn btn-flashcard';
    flashcardToggleBtn.textContent = '🃏 Flashcard';

    actions.appendChild(cycleBtn);
    actions.appendChild(noteLink);
    actions.appendChild(mindmapBtn);
    actions.appendChild(flashcardToggleBtn);

    // ── Flashcard panel ──
    const flashcards = topic.flashcards || [];
    var cardIndex = 0;
    var isFlipped = false;

    const fcPanel = document.createElement('div');
    fcPanel.className = 'flashcard-panel';

    // Header row: counter + nav
    const fcHeader = document.createElement('div');
    fcHeader.className = 'fc-header';

    const fcCounter = document.createElement('span');
    fcCounter.className = 'fc-counter';

    const fcNav = document.createElement('div');
    fcNav.className = 'fc-nav';

    const fcPrev = document.createElement('button');
    fcPrev.className = 'btn fc-nav-btn';
    fcPrev.textContent = '◀';

    const fcNext = document.createElement('button');
    fcNext.className = 'btn fc-nav-btn';
    fcNext.textContent = '▶';

    fcNav.appendChild(fcPrev);
    fcNav.appendChild(fcNext);
    fcHeader.appendChild(fcCounter);
    fcHeader.appendChild(fcNav);

    // Flip card
    const flipCard = document.createElement('div');
    flipCard.className = 'flip-card';

    const flipInner = document.createElement('div');
    flipInner.className = 'flip-inner';

    const flipFront = document.createElement('div');
    flipFront.className = 'flip-face flip-front';

    const flipFrontText = document.createElement('p');
    flipFrontText.className = 'flip-text';

    const flipHint = document.createElement('span');
    flipHint.className = 'flip-hint';
    flipHint.textContent = 'Klik untuk lihat jawapan';

    flipFront.appendChild(flipFrontText);
    flipFront.appendChild(flipHint);

    const flipBack = document.createElement('div');
    flipBack.className = 'flip-face flip-back';

    const flipBackText = document.createElement('p');
    flipBackText.className = 'flip-text';

    flipBack.appendChild(flipBackText);

    flipInner.appendChild(flipFront);
    flipInner.appendChild(flipBack);
    flipCard.appendChild(flipInner);

    // Flip on click
    flipCard.addEventListener('click', function () {
      isFlipped = !isFlipped;
      flipInner.classList.toggle('flipped', isFlipped);
      flipHint.textContent = isFlipped ? 'Klik untuk balik' : 'Klik untuk lihat jawapan';
    });

    // Tracking buttons
    const fcActions = document.createElement('div');
    fcActions.className = 'fc-actions';

    const fcKnowBtn = document.createElement('button');
    fcKnowBtn.className = 'btn fc-btn fc-know';
    fcKnowBtn.textContent = '✓ Dah Tahu';

    const fcNotYetBtn = document.createElement('button');
    fcNotYetBtn.className = 'btn fc-btn fc-notyet';
    fcNotYetBtn.textContent = '✗ Belum Faham';

    // Progress bar for flashcard
    const fcProgressWrap = document.createElement('div');
    fcProgressWrap.className = 'fc-progress-wrap';
    const fcProgressBg = document.createElement('div');
    fcProgressBg.className = 'progress-bar-bg';
    const fcProgressFill = document.createElement('div');
    fcProgressFill.className = 'progress-bar-fill';
    fcProgressFill.style.width = '0%';
    fcProgressBg.appendChild(fcProgressFill);
    const fcProgressLabel = document.createElement('span');
    fcProgressLabel.className = 'fc-progress-label';
    fcProgressWrap.appendChild(fcProgressFill.parentNode);
    fcProgressWrap.appendChild(fcProgressLabel);

    // Helper: update display
    function updateCard() {
      if (flashcards.length === 0) return;
      var fc = flashcards[cardIndex];
      flipFrontText.textContent = fc.front;
      flipBackText.textContent = fc.back;
      // Reset flip
      isFlipped = false;
      flipInner.classList.remove('flipped');
      flipHint.textContent = 'Klik untuk lihat jawapan';
      // Counter
      fcCounter.textContent = (cardIndex + 1) + ' / ' + flashcards.length;
      // Prev/next state
      fcPrev.disabled = cardIndex === 0;
      fcNext.disabled = cardIndex === flashcards.length - 1;
      // Highlight if already marked
      var prog = loadFlashcardProgress();
      var topicProg = prog[topicId] || { done: [], notYet: [] };
      fcKnowBtn.classList.toggle('active-know', topicProg.done.indexOf(cardIndex) !== -1);
      fcNotYetBtn.classList.toggle('active-notyet', topicProg.notYet.indexOf(cardIndex) !== -1);
    }

    function updateProgress() {
      var prog = loadFlashcardProgress();
      var topicProg = prog[topicId] || { done: [], notYet: [] };
      var doneCount = topicProg.done.length;
      var pct = flashcards.length > 0 ? Math.round((doneCount / flashcards.length) * 100) : 0;
      fcProgressFill.style.width = pct + '%';
      fcProgressLabel.textContent = doneCount + ' / ' + flashcards.length + ' dah tahu';
    }

    fcPrev.addEventListener('click', function () {
      if (cardIndex > 0) { cardIndex--; updateCard(); }
    });
    fcNext.addEventListener('click', function () {
      if (cardIndex < flashcards.length - 1) { cardIndex++; updateCard(); }
    });

    function markCard(type) {
      var prog = loadFlashcardProgress();
      if (!prog[topicId]) prog[topicId] = { done: [], notYet: [] };
      var t = prog[topicId];
      // Remove from both arrays first
      t.done   = t.done.filter(function (i) { return i !== cardIndex; });
      t.notYet = t.notYet.filter(function (i) { return i !== cardIndex; });
      // Add to appropriate
      if (type === 'done')   t.done.push(cardIndex);
      if (type === 'notYet') t.notYet.push(cardIndex);
      prog[topicId] = t;
      saveFlashcardProgress(prog);
      updateCard();
      updateProgress();
      // Auto-advance
      if (type === 'done' && cardIndex < flashcards.length - 1) {
        setTimeout(function () { cardIndex++; updateCard(); }, 300);
      }
    }

    fcKnowBtn.addEventListener('click', function () { markCard('done'); });
    fcNotYetBtn.addEventListener('click', function () { markCard('notYet'); });

    fcActions.appendChild(fcKnowBtn);
    fcActions.appendChild(fcNotYetBtn);

    // Rebuild progress wrap properly
    const fcPWrap = document.createElement('div');
    fcPWrap.className = 'fc-progress-wrap';
    const fcPBg = document.createElement('div');
    fcPBg.className = 'progress-bar-bg';
    const fcPFill = document.createElement('div');
    fcPFill.className = 'progress-bar-fill';
    fcPFill.style.width = '0%';
    fcPBg.appendChild(fcPFill);
    const fcPLabel = document.createElement('span');
    fcPLabel.className = 'fc-progress-label';
    fcPWrap.appendChild(fcPBg);
    fcPWrap.appendChild(fcPLabel);

    // Replace references so updateProgress uses correct elements
    // Redefine updateProgress with correct refs
    function updateProgressCorrect() {
      var prog = loadFlashcardProgress();
      var topicProg = prog[topicId] || { done: [], notYet: [] };
      var doneCount = topicProg.done.length;
      var pct = flashcards.length > 0 ? Math.round((doneCount / flashcards.length) * 100) : 0;
      fcPFill.style.width = pct + '%';
      fcPLabel.textContent = doneCount + ' / ' + flashcards.length + ' dah tahu';
    }

    // Rewire markCard to use correct updateProgress
    fcKnowBtn.removeEventListener('click', function () { markCard('done'); });
    fcNotYetBtn.removeEventListener('click', function () { markCard('notYet'); });

    fcKnowBtn.onclick = function () {
      var prog = loadFlashcardProgress();
      if (!prog[topicId]) prog[topicId] = { done: [], notYet: [] };
      var t = prog[topicId];
      t.done   = t.done.filter(function (i) { return i !== cardIndex; });
      t.notYet = t.notYet.filter(function (i) { return i !== cardIndex; });
      t.done.push(cardIndex);
      prog[topicId] = t;
      saveFlashcardProgress(prog);
      updateCard();
      updateProgressCorrect();
      if (cardIndex < flashcards.length - 1) {
        setTimeout(function () { cardIndex++; updateCard(); }, 300);
      }
    };

    fcNotYetBtn.onclick = function () {
      var prog = loadFlashcardProgress();
      if (!prog[topicId]) prog[topicId] = { done: [], notYet: [] };
      var t = prog[topicId];
      t.done   = t.done.filter(function (i) { return i !== cardIndex; });
      t.notYet = t.notYet.filter(function (i) { return i !== cardIndex; });
      t.notYet.push(cardIndex);
      prog[topicId] = t;
      saveFlashcardProgress(prog);
      updateCard();
      updateProgressCorrect();
    };

    fcPanel.appendChild(fcHeader);
    fcPanel.appendChild(flipCard);
    fcPanel.appendChild(fcActions);
    fcPanel.appendChild(fcPWrap);

    // Toggle flashcard panel
    flashcardToggleBtn.addEventListener('click', function () {
      var isOpen = fcPanel.classList.toggle('fc-panel--open');
      flashcardToggleBtn.classList.toggle('active', isOpen);
      if (isOpen) {
        cardIndex = 0;
        updateCard();
        updateProgressCorrect();
      }
    });

    // ── Assemble card ──
    card.appendChild(header);
    card.appendChild(desc);
    card.appendChild(subList);
    card.appendChild(keywordsSection);
    card.appendChild(badge);
    card.appendChild(actions);
    card.appendChild(fcPanel);

    grid.appendChild(card);
  });

  // Close tooltip on document click
  document.addEventListener('click', function () {
    closeActiveTooltip();
  });
}

// ===================== INIT =====================
document.addEventListener('DOMContentLoaded', function () {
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

  renderTopics();
});
