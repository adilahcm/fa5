const topics = [
  {
    id: 1,
    title: "Leases",
    standard: "MFRS 16",
    description: "Recognition of right-of-use assets and lease liabilities by lessees; identifying and separating lease components under MFRS 16.",
    noteUrl: "notes/topic1.html",
    subtopics: [
      "Finance Lease vs Operating Lease",
      "Right-of-Use Asset Recognition",
      "Lease Liability Measurement",
      "Subsequent Measurement",
      "Disclosure Requirements"
    ],
    keywords: [
      { term: "ROU Asset", definition: "Right-of-Use Asset — aset yang diiktiraf oleh penyewa mewakili hak untuk menggunakan aset pajakan sepanjang tempoh pajakan." },
      { term: "Lease Liability", definition: "Liabiliti yang diiktiraf oleh penyewa sama dengan nilai kini bayaran pajakan yang akan dibuat sepanjang tempoh pajakan." },
      { term: "Present Value", definition: "Nilai semasa aliran tunai masa hadapan yang didiskaun pada kadar faedah tersirat dalam pajakan atau kadar pinjaman tambahan penyewa." },
      { term: "Initial Direct Costs", definition: "Kos tambahan yang boleh diatribusikan secara langsung kepada rundingan dan perjanjian pajakan, dimasukkan dalam pengukuran awal ROU Asset." },
      { term: "Lessee", definition: "Pihak yang menyewa aset (penyewa) — mengiktiraf ROU Asset dan Lease Liability dalam kunci kira-kira di bawah MFRS 16." },
      { term: "Short-term Lease", definition: "Pajakan dengan tempoh 12 bulan atau kurang pada tarikh permulaan — penyewa boleh memilih untuk tidak mengiktiraf ROU Asset dan Lease Liability." }
    ],
    flashcards: [
      {
        front: "Apakah Right-of-Use (ROU) Asset dan bagaimana ia diukur pada pengiktirafan awal?",
        back: "ROU Asset ialah aset yang diiktiraf oleh penyewa mewakili hak guna aset pajakan. Diukur pada KOS = Nilai kini Lease Liability + Kos langsung awal + Bayaran pra-pajakan + Anggaran kos pembongkaran."
      },
      {
        front: "Apakah kriteria untuk mengklasifikasikan pajakan sebagai Finance Lease di bawah MFRS 16?",
        back: "Di bawah MFRS 16, SEMUA pajakan diiktiraf sebagai finance lease oleh penyewa (kecuali pajakan jangka pendek ≤12 bulan dan aset bernilai rendah). Tiada lagi klasifikasi operating lease untuk penyewa."
      },
      {
        front: "Bagaimana Lease Liability diukur pada pengiktirafan awal?",
        back: "Lease Liability = Nilai Kini bayaran pajakan yang belum dibayar, didiskaun pada: (1) Kadar faedah tersirat dalam pajakan, ATAU (2) Kadar pinjaman tambahan penyewa jika kadar tersirat tidak dapat ditentukan."
      },
      {
        front: "Apakah pengukuran berikutnya untuk ROU Asset?",
        back: "ROU Asset diukur menggunakan model kos: Kos awal TOLAK susut nilai terkumpul TOLAK kerugian kemerosotan terkumpul TAMBAH/TOLAK pelarasan pengukuran semula Lease Liability."
      },
      {
        front: "Apakah pengecualian pengiktirafan untuk pajakan di bawah MFRS 16?",
        back: "Penyewa BOLEH memilih untuk tidak menggunakan model ROU/Liability bagi: (1) Pajakan jangka pendek — tempoh ≤12 bulan, dan (2) Pajakan aset bernilai rendah (cth: komputer riba, perabot pejabat)."
      }
    ],
    mindmap: {
      root: "Pengiraan ROU Asset",
      nodes: [
        { id: "pv",    label: "PV Lease Liability",        parent: "root" },
        { id: "idc",   label: "Kos Langsung Awal",         parent: "root" },
        { id: "pre",   label: "Pra-bayaran",               parent: "root" },
        { id: "dis",   label: "Kos Pembongkaran (PV)",     parent: "root" },
        { id: "pv1",   label: "Bayaran × PVIFA(r,n)",      parent: "pv"   },
        { id: "pv2",   label: "r = kadar faedah tersirat", parent: "pv"   },
        { id: "dep",   label: "Susut Nilai = Kos ÷ Tempoh",parent: "idc"  }
      ]
    }
  },
  {
    id: 2,
    title: "Impairment of Assets",
    standard: "MFRS 136",
    description: "Identification of impairment indicators, measurement of recoverable amount, and recognition of impairment losses for assets and cash-generating units.",
    noteUrl: "notes/topic2.html",
    subtopics: [
      "Indicators of Impairment",
      "Recoverable Amount (VIU vs FVLCD)",
      "Cash-Generating Units (CGU)",
      "Recognition of Impairment Loss",
      "Reversal of Impairment Loss"
    ],
    keywords: [
      { term: "Recoverable Amount", definition: "Jumlah yang lebih tinggi antara Fair Value Less Costs of Disposal (FVLCD) dan Value in Use (VIU) sesuatu aset atau CGU." },
      { term: "Value in Use (VIU)", definition: "Nilai kini aliran tunai masa hadapan yang dijangka terhasil daripada penggunaan berterusan aset dan pelupusannya pada akhir jangka hayat berguna." },
      { term: "FVLCD", definition: "Fair Value Less Costs of Disposal — harga yang akan diterima untuk menjual aset dalam transaksi teratur antara peserta pasaran, tolak kos pelupusan." },
      { term: "CGU", definition: "Cash-Generating Unit — kumpulan aset terkecil yang boleh dikenal pasti yang menjana aliran masuk tunai bebas daripada aliran masuk tunai daripada aset atau kumpulan aset lain." },
      { term: "Impairment Loss", definition: "Jumlah yang amaun nilai buku (carrying amount) melebihi amaun boleh pulih (recoverable amount) sesuatu aset atau CGU." },
      { term: "Reversal", definition: "Pembalikan rugi kemerosotan diiktiraf apabila terdapat petunjuk bahawa rugi kemerosotan yang diiktiraf pada tahun lepas mungkin telah berkurangan atau tidak wujud lagi." }
    ],
    flashcards: [
      {
        front: "Apakah Recoverable Amount dan bagaimana ia ditentukan?",
        back: "Recoverable Amount = LEBIH TINGGI antara: (1) Fair Value Less Costs of Disposal (FVLCD) dan (2) Value in Use (VIU). Jika salah satu melebihi nilai buku, tiada kemerosotan."
      },
      {
        front: "Apakah perbezaan antara Value in Use (VIU) dan FVLCD?",
        back: "VIU = Nilai kini aliran tunai masa hadapan daripada penggunaan berterusan + nilai terminal. FVLCD = Harga jualan saksama dalam pasaran TOLAK kos untuk menjual (kos peguam, duti setem, dsb)."
      },
      {
        front: "Bilakah entiti perlu menjalankan ujian kemerosotan?",
        back: "Ujian kemerosotan dijalankan apabila TERDAPAT PETUNJUK kemerosotan (setiap tahun pelaporan). WAJIB setiap tahun tanpa mengira petunjuk untuk: (1) Goodwill, (2) Aset tidak ketara dengan hayat berguna tidak terhad, (3) Aset tidak ketara belum sedia diguna."
      },
      {
        front: "Bagaimana rugi kemerosotan diiktiraf untuk aset yang dinilai semula?",
        back: "Rugi kemerosotan bagi aset yang dinilai semula diiktiraf sebagai PENURUNAN NILAI SEMULA: (1) Pertama, tolak daripada Surplus Penilaian Semula dalam OCI, (2) Lebihan diiktiraf dalam Untung Rugi."
      },
      {
        front: "Apakah syarat untuk MEMBALIKKAN rugi kemerosotan?",
        back: "Rugi kemerosotan boleh dibalik jika terdapat petunjuk bahawa rugi telah berkurangan. Nilai buku selepas balik TIDAK BOLEH melebihi nilai buku (setelah susut nilai) SEKIRANYA tiada rugi kemerosotan diiktiraf dahulu. PENGECUALIAN: Goodwill — rugi kemerosotan TIDAK BOLEH dibalik."
      }
    ],
    mindmap: {
      root: "Pengiraan Impairment",
      nodes: [
        { id: "ca",   label: "Carrying Amount",            parent: "root" },
        { id: "ra",   label: "Recoverable Amount",         parent: "root" },
        { id: "il",   label: "Impairment Loss = CA − RA",  parent: "root" },
        { id: "viu",  label: "Value in Use (VIU)",         parent: "ra"   },
        { id: "fv",   label: "FVLCD",                      parent: "ra"   },
        { id: "pvcf", label: "PV Aliran Tunai Masa Depan", parent: "viu"  },
        { id: "disc", label: "Kadar Diskaun Pra-cukai",    parent: "viu"  }
      ]
    }
  },
  {
    id: 3,
    title: "Consolidated Accounting",
    standard: "MFRS 10",
    description: "Preparation of consolidated financial statements for a group of entities, including the concept of control, consolidation procedures, and non-controlling interests.",
    noteUrl: "notes/topic3.html",
    subtopics: [
      "Concept of Control",
      "Consolidation Procedures",
      "Non-Controlling Interests (NCI)",
      "Goodwill on Acquisition",
      "Subsidiary Financial Statements"
    ],
    keywords: [
      { term: "Control", definition: "Pelabur mengawal entiti yang dilaburinya apabila pelabur mempunyai: (1) Kuasa ke atas entiti yang dilaburinya, (2) Pendedahan kepada atau hak ke atas pulangan berubah, (3) Keupayaan untuk menggunakan kuasa untuk mempengaruhi pulangan." },
      { term: "Goodwill", definition: "Aset yang mewakili manfaat ekonomi masa hadapan yang timbul daripada aset lain yang diperoleh dalam gabungan perniagaan yang tidak dapat dikenal pasti dan diiktiraf secara berasingan." },
      { term: "NCI", definition: "Non-Controlling Interest — ekuiti dalam subsidiari yang tidak boleh dikaitkan, sama ada secara langsung atau tidak langsung, kepada induk syarikat." },
      { term: "Pre-acquisition Reserves", definition: "Rizab yang dimiliki oleh subsidiari sebelum tarikh pemerolehan — dikira sebagai sebahagian daripada nilai saksama aset neto yang diperoleh." },
      { term: "Fair Value", definition: "Harga yang akan diterima untuk menjual aset atau dibayar untuk memindahkan liabiliti dalam transaksi teratur antara peserta pasaran pada tarikh pengukuran." },
      { term: "Subsidiary", definition: "Entiti yang dikawal oleh entiti lain (induk syarikat). Subsidiari perlu disatukan sepenuhnya dalam penyata kewangan konsolidasi." }
    ],
    flashcards: [
      {
        front: "Bagaimana Goodwill dikira dalam pemerolehan subsidiari?",
        back: "Goodwill = Jumlah (1) Pertimbangan yang dipindahkan (kos pelaburan) + (2) NCI pada tarikh pemerolehan TOLAK (3) Nilai saksama aset neto yang boleh dikenal pasti pada tarikh pemerolehan."
      },
      {
        front: "Apakah tiga elemen kawalan di bawah MFRS 10?",
        back: "(1) KUASA ke atas entiti yang dilaburinya (hak semasa untuk mengarah aktiviti berkaitan), (2) PENDEDAHAN kepada pulangan berubah (positif atau negatif), (3) KEUPAYAAN untuk menggunakan kuasa bagi mempengaruhi pulangan tersebut."
      },
      {
        front: "Apakah kaedah pengukuran NCI pada tarikh pemerolehan?",
        back: "MFRS 3 membenarkan DUA kaedah: (1) Nilai Saksama NCI (Full Goodwill Method) — NCI diukur pada nilai saksama, menghasilkan goodwill penuh termasuk bahagian NCI. (2) Bahagian Berkadaran NCI daripada Aset Neto Boleh Kenal Pasti (Partial Goodwill Method) — NCI = % NCI × Nilai Saksama Aset Neto."
      },
      {
        front: "Apakah pelarasan pra-pemerolehan dalam penyediaan akaun konsolidasi?",
        back: "Pelarasan pra-pemerolehan: (1) Eliminasi kos pelaburan induk terhadap ekuiti subsidiari pada tarikh pemerolehan, (2) Pengiktirafan Goodwill atau Pembelian Murah (Bargain Purchase), (3) Penyesuaian nilai saksama aset/liabiliti subsidiari."
      },
      {
        front: "Bagaimana rizab pasca-pemerolehan subsidiari dibahagikan?",
        back: "Rizab pasca-pemerolehan (selepas tarikh pemerolehan) dibahagikan antara: Induk (mengikut % pemilikan) dan NCI (mengikut % NCI). Rizab pra-pemerolehan keseluruhannya milik pihak yang mengambil alih pada tarikh pemerolehan."
      }
    ],
    mindmap: {
      root: "Pengiraan Goodwill",
      nodes: [
        { id: "ci",   label: "Kos Pelaburan",              parent: "root" },
        { id: "nci",  label: "NCI pada Tarikh Perolehan",  parent: "root" },
        { id: "fvna", label: "Nilai Saksama Aset Neto",    parent: "root" },
        { id: "gw",   label: "Goodwill = CI + NCI − FVNA", parent: "root" },
        { id: "nci1", label: "Kaedah 1: Nilai Saksama",    parent: "nci"  },
        { id: "nci2", label: "Kaedah 2: % × Aset Neto",   parent: "nci"  },
        { id: "fvna1",label: "Induk + Subsidiari = Neto",  parent: "fvna" }
      ]
    }
  },
  {
    id: 4,
    title: "Intra-Group Transactions",
    standard: "MFRS 10",
    description: "Elimination of intra-group transactions in consolidated financial statements, including unrealised profits on inventory, fixed assets, and intercompany balances.",
    noteUrl: "notes/topic4.html",
    subtopics: [
      "Unrealised Profit on Inventory",
      "Unrealised Profit on Fixed Assets",
      "Intercompany Loan Elimination",
      "Intercompany Dividend Elimination",
      "Deferred Tax on Intra-Group Transactions"
    ],
    keywords: [
      { term: "PURP", definition: "Provision for Unrealised Profit — peruntukan keuntungan belum direalisasi yang perlu dieleminasikan dalam akaun konsolidasi apabila inventori atau aset dijual dalam kumpulan syarikat." },
      { term: "Downstream", definition: "Transaksi dari induk kepada subsidiari. Keuntungan belum direalisasi dieleminasikan sepenuhnya terhadap bahagian kumpulan (induk)." },
      { term: "Upstream", definition: "Transaksi dari subsidiari kepada induk. Keuntungan belum direalisasi dieleminasikan secara berkadaran antara induk dan NCI." },
      { term: "Unrealised Profit", definition: "Keuntungan yang diiktiraf dalam buku syarikat jualan dalam kumpulan, tetapi barang/aset masih belum dijual kepada pihak luar kumpulan." },
      { term: "Intercompany Balance", definition: "Baki hutang/piutang antara syarikat dalam kumpulan yang sama — mesti dieleminasikan sepenuhnya dalam penyediaan akaun konsolidasi." },
      { term: "Elimination", definition: "Proses menghapuskan transaksi, baki, pendapatan dan perbelanjaan antara syarikat dalam kumpulan semasa menyediakan penyata kewangan konsolidasi." }
    ],
    flashcards: [
      {
        front: "Bagaimana PURP Inventori dikira dan dieleminasikan?",
        back: "PURP Inventori = Harga Jualan Intra-Kumpulan TOLAK Kos Asal. Pelarasan: (1) KURANGKAN Inventori (dalam aset) sebanyak PURP, (2) KURANGKAN Keuntungan Tertahan (atau Untung Rugi) sebanyak PURP. Inventori dilaporkan pada KOS asal kepada kumpulan."
      },
      {
        front: "Apakah perbezaan antara Downstream dan Upstream PURP?",
        back: "DOWNSTREAM (Induk → Subsidiari): PURP dieleminasikan sepenuhnya TERHADAP bahagian induk. UPSTREAM (Subsidiari → Induk atau Subsidiari lain): PURP dieleminasikan antara induk DAN NCI mengikut peratusan pemilikan."
      },
      {
        front: "Bagaimana PURP Aset Tetap dikira?",
        back: "PURP Aset Tetap = Harga Jualan Intra-Kumpulan TOLAK Nilai Buku pada tarikh jualan. Pelarasan tambahan: Susut nilai lebihan (atas PURP) perlu dibalik setiap tahun = PURP ÷ Baki Jangka Hayat Berguna."
      },
      {
        front: "Bagaimana baki pinjaman antara syarikat dieleminasikan?",
        back: "Pinjaman antara syarikat: (1) ELIMINASI Liabiliti Pinjaman (dalam buku peminjam) terhadap Aset Pinjaman (dalam buku pemberi pinjaman). (2) Faedah yang diterima/dibayar juga mesti dieleminasikan antara satu sama lain."
      },
      {
        front: "Apakah kesan cukai tertunda (Deferred Tax) ke atas PURP?",
        back: "PURP mewujudkan perbezaan sementara bercukai — Deferred Tax Liability (DTL) perlu diiktiraf. DTL = PURP × Kadar Cukai. Ini kerana PURP belum diiktiraf untuk tujuan cukai sehingga barang dijual kepada pihak luar."
      }
    ],
    mindmap: {
      root: "Pengiraan PURP Inventori",
      nodes: [
        { id: "sp",   label: "Harga Jualan Intra-Kumpulan", parent: "root" },
        { id: "cv",   label: "Kos Asal",                    parent: "root" },
        { id: "purp", label: "PURP = Harga − Kos",          parent: "root" },
        { id: "adj1", label: "Kurang Inventori (PURP)",      parent: "purp" },
        { id: "adj2", label: "Kurang Keuntungan Tertahan",   parent: "purp" },
        { id: "dtl",  label: "DTL = PURP × Kadar Cukai",    parent: "purp" }
      ]
    }
  },
  {
    id: 5,
    title: "Events After Reporting Period",
    standard: "MFRS 110",
    description: "Accounting treatment for events occurring between the end of the reporting period and the date the financial statements are authorised for issue.",
    noteUrl: "notes/topic5.html",
    subtopics: [
      "Adjusting Events",
      "Non-Adjusting Events",
      "Going Concern Implications",
      "Disclosure Requirements",
      "Date of Authorisation"
    ],
    keywords: [
      { term: "Adjusting Event", definition: "Peristiwa selepas tempoh pelaporan yang menyediakan bukti lanjut tentang keadaan yang wujud pada akhir tempoh pelaporan — penyata kewangan PERLU diselaraskan." },
      { term: "Non-Adjusting Event", definition: "Peristiwa yang timbul selepas tempoh pelaporan yang menunjukkan keadaan yang timbul SELEPAS akhir tempoh pelaporan — tidak perlu diselaraskan, tetapi PERLU didedahkan jika material." },
      { term: "Reporting Period End", definition: "Tarikh akhir tempoh pelaporan kewangan (cth: 31 Disember) — peristiwa antara tarikh ini dan tarikh kelulusan penyata kewangan tertakluk kepada MFRS 110." },
      { term: "Authorisation Date", definition: "Tarikh penyata kewangan diluluskan secara rasmi untuk diterbitkan oleh lembaga pengarah atau pihak berkuasa yang berkaitan." },
      { term: "Going Concern", definition: "Andaian asas perakaunan bahawa entiti akan berterusan beroperasi dalam masa hadapan yang boleh diramalkan. Jika andaian ini tidak lagi sesuai, penyata kewangan perlu disediakan atas dasar yang berbeza." },
      { term: "Disclosure", definition: "Maklumat yang didedahkan dalam nota kepada penyata kewangan bagi peristiwa tidak menyesuai yang material, termasuk sifat peristiwa dan anggaran kesan kewangan." }
    ],
    flashcards: [
      {
        front: "Apakah perbezaan utama antara Adjusting Event dan Non-Adjusting Event?",
        back: "ADJUSTING EVENT: bukti tentang keadaan yang WUJUD pada tarikh akhir tempoh pelaporan → penyata kewangan DISELARASKAN. NON-ADJUSTING EVENT: keadaan yang timbul SELEPAS tarikh akhir tempoh pelaporan → penyata kewangan TIDAK diselaraskan, tetapi DIDEDAHKAN jika material."
      },
      {
        front: "Berikan contoh Adjusting Event di bawah MFRS 110.",
        back: "Contoh Adjusting Events: (1) Penyelesaian kes mahkamah yang mengesahkan liabiliti yang wujud pada tarikh akhir tempoh, (2) Maklumat bahawa aset telah mengalami kemerosotan pada akhir tempoh, (3) Penentuan bahagian keuntungan atau bonus setelah akhir tempoh pelaporan, (4) Penipuan atau kesilapan yang ditemui selepas akhir tempoh."
      },
      {
        front: "Berikan contoh Non-Adjusting Event di bawah MFRS 110.",
        back: "Contoh Non-Adjusting Events: (1) Kejatuhan nilai pasaran pelaburan selepas akhir tempoh, (2) Pengumuman pelan untuk menghentikan operasi, (3) Kebakaran atau bencana yang memusnahkan aset selepas akhir tempoh, (4) Pengumuman gabungan perniagaan besar, (5) Pengisytiharan dividen selepas akhir tempoh."
      },
      {
        front: "Apakah implikasi Going Concern terhadap Events After Reporting Period?",
        back: "Jika selepas tarikh akhir tempoh pelaporan, pengurusan menentukan bahawa entiti TIDAK akan berterusan sebagai Going Concern, penyata kewangan TIDAK boleh disediakan atas dasar going concern — walaupun keadaan tersebut timbul selepas akhir tempoh pelaporan."
      },
      {
        front: "Apakah maklumat yang perlu didedahkan untuk Non-Adjusting Events?",
        back: "Untuk setiap Non-Adjusting Event yang material, entiti perlu mendedahkan: (1) Sifat peristiwa tersebut, dan (2) Anggaran kesan kewangan atau kenyataan bahawa anggaran sedemikian tidak dapat dibuat."
      }
    ],
    mindmap: {
      root: "Klasifikasi Events",
      nodes: [
        { id: "adj",  label: "Adjusting Events",           parent: "root" },
        { id: "nadj", label: "Non-Adjusting Events",       parent: "root" },
        { id: "adj1", label: "Keadaan wujud pada tarikh",  parent: "adj"  },
        { id: "adj2", label: "Selaraskan Penyata",         parent: "adj"  },
        { id: "nad1", label: "Keadaan timbul SELEPAS",     parent: "nadj" },
        { id: "nad2", label: "Dedah dalam Nota",           parent: "nadj" },
        { id: "gc",   label: "Going Concern → Tukar Asas", parent: "nadj" }
      ]
    }
  }
];

