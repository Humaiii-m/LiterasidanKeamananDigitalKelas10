import {
  SecurityScenario,
  ConsequenceScenario,
  CollaborateScenario,
  QuizQuestion,
  Badge,
} from '../types';

export const BADGES: Badge[] = [
  {
    id: 'badge_starter',
    title: 'Digital Scout',
    description: 'Menyelesaikan video pengantar & memahami dampak satu klik di dunia maya.',
    icon: 'Compass',
    earnedAtStep: 'video_intro',
  },
  {
    id: 'badge_literacy',
    title: 'Smart Navigator',
    description: 'Menguasai 4 pilar literasi digital: Mengakses, Memahami, Melindungi, Berinteraksi.',
    icon: 'Lightbulb',
    earnedAtStep: 'explore',
  },
  {
    id: 'badge_guardian',
    title: 'Cyber Guardian',
    description: 'Mencapai skor keamanan tinggi dalam game simulasi Aman atau Bahaya.',
    icon: 'ShieldCheck',
    earnedAtStep: 'protect',
  },
  {
    id: 'badge_respect',
    title: 'Empathetic Netizen',
    description: 'Menganalisis dampak tindakan digital dan memilih etika positif.',
    icon: 'HeartHandshake',
    earnedAtStep: 'respect',
  },
  {
    id: 'badge_collab',
    title: 'Team Catalyst',
    description: 'Menguasai etika dan teknik kolaborasi digital dalam Project Class 10.',
    icon: 'Users',
    earnedAtStep: 'collaborate',
  },
  {
    id: 'badge_master',
    title: 'Certified Digital Citizen',
    description: 'Menyelesaikan kuis tantangan dan mendeklarasikan janji warga digital.',
    icon: 'Award',
    earnedAtStep: 'reflect',
  },
];

export const EXPLORE_PILLARS = [
  {
    id: 'mengakses',
    title: '1. MENGAKSES',
    tagline: 'Mencari & Memilih Informasi Kredibel',
    icon: 'Search',
    color: 'from-blue-500/20 to-cyan-500/20 border-blue-500/30 text-blue-400',
    summary: 'Mampu mencari, menemukan, dan memilih sumber informasi digital secara kritis dan efisien.',
    details: [
      'Gunakan kata kunci spesifik dan operator pencarian (misal: "site:.go.id" atau "filetype:pdf").',
      'Hindari hanya mengandalkan hasil pencarian teratas tanpa memeriksa kredibilitas situs.',
      'Kenali perbedaan antara informasi fakta, opini, dan sponsor berbayar (iklan terselubung).',
    ],
    proTip: 'Cek "About Us" dan redaksi sebuah situs web sebelum mempercayai laporannya.',
  },
  {
    id: 'memahami',
    title: '2. MEMAHAMI',
    tagline: 'Membedakan Fakta vs Informasi Menyesatkan',
    icon: 'Brain',
    color: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-400',
    summary: 'Mampu mengolah informasi dan membedakan antara fakta objektif, disinformasi, dan hoaks.',
    details: [
      'Periksa tanggal publikasi berita (banyak hoaks adalah berita lama yang diputar ulang).',
      'Waspadai judul provokatif atau berlebihan (clickbait) yang memancing emosi berlebihan.',
      'Lakukan reverse image search untuk memverifikasi keaslian foto dan tangkapan layar.',
    ],
    proTip: 'Jika sebuah informasi memicu rasa takut atau marah yang luar biasa, berhentilah sejenak dan verifikasi.',
  },
  {
    id: 'melindungi',
    title: '3. MELINDUNGI',
    tagline: 'Menjaga Privasi, Akun & Perangkat',
    icon: 'Shield',
    color: 'from-amber-500/20 to-orange-500/20 border-amber-500/30 text-amber-400',
    summary: 'Mampu mengamankan data pribadi, kata sandi, hak privasi, dan perangkat dari ancaman siber.',
    details: [
      'Jangan pernah membagikan kode OTP, PIN, atau kata sandi ke siapa pun termasuk teman dekat.',
      'Aktifkan Autentikasi Dua Faktor (2FA) di semua akun media sosial dan email.',
      'Pahami jenis data pribadi sensitif (NIK, NISN, nomor HP pribadi, alamat rumah, tanggal lahir).',
    ],
    proTip: 'Password yang kuat minimal 12 karakter kombinasi huruf besar, kecil, angka, dan simbol unik.',
  },
  {
    id: 'berinteraksi',
    title: '4. BERINTERAKSI',
    tagline: 'Berkomunikasi & Berkolaborasi Bijak',
    icon: 'MessageSquareShare',
    color: 'from-purple-500/20 to-indigo-500/20 border-purple-500/30 text-purple-400',
    summary: 'Mampu berkomunikasi dengan sopan, menghargai sesama, dan berkolaborasi secara produktif.',
    details: [
      'Terapkan netiket (etika berinternet): gunakan bahasa yang santun dan perhatikan nada pesan.',
      'Hindari menyebarkan screenshot percakapan pribadi tanpa izin pemiliknya.',
      'Hargai hak cipta dan karya orang lain dengan selalu mencantumkan sumber rujukan.',
    ],
    proTip: 'Ingat prinsip "T.H.I.N.K": Is it True? Helpful? Inspiring? Necessary? Kind?',
  },
];

export const EXPLORE_SCENARIO = {
  situation:
    'Kamu mendapatkan pesan berantai di grup WhatsApp kelas dengan judul heboh: "MULAI BESOK! Seluruh HP siswa akan disita dan diperiksa isi chatnya oleh dinas secara mendadak!". Banyak teman sekelas mulai panik.',
  options: [
    {
      id: 'A',
      text: 'Langsung forward pesan tersebut ke grup ekstrakurikuler dan keluarga agar mereka tahu.',
      isCorrect: false,
      feedback:
        'Salah! Mem-forward pesan tanpa verifikasi hanya memperluas kepanikan dan menjadikanmu penyebar hoaks.',
    },
    {
      id: 'B',
      text: 'Cukup baca judulnya saja dan langsung membalas dengan emotikon panik.',
      isCorrect: false,
      feedback:
        'Kurang tepat! Hanya membaca judul tanpa memeriksa isi dan sumbernya membuatmu mudah terjebak informasi sesat.',
    },
    {
      id: 'C',
      text: 'Cek sumber resmi sekolah/dinas, telusuri fakta di situs resmi, dan bandingkan dengan media kredibel.',
      isCorrect: true,
      feedback:
        'Tepat sekali! Sikap kritis warga digital yang cerdas adalah menahan diri (Stop), memeriksa sumber (Check), dan memverifikasi fakta sebelum bereaksi.',
    },
    {
      id: 'D',
      text: 'Menanyakan di status WhatsApp apakah beritanya benar atau bohong.',
      isCorrect: false,
      feedback:
        'Kurang tepat! Bertanya di status publik justru bisa menimbulkan persepsi bahwa kabar burung tersebut nyata.',
    },
  ],
};

