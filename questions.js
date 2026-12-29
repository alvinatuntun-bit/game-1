/* ============================================================
   Bank Soal Kuis Tematik SD — PPKn & PJOK
   Tema: Bermain Bersama dengan Disiplin, Sportif, dan Kerja Sama
   Total: 20 soal (10 PPKn + 10 PJOK)
   ============================================================ */

const QUESTION_BANK = [
  // ======================== PPKn (10 soal) ========================
  {
    id: 'ppkn-1',
    subject: 'PPKn',
    value: 'Disiplin',
    icon: '🛝',
    question: 'Saat ingin bermain perosotan di taman sekolah dan antrean sudah panjang, sikap disiplin yang benar adalah...',
    options: [
      'Menyerobot barisan depan agar cepat bermain',
      'Mengantre dengan tertib menunggu giliran',
      'Mendorong teman di depan supaya segera turun',
      'Merasa kesal lalu meninggalkan barisan sambil marah'
    ],
    correctIndex: 1,
    explanation: 'Mengantre dengan tertib adalah wujud sikap disiplin dan menghormati hak teman lain yang sudah datang lebih dahulu.',
    tip: 'Pesan Disiplin: Antre tertib membuat semua anak bisa bermain dengan aman dan senang.'
  },
  {
    id: 'ppkn-2',
    subject: 'PPKn',
    value: 'Disiplin',
    icon: '📋',
    question: 'Sebelum permainan dimulai, semua pemain sudah menyepakati aturan bersama. Agar permainan berjalan lancar, kita harus...',
    options: [
      'Mengubah aturan sendiri saat hampir kalah',
      'Mengikuti aturan hanya ketika dilihat guru',
      'Mematuhi aturan yang telah disepakati bersama',
      'Mengabaikan aturan yang menurut kita kurang seru'
    ],
    correctIndex: 2,
    explanation: 'Mematuhi aturan bersama menciptakan ketertiban, keadilan, dan rasa nyaman bagi seluruh pemain.',
    tip: 'Pesan Disiplin: Aturan dibuat bukan untuk membatasi, tetapi agar permainan adil dan aman.'
  },
  {
    id: 'ppkn-3',
    subject: 'PPKn',
    value: 'Disiplin',
    icon: '🧺',
    question: 'Bel masuk kelas sudah berbunyi saat kamu dan teman-teman selesai bermain bola. Apa yang sebaiknya dilakukan?',
    options: [
      'Merapikan dan mengembalikan bola ke tempatnya lalu masuk kelas',
      'Meninggalkan bola di lapangan agar diambil petugas saja',
      'Tetap melanjutkan permainan sampai lelah',
      'Menyuruh teman yang kalah saja untuk merapikan bola'
    ],
    correctIndex: 0,
    explanation: 'Mengembalikan peralatan ke tempatnya dan masuk kelas tepat waktu menunjukkan tanggung jawab serta disiplin.',
    tip: 'Pesan Disiplin: Bertanggung jawab atas barang yang digunakan adalah kebiasaan anak hebat.'
  },
  {
    id: 'ppkn-4',
    subject: 'PPKn',
    value: 'Disiplin',
    icon: '⏰',
    question: 'Kamu berjanji bermain bersama teman pukul 15.30 di lapangan kompleks. Sikap disiplin yang mencerminkan menghargai waktu adalah...',
    options: [
      'Datang terlambat satu jam tanpa memberi kabar',
      'Datang tepat waktu sesuai kesepakatan bersama',
      'Tidur siang saja dan membiarkan teman menunggu',
      'Menyuruh teman datang lebih dulu tanpa kepastian'
    ],
    correctIndex: 1,
    explanation: 'Datang tepat waktu menunjukkan bahwa kita menghargai waktu diri sendiri dan teman-teman yang sudah menunggu.',
    tip: 'Pesan Disiplin: Tepat waktu membuat teman percaya dan senang bermain bersamamu.'
  },
  {
    id: 'ppkn-5',
    subject: 'PPKn',
    value: 'Sportif',
    icon: '🪞',
    question: 'Saat bermain petak umpet atau lempar bola, kamu melakukan pelanggaran kecil tetapi temanmu tidak melihatnya. Sikap sportif yang harus dilakukan adalah...',
    options: [
      'Diam saja supaya tetap bisa menang',
      'Menyalahkan teman lain agar tidak ketahuan',
      'Mengakui dengan jujur kepada teman-teman',
      'Berlari pulang supaya tidak jadi kalah'
    ],
    correctIndex: 2,
    explanation: 'Jujur mengakui kesalahan meski tidak ada yang melihat merupakan ciri utama sikap sportif dan amanah.',
    tip: 'Pesan Sportif: Kemenangan yang didapat dari kecurangan tidak akan terasa membanggakan.'
  },
  {
    id: 'ppkn-6',
    subject: 'PPKn',
    value: 'Sportif',
    icon: '👏',
    question: 'Timmu kalah dalam lomba bermain bersama di hari kemerdekaan. Sikap sportif yang baik adalah...',
    options: [
      'Menerima kekalahan dengan lapang dada dan mengucapkan selamat',
      'Marah-marah dan menuduh tim pemenang berlaku curang',
      'Tidak mau menyapa teman dari tim pemenang',
      'Menangis keras lalu merusak alat permainan'
    ],
    correctIndex: 0,
    explanation: 'Menerima kekalahan dengan tenang dan memberi selamat kepada pemenang menunjukkan kebesaran hati dan sikap sportif.',
    tip: 'Pesan Sportif: Dalam permainan, menang atau kalah itu biasa; persahabatan jauh lebih penting.'
  },
  {
    id: 'ppkn-7',
    subject: 'PPKn',
    value: 'Sportif',
    icon: '💛',
    question: 'Ada seorang teman baru yang masih belum mahir memainkan permainan tradisional. Sikap yang mencerminkan sportivitas dan persatuan adalah...',
    options: [
      'Mengejeknya supaya ia malu dan berhenti bermain',
      'Melarangnya ikut bergabung ke dalam kelompok',
      'Mengajarinya dengan sabar dan tetap mengajaknya bermain',
      'Menjadikannya bahan tertawaan bersama teman lain'
    ],
    correctIndex: 2,
    explanation: 'Menghargai kemampuan setiap teman dan tidak mengejek memperkuat persatuan serta membuat suasana bermain menyenangkan.',
    tip: 'Pesan Sportif: Teman yang hebat adalah teman yang menghormati dan mendukung semua pemain.'
  },
  {
    id: 'ppkn-8',
    subject: 'PPKn',
    value: 'Kerja Sama',
    icon: '🗣️',
    question: 'Raka ingin bermain kasti, sedangkan Siti ingin bermain lompat tali. Cara terbaik untuk menentukan permainan bersama adalah...',
    options: [
      'Memilih permainan yang diinginkan anak paling kuat',
      'Bermusyawarah dengan rukun untuk mencapai kesepakatan',
      'Berdebat keras sampai salah satu mengalah dengan sedih',
      'Pulang ke rumah masing-masing tanpa bermain'
    ],
    correctIndex: 1,
    explanation: 'Musyawarah sesuai nilai Pancasila membantu menentukan keputusan yang adil dan diterima semua teman dengan senang hati.',
    tip: 'Pesan Kerja Sama: Dengan musyawarah, semua suara didengar dan kerukunan tetap terjaga.'
  },
  {
    id: 'ppkn-9',
    subject: 'PPKn',
    value: 'Kerja Sama',
    icon: '🤝',
    question: 'Saat bermain bersama di halaman sekolah, seorang teman tiba-tiba terjatuh dan lututnya terluka. Tindakan kerja sama yang tepat adalah...',
    options: [
      'Meninggalkannya karena permainan masih seru',
      'Menertawakan jatuhnya supaya suasana lucu',
      'Segera membantu menolong dan mengantarnya ke UKS atau guru',
      'Memintanya berdiri sendiri tanpa ada yang menolong'
    ],
    correctIndex: 2,
    explanation: 'Saling menolong teman yang kesusahan saat bermain adalah wujud kepedulian dan persatuan (Sila ke-3 Pancasila).',
    tip: 'Pesan Kerja Sama: Keselamatan dan kepedulian kepada teman selalu lebih utama dari permainan.'
  },
  {
    id: 'ppkn-10',
    subject: 'PPKn',
    value: 'Kerja Sama',
    icon: '🧹',
    question: 'Sebelum bermain di lapangan sekolah, banyak daun kering berserakan yang membuat licin. Bagaimana cara menyelesaikannya agar cepat bersih?',
    options: [
      'Bekerja sama membersihkan lapangan dengan membagi tugas',
      'Tetap bermain walaupun lapangan kotor dan licin',
      'Menunggu teman lain selesai membersihkan baru ikut main',
      'Menyuruh satu orang saja menyapu seluruh lapangan'
    ],
    correctIndex: 0,
    explanation: 'Berbagi tugas secara adil membuat pekerjaan berat terasa ringan dan lapangan cepat siap digunakan bersama.',
    tip: 'Pesan Kerja Sama: Berat sama dipikul, ringan sama dijinjing!'
  },

  // ======================== PJOK (10 soal) ========================
  {
    id: 'pjok-1',
    subject: 'PJOK',
    value: 'Disiplin',
    icon: '🤸',
    question: 'Sebelum mulai bermain lari atau sepak bola pada pelajaran PJOK, siswa wajib melakukan pemanasan. Tujuan utama pemanasan adalah...',
    options: [
      'Menghabiskan waktu jam pelajaran olahraga',
      'Menyiapkan otot dan tubuh agar terhindar dari cedera',
      'Membuat tubuh langsung kelelahan sebelum bermain',
      'Menggantikan perlunya istirahat setelah olahraga'
    ],
    correctIndex: 1,
    explanation: 'Pemanasan melenturkan otot dan meningkatkan kesiapan tubuh sehingga risiko cedera atau kram saat bermain bisa dikurangi.',
    tip: 'Pesan Disiplin: Jangan lupa pemanasan sebelum bermain dan pendinginan sesudahnya.'
  },
  {
    id: 'pjok-2',
    subject: 'PJOK',
    value: 'Disiplin',
    icon: '📣',
    question: 'Saat guru PJOK meniup peluit panjang tanda permainan selesai, apa yang harus dilakukan setiap pemain?',
    options: [
      'Segera menghentikan permainan dan berkumpul tertib',
      'Tetap menendang bola untuk mencetak satu gol lagi',
      'Berlari menjauh agar tidak perlu berbaris',
      'Mengabaikan suara peluit sampai merasa puas bermain'
    ],
    correctIndex: 0,
    explanation: 'Mematuhi aba-aba peluit guru atau wasit adalah bentuk disiplin dan menjaga keteraturan selama aktivitas olahraga.',
    tip: 'Pesan Disiplin: Dengarkan aba-aba dengan fokus agar permainan berlangsung aman dan teratur.'
  },
  {
    id: 'pjok-3',
    subject: 'PJOK',
    value: 'Disiplin',
    icon: '👟',
    question: 'Untuk menjaga keselamatan saat bermain olahraga di lapangan sekolah, perlengkapan kaki yang sebaiknya dipakai adalah...',
    options: [
      'Sandal jepit yang longgar dan licin',
      'Sepatu olahraga yang pas dan bertali rapi',
      'Sepatu pesta berhak tinggi yang mengilap',
      'Berlari tanpa alas kaki di lapangan berkerikil'
    ],
    correctIndex: 1,
    explanation: 'Sepatu olahraga melindungi kaki dari cedera, tidak mudah terpeleset, dan membuat gerakan lebih nyaman dan aman.',
    tip: 'Pesan Disiplin: Berpakaian olahraga lengkap membuatmu siap bergerak aktif dengan aman.'
  },
  {
    id: 'pjok-4',
    subject: 'PJOK',
    value: 'Sportif',
    icon: '🏃',
    question: 'Dalam lomba lari estafet, kamu berlari berdampingan dengan teman dari regu lawan. Sikap sportif yang harus dijaga adalah...',
    options: [
      'Mendorong bahu lawan agar kecepatan berkurang',
      'Berpindah jalur untuk menghalangi jalan lawan',
      'Tetap berlari jujur di jalur sendiri hingga garis finis',
      'Melempar tongkat estafet ke depan agar cepat sampai'
    ],
    correctIndex: 2,
    explanation: 'Berlari di jalur sendiri tanpa mengganggu lawan menunjukkan permainan jujur (fair play) dan melindungi keselamatan semua pelari.',
    tip: 'Pesan Sportif: Menang dengan cara bersih akan membuatmu dan timmu benar-benar bangga.'
  },
  {
    id: 'pjok-5',
    subject: 'PJOK',
    value: 'Sportif',
    icon: '🟨',
    question: 'Saat bermain kasti, wasit memutuskan bahwa pukulan timmu tidak sah. Reaksi sportif yang tepat adalah...',
    options: [
      'Menerima keputusan wasit dengan tenang dan melanjutkan bermain',
      'Berteriak memprotes keras sampai permainan terhenti',
      'Melempar kayu pemukul ke tanah karena kesal',
      'Mengajak semua anggota tim mogok bermain'
    ],
    correctIndex: 0,
    explanation: 'Menghormati keputusan wasit menjaga jalannya pertandingan tetap kondusif dan mengajarkan pengendalian emosi.',
    tip: 'Pesan Sportif: Pemain yang sportif mampu menahan emosi dan menghormati keputusan wasit.'
  },
  {
    id: 'pjok-6',
    subject: 'PJOK',
    value: 'Sportif',
    icon: '⚽',
    question: 'Setelah pertandingan sepak bola antar kelas selesai, kebiasaan baik yang menunjukkan sikap sportif antar kedua tim adalah...',
    options: [
      'Langsung pulang tanpa menyapa tim lawan',
      'Berjabat tangan dengan ramah dan saling memberi semangat',
      'Menyoraki tim yang kalah sambil tertawa keras',
      'Menyembunyikan bola agar lawan tidak bisa latihan lagi'
    ],
    correctIndex: 1,
    explanation: 'Berjabat tangan sebelum dan sesudah bertanding menumbuhkan rasa saling menghargai dan mempererat persahabatan.',
    tip: 'Pesan Sportif: Lawan di lapangan adalah teman di luar lapangan.'
  },
  {
    id: 'pjok-7',
    subject: 'PJOK',
    value: 'Kerja Sama',
    icon: '🪢',
    question: 'Agar tim bisa kuat saat permainan tarik tambang, kunci kerja sama yang paling penting adalah...',
    options: [
      'Menarik tali sendiri-sendiri sesuka hati',
      'Berteriak saling menyalahkan ketika tali bergerak',
      'Menarik tali secara serempak mengikuti aba-aba ketua tim',
      'Melepas tali diam-diam saat merasa tangan mulai pegal'
    ],
    correctIndex: 2,
    explanation: 'Irama tarikan yang serempak dan mengikuti satu aba-aba menghasilkan tenaga tim yang jauh lebih besar.',
    tip: 'Pesan Kerja Sama: Kompak dalam satu irama membuat tim menjadi lebih kuat!'
  },
  {
    id: 'pjok-8',
    subject: 'PJOK',
    value: 'Kerja Sama',
    icon: '🥅',
    question: 'Saat bermain sepak bola beregu, kamu sedang dikepung dua lawan sedangkan temanmu berdiri bebas dekat gawang. Apa yang sebaiknya kamu lakukan?',
    options: [
      'Terus menggiring bola sendirian agar terlihat hebat',
      'Mengoper bola kepada teman yang posisinya lebih terbuka',
      'Menendang bola jauh keluar lapangan supaya aman',
      'Berhenti di tengah lapangan dan menunggu lawan pergi'
    ],
    correctIndex: 1,
    explanation: 'Mengoper bola kepada teman yang bebas adalah contoh kerja sama tim yang tidak egois demi keberhasilan bersama.',
    tip: 'Pesan Kerja Sama: Keberhasilan tim lebih penting daripada tampil hebat sendirian.'
  },
  {
    id: 'pjok-9',
    subject: 'PJOK',
    value: 'Kerja Sama',
    icon: '🛡️',
    question: 'Dalam permainan tradisional gobak sodor atau bentengan, hal yang membuat tim penjaga sulit ditembus adalah...',
    options: [
      'Semua penjaga berkumpul di satu sudut yang sama',
      'Tidak mau berbicara dengan anggota satu tim',
      'Saling berkomunikasi dan berbagi posisi menjaga jalur',
      'Menjaga garis sambil bermain sendiri tanpa memperhatikan teman'
    ],
    correctIndex: 2,
    explanation: 'Komunikasi yang baik dan pembagian posisi yang rapi membantu tim bekerja efektif dalam permainan tradisional beregu.',
    tip: 'Pesan Kerja Sama: Saling memberi info dan percaya kepada teman kunci kemenangan regu.'
  },
  {
    id: 'pjok-10',
    subject: 'PJOK',
    value: 'Kerja Sama',
    icon: '💪',
    question: 'Teman satu regumu sedikit tertinggal saat giliran berlari dalam lomba estafet. Sikap kerja sama yang paling tepat adalah...',
    options: [
      'Memarahinya karena dianggap membuat regu kalah',
      'Menyemangatinya dengan tepuk tangan dan tetap siap menerima tongkat',
      'Pergi duduk di pinggir lapangan dan tidak mau melanjutkan',
      'Menertawakan cara berlarinya bersama penonton'
    ],
    correctIndex: 1,
    explanation: 'Memberi semangat saat teman kesulitan menumbuhkan rasa percaya diri dan memperkuat kekompakan tim.',
    tip: 'Pesan Kerja Sama: Saat satu teman kesulitan, seluruh tim saling menguatkan.'
  }
];
