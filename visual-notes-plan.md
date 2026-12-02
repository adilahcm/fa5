# Plan: Visual Notes — Flashcard, Keywords & Mind Map

## Overview

Gantikan feature Nota Peribadi dan Study Timer dengan 3 feature nota visual baharu:

1. **Flashcard Teori** — flip card per topik dengan tracking "dah tahu / belum faham"
2. **Tag Keywords** — senarai keyword berwarna dalam topic card, klik untuk lihat definisi
3. **Mind Map Pengiraan** — halaman baru dengan SVG inline yang tunjuk kaedah pengiraan per topik

Nota Peribadi (textarea) dan Study Timer dibuang sepenuhnya.

---

## Sub-task 1 — Buang Nota Peribadi & Study Timer

### Intent
Kemaskan topics.js dan style.css — buang semua kod yang berkaitan dengan nota peribadi dan study timer supaya card bersih sebelum feature baru ditambah.

### Expected Outcomes
- `topics.js`: tiada lagi `loadNotes`, `saveNotes`, `loadStudyTime`, `saveStudyTime`, `formatTime`, `activeTimer`, `pauseActiveTimer`, nota DOM, timer DOM
- `style.css`: tiada lagi `.btn-note-toggle`, `.note-area`, `.note-area--open`, `.note-label`, `.note-textarea`, `.timer-row`, `.timer-display`, `.timer-btn`
- Topic card hanya ada: header, desc, subtopics, badge, actions (Tukar Status + Lihat Nota)
- localStorage keys `fa5_notes` dan `fa5_study_time` tidak dipakai lagi (biarkan — tidak perlu delete)

### Todo List
1. Dalam `js/topics.js`:
   - Buang constants `NOTES_KEY` dan `STUDY_TIME_KEY`
   - Buang fungsi `loadNotes`, `saveNotes`, `loadStudyTime`, `saveStudyTime`, `formatTime`
   - Buang variable `activeTimer` dan fungsi `pauseActiveTimer`
   - Dalam `renderTopics()`: buang semua kod nota (noteToggleBtn, noteArea, noteLabel, noteTextarea) dan timer (timerRow, timerDisplay, timerStartBtn, timerResetBtn dan semua event listeners)
   - Buang `notesObj` dan `timeObj` dari `renderTopics()` variables
   - Pastikan `card.appendChild` hanya ada: header, desc, subList, badge, actions
2. Dalam `css/style.css`:
   - Buang section `/* Nota toggle button */` dan semua rules `.btn-note-toggle`
   - Buang section `/* ===================== NOTA PERIBADI ===================== */` dan semua rules nota
   - Buang section `/* ===================== STUDY TIMER ===================== */` dan semua rules timer

### Relevant Context
- `js/topics.js`: nota kod bermula selepas `actions.appendChild(noteLink)` ~ baris 143
- `js/topics.js`: timer kod bermula selepas `noteArea` ~ baris 170
- `css/style.css`: `.btn-note-toggle` ~ baris 540, `.note-area` ~ baris 555, `.timer-row` ~ baris 597

### Status
[ ] pending

---

## Sub-task 2 — Tambah Data Flashcard, Keywords & Mind Map ke `data.js`

### Intent
Tambah 3 field baru ke setiap objek topik: `flashcards`, `keywords`, dan `mindmap`. Data ini digunakan oleh topics.js (flashcard + keywords) dan mindmap.js (mind map).

### Expected Outcomes
Setiap topik mempunyai:
- `flashcards`: array 4-5 objek `{ front: string, back: string }`
- `keywords`: array 5-6 objek `{ term: string, definition: string }`
- `mindmap`: objek `{ root: string, nodes: [ { id, label, parent } ] }`

### Data Content Per Topik

**Topik 1 — Leases (MFRS 16)**
- Flashcards: ROU Asset definition, Lease Liability initial measurement, Finance vs Operating criteria, Short-term exemption, Subsequent measurement ROU
- Keywords: ROU Asset, Lease Liability, Present Value, Initial Direct Costs, Lessee, Lessor
- Mind Map root: "Pengiraan ROU Asset" → cabang: PV Bayaran Pajakan, Kos Langsung Awal, Pra-bayaran, Kos Pembongkaran → sub-cabang formula PV

**Topik 2 — Impairment of Assets (MFRS 136)**
- Flashcards: Recoverable Amount definition, VIU vs FVLCD, CGU definition, Impairment loss entry, Reversal conditions
- Keywords: Recoverable Amount, Value in Use, FVLCD, CGU, Impairment Loss, Reversal
- Mind Map root: "Pengiraan Impairment Loss" → cabang: Carrying Amount, Recoverable Amount → sub-cabang: VIU (PV cash flows), FVLCD (fair value - disposal costs), Impairment = CA - RA

