export type Lang = 'id' | 'en';

export type PhaseKey = 'menstrual' | 'follicular' | 'ovulation' | 'luteal';
export type PetKey = 'owl' | 'capybara' | 'cat' | 'dog';

export interface SiteContent {
  nav: {
    features: string;
    privacy: string;
    install: string;
    support: string;
    paletteLabel: string;
    modeToDark: string;
    modeToLight: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    downloadCta: string;
    downloadingNote: string;
    secondaryCta: string;
    metaAndroid: string;
    metaOffline: string;
    themePrompt: string;
    modeLight: string;
    modeDark: string;
  };
  phone: {
    todayTitle: string;
    todayDate: string;
    pauseLabel: string;
    logButton: string;
    loggedButton: string;
    cycleUsual: string;
    localBadge: string;
    petTapHint: string;
    switchPet: string;
    tabs: {
      today: string;
      calendar: string;
      insights: string;
      settings: string;
    };
    phases: Record<
      PhaseKey,
      {
        pill: string;
        dayLabel: string;
        sublabel: string;
        headline: string;
        rangeNote: string;
        rhythmTitle: string;
        rhythmBody: string;
        mochiMood: 'sleep' | 'idle' | 'calm';
      }
    >;
    petNames: Record<PetKey, string>;
    petWhispers: Record<PetKey, string[]>;
    checkIn: {
      title: string;
      subtitle: string;
      flowLabel: string;
      flows: string[];
      crampLabel: string;
      crampLevels: string[];
      moodLabel: string;
      moods: string[];
      save: string;
      savedToast: string;
      dragHint: string;
    };
    calendarPreview: {
      month: string;
      legend: {
        menstrual: string;
        follicular: string;
        ovulation: string;
        luteal: string;
      };
      shapeNote: string;
    };
    insightsPreview: {
      title: string;
      averageLabel: string;
      averageValue: string;
      periodLabel: string;
      periodValue: string;
      chartTitle: string;
      pdfNote: string;
    };
    settingsPreview: {
      title: string;
      items: {
        title: string;
        desc: string;
        status: string;
      }[];
    };
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      id: string;
      tag: string;
      title: string;
      body: string;
      detail?: string;
    }[];
  };
  privacy: {
    eyebrow: string;
    title: string;
    subtitle: string;
    modeSimple: string;
    modeTech: string;
    simpleLead: string;
    techLead: string;
    manifestTitle: string;
    manifestSubtitle: string;
    permissions: {
      name: string;
      simpleLabel: string;
      status: string;
    }[];
    cards: {
      id: string;
      simpleTitle: string;
      simpleBody: string;
      techTitle: string;
      techBody: string;
      badge: string;
    }[];
  };
  install: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: {
      number: string;
      title: string;
      body: string;
      tip: string;
    }[];
    downloadBox: {
      title: string;
      subtitle: string;
      cta: string;
      repoLink: string;
      shaLabel: string;
      copySha: string;
      copiedSha: string;
    };
    faqTitle: string;
    faqs: {
      q: string;
      a: string;
    }[];
  };
  support: {
    eyebrow: string;
    title: string;
    body: string;
    trakteerCta: string;
    emailCta: string;
    copyEmail: string;
    copiedEmail: string;
    disclaimer: string;
    footerNote: string;
  };
  stickyBar: {
    sub: string;
    cta: string;
  };
}