export const SECURITY_TOPICS = [
  {
    title: 'Password yang Kuat',
    desc: 'Gunakan kombinasi minimal 12 karakter acak (huruf besar/kecil, angka, simbol). Jangan gunakan tanggal lahir atau nama hewan peliharaan.',
    icon: 'KeyRound',
  },
  {
    title: 'OTP & Autentikasi 2 Langkah (2FA)',
    desc: 'OTP (One-Time Password) adalah kunci rahasia sekali pakai. Jangan pernah membagikan OTP kepada siapa pun, termasuk pihak yang mengaku petugas resmi.',
    icon: 'SmartphoneNfc',
  },
  {
    title: 'Waspada Phishing',
    desc: 'Phishing adalah upaya penipuan dengan memancing korban mengklik tautan palsu yang menyerupai situs login resmi atau pengumuman hadiah palsu.',
    icon: 'FishSymbol',
  },
  {
    title: 'Perlindungan Data Pribadi',
    desc: 'Lindungi NIK, NISN, foto KTP/kartu pelajar, nomor rekening, dan alamat rumah. Jangan upload foto dokumen identitas di media sosial.',
    icon: 'Fingerprint',
  },
  {
    title: 'Pengaturan Privasi Akun',
    desc: 'Atur akun media sosial menjadi private jika perlu, batasi siapa yang dapat melihat cerita/postingan, dan tinjau izin aplikasi secara berkala.',
    icon: 'Lock',
  },
  {
    title: 'Jejak Digital (Digital Footprint)',
    desc: 'Semua unggahan, komentar, dan pencarian meninggalkan rekam jejak yang sulit dihapus sepenuhnya. Jejak ini bisa memengaruhi masa depanmu.',
    icon: 'Footprints',
  },
  {
    title: 'Social Engineering',
    desc: 'Manipulasi psikologis (memanfaatkan rasa panik, terburu-buru, atau rasa ingin tahu) agar korban menyerahkan data sensitif secara sukarela.',
    icon: 'UsersRound',
  },
];