**Topik 3 — Consolidated Accounting (MFRS 10)**
- Flashcards: Control definition, Goodwill calculation, NCI measurement, Consolidation adjustment, Pre-acquisition reserves
- Keywords: Control, Goodwill, NCI, Parent, Subsidiary, Pre-acquisition
- Mind Map root: "Pengiraan Goodwill" → cabang: Kos Pelaburan, NCI pada tarikh pemerolehan, Nilai Saksama Aset Neto → Goodwill = Kos + NCI - Nilai Saksama Aset Neto

**Topik 4 — Intra-Group Transactions (MFRS 10)**
- Flashcards: PURP on inventory formula, PURP on fixed assets, Intercompany loan elimination, Dividend elimination, Deferred tax on PURP
- Keywords: PURP, Unrealised Profit, Downstream, Upstream, Intercompany, Elimination
- Mind Map root: "Pengiraan PURP Inventori" → cabang: Harga Jualan Intra-Kumpulan, Kos Asal, PURP = Harga Jualan - Kos, Pelarasan: Kurang Inventori, Kurang Keuntungan Tertahan

**Topik 5 — Events After Reporting Period (MFRS 110)**
- Flashcards: Adjusting vs Non-adjusting definition, Example adjusting event, Example non-adjusting event, Going concern implication, Disclosure requirement
- Keywords: Adjusting Event, Non-Adjusting Event, Reporting Period, Authorisation Date, Going Concern, Disclosure
- Mind Map root: "Klasifikasi Events" → cabang: Adjusting (wujud pada tarikh laporan) → sub: contoh: penyelesaian mahkamah, Non-Adjusting (berlaku selepas tarikh laporan) → sub: contoh: kebakaran kilang, pengumuman dividen

### Todo List
1. Buka `js/data.js` dan tambah field `flashcards`, `keywords`, dan `mindmap` ke setiap 5 topik
2. Ikut struktur data seperti yang dinyatakan di atas
3. Pastikan setiap `mindmap.nodes` ada `id` unik, `label` pendek (max 4 patah kata), dan `parent` merujuk kepada `id` node ibu atau string `"root"`

### Relevant Context
- `js/data.js`: setiap topik objek berakhir sebelum `}` penutup
- Fail lain tidak perlu dibuka

### Status
[ ] pending

---

## Sub-task 3 — Render Flashcard & Keywords dalam `topics.js` + `style.css`

### Intent
Tambah dua section visual baru ke setiap topic card: panel flashcard dengan flip animation, dan senarai tag keyword dengan tooltip definisi.

### Expected Outcomes

**Flashcard:**
- Butang **🃏 Flashcard** dalam `.topic-actions`
- Klik → tunjuk/sembunyikan panel flashcard (toggle, smooth slide)
- Panel ada: counter `1 / 5`, butang `◀` dan `▶`, kad flip
- Klik kad → flip CSS animation (front ↔ back)
- Butang **✓ Dah Tahu** dan **✗ Belum Faham** di bawah kad
- Progress tracking disimpan: `localStorage["fa5_flashcard_progress"]` → `{ "1": { done: [0,2], notYet: [1] }, ... }`

**Keywords:**
- Dibawah `.subtopics-list`, tunjuk label "🏷️ Keywords:" dan row of tag pills
- Klik tag → tunjuk tooltip dengan definisi
- Klik di luar / klik tag yang sama → tutup tooltip
- Satu tooltip aktif pada satu masa sahaja

### Todo List
1. Dalam `js/topics.js`:
   a. Tambah constant `FLASHCARD_KEY = 'fa5_flashcard_progress'`
   b. Tambah fungsi `loadFlashcardProgress()` dan `saveFlashcardProgress(obj)`
   c. Dalam `renderTopics()`, selepas `actions`:
      - Cipta butang `🃏 Flashcard` dengan class `btn btn-flashcard` dan tambah ke `actions`
      - Cipta `<div class="flashcard-panel">` (hidden by default)
      - Di dalam panel: counter span, butang prev/next, div kad flip (`.flip-card > .flip-inner > .flip-front + .flip-back`), butang dah-tahu/belum-faham
      - Logic navigasi: variable `cardIndex` per topik (dalam closure)
      - Logic flip: toggle class `.flipped` pada `.flip-inner`
      - Logic tracking: update progress dan display visual
   d. Cipta `<div class="keywords-section">` selepas `subList`:
      - Label "🏷️ Keywords:"
      - Row of `<button class="keyword-tag">` per keyword
      - Klik tag → tunjuk/sembunyikan `<div class="keyword-tooltip">` dengan definisi
      - Variable `activeTooltip = null` global untuk tutup tooltip lain
