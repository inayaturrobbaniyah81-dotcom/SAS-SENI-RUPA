import { Question } from '../types';
import imgGelapTerang from '../assets/images/unsur_gelap_terang_1795779380065.jpg';
import imgLingkaranWarna from '../assets/images/lingkaran_warna_1795779398490.jpg';
import imgPrinsipSeni from '../assets/images/prinsip_seni_rupa_1795779380967.jpg';
import imgSimpulPangkal from '../assets/images/simpul_jangkar_tali_1795779381876.jpg';
import imgKaryaMakrame from '../assets/images/karya_makrame_dinding_1795779382902.jpg';

export const INITIAL_QUESTIONS: Question[] = [
  // ============================================================================
  // PILIHAN GANDA (18 SOAL: ID 1 - 18)
  // ============================================================================

  // --- BAB 1: UNSUR-UNSUR SENI RUPA (ID 1 - 6) ---
  {
    id: 1,
    type: 'pg',
    elemen: 'Unsur Seni Rupa',
    topic: 'Pengertian Unsur Seni Rupa & Titik',
    difficulty: 'Mudah',
    text: 'Unsur seni rupa merupakan bagian-bagian dasar yang membangun sebuah karya seni rupa agar dapat diamati dan dinikmati. Unsur paling kecil dan paling mendasar yang menjadi awal mula terbentuknya garis adalah...',
    options: [
      { id: 'A', text: 'Titik' },
      { id: 'B', text: 'Bidang' },
      { id: 'C', text: 'Tekstur' },
      { id: 'D', text: 'Ruang' },
    ],
    correctAnswer: 'A',
    explanation:
      'Titik adalah unsur seni rupa paling kecil dan paling dasar. Ketika titik-titik dideretkan secara rapat atau ditarik memanjang, titik akan membentuk garis.',
  },
  {
    id: 2,
    type: 'pg',
    elemen: 'Unsur Seni Rupa',
    topic: 'Jenis Garis dan Kesan Karakter',
    difficulty: 'Mudah',
    text: 'Dalam karya seni rupa, setiap jenis garis dapat memberikan kesan atau ekspresi tertentu. Garis yang berbentuk zig-zag (patah-patah bersudut tajam) umumnya menimbulkan kesan...',
    options: [
      { id: 'A', text: 'Tenang, damai, dan seimbang' },
      { id: 'B', text: 'Lembut, luwes, dan mengalir' },
      { id: 'C', text: 'Tegas, bersemangat, tegang, atau bergelora' },
      { id: 'D', text: 'Kaku, datar, dan tidak bergerak' },
    ],
    correctAnswer: 'C',
    explanation:
      'Garis zig-zag memiliki sudut-sudut tajam dan arah yang berubah mendadak sehingga memberi kesan dinamis, bersemangat, tegas, atau tegang. Garis horizontal memberi kesan tenang, sedangkan garis lengkung memberi kesan lembut dan luwes.',
  },
  {
    id: 3,
    type: 'pg',
    elemen: 'Unsur Seni Rupa',
    topic: 'Perbedaan Bidang dan Bentuk',
    difficulty: 'Sedang',
    text: 'Perhatikan pernyataan berikut mengenai unsur bidang dan bentuk dalam seni rupa:\n1) Memiliki ukuran panjang dan lebar (dua dimensi).\n2) Terbentuk dari pertemuan beberapa garis yang ujungnya saling menyatu.\n3) Memiliki isi, volume, serta ruang (tiga dimensi).\n4) Contohnya meliputi kubus, bola, tabung, dan kendi.\n\nManakah pernyataan yang tepat untuk menjelaskan unsur BENTUK (bangun tiga dimensi)?',
    options: [
      { id: 'A', text: 'Pernyataan 1 dan 2' },
      { id: 'B', text: 'Pernyataan 1 dan 3' },
      { id: 'C', text: 'Pernyataan 2 dan 4' },
      { id: 'D', text: 'Pernyataan 3 dan 4' },
    ],
    correctAnswer: 'D',
    explanation:
      'Bidang bersifat dua dimensi (panjang dan lebar) hasil pertemuan garis, seperti persegi atau lingkaran. Sementara bentuk (form) bersifat tiga dimensi karena memiliki panjang, lebar, tinggi/volume, seperti kubus, bola, tabung, dan kendi (pernyataan 3 dan 4).',
  },
  {
    id: 4,
    type: 'pg',
    elemen: 'Unsur Seni Rupa',
    topic: 'Warna Primer, Sekunder, dan Tersier',
    difficulty: 'Mudah',
    imageUrl: imgLingkaranWarna,
    imageCaption: 'Diagram Lingkaran Warna',
    text: 'Perhatikan diagram lingkaran warna di atas! Warna dasar yang tidak dapat dihasilkan dari pencampuran warna lain disebut warna primer. Sedangkan hasil pencampuran warna primer dengan warna sekunder di sebelahnya (seperti merah-oranye atau biru-hijau) disebut...',
    options: [
      { id: 'A', text: 'Warna primer' },
      { id: 'B', text: 'Warna sekunder' },
      { id: 'C', text: 'Warna tersier' },
      { id: 'D', text: 'Warna netral' },
    ],
    correctAnswer: 'C',
    explanation:
      '• Warna primer: warna pokok (merah, kuning, biru).\n• Warna sekunder: campuran dua warna primer (jingga/oranye, hijau, ungu).\n• Warna tersier: campuran satu warna primer dan satu warna sekunder di sebelahnya (misalnya merah-jingga, kuning-hijau, biru-ungu).',
  },
  {
    id: 5,
    type: 'pg',
    elemen: 'Unsur Seni Rupa',
    topic: 'Tekstur Nyata, Tekstur Semu, dan Ruang',
    difficulty: 'Sedang',
    text: 'Seorang siswa melukis gambar batang kayu jati di atas kertas gambar yang rata menggunakan teknik arsir dan warna, sehingga gambar batang kayu tersebut tampak seolah-olah kasar dan berkerut saat dilihat, padahal jika diraba permukaan kertas tetap terasa halus. Unsur seni rupa yang tampak pada lukisan tersebut adalah...',
    options: [
      { id: 'A', text: 'Tekstur nyata' },
      { id: 'B', text: 'Tekstur semu' },
      { id: 'C', text: 'Bentuk geometris' },
      { id: 'D', text: 'Warna komplementer' },
    ],
    correctAnswer: 'B',
    explanation:
      'Tekstur semu (maya) adalah sifat permukaan benda yang terlihat kasar atau berpola secara visual, tetapi ketika diraba sebenarnya terasa halus (berbeda antara penglihatan dan perabaan). Sebaliknya, tekstur nyata memiliki kesan yang sama saat dilihat maupun diraba.',
  },
  {
    id: 6,
    type: 'pg',
    elemen: 'Unsur Seni Rupa',
    topic: 'Analisis Unsur Gelap Terang & Ruang',
    difficulty: 'Sedang',
    imageUrl: imgGelapTerang,
    imageCaption: 'Gambar Arsir Kendi dan Bola',
    text: 'Amatilah gambar kendi dan bola di atas dengan saksama! Teknik arsiran pensil dari bagian yang paling terang hingga bayangan paling gelap di sisi kanan dan di atas meja digunakan seniman terutama untuk menonjolkan unsur...',
    options: [
      { id: 'A', text: 'Gelap terang sehingga benda tampak bervolume dan nyata' },
      { id: 'B', text: 'Warna tersier agar benda terlihat lebih cerah dan mencolok' },
      { id: 'C', text: 'Bidang datar dua dimensi tanpa kedalaman ruang' },
      { id: 'D', text: 'Garis putus-putus sebagai hiasan tepi gambar' },
    ],
    correctAnswer: 'A',
    explanation:
      'Unsur gelap terang (value/shading) terjadi karena adanya perbedaan intensitas cahaya yang jatuh pada permukaan benda. Penerapan gelap terang pada gambar kendi dan bola menciptakan kesan volume tiga dimensi (ruang dan isi) serta bayangan yang realistis.',
  },

  // --- BAB 2: PRINSIP-PRINSIP SENI RUPA (ID 7 - 10) ---
  {
    id: 7,
    type: 'pg',
    elemen: 'Prinsip Seni Rupa',
    topic: 'Prinsip Kesatuan dan Keselarasan',
    difficulty: 'Mudah',
    text: 'Prinsip seni rupa yang mengutamakan keterpaduan seluruh unsur (garis, bentuk, warna, dan tekstur) agar saling melengkapi, tidak tampak terpisah-pisah, dan membentuk satu keutuhan karya yang harmonis disebut prinsip...',
    options: [
      { id: 'A', text: 'Kontras' },
      { id: 'B', text: 'Penekanan' },
      { id: 'C', text: 'Kesatuan (Unity)' },
      { id: 'D', text: 'Distorsi' },
    ],
    correctAnswer: 'C',
    explanation:
      'Kesatuan (unity) adalah prinsip yang menyatukan berbagai unsur seni rupa sehingga saling berhubungan, mendukung satu sama lain, dan membentuk satu susunan karya yang utuh serta enak dipandang.',
  },
  {
    id: 8,
    type: 'pg',
    elemen: 'Prinsip Seni Rupa',
    topic: 'Prinsip Keseimbangan (Balance)',
    difficulty: 'Sedang',
    text: 'Saat menggambar pemandangan gerbang candi, Dayu menggambar sisi kanan dan sisi kiri gerbang dengan bentuk, ukuran, serta hiasan ukiran yang sama persis apabila ditarik garis tengah vertikal. Prinsip keseimbangan yang diterapkan Dayu adalah...',
    options: [
      { id: 'A', text: 'Keseimbangan simetris' },
      { id: 'B', text: 'Keseimbangan asimetris' },
      { id: 'C', text: 'Keseimbangan kontras' },
      { id: 'D', text: 'Keseimbangan acak' },
    ],
    correctAnswer: 'A',
    explanation:
      'Keseimbangan simetris tercapai ketika susunan unsur-unsur visual di sebelah kiri dan kanan (atau atas dan bawah) sumbu tengah memiliki bentuk, ukuran, dan bobot visual yang sama persis seperti pantulan cermin.',
  },
  {
    id: 9,
    type: 'pg',
    elemen: 'Prinsip Seni Rupa',
    topic: 'Prinsip Irama dan Proporsi',
    difficulty: 'Sedang',
    text: 'Pada gambar tubuh manusia, ukuran kepala dibuat sebanding dengan ukuran badan, tangan, dan kaki agar tidak terlihat janggal (misalnya kepala tidak dibuat lebih besar daripada badan). Pengaturan perbandingan ukuran antarbagian objek dalam karya seni rupa tersebut menerapkan prinsip...',
    options: [
      { id: 'A', text: 'Irama (Rhythm)' },
      { id: 'B', text: 'Proporsi (Proportion)' },
      { id: 'C', text: 'Keselarasan (Harmony)' },
      { id: 'D', text: 'Penekanan (Emphasis)' },
    ],
    correctAnswer: 'B',
    explanation:
      'Proporsi adalah prinsip perbandingan ukuran antarbagian dalam satu objek atau antarbenda dalam suatu komposisi agar terlihat wajar, serasi, dan realistis.',
  },
  {
    id: 10,
    type: 'pg',
    elemen: 'Prinsip Seni Rupa',
    topic: 'Prinsip Penekanan & Kontras pada Karya',
    difficulty: 'Sedang',
    imageUrl: imgPrinsipSeni,
    imageCaption: 'Karya Ragam Hias Ornamen Bunga',
    text: 'Perhatikan karya ragam hias dekoratif di atas! Bunga berwarna kuning-jingga cerah diletakkan di bagian tengah dan dikelilingi oleh sulur daun bernuansa biru serta hijau kebiruan. Pemilihan warna bunga yang sangat mencolok dan berbeda dari warna latarnya merupakan penerapan prinsip...',
    options: [
      { id: 'A', text: 'Penekanan dan kontras sebagai pusat perhatian (focal point)' },
      { id: 'B', text: 'Keseimbangan asimetris karena warna berbeda-beda' },
      { id: 'C', text: 'Tekstur nyata yang dibuat dengan menempelkan daun kering' },
      { id: 'D', text: 'Proporsi acak tanpa pola pengulangan garis lengkung' },
    ],
    correctAnswer: 'A',
    explanation:
      'Warna hangat kuning-jingga yang cerah di tengah warna dingin biru-hijau menciptakan kontras yang kuat sekaligus berfungsi sebagai penekanan (emphasis/pusat perhatian), sehingga mata pengamat langsung tertuju ke bunga di bagian tengah.',
  },

  // --- BAB 3: SIMPUL (ID 11 - 15) ---
  {
    id: 11,
    type: 'pg',
    elemen: 'Simpul',
    topic: 'Pengertian, Fungsi, Alat, & Bahan Simpul',
    difficulty: 'Mudah',
    text: 'Ikatan pada tali atau benang yang dibuat dengan teknik melilitkan, melingkarkan, atau menyilangkan tali secara teratur untuk menghubungkan tali dengan tali atau tali dengan benda lain disebut...',
    options: [
      { id: 'A', text: 'Anyaman' },
      { id: 'B', text: 'Simpul' },
      { id: 'C', text: 'Tenunan' },
      { id: 'D', text: 'Sulaman' },
    ],
    correctAnswer: 'B',
    explanation:
      'Simpul adalah bentuk ikatan pada tali atau benang yang dibuat untuk menyambung, mengikat, menahan beban, maupun membentuk pola dekoratif dalam karya kerajinan.',
  },
  {
    id: 12,
    type: 'pg',
    elemen: 'Simpul',
    topic: 'Perbedaan Simpul Hidup dan Simpul Mati',
    difficulty: 'Mudah',
    text: 'Simpul yang sering digunakan untuk menyambung dua utas tali yang sama besar dan tidak licin, memiliki ikatan yang kuat agar tidak mudah lepas saat ditarik, serta masih relatif mudah dibuka kembali jika ditekan lipatannya adalah...',
    options: [
      { id: 'A', text: 'Simpul rantai' },
      { id: 'B', text: 'Simpul jangkar' },
      { id: 'C', text: 'Simpul mati' },
      { id: 'D', text: 'Simpul pangkal' },
    ],
    correctAnswer: 'C',
    explanation:
      'Simpul mati berfungsi menyambung dua ujung tali yang sama besar dan tidak licin secara kuat dan rapi (misalnya pada tali perban atau pengikat bungkusan). Berbeda dengan simpul hidup yang sangat mudah terurai hanya dengan menarik salah satu ujung tali.',
  },
  {
    id: 13,
    type: 'pg',
    elemen: 'Simpul',
    topic: 'Identifikasi Simpul Pangkal dari Gambar',
    difficulty: 'Sedang',
    imageUrl: imgSimpulPangkal,
    imageCaption: 'Teknik Lilitan Simpul pada Tongkat Kayu',
    text: 'Perhatikan gambar simpul tali yang dililitkan pada batang kayu di atas! Tali melingkari kayu dengan satu bagian menyilang secara diagonal di atas lilitan bagian depan. Simpul dasar yang biasa digunakan sebagai simpul awal untuk mengikatkan tali pada tiang atau kayu tersebut adalah...',
    options: [
      { id: 'A', text: 'Simpul pangkal' },
      { id: 'B', text: 'Simpul rantai' },
      { id: 'C', text: 'Simpul hidup' },
      { id: 'D', text: 'Simpul mati' },
    ],
    correctAnswer: 'A',
    explanation:
      'Ciri khas simpul pangkal (clove hitch) adalah lilitan tali pada batang kayu/tiang yang saling menyilang di bagian depan dan terjepit rapi. Simpul ini digunakan untuk memulai atau mengakhiri ikatan pada tiang maupun tongkat kayu.',
  },
  {
    id: 14,
    type: 'pg',
    elemen: 'Simpul',
    topic: 'Simpul Jangkar dan Simpul Rantai',
    difficulty: 'Sedang',
    text: 'Dalam pembuatan gelang tali sederhana atau tali pengait, sering dibuat rangkaian simpul yang saling menyambung menyerupai mata rantai memanjang dan mudah ditarik memendek bila ujungnya dilepas. Jenis simpul yang dimaksud adalah...',
    options: [
      { id: 'A', text: 'Simpul pangkal' },
      { id: 'B', text: 'Simpul rantai' },
      { id: 'C', text: 'Simpul mati' },
      { id: 'D', text: 'Simpul anyam' },
    ],
    correctAnswer: 'B',
    explanation:
      'Simpul rantai dibuat dengan cara membuat lup (lingkaran tali) secara berulang-ulang dan saling mengait sehingga membentuk deretan menyerupai rantai. Selain memendekkan tali, simpul rantai sering dimanfaatkan untuk hiasan gelang atau tali tas.',
  },
  {
    id: 15,
    type: 'pg',
    elemen: 'Simpul',
    topic: 'Penerapan Simpul dalam Kerajinan Sederhana',
    difficulty: 'Sedang',
    text: 'Beni ingin menggantungkan tali utama pada ring besi gantungan kunci sebelum mulai menyimpul pola hiasan di bagian bawahnya. Agar tali terpasang seimbang menjadi dua helai panjang yang menggantung dari ring besi tersebut, simpul dasar paling tepat yang harus dibuat Beni di ring besi adalah...',
    options: [
      { id: 'A', text: 'Simpul jangkar (simpul kepala)' },
      { id: 'B', text: 'Simpul hidup' },
      { id: 'C', text: 'Simpul mati' },
      { id: 'D', text: 'Simpul rantai' },
    ],
    correctAnswer: 'A',
    explanation:
      'Simpul jangkar (atau disebut juga simpul kepala / lark’s head knot) adalah teknik melipat tali menjadi dua sama panjang lalu melingkarkannya pada ring atau kayu penggantung sehingga menghasilkan dua helai tali paralel yang siap disimpul.',
  },

  // --- BAB 4: MAKRAME (ID 16 - 18) ---
  {
    id: 16,
    type: 'pg',
    elemen: 'Makrame',
    topic: 'Pengertian dan Fungsi Makrame',
    difficulty: 'Mudah',
    text: 'Seni kerajinan tangan yang merangkai dan menyimpul tali-temali secara berulang membentuk pola-pola tertentu tanpa menggunakan jarum jahit atau mesin tenun sehingga menghasilkan karya fungsional maupun hiasan disebut...',
    options: [
      { id: 'A', text: 'Origami' },
      { id: 'B', text: 'Makrame' },
      { id: 'C', text: 'Mozaik' },
      { id: 'D', text: 'Kolase' },
    ],
    correctAnswer: 'B',
    explanation:
      'Makrame adalah kerajinan tangan menyimpul tali-temali (baik satu maupun beberapa utas tali) menjadi berbagai karya seperti gantungan pot, tas, hiasan dinding, gelang, dan ikat pinggang.',
  },
  {
    id: 17,
    type: 'pg',
    elemen: 'Makrame',
    topic: 'Alat, Bahan, dan Jenis Tali Makrame',
    difficulty: 'Mudah',
    text: 'Untuk membuat karya kerajinan makrame hiasan dinding agar terasa lembut di tangan, mudah dibentuk simpulnya, dan memiliki rumbai (tassel) yang rapi ketika disisir, jenis tali yang paling sering digunakan adalah...',
    options: [
      { id: 'A', text: 'Kawat tembaga dan tali baja' },
      { id: 'B', text: 'Tali katun (cotton rope) atau tali kur' },
      { id: 'C', text: 'Pita selotip plastik dan karet gelang' },
      { id: 'D', text: 'Benang jahit tipis dan senar pancing' },
    ],
    correctAnswer: 'B',
    explanation:
      'Tali katun (macrame cotton rope), tali kur, tali rami/goni, dan tali nilon adalah bahan utama pembuatan makrame karena lentur, kuat, mudah disimpul, dan seratnya tampak rapi.',
  },
  {
    id: 18,
    type: 'pg',
    elemen: 'Makrame',
    topic: 'Pola Susunan Simpul & Estetika Makrame',
    difficulty: 'Sedang',
    imageUrl: imgKaryaMakrame,
    imageCaption: 'Karya Kerajinan Makrame Hiasan Dinding',
    text: 'Amatilah karya makrame hiasan dinding di atas! Pada bagian atas seluruh tali dipasang berjajar rapi pada sebatang kayu bulat, lalu di bagian tengah dibentuk pola belah ketupat bersusun dan diakhiri rumbai lurus di bagian bawah. Unsur dan teknik dasar yang paling jelas tampak pada bagian awal pemasangan tali di kayu gantungan tersebut adalah...',
    options: [
      { id: 'A', text: 'Simpul jangkar (kepala) yang disusun sejajar dan berirama' },
      { id: 'B', text: 'Simpul hidup tunggal yang disambung dengan lem kayu' },
      { id: 'C', text: 'Teknik jahit silang menggunakan jarum sulam' },
      { id: 'D', text: 'Teknik cetak saring menggunakan pewarna tekstil' },
    ],
    correctAnswer: 'A',
    explanation:
      'Pada bagian atas kayu gantungan makrame, deretan tali dipasang dengan simpul jangkar (simpul kepala) secara sejajar dan berulang sehingga tercipta irama yang rapi sebelum masuk ke pola simpul pipih dan belah ketupat.',
  },

  // ============================================================================
  // PILIHAN GANDA KOMPLEKS (3 SOAL: ID 19 - 21)
  // Ketentuan: Kemungkinan lebih dari 1 jawaban benar, setiap soal memiliki 3 pilihan jawaban
  // ============================================================================
  {
    id: 19,
    type: 'pgk',
    elemen: 'Unsur Seni Rupa',
    topic: 'Klasifikasi Warna Primer, Sekunder, dan Tersier',
    difficulty: 'Sedang',
    text: 'Perhatikan penjelasan mengenai pengelompokan warna dalam seni rupa. Pilihlah SEMUA pernyataan yang BENAR! (Pilihan benar bisa lebih dari satu)',
    options: [
      { id: 'A', text: 'Warna primer terdiri atas merah, kuning, dan biru yang menjadi warna pokok' },
      { id: 'B', text: 'Warna hijau dihasilkan dari pencampuran warna primer kuning dan biru sehingga termasuk warna sekunder' },
      { id: 'C', text: 'Warna ungu dan jingga (oranye) termasuk kelompok warna primer karena tidak dapat dicampur' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      '• Pernyataan A BENAR: Merah, kuning, dan biru adalah warna primer.\n• Pernyataan B BENAR: Hijau (kuning + biru), jingga (merah + kuning), dan ungu (merah + biru) adalah warna sekunder.\n• Pernyataan C SALAH: Ungu dan jingga adalah warna sekunder hasil pencampuran warna primer.',
  },
  {
    id: 20,
    type: 'pgk',
    elemen: 'Prinsip Seni Rupa',
    topic: 'Analisis Unsur & Prinsip Karya Seni Rupa',
    difficulty: 'Sukar',
    imageUrl: imgPrinsipSeni,
    imageCaption: 'Karya Ragam Hias Ornamen Bunga',
    text: 'Amatilah kembali gambar karya ragam hias ornamen di atas! Berdasarkan pengamatan terhadap unsur dan prinsip seni rupa yang tampak, manakah pernyataan berikut yang bernilai BENAR? (Pilihan benar bisa lebih dari satu)',
    options: [
      { id: 'A', text: 'Karya menggunakan prinsip keseimbangan simetris karena sisi kiri dan kanan memiliki bentuk sulur yang seimbang' },
      { id: 'B', text: 'Pengulangan lekukan sulur daun dan gelombang biru secara teratur membentuk prinsip irama yang harmonis' },
      { id: 'C', text: 'Garis lengkung yang mendominasi seluruh ornamen membuat karya terasa menyatu dan selaras' },
    ],
    correctAnswer: ['A', 'B', 'C'],
    explanation:
      'Ketiga pernyataan benar:\n• Sisi kiri-kanan dan atas-bawah simetris (A Benar).\n• Pengulangan bentuk sulur dan gelombang menciptakan irama teratur (B Benar).\n• Dominasi garis lengkung dan palet warna dingin yang berpadu dengan pusat bunga menciptakan kesatuan dan keselarasan (C Benar).',
  },
  {
    id: 21,
    type: 'pgk',
    elemen: 'Makrame',
    topic: 'Alat, Bahan, dan Jenis Tali Pembuatan Makrame',
    difficulty: 'Sedang',
    text: 'Siti dan kelompoknya akan membuat proyek kerajinan makrame berupa gantungan pot tanaman di kelas VI. Manakah dari perlengkapan dan bahan berikut yang TEPAT disiapkan untuk membuat makrame tersebut? (Pilihan jawaban benar bisa lebih dari satu)',
    options: [
      { id: 'A', text: 'Tali katun atau tali kur yang kuat dan lentur agar simpul rapi serta mampu menahan pot' },
      { id: 'B', text: 'Gunting tajam, meteran pengukur, dan ring gantungan atau batang kayu sebagai penumpu awal' },
      { id: 'C', text: 'Pahat kayu, palu besi, dan kuas cat minyak sebagai alat utama menyimpul tali' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      '• A BENAR: Tali katun, tali kur, atau tali nilon kuat dan lentur untuk gantungan pot makrame.\n• B BENAR: Gunting, meteran, serta ring/kayu penumpu adalah alat utama membuat makrame.\n• C SALAH: Pahat, palu besi, dan kuas cat minyak adalah alat seni ukir dan seni lukis, bukan alat pembuatan makrame.',
  },

  // ============================================================================
  // PILIHAN GANDA KOMPLEKS KATEGORI (9 SOAL: ID 22 - 30)
  // Ketentuan: Setiap soal memiliki 3 deskripsi pernyataan untuk direspons Benar / Salah
  // ============================================================================
  {
    id: 22,
    type: 'pgk_kategori',
    elemen: 'Unsur Seni Rupa',
    topic: 'Analisis Unsur Seni Rupa pada Gambar Kendi & Bola',
    difficulty: 'Sedang',
    imageUrl: imgGelapTerang,
    imageCaption: 'Gambar Kendi dan Bola dengan Teknik Arsir',
    text: 'Perhatikan gambar kendi dan bola yang digambar dengan teknik arsir di atas. Tentukan kebenaran dari masing-masing pernyataan mengenai unsur seni rupa pada gambar tersebut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Cahaya pada gambar tersebut datang dari arah kiri atas karena bagian sisi kiri atas kendi dan bola tampak paling terang.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Kendi dan bola pada gambar menampilkan kesan bentuk tiga dimensi (volume) berkat perpaduan garis kontur dan gradasi gelap terang.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Gambar tersebut hanya menggunakan warna sekunder dan warna tersier tanpa unsur garis maupun bayangan.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Sisi kiri atas kendi dan bola memiliki bagian paling terang (highlight), menandakan arah datang cahaya dari kiri atas (BENAR).\n2. Gradasi gelap terang dan bayangan jatuh di meja menghadirkan kesan volume 3D dan ruang (BENAR).\n3. Gambar dibuat menggunakan arsiran pensil monokrom (hitam-putih-abu) yang jelas menonjolkan unsur garis dan bayangan gelap terang, bukan warna sekunder/tersier (SALAH).',
  },
  {
    id: 23,
    type: 'pgk_kategori',
    elemen: 'Prinsip Seni Rupa',
    topic: 'Konsep Prinsip Keseimbangan, Irama, dan Proporsi',
    difficulty: 'Mudah',
    text: 'Dalam menyusun sebuah gambar atau karya seni rupa agar tampak indah dan enak dipandang, perupa perlu memperhatikan prinsip-prinsip seni rupa. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Keseimbangan asimetris terjadi ketika susunan objek di sisi kiri dan kanan tidak sama persis bentuknya, tetapi tetap terasa seimbang bobot visualnya.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Prinsip irama (rhythm) dapat diciptakan melalui pengulangan bentuk, garis, atau warna secara teratur dalam sebuah karya.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Prinsip keselarasan (harmony) berarti membuat seluruh elemen warna dan bentuk saling bertabrakan keras tanpa keterkaitan satu sama lain.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Keseimbangan asimetris menyusun objek berbeda ukuran/bentuk di kiri dan kanan namun tetap seimbang secara visual (BENAR).\n2. Irama dibentuk lewat pengulangan unsur secara teratur maupun bervariasi (BENAR).\n3. Keselarasan (harmony) justru bertujuan memadukan unsur agar terasa serasi, nyaman, dan tidak saling bertabrakan (SALAH).',
  },
  {
    id: 24,
    type: 'pgk_kategori',
    elemen: 'Prinsip Seni Rupa',
    topic: 'Kesesuaian Unsur dan Prinsip dalam Karya Poster',
    difficulty: 'Sedang',
    text: 'Kelas VI SD N 3 Dangintukadaya mengadakan lomba membuat poster bertema "Jaga Kebersihan Lingkungan". Raka menggunakan huruf judul yang besar dan warna merah cerah di atas latar biru muda yang tenang, serta menata gambar tempat sampah dan tanaman secara rapi. Tentukan kebenaran pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Penggunaan huruf judul berukuran besar dengan warna merah di atas latar biru muda menerapkan prinsip penekanan dan kontras agar pesan utama mudah terbaca.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Menata gambar tempat sampah yang ukurannya jauh lebih besar daripada gedung sekolah di sampingnya menunjukkan penerapan prinsip proporsi yang sangat realistis.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Kesesuaian antara gambar ilustrasi kebersihan, teks ajakan, dan warna yang digunakan mendukung tercapainya prinsip kesatuan (unity).',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Warna merah mencolok di atas biru muda dan ukuran teks besar adalah penerapan penekanan dan kontras (BENAR).\n2. Tempat sampah jauh lebih besar daripada gedung sekolah adalah ketidakwajaran ukuran (proporsi tidak realistis) (SALAH).\n3. Ilustrasi, teks, dan warna yang selaras tema mewujudkan prinsip kesatuan (BENAR).',
  },
  {
    id: 25,
    type: 'pgk_kategori',
    elemen: 'Simpul',
    topic: 'Karakteristik dan Fungsi Simpul Hidup, Mati, & Rantai',
    difficulty: 'Mudah',
    text: 'Setiap jenis simpul dasar memiliki karakteristik ikatan dan fungsi yang berbeda-beda dalam kehidupan sehari-hari maupun kerajinan. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Simpul hidup mudah dilepaskan kembali hanya dengan menarik salah satu ujung tali sehingga cocok digunakan untuk mengikat tali sepatu sementara.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Simpul mati umumnya digunakan untuk menyambung dua utas tali yang sama besar dan membutuhkan ikatan yang kuat agar tidak bergeser.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Simpul rantai hanya dapat dibuat dengan cara memotong tali menjadi potongan kecil lalu menempelkannya menggunakan lem.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Simpul hidup memiliki ciri mudah dibuka saat salah satu ujung ditarik (BENAR).\n2. Simpul mati dipakai menyambung dua tali sama besar secara kokoh (BENAR).\n3. Simpul rantai dibuat dengan merangkai lup/lingkaran tali saling mengait tanpa dipotong-potong atau dilem (SALAH).',
  },
  {
    id: 26,
    type: 'pgk_kategori',
    elemen: 'Simpul',
    topic: 'Teknik Pembuatan & Penerapan Simpul Pangkal & Jangkar',
    difficulty: 'Sedang',
    text: 'Dalam membuat kerajinan sederhana dan kegiatan kepramukaan di sekolah, siswa sering mempraktikkan simpul pangkal dan simpul jangkar. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Simpul pangkal dibuat dengan melilitkan tali pada tiang atau tongkat kayu hingga membentuk silangan diagonal di tengah lilitan.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Simpul jangkar dibuat dengan melipat tali menjadi dua bagian, melingkarkannya pada benda penumpu (kayu/ring), lalu memasukkan kedua ujung tali melalui lipatan.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Dalam pembuatan makrame, simpul jangkar sama sekali tidak boleh digunakan untuk memasang tali pada kayu penggantung.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Simpul pangkal berciri lilitan tali dengan silangan diagonal di bagian depan tiang/kayu (BENAR).\n2. Cara membuat simpul jangkar adalah melipat tali dan memasukkan kedua ujung melalui lup lipatan di atas penumpu (BENAR).\n3. Simpul jangkar justru merupakan simpul awal paling umum (simpul kepala) untuk memasang tali ke kayu/ring makrame (SALAH).',
  },
  {
    id: 27,
    type: 'pgk_kategori',
    elemen: 'Makrame',
    topic: 'Tahapan Pembuatan Karya Kerajinan Makrame',
    difficulty: 'Sedang',
    text: 'Agar proses pembuatan karya kerajinan makrame berjalan lancar dan hasilnya simetris serta rapi, perajin mengikuti tahapan kerja secara runtut. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Langkah awal sebelum menyimpul adalah menentukan desain/pola karya, mengukur, dan memotong tali sesuai panjang kebutuhan ditambah cadangan simpul.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Tahap pemasangan tali dasar pada kayu atau ring gantungan umumnya dilakukan menggunakan simpul jangkar (simpul kepala) secara berjajar.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Tahap penyelesaian akhir (finishing) pada makrame adalah merapikan ujung rumbai dengan gunting dan menyisir serat tali jika diperlukan.',
        correctAnswer: true,
      },
    ],
    explanation:
      'Ketiga tahapan pembuatan makrame tersebut BENAR dan berurutan: (1) Perencanaan desain, pengukuran, serta pemotongan tali; (2) Pemasangan tali dasar ke kayu/ring dengan simpul jangkar; (3) Penyimpulan pola badan karya; dan (4) Finishing berupa merapikan serta menyisir rumbai.',
  },
  {
    id: 28,
    type: 'pgk_kategori',
    elemen: 'Makrame',
    topic: 'Teknik Dasar dan Pola Susunan Simpul Makrame',
    difficulty: 'Sukar',
    text: 'Karya makrame tersusun atas kombinasi berbagai teknik dasar simpul sehingga terbentuk pola geometris yang indah. Tentukan kebenaran dari masing-masing pernyataan berikut mengenai pola simpul makrame (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Simpul pipih (simpul ganda / square knot) menggunakan empat helai tali, yaitu dua tali tengah sebagai pengisi (poros) dan dua tali tepi kanan-kiri sebagai penyimpul.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Jika langkah simpul setengah pipih dilakukan terus-menerus dari sisi yang sama (tidak bergantian kanan-kiri), susunan simpul akan melintir membentuk pola spiral (pilin).',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Dalam membuat makrame pola belah ketupat, jarak dan tarikan simpul harus dibuat acak tidak teratur agar bentuk ketupatnya terlihat simetris.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Simpul pipih/ganda memakai 4 helai tali (2 tali poros di tengah, 2 tali kerja di kiri-kanan) (BENAR).\n2. Menyimpul satu arah berulang pada setengah simpul pipih menghasilkan pola spiral berpilin (BENAR).\n3. Agar pola belah ketupat simetris dan rapi, tarikan tangan dan jarak antar simpul harus konsisten/terukur, bukan acak (SALAH).',
  },
  {
    id: 29,
    type: 'pgk_kategori',
    elemen: 'Makrame',
    topic: 'Analisis Nilai Estetika dan Fungsi Karya Makrame',
    difficulty: 'Sedang',
    imageUrl: imgKaryaMakrame,
    imageCaption: 'Karya Kerajinan Makrame Hiasan Dinding',
    text: 'Amatilah gambar karya makrame hiasan dinding di atas! Berdasarkan analisis nilai estetika (keindahan) dan fungsi karya kerajinan tersebut, tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Karya makrame pada gambar memiliki fungsi hias (estetika) utama untuk memperindah tampilan dinding ruangan agar terasa hangat dan artistik.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Susunan pola simpul pipih mendatar di bagian atas, jalinan belah ketupat di tengah, serta rumbai lurus di bawah menunjukkan keterpaduan irama dan keseimbangan simetris.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Kerajinan makrame hanya memiliki fungsi hiasan dinding semata dan tidak pernah bisa dibuat menjadi barang fungsional seperti tas atau gantungan pot.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Karya makrame hiasan dinding berfungsi memperindah ruangan (fungsi estetis/hias) (BENAR).\n2. Komposisi pola belah ketupat di tengah, baris simpul atas, dan rumbai bawah menunjukkan irama pengulangan serta keseimbangan simetris (BENAR).\n3. Selain fungsi hias, makrame juga sangat sering dibuat menjadi benda fungsi pakai seperti tas jinjing, gantungan pot, tatakan gelas, dan ikat pinggang (SALAH).',
  },
  {
    id: 30,
    type: 'pgk_kategori',
    elemen: 'Makrame',
    topic: 'Keterkaitan Unsur & Prinsip Seni Rupa dalam Makrame',
    difficulty: 'Sukar',
    text: 'Sebuah karya kerajinan makrame tidak terlepas dari penerapan unsur-unsur dan prinsip-prinsip seni rupa. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Permukaan tali katun yang berpilin dan timbul saat disimpul menghasilkan tekstur nyata yang dapat dirasakan langsung oleh indra peraba.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Pengulangan pola simpul yang sama secara berderet dari kiri ke kanan pada hiasan makrame merupakan penerapan prinsip irama (rhythm).',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Menggunakan satu jenis warna tali krem alami pada keseluruhan karya makrame menyebabkan karya kehilangan unsur bentuk dan tidak memiliki tekstur sama sekali.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Jalinan simpul tali pada makrame menimbulkan tekstur nyata yang dapat dilihat dan diraba (BENAR).\n2. Pengulangan motif simpul yang teratur menghasilkan prinsip irama (BENAR).\n3. Karya monokrom (satu warna krem) tetap memiliki unsur bentuk tiga dimensi dan tekstur nyata yang kuat dari anyaman simpulnya (SALAH).',
  },
];