export const SECURITY_GAME_SCENARIOS: SecurityScenario[] = [
  {
    id: 1,
    title: 'Password Akun Tugas Kelompok',
    contextTag: 'Kredensial & Akun',
    iconName: 'Lock',
    situation:
      'Teman sekelompokmu meminta username dan password akun Canva pribadimu lewat WhatsApp dengan alasan ingin membantu mendesain slide tugas.',
    options: [
      {
        id: 'A',
        text: 'Langsung berikan password karena dia teman dekat dan satu kelompok tugas.',
        isSafe: false,
        feedback:
          'BAHAYA! Memberikan password utama membuka risiko kebocoran akun pribadi, data email terhubung, hingga perubahan kata sandi tanpa sepengetahuanmu.',
        riskAnalysis:
          'Password akun tidak boleh dibagikan kepada siapa pun. Satu password sering kali digunakan untuk banyak layanan terkait.',
      },
      {
        id: 'B',
        text: 'Berikan password tetapi minta dia berjanji untuk segera logout setelah selesai.',
        isSafe: false,
        feedback:
          'BAHAYA! Janji verbal tidak menjamin keamanan. Sesi login bisa tersimpan di perangkatnya, tersimpan di riwayat browser, atau diakses pihak lain.',
        riskAnalysis:
          'Perangkat teman mungkin tidak memiliki kunci layar atau memiliki ekstensi berbahaya yang mencatat ketikan (keylogger).',
      },
      {
        id: 'C',
        text: 'Jangan berikan password. Gunakan fitur kolaborasi (Share / Bagikan Proyek) via link atau email teman sebagai Editor.',
        isSafe: true,
        feedback:
          'AMAN & TEPAT! Aplikasi modern menyediakan fitur berbagi proyek (collaboration link) sehingga tidak ada alasan membagikan kata sandi akun.',
        riskAnalysis:
          'Praktik terbaik: Selalu manfaatkan sistem izin bawaan (Invite as Editor/Viewer) tanpa membagikan kredensial login akun.',
      },
    ],
  },
  {
    id: 2,
    title: 'Pesan Hadiah & Tautan Mencurigakan',
    contextTag: 'Phishing & OTP',
    iconName: 'Gift',
    situation:
      'Kamu menerima SMS/DM: "SELAMAT! Kamu memenangkan beasiswa gadget Rp 5.000.000. Segera klik https://bit.ly/beasiswa-kuota-hadiah99 dan masukkan kode OTP yang kami kirimkan."',
    options: [
      {
        id: 'A',
        text: 'Segera klik tautan dan masukkan kode OTP agar hadiah tidak hangus diambil orang lain.',
        isSafe: false,
        feedback:
          'SANGAT BAHAYA! Ini adalah modus klasik phishing dan pengambilalihan akun (social engineering) dengan memanfaatkan rasa terburu-buru.',
        riskAnalysis:
          'Memasukkan kode OTP pada form palsu akan membuat penipu bisa login dan membajak akun WhatsApp, Telegram, atau e-wallet milikmu.',
      },
      {
        id: 'B',
        text: 'Klik tautan untuk memeriksa apakah situs tersebut terlihat asli atau tidak, tetapi jangan isi OTP.',
        isSafe: false,
        feedback:
          'BERBAHAYA! Tautan mencurigakan dapat mengeksekusi skrip malware, mengunduh spyware, atau melacak IP dan perangkatmu.',
        riskAnalysis:
          'Mengklik link yang dipendekkan (shortlink) dari orang tak dikenal berisiko terkena drive-by download atau eksploitasi browser.',
      },
      {
        id: 'C',
        text: 'Abaikan dan blokir nomor tersebut. Jangan pernah membagikan kode OTP atau mengklik shortlink dari nomor tak dikenal.',
        isSafe: true,
        feedback:
          'AMAN & CERDAS! Tidak ada lembaga resmi yang meminta kode OTP rahasia melalui link SMS atau pesan instan.',
        riskAnalysis:
          'Prinsip emas: OTP bersifat pribadi dan hanya dikirim oleh sistem saat kamu sendiri yang melakukan inisiasi transaksi.',
      },
    ],
  },
  {
    id: 3,
    title: 'Foto Kartu Pelajar & Seragam Lengkap',
    contextTag: 'Privasi Data Pribadi',
    iconName: 'IdCard',
    situation:
      'Kamu merasa senang diterima di sekolah impian dan ingin membagikan foto kartu pelajar baru ke Instagram Story publik. Di kartu tersebut tertulis jelas Nama Lengkap, NISN, NIK, Tanggal Lahir, dan Alamat Rumah.',
    options: [
      {
        id: 'A',
        text: 'Unggah langsung agar semua teman dan pengikut tahu kamu bangga bersekolah di situ.',
        isSafe: false,
        feedback:
          'BAHAYA! Data seperti NIK, NISN, dan alamat rumah adalah data pribadi sensitif yang dapat digunakan pelaku kejahatan untuk pencurian identitas.',
        riskAnalysis:
          'Data NIK dan tanggal lahir sering digunakan oleh sindikat kejahatan siber untuk verifikasi pinjaman ilegal, rekayasa sosial, atau penipuan keluarga.',
      },
      {
        id: 'B',
        text: 'Sensor/tutup bagian NIK, NISN, tanggal lahir, dan alamat rumah dengan stiker tebal sebelum mengunggahnya.',
        isSafe: true,
        feedback:
          'AMAN! Merayakan momen boleh saja, asalkan seluruh data sensitif (PII - Personally Identifiable Information) sudah disensor total.',
        riskAnalysis:
          'Membiasakan diri menyaring data privasi sebelum posting adalah bukti kematangan digital seorang siswa.',
      },
      {
        id: 'C',
        text: 'Unggah saja ke Close Friends karena teman dekat pasti bisa dipercaya 100%.',
        isSafe: false,
        feedback:
          'MASIH BERISIKO! Teman dalam Close Friends bisa saja melakukan tangkapan layar (screenshot) dan menyebarkannya ke pihak lain tanpa sepengetahuanmu.',
        riskAnalysis:
          'Begitu foto terunggah di internet, kontrol atas foto tersebut sudah berkurang drastis.',
      },
    ],
  },
  {
    id: 4,
    title: 'Koneksi Wi-Fi Gratis di Kafe / Tempat Publik',
    contextTag: 'Keamanan Jaringan',
    iconName: 'Wifi',
    situation:
      'Saat nongkrong di kafe, kamu terhubung ke Wi-Fi terbuka tanpa kata sandi bernama "FREE_CAFE_HIGHSPEED". Kamu ingin melakukan transaksi transfer e-wallet dan belanja online.',
    options: [
      {
        id: 'A',
        text: 'Langsung buka aplikasi perbankan/e-wallet dan lakukan transaksi karena koneksinya cepat.',
        isSafe: false,
        feedback:
          'BAHAYA TINGGI! Wi-Fi publik tanpa proteksi rentan terhadap serangan Man-in-the-Middle (MitM) dan Wi-Fi palsu (Rogue Hotspot / Evil Twin).',
        riskAnalysis:
          'Hacker di jaringan yang sama dapat mengendus paket data transaksi, cookie sesi, atau mengalihkanmu ke halaman pembayaran palsu.',
      },
      {
        id: 'B',
        text: 'Gunakan paket data seluler pribadi atau gunakan VPN resmi terpercaya saat melakukan transaksi keuangan penting.',
        isSafe: true,
        feedback:
          'AMAN! Jaringan data seluler pribadi jauh lebih aman dan terenkripsi untuk aktivitas keuangan dan perbankan.',
        riskAnalysis:
          'Hindari aktivitas sensitif (login email utama, transaksi uang) saat tersambung ke jaringan Wi-Fi umum tanpa proteksi VPN.',
      },
      {
        id: 'C',
        text: 'Cukup gunakan mode browser incognito/penyamaran lalu lakukan transaksi seperti biasa.',
        isSafe: false,
        feedback:
          'SALAH KAPRAH! Mode incognito hanya tidak menyimpan riwayat di perangkatmu, TETAPI lalu lintas datamu tetap terbaca oleh penyusup di jaringan Wi-Fi publik.',
        riskAnalysis:
          'Incognito bukan pelindung dari intersepsi data jaringan publik.',
      },
    ],
  },
  {
    id: 5,
    title: 'Download File Mod APK / Cheat Game',
    contextTag: 'Malware & Keamanan Perangkat',
    iconName: 'FileCode2',
    situation:
      'Seorang teman di Discord mengirim link: "Cheat_Diamond_Gratis_Unlimited.apk" atau file ".exe" dan menyuruhmu mematikan antivirus HP/laptop agar bisa terinstal.',
    options: [
      {
        id: 'A',
        text: 'Matikan antivirus dan instal aplikasinya karena tergiur item gratis di game.',
        isSafe: false,
        feedback:
          'BAHAYA EKSTREM! Perintah mematikan antivirus adalah indikasi kuat bahwa file tersebut berisi Trojan, Ransomware, atau Spyware berbahaya.',
        riskAnalysis:
          'Malware ini dapat merekam seluruh ketikan password, mengakses kamera, mikrofon, hingga mengunci file laptopmu.',
      },
      {
        id: 'B',
        text: 'Tolak tawaran tersebut, jangan unduh, dan ingatkan teman bahwa file mod tidak resmi dari sumber asing sangat berbahaya.',
        isSafe: true,
        feedback:
          'AMAN & BIJAK! Hanya unduh aplikasi dari toko resmi (Play Store, App Store, situs resmi vendor). Tidak ada jalan pintas gratis tanpa risiko.',
        riskAnalysis:
          'Perangkat yang bersih menjaga akun keluarga dan data sekolah tetap aman dari ancaman kejahatan siber.',
      },
      {
        id: 'C',
        text: 'Coba instal di laptop sekolah saja agar HP pribadi tidak rusak.',
        isSafe: false,
        feedback:
          'SANGAT SALAH & TIDAK BERTANGGUNG JAWAB! Menginfeksi perangkat sekolah melanggar etika dan aturan lab komputer, serta membahayakan jaringan sekolah.',
        riskAnalysis:
          'Sebagai warga digital yang bertanggung jawab, kita harus menjaga fasilitas bersama.',
      },
    ],
  },
  {
    id: 6,
    title: 'Pamer Tiket Perjalanan / Boarding Pass',
    contextTag: 'Privasi & Barcode',
    iconName: 'Ticket',
    situation:
      'Kamu akan pergi studi tur ke luar kota. Karena gembira, kamu memotret tiket kereta/pesawat dengan barcode dan Passenger Name Record (PNR) terlihat jelas untuk dijadikan status WhatsApp.',
    options: [
      {
        id: 'A',
        text: 'Unggah foto tiket utuh agar teman-teman tahu jadwal keberangkatanmu secara detail.',
        isSafe: false,
        feedback:
          'BAHAYA! Barcode dan kode booking (PNR) pada tiket memuat informasi nomor identitas, tanggal lahir, kontak, bahkan tiketmu bisa dibatalkan orang jahat.',
        riskAnalysis:
          'Siapa pun yang membaca barcode atau memasukkan kode PNR di web maskapai bisa mengubah kursi, mengakses paspor/NIK, atau membatalkan perjalananmu.',
      },
      {
        id: 'B',
        text: 'Tutup rapat kode booking, barcode, QR code, nomor identitas, dan nama lengkap sebelum diunggah, atau cukup foto pemandangan stasiun.',
        isSafe: true,
        feedback:
          'AMAN! Menutup seluruh barcode dan kode reservasi mencegah penyalahgunaan data perjalanan oleh orang tak bertanggung jawab.',
        riskAnalysis:
          'Data pada QR code tiket sangat mudah diekstrak menggunakan aplikasi pembaca barcode gratis.',
      },
      {
        id: 'C',
        text: 'Hapus unggahan setelah 10 menit agar tidak sempat dilihat orang lain.',
        isSafe: false,
        feedback:
          'TETAP BERISIKO! Dalam 1 menit saja, foto bisa langsung di-screenshot atau tersimpan di cache server pihak ketiga.',
        riskAnalysis:
          'Di internet, beberapa detik sudah cukup bagi orang lain untuk mengunduh fotomu.',
      },
    ],
  },
  {
    id: 7,
    title: 'Chat Mengatasnamakan Guru / Panitia Lomba',
    contextTag: 'Social Engineering',
    iconName: 'UserCheck',
    situation:
      'Kamu menerima pesan WhatsApp dari nomor asing berfoto profil Wakil Kepala Sekolah: "Selamat kamu terpilih seleksi olimpiade nasional. Tolong kirim kode verifikasi 6 digit yang baru saja masuk ke SMS kamu sekarang juga!".',
    options: [
      {
        id: 'A',
        text: 'Langsung kirim kodenya karena takut dimarahi guru jika terlambat merespons.',
        isSafe: false,
        feedback:
          'BAHAYA! Pelaku memanfaatkan teknik Social Engineering dengan meniru figur otoritas (guru/kepala sekolah) untuk mencuri akunmu.',
        riskAnalysis:
          'Guru dan pihak sekolah resmi tidak akan pernah meminta kode verifikasi SMS pribadi siswa.',
      },
      {
        id: 'B',
        text: 'Konfirmasi langsung ke guru yang bersangkutan di sekolah atau tanyakan ke wali kelas melalui kontak resmi sebelum mengambil tindakan.',
        isSafe: true,
        feedback:
          'AMAN & KRITIS! Selalu lakukan verifikasi dua arah (cross-check) jika ada pihak yang meminta data mencurigakan atas nama sekolah.',
        riskAnalysis:
          'Warga digital cerdas tidak mudah panik dan selalu memverifikasi identitas pengirim.',
      },
      {
        id: 'C',
        text: 'Kirimkan kode palsu acak agar pelaku bingung.',
        isSafe: false,
        feedback:
          'KURANG EFEKTIF! Meladeni penipu bisa membuat nomor ponselmu ditandai aktif oleh sindikat dan terus ditargetkan spam.',
        riskAnalysis:
          'Langkah terbaik adalah melaporkan nomor tersebut, memblokirnya, dan melapor ke pihak sekolah.',
      },
    ],
  },
  {
    id: 8,
    title: 'Flashdisk Asing Tertinggal di Lab Komputer',
    contextTag: 'Keamanan Fisik & Malware',
    iconName: 'Usb',
    situation:
      'Saat jam istirahat di lab komputer sekolah, kamu menemukan sebuah Flashdisk USB tanpa label tergeletak di atas meja dengan tulisan stiker spidol: "BOCORAN_SOAL_UJIAN_2026".',
    options: [
      {
        id: 'A',
        text: 'Langsung colokkan Flashdisk ke komputer lab atau laptop pribadimu karena penasaran ingin melihat isinya.',
        isSafe: false,
        feedback:
          'BAHAYA! Ini adalah taktik "USB Drop Attack" (Baiting) yang sengaja memanfaatkan rasa penasaran manusia untuk menyebarkan worm atau ransomware.',
        riskAnalysis:
          'Flashdisk tersebut bisa diprogram (seperti BadUSB) untuk langsung mengeksekusi script otomatis yang merusak sistem komputer lab.',
      },
      {
        id: 'B',
        text: 'Bawa pulang flashdisk untuk diformat agar bisa kamu pakai sendiri tanpa memeriksanya.',
        isSafe: false,
        feedback:
          'BERBAHAYA! Menancapkan ke laptop rumah tetap berpotensi menyebarkan virus otomatis sebelum sempat diformat.',
        riskAnalysis:
          'Penyusup sering menargetkan komputer rumah yang proteksinya lebih rendah.',
      },
      {
        id: 'C',
        text: 'Jangan colokkan ke komputer mana pun. Serahkan flashdisk tersebut ke guru pengelola lab komputer atau petugas sekolah.',
        isSafe: true,
        feedback:
          'AMAN & PROFESIONAL! Menyerahkan perangkat temuan ke guru/laboran adalah prosedur keamanan paling bertanggung jawab.',
        riskAnalysis:
          'Mencegah infeksi malware pada jaringan sekolah adalah kontribusi nyata bagi keamanan digital bersama.',
      },
    ],
  },
];