const dueDates = [
  { label: "Assignment 1 — Leases Worksheet", date: "2026-12-05" },
  { label: "Mid-Term Test", date: "2026-12-12" },
  { label: "Assignment 2 — Impairment Case Study", date: "2026-12-20" },
  { label: "Final Submission — Consolidated Accounts", date: "2027-01-10" }
];

const announcements = [
  {
    message: "Lecture slides for MFRS 16 (Leases) have been uploaded to the course portal. Please review before next Thursday's class.",
    date: "2026-11-28"
  },
  {
    message: "Assignment 1 submission must be in PDF format and uploaded via the student portal by 11:59 PM on the due date.",
    date: "2026-11-25"
  },
  {
    message: "Extra tutorial session on Consolidated Accounting will be held on 8 December, 2:00 PM at DK3.",
    date: "2026-11-30"
  }
];

const quizQuestions = [
  {
    id: 1,
    topicId: 1,
    question: "Under MFRS 16, a right-of-use asset is initially measured at:",
    options: [
      "Fair value of the leased asset",
      "Present value of lease payments plus initial direct costs",
      "Nominal value of future lease payments",
      "Carrying amount of the underlying asset"
    ],
    answer: 1,
    explanation: "Under MFRS 16, the right-of-use asset is initially measured at cost, which includes the initial measurement of the lease liability (PV of lease payments) plus any initial direct costs, prepayments, and estimated dismantling costs."
  },
  {
    id: 2,
    topicId: 1,
    question: "Which of the following is NOT a criterion for identifying a lease under MFRS 16?",
    options: [
      "The contract involves an identified asset",
      "The customer has the right to obtain substantially all economic benefits",
      "The supplier has the right to substitute the asset",
      "The customer directs the use of the asset"
    ],
    answer: 2,
    explanation: "If the supplier has the right to substitute the asset throughout the period of use, there is no identified asset and therefore no lease under MFRS 16."
  },
  {
    id: 3,
    topicId: 2,
    question: "Under MFRS 136, the recoverable amount of an asset is:",
    options: [
      "The higher of fair value less costs of disposal and value in use",
      "The lower of fair value less costs of disposal and value in use",
      "The carrying amount of the asset",
      "The replacement cost of the asset"
    ],
    answer: 0,
    explanation: "Recoverable amount is the HIGHER of an asset's Fair Value Less Costs of Disposal (FVLCD) and its Value in Use (VIU)."
  },
  {
    id: 4,
    topicId: 2,
    question: "An impairment loss on a revalued asset should first be charged against:",
    options: [
      "Retained earnings",
      "The revaluation surplus for that asset",
      "Profit or loss",
      "Other comprehensive income"
    ],
    answer: 1,
    explanation: "For a revalued asset, an impairment loss is treated as a revaluation decrease. It is first charged against the revaluation surplus for that asset, with any excess recognised in profit or loss."
  },
  {
    id: 5,
    topicId: 3,
    question: "Under MFRS 10, control over an investee exists when the investor:",
    options: [
      "Owns more than 50% of shares",
      "Has power, exposure to variable returns, and ability to use power to affect returns",
      "Has significant influence over the investee",
      "Owns more than 20% of shares"
    ],
    answer: 1,
    explanation: "MFRS 10 defines control based on three elements: power over the investee, exposure or rights to variable returns, and the ability to use power to affect those returns. Ownership percentage alone is not determinative."
  },
  {
    id: 6,
    topicId: 3,
    question: "Goodwill on consolidation arises when:",
    options: [
      "The subsidiary's assets exceed its liabilities",
      "The cost of investment exceeds the fair value of net identifiable assets acquired",
      "The parent pays less than the book value of net assets",
      "The subsidiary earns above-average profits"
    ],
    answer: 1,
    explanation: "Goodwill = Cost of Investment − Fair Value of Net Identifiable Assets Acquired (at acquisition date). It represents the premium paid for expected future economic benefits."
  },
  {
    id: 7,
    topicId: 4,
    question: "When a parent company sells inventory to its subsidiary at a profit, the consolidation adjustment requires:",
    options: [
      "Adding the unrealised profit to group inventory",
      "Eliminating the unrealised profit from group inventory and retained earnings",
      "Recognising the profit in the subsidiary's books",
      "Deferring the profit to next year"
    ],
    answer: 1,
    explanation: "Unrealised intra-group profit must be eliminated on consolidation. The profit is removed from group inventory (reducing it to cost) and from group retained earnings (or profit for the year)."
  },
  {
    id: 8,
    topicId: 4,
    question: "Intercompany balances (receivable and payable) between group members must be:",
    options: [
      "Disclosed separately in the consolidated balance sheet",
      "Eliminated in full on consolidation",
      "Disclosed as related party transactions",
      "Retained at their carrying amounts"
    ],
    answer: 1,
    explanation: "All intra-group balances, transactions, income, and expenses must be eliminated in full when preparing consolidated financial statements."
  },
  {
    id: 9,
    topicId: 5,
    question: "Which of the following is an ADJUSTING event after the reporting period?",
    options: [
      "A major business combination announced after year end",
      "Settlement of a court case confirming a liability that existed at year end",
      "Destruction of a factory by fire after year end",
      "A decline in market value of investments after year end"
    ],
    answer: 1,
    explanation: "Adjusting events provide evidence of conditions that existed at the end of the reporting period. A court settlement confirming a pre-existing liability is an adjusting event requiring adjustment to the financial statements."
  },
  {
    id: 10,
    topicId: 5,
    question: "Under MFRS 110, non-adjusting events after the reporting period should be:",
    options: [
      "Adjusted in the financial statements",
      "Ignored as they occur after year end",
      "Disclosed in the notes if material",
      "Recognised as provisions in the balance sheet"
    ],
    answer: 2,
    explanation: "Non-adjusting events do not meet the conditions for adjusting financial statements, but if material, they must be disclosed in the notes to the financial statements, including the nature and estimated financial effect."
  }
];
