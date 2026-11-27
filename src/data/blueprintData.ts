import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase C (Kelas VI) Mata Pelajaran Seni Rupa
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan default 30 butir soal Seni Rupa Kelas VI
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Unsur Seni Rupa',
    tujuanPembelajaran:
      'Peserta didik dapat memahami pengertian unsur seni rupa dan mengidentifikasi unsur dasar pembentuk karya seni rupa.',
    indikatorSoal:
      'Disajikan narasi mengenai bagian dasar pembentuk karya seni rupa, peserta didik dapat menentukan unsur paling kecil yang menjadi awal terbentuknya garis (titik).',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Unsur Seni Rupa',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi berbagai jenis garis beserta kesan karakter yang ditimbulkannya dalam karya seni rupa.',
    indikatorSoal:
      'Disajikan deskripsi salah satu jenis garis (garis zig-zag), peserta didik dapat menentukan kesan ekspresi visual yang ditimbulkan garis tersebut.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Unsur Seni Rupa',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan unsur bidang dua dimensi dan bentuk tiga dimensi dalam karya seni rupa.',
    indikatorSoal:
      'Disajikan empat pernyataan mengenai ciri bidang dan bentuk, peserta didik dapat mengelompokkan pernyataan yang tepat mengenai unsur bentuk tiga dimensi.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Unsur Seni Rupa',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan warna primer, warna sekunder, dan warna tersier berdasarkan lingkaran warna.',
    indikatorSoal:
      'Disajikan gambar diagram lingkaran warna, peserta didik dapat mengidentifikasi istilah bagi warna hasil pencampuran warna primer dan warna sekunder (warna tersier).',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Unsur Seni Rupa',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi dan membedakan unsur tekstur nyata dan tekstur semu pada karya seni rupa.',
    indikatorSoal:
      'Disajikan ilustrasi kasus lukisan batang kayu yang tampak kasar secara visual namun terasa halus saat diraba, peserta didik dapat menentukan jenis tekstur tersebut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Unsur Seni Rupa',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis penggunaan unsur gelap terang, ruang, dan bentuk dalam sebuah karya gambar.',
    indikatorSoal:
      'Disajikan gambar arsir kendi dan bola, peserta didik dapat menganalisis fungsi utama penerapan gradasi gelap terang pada objek gambar tersebut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Prinsip Seni Rupa',
    tujuanPembelajaran:
      'Peserta didik dapat memahami pengertian prinsip kesatuan (unity) dan keselarasan dalam karya seni rupa.',
    indikatorSoal:
      'Disajikan definisi keterpaduan antarunsur seni rupa yang membentuk keutuhan karya, peserta didik dapat menentukan nama prinsip seni rupa yang dimaksud.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Prinsip Seni Rupa',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi penerapan prinsip keseimbangan (simetris, asimetris, radial) dalam sebuah karya.',
    indikatorSoal:
      'Disajikan narasi menggambar gerbang candi dengan sisi kiri dan kanan yang identik terhadap garis tengah, peserta didik dapat menentukan jenis keseimbangan yang diterapkan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Prinsip Seni Rupa',
    tujuanPembelajaran:
      'Peserta didik dapat memahami dan mengidentifikasi penerapan prinsip proporsi dalam menggambar objek.',
    indikatorSoal:
      'Disajikan deskripsi perbandingan ukuran antara bagian kepala, badan, dan anggota tubuh manusia saat menggambar, peserta didik dapat menentukan prinsip seni rupa yang diterapkan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Prinsip Seni Rupa',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis kesesuaian unsur warna serta prinsip penekanan dan kontras berdasarkan karya yang diamati.',
    indikatorSoal:
      'Disajikan gambar karya ragam hias bunga kuning-jingga di tengah sulur biru-hijau, peserta didik dapat mengidentifikasi penerapan prinsip penekanan dan kontras sebagai pusat perhatian.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Simpul',
    tujuanPembelajaran:
      'Peserta didik dapat memahami pengertian dan fungsi simpul dalam kerajinan maupun kehidupan sehari-hari.',
    indikatorSoal:
      'Disajikan definisi teknik melilitkan atau menyilangkan tali secara teratur untuk mengikat atau menyambung, peserta didik dapat menentukan istilah yang tepat (simpul).',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Simpul',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan karakteristik serta fungsi simpul hidup dan simpul mati.',
    indikatorSoal:
      'Disajikan deskripsi fungsi dan sifat ikatan untuk menyambung dua utas tali yang sama besar secara kuat, peserta didik dapat menentukan jenis simpulnya (simpul mati).',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Simpul',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi jenis simpul dasar (simpul pangkal) berdasarkan gambar teknik lilitan tali.',
    indikatorSoal:
      'Disajikan gambar lilitan tali menyilang pada batang kayu, peserta didik dapat mengidentifikasi simpul pangkal beserta fungsinya sebagai simpul awal ikatan tiang.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Simpul',
    tujuanPembelajaran:
      'Peserta didik dapat memahami teknik pembuatan dan fungsi simpul rantai dalam kerajinan sederhana.',
    indikatorSoal:
      'Disajikan deskripsi rangkaian lup tali yang saling menyambung menyerupai mata rantai dan mudah dilepas, peserta didik dapat menentukan jenis simpul tersebut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Simpul',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan penggunaan simpul yang tepat untuk pembuatan kerajinan sederhana.',
    indikatorSoal:
      'Disajikan studi kasus pemasangan tali awal pada ring besi gantungan kunci agar menghasilkan dua helai sejajar, peserta didik dapat menentukan simpul yang paling tepat (simpul jangkar).',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Makrame',
    tujuanPembelajaran:
      'Peserta didik dapat memahami pengertian dan fungsi seni kerajinan makrame.',
    indikatorSoal:
      'Disajikan pengertian kerajinan tangan merangkai dan menyimpul tali tanpa jarum atau mesin tenun, peserta didik dapat menentukan nama kerajinan tersebut (makrame).',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Makrame',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi alat, bahan, dan jenis tali yang sesuai untuk membuat karya makrame.',
    indikatorSoal:
      'Disajikan deskripsi kebutuhan bahan makrame yang lentur dan rapi untuk hiasan dinding, peserta didik dapat memilih jenis tali yang paling tepat (tali katun/kur).',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Makrame',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi teknik dasar pemasangan tali dan pola susunan simpul pada karya makrame.',
    indikatorSoal:
      'Disajikan gambar karya makrame hiasan dinding, peserta didik dapat mengidentifikasi simpul kepala/jangkar yang disusun berjajar di kayu penggantung.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Unsur Seni Rupa',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan kelompok warna primer, warna sekunder, dan warna tersier.',
    indikatorSoal:
      'Disajikan tiga pernyataan mengenai pengelompokan warna primer dan sekunder, peserta didik dapat memilih seluruh pernyataan yang bernilai benar (PGK 3 opsi).',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Prinsip Seni Rupa',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis kesesuaian unsur garis dan prinsip keseimbangan, irama, kesatuan berdasarkan gambar karya yang diamati.',
    indikatorSoal:
      'Disajikan gambar ragam hias ornamen simetris serta tiga pernyataan analisis visual, peserta didik dapat memilih semua pernyataan yang benar (PGK 3 opsi).',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Makrame',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi alat, bahan, dan jenis tali yang tepat dalam perencanaan proyek kerajinan makrame.',
    indikatorSoal:
      'Disajikan konteks pembuatan gantungan pot makrame dan tiga pilihan perlengkapan, peserta didik dapat memilih semua alat dan bahan yang tepat (PGK 3 opsi).',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Unsur Seni Rupa',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis penggunaan unsur garis, bentuk 3D, warna, dan gelap terang dalam sebuah karya gambar.',
    indikatorSoal:
      'Disajikan gambar kendi dan bola berarsir pensil, peserta didik dapat menentukan nilai kebenaran (Benar/Salah) pada 3 pernyataan terkait arah cahaya, volume, dan warna.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Prinsip Seni Rupa',
    tujuanPembelajaran:
      'Peserta didik dapat memahami prinsip keseimbangan asimetris, irama, dan keselarasan dalam penyusunan karya seni rupa.',
    indikatorSoal:
      'Disajikan 3 pernyataan konseptual tentang keseimbangan asimetris, irama, dan keselarasan, peserta didik dapat menentukan kebenaran (Benar/Salah) masing-masing pernyataan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Prinsip Seni Rupa',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis kesesuaian unsur dan prinsip penekanan, kontras, proporsi, serta kesatuan dalam karya desain poster.',
    indikatorSoal:
      'Disajikan ilustrasi kasus perancangan poster kebersihan sekolah, peserta didik dapat mengevaluasi kebenaran (Benar/Salah) 3 pernyataan terkait kontras, proporsi, dan kesatuan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Simpul',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan sifat dan teknik pembuatan simpul hidup, simpul mati, serta simpul rantai.',
    indikatorSoal:
      'Disajikan 3 pernyataan mengenai karakteristik simpul hidup, simpul mati, dan simpul rantai, peserta didik dapat menentukan nilai kebenaran (Benar/Salah) masing-masing pernyataan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Simpul',
    tujuanPembelajaran:
      'Peserta didik dapat memahami langkah pembuatan serta penerapan simpul pangkal dan simpul jangkar dalam kerajinan.',
    indikatorSoal:
      'Disajikan 3 pernyataan tentang teknik lilitan dan penggunaan simpul pangkal serta simpul jangkar, peserta didik dapat menentukan kebenaran (Benar/Salah) pernyataan tersebut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Makrame',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi tahapan pembuatan karya makrame secara runtut mulai dari persiapan hingga penyelesaian.',
    indikatorSoal:
      'Disajikan 3 pernyataan tentang urutan langkah persiapan tali, pemasangan simpul dasar, dan finishing rumbai makrame, peserta didik dapat menentukan kebenaran (Benar/Salah) tiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Makrame',
    tujuanPembelajaran:
      'Peserta didik dapat memahami teknik dasar dan pola susunan simpul dalam pembuatan makrame (simpul pipih, spiral, pola ketupat).',
    indikatorSoal:
      'Disajikan 3 pernyataan mengenai jumlah tali dan cara penyimpulan simpul pipih, pola spiral, serta pola belah ketupat, peserta didik dapat menentukan nilai kebenaran (Benar/Salah).',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Makrame',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis nilai estetika serta fungsi hias dan fungsi pakai dari karya kerajinan makrame.',
    indikatorSoal:
      'Disajikan gambar karya makrame hiasan dinding, peserta didik dapat menilai kebenaran (Benar/Salah) 3 pernyataan tentang fungsi estetika, pola simpul, dan ragam fungsi makrame.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Makrame',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis keterkaitan penerapan unsur dan prinsip seni rupa dalam karya kerajinan makrame.',
    indikatorSoal:
      'Disajikan 3 pernyataan mengenai tekstur nyata tali, irama pengulangan simpul, dan bentuk pada karya makrame monokrom, peserta didik dapat menentukan kebenaran (Benar/Salah).',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  // Gunakan data dari definisi atau field internal question, atau inferensi logis
  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu memahami dan menerapkan konsep ${q.topic} dalam mata pelajaran Seni Rupa.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan stimulus mengenai ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('makrame')) {
    return 'Makrame';
  }
  if (t.includes('simpul')) {
    return 'Simpul';
  }
  if (t.includes('prinsip') || t.includes('keseimbangan') || t.includes('irama') || t.includes('proporsi') || t.includes('kontras') || t.includes('kesatuan')) {
    return 'Prinsip Seni Rupa';
  }
  return 'Unsur Seni Rupa';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  // Distribusi Elemen
  const elemenCountMap: Record<string, number> = {};
  // Distribusi Level Kognitif
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  // Distribusi Tingkat Kesukaran
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  // Distribusi Bentuk Soal
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    // Elemen
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    // Level
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    // Diff
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