export const RESPECT_SCENARIOS: ConsequenceScenario[] = [
  {
    id: 1,
    title: 'Foto Memalukan Teman di Kelas',
    tag: 'Privasi & Izin',
    situation:
      'Saat jam istirahat, kamu memotret teman sebangkumu yang sedang tertidur dengan posisi lucu dan mulut terbuka. Kamu ingin menjadikannya meme di status media sosialmu.',
    options: [
      {
        id: 'post_direct',
        label: 'Langsung Posting Tanpa Izin',
        actionText: 'Unggah ke Instagram Story dengan caption lucu untuk candaan.',
        isRecommended: false,
        chain: {
          step1Action: 'Foto diunggah dan ditonton oleh ratusan teman sekolah.',
          step2Immediate: 'Foto disimpan dan di-repost ke grup chat angkatan lain.',
          step3SocialImpact: 'Temanmu merasa malu, tertekan, dan menjadi bahan ejekan di kantin sekolah.',
          step4LongTerm: 'Hubungan pertemanan rusak, hilangnya rasa percaya, dan jejak digital negatif tersimpan selamanya.',
        },
        takeaway: 'Candaan yang membuat orang lain tersakiti atau malu bukanlah lelucon, melainkan bentuk perundungan (cyberbullying).',
      },
      {
        id: 'ask_permission',
        label: 'Tanyakan Izin Terlebih Dahulu',
        actionText: 'Tunjukkan fotonya secara privat dan tanyakan apakah dia keberatan jika diunggah.',
        isRecommended: true,
        chain: {
          step1Action: 'Temanmu melihat foto tersebut dan kalian tertawa bersama secara privat.',
          step2Immediate: 'Temanmu meminta agar foto tersebut disimpan pribadi saja dan tidak disebar.',
          step3SocialImpact: 'Hak privasi dan kenyamanan teman tetap terlindungi seutuhnya.',
          step4LongTerm: 'Rasa saling percaya menguat, pertemanan harmonis, dan lingkungan digital tetap aman.',
        },
        takeaway: 'Meminta izin (consent) sebelum mengunggah foto orang lain adalah dasar utama etika digital.',
      },
    ],
  },
  {
    id: 2,
    title: 'Tangkapan Layar (Screenshot) Curhatan Pribadi',
    tag: 'Kepercayaan & Etika Chat',
    situation:
      'Seorang teman curhat lewat chat pribadi tentang masalah keluarganya yang sedang sulit. Beberapa saat kemudian, terjadi perselisihan kecil antara kamu dan dia.',
    options: [
      {
        id: 'leak_screenshot',
        label: 'Sebarkan Screenshot ke Grup Lain',
        actionText: 'Mengambil screenshot isi curhatannya lalu mengirimkannya ke grup teman lain untuk membuktikan kesalahan temanmu.',
        isRecommended: false,
        chain: {
          step1Action: 'Chat pribadi tersebar luas ke banyak orang di luar konteks aslinya.',
          step2Immediate: 'Orang-orang mulai menghakimi dan menyebarkan rumor bohong tentang keluarga temanmu.',
          step3SocialImpact: 'Temanmu mengalami trauma mental, rasa takut bersosialisasi, dan merasa dikhianati.',
          step4LongTerm: 'Kamu dicap sebagai orang yang tidak amanah (tidak bisa dipercaya) di lingkungan sekolah.',
        },
        takeaway: 'Pesan pribadi adalah amanah. Menyebarkan rahasia orang lain melanggar etika dan berpotensi melanggar hukum privasi.',
      },
      {
        id: 'keep_confidential',
        label: 'Jaga Kerahasiaan & Selesaikan Secara Langsung',
        actionText: 'Tetap jaga kerahasiaan isi curhatan dan selesaikan perselisihan secara dewasa lewat komunikasi langsung.',
        isRecommended: true,
        chain: {
          step1Action: 'Privasi masalah keluarga temanmu tetap terjaga dengan aman.',
          step2Immediate: 'Konflik kecil diselesaikan empat mata tanpa melibatkan pihak luar yang memperkeruh suasana.',
          step3SocialImpact: 'Tidak ada drama sekolah yang merugikan nama baik siapa pun.',
          step4LongTerm: 'Kamu membangun reputasi sebagai pribadi yang dewasa, berintegritas, dan dapat diandalkan.',
        },
        takeaway: 'Kedewasaan digital tercermin saat kita mampu memisahkan emosi pribadi dari kewajiban menjaga privasi orang lain.',
      },
    ],
  },
  {
    id: 3,
    title: 'Melihat Komentar Menghina di Akun Teman',
    tag: 'Cyberbullying & Upstander',
    situation:
      'Kamu melihat unggahan karya gambar teman sekelasmu di media sosial dibanjiri komentar kasar bernada meremehkan dan mengejek dari beberapa akun anonim.',
    options: [
      {
        id: 'join_or_ignore',
        label: 'Ikut Menertawakan atau Mendiamkan',
        actionText: 'Memberi likes pada komentar ejekan atau pura-pura tidak melihat karena takut menjadi sasaran baru.',
        isRecommended: false,
        chain: {
          step1Action: 'Pelaku cyberbullying merasa tindakannya didukung dan semakin menjadi-jadi.',
          step2Immediate: 'Korban merasa kesepian, terisolasi, dan kehilangan rasa percaya diri atas karyanya.',
          step3SocialImpact: 'Ruang digital kelas menjadi toxic, penuh rasa takut, dan tidak mendukung kreativitas.',
          step4LongTerm: 'Korban memutuskan berhenti berkarya dan menutup akun media sosialnya karena depresi.',
        },
        takeaway: 'Mendiamkan ketidakadilan sama saja dengan membiarkan perundungan terus terjadi.',
      },
      {
        id: 'be_upstander',
        label: 'Jadilah "Upstander" yang Mendukung',
        actionText: 'Tulis komentar apresiasi positif, beri semangat lewat chat pribadi, dan laporkan (report) komentar kasar tersebut.',
        isRecommended: true,
        chain: {
          step1Action: 'Komentar positif mengimbangi kebencian dan memberikan kekuatan moral bagi temanmu.',
          step2Immediate: 'Akun pelaku dilaporkan ke platform agar terkena sanksi/pembatasan.',
          step3SocialImpact: 'Korban merasa didukung dan tidak sendirian menghadapi serangan siber.',
          step4LongTerm: 'Tercipta budaya digital yang saling menguatkan, aman, dan ramah bagi semua siswa.',
        },
        takeaway: 'Upstander adalah orang yang berani mengambil tindakan positif untuk menghentikan perundungan di dunia maya.',
      },
    ],
  },
  {
    id: 4,
    title: 'Tugas Makalah & Plagiarisme Digital',
    tag: 'Integritas Akademik & Hak Cipta',
    situation:
      'Batas pengumpulan tugas esai sosiologi tinggal 3 jam lagi. Kamu menemukan artikel blog yang sangat cocok dengan topik tugasmu.',
    options: [
      {
        id: 'copy_paste_all',
        label: 'Copy-Paste Utuh Tanpa Sumber',
        actionText: 'Menyalin seluruh teks blog ke lembar dokumen dan hanya mengganti nama penulis dengan namamu.',
        isRecommended: false,
        chain: {
          step1Action: 'Tugas terkumpul cepat tetapi mengandung plagiarisme 100%.',
          step2Immediate: 'Guru mendeteksi kesamaan teks menggunakan software pemeriksa plagiasi.',
          step3SocialImpact: 'Mendapatkan nilai 0, teguran akademik, dan sanksi pengurangan poin karakter.',
          step4LongTerm: 'Kebiasaan curang terbawa hingga kuliah/dunia kerja yang berisiko tuntutan hukum hak cipta.',
        },
        takeaway: 'Plagiarisme adalah pencurian karya intelektual. Kemudahan copy-paste di internet bukan alasan melupakan kejujuran.',
      },
      {
        id: 'paraphrase_cite',
        label: 'Parafrase & Cantumkan Sumber Rujukan',
        actionText: 'Membaca ide artikel, menuliskan kembali dengan bahasamu sendiri (parafrase), dan menuliskan sitasi link sumber di daftar pustaka.',
        isRecommended: true,
        chain: {
          step1Action: 'Tugas diselesaikan dengan pemahaman nyata dan orisinalitas tinggi.',
          step2Immediate: 'Guru mengapresiasi kejujuran intelektual dan ketepatan daftar pustaka.',
          step3SocialImpact: 'Mendapatkan nilai baik yang diraih dengan usaha jujur dan pemahaman mendalam.',
          step4LongTerm: 'Terbiasa berpikir kritis, mampu menyusun riset ilmiah, dan menghormati hak cipta.',
        },
        takeaway: 'Menghargai karya orang lain dengan mencantumkan sumber adalah ciri utama akademisi dan warga digital bermartabat.',
      },
    ],
  },
];

