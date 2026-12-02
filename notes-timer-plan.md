# Plan: Nota Peribadi + Study Timer per Topik

## Overview

Tambah dua feature baru ke dalam setiap topic card di `topics.html`:

1. **Nota Peribadi** — textarea tersembunyi yang boleh toggle, auto-save ke `localStorage`
2. **Study Timer** — timer per topik dengan fungsi mula/jeda/reset, Pomodoro alert (`window.alert`) selepas 25 minit, hanya satu timer boleh aktif pada satu masa

Kedua-dua feature diimplementasi dalam `js/topics.js` dan `css/style.css` sahaja. Tiada fail HTML baru diperlukan.

---

## Sub-task 1 — Nota Peribadi Per Topik

### Intent
Beri pelajar ruang untuk tulis nota ringkas terus dalam topic card. Nota disimpan secara automatik dalam `localStorage` supaya tidak hilang bila halaman ditutup.

### Expected Outcomes
- Setiap topic card ada butang **📝 Nota** dalam bahagian `.topic-actions`
- Klik butang → tunjuk/sembunyikan textarea nota (toggle)
- Pelajar taip dalam textarea → data auto-save setiap kali `input` event
- Data kekal bila halaman direfresh
- localStorage key: `fa5_notes` → format: `{ "1": "teks nota topik 1", "2": "...", ... }`

### Todo List
1. Dalam `js/topics.js`, tambah fungsi `loadNotes()` dan `saveNotes(obj)` menggunakan key `fa5_notes`
2. Dalam `renderTopics()`, untuk setiap topic card:
   a. Cipta butang toggle nota dan tambah ke `.topic-actions`
   b. Cipta `<div class="note-area">` yang mengandungi `<textarea class="note-textarea">`
   c. Isi textarea dengan nota yang disimpan (dari `loadNotes()`)
   d. Pasang event listener `input` pada textarea → panggil `saveNotes()`
   e. Pasang event listener `click` pada butang toggle → toggle class `note-area--open` pada `.note-area`
3. Dalam `css/style.css`, tambah styles:
   - `.note-area` — hidden by default (`max-height: 0`, `overflow: hidden`, transition)
   - `.note-area--open` — visible state (`max-height: 200px`)
   - `.note-textarea` — full width, resizable vertically, border, border-radius, font inherit, padding

### Relevant Context
- Fail utama: `js/topics.js` — fungsi `renderTopics()` bermula baris ~33
- CSS: `css/style.css` — tambah selepas `.topic-actions` styles
- localStorage keys sedia ada: `fa5_theme`, `fa5_topic_status`, `fa5_students`, `fa5_student_name`
- Key baru: `fa5_notes`
- Butang nota diletakkan bersama butang "Tukar Status" dan "Lihat Nota" dalam `.topic-actions`

### Status
[x] done

---

## Sub-task 2 — Study Timer Per Topik

### Intent
Beri pelajar cara untuk track masa belajar mereka per topik. Timer dikira secara kumulatif (masa terkumpul disimpan). Hanya satu timer boleh berjalan pada satu masa. Pomodoro alert (`window.alert`) muncul tepat pada 25 minit.

### Expected Outcomes
- Setiap topic card ada row timer: `⏱ 0j 0m 0s` dengan butang **▶ Mula** dan **↺ Reset**
- Klik **▶ Mula** → timer mula mengira, butang tukar ke **⏸ Jeda**
- Klik **⏸ Jeda** → timer berhenti, masa terkumpul disimpan ke `localStorage`
- Klik **↺ Reset** → reset masa topik tersebut ke sifar (minta confirm dulu)
- Kalau timer topik lain sedang berjalan apabila topik baru dimulakan → yang lama auto-pause dan disimpan
- Tepat pada 25 minit (1500 saat) masa terkumpul → `window.alert("⏰ 25 minit dah! Rehat 5 minit.")` sekali sahaja per sesi
- Masa disimpan: localStorage key `fa5_study_time` → format: `{ "1": 3600, "2": 450, ... }` (dalam saat)

### Todo List
1. Dalam `js/topics.js`, tambah:
   - `var activeTimer = null` — state global untuk track timer mana yang sedang aktif `{ topicId, intervalId, startSec, pomodoroAlerted }`
   - Fungsi `loadStudyTime()` dan `saveStudyTime(obj)` menggunakan key `fa5_study_time`
   - Fungsi `formatTime(seconds)` → kembalikan string `"0j 25m 10s"` atau `"25m 10s"` kalau kurang 1 jam
2. Dalam `renderTopics()`, untuk setiap topic card, cipta elemen timer row:
   - `<div class="timer-row">`
   - `<span class="timer-display">⏱ 0m 0s</span>` — diisi dari `loadStudyTime()`
   - `<button class="btn timer-btn timer-start">▶ Mula</button>`
   - `<button class="btn timer-btn timer-reset">↺ Reset</button>`
3. Event listener butang **▶/⏸**:
   - Kalau `activeTimer` ada dan bukan topik ini → pause timer lama (clear interval, save masa, update display butang lama)
   - Mula `setInterval` setiap 1 saat: tambah 1 ke masa, update display, simpan
   - Check setiap tick: kalau masa topik ini ≥ 1500 saat DAN belum `pomodoroAlerted` → `window.alert(...)`, set `pomodoroAlerted = true`
   - Set `activeTimer` kepada topik ini
4. Event listener butang **↺ Reset**:
   - `confirm("Reset masa belajar untuk topik ini?")` → kalau Ya, pause interval kalau aktif, set masa = 0, save, update display
5. Dalam `css/style.css`, tambah styles:
   - `.timer-row` — flex row, align-items center, gap, padding-top kecil, border-top tipis
   - `.timer-display` — font monospace atau semibold, font-size kecil, flex:1
   - `.timer-btn` — padding kecil, font-size kecil (lebih kecil dari `.btn` biasa)
   - `.timer-btn.running` — warna berbeza (cth: warning/amber) untuk state sedang jalan

### Relevant Context
- Fail utama: `js/topics.js` — tambah selepas `renderTopics()` function selesai dibina
- Topik cards dirender dalam loop `topics.forEach()` — setiap card ada scope tersendiri
- Timer state global `activeTimer` perlu di luar loop supaya boleh track merentas semua cards
- CSS: tambah selepas `.timer-row` comment section baru
- Key baru: `fa5_study_time`
- Pomodoro threshold: 1500 saat (25 × 60)

### Status
[x] done

---

## Fail Yang Terlibat

| Fail | Perubahan |
|------|-----------|
| `js/topics.js` | Tambah loadNotes, saveNotes, loadStudyTime, saveStudyTime, formatTime, activeTimer state, nota DOM + logic, timer DOM + logic |
| `css/style.css` | Tambah `.note-area`, `.note-area--open`, `.note-textarea`, `.timer-row`, `.timer-display`, `.timer-btn`, `.timer-btn.running` |

## Fail Yang TIDAK Diubah

- `index.html`, `topics.html`, `quiz.html`, `students.html` — tiada perubahan HTML diperlukan
- `js/data.js`, `js/overview.js`, `js/quiz.js`, `js/students.js` — tidak terlibat