export const SITE_CONTENT: Record<Lang, SiteContent> = {
  id: {
    nav: {
      features: 'Fitur',
      privacy: 'Privasi',
      install: 'Cara instal',
      support: 'Dukung',
      paletteLabel: 'Pilih warna tema Nookly',
      modeToDark: 'Aktifkan mode gelap',
      modeToLight: 'Aktifkan mode terang',
      menuOpen: 'Buka menu',
      menuClose: 'Tutup menu',
    },
    hero: {
      eyebrow: 'Android · 100% offline · 0 izin internet',
      title: 'Catat siklus dengan tenang, tanpa akun dan tanpa internet',
      subtitle:
        'Nookly membantu kamu memahami 4 fase biologis, mood, dan gejala harian langsung di HP-mu sendiri. Bebas iklan, terenkripsi lokal, dan dirancang lembut di mata.',
      downloadCta: 'Unduh Nookly APK',
      downloadingNote: 'Unduhan dimulai dari GitHub',
      secondaryCta: 'Lihat cara instal',
      metaAndroid: 'Android 9+ · 15,09 MB · v1.0.0',
      metaOffline: 'Tanpa izin internet · Gratis tanpa iklan',
      themePrompt: 'Coba langsung 5 tema Nookly — klik warna untuk mengubah seluruh halaman',
      modeLight: 'Terang',
      modeDark: 'Midnight',
    },
    phone: {
      todayTitle: 'Hari Ini',
      todayDate: 'Selasa, 29 Desember',
      pauseLabel: 'Jeda',
      logButton: 'Catat hari ini',
      loggedButton: 'Ubah catatan hari ini',
      cycleUsual: 'Siklusmu biasanya 27–30 hari.',
      localBadge: 'Terenkripsi lokal di perangkatmu',
      petTapHint: 'Ketuk Mochi',
      switchPet: 'Ganti teman',
      tabs: {
        today: 'Hari Ini',
        calendar: 'Kalender',
        insights: 'Pola',
        settings: 'Setelan',
      },
      phases: {
        menstrual: {
          pill: 'Menstruasi',
          dayLabel: 'Hari ke-2',
          sublabel: 'Sedang dalam fase menstruasi',
          headline: 'Hari ke-2 menstruasi',
          rangeNote: 'Perkiraan menstruasi berlangsung sekitar 4–6 hari',
          rhythmTitle: 'Ritme fase menstruasi',
          rhythmBody:
            'Hormon lagi di titik paling rendah, jadi wajar kalau badan lebih gampang lelah. Kompres hangat dan pelan-pelan aja ya.',
          mochiMood: 'sleep',
        },
        follicular: {
          pill: 'Folikuler',
          dayLabel: 'Hari ke-9',
          sublabel: 'Perkiraan menstruasi berikutnya',
          headline: '18–21 hari lagi',
          rangeNote: 'Perkiraan menstruasimu sekitar 16–19 Jan',
          rhythmTitle: 'Ritme fase folikuler',
          rhythmBody:
            'Setelah menstruasi selesai, hormon mulai naik pelan-pelan. Badan biasanya terasa lebih segar dan lebih mudah fokus.',
          mochiMood: 'idle',
        },
        ovulation: {
          pill: 'Ovulasi',
          dayLabel: 'Hari ke-14',
          sublabel: 'Perkiraan menstruasi berikutnya',
          headline: '13–16 hari lagi',
          rangeNote: 'Perkiraan menstruasimu sekitar 11–14 Jan',
          rhythmTitle: 'Ritme perkiraan ovulasi',
          rhythmBody:
            'Energi dan mood biasanya sedang berada di puncaknya. Tetap dengar sinyal tubuhmu (perkiraan ini bukan alat kontrasepsi).',
          mochiMood: 'idle',
        },
        luteal: {
          pill: 'Luteal akhir',
          dayLabel: 'Hari ke-25',
          sublabel: 'Perkiraan menstruasi berikutnya',
          headline: '2–5 hari lagi',
          rangeNote: 'Perkiraan menstruasimu sekitar 31 Des–3 Jan',
          rhythmTitle: 'Ritme luteal akhir',
          rhythmBody:
            'Menjelang menstruasi, hormon turun cukup cepat. Wajar kalau lebih sensitif, mudah lelah, atau susah tidur — pelan-pelan aja.',
          mochiMood: 'calm',
        },
      },
      petNames: {
        owl: 'Owl',
        capybara: 'Capybara',
        cat: 'Cat',
        dog: 'Dog',
      },
      petWhispers: {
        owl: ['pelan-pelan aja', 'hoot pelan~', 'aku nemenin di sini'],
        capybara: ['tarik napas pelan ya', 'santai aja hari ini', 'yuzu~'],
        cat: ['purr~', 'istirahat dulu ya', 'pelan-pelan aja'],
        dog: ['aku di sini nemenin', 'nggak perlu buru-buru', 'kamu hebat hari ini'],
      },
      checkIn: {
        title: 'Catat hari ini',
        subtitle: 'Selesai dalam 3 ketukan · < 10 detik',
        flowLabel: 'Aliran menstruasi',
        flows: ['Tidak menstruasi', 'Flek / Bercak', 'Ringan', 'Sedang', 'Deras'],
        crampLabel: 'Intensitas kram',
        crampLevels: ['0', '1', '2', '3', '4', '5'],
        moodLabel: 'Mood & energi',
        moods: ['Tenang', 'Lelah', 'Sensitif', 'Berenergi'],
        save: 'Simpan catatan',
        savedToast: 'Catatan hari ini tersimpan lokal',
        dragHint: 'Geser ke bawah untuk tutup',
      },
      calendarPreview: {
        month: 'Desember 2026',
        legend: {
          menstrual: 'Menstruasi',
          follicular: 'Folikuler',
          ovulation: 'Ovulasi',
          luteal: 'Luteal',
        },
        shapeNote: 'Setiap fase memakai warna lembut + penanda bentuk yang berbeda',
      },
      insightsPreview: {
        title: 'Pola siklusmu',
        averageLabel: 'Rentang siklus',
        averageValue: '27–30 hari',
        periodLabel: 'Durasi haid',
        periodValue: '4–6 hari',
        chartTitle: '5 siklus terakhir',
        pdfNote: 'Ekspor ringkasan PDF dokter 100% offline (jurnal pribadi disembunyikan default)',
      },
      settingsPreview: {
        title: 'Privasi & Diskresi',
        items: [
          {
            title: 'Kunci PIN & Biometrik',
            desc: 'PIN 6 digit + sidik jari lokal',
            status: 'Aktif',
          },
          {
            title: 'Samarkan ikon aplikasi',
            desc: 'Ubah tampilan ikon di layar utama',
            status: 'Siap',
          },
          {
            title: 'Anti-screenshot',
            desc: 'Layar otomatis gelap di recent apps',
            status: 'Aktif',
          },
        ],
      },
    },
    features: {
      eyebrow: 'Fitur unggulan',
      title: 'Dirancang untuk hari-hari yang tenang maupun yang berat',
      subtitle:
        'Tidak ada angka palsu yang kaku, tidak ada tuntutan streak, dan tidak ada warna neon yang bikin mata migrain.',
      items: [
        {
          id: 'phases',
          tag: 'Estimasi jujur',
          title: '4 fase biologis dengan rentang alami',
          body: 'Tubuh manusia bukan mesin jam. Nookly selalu menampilkan rentang perkiraan (mis. 2–5 hari lagi) beserta panduan ringan untuk fase Menstruasi, Folikuler, Ovulasi, dan Luteal.',
          detail: 'Dihitung langsung dari catatanmu sendiri, bukan tebakan umum.',
        },
        {
          id: 'checkin',
          tag: '≤ 3 ketukan',
          title: 'Quick Check-in di bawah 10 detik',
          body: 'Catat aliran termasuk Flek / Bercak (dengan 1-tap batal jika bukan haid baru), skala kram 0–5, mood, dan gejala fisik tanpa form panjang.',
        },
        {
          id: 'mochi',
          tag: 'Tanpa rasa bersalah',
          title: 'Mochi Pet Companion yang cuma menemani',
          body: 'Pilih Owl, Capybara, Cat, atau Dog. Tidak ada streak yang putus, tidak ada hewan lapar atau marah kalau kamu lupa mencatat beberapa hari.',
        },
        {
          id: 'calendar',
          tag: 'Aksesibel & rapi',
          title: 'Kalender ramah mata & PDF untuk dokter',
          body: 'Fase di kalender dibedakan dengan kombinasi warna lembut dan penanda bentuk. Butuh konsultasi dokter? Ekspor ringkasan PDF 100% offline — jurnal pribadimu otomatis disembunyikan.',
        },
        {
          id: 'pause',
          tag: 'Realistis',
          title: 'Mode Jeda Siklus kapan pun dibutuhkan',
          body: 'Sedang hamil, pascapersalinan, stres berat, atau siklus tidak teratur? Aktifkan Mode Jeda agar Nookly berhenti memaksa prediksi sampai kamu siap lagi.',
        },
        {
          id: 'discretion',
          tag: 'Diskresi penuh',
          title: 'Ikon tersamar, notifikasi halus & 6 tema',
          body: 'Ganti ikon aplikasi di homescreen, pakai pengingat tanpa kata sensitif, dan nikmati tema Midnight Dark rendah silau (#161513) saat mencatat jam 2 pagi.',
        },
      ],
    },
    privacy: {
      eyebrow: 'Privasi tanpa kompromi',
      title: 'Bagaimana Nookly menjaga rahasiamu',
      subtitle:
        'Dijelaskan dengan bahasa super sederhana — atau klik tab sebelah kalau kamu ingin mengecek bukti teknisnya.',
      modeSimple: 'Bahasa sederhana',
      modeTech: 'Bukti teknis',
      simpleLead:
        'Bayangkan catatan siklusmu seperti buku harian di dalam laci berkunci di kamarmu, tanpa pintu dan tanpa kotak surat yang terhubung ke luar.',
      techLead:
        'Setiap klaim privasi Nookly ditegakkan di level sistem Android dan diverifikasi otomatis lewat Gradle build guardrail sebelum APK dirilis.',
      manifestTitle: 'Izin aplikasi Nookly di Android',
      manifestSubtitle: 'Diperiksa otomatis sebelum setiap rilis',
      permissions: [
        {
          name: 'INTERNET',
          simpleLabel: 'Akses internet / kirim data keluar',
          status: 'Tidak ada',
        },
        {
          name: 'LOCATION',
          simpleLabel: 'Lokasi GPS / posisi kamu',
          status: 'Tidak ada',
        },
        {
          name: 'CONTACTS & SMS',
          simpleLabel: 'Kontak telepon & pesan',
          status: 'Tidak ada',
        },
        {
          name: 'CLOUD BACKUP',
          simpleLabel: 'Unggah otomatis ke cloud Google',
          status: 'Dimatikan',
        },
      ],
      cards: [
        {
          id: 'no-internet',
          badge: '01 · Tanpa kabel ke luar',
          simpleTitle: 'Nookly tidak punya pintu ke internet',
          simpleBody:
            'Bukan cuma "janji nggak ngintip". Aplikasi Nookly memang tidak meminta izin internet sama sekali ke HP-mu. Jadi secara fisik, Nookly tidak mungkin mengirim satu huruf pun catatanmu ke server mana pun.',
          techTitle: 'Zero android.permission.INTERNET',
          techBody:
            'Merged AndroidManifest diverifikasi oleh task :app:verifyZeroInternetManifest: nol izin INTERNET/ACCESS_NETWORK_STATE, allowBackup="false", dan nol SDK analitik, crash reporter, maupun iklan.',
        },
        {
          id: 'local-lock',
          badge: '02 · Buku harian bergembok',
          simpleTitle: 'Semua catatan diacak dan dikunci di dalam HP-mu',
          simpleBody:
            'Setiap kali kamu mengetik catatan, Nookly langsung mengacaknya seperti kode rahasia. Kuncinya disimpan di chip keamanan HP-mu sendiri, plus kamu bisa kunci lagi pakai PIN 6 angka atau sidik jari.',
          techTitle: 'SQLCipher AES-256 + Android Keystore',
          techBody:
            'Database Room dienkripsi penuh via net.zetetic:sqlcipher-android. Kunci utama dibungkus Android Keystore (StrongBox/TEE), ditambah derivasi PIN Argon2id (lazysodium-android) dan auto-lock.',
        },
        {
          id: 'backup',
          badge: '03 · Kunci cuma kamu yang punya',
          simpleTitle: 'Pindah HP tetap aman, tanpa akun & tanpa server',
          simpleBody:
            'Karena Nookly tidak punya server, kamu tidak perlu daftar email atau login. Saat mau pindah HP, Nookly membuat file cadangan terkunci dengan 12 kata rahasia yang cuma kamu yang pegang.',
          techTitle: 'Zero-Knowledge .enc (XChaCha20-Poly1305)',
          techBody:
            'Cadangan terenkripsi AEAD XChaCha20-Poly1305 dengan 12 kata BIP-39 Recovery Key atau passphrase (normalisasi NFKC), ditulis lokal via Android SAF tanpa menyentuh jaringan.',
        },
        {
          id: 'panic',
          badge: '04 · Bisa nyamar & hapus seketika',
          simpleTitle: 'Layar anti-intip, ikon bisa nyamar, dan tombol darurat',
          simpleBody:
            'Orang sebelah tidak bisa screenshot layar Nookly, ikonnya bisa disamarkan di layar depan, dan kalau suatu saat kamu ingin menghapus semuanya sampai bersih, ada tombol hapus darurat dalam hitungan detik.',
          techTitle: 'FLAG_SECURE, Disguised Alias & Panic Wipe',
          techBody:
            'Mendukung FLAG_SECURE anti-tangkap layar, pergantian activity-alias ikon tersamar, notifikasi lokal tersamar, dan Panic Wipe berbasis crypto-shredding yang memusnahkan kunci & database.',
        },
      ],
    },
    install: {
      eyebrow: 'Panduan instalasi',
      title: 'Cara instal Nookly di HP Android',
      subtitle:
        'Karena Nookly didistribusikan langsung lewat file APK (belum lewat Play Store), ikuti 3 langkah singkat ini — butuh kurang dari 1 menit.',
      steps: [
        {
          number: '01',
          title: 'Unduh file APK Nookly',
          body: 'Ketuk tombol Unduh Nookly APK di halaman ini. File app-release.apk (15,09 MB) akan tersimpan di folder Download HP-mu.',
          tip: 'Pastikan memakai Android 9 ke atas.',
        },
        {
          number: '02',
          title: 'Izinkan instalasi dari browser',
          body: 'Buka file APK yang baru diunduh. Jika Android meminta izin "Instal aplikasi tidak dikenal" (Install unknown apps), aktifkan izin untuk browser atau File Manager-mu, lalu kembali dan ketuk Instal.',
          tip: 'Ini langkah standar Android setiap kali memasang aplikasi langsung di luar Play Store.',
        },
        {
          number: '03',
          title: 'Buka Nookly & pilih gayamu',
          body: 'Selesai terpasang, buka Nookly, pilih tema warna favorit dan Mochi companion-mu, lalu langsung mulai mencatat — tanpa daftar akun.',
          tip: 'Kamu bisa mengaktifkan PIN 6 digit & anti-screenshot di menu Setelan.',
        },
      ],
      downloadBox: {
        title: 'Unduhan langsung rilis terbaru',
        subtitle: 'File APK bertanda tangan resmi langsung dari repositori GitHub Nookly.',
        cta: 'Unduh Nookly v1.0.0 (.apk)',
        repoLink: 'Lihat repositori APK di GitHub',
        shaLabel: 'Verifikasi integritas SHA-256',
        copySha: 'Salin SHA-256',
        copiedSha: 'SHA-256 tersalin',
      },
      faqTitle: 'Pertanyaan yang sering muncul saat instal',
      faqs: [
        {
          q: 'Muncul peringatan "File mungkin berbahaya" atau Play Protect?',
          a: 'Itu peringatan otomatis Android untuk semua file .apk yang diunduh di luar Google Play Store, bukan karena ada virus. Kamu bisa mengetuk "Tetap unduh" atau "Tetap instal", dan mencocokkan kode SHA-256 di atas untuk memastikan file 100% asli.',
        },
        {
          q: 'Apakah Nookly aman kalau nanti ada update versi baru?',
          a: 'Aman. Cukup unduh APK versi terbaru dari halaman ini lalu instal di atas versi lama — data siklus terenkripsimu tetap aman. Sebagai kebiasaan baik, kamu juga bisa simpan file cadangan .enc berkala di Setelan.',
        },
        {
          q: 'Kenapa Nookly dibagikan gratis lewat APK di sini?',
          a: 'Nookly dibangun sebagai proyek independen supaya siapa saja bisa punya pelacak siklus yang benar-benar privat, bebas iklan, dan tidak menjual data kesehatan sensitif ke pihak ketiga.',
        },
      ],
    },
    support: {
      eyebrow: 'Dukungan & kontak',
      title: 'Dukung Nookly tetap gratis, tenang, dan tanpa iklan',
      body: 'Nookly dibangun secara independen tanpa investor dan tanpa menjual data pengguna. Kalau Nookly membantu keseharianmu, kamu bisa traktir pembuatnya di Trakteer atau kirim masukan langsung lewat email.',
      trakteerCta: 'Dukung via Trakteer',
      emailCta: 'Kirim email',
      copyEmail: 'Salin email',
      copiedEmail: 'Email tersalin',
      disclaimer:
        'Catatan penting: Perkiraan fase siklus dan masa subur di Nookly dihitung langsung dari riwayat catatanmu sendiri — bukan alat kontrasepsi atau pengganti diagnosis medis.',
      footerNote: 'Nookly untuk Android · 100% lokal & tanpa izin internet',
    },
    stickyBar: {
      sub: 'v1.0.0 · 15,09 MB · 0 internet',
      cta: 'Unduh APK',
    },
  },
  en: {
    nav: {
      features: 'Features',
      privacy: 'Privacy',
      install: 'How to install',
      support: 'Support',
      paletteLabel: 'Choose Nookly color theme',
      modeToDark: 'Switch to dark mode',
      modeToLight: 'Switch to light mode',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    hero: {
      eyebrow: 'Android · 100% offline · 0 internet permission',
      title: 'Track your cycle calmly, with no account and no internet',
      subtitle:
        'Nookly helps you understand your 4 biological phases, mood, and daily symptoms right on your own phone. Ad-free, locally encrypted, and gentle on tired eyes.',
      downloadCta: 'Download Nookly APK',
      downloadingNote: 'Download started from GitHub',
      secondaryCta: 'How to install',
      metaAndroid: 'Android 9+ · 15.09 MB · v1.0.0',
      metaOffline: 'Zero internet permission · Free & ad-free',
      themePrompt: 'Try all 5 Nookly themes live — tap a swatch to morph the whole page',
      modeLight: 'Light',
      modeDark: 'Midnight',
    },
    phone: {
      todayTitle: 'Today',
      todayDate: 'Tuesday, 29 December',
      pauseLabel: 'Pause',
      logButton: 'Log today',
      loggedButton: 'Edit today’s log',
      cycleUsual: 'Your cycle is usually 27–30 days.',
      localBadge: 'Encrypted locally on your device',
      petTapHint: 'Tap Mochi',
      switchPet: 'Switch pet',
      tabs: {
        today: 'Today',
        calendar: 'Calendar',
        insights: 'Patterns',
        settings: 'Settings',
      },
      phases: {
        menstrual: {
          pill: 'Menstrual',
          dayLabel: 'Day 2',
          sublabel: 'Currently in menstrual phase',
          headline: 'Day 2 of period',
          rangeNote: 'Estimated period duration is around 4–6 days',
          rhythmTitle: 'Menstrual phase rhythm',
          rhythmBody:
            'Hormones are at their lowest point, so feeling low-energy or sore is completely normal. Keep warm and take it slow today.',
          mochiMood: 'sleep',
        },
        follicular: {
          pill: 'Follicular',
          dayLabel: 'Day 9',
          sublabel: 'Estimated next period',
          headline: '18–21 days away',
          rangeNote: 'Estimated around Jan 16–19',
          rhythmTitle: 'Follicular phase rhythm',
          rhythmBody:
            'Once your period wraps up, hormones gently rise. Energy, mood, and focus often feel a bit lighter here.',
          mochiMood: 'idle',
        },
        ovulation: {
          pill: 'Ovulation',
          dayLabel: 'Day 14',
          sublabel: 'Estimated next period',
          headline: '13–16 days away',
          rangeNote: 'Estimated around Jan 11–14',
          rhythmTitle: 'Estimated ovulation rhythm',
          rhythmBody:
            'Energy and mood often peak in this window. Listen to your body’s cues (these estimates are not birth control).',
          mochiMood: 'idle',
        },
        luteal: {
          pill: 'Late luteal',
          dayLabel: 'Day 25',
          sublabel: 'Estimated next period',
          headline: '2–5 days away',
          rangeNote: 'Estimated around Dec 31–Jan 3',
          rhythmTitle: 'Late luteal rhythm',
          rhythmBody:
            'Before your period begins, hormones dip quickly. Feeling tired, sensitive, or restless is normal — go gently.',
          mochiMood: 'calm',
        },
      },
      petNames: {
        owl: 'Owl',
        capybara: 'Capybara',
        cat: 'Cat',
        dog: 'Dog',
      },
      petWhispers: {
        owl: ['take it slow', 'soft hoot~', 'right here with you'],
        capybara: ['slow deep breath', 'easy pace today', 'yuzu~'],
        cat: ['purr~', 'rest a little', 'no rush today'],
        dog: ['staying right here', 'take your time', 'you did enough today'],
      },
      checkIn: {
        title: 'Log today',
        subtitle: 'Done in 3 taps · under 10 seconds',
        flowLabel: 'Menstrual flow',
        flows: ['No period', 'Spotting', 'Light', 'Medium', 'Heavy'],
        crampLabel: 'Cramp intensity',
        crampLevels: ['0', '1', '2', '3', '4', '5'],
        moodLabel: 'Mood & energy',
        moods: ['Calm', 'Tired', 'Sensitive', 'Energized'],
        save: 'Save entry',
        savedToast: 'Saved locally on device',
        dragHint: 'Drag down to close',
      },
      calendarPreview: {
        month: 'December 2026',
        legend: {
          menstrual: 'Menstrual',
          follicular: 'Follicular',
          ovulation: 'Ovulation',
          luteal: 'Luteal',
        },
        shapeNote: 'Every phase pairs calm tints with distinct shape markers',
      },
      insightsPreview: {
        title: 'Your cycle patterns',
        averageLabel: 'Typical cycle',
        averageValue: '27–30 days',
        periodLabel: 'Period length',
        periodValue: '4–6 days',
        chartTitle: 'Last 5 cycles',
        pdfNote: 'Export an offline Doctor PDF summary (private journal hidden by default)',
      },
      settingsPreview: {
        title: 'Privacy & Discretion',
        items: [
          {
            title: 'PIN & Biometric Lock',
            desc: '6-digit PIN + local biometrics',
            status: 'Active',
          },
          {
            title: 'Disguised App Icon',
            desc: 'Blend in on your home screen',
            status: 'Ready',
          },
          {
            title: 'Anti-screenshot',
            desc: 'Blocks captures & recent previews',
            status: 'Active',
          },
        ],
      },
    },
    features: {
      eyebrow: 'Key features',
      title: 'Built for quiet days and rough days alike',
      subtitle:
        'No fake single-day precision, no guilt-tripping streaks, and no harsh neon glare when you have a headache.',
      items: [
        {
          id: 'phases',
          tag: 'Honest ranges',
          title: '4 biological phases with natural estimates',
          body: 'Human bodies are not clockwork. Nookly always shows honest ranges (like 2–5 days away) alongside calm context for Menstrual, Follicular, Ovulation, and Luteal phases.',
          detail: 'Calculated locally from your own history, never generic guesses.',
        },
        {
          id: 'checkin',
          tag: '≤ 3 taps',
          title: 'Quick Check-in in under 10 seconds',
          body: 'Log flow including Spotting (with 1-tap undo if it is not a new cycle), 0–5 cramp scale, mood, and physical symptoms without tedious forms.',
        },
        {
          id: 'mochi',
          tag: 'Guilt-free',
          title: 'Mochi Pet Companion that simply keeps you company',
          body: 'Pick Owl, Capybara, Cat, or Dog. Zero streaks to break, zero hunger meters, and zero guilt if you skip logging for days.',
        },
        {
          id: 'calendar',
          tag: 'Accessible & clear',
          title: 'Eye-friendly calendar & offline Doctor PDF',
          body: 'Calendar phases combine soft color with distinct shapes so nothing relies on color alone. Visiting a doctor? Export a clean offline PDF with your personal journal hidden by default.',
        },
        {
          id: 'pause',
          tag: 'Real life',
          title: 'Cycle Pause Mode whenever life shifts',
          body: 'Pregnant, postpartum, stressed, or experiencing irregular cycles? Pause cycle predictions cleanly without losing a single past log.',
        },
        {
          id: 'discretion',
          tag: 'Full discretion',
          title: 'Disguised icon, quiet reminders & 6 calm themes',
          body: 'Swap your launcher icon, keep notifications discreet without sensitive words, and rely on low-glare Midnight Ink (#161513) for 2 AM check-ins.',
        },
      ],
    },
    privacy: {
      eyebrow: 'Uncompromising privacy',
      title: 'How Nookly keeps your data yours',
      subtitle:
        'Explained in plain, everyday words — or switch tabs anytime to inspect the exact Android security architecture.',
      modeSimple: 'Plain language',
      modeTech: 'Technical proof',
      simpleLead:
        'Think of your cycle logs like a locked diary inside a drawer in your room — with no mail slot and no wire leading outside.',
      techLead:
        'Every privacy promise in Nookly is enforced at the Android OS level and verified automatically by Gradle build guardrails before release.',
      manifestTitle: 'Nookly’s Android permissions',
      manifestSubtitle: 'Automatically verified before every build',
      permissions: [
        {
          name: 'INTERNET',
          simpleLabel: 'Internet access / sending data out',
          status: 'None',
        },
        {
          name: 'LOCATION',
          simpleLabel: 'GPS or approximate location',
          status: 'None',
        },
        {
          name: 'CONTACTS & SMS',
          simpleLabel: 'Phone contacts & text messages',
          status: 'None',
        },
        {
          name: 'CLOUD BACKUP',
          simpleLabel: 'Auto-upload to Google cloud',
          status: 'Disabled',
        },
      ],
      cards: [
        {
          id: 'no-internet',
          badge: '01 · No wire to the internet',
          simpleTitle: 'Nookly literally has no internet door',
          simpleBody:
            'We don’t just ask you to trust a promise. Nookly never asks Android for internet permission at all. That means it is physically impossible for the app to send even a single word to any server.',
          techTitle: 'Zero android.permission.INTERNET',
          techBody:
            'Merged AndroidManifest is checked by :app:verifyZeroInternetManifest: zero INTERNET/ACCESS_NETWORK_STATE permissions, allowBackup="false", and zero analytics, crash, or ad SDKs.',
        },
        {
          id: 'local-lock',
          badge: '02 · Locked diary inside your phone',
          simpleTitle: 'Everything is scrambled and locked on your device',
          simpleBody:
            'Every note you save is turned into unreadable code locked with a key inside your phone’s security chip. You can also add a 6-digit PIN or fingerprint lock.',
          techTitle: 'SQLCipher AES-256 + Android Keystore',
          techBody:
            'Room database is encrypted with net.zetetic:sqlcipher-android. Master key is wrapped in Android Keystore (StrongBox/TEE), paired with Argon2id PIN derivation (lazysodium-android) and auto-lock.',
        },
        {
          id: 'backup',
          badge: '03 · Only you hold the spare key',
          simpleTitle: 'Switch phones safely with no account or cloud',
          simpleBody:
            'Because Nookly has no servers, there is no sign-up or login. When you switch phones, Nookly creates a locked backup file protected by 12 secret words that only you hold.',
          techTitle: 'Zero-Knowledge .enc (XChaCha20-Poly1305)',
          techBody:
            'Encrypted backups use XChaCha20-Poly1305 AEAD with a 12-word BIP-39 Recovery Key or NFKC-normalized passphrase, saved locally through Android SAF without touching a network.',
        },
        {
          id: 'panic',
          badge: '04 · Disguise & instant wipe',
          simpleTitle: 'Anti-screenshot, disguised icon, and emergency wipe',
          simpleBody:
            'Prevent screenshots and recent-app previews, disguise the app icon on your home screen, and erase everything instantly if you ever need to.',
          techTitle: 'FLAG_SECURE, Disguised Alias & Panic Wipe',
          techBody:
            'Includes FLAG_SECURE screen capture blocking, activity-alias launcher icon disguises, discreet local notifications, and crypto-shredding Panic Wipe.',
        },
      ],
    },
    install: {
      eyebrow: 'Installation guide',
      title: 'How to install Nookly on Android',
      subtitle:
        'Since Nookly is distributed directly as a signed APK (not on Google Play yet), follow these 3 quick steps — it takes under a minute.',
      steps: [
        {
          number: '01',
          title: 'Download the Nookly APK',
          body: 'Tap the Download Nookly APK button on this page. The app-release.apk file (15.09 MB) will save to your phone’s Downloads folder.',
          tip: 'Requires Android 9 or newer.',
        },
        {
          number: '02',
          title: 'Allow install from your browser',
          body: 'Open the downloaded APK file. When Android prompts "Install unknown apps", toggle permission on for your browser or Files app, then go back and tap Install.',
          tip: 'This is Android’s standard check for any app installed outside the Play Store.',
        },
        {
          number: '03',
          title: 'Open Nookly & make it yours',
          body: 'Once installed, launch Nookly, pick your favorite color palette and Mochi companion, and start logging — zero account required.',
          tip: 'Enable 6-digit PIN & anti-screenshot anytime in Settings.',
        },
      ],
      downloadBox: {
        title: 'Direct release download',
        subtitle: 'Official signed release APK hosted directly on Nookly’s GitHub repository.',
        cta: 'Download Nookly v1.0.0 (.apk)',
        repoLink: 'Inspect APK repository on GitHub',
        shaLabel: 'SHA-256 integrity checksum',
        copySha: 'Copy SHA-256',
        copiedSha: 'SHA-256 copied',
      },
      faqTitle: 'Common installation questions',
      faqs: [
        {
          q: 'Why does Android say "File might be harmful" or show Play Protect?',
          a: 'Android shows this standard warning for any .apk downloaded outside the Play Store. Tap "Download anyway" or "Install anyway", and optionally verify the SHA-256 checksum above to confirm the file is 100% authentic.',
        },
        {
          q: 'Will updating to future versions erase my logs?',
          a: 'No. Installing a newer signed Nookly APK over your existing app keeps all your encrypted local logs intact. For peace of mind, you can also export an encrypted .enc backup anytime in Settings.',
        },
        {
          q: 'Why is Nookly free and distributed directly here?',
          a: 'Nookly is an independent project created so everyone can have a genuinely private, ad-free cycle tracker that never monetizes sensitive health data.',
        },
      ],
    },
    support: {
      eyebrow: 'Support & contact',
      title: 'Help keep Nookly free, calm, and ad-free',
      body: 'Nookly is built independently with no investors and no data monetization. If Nookly makes your days a little calmer, you can support its creator on Trakteer or send feedback by email.',
      trakteerCta: 'Support on Trakteer',
      emailCta: 'Send email',
      copyEmail: 'Copy email',
      copiedEmail: 'Email copied',
      disclaimer:
        'Important note: Cycle phase and fertile window estimates in Nookly are calculated locally from your own logged history — not a contraceptive method or medical diagnosis.',
      footerNote: 'Nookly for Android · 100% local & zero internet permission',
    },
    stickyBar: {
      sub: 'v1.0.0 · 15.09 MB · 0 internet',
      cta: 'Get APK',
    },
  },
};