export const COLLABORATE_SCENARIOS: CollaborateScenario[] = [
  {
    id: 1,
    title: 'Sumber Referensi Makalah Kelompok',
    involvedPerson: 'Alya (Pencari Informasi & Riset)',
    role: 'Peneliti Data Tim',
    situation:
      'Alya menemukan sebuah artikel riset yang sangat bagus di sebuah website jurnal. Apa yang sebaiknya dilakukan oleh tim sebelum memasukkannya ke presentasi kelompok?',
    chatSnippet:
      'Alya: "Guys, aku nemu artikel keren banget nih di web! Isinya pas banget sama subbab 2 kita. Mau langsung tak copy semua ke slide?"',
    options: [
      {
        id: 'A',
        text: 'Setuju dengan Alya, salin semua teks ke slide agar tugas cepat selesai tanpa repot.',
        isCorrect: false,
        feedback:
          'Kurang tepat! Menyalin utuh teks tanpa rangkuman membuat slide penuh teks (boring) dan berpotensi plagiarisme.',
      },
      {
        id: 'B',
        text: 'Kirimkan tautan sumber ke grup dokumen, diskusikan poin-poin intinya, dan tuliskan dengan bahasa sendiri disertai nama sumber.',
        isCorrect: true,
        feedback:
          'Sangat tepat! Dalam kolaborasi tim, berbagi link sumber dan menyarikan ide pokok bersama memastikan akurasi dan integritas tugas.',
      },
      {
        id: 'C',
        text: 'Minta Alya menghapus nama penulis aslinya agar kelompok kita dianggap yang pertama kali menemukan ide tersebut.',
        isCorrect: false,
        feedback:
          'Salah besar! Ini melanggar etika hak cipta dan dapat dikenai sanksi pelanggaran orisinalitas karya.',
      },
      {
        id: 'D',
        text: 'Abaikan temuan Alya dan buat teori sendiri tanpa referensi data.',
        isCorrect: false,
        feedback:
          'Kurang tepat! Kolaborasi yang baik menghargai kontribusi rekan satu tim dan memanfaatkan data yang valid.',
      },
    ],
  },
  {
    id: 2,
    title: 'Perubahan Desain Tanpa Diskusi',
    involvedPerson: 'Nadia (Penyusun Konten) & Fira (Desain)',
    role: 'Konflik Editing Dokumen',
    situation:
      'Fira sudah menghabiskan 3 jam mendesain tata letak slide presentasi. Namun tiba-tiba Nadia menghapus dan mengubah warna serta layout buatan Fira secara sepihak tanpa memberi tahu.',
    chatSnippet:
      'Fira: "Loh, kok slide 4 sampai 8 yang udah aku rapihin tadi siang tiba-tiba berubah semua formatnya? Siapa yang edit?"',
    options: [
      {
        id: 'A',
        text: 'Fira langsung meluapkan kekesalan di grup dengan kata-kata kasar dan keluar dari kelompok.',
        isCorrect: false,
        feedback:
          'Salah! Komunikasi yang emosional dan agresif hanya merusak suasana kerja tim dan tidak menyelesaikan tugas.',
      },
      {
        id: 'B',
        text: 'Fira langsung menghapus balik pekerjaan Nadia tanpa berbicara apa pun.',
        isCorrect: false,
        feedback:
          'Kurang baik! Saling menimpa file dokumen secara diam-diam menimbulkan perang dingin antar anggota tim.',
      },
      {
        id: 'C',
        text: 'Gunakan fitur Version History untuk membandingkan draf, lalu gunakan fitur Komentar dokumen untuk mendiskusikan alasan perubahan secara konstruktif.',
        isCorrect: true,
        feedback:
          'Luar biasa! Fitur Version History (Riwayat Versi) dan Komentar pada tools seperti Google Docs/Slides dirancang khusus untuk transparansi dan diskusi revisi.',
      },
      {
        id: 'D',
        text: 'Membiarkannya begitu saja meskipun slide menjadi berantakan karena malas berkonflik.',
        isCorrect: false,
        feedback:
          'Kurang tepat! Sikap pasif mengorbankan kualitas presentasi akhir kelompok.',
      },
    ],
  },
  {
    id: 3,
    title: 'Hak Akses Berbagi Dokumen Tugas',
    involvedPerson: 'Rani (Koordinator Kelompok)',
    role: 'Pengaturan Izin File (Permissions)',
    situation:
      'Rani ingin membagikan link Google Docs tugas kelompok ke grup WhatsApp kelas agar guru dan teman-teman dari kelompok lain bisa melihat contoh laporan kita.',
    chatSnippet:
      'Rani: "Teman-teman, link laporannya mau aku share ke grup kelas ya biar kelompok lain bisa baca. Pengaturan linknya gimana enaknya?"',
    options: [
      {
        id: 'A',
        text: 'Atur hak akses menjadi "Anyone with the link can EDIT" (Siapa saja yang memiliki link dapat mengedit).',
        isCorrect: false,
        feedback:
          'BERBAHAYA! Siapa pun di grup kelas bisa saja tidak sengaja atau sengaja menghapus atau mengubah isi laporan penting kelompokmu.',
      },
      {
        id: 'B',
        text: 'Atur hak akses menjadi "Anyone with the link can VIEW" (Pelihat saja) atau "COMMENTER", dan simpan akses EDIT hanya untuk anggota kelompok terdaftar.',
        isCorrect: true,
        feedback:
          'TEPAT & AMAN! Prinsip kolaborasi digital yang aman adalah memberikan hak akses sesuai kebutuhan (Principle of Least Privilege).',
      },
      {
        id: 'C',
        text: 'Jangan pernah membagikan file ke siapa pun sampai hari presentasi.',
        isCorrect: false,
        feedback:
          'Terlalu kaku. Berbagi akses dengan peran "Viewer" aman dan memfasilitasi peer-review yang membangun.',
      },
      {
        id: 'D',
        text: 'Kirimkan password akun Google milik Rani ke semua siswa sekelas.',
        isCorrect: false,
        feedback:
          'Sangat berbahaya! Password pribadi tidak boleh dibagikan.',
      },
    ],
  },
  {
    id: 4,
    title: 'Keterlambatan Anggota dan Transparansi Tugas',
    involvedPerson: 'Fira (Desainer Slide)',
    role: 'Manajemen Waktu & Komunikasi Proaktif',
    situation:
      'Fira mengalami kendala laptop rusak sehingga kemungkinan tidak bisa menyelesaikan slide tepat waktu pada batas H-1 sebelum presentasi.',
    chatSnippet:
      'Fira: "(Dalam hati) Aduh laptopku mati total... tapi aku malu bilang ke anak-anak, nanti mereka mikir aku malas."',
    options: [
      {
        id: 'A',
        text: 'Fira menghilang (ghosting) dari grup dan baru membalas chat setelah jam presentasi tiba.',
        isCorrect: false,
        feedback:
          'Sangat buruk! Menghilang tanpa kabar membuat seluruh kelompok panik dan gagal menampilkan tugas.',
      },
      {
        id: 'B',
        text: 'Fira segera mengabari kelompok seawal mungkin, menjelaskan kendala secara jujur, dan membagikan draf file yang sudah ada agar anggota lain bisa membantu melanjutkan.',
        isCorrect: true,
        feedback:
          'SANGAT BIJAK! Kolaborasi sejati dibangun di atas transparansi. Mengabari kendala lebih awal memungkinkan tim mencari solusi alternatif bersama-sama.',
      },
      {
        id: 'C',
        text: 'Menyalahkan anggota kelompok lain karena memberi tugas desain yang terlalu sulit.',
        isCorrect: false,
        feedback:
          'Kurang tepat! Sikap defensif tidak menyelesaikan masalah teknis.',
      },
      {
        id: 'D',
        text: 'Menyerah dan meminta kelompok mencoret namanya dari tugas.',
        isCorrect: false,
        feedback:
          'Kurang bertanggung jawab. Masalah teknis selalu bisa diselesaikan dengan kerja sama tim.',
      },
    ],
  },
  {
    id: 5,
    title: 'Memberikan Feedback atas Pekerjaan Teman',
    involvedPerson: 'Rani & Nadia',
    role: 'Kritik Konstruktif di Media Digital',
    situation:
      'Nadia baru saja mengunggah ringkasan materi di slide kelompok, namun terdapat beberapa typo dan kalimat yang sulit dipahami. Rani ingin memberi masukan.',
    chatSnippet:
      'Rani: "Bagian Nadia masih banyak yang salah ketik nih. Gimana cara ngomongnya ya biar nggak bikin dia tersinggung?"',
    options: [
      {
        id: 'A',
        text: 'Tulis di grup publik: "Tulisanmu jelek banget Nad, nggak niat kerja kelompok ya?".',
        isCorrect: false,
        feedback:
          'Kasar dan tidak produktif! Kritik yang menyerang pribadi akan memicu permusuhan dan menurunkan motivasi tim.',
      },
      {
        id: 'B',
        text: 'Gunakan fitur komentar saran (Suggestion Mode) di Google Docs dengan bahasa santun: "Keren infonya! Di paragraf ini ada sedikit typo, bagaimana jika kita ubah menjadi kalimat ini agar lebih jelas?".',
        isCorrect: true,
        feedback:
          'EXCELLENT! Inilah etika feedback profesional (Constructive Feedback): apresiasi usaha rekan, tunjukkan letak perbaikan secara spesifik, dan tawarkan solusi perbaikan.',
      },
      {
        id: 'C',
        text: 'Membicarakan kesalahan Nadia di belakangnya dengan anggota tim lain.',
        isCorrect: false,
        feedback:
          'Merusak iklim kerja tim dan menimbulkan rasa tidak percaya (distrust).',
      },
      {
        id: 'D',
        text: 'Mendiamkannya saja meskipun nanti nilai kelompok turun saat dinilai guru.',
        isCorrect: false,
        feedback:
          'Kurang baik! Anggota kelompok yang peduli saling membantu meningkatkan kualitas pekerjaan bersama.',
      },
    ],
  },
];