2. Dalam `css/style.css`:
   a. Tambah styles flashcard panel: `.flashcard-panel`, `.flashcard-nav`, `.flip-card`, `.flip-inner`, `.flip-front`, `.flip-back` (CSS 3D transform)
   b. Tambah styles keyword: `.keywords-section`, `.keyword-tag`, `.keyword-tooltip`

### Relevant Context
- `js/topics.js`: tambah selepas `const actions` block
- Flashcard data: `topic.flashcards` array dari `data.js`
- Keywords data: `topic.keywords` array dari `data.js`
- CSS 3D flip: `transform-style: preserve-3d`, `backface-visibility: hidden`, `transition: transform 0.5s`
- Keywords tooltip positioning: `position: absolute` atau pilihan lebih mudah — `position: relative` pada `.keyword-tag`

### Status
[ ] pending

---

## Sub-task 4 — Cipta `mindmap.html` + `js/mindmap.js` + CSS

### Intent
Halaman baru yang render mind map SVG inline berdasarkan data topik yang dipilih. Navigasi ke halaman ini dari butang "🗺️ Mind Map" dalam topic card.

### Expected Outcomes
- Butang **🗺️ Mind Map** ditambah dalam `.topic-actions` → `href="mindmap.html?topic=1"`
- `mindmap.html`: halaman dengan nav bar + container untuk SVG
- `js/mindmap.js`: baca `?topic=` dari URL, cari topik dalam `topics` array, render SVG
- SVG layout: root node di tengah atas, level 1 nodes disusun mendatar di bawah root, level 2 nodes di bawah level 1 masing-masing
- Warna: root = biru primary, level 1 = emerald, level 2 = amber
- Garis penghubung: `<line>` SVG antara parent dan child
- Responsive: SVG ada `viewBox` dan `width: 100%`

### Mind Map Layout Algorithm (mudah, tanpa library)
1. Kira bilangan nodes per level
2. Level 0 (root): 1 node, tengah SVG, y = 60
3. Level 1: nodes yang `parent === "root"`, susun sama rata mendatar, y = 160
4. Level 2: nodes yang `parent` bukan "root", letak di bawah parent masing-masing, y = 280
5. Setiap node: `<rect>` atau `<foreignObject>` dengan teks, `<line>` ke parent

### Todo List
1. Cipta `mindmap.html`:
   - Nav bar dengan 4 tab + dark mode toggle
   - Heading: nama topik + standard badge
   - Container `<div id="mindmap-container">`
   - Load `js/data.js` dan `js/mindmap.js`
2. Cipta `js/mindmap.js`:
   a. Baca `topicId` dari `URLSearchParams`
   b. Cari topik dari `topics` array
   c. Paparan nama topik dalam heading
   d. Fungsi `renderMindMap(mindmapData)` → return SVG string atau DOM
   e. Layout algorithm: assign x,y coordinates per node
   f. Render `<line>` dulu (supaya di belakang node), kemudian `<g>` per node (rect + text)
   g. Dark mode toggle (sama seperti halaman lain)
3. Dalam `css/style.css`:
   - Tambah `.mindmap-node rect`, `.mindmap-node text`, `.mindmap-edge` styles

### Relevant Context
- Butang Mind Map dalam `topics.js` → `href="mindmap.html?topic=" + topic.id`
- `mindmap.html` perlu load `js/data.js` dahulu sebelum `js/mindmap.js`
- SVG namespace: `http://www.w3.org/2000/svg`
- Dark mode: ikut pattern yang sama dengan semua halaman lain

### Status
[ ] pending

---

## Fail Yang Terlibat

| Fail | Jenis Perubahan |
|------|----------------|
| `js/data.js` | Tambah `flashcards`, `keywords`, `mindmap` per topik |
| `js/topics.js` | Buang nota+timer, tambah flashcard+keywords render |
| `css/style.css` | Buang CSS nota+timer, tambah CSS flashcard+keywords+mindmap |
| `mindmap.html` | BARU — halaman mind map |
| `js/mindmap.js` | BARU — logic render SVG |

## Fail Yang TIDAK Diubah
- `index.html`, `topics.html`, `quiz.html`, `students.html`, `quiz.js`, `students.js`, `overview.js`