export const CHALLENGE_QUESTIONS: QuizQuestion[] = [
  // 4 Soal Literasi Digital
  {
    id: 1,
    category: 'literacy',
    type: 'multiple_choice',
    question:
      'Manakah di antara tindakan berikut yang mencerminkan pilar "MEMAHAMI" dalam literasi digital secara tepat?',
    options: [
      { id: 'A', text: 'Mengunggah video kegiatan sekolah setiap hari ke akun media sosial.', isCorrect: false },
      { id: 'B', text: 'Melakukan verifikasi fakta (fact-checking) dan memeriksa kredibilitas sumber berita sebelum membagikannya.', isCorrect: true },
      { id: 'C', text: 'Membeli perangkat gawai dengan spesifikasi prosesor terbaru.', isCorrect: false },
      { id: 'D', text: 'Mengunduh semua aplikasi populer yang sedang viral di internet.', isCorrect: false },
    ],
    explanation:
      'Pilar Memahami menekankan kemampuan berpikir kritis, membedakan fakta dan opini, serta menyaring informasi valid dari hoaks.',
  },
  {
    id: 2,
    category: 'literacy',
    type: 'scenario',
    question:
      'Kamu ingin mencari artikel jurnal resmi pemerintah Indonesia tentang kurikulum informatika SMA. Format pencarian manakah yang paling akurat?',
    options: [
      { id: 'A', text: 'kurikulum informatika sma blogspot', isCorrect: false },
      { id: 'B', text: '"kurikulum informatika SMA" site:.kemdikbud.go.id filetype:pdf', isCorrect: true },
      { id: 'C', text: 'info kurikulum terbaru tiktok viral', isCorrect: false },
      { id: 'D', text: 'download materi informatika bebas', isCorrect: false },
    ],
    explanation:
      'Penggunaan filter operator pencarian seperti tanda kutip, site:.go.id, dan filetype:pdf memastikan informasi yang didapat berasal dari domain resmi pemerintah dan format dokumen terverifikasi.',
  },
  {
    id: 3,
    category: 'literacy',
    type: 'true_false',
    question:
      'Benar atau Salah: "Jika sebuah informasi berita disebarkan oleh akun centang biru atau memiliki jutaan penonton di media sosial, maka informasi tersebut sudah pasti 100% fakta yang valid."',
    options: [
      { id: 'A', text: 'Benar', isCorrect: false },
      { id: 'B', text: 'Salah', isCorrect: true },
    ],
    explanation:
      'SALAH! Jumlah penonton yang banyak atau akun centang biru tidak menjamin kebenaran suatu klaim. Akun populer pun bisa menyebarkan disinformasi atau menjadi korban peretasan. Selalu verifikasi ke sumber otoritatif primer.',
  },
  {
    id: 4,
    category: 'literacy',
    type: 'multiple_choice',
    question:
      'Empat pilar utama literasi digital dalam kerangka digital citizenship mencakup:',
    options: [
      { id: 'A', text: 'Membeli, Menjual, Mengunduh, Menghapus', isCorrect: false },
      { id: 'B', text: 'Mengakses, Memahami, Melindungi, Berinteraksi', isCorrect: true },
      { id: 'C', text: 'Browsing, Gaming, Streaming, Chating', isCorrect: false },
      { id: 'D', text: 'Coding, Editing, Hacking, Designing', isCorrect: false },
    ],
    explanation:
      'Pilar literasi digital adalah Mengakses (Access), Memahami (Understand/Evaluate), Melindungi (Protect/Security), dan Berinteraksi (Interact/Collaborate).',
  },

  // 5 Soal Keamanan Digital
  {
    id: 5,
    category: 'security',
    type: 'multiple_choice',
    question:
      'Di antara kata sandi (password) berikut, manakah yang memiliki tingkat kekuatan paling tinggi dan aman dari serangan brute-force?',
    options: [
      { id: 'A', text: 'indonesia2026', isCorrect: false },
      { id: 'B', text: 'Rahasia12345', isCorrect: false },
      { id: 'C', text: 'Kucing_Melompat#982!Jkt', isCorrect: true },
      { id: 'D', text: 'qwertyuiop!@#', isCorrect: false },
    ],
    explanation:
      'Password yang kuat menggunakan metode passphrase (gabungan kata bermakna unik), panjang lebih dari 14 karakter, kombinasi huruf besar, kecil, angka, dan simbol khusus acak.',
  },
  {
    id: 6,
    category: 'security',
    type: 'scenario',
    question:
      'Kamu mendapatkan pesan WhatsApp: "Akun Instagram Anda terancam ditutup karena pelanggaran hak cipta. Klik tautan ini dalam 24 jam untuk verifikasi: instagram-security-verify99.xyz". Apa yang sedang terjadi?',
    options: [
      { id: 'A', text: 'Instagram sedang melakukan pembersihan akun secara resmi.', isCorrect: false },
      { id: 'B', text: 'Ini adalah serangan Phishing yang memanfaatkan rasa panik untuk mencuri kredensial login.', isCorrect: true },
      { id: 'C', text: 'Akunmu memang benar-benar terkena hack dan harus segera mengisi form tersebut.', isCorrect: false },
      { id: 'D', text: 'Pesan otomatis dari penyedia provider internet.', isCorrect: false },
    ],
    explanation:
      'Domain mencurigakan (.xyz bukan instagram.com) serta desakan batas waktu (urgency) adalah ciri khas serangan Phishing untuk mencuri kata sandi.',
  },
  {
    id: 7,
    category: 'security',
    type: 'multiple_choice',
    question:
      'Mengapa kita harus mengaktifkan Two-Factor Authentication (2FA) / Verifikasi 2 Langkah pada akun digital penting kita?',
    options: [
      { id: 'A', text: 'Agar kecepatan koneksi internet gawai meningkat dua kali lipat.', isCorrect: false },
      { id: 'B', text: 'Sebagai lapisan pertahanan tambahan; jika password bocor, peretas tetap tidak bisa masuk tanpa kode verifikasi fisik.', isCorrect: true },
      { id: 'C', text: 'Supaya akun kita bisa digunakan oleh dua orang secara bersamaan.', isCorrect: false },
      { id: 'D', text: 'Hanya sebagai syarat formalitas agar akun tidak terkena razia sekolah.', isCorrect: false },
    ],
    explanation:
      '2FA menambahkan lapisan keamanan kedua (misalnya aplikasi autentikator atau kunci keamanan) sehingga membentengi akun meski kata sandi diketahui orang lain.',
  },
  {
    id: 8,
    category: 'security',
    type: 'true_false',
    question:
      'Benar atau Salah: "Menghubungkan ponsel ke stasiun pengisian daya (charging station) USB umum yang tidak dikenal di terminal/bandara tidak memiliki risiko keamanan sama sekali."',
    options: [
      { id: 'A', text: 'Benar', isCorrect: false },
      { id: 'B', text: 'Salah', isCorrect: true },
    ],
    explanation:
      'SALAH! Ada risiko ancaman yang dinamakan "Juice Jacking", di mana kabel USB publik dimodifikasi untuk mentransfer data atau menyuntikkan malware ke gawai. Gunakan kepala charger adaptor listrik sendiri atau USB data blocker.',
  },
  {
    id: 9,
    category: 'security',
    type: 'scenario',
    question:
      'Manakah informasi di bawah ini yang PALING BERBAHAYA jika diunggah secara publik ke media sosial?',
    options: [
      { id: 'A', text: 'Foto buku novel fiksi favorit yang sedang dibaca di perpustakaan.', isCorrect: false },
      { id: 'B', text: 'Foto kartu keluarga, nomor NIK, dan tanggal lahir lengkap bersama foto rumah.', isCorrect: true },
      { id: 'C', text: 'Ulasan singkat mengenai film edukasi sains yang baru ditonton.', isCorrect: false },
      { id: 'D', text: 'Foto pemandangan matahari terbenam di halaman belakang sekolah.', isCorrect: false },
    ],
    explanation:
      'Data Identitas Kependudukan (NIK, KK, nama ibu kandung, tanggal lahir) adalah data sensitif level tinggi yang dapat disalahgunakan untuk pinjaman online ilegal dan pencurian identitas finansial.',
  },

  // 3 Soal Etika Digital
  {
    id: 10,
    category: 'ethics',
    type: 'multiple_choice',
    question:
      'Apa yang dimaksud dengan konsep "Jejak Digital" (Digital Footprint)?',
    options: [
      { id: 'A', text: 'Bekas sidik jari yang menempel di layar touchscreen smartphone.', isCorrect: false },
      { id: 'B', text: 'Rekam jejak seluruh aktivitas, data, unggahan, komentar, dan pencarian yang ditinggalkan seseorang di internet.', isCorrect: true },
      { id: 'C', text: 'Jumlah langkah kaki yang dihitung oleh aplikasi smart watch.', isCorrect: false },
      { id: 'D', text: 'Daftar aplikasi yang baru saja diunduh dari Play Store.', isCorrect: false },
    ],
    explanation:
      'Jejak digital mencakup jejak aktif (postingan, komentar) dan jejak pasif (log browsing, IP, metadata) yang bersifat permanen dan dapat ditelusuri di masa depan.',
  },
  {
    id: 11,
    category: 'ethics',
    type: 'scenario',
    question:
      'Di grup kelas, beberapa teman membuat stiker WhatsApp menggunakan wajah seorang siswa yang sedang menangis saat ulangan dan menjadikannya bahan lelucon. Tindakan ini termasuk dalam kategori:',
    options: [
      { id: 'A', text: 'Candaan wajar dan kreatif antar sesama siswa.', isCorrect: false },
      { id: 'B', text: 'Bentuk Cyberbullying dan pelanggaran privasi seseorang tanpa konsen.', isCorrect: true },
      { id: 'C', text: 'Strategi belajar kelompok yang efektif.', isCorrect: false },
      { id: 'D', text: 'Latihan seni desain grafis digital.', isCorrect: false },
    ],
    explanation:
      'Membuat dan menyebarkan konten memalukan seseorang tanpa persetujuan (consent) yang menyebabkan korban tertekan adalah bentuk perundungan siber (cyberbullying).',
  },
  {
    id: 12,
    category: 'ethics',
    type: 'multiple_choice',
    question:
      'Prinsip "T.H.I.N.K" sebelum membagikan sesuatu di media sosial merupakan singkatan dari:',
    options: [
      { id: 'A', text: 'True, Helpful, Inspiring, Necessary, Kind', isCorrect: true },
      { id: 'B', text: 'Total, Honest, Important, New, Known', isCorrect: false },
      { id: 'C', text: 'Talk, Hear, Inform, Note, Know', isCorrect: false },
      { id: 'D', text: 'Tech, Hard, Internet, Network, Key', isCorrect: false },
    ],
    explanation:
      'T.H.I.N.K adalah pedoman etika: Apakah benar? Apakah bermanfaat? Apakah menginspirasi? Apakah penting/perlu? Apakah santun/baik?',
  },

  // 3 Soal Kolaborasi Digital
  {
    id: 13,
    category: 'collaboration',
    type: 'multiple_choice',
    question:
      'Fitur apakah pada aplikasi kolaborasi dokumen daring (seperti Google Docs / Slides) yang berfungsi untuk melihat siapa saja yang telah mengedit dan memulihkan naskah sebelumnya jika terjadi kesalahan?',
    options: [
      { id: 'A', text: 'Spell Checker (Pemeriksa Ejaan)', isCorrect: false },
      { id: 'B', text: 'Version History (Riwayat Versi)', isCorrect: true },
      { id: 'C', text: 'Word Count (Penghitung Kata)', isCorrect: false },
      { id: 'D', text: 'Print Preview (Pratinjau Cetak)', isCorrect: false },
    ],
    explanation:
      'Version History memungkinkan seluruh anggota tim melihat timeline perubahan, mengetahui kontributor tiap kalimat, dan me-restore versi sebelumnya jika file rusak.',
  },
  {
    id: 14,
    category: 'collaboration',
    type: 'scenario',
    question:
      'Kelompokmu sedang menyusun slide presentasi. Kamu melihat ada grafik data yang posisinya menutupi teks penting buatan rekanmu. Sikap kolaboratif yang paling tepat adalah:',
    options: [
      { id: 'A', text: 'Langsung menghapus grafik tersebut tanpa memberi tahu rekan yang menaruhnya.', isCorrect: false },
      { id: 'B', text: 'Memberikan komentar pada slide atau menggunakan mode saran untuk mendiskusikan penataan tata letak yang lebih rapi bersama rekan terkait.', isCorrect: true },
      { id: 'C', text: 'Membatalkan keikutsertaan dalam tugas kelompok.', isCorrect: false },
      { id: 'D', text: 'Mengeluh di media sosial tentang rekan kelompok.', isCorrect: false },
    ],
    explanation:
      'Kolaborasi yang sehat mengutamakan komunikasi yang terbuka, menggunakan fitur komentar pada elemen yang ingin diperbaiki, dan mencari solusi visual bersama.',
  },
  {
    id: 15,
    category: 'collaboration',
    type: 'true_false',
    question:
      'Benar atau Salah: "Saat bekerja dalam tim digital, pembagian peran yang jelas (misal: peneliti materi, desainer, editor, presenter) dan persetujuan tenggat waktu bersama (internal deadline) adalah kunci utama keberhasilan kolaborasi."',
    options: [
      { id: 'A', text: 'Benar', isCorrect: true },
      { id: 'B', text: 'Salah', isCorrect: false },
    ],
    explanation:
      'BENAR! Kolaborasi digital yang efektif bukan hanya tentang software-nya, melainkan tentang pembagian peran kerja, manajemen waktu, dan saling akuntabilitas antar anggota tim.',
  },
];
