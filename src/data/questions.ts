import type { QuestionItem, SlideGroup } from '../types/exam';

/**
 * Seluruh 20 soal diekstrak langsung dari dokumen PDF sumber:
 * PENGETAHUAN_KUANTITATIF._86107047.pdf (PROSUS INTEN — Halaman 22–26, 20 soal).
 * Urutan, redaksi, simbol, stimulus, gambar, tabel, jumlah pilihan, dan label pilihan
 * dipertahankan sesuai PDF asli.
 *
 * Pengelompokan slide:
 * - Soal 6, 7, 8 memakai stimulus bersama -> digabung dalam 1 slide kelompok.
 * - Soal 9, 10, 11 memakai stimulus dan gambar segitiga PQR bersama -> digabung dalam 1 slide kelompok.
 * - Soal lainnya tampil 1 soal per slide.
 * Total: 16 slide untuk 20 soal.
 */
export const EXAM_SLIDES: SlideGroup[] = [
  {
    id: 'slide-1',
    title: 'Soal 1',
    navLabel: '1',
    pdfPageLabel: 'Hal. 1 PDF',
    motivation: 'Jangan menyerah, angka saja bisa dihitung, masa masa depan tidak?',
    questions: [
      {
        number: 1,
        type: 'multiple_choice',
        raschDifficulty: -1.1,
        topic: 'Akar dan Operasi Pecahan',
        prompt: 'Jika $\\sqrt{d} \\div 10 = \\frac{3}{5}$, nilai $d$ sama dengan ...',
        options: [
          { label: 'A', content: '$6$', spokenText: '6' },
          { label: 'B', content: '$9$', spokenText: '9' },
          { label: 'C', content: '$12$', spokenText: '12' },
          { label: 'D', content: '$25$', spokenText: '25' },
          { label: 'E', content: '$36$', spokenText: '36' },
        ],
        correctAnswer: 'E',
        spokenQuestion: 'Jika akar d dibagi 10 sama dengan 3 per 5, nilai d sama dengan ...',
        lang: 'id',
        explanation: {
          formal: {
            concept: 'Persamaan aljabar sederhana yang melibatkan operasi pembagian, pecahan, dan bentuk akar kuadrat.',
            known: ['$\\sqrt{d} \\div 10 = \\frac{3}{5}$'],
            asked: 'Nilai $d$.',
            formula: 'Jika $\\frac{a}{b} = c$ maka $a = b \\times c$; dan jika $\\sqrt{d} = k$ (dengan $k \\ge 0$) maka $d = k^2$.',
            steps: [
              'Ubah bentuk pembagian menjadi pecahan: $\\frac{\\sqrt{d}}{10} = \\frac{3}{5}$.',
              'Kalikan kedua ruas dengan $10$: $\\sqrt{d} = \\frac{3}{5} \\times 10 = 3 \\times 2 = 6$.',
              'Kuadratkan kedua ruas untuk memperoleh nilai $d$: $(\\sqrt{d})^2 = 6^2 \\implies d = 36$.',
              'Verifikasi: $\\sqrt{36} \\div 10 = 6 \\div 10 = \\frac{3}{5}$ (sesuai).',
            ],
            whyCorrect: 'Karena akar kuadrat dari $36$ adalah $6$, dan $6$ dibagi $10$ tepat menghasilkan $\\frac{3}{5}$, maka pilihan E benar.',
            whyOthersWrong: [
              'A ($6$) adalah nilai $\\sqrt{d}$, bukan nilai $d$ (lupa mengkuadratkan).',
              'B ($9$), C ($12$), dan D ($25$) menghasilkan $\\frac{3}{10}$, $\\frac{2\\sqrt{3}}{10}$, dan $\\frac{1}{2}$ ketika dibagi $10$.',
            ],
          },
          fastTrack: {
            strategyTitle: 'Samakan Penyebut ke 10',
            steps: [
              'Ubah $\\frac{3}{5}$ menjadi pecahan berpenyebut $10$: $\\frac{3}{5} = \\frac{6}{10}$.',
              'Langsung terlihat $\\sqrt{d} = 6$, sehingga $d = 6^2 = 36$.',
            ],
            snbtTip: 'Selalu cek apakah yang ditanya $\\sqrt{d}$ atau $d$ — jebakan tersering SNBT ada pada pilihan A ($6$).',
          },
          conclusion: {
            answerLabel: 'E. 36',
            reminder: 'Setelah menemukan nilai bentuk akar, jangan lupa mengkuadratkan kedua ruas jika yang diminta adalah variabel di dalam akar.',
          },
          spokenFormal:
            'Diketahui akar d dibagi 10 sama dengan 3 per 5. Kalikan kedua ruas dengan 10 sehingga diperoleh akar d sama dengan 6. Kemudian kuadratkan kedua ruas untuk mendapatkan d sama dengan 6 kuadrat yaitu 36. Pilihan A yaitu 6 salah karena itu masih nilai akar d.',
          spokenFastTrack:
            'Cara cepat: samakan penyebut 3 per 5 menjadi 6 per 10. Maka pembilangnya langsung akar d sama dengan 6, sehingga d sama dengan 36.',
        },
      },
    ],
  },
  {
    id: 'slide-2',
    title: 'Soal 2',
    navLabel: '2',
    pdfPageLabel: 'Hal. 1 PDF',
    motivation: 'Salah hitung boleh, salah menyerah jangan!',
    questions: [
      {
        number: 2,
        type: 'multiple_choice',
        raschDifficulty: -0.95,
        topic: 'Fungsi Kuadrat',
        prompt: 'Titik $P(-1, 5)$ terletak pada grafik fungsi $f(x) = ax^2 + x + 3$.\nNilai $a$ sama dengan ...',
        options: [
          { label: 'A', content: '$1$', spokenText: '1' },
          { label: 'B', content: '$2$', spokenText: '2' },
          { label: 'C', content: '$3$', spokenText: '3' },
          { label: 'D', content: '$4$', spokenText: '4' },
          { label: 'E', content: '$5$', spokenText: '5' },
        ],
        correctAnswer: 'C',
        spokenQuestion: 'Titik P negatif 1 koma 5 terletak pada grafik fungsi f x sama dengan a x kuadrat ditambah x ditambah 3. Nilai a sama dengan ...',
        lang: 'id',
        explanation: {
          formal: {
            concept: 'Substitusi titik koordinat yang terletak pada kurva fungsi kuadrat.',
            known: [
              'Titik $P(x, y) = (-1, 5)$ terletak pada grafik $f(x)$.',
              '$f(x) = ax^2 + x + 3$.',
            ],
            asked: 'Nilai koefisien $a$.',
            formula: 'Jika titik $(x_0, y_0)$ terletak pada grafik $y = f(x)$, maka $f(x_0) = y_0$.',
            steps: [
              'Substitusikan $x = -1$ dan $f(-1) = 5$ ke persamaan fungsi.',
              '$a(-1)^2 + (-1) + 3 = 5$.',
              'Ingat bahwa $(-1)^2 = 1$, sehingga: $a(1) - 1 + 3 = 5$.',
              'Sederhanakan ruas kiri: $a + 2 = 5$.',
              'Kurangi kedua ruas dengan $2$: $a = 5 - 2 = 3$.',
            ],
            whyCorrect: 'Cek kembali: untuk $a = 3$, $f(-1) = 3(1) - 1 + 3 = 5$, tepat sesuai ordinat titik $P(-1, 5)$.',
            whyOthersWrong: [
              'A ($1$) muncul jika keliru menganggap $(-1)^2 = -1$ atau salah tanda saat memindahkan $+3$ dan $-1$.',
              'E ($5$) adalah nilai $y$ titik $P$, bukan nilai $a$.',
            ],
          },
          fastTrack: {
            strategyTitle: 'Hitung Cepat x = -1',
            steps: [
              'Untuk $x = -1$: tanda pangkat genap tetap positif, pangkat ganjil jadi negatif.',
              'Langsung tulis: $a - 1 + 3 = 5 \\implies a + 2 = 5 \\implies a = 3$.',
            ],
            snbtTip: 'Hati-hati dengan tanda negatif di dalam kurung: $(-1)^2 = +1$, bukan $-1$.',
          },
          conclusion: {
            answerLabel: 'C. 3',
            reminder: 'Setiap titik yang dilalui grafik fungsi selalu memenuhi persamaan y sama dengan f(x).',
          },
          spokenFormal:
            'Karena titik P negatif 1 koma 5 terletak pada grafik fungsi, maka f negatif 1 sama dengan 5. Substitusi x sama dengan negatif 1 menghasilkan a dikali negatif 1 kuadrat, ditambah negatif 1, ditambah 3, sama dengan 5. Karena negatif 1 kuadrat adalah 1, diperoleh a ditambah 2 sama dengan 5, sehingga a sama dengan 3.',
          spokenFastTrack:
            'Cara cepat: pada x sama dengan negatif 1, suku kuadrat positif dan suku linear negatif. Jadi langsung a minus 1 tambah 3 sama dengan 5, maka a sama dengan 3.',
        },
      },
    ],
  },
  {
    id: 'slide-3',
    title: 'Soal 3',
    navLabel: '3',
    pdfPageLabel: 'Hal. 1 PDF',
    motivation: 'Calon mahasiswa PTN tidak takut melihat variabel x.',
    questions: [
      {
        number: 3,
        type: 'multiple_choice',
        raschDifficulty: -0.85,
        topic: 'Pengurutan Data dan Operasi Hitung',
        prompt:
          'Delapan bilangan yaitu $3, 8, 1, 5, 3, 4, 9, 7$ diurutkan dari yang terkecil hingga terbesar. Jika $a, b,$ dan $c$ berturut-turut merepresentasikan bilangan pada posisi ke-1, ke-2, dan ke-3 setelah diurutkan, nilai $a + (b \\times c)$ sama dengan ...',
        options: [
          { label: 'A', content: '$26$', spokenText: '26' },
          { label: 'B', content: '$23$', spokenText: '23' },
          { label: 'C', content: '$20$', spokenText: '20' },
          { label: 'D', content: '$15$', spokenText: '15' },
          { label: 'E', content: '$10$', spokenText: '10' },
        ],
        correctAnswer: 'E',
        spokenQuestion:
          'Delapan bilangan yaitu 3, 8, 1, 5, 3, 4, 9, 7 diurutkan dari yang terkecil hingga terbesar. Jika a, b, dan c berturut-turut merepresentasikan bilangan pada posisi ke-1, ke-2, dan ke-3 setelah diurutkan, nilai a ditambah hasil kali b dan c sama dengan ...',
        lang: 'id',
        explanation: {
          formal: {
            concept: 'Pengurutan data tunggal dengan memperhatikan bilangan berulang (duplikat) dan prioritas operasi hitung.',
            known: [
              'Data awal: $3, 8, 1, 5, 3, 4, 9, 7$ (8 bilangan).',
              '$a, b, c$ berturut-turut adalah data ke-1, ke-2, dan ke-3 setelah diurutkan naik.',
            ],
            asked: 'Nilai $a + (b \\times c)$.',
            steps: [
              'Urutkan seluruh 8 bilangan dari terkecil ke terbesar (pastikan angka $3$ yang muncul dua kali ditulis dua kali): $1, 3, 3, 4, 5, 7, 8, 9$.',
              'Identifikasi posisi: $a = 1$ (ke-1), $b = 3$ (ke-2), dan $c = 3$ (ke-3).',
              'Hitung nilai operasi: $a + (b \\times c) = 1 + (3 \\times 3) = 1 + 9 = 10$.',
            ],
            whyCorrect: 'Setelah pengurutan yang tepat termasuk angka berulang, tiga bilangan pertama adalah $1, 3, 3$, sehingga $1 + (3 \\times 3) = 10$.',
            whyOthersWrong: [
              'D ($15$) muncul jika angka $3$ yang kembar hanya ditulis sekali sehingga posisi ke-3 menjadi $4$: $1 + 3 \\times 4 = 13$ (atau salah hitung lain).',
              'A ($26$) muncul jika mengabaikan pengurutan ($3 + 8 \\times 1 = 11$) atau salah mengambil 3 angka terbesar.',
            ],
          },
          fastTrack: {
            strategyTitle: 'Cari 3 Terkecil Saja',
            steps: [
              'Tidak perlu mengurutkan sampai $9$! Cukup tandai 3 angka paling kecil dari daftar: $1$, $3$, dan $3$.',
              'Langsung hitung $1 + (3 \\times 3) = 10$.',
            ],
            snbtTip: 'Selalu hitung ulang frekuensi bilangan yang sama agar tidak terlewat saat mengurutkan data.',
          },
          conclusion: {
            answerLabel: 'E. 10',
            reminder: 'Bilangan yang muncul lebih dari satu kali wajib tetap dicantumkan sesuai jumlah kemunculannya.',
          },
          spokenFormal:
            'Urutkan delapan bilangan dari yang terkecil ke terbesar dengan tetap menuliskan angka 3 dua kali, yaitu 1, 3, 3, 4, 5, 7, 8, 9. Sehingga a sama dengan 1, b sama dengan 3, dan c sama dengan 3. Nilai a ditambah b kali c adalah 1 ditambah 3 kali 3, sama dengan 1 ditambah 9, yaitu 10.',
          spokenFastTrack:
            'Cara cepat: tidak usah mengurutkan semuanya. Ambil saja tiga angka terkecilnya yaitu 1, 3, dan 3. Langsung hitung 1 ditambah 9 sama dengan 10.',
        },
      },
    ],
  },
  {
    id: 'slide-4',
    title: 'Soal 4',
    navLabel: '4',
    pdfPageLabel: 'Hal. 1 PDF',
    motivation: 'Kalau soal terasa sulit, ingat biaya UKT menunggu perjuanganmu!',
    questions: [
      {
        number: 4,
        type: 'multiple_choice',
        raschDifficulty: 0.35,
        topic: 'Geometri & Kombinatorika Hitung Bangun',
        prompt: 'Banyaknya segitiga pada bangun datar di bawah adalah ...',
        stimulusImage: {
          src: '/assets/stimuli/soal-4-grid.png',
          alt: 'Bangun datar segitiga siku-siku berkoordinat dari (0,0) sampai (0,4) dan (4,4) dengan garis-garis vertikal dan horizontal membentuk kisi segitiga',
          caption: 'Gambar asli soal dari PDF',
          spokenDescription:
            'Gambar bangun datar berbentuk segitiga siku-siku besar dengan titik sudut di (0,0), (0,4), dan (4,4). Di dalamnya terdapat garis vertikal x sama dengan 1, 2, dan 3 dari sisi miring ke atas, serta garis horizontal y sama dengan 1, 2, dan 3 dari sumbu vertikal ke sisi miring.',
          maxWidthClass: 'max-w-[360px]',
        },
        options: [
          { label: 'A', content: '$8$', spokenText: '8' },
          { label: 'B', content: '$9$', spokenText: '9' },
          { label: 'C', content: '$10$', spokenText: '10' },
          { label: 'D', content: '$11$', spokenText: '11' },
          { label: 'E', content: '$12$', spokenText: '12' },
        ],
        correctAnswer: 'C',
        spokenQuestion: 'Banyaknya segitiga pada bangun datar di bawah adalah ...',
        lang: 'id',
        explanation: {
          formal: {
            concept: 'Pencacahan bangun geometri (segitiga) secara sistematis menggunakan pasangan koordinat sudut siku-siku atau ukuran sisi.',
            known: [
              'Sisi miring terletak pada garis $y = x$ dari $(0,0)$ hingga $(4,4)$.',
              'Garis vertikal: $x = 0, 1, 2, 3$.',
              'Garis horizontal: $y = 1, 2, 3, 4$.',
            ],
            asked: 'Banyaknya seluruh segitiga (kecil maupun gabungan) pada bangun tersebut.',
            formula: 'Setiap segitiga siku-siku ditentukan secara unik oleh titik sudut siku-sikunya $(c, r)$ dengan $0 \\le c < r \\le 4$, dengan titik sudut lain $(c, c)$ dan $(r, r)$.',
            steps: [
              'Karena tidak ada garis miring selain $y = x$, setiap segitiga wajib memiliki 1 sisi vertikal ($x = c$), 1 sisi horizontal ($y = r$), dan 1 sisi miring pada $y = x$.',
              'Hitung berdasarkan posisi garis vertikal $x = c$ (atau ukuran panjang sisi siku-siku $r - c$):',
              '• Ukuran $1 \\times 1$: $\\triangle(0,0)(0,1)(1,1)$, $\\triangle(1,1)(1,2)(2,2)$, $\\triangle(2,2)(2,3)(3,3)$, $\\triangle(3,3)(3,4)(4,4)$ $\\rightarrow$ **4 segitiga**.',
              '• Ukuran $2 \\times 2$: $\\triangle(0,0)(0,2)(2,2)$, $\\triangle(1,1)(1,3)(3,3)$, $\\triangle(2,2)(2,4)(4,4)$ $\\rightarrow$ **3 segitiga**.',
              '• Ukuran $3 \\times 3$: $\\triangle(0,0)(0,3)(3,3)$, $\\triangle(1,1)(1,4)(4,4)$ $\\rightarrow$ **2 segitiga**.',
              '• Ukuran $4 \\times 4$: $\\triangle(0,0)(0,4)(4,4)$ $\\rightarrow$ **1 segitiga**.',
              'Total seluruh segitiga $= 4 + 3 + 2 + 1 = 10$ segitiga.',
            ],
            whyCorrect: 'Semua pasangan $(c, r)$ dari himpunan $\\{0, 1, 2, 3, 4\\}$ dengan $c < r$ membentuk tepat $\\binom{5}{2} = 10$ segitiga yang berbeda dan tidak ada segitiga lain karena hanya ada satu garis diagonal.',
            whyOthersWrong: [
              'Pilihan A ($8$) dan B ($9$) kurang menghitung segitiga gabungan ukuran $2 \\times 2$ atau $3 \\times 3$.',
              'Pilihan D ($11$) dan E ($12$) kelebihan hitung (misalnya menghitung daerah persegi atau trapesium sebagai segitiga).',
            ],
          },
          fastTrack: {
            strategyTitle: 'Kombinasi 2 Titik pada Sisi Miring',
            steps: [
              'Ada $5$ titik pada garis miring $y = x$: $(0,0), (1,1), (2,2), (3,3), (4,4)$.',
              'Setiap pemilihan $2$ titik berbeda di sisi miring otomatis membentuk tepat $1$ segitiga siku-siku dengan garis vertikal dan horizontal yang ada.',
              'Maka banyaknya segitiga $= C(5, 2) = \\frac{5 \\times 4}{2} = 10$.',
            ],
            snbtTip: 'Untuk kisi segitiga siku-siku berukuran $n$ dengan satu garis miring seperti ini, rumusnya selalu $\\binom{n+1}{2} = 1 + 2 + \\dots + n$.',
          },
          conclusion: {
            answerLabel: 'C. 10',
            reminder: 'Mengelompokkan bangun berdasarkan ukuran atau memilih 2 titik pada diagonal menjamin hitungan bebas dobel dan bebas terlewat.',
          },
          spokenFormal:
            'Setiap segitiga pada gambar memiliki satu sisi vertikal, satu sisi horizontal, dan satu sisi miring pada garis y sama dengan x. Jika dikelompokkan berdasarkan ukuran: segitiga ukuran 1 kali 1 ada 4 buah, ukuran 2 kali 2 ada 3 buah, ukuran 3 kali 3 ada 2 buah, dan ukuran 4 kali 4 ada 1 buah. Totalnya 4 tambah 3 tambah 2 tambah 1 sama dengan 10 segitiga.',
          spokenFastTrack:
            'Cara cepat: cukup hitung banyaknya titik pada garis miring yaitu 5 titik. Setiap 2 titik pada garis miring membentuk tepat satu segitiga, sehingga hasilnya kombinasi 5 ambil 2 yaitu 5 dikali 4 dibagi 2 sama dengan 10.',
        },
      },
    ],
  },
  {
    id: 'slide-5',
    title: 'Soal 5',
    navLabel: '5',
    pdfPageLabel: 'Hal. 1 PDF',
    motivation: 'Fungsi bersyarat itu seperti gebetan: baca syaratnya dulu sebelum melangkah!',
    questions: [
      {
        number: 5,
        type: 'multiple_choice',
        raschDifficulty: -0.2,
        topic: 'Fungsi Bersyarat (Piecewise)',
        prompt:
          'Untuk setiap bilangan bulat $r$ didefinisikan\n$$[r] = \\begin{cases} \\dfrac{r^2}{4} - 2, & \\text{jika } r \\text{ genap lebih dari } 1 \\\\[10pt] 4 - \\dfrac{r^2}{2}, & \\text{jika } r \\text{ genap kurang dari } 1 \\\\[10pt] \\dfrac{1 - r^2}{4}, & \\text{jika } r \\text{ ganjil} \\end{cases}$$\nNilai $[1 - [-4]]$ sama dengan ...',
        options: [
          { label: 'A', content: '$-6$', spokenText: 'negatif 6' },
          { label: 'B', content: '$-2$', spokenText: 'negatif 2' },
          { label: 'C', content: '$0$', spokenText: '0' },
          { label: 'D', content: '$2$', spokenText: '2' },
          { label: 'E', content: '$6$', spokenText: '6' },
        ],
        correctAnswer: 'A',
        spokenQuestion:
          'Untuk setiap bilangan bulat r didefinisikan: fungsi kurung siku r sama dengan r kuadrat per 4 dikurangi 2, jika r genap lebih dari 1; sama dengan 4 dikurangi r kuadrat per 2, jika r genap kurang dari 1; dan sama dengan 1 dikurangi r kuadrat, seluruhnya per 4, jika r ganjil. Nilai dari kurung siku 1 dikurangi kurung siku negatif 4 sama dengan ...',
        lang: 'id',
        explanation: {
          formal: {
            concept: 'Evaluasi fungsi sepotong-sepotong (piecewise) secara bertahap dari dalam ke luar sesuai kondisi domain.',
            known: [
              'Aturan 1: $r$ genap dan $r > 1 \\implies [r] = \\frac{r^2}{4} - 2$.',
              'Aturan 2: $r$ genap dan $r < 1 \\implies [r] = 4 - \\frac{r^2}{2}$.',
              'Aturan 3: $r$ ganjil $\\implies [r] = \\frac{1 - r^2}{4}$.',
            ],
            asked: 'Nilai $[1 - [-4]]$.',
            steps: [
              'Hitung bagian dalam terlebih dahulu: $[-4]$.',
              'Bilangan $-4$ adalah bilangan **genap** dan **kurang dari $1$** ($-4 < 1$), sehingga gunakan **Aturan 2**.',
              '$[-4] = 4 - \\frac{(-4)^2}{2} = 4 - \\frac{16}{2} = 4 - 8 = -4$.',
              'Substitusikan kembali ke bentuk utama: $1 - [-4] = 1 - (-4) = 1 + 4 = 5$.',
              'Sekarang hitung $[5]$. Bilangan $5$ adalah bilangan **ganjil**, sehingga gunakan **Aturan 3**.',
              '$[5] = \\frac{1 - 5^2}{4} = \\frac{1 - 25}{4} = \\frac{-24}{4} = -6$.',
            ],
            whyCorrect: 'Setiap cabang dipilih tepat sesuai sifat paritas dan urutan bilangan terhadap $1$, menghasilkan $[-4] = -4$ lalu $[5] = -6$.',
            whyOthersWrong: [
              'E ($6$) muncul jika tertukar menjadi $\\frac{5^2 - 1}{4}$ (posisi pembilang terbalik).',
              'C ($0$) muncul jika keliru menghitung $1 - (-4)$ sebagai $1 - 4 = -3$ lalu salah substitusi.',
            ],
          },
          fastTrack: {
            strategyTitle: 'Kerjakan Dalam → Cek Tanda → Luar',
            steps: [
              '$r = -4$ (genap $< 1$): $4 - \\frac{16}{2} = -4$.',
              '$1 - (-4) = 5$ (ganjil): $\\frac{1 - 25}{4} = -6$.',
            ],
            snbtTip: 'Pada pembilang $1 - r^2$, untuk $|r| > 1$ hasilnya pasti **negatif**, jadi langsung eliminasi pilihan D dan E.',
          },
          conclusion: {
            answerLabel: 'A. -6',
            reminder: 'Kerjakan operasi komposisi dari tanda kurung paling dalam dan perhatikan tanda negatif saat substitusi.',
          },
          spokenFormal:
            'Hitung dari bagian dalam yaitu kurung siku negatif 4. Karena negatif 4 genap dan kurang dari 1, gunakan aturan kedua: 4 dikurangi negatif 4 kuadrat per 2, sama dengan 4 dikurangi 8, yaitu negatif 4. Berikutnya, 1 dikurangi negatif 4 sama dengan 5. Karena 5 ganjil, gunakan aturan ketiga: 1 dikurangi 5 kuadrat, per 4, sama dengan negatif 24 per 4, yaitu negatif 6.',
          spokenFastTrack:
            'Cara cepat: negatif 4 masuk rumus kedua hasilnya negatif 4. Lalu 1 minus minus 4 jadi 5. Karena 5 ganjil, masuk rumus ketiga dan pembilangnya pasti negatif, yaitu negatif 24 dibagi 4 sama dengan negatif 6.',
        },
      },
    ],
  },
  {
    id: 'slide-6',
    title: 'Kelompok Soal 6 – 8',
    navLabel: '6–8',
    pdfPageLabel: 'Hal. 1–2 PDF',
    motivation: 'Satu stimulus untuk tiga soal itu ibarat bonus combo di SNBT. Sapu bersih!',
    sharedStimulus: {
      text: 'Grafik fungsi $g(x) = x^2 - 20$ dan garis $ax - 2y + 30 = 0$ berpotongan di dua titik berbeda yaitu $C(p, q)$ dan $D(-5, t)$. Garis $k$ melalui kedua titik tersebut.',
      spokenText:
        'Grafik fungsi g x sama dengan x kuadrat dikurangi 20 dan garis a x dikurangi 2 y ditambah 30 sama dengan 0 berpotongan di dua titik berbeda yaitu C p koma q dan D negatif 5 koma t. Garis k melalui kedua titik tersebut.',
    },
    questions: [
      {
        number: 6,
        type: 'multiple_choice',
        raschDifficulty: -0.35,
        topic: 'Perpotongan Parabola dan Garis',
        prompt: 'Nilai $a$ sama dengan ...',
        options: [
          { label: 'A', content: '$-5$', spokenText: 'negatif 5' },
          { label: 'B', content: '$-4$', spokenText: 'negatif 4' },
          { label: 'C', content: '$4$', spokenText: '4' },
          { label: 'D', content: '$5$', spokenText: '5' },
          { label: 'E', content: '$7$', spokenText: '7' },
        ],
        correctAnswer: 'C',
        spokenQuestion: 'Nilai a sama dengan ...',
        lang: 'id',
        explanation: {
          formal: {
            concept: 'Titik potong dua kurva memenuhi kedua persamaan secara bersamaan.',
            known: [
              'Kurva $g(x) = x^2 - 20$.',
              'Garis $ax - 2y + 30 = 0$.',
              'Titik potong $D(-5, t)$ berada di kedua grafik.',
            ],
            asked: 'Nilai $a$.',
            steps: [
              'Cari koordinat $t$ dengan mensubstitusikan $x = -5$ ke $g(x) = x^2 - 20$.',
              '$t = (-5)^2 - 20 = 25 - 20 = 5$, sehingga titik $D(-5, 5)$.',
              'Substitusikan $D(-5, 5)$ ke persamaan garis $ax - 2y + 30 = 0$.',
              '$a(-5) - 2(5) + 30 = 0 \\implies -5a - 10 + 30 = 0$.',
              '$-5a + 20 = 0 \\implies 5a = 20 \\implies a = 4$.',
              'Verifikasi titik potong lain $C$: $x^2 - 20 = 2x + 15 \\implies (x-7)(x+5) = 0 \\implies x = 7, y = 29$, jadi benar ada 2 titik potong berbeda.',
            ],
            whyCorrect: 'Substitusi $D(-5, 5)$ ke garis $4x - 2y + 30 = 0$ menghasilkan $4(-5) - 2(5) + 30 = -20 - 10 + 30 = 0$.',
            whyOthersWrong: [
              'B ($-4$) muncul jika keliru memindah ruas $-5a + 20 = 0$ menjadi $5a = -20$.',
              'D ($5$) adalah nilai $t$, bukan nilai $a$.',
            ],
          },
          fastTrack: {
            strategyTitle: 'Dua Substitusi Berantai',
            steps: [
              'Cari $t$: $25 - 20 = 5$.',
              'Masukkan $(-5, 5)$ ke garis: $-5a + 20 = 0 \\implies a = 4$.',
            ],
            snbtTip: 'Titik $C(p, q)$ hanya pengecoh di soal nomor 6 — langsung manfaatkan titik $D(-5, t)$ yang absisnya sudah diketahui.',
          },
          conclusion: {
            answerLabel: 'C. 4',
            reminder: 'Titik potong dua grafik selalu menjadi solusi bagi kedua persamaan sekaligus.',
          },
          spokenFormal:
            'Karena titik D negatif 5 koma t berada pada grafik g x sama dengan x kuadrat dikurangi 20, maka t sama dengan negatif 5 kuadrat dikurangi 20, yaitu 5. Substitusi titik D negatif 5 koma 5 ke garis a x dikurangi 2 y ditambah 30 sama dengan 0 menghasilkan negatif 5 a dikurangi 10 ditambah 30 sama dengan 0, sehingga 5 a sama dengan 20 dan a sama dengan 4.',
          spokenFastTrack:
            'Cara cepat: cari t dari 25 kurang 20 sama dengan 5, lalu masukkan negatif 5 koma 5 ke persamaan garis sehingga negatif 5 a tambah 20 sama dengan 0, maka a sama dengan 4.',
        },
      },
      {
        number: 7,
        type: 'multiple_choice',
        raschDifficulty: -0.45,
        topic: 'Gradien Garis Lurus',
        prompt: 'Gradien garis $k$ sama dengan ...',
        options: [
          { label: 'A', content: '$-2$', spokenText: 'negatif 2' },
          { label: 'B', content: '$-1$', spokenText: 'negatif 1' },
          { label: 'C', content: '$0$', spokenText: '0' },
          { label: 'D', content: '$1$', spokenText: '1' },
          { label: 'E', content: '$2$', spokenText: '2' },
        ],
        correctAnswer: 'E',
        spokenQuestion: 'Gradien garis k sama dengan ...',
        lang: 'id',
        explanation: {
          formal: {
            concept: 'Ketunggalan garis melalui dua titik berbeda dan penentuan gradien dari bentuk umum $Ax + By + C = 0$.',
            known: [
              'Titik $C$ dan $D$ adalah titik potong parabola dengan garis $4x - 2y + 30 = 0$ (dari Soal 6).',
              'Garis $k$ melalui kedua titik berbeda $C$ dan $D$.',
            ],
            asked: 'Gradien garis $k$ ($m_k$).',
            formula: 'Pada bentuk $Ax + By + C = 0$, gradien garis adalah $m = -\\frac{A}{B}$.',
            steps: [
              'Melalui dua titik berbeda hanya dapat dibuat tepat **satu** garis lurus, sehingga garis $k$ berimpit (sama persis) dengan garis $4x - 2y + 30 = 0$.',
              'Ubah ke bentuk eksplisit $y = mx + c$: $2y = 4x + 30 \\implies y = 2x + 15$.',
              'Diperoleh gradien $m_k = 2$.',
              'Pemeriksaan alternatif via dua titik: titik $C(7, 29)$ dan $D(-5, 5)$ memberi $m_k = \\frac{29 - 5}{7 - (-5)} = \\frac{24}{12} = 2$.',
            ],
            whyCorrect: 'Baik menggunakan rumus $-\\frac{A}{B} = -\\frac{4}{-2} = 2$ maupun rumus dua titik, keduanya menghasilkan $m_k = 2$.',
            whyOthersWrong: [
              'A ($-2$) muncul jika lupa tanda minus pada rumus $m = -\\frac{A}{B}$ atau keliru saat membagi koefisien $y = -2$.',
            ],
          },
          fastTrack: {
            strategyTitle: 'Tidak Perlu Cari Titik C!',
            steps: [
              'Garis $k$ = garis $4x - 2y + 30 = 0$.',
              'Langsung pakai $m = -\\frac{a}{-2} = \\frac{a}{2} = \\frac{4}{2} = 2$.',
            ],
            snbtTip: 'Ingat sifat geometri dasar: dua titik berbeda menentukan tepat satu garis lurus, jadi hemat waktu dengan tidak mencari titik $C$.',
          },
          conclusion: {
            answerLabel: 'E. 2',
            reminder: 'Melalui dua titik berbeda hanya ada tepat satu garis lurus; gradien bentuk Ax + By + C = 0 adalah -A/B.',
          },
          spokenFormal:
            'Karena hanya ada satu garis lurus yang melalui dua titik berbeda C dan D, maka garis k sama persis dengan garis 4 x dikurangi 2 y ditambah 30 sama dengan 0. Ubah menjadi y sama dengan 2 x ditambah 15, sehingga gradien garis k sama dengan 2.',
          spokenFastTrack:
            'Cara cepat: tidak perlu mencari koordinat titik C. Langsung hitung gradien dari persamaan garis yaitu a dibagi 2, sama dengan 4 dibagi 2, yaitu 2.',
        },
      },
      {
        number: 8,
        type: 'multiple_choice',
        raschDifficulty: -0.15,
        topic: 'Persamaan Garis Tegak Lurus',
        prompt: 'Persamaan garis yang tegak lurus pada garis $k$ dan melalui titik $(1, 1)$ adalah ...',
        options: [
          { label: 'A', content: '$y + x - 2 = 0$', spokenText: 'y ditambah x dikurangi 2 sama dengan 0' },
          { label: 'B', content: '$2y + x - 3 = 0$', spokenText: '2 y ditambah x dikurangi 3 sama dengan 0' },
          { label: 'C', content: '$y - 2x + 1 = 0$', spokenText: 'y dikurangi 2 x ditambah 1 sama dengan 0' },
          { label: 'D', content: '$-2y - x - 3 = 0$', spokenText: 'negatif 2 y dikurangi x dikurangi 3 sama dengan 0' },
          { label: 'E', content: '$y + 2x - 3 = 0$', spokenText: 'y ditambah 2 x dikurangi 3 sama dengan 0' },
        ],
        correctAnswer: 'B',
        spokenQuestion: 'Persamaan garis yang tegak lurus pada garis k dan melalui titik 1 koma 1 adalah ...',
        lang: 'id',
        explanation: {
          formal: {
            concept: 'Hubungan gradien dua garis yang saling tegak lurus dan persamaan garis melalui satu titik.',
            known: [
              'Gradien garis $k$ adalah $m_k = 2$ (dari Soal 7).',
              'Garis yang dicari tegak lurus garis $k$ dan melalui $(1, 1)$.',
            ],
            asked: 'Persamaan garis tersebut.',
            formula: 'Dua garis tegak lurus memenuhi $m_1 \\cdot m_2 = -1$. Persamaan garis: $y - y_1 = m(x - x_1)$.',
            steps: [
              'Tentukan gradien garis tegak lurus: $m_\\perp = -\\frac{1}{m_k} = -\\frac{1}{2}$.',
              'Substitusikan $m = -\\frac{1}{2}$ dan titik $(1, 1)$: $y - 1 = -\\frac{1}{2}(x - 1)$.',
              'Kalikan kedua ruas dengan $2$: $2y - 2 = -(x - 1) = -x + 1$.',
              'Pindahkan semua suku ke ruas kiri: $2y + x - 3 = 0$.',
            ],
            whyCorrect: 'Garis $2y + x - 3 = 0$ memiliki gradien $-\\frac{1}{2}$ (tegak lurus $m_k = 2$) dan saat $(1, 1)$ disubstitusi: $2(1) + 1 - 3 = 0$.',
            whyOthersWrong: [
              'A ($y + x - 2 = 0$) memiliki gradien $-1$.',
              'C ($y - 2x + 1 = 0$) sejajar garis $k$ (gradien $2$).',
              'D ($-2y - x - 3 = 0$) tidak melalui $(1, 1)$ karena $-2 - 1 - 3 = -6 \\neq 0$.',
              'E ($y + 2x - 3 = 0$) memiliki gradien $-2$, bukan $-\\frac{1}{2}$.',
            ],
          },
          fastTrack: {
            strategyTitle: 'Tukar Koefisien + Ganti Tanda + Uji (1,1)',
            steps: [
              'Garis $k$: $2x - y + \\dots = 0$. Garis tegak lurusnya pasti berbentuk $x + 2y + c = 0$ (atau kelipatannya).',
              'Dari opsi yang punya pola $2y + x$: hanya **B** dan **D**.',
              'Masukkan $(1, 1)$: pada B hasilnya $2(1) + 1 - 3 = 0$ (PAS!).',
            ],
            snbtTip: 'Untuk tegak lurus dari $Ax + By + C = 0$, tukar $A$ dan $B$ lalu balik salah satu tandanya menjadi $Bx - Ay + C\' = 0$.',
          },
          conclusion: {
            answerLabel: 'B. 2y + x - 3 = 0',
            reminder: 'Dua garis tegak lurus mempunyai hasil kali gradien sama dengan -1.',
          },
          spokenFormal:
            'Karena gradien garis k adalah 2, gradien garis yang tegak lurus dengannya adalah negatif 1 per 2. Substitusi ke rumus y dikurangi 1 sama dengan negatif setengah dikali x dikurangi 1. Kalikan kedua ruas dengan 2 menjadi 2 y dikurangi 2 sama dengan negatif x ditambah 1. Susun ke ruas kiri menghasilkan 2 y ditambah x dikurangi 3 sama dengan 0.',
          spokenFastTrack:
            'Cara cepat: tukar koefisien x dan y dari garis k lalu ubah satu tandanya sehingga menjadi bentuk 2 y ditambah x ditambah konstanta sama dengan 0. Tersisa pilihan B dan D. Uji titik 1 koma 1, hanya pilihan B yang menghasilkan nol.',
        },
      },
    ],
  },
  {
    id: 'slide-7',
    title: 'Kelompok Soal 9 – 11',
    navLabel: '9–11',
    pdfPageLabel: 'Hal. 2–3 PDF',
    motivation: 'Geometri koordinat itu tidak seram kalau kamu sudah lihat posisi titiknya. Sikat habis 3 soal ini!',
    sharedStimulus: {
      text: 'Suatu prisma dengan volume $48$ memiliki alas berupa daerah segitiga $PQR$ dengan koordinat titik-titik sudut segitiga tersebut disajikan pada gambar berikut.',
      image: {
        src: '/assets/stimuli/soal-9-11-pqr.png',
        alt: 'Segitiga PQR dengan koordinat titik sudut P(6,10), Q(3,2), dan R(9,2)',
        caption: 'Gambar asli segitiga PQR dari PDF',
        spokenDescription:
          'Gambar segitiga P Q R dengan titik puncak P berkoordinat 6 koma 10, titik kiri bawah Q berkoordinat 3 koma 2, dan titik kanan bawah R berkoordinat 9 koma 2.',
        maxWidthClass: 'max-w-[280px]',
      },
      spokenText:
        'Suatu prisma dengan volume 48 memiliki alas berupa daerah segitiga P Q R dengan koordinat titik-titik sudut segitiga tersebut disajikan pada gambar berikut.',
    },
    questions: [
      {
        number: 9,
        type: 'multiple_choice',
        raschDifficulty: -0.75,
        topic: 'Jarak Titik ke Garis (Koordinat)',
        prompt: 'Jarak antara titik $P$ dari sisi $\\overline{QR}$ sama dengan ...',
        options: [
          { label: 'A', content: '$6$', spokenText: '6' },
          { label: 'B', content: '$8$', spokenText: '8' },
          { label: 'C', content: '$3\\sqrt{3}$', spokenText: '3 akar 3' },
          { label: 'D', content: '$\\sqrt{21}$', spokenText: 'akar 21' },
          { label: 'E', content: '$4$', spokenText: '4' },
        ],
        correctAnswer: 'B',
        spokenQuestion: 'Jarak antara titik P dari sisi ruas garis Q R sama dengan ...',
        lang: 'id',
        explanation: {
          formal: {
            concept: 'Jarak titik ke garis horizontal pada bidang Kartesius.',
            known: ['Titik $P(6, 10)$, $Q(3, 2)$, dan $R(9, 2)$.'],
            asked: 'Jarak titik $P$ ke sisi $\\overline{QR}$.',
            formula: 'Jika dua titik membentuk garis horizontal $y = y_0$, maka jarak titik $(x_p, y_p)$ ke garis tersebut adalah $|y_p - y_0|$.',
            steps: [
              'Perhatikan ordinat ($y$) titik $Q(3, 2)$ dan $R(9, 2)$ sama-sama bernilai $2$, sehingga sisi $\\overline{QR}$ terletak pada garis horizontal $y = 2$.',
              'Titik $P(6, 10)$ memiliki ordinat $y_P = 10$.',
              'Jarak tegak lurus titik $P$ ke garis $y = 2$ adalah $|10 - 2| = 8$.',
            ],
            whyCorrect: 'Karena $Q$ dan $R$ sejajar sumbu-$x$ di $y = 2$, jarak terpendek (tegak lurus) dari $P(6, 10)$ cukup dihitung dari selisih koordinat $y$.',
            whyOthersWrong: [
              'A ($6$) adalah panjang alas $QR = |9 - 3| = 6$, bukan tinggi segitiga.',
              'C ($3\\sqrt{3}$) dan D ($\\sqrt{21}$) sering muncul jika siswa salah menganggap $PQR$ sebagai segitiga sama sisi.',
            ],
          },
          fastTrack: {
            strategyTitle: 'Selisih Ordinat y',
            steps: [
              'Sisi $QR$ datar di $y = 2$. Titik $P$ di $y = 10$.',
              'Langsung: $10 - 2 = 8$.',
            ],
            snbtTip: 'Cek kesamaan nilai $y$ atau $x$ pada titik sudut sebelum memakai rumus jarak yang panjang.',
          },
          conclusion: {
            answerLabel: 'B. 8',
            reminder: 'Jarak titik ke garis horizontal y = k cukup dihitung dengan |y_titik - k|.',
          },
          spokenFormal:
            'Titik Q 3 koma 2 dan R 9 koma 2 memiliki nilai y yang sama yaitu 2, sehingga ruas garis Q R terletak pada garis datar y sama dengan 2. Jarak tegak lurus dari titik P 6 koma 10 ke garis y sama dengan 2 adalah selisih koordinat y, yaitu 10 dikurangi 2 sama dengan 8.',
          spokenFastTrack:
            'Cara cepat: karena alas Q R mendatar pada y sama dengan 2 dan puncak P berada pada y sama dengan 10, jaraknya langsung 10 dikurangi 2 sama dengan 8.',
        },
      },
      {
        number: 10,
        type: 'multiple_choice',
        raschDifficulty: -0.65,
        topic: 'Luas Segitiga Koordinat',
        prompt: 'Luas daerah segitiga $PQR$ sama dengan ...',
        options: [
          { label: 'A', content: '$12$', spokenText: '12' },
          { label: 'B', content: '$3\\sqrt{21}$', spokenText: '3 akar 21' },
          { label: 'C', content: '$9\\sqrt{3}$', spokenText: '9 akar 3' },
          { label: 'D', content: '$18$', spokenText: '18' },
          { label: 'E', content: '$24$', spokenText: '24' },
        ],
        correctAnswer: 'E',
        spokenQuestion: 'Luas daerah segitiga P Q R sama dengan ...',
        lang: 'id',
        explanation: {
          formal: {
            concept: 'Luas segitiga dengan alas dan tinggi yang diketahui.',
            known: [
              'Titik $Q(3, 2)$ dan $R(9, 2)$ sejajar sumbu-$x$.',
              'Tinggi segitiga dari $P$ ke sisi $\\overline{QR}$ adalah $t = 8$ (dari Soal 9).',
            ],
            asked: 'Luas daerah $\\triangle PQR$.',
            formula: '$L = \\frac{1}{2} \\times \\text{alas} \\times \\text{tinggi}$.',
            steps: [
              'Hitung panjang alas $QR = |9 - 3| = 6$.',
              'Gunakan tinggi $t = 8$.',
              'Hitung luas: $L = \\frac{1}{2} \\times 6 \\times 8 = 3 \\times 8 = 24$.',
            ],
            whyCorrect: 'Luas daerah segitiga $PQR$ tepat $\\frac{1}{2} \\times 6 \\times 8 = 24$.',
            whyOthersWrong: [
              'C ($9\\sqrt{3}$) muncul jika keliru menganggap segitiga sama sisi dengan sisi $6$.',
              'A ($12$) keliru membagi 2 dua kali.',
            ],
          },
          fastTrack: {
            strategyTitle: 'Setengah × Selisih x × Selisih y',
            steps: [
              '$QR = 9 - 3 = 6$, $t = 10 - 2 = 8$.',
              '$L = \\frac{6 \\times 8}{2} = 24$.',
            ],
            snbtTip: 'Jika dua soal beruntun memakai satu segitiga, selalu manfaatkan tinggi dari soal sebelumnya.',
          },
          conclusion: {
            answerLabel: 'E. 24',
            reminder: 'Luas segitiga selalu setengah dari hasil kali panjang alas dan tinggi tegak lurusnya.',
          },
          spokenFormal:
            'Panjang alas Q R adalah selisih absis x yaitu 9 dikurangi 3 sama dengan 6. Tinggi segitiga dari soal sebelumnya adalah 8. Maka luas segitiga P Q R sama dengan setengah dikali 6 dikali 8, yaitu 24.',
          spokenFastTrack:
            'Cara cepat: alasnya 6 dan tingginya 8, jadi setengah kali 6 kali 8 langsung 24.',
        },
      },
      {
        number: 11,
        type: 'multiple_choice',
        raschDifficulty: -0.55,
        topic: 'Volume Bangun Ruang (Prisma)',
        prompt: 'Tinggi prisma tersebut sama dengan ...',
        options: [
          { label: 'A', content: '$4$', spokenText: '4' },
          { label: 'B', content: '$\\frac{8}{3}$', spokenText: '8 per 3' },
          { label: 'C', content: '$2$', spokenText: '2' },
          { label: 'D', content: '$\\frac{16}{63}\\sqrt{21}$', spokenText: '16 per 63 akar 21' },
          { label: 'E', content: '$\\frac{16}{27}\\sqrt{3}$', spokenText: '16 per 27 akar 3' },
        ],
        correctAnswer: 'C',
        spokenQuestion: 'Tinggi prisma tersebut sama dengan ...',
        lang: 'id',
        explanation: {
          formal: {
            concept: 'Hubungan volume prisma dengan luas alas dan tinggi prisma.',
            known: [
              'Volume prisma $V = 48$.',
              'Luas alas prisma $L_{\\text{alas}} = L_{\\triangle PQR} = 24$ (dari Soal 10).',
            ],
            asked: 'Tinggi prisma ($t_{\\text{prisma}}$).',
            formula: '$V_{\\text{prisma}} = L_{\\text{alas}} \\times t_{\\text{prisma}}$.',
            steps: [
              'Substitusikan nilai yang diketahui ke rumus volume prisma: $48 = 24 \\times t_{\\text{prisma}}$.',
              'Bagi kedua ruas dengan $24$: $t_{\\text{prisma}} = \\frac{48}{24} = 2$.',
            ],
            whyCorrect: 'Cek ulang: $L_{\\text{alas}} \\times t_{\\text{prisma}} = 24 \\times 2 = 48$, tepat sesuai volume prisma pada stimulus.',
            whyOthersWrong: [
              'A ($4$) adalah jebakan jika memakai volume limas ($\\frac{1}{3} L_a t$) atau salah hitung luas alas menjadi $12$.',
              'D dan E berasal dari kesalahan menghitung luas alas dengan bentuk akar.',
            ],
          },
          fastTrack: {
            strategyTitle: 'Volume ÷ Luas Alas',
            steps: ['Langsung bagi $48 \\div 24 = 2$.'],
            snbtTip: 'Bedakan rumus prisma ($V = L_{\\text{alas}} \\times t$) dan limas ($V = \\frac{1}{3} L_{\\text{alas}} \\times t$).',
          },
          conclusion: {
            answerLabel: 'C. 2',
            reminder: 'Tinggi prisma diperoleh dari membagi volume dengan luas alasnya.',
          },
          spokenFormal:
            'Volume prisma sama dengan luas alas dikali tinggi prisma. Diketahui volume 48 dan luas alas segitiga P Q R adalah 24. Sehingga tinggi prisma sama dengan 48 dibagi 24, yaitu 2.',
          spokenFastTrack:
            'Cara cepat: langsung bagi volume dengan luas alas, 48 dibagi 24 sama dengan 2.',
        },
      },
    ],
  },
  {
    id: 'slide-8',
    title: 'Soal 12',
    navLabel: '12',
    pdfPageLabel: 'Hal. 3 PDF',
    motivation: 'Jangan takut soal (1), (2), (3), (4) — eliminasi satu saja bisa menghemat banyak waktu!',
    questions: [
      {
        number: 12,
        type: 'complex_choice',
        raschDifficulty: 0.2,
        topic: 'Teori Bilangan & Faktor Persekutuan (FPB)',
        prompt: 'Diantara pilihan berikut yang merupakan faktor Persekutuan dari $(16^2 + 80)$ dan $(18^2 - 72)$ adalah ...',
        statements: [
          { label: '(1)', content: '$6$', spokenText: '6' },
          { label: '(2)', content: '$7$', spokenText: '7' },
          { label: '(3)', content: '$14$', spokenText: '14' },
          { label: '(4)', content: '$21$', spokenText: '21' },
        ],
        options: [
          { label: 'A', content: '(1), (2), dan (3) SAJA yang benar' },
          { label: 'B', content: '(1), dan (3) SAJA yang benar' },
          { label: 'C', content: '(2) dan (4) SAJA yang benar' },
          { label: 'D', content: 'HANYA (4) yang benar' },
          { label: 'E', content: 'SEMUA pilihan benar' },
        ],
        correctAnswer: 'E',
        spokenQuestion:
          'Di antara pilihan berikut yang merupakan faktor persekutuan dari dalam kurung 16 kuadrat ditambah 80, dan dalam kurung 18 kuadrat dikurangi 72, adalah ...',
        lang: 'id',
        explanation: {
          formal: {
            concept: 'Faktor persekutuan dua bilangan adalah seluruh faktor dari FPB kedua bilangan tersebut.',
            known: ['Bilangan pertama: $16^2 + 80$.', 'Bilangan kedua: $18^2 - 72$.'],
            asked: 'Manakah di antara $6, 7, 14, 21$ yang habis membagi kedua bilangan tersebut.',
            formula: '$d$ faktor persekutuan dari $A$ dan $B \\iff d \\mid \\text{FPB}(A, B)$.',
            steps: [
              'Hitung bilangan pertama: $16^2 + 80 = 256 + 80 = 336$.',
              'Faktorisasi prima $336 = 16 \\times 21 = 2^4 \\times 3 \\times 7$.',
              'Hitung bilangan kedua: $18^2 - 72 = 324 - 72 = 252$.',
              'Faktorisasi prima $252 = 36 \\times 7 = 2^2 \\times 3^2 \\times 7$.',
              'Tentukan $\\text{FPB}(336, 252) = 2^2 \\times 3 \\times 7 = 4 \\times 21 = 84$.',
              'Cek setiap pernyataan terhadap $84$:',
              '• (1) $84 \\div 6 = 14$ (habis dibagi $\\rightarrow$ **benar**).',
              '• (2) $84 \\div 7 = 12$ (habis dibagi $\\rightarrow$ **benar**).',
              '• (3) $84 \\div 14 = 6$ (habis dibagi $\\rightarrow$ **benar**).',
              '• (4) $84 \\div 21 = 4$ (habis dibagi $\\rightarrow$ **benar**).',
            ],
            whyCorrect: 'Karena $6, 7, 14,$ dan $21$ semuanya merupakan pembagi dari $\\text{FPB}(336, 252) = 84$, maka seluruh pernyataan (1)–(4) benar.',
            whyOthersWrong: ['Pilihan A, B, C, dan D mengecualikan setidaknya satu pembagi yang valid dari $84$.'],
          },
          fastTrack: {
            strategyTitle: 'Cek Faktor Prima (2, 3, 7) dengan Cepat',
            steps: [
              'Perhatikan $16^2 + 80 = 16(16 + 5) = 16 \\times 21$.',
              'Perhatikan $18^2 - 72 = 18(18 - 4) = 18 \\times 14$.',
              'Dari bentuk perkalian saja, keduanya jelas habis dibagi $2, 3,$ dan $7$ (bahkan $4 \\times 3 \\times 7 = 84$)!',
              'Sehingga (1) $6 = 2\\cdot 3$, (2) $7$, (3) $14 = 2\\cdot 7$, dan (4) $21 = 3\\cdot 7$ semuanya pasti benar!',
            ],
            snbtTip: 'Jangan langsung menghitung kuadrat besar; faktorkan keluar $16$ dan $18$ dulu agar angka langsung kecil!',
          },
          conclusion: {
            answerLabel: 'E. SEMUA pilihan benar',
            reminder: 'Faktorkan bentuk penjumlahan/pengurangan kuadrat sebelum mencari FPB agar perhitungan jauh lebih singkat.',
          },
          spokenFormal:
            '16 kuadrat ditambah 80 sama dengan 256 ditambah 80 yaitu 336. 18 kuadrat dikurangi 72 sama dengan 324 dikurangi 72 yaitu 252. FPB dari 336 dan 252 adalah 84. Karena 6, 7, 14, dan 21 semuanya habis membagi 84, maka semua pilihan benar.',
          spokenFastTrack:
            'Cara cepat: faktorkan langsung. 16 kuadrat tambah 80 sama dengan 16 kali 21. 18 kuadrat kurang 72 sama dengan 18 kali 14. Keduanya jelas memuat faktor 2, 3, dan 7. Maka 6, 7, 14, dan 21 semuanya pasti faktor persekutuan.',
        },
      },
    ],
  },
  {
    id: 'slide-9',
    title: 'Soal 13',
    navLabel: '13',
    pdfPageLabel: 'Hal. 3 PDF',
    motivation: 'Baca kata "TIDAK MUNGKIN" tiga kali! Banyak skor melayang hanya karena terburu-buru.',
    questions: [
      {
        number: 13,
        type: 'complex_choice',
        raschDifficulty: -0.1,
        topic: 'Pertidaksamaan Fungsi & Interval Terbuka',
        prompt:
          'Fungsi $f$ memenuhi $2x + 6 < f(x) < 4^x$ untuk $x > 1$.\nDiantara pilihan berikut, nilai $f$ di $x = 2$, TIDAK MUNGKIN sama dengan...',
        statements: [
          { label: '(1)', content: '$64$', spokenText: '64' },
          { label: '(2)', content: '$25$', spokenText: '25' },
          { label: '(3)', content: '$16$', spokenText: '16' },
          { label: '(4)', content: '$9$', spokenText: '9' },
        ],
        options: [
          { label: 'A', content: '(1), (2), dan (3) SAJA yang benar' },
          { label: 'B', content: '(1), dan (3) SAJA yang benar' },
          { label: 'C', content: '(2) dan (4) SAJA yang benar' },
          { label: 'D', content: 'HANYA (4) yang benar' },
          { label: 'E', content: 'SEMUA pilihan benar' },
        ],
        correctAnswer: 'E',
        spokenQuestion:
          'Fungsi f memenuhi 2 x ditambah 6 kurang dari f x kurang dari 4 pangkat x untuk x lebih dari 1. Di antara pilihan berikut, nilai f di x sama dengan 2, tidak mungkin sama dengan ...',
        lang: 'id',
        explanation: {
          formal: {
            concept: 'Interval terbuka hasil substitusi pertidaksamaan tegas ($<$).',
            known: [
              '$2x + 6 < f(x) < 4^x$ untuk setiap $x > 1$.',
              'Diperiksa di $x = 2$ (memenuhi syarat $2 > 1$).',
            ],
            asked: 'Nilai $f(2)$ yang **TIDAK MUNGKIN**.',
            steps: [
              'Substitusikan $x = 2$ ke batas kiri dan kanan pertidaksamaan.',
              'Batas bawah: $2(2) + 6 = 4 + 6 = 10$.',
              'Batas atas: $4^2 = 16$.',
              'Sehingga diperoleh interval terbuka: $10 < f(2) < 16$.',
              'Perhatikan bahwa tanda pertidaksamaannya adalah **kurang dari ($<$)**, bukan $\\le$, sehingga $10$ dan $16$ tidak termasuk.',
              'Cek setiap pilihan apakah **tidak** berada di $(10, 16)$:',
              '• (1) $64 > 16$ $\\rightarrow$ TIDAK MUNGKIN (**benar**).',
              '• (2) $25 > 16$ $\\rightarrow$ TIDAK MUNGKIN (**benar**).',
              '• (3) $16$ tepat di batas terbuka ($< 16$) $\\rightarrow$ TIDAK MUNGKIN (**benar**).',
              '• (4) $9 < 10$ $\\rightarrow$ TIDAK MUNGKIN (**benar**).',
            ],
            whyCorrect: 'Tidak satu pun dari $64, 25, 16,$ maupun $9$ yang berada di dalam interval terbuka $(10, 16)$, sehingga keempatnya sama-sama tidak mungkin menjadi nilai $f(2)$.',
            whyOthersWrong: ['Pilihan lain salah terutama jika siswa mengira $16$ termasuk dalam batas $f(2) < 16$.'],
          },
          fastTrack: {
            strategyTitle: 'Cari Interval lalu Tembak Opsi Batas',
            steps: [
              'Di $x = 2$: $10 < f(2) < 16$.',
              'Cukup ingat $16$ **tidak ikut**! Keempat angka (64, 25, 16, 9) di luar $(10, 16)$, langsung pilih **E**.',
            ],
            snbtTip: 'Di SNBT, titik ujung interval terbuka ($<$ atau $>$) adalah jebakan paling sering untuk pernyataan "TIDAK MUNGKIN".',
          },
          conclusion: {
            answerLabel: 'E. SEMUA pilihan benar',
            reminder: 'Tanda pertidaksamaan tegas (<) berarti nilai batasnya sendiri tidak termasuk anggota penyelesaian.',
          },
          spokenFormal:
            'Substitusi x sama dengan 2 ke pertidaksamaan menghasilkan 2 kali 2 ditambah 6 kurang dari f 2 kurang dari 4 kuadrat, yaitu 10 kurang dari f 2 kurang dari 16. Karena tandanya kurang dari tanpa sama dengan, maka 10 dan 16 tidak termasuk. Akibatnya, 64, 25, 16, dan 9 semuanya tidak mungkin menjadi nilai f 2. Jadi semua pilihan benar.',
          spokenFastTrack:
            'Cara cepat: rentang f 2 ada di antara 10 dan 16 tanpa mengikutkan 10 maupun 16. Karena tidak ada satu pun angka dari 64, 25, 16, dan 9 di dalam rentang tersebut, langsung pilih E.',
        },
      },
    ],
  },
  {
    id: 'slide-10',
    title: 'Soal 14',
    navLabel: '14',
    pdfPageLabel: 'Hal. 3–4 PDF',
    motivation: 'Segitiga siku-siku itu sahabat sejati trigonometri. Gambar kecil di pikiran, jawaban langsung terang!',
    questions: [
      {
        number: 14,
        type: 'complex_choice',
        raschDifficulty: 0.15,
        topic: 'Perbandingan Trigonometri Kuadran I',
        prompt: 'Jika $0^\\circ < \\alpha < 90^\\circ$ dan $\\cos(\\alpha) = \\frac{3}{7}$, di antara pilihan berikut yang benar adalah ...',
        statements: [
          { label: '(1)', content: '$\\frac{1}{\\sin(\\alpha)} = \\frac{7}{\\sqrt{40}}$', spokenText: '1 per sinus alfa sama dengan 7 per akar 40' },
          { label: '(2)', content: '$\\tan(\\alpha) = \\frac{\\sqrt{40}}{3}$', spokenText: 'tangen alfa sama dengan akar 40 per 3' },
          { label: '(3)', content: '$\\cos(\\alpha) < \\sin(\\alpha)$', spokenText: 'kosinus alfa kurang dari sinus alfa' },
          { label: '(4)', content: '$\\cos(90^\\circ - \\alpha) = \\frac{7}{\\sqrt{40}}$', spokenText: 'kosinus dari 90 derajat dikurangi alfa sama dengan 7 per akar 40' },
        ],
        options: [
          { label: 'A', content: '(1), (2), dan (3) SAJA yang benar' },
          { label: 'B', content: '(1), dan (3) SAJA yang benar' },
          { label: 'C', content: '(2) dan (4) SAJA yang benar' },
          { label: 'D', content: 'HANYA (4) yang benar' },
          { label: 'E', content: 'SEMUA pilihan benar' },
        ],
        correctAnswer: 'A',
        spokenQuestion:
          'Jika alpha antara 0 derajat dan 90 derajat dan kosinus alfa sama dengan 3 per 7, di antara pilihan berikut yang benar adalah ...',
        lang: 'id',
        explanation: {
          formal: {
            concept: 'Identitas dan perbandingan trigonometri dasar pada sudut lancip (kuadran I).',
            known: ['$0^\\circ < \\alpha < 90^\\circ$ (kuadran I: semua rasio positif).', '$\\cos(\\alpha) = \\frac{3}{7}$.'],
            asked: 'Pernyataan (1)–(4) yang bernilai benar.',
            formula: '$\\cos\\alpha = \\frac{\\text{sa}}{\\text{mi}}$, $\\sin\\alpha = \\frac{\\text{de}}{\\text{mi}}$, $\\tan\\alpha = \\frac{\\text{de}}{\\text{sa}}$, dan $\\cos(90^\\circ - \\alpha) = \\sin\\alpha$.',
            steps: [
              'Misalkan segitiga siku-siku dengan sisi samping $= 3$ dan sisi miring $= 7$.',
              'Cari sisi depan dengan Pythagoras: $\\text{de} = \\sqrt{7^2 - 3^2} = \\sqrt{49 - 9} = \\sqrt{40}$.',
              'Diperoleh $\\sin(\\alpha) = \\frac{\\sqrt{40}}{7}$.',
              '• Cek (1): $\\frac{1}{\\sin(\\alpha)} = \\frac{7}{\\sqrt{40}}$ $\\rightarrow$ **benar**.',
              '• Cek (2): $\\tan(\\alpha) = \\frac{\\text{de}}{\\text{sa}} = \\frac{\\sqrt{40}}{3}$ $\\rightarrow$ **benar**.',
              '• Cek (3): Bandingkan $\\cos(\\alpha) = \\frac{3}{7}$ dan $\\sin(\\alpha) = \\frac{\\sqrt{40}}{7}$. Karena $3 = \\sqrt{9} < \\sqrt{40}$, maka $\\cos(\\alpha) < \\sin(\\alpha)$ $\\rightarrow$ **benar**.',
              '• Cek (4): $\\cos(90^\\circ - \\alpha) = \\sin(\\alpha) = \\frac{\\sqrt{40}}{7} \\neq \\frac{7}{\\sqrt{40}}$ $\\rightarrow$ **salah**.',
            ],
            whyCorrect: 'Hanya pernyataan (1), (2), dan (3) yang benar; pernyataan (4) bernilai lebih dari $1$ (mustahil untuk nilai kosinus).',
            whyOthersWrong: ['Pilihan C, D, dan E menyertakan (4) yang jelas salah karena nilai $\\cos$ selalu $\\le 1$.'],
          },
          fastTrack: {
            strategyTitle: 'Eliminasi Cepat via Rentang Nilai Kosinus',
            steps: [
              'Lihat (4): $\\frac{7}{\\sqrt{40}} = \\frac{\\sqrt{49}}{\\sqrt{40}} > 1$! Nilai $\\cos$ **tidak mungkin** lebih dari $1$, jadi (4) **pasti salah**.',
              'Eliminasi C, D, dan E — tersisa A dan B.',
              'Cek (2): $\\tan\\alpha = \\frac{\\sqrt{40}}{3}$ benar, jadi langsung pilih **A**!',
            ],
            snbtTip: 'Ingat batas wajib: $-1 \\le \\sin\\theta \\le 1$ dan $-1 \\le \\cos\\theta \\le 1$. Nilai $> 1$ langsung coret!',
          },
          conclusion: {
            answerLabel: 'A. (1), (2), dan (3) SAJA yang benar',
            reminder: 'Nilai sinus dan kosinus sudut real tidak pernah melebihi 1.',
          },
          spokenFormal:
            'Pada kuadran satu, kosinus alfa sama dengan 3 per 7 berarti samping 3 dan miring 7. Sisi depan sama dengan akar 49 dikurangi 9 yaitu akar 40, sehingga sinus alfa adalah akar 40 per 7. Pernyataan 1 benar karena kebalikan sinus adalah 7 per akar 40. Pernyataan 2 benar karena tangen adalah depan per samping yaitu akar 40 per 3. Pernyataan 3 benar karena 3 kurang dari akar 40. Pernyataan 4 salah karena kosinus 90 derajat minus alfa seharusnya sinus alfa yaitu akar 40 per 7, bukan 7 per akar 40.',
          spokenFastTrack:
            'Cara cepat: cek pernyataan 4 terlebih dahulu. Nilai 7 per akar 40 lebih dari 1 karena akar 49 lebih besar dari akar 40. Padahal nilai kosinus tidak mungkin melebihi 1. Jadi 4 pasti salah, eliminasi C, D, dan E. Cek pernyataan 2 benar, maka jawabannya A.',
        },
      },
    ],
  },
  {
    id: 'slide-11',
    title: 'Soal 15',
    navLabel: '15',
    pdfPageLabel: 'Hal. 4 PDF',
    motivation: 'Soal P vs Q itu bukan soal siapa paling ganteng, tapi siapa paling besar — uji titik ujungnya!',
    questions: [
      {
        number: 15,
        type: 'pq_comparison',
        raschDifficulty: 0.75,
        topic: 'Perbandingan Kuantitas & Geometri Ekstrem',
        prompt:
          'Segi empat $EFGH$ merupakan persegi panjang dengan $EF = 4$ dan $FG = 3$. Daerah persegi Panjang $EFGH$ memiliki keliling $K_1$. Titik $A$ terletak pada sisi $\\overline{FG}$ sehingga keliling daerah segitiga $AEF$ adalah $K_2$.\n\nBerdasarkan informasi yang diberikan ,manakah hubungan kuantitas P dan Q berikut yang benar?',
        pqTable: {
          pHeader: 'P',
          qHeader: 'Q',
          pValue: '$\\dfrac{K_1}{K_2}$',
          qValue: '$\\dfrac{8}{7}$',
          pSpoken: 'K satu dibagi K dua',
          qSpoken: '8 per 7',
        },
        options: [
          { label: 'A', content: '$P > Q$', spokenText: 'P lebih besar dari Q' },
          { label: 'B', content: '$P < Q$', spokenText: 'P lebih kecil dari Q' },
          { label: 'C', content: '$P = Q$', spokenText: 'P sama dengan Q' },
          { label: 'D', content: 'Informasi yang diberikan belum cukup menjawab pertanyaan ini.' },
        ],
        correctAnswer: 'A',
        spokenQuestion:
          'Segi empat E F G H merupakan persegi panjang dengan E F sama dengan 4 dan F G sama dengan 3. Daerah persegi panjang E F G H memiliki keliling K satu. Titik A terletak pada sisi F G sehingga keliling daerah segitiga A E F adalah K dua. Berdasarkan informasi yang diberikan, manakah hubungan kuantitas P dan Q berikut yang benar?',
        lang: 'id',
        explanation: {
          formal: {
            concept: 'Nilai ekstrem (batas maksimum dan minimum) keliling segitiga siku-siku untuk membandingkan dua kuantitas.',
            known: [
              'Persegi panjang $EFGH$ dengan $EF = 4$ dan $FG = 3$.',
              'Titik $A$ terletak pada sisi $\\overline{FG}$, misal $AF = x$ dengan $0 < x \\le 3$ (segitiga terbentuk jika $x > 0$).',
            ],
            asked: 'Perbandingan $P = \\frac{K_1}{K_2}$ dengan $Q = \\frac{8}{7}$.',
            formula: '$K_1 = 2(EF + FG)$ dan $K_2 = EF + AF + \\sqrt{EF^2 + AF^2}$.',
            steps: [
              'Hitung keliling persegi panjang: $K_1 = 2(4 + 3) = 14$.',
              'Karena sudut $F$ siku-siku, maka $\\triangle AEF$ siku-siku di $F$ dengan sisi miring $AE = \\sqrt{4^2 + x^2} = \\sqrt{16 + x^2}$.',
              'Keliling segitiga $AEF$ adalah $K_2(x) = 4 + x + \\sqrt{16 + x^2}$, yang selalu **naik tegas** terhadap $x$.',
              'Nilai **maksimum** $K_2$ terjadi saat titik $A$ berada paling jauh dari $F$, yaitu saat $A = G$ ($x = 3$): $K_{2,\\max} = 4 + 3 + \\sqrt{16 + 9} = 4 + 3 + 5 = 12$.',
              'Karena $K_2$ di penyebut, nilai **minimum** dari $P = \\frac{K_1}{K_2}$ adalah $P_{\\min} = \\frac{14}{12} = \\frac{7}{6}$.',
              'Bandingkan $P_{\\min} = \\frac{7}{6}$ dengan $Q = \\frac{8}{7}$ melalui perkalian silang: $7 \\times 7 = 49$ vs $6 \\times 8 = 48$.',
              'Karena $49 > 48$, maka $P_{\\min} = \\frac{7}{6} > \\frac{8}{7} = Q$.',
              'Artinya untuk **seluruh** posisi titik $A$ yang mungkin pada sisi $\\overline{FG}$, selalu berlaku $P > Q$.',
            ],
            whyCorrect: 'Nilai terkecil yang mungkin dari $P$ adalah $\\frac{7}{6} \\approx 1{,}167$, masih lebih besar daripada $Q = \\frac{8}{7} \\approx 1{,}143$.',
            whyOthersWrong: [
              'D salah karena meskipun posisi titik $A$ tidak ditetapkan secara tunggal, batas minimum $P$ sudah cukup memastikan $P > Q$ secara mutlak.',
            ],
          },
          fastTrack: {
            strategyTitle: 'Uji Titik Paling Ekstrem (A = G)',
            steps: [
              'Agar pecahan $\\frac{K_1}{K_2}$ sekecil mungkin, buat $K_2$ sebesar mungkin $\\rightarrow$ geser titik $A$ mentok ke $G$!',
              'Triple Pythagoras $3 - 4 - 5$ $\\rightarrow$ $K_2 = 12$, sedangkan $K_1 = 14$.',
              'Bandingkan $\\frac{14}{12} = \\frac{7}{6}$ vs $\\frac{8}{7}$ $\\rightarrow$ kali silang: $49 > 48$! Karena nilai terkecil $P$ saja sudah menang, pasti **$P > Q$**.',
            ],
            snbtTip: 'Jangan terjebak memilih D hanya karena titik $A$ bebas bergerak! Selalu cek **batas terburuk** kuantitas $P$ terlebih dahulu.',
          },
          conclusion: {
            answerLabel: 'A. P > Q',
            reminder: 'Untuk variabel yang bergerak dalam interval, bandingkan batas minimum/maksimumnya terhadap konstanta Q.',
          },
          spokenFormal:
            'Keliling persegi panjang E F G H adalah 2 dikali 4 tambah 3 sama dengan 14. Segitiga A E F siku-siku di F dengan panjang F A antara 0 sampai 3. Keliling K dua mencapai nilai terbesarnya saat titik A berada di G, membentuk triple Pythagoras 3, 4, 5, sehingga keliling terbesar K dua adalah 12. Akibatnya, nilai terkecil P adalah 14 per 12 sama dengan 7 per 6. Bandingkan 7 per 6 dengan 8 per 7 melalui kali silang: 49 lebih besar dari 48. Karena nilai terkecil P saja sudah lebih besar dari Q, maka P selalu lebih besar dari Q.',
          spokenFastTrack:
            'Cara cepat: jangan buru-buru pilih D! Geser titik A mentok ke titik G supaya K dua paling besar yaitu 12. Maka P paling kecil bernilai 14 per 12 atau 7 per 6. Kali silang dengan 8 per 7 menghasilkan 49 lawan 48. Nilai paling kecilnya saja menang, berarti pasti P lebih besar dari Q.',
        },
      },
    ],
  },
  {
    id: 'slide-12',
    title: 'Soal 16',
    navLabel: '16',
    pdfPageLabel: 'Hal. 4 PDF',
    motivation: 'Notasi aneh di soal SNBT biasanya cuma perkalian biasa yang pakai baju pesta. Tetap tenang!',
    questions: [
      {
        number: 16,
        type: 'pq_comparison',
        raschDifficulty: 0.55,
        topic: 'Operasi Bilangan Berdefinisi Baru',
        prompt:
          'Untuk setiap bilangan bulat $k, m, n, x, y,$ dan $z$ didefinisikan\n$$\\left|\\begin{matrix} k & m & \\\\ z & & n \\\\ y & & x \\end{matrix}\\right] = (k - z + y) \\times (m + n - x)$$\nDiketahui $e$ merupakan suatu bilangan genap positif.\nBerdasarkan informasi yang diberikan ,manakah hubungan kuantitas P dan Q berikut yang benar?',
        pqTable: {
          pHeader: 'P',
          qHeader: 'Q',
          pValue: '$\\left\\langle\\begin{matrix} 3 & 1 & \\\\ 1 & & 2 \\\\ e & & e \\end{matrix}\\right]$',
          qValue: '$5$',
          pSpoken: 'operasi matriks baru dengan baris pertama 3 dan 1, baris kedua 1 dan 2, baris ketiga e dan e',
          qSpoken: '5',
        },
        options: [
          { label: 'A', content: '$P > Q$', spokenText: 'P lebih besar dari Q' },
          { label: 'B', content: '$P < Q$', spokenText: 'P lebih kecil dari Q' },
          { label: 'C', content: '$P = Q$', spokenText: 'P sama dengan Q' },
          { label: 'D', content: 'Informasi yang diberikan belum cukup menjawab pertanyaan ini.' },
        ],
        correctAnswer: 'B',
        spokenQuestion:
          'Untuk setiap bilangan bulat k, m, n, x, y, dan z didefinisikan operasi baru sama dengan dalam kurung k dikurangi z ditambah y, dikali dalam kurung m ditambah n dikurangi x. Diketahui e merupakan suatu bilangan genap positif. Berdasarkan informasi yang diberikan, manakah hubungan kuantitas P dan Q berikut yang benar?',
        lang: 'id',
        explanation: {
          formal: {
            concept: 'Substitusi operasi aljabar terdefinisi baru dan analisis tanda untuk bilangan bulat genap positif.',
            known: [
              'Posisi elemen: $k = 3, m = 1, z = 1, n = 2, y = e, x = e$.',
              '$e$ adalah bilangan **genap positif**, sehingga $e \\in \\{2, 4, 6, 8, \\dots\\}$.',
            ],
            asked: 'Hubungan kuantitas $P$ dan $Q = 5$.',
            steps: [
              'Substitusikan ke definisi operasi: $P = (k - z + y)(m + n - x)$.',
              '$P = (3 - 1 + e)(1 + 2 - e) = (2 + e)(3 - e)$.',
              'Uji nilai genap positif terkecil $e = 2$: $P = (2 + 2)(3 - 2) = 4 \\times 1 = 4 < 5$.',
              'Untuk semua bilangan genap positif lainnya ($e \\ge 4$): faktor pertama $(2 + e) > 0$, sedangkan faktor kedua $(3 - e) \\le -1 < 0$.',
              'Perkalian bilangan positif dan negatif menghasilkan $P < 0 < 5$.',
              'Sehingga untuk seluruh $e$ genap positif berlaku $P \\le 4 < 5$, artinya $P < Q$.',
            ],
            whyCorrect: 'Syarat $e$ **genap positif** memaksa $e \\ge 2$, sehingga nilai terbesar $P$ adalah $4$, selalu kurang dari $Q = 5$.',
            whyOthersWrong: [
              'D adalah jebakan jika lupa syarat **genap**: bila $e = 1$ (ganjil), maka $P = (3)(2) = 6 > 5$.',
            ],
          },
          fastTrack: {
            strategyTitle: 'Substitusi Cepat e = 2 dan e = 4',
            steps: [
              'Pola faktor: $(2 + e)(3 - e)$.',
              'Masukkan $e = 2 \\implies 4 \\times 1 = 4 < 5$.',
              'Masukkan $e = 4 \\implies 6 \\times (-1) = -6 < 5$.',
              'Makin besar $e$, hasilnya makin negatif $\\rightarrow$ pasti **$P < Q$**!',
            ],
            snbtTip: 'Lingkari kata sifat bilangan seperti **genap**, **ganjil**, **positif**, atau **prima** — di sanalah kunci penentu P vs Q berada!',
          },
          conclusion: {
            answerLabel: 'B. P < Q',
            reminder: 'Setiap syarat domain (seperti bilangan genap positif) sangat menentukan hasil perbandingan P dan Q.',
          },
          spokenFormal:
            'Substitusi elemen ke rumus operasi baru: k sama dengan 3, z sama dengan 1, y sama dengan e, m sama dengan 1, n sama dengan 2, dan x sama dengan e. Diperoleh P sama dengan dalam kurung 2 ditambah e, dikali dalam kurung 3 dikurangi e. Karena e bilangan genap positif, nilainya mulai dari 2, 4, 6 dan seterusnya. Untuk e sama dengan 2, P sama dengan 4 kali 1 yaitu 4, kurang dari 5. Untuk e lebih besar atau sama dengan 4, nilai 3 minus e negatif sehingga P pasti negatif dan kurang dari 5. Jadi P selalu kurang dari Q.',
          spokenFastTrack:
            'Cara cepat: perhatikan syarat e genap positif. Uji e sama dengan 2 menghasilkan 4 kurang dari 5. Uji e sama dengan 4 menghasilkan negatif 6 yang juga kurang dari 5. Jadi pasti P lebih kecil dari Q.',
        },
      },
    ],
  },
  {
    id: 'slide-13',
    title: 'Soal 17',
    navLabel: '17',
    pdfPageLabel: 'Hal. 4 PDF',
    motivation: 'Tidak semua variabel harus dicari satu-satu. Kadang cukup lihat "paket hemat"-nya!',
    questions: [
      {
        number: 17,
        type: 'pq_comparison',
        raschDifficulty: 0.4,
        topic: 'Sistem Persamaan Linear Tiga Variabel',
        prompt:
          'System persamaan linear dalam $u, v,$ dan $w$ yaitu\n$$\\begin{cases} u - 2v + w = 12 \\\\ \\phantom{u - } 2v - w = 4 \\\\ u + 6v - 3w = 28 \\end{cases}$$\nMempunyai Solusi $u = a, v = b,$ dan $w = c$.\n\nBerdasarkan informasi yang diberikan manakah hubungan kuantitas P dan Q berikut yang benar?',
        pqTable: {
          pHeader: 'P',
          qHeader: 'Q',
          pValue: '$a - 4b + 2c$',
          qValue: '$6$',
          pSpoken: 'a dikurangi 4 b ditambah 2 c',
          qSpoken: '6',
        },
        options: [
          { label: 'A', content: '$P > Q$', spokenText: 'P lebih besar dari Q' },
          { label: 'B', content: '$P < Q$', spokenText: 'P lebih kecil dari Q' },
          { label: 'C', content: '$P = Q$', spokenText: 'P sama dengan Q' },
          { label: 'D', content: 'Informasi yang diberikan belum cukup menjawab pertanyaan ini.' },
        ],
        correctAnswer: 'A',
        spokenQuestion:
          'Sistem persamaan linear dalam u, v, dan w yaitu: persamaan pertama u dikurangi 2 v ditambah w sama dengan 12; persamaan kedua 2 v dikurangi w sama dengan 4; persamaan ketiga u ditambah 6 v dikurangi 3 w sama dengan 28. Mempunyai solusi u sama dengan a, v sama dengan b, dan w sama dengan c. Berdasarkan informasi yang diberikan, manakah hubungan kuantitas P dan Q berikut yang benar?',
        lang: 'id',
        explanation: {
          formal: {
            concept: 'Eliminasi blok/substitusi kombinasi linear pada SPLTV dependen (solusi tak hingga banyak tetapi ekspresi tertentu bernilai unik).',
            known: [
              '(1) $a - 2b + c = 12$',
              '(2) $2b - c = 4$',
              '(3) $a + 6b - 3c = 28$',
            ],
            asked: 'Membandingkan $P = a - 4b + 2c$ dengan $Q = 6$.',
            steps: [
              'Jumlahkan persamaan (1) dan (2) untuk mengeliminasi paket $(2b - c)$: $(a - 2b + c) + (2b - c) = 12 + 4 \\implies a = 16$.',
              'Uji konsistensi dengan persamaan (3): $a + 3(2b - c) = 16 + 3(4) = 16 + 12 = 28$ (konsisten!).',
              'Walaupun $b$ dan $c$ tidak tunggal secara terpisah, nilai kombinasi $(2b - c) = 4$ bernilai **tetap**.',
              'Tuliskan ulang $P$: $a - 4b + 2c = a - 2(2b - c)$.',
              'Substitusikan $a = 16$ dan $2b - c = 4$: $P = 16 - 2(4) = 16 - 8 = 8$.',
              'Bandingkan dengan $Q = 6$: karena $8 > 6$, maka $P > Q$.',
            ],
            whyCorrect: 'Ekspresi $a - 4b + 2c$ tepat bernilai $8$, sehingga secara pasti lebih besar dari $6$.',
            whyOthersWrong: [
              'D adalah jebakan terbesar! Banyak peserta mengira sistem kekurangan informasi karena $v$ dan $w$ tidak memiliki nilai tunggal.',
            ],
          },
          fastTrack: {
            strategyTitle: 'Metode Paket (1) - (2)',
            steps: [
              'Lihat target: $a - 4b + 2c$.',
              'Persamaan (1): $a - 2b + c = 12$.',
              'Persamaan (2): $\\quad 2b - c = 4$.',
              'Kurangkan langsung (1) $-$ (2): $a - 4b + 2c = 12 - 4 = 8$!',
              '$8 > 6 \\implies$ **$P > Q$**.',
            ],
            snbtTip: 'Sebelum mengira soal SPLTV memilih D, cek apakah ekspresi yang ditanya bisa dibuat dari penjumlahan/pengurangan persamaan!',
          },
          conclusion: {
            answerLabel: 'A. P > Q',
            reminder: 'Ketika sistem memiliki paket variabel kembar (seperti 2b - c), langsung manipulasi paket tersebut tanpa mencari satu per satu.',
          },
          spokenFormal:
            'Jumlahkan persamaan pertama dan kedua untuk menghilangkan negatif 2 b tambah c dengan positif 2 b kurang c, sehingga diperoleh a sama dengan 16. Cek persamaan ketiga: 16 ditambah 3 kali 4 sama dengan 28, artinya sistem konsisten. Nilai P adalah a dikurangi 4 b ditambah 2 c, yang sama dengan a dikurangi 2 dikali dalam kurung 2 b dikurangi c. Substitusi menghasilkan 16 dikurangi 2 kali 4 yaitu 8. Karena 8 lebih besar dari 6, maka P lebih besar dari Q.',
          spokenFastTrack:
            'Cara cepat satu langkah: kurangkan persamaan pertama dengan persamaan kedua! Diperoleh a minus 4 b tambah 2 c sama dengan 12 dikurangi 4 yaitu 8. Karena 8 lebih besar dari 6, jawabannya A.',
        },
      },
    ],
  },
  {
    id: 'slide-14',
    title: 'Soal 18',
    navLabel: '18',
    pdfPageLabel: 'Hal. 5 PDF',
    motivation: 'Soal isian singkat tidak punya pilihan ganda untuk ditebak — untung otakmu sudah terlatih!',
    questions: [
      {
        number: 18,
        type: 'short_answer',
        raschDifficulty: 0.25,
        topic: 'Statistika Dasar (Rata-rata & Median)',
        prompt:
          'Enam bilangan bulat positif yaitu $3, 5, 6, 2, 7, x$ memiliki rata-rata $5\\frac{1}{6}$. Jika median dari enam bilangan tersebut ditambah rata-ratanya adalah $\\frac{N}{3}$, nilai $N$ sama dengan ...',
        inputHint: '( isi dengan bilangan cacah )',
        correctAnswer: '32',
        spokenQuestion:
          'Enam bilangan bulat positif yaitu 3, 5, 6, 2, 7, x memiliki rata-rata 5 satu per enam. Jika median dari enam bilangan tersebut ditambah rata-ratanya adalah N per 3, nilai N sama dengan ...',
        lang: 'id',
        explanation: {
          formal: {
            concept: 'Hubungan rata-rata dengan jumlah data, pengurutan data genap untuk mencari median, dan operasi pecahan.',
            known: [
              'Enam bilangan: $3, 5, 6, 2, 7, x$ ($n = 6$).',
              'Rata-rata $\\bar{x} = 5\\frac{1}{6} = \\frac{31}{6}$.',
              '$\\text{Median} + \\bar{x} = \\frac{N}{3}$.',
            ],
            asked: 'Nilai $N$ (bilangan cacah).',
            formula: '$\\sum x_i = n \\cdot \\bar{x}$, dan untuk $n = 6$ (genap), $\\text{Median} = \\frac{x_{(3)} + x_{(4)}}{2}$.',
            steps: [
              'Hitung jumlah seluruh enam bilangan: $\\sum x_i = 6 \\times \\frac{31}{6} = 31$.',
              'Cari nilai $x$: $(3 + 5 + 6 + 2 + 7) + x = 31 \\implies 23 + x = 31 \\implies x = 8$.',
              'Urutkan keenam bilangan dari terkecil ke terbesar: $2, 3, 5, 6, 7, 8$.',
              'Karena jumlah data genap ($6$), median adalah rata-rata data ke-3 dan ke-4: $\\text{Median} = \\frac{5 + 6}{2} = \\frac{11}{2}$.',
              'Jumlahkan median dan rata-rata: $\\frac{11}{2} + \\frac{31}{6} = \\frac{33}{6} + \\frac{31}{6} = \\frac{64}{6} = \\frac{32}{3}$.',
              'Bandingkan dengan $\\frac{N}{3}$: diperoleh $N = 32$.',
            ],
            whyCorrect: 'Semua langkah aritmetika tepat menghasilkan pecahan paling sederhana $\\frac{32}{3}$, sehingga $N = 32$ berupa bilangan cacah.',
          },
          fastTrack: {
            strategyTitle: 'Kalikan 3 Sejak Awal',
            steps: [
              'Jumlah 6 data $= 6 \\times 5\\frac{1}{6} = 31 \\implies x = 31 - 23 = 8$.',
              'Data urut $2, 3, \\mathbf{5, 6}, 7, 8 \\implies \\text{Median} = 5{,}5 = \\frac{11}{2}$.',
              'Langsung kali $3$: $N = 3 \\times \\left(\\frac{11}{2} + \\frac{31}{6}\\right) = \\frac{33}{2} + \\frac{31}{2} = \\frac{64}{2} = 32$.',
            ],
            snbtTip: 'Jika ditanya $N$ dari $\\frac{N}{3}$, langsung kalikan seluruh suku dengan $3$ agar penyebut cepat seragam!',
          },
          conclusion: {
            answerLabel: '32',
            reminder: 'Jangan lupa mengurutkan data terlebih dahulu sebelum menentukan median.',
          },
          spokenFormal:
            'Jumlah enam bilangan adalah 6 dikali 31 per 6 yaitu 31. Karena 3 tambah 5 tambah 6 tambah 2 tambah 7 sama dengan 23, maka x sama dengan 31 dikurangi 23 yaitu 8. Data terurut menjadi 2, 3, 5, 6, 7, 8. Median data genap adalah rata-rata suku ketiga dan keempat yaitu 5 tambah 6 dibagi 2 sama dengan 11 per 2. Dijumlahkan dengan rata-rata 31 per 6 menjadi 33 tambah 31 seluruhnya per 6, yaitu 64 per 6 atau disederhanakan 32 per 3. Sehingga nilai N sama dengan 32.',
          spokenFastTrack:
            'Cara cepat: x langsung didapat 31 kurang 23 yaitu 8. Mediannya 11 per 2. Karena ditanya N dari N per 3, langsung kalikan 3 ke keduanya: 33 per 2 ditambah 31 per 2 sama dengan 64 per 2, hasilnya 32.',
        },
      },
    ],
  },
  {
    id: 'slide-15',
    title: 'Soal 19',
    navLabel: '19',
    pdfPageLabel: 'Hal. 5 PDF',
    motivation: 'Soal kecukupan data hanya minta satu hal: bisa dijawab pasti atau tidak. Jangan overthinking!',
    questions: [
      {
        number: 19,
        type: 'data_sufficiency',
        raschDifficulty: 0.9,
        topic: 'Kecukupan Data — Deret Aritmetika',
        prompt:
          'Barisan aritmetika $u_1, u_2, u_3, \\dots$ memiliki beda $-3$.\n\nApakah $u_1 + u_2 + u_3 + \\dots + u_{225} > 225$?',
        statements: [
          { label: '(1)', content: '$u_{25} < 0$.', spokenText: 'u 25 kurang dari 0' },
          { label: '(2)', content: '$u_{25} > -9$', spokenText: 'u 25 lebih dari negatif 9' },
        ],
        promptAfterStatements: 'Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.',
        options: [
          { label: 'A', content: 'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.' },
          { label: 'B', content: 'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.' },
          { label: 'C', content: 'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU saja tidak cukup.' },
          { label: 'D', content: 'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.' },
          { label: 'E', content: 'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.' },
        ],
        correctAnswer: 'A',
        spokenQuestion:
          'Barisan aritmetika u satu, u dua, u tiga, dan seterusnya memiliki beda negatif 3. Apakah jumlah u satu sampai u 225 lebih besar dari 225? Putuskan apakah pernyataan 1 dan 2 berikut cukup untuk menjawab pertanyaan tersebut.',
        lang: 'id',
        explanation: {
          formal: {
            concept: 'Jumlah $n$ suku deret aritmetika (dengan $n$ ganjil) sama dengan $n$ dikali suku tengahnya.',
            known: [
              'Barisan aritmetika dengan beda $b = -3$.',
              'Banyak suku $n = 225$ (ganjil).',
            ],
            asked: 'Apakah $S_{225} > 225$ dapat dijawab secara pasti (YA saja atau TIDAK saja)?',
            formula: 'Untuk $n$ ganjil, $S_n = n \\cdot u_{\\frac{n+1}{2}}$ dan $u_p = u_q + (p - q)b$.',
            steps: [
              'Tentukan indeks suku tengah: $\\frac{225 + 1}{2} = \\frac{226}{2} = 113$.',
              'Sehingga $S_{225} = 225 \\times u_{113}$.',
              'Sederhanakan pertanyaan: $225 \\cdot u_{113} > 225 \\iff u_{113} > 1$.',
              'Hubungkan $u_{113}$ dengan $u_{25}$: $u_{113} = u_{25} + (113 - 25)(-3) = u_{25} + 88(-3) = u_{25} - 264$.',
              '• **Uji Pernyataan (1)**: $u_{25} < 0$.',
              'Maka $u_{113} = u_{25} - 264 < -264$. Jelas $u_{113}$ **tidak mungkin** lebih besar dari $1$. Jawaban pasti: **TIDAK**. $\\rightarrow$ **(1) SAJA CUKUP**.',
              '• **Uji Pernyataan (2)**: $u_{25} > -9$.',
              'Jika $u_{25} = 0$, maka $u_{113} = -264 < 1$ (Jawab: **TIDAK**).',
              'Jika $u_{25} = 300$, maka $u_{113} = 36 > 1$ (Jawab: **YA**).',
              'Karena menghasilkan dua jawaban berbeda, maka **(2) SAJA TIDAK CUKUP**.',
            ],
            whyCorrect: 'Dalam soal kecukupan data, jawaban "TIDAK" yang pasti tetap dianggap **CUKUP**! Oleh sebab itu (1) saja cukup dan (2) saja tidak cukup.',
            whyOthersWrong: [
              'E adalah jebakan umum bagi siswa yang keliru menganggap pernyataan (1) tidak cukup hanya karena jawabannya adalah "TIDAK".',
            ],
          },
          fastTrack: {
            strategyTitle: 'Sederhanakan ke Suku Tengah',
            steps: [
              'Bagi $225$: pertanyaan hanyalah **"Apakah $u_{113} > 1$?"**',
              'Karena beda **negatif** ($-3$), makin besar indeks suku makin kecil nilainya!',
              'Pernyataan (1): $u_{25}$ sudah negatif $\\rightarrow$ pasti $u_{113}$ jauh lebih negatif $\\rightarrow$ pasti **TIDAK** (**CUKUP!**).',
              'Pernyataan (2): $u_{25}$ tidak punya batas atas (bisa $0$ atau $1.000$) $\\rightarrow$ **TIDAK CUKUP**.',
              'Langsung pilih **A**!',
            ],
            snbtTip: 'Pada barisan turun ($b < 0$): mengetahui satu suku sudah negatif langsung memastikan semua suku setelahnya juga negatif!',
          },
          conclusion: {
            answerLabel: 'A. Pernyataan (1) SAJA cukup, pernyataan (2) SAJA tidak cukup.',
            reminder: 'Pada soal kecukupan data, jawaban "PASTI TIDAK" tetap berarti pernyataan tersebut CUKUP.',
          },
          spokenFormal:
            'Karena banyak suku 225 adalah ganjil, jumlah 225 suku pertama sama dengan 225 dikali suku tengah yaitu u 113. Jadi pertanyaan ekuivalen dengan apakah u 113 lebih dari 1. Karena bedanya negatif 3, maka u 113 sama dengan u 25 dikurangi 88 kali 3, yaitu u 25 dikurangi 264. Pernyataan satu menyatakan u 25 kurang dari 0, sehingga u 113 pasti kurang dari negatif 264 dan jawabannya pasti tidak. Artinya pernyataan satu saja cukup. Pernyataan dua hanya menyatakan u 25 lebih dari negatif 9 tanpa batas atas, sehingga bisa menghasilkan u 113 kurang dari 1 maupun lebih dari 1. Jadi pernyataan dua tidak cukup.',
          spokenFastTrack:
            'Cara cepat: karena beda negatif, barisan selalu turun. Dari pernyataan satu, u 25 sudah negatif maka suku tengah u 113 pasti jauh lebih negatif, sehingga jawaban pasti tidak, artinya cukup. Dari pernyataan dua, u 25 tidak dibatasi atas sehingga nilainya bebas sangat besar atau negatif. Jadi jawabannya A.',
        },
      },
    ],
  },
  {
    id: 'slide-16',
    title: 'Soal 20',
    navLabel: '20',
    pdfPageLabel: 'Hal. 5 PDF',
    motivation: 'Soal terakhir! Tuntaskan dengan kepala dingin — sebentar lagi skor IRT kamu muncul!',
    questions: [
      {
        number: 20,
        type: 'data_sufficiency',
        raschDifficulty: 1.15,
        topic: 'Kecukupan Data — Diskriminan Parabola & Garis',
        prompt:
          'Fungsi $g$ dan $h$ dengan variabel real didefinisikan sebagai berikut.\n$g(x) = (x - 1)^2 + a$ dan $h(x) = 2x + b$\nUntuk bilangan bulat $a$ dan $b$ tertentu.\nApakah terdapat bilangan real $c$ sehingga $g(c) = h(c)$?',
        statements: [
          { label: '(1)', content: '$a > -1$ dan $b > -5$.', spokenText: 'a lebih dari negatif 1 dan b lebih dari negatif 5' },
          { label: '(2)', content: '$a < 3$ dan $b \\le 5$.', spokenText: 'a kurang dari 3 dan b kurang dari atau sama dengan 5' },
        ],
        promptAfterStatements: 'Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.',
        options: [
          { label: 'A', content: 'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.' },
          { label: 'B', content: 'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.' },
          { label: 'C', content: 'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU saja tidak cukup.' },
          { label: 'D', content: 'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.' },
          { label: 'E', content: 'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.' },
        ],
        correctAnswer: 'E',
        spokenQuestion:
          'Fungsi g dan h dengan variabel real didefinisikan sebagai berikut. g x sama dengan x dikurangi 1 dikuadratkan ditambah a, dan h x sama dengan 2 x ditambah b, untuk bilangan bulat a dan b tertentu. Apakah terdapat bilangan real c sehingga g c sama dengan h c? Putuskan apakah pernyataan 1 dan 2 berikut cukup untuk menjawab pertanyaan tersebut.',
        lang: 'id',
        explanation: {
          formal: {
            concept: 'Syarat keberadaan akar real persamaan kuadrat menggunakan diskriminan $D \\ge 0$.',
            known: [
              '$g(x) = (x - 1)^2 + a$ dan $h(x) = 2x + b$.',
              '$a$ dan $b$ bilangan bulat.',
            ],
            asked: 'Apakah ada bilangan real $c$ yang memenuhi $g(c) = h(c)$?',
            formula: 'Persamaan kuadrat $Ax^2 + Bx + C = 0$ memiliki akar real $\\iff D = B^2 - 4AC \\ge 0$.',
            steps: [
              'Samakan kedua fungsi: $(c - 1)^2 + a = 2c + b$.',
              'Uraikan dan susun menjadi bentuk baku: $c^2 - 2c + 1 + a - 2c - b = 0 \\implies c^2 - 4c + (a - b + 1) = 0$.',
              'Syarat ada $c \\in \\mathbb{R}$ adalah diskriminan $D \\ge 0$:',
              '$D = (-4)^2 - 4(1)(a - b + 1) \\ge 0 \\implies 16 - 4a + 4b - 4 \\ge 0$.',
              '$12 - 4a + 4b \\ge 0 \\iff 4(a - b) \\le 12 \\iff a - b \\le 3$.',
              '• **Uji (1) saja** ($a \\ge 0$ dan $b \\ge -4$):',
              '  – Ambil $a = 0, b = 0$: $a - b = 0 \\le 3$ (**YA**).',
              '  – Ambil $a = 0, b = -4$: $a - b = 4 > 3$ (**TIDAK**). $\\rightarrow$ Tidak cukup.',
              '• **Uji (2) saja** ($a \\le 2$ dan $b \\le 5$):',
              '  – Ambil $a = 2, b = 5$: $a - b = -3 \\le 3$ (**YA**).',
              '  – Ambil $a = 2, b = -5$: $a - b = 7 > 3$ (**TIDAK**). $\\rightarrow$ Tidak cukup.',
              '• **Uji (1) dan (2) BERSAMA-SAMA** ($a \\in \\{0, 1, 2\\}$ dan $b \\in \\{-4, -3, \\dots, 5\\}$):',
              '  – Ambil $a = 0, b = 0$: $a - b = 0 \\le 3$ (misal $c^2 - 4c + 1 = 0$, $D = 12 \\ge 0$, **YA**).',
              '  – Ambil $a = 2, b = -4$: $a - b = 6 > 3$ ($c^2 - 4c + 7 = 0$, $D = -12 < 0$, **TIDAK**).',
              'Bahkan keduanya digabung tetap bisa YA atau TIDAK $\\rightarrow$ **TIDAK CUKUP**.',
            ],
            whyCorrect: 'Selisih $a - b$ bisa mencapai $2 - (-4) = 6 > 3$ (tidak memotong) maupun $0 - 0 = 0 \\le 3$ (memotong) meski kedua pernyataan dipakai bersama.',
            whyOthersWrong: [
              'C sering dipilih jika siswa mengira $b \\ge -4$ dan $a \\le 2$ sudah membatasi $a - b \\le 3$, padahal nilai maksimumnya adalah $a_{\\max} - b_{\\min} = 2 - (-4) = 6$.',
            ],
          },
          fastTrack: {
            strategyTitle: 'Cari Rentang Ekstrem a - b',
            steps: [
              'Dari $(c-1)^2 + a = 2c + b \\implies c^2 - 4c + (a - b + 1) = 0$.',
              'Syarat memotong ($D \\ge 0$): $a - b \\le 3$.',
              'Gabungkan (1) & (2): $a \\in [0, 2]$ dan $b \\in [-4, 5]$.',
              'Cek nilai maksimum $a - b = 2 - (-4) = 6 > 3$ (TIDAK) dan nilai minimum $a - b = 0 - 5 = -5 \\le 3$ (YA).',
              'Dua kemungkinan masih muncul $\\rightarrow$ langsung pilih **E**!',
            ],
            snbtTip: 'Untuk menguji $a - b$ pada dua pernyataan gabungan, selalu hitung **$(a_{\\max} - b_{\\min})$** dan **$(a_{\\min} - b_{\\max})$**.',
          },
          conclusion: {
            answerLabel: 'E. Pernyataan (1) dan pernyataan (2) tidak cukup.',
            reminder: 'Gabungan dua fungsi berpotongan di bilangan real bila dan hanya bila diskriminan persamaan gabungannya D ≥ 0.',
          },
          spokenFormal:
            'Persamaan g c sama dengan h c menghasilkan persamaan kuadrat c kuadrat dikurangi 4 c ditambah dalam kurung a dikurangi b ditambah 1 sama dengan 0. Terdapat bilangan real c jika dan hanya jika diskriminannya lebih dari atau sama dengan 0, yaitu a dikurangi b kurang dari atau sama dengan 3. Dari gabungan pernyataan satu dan dua, bilangan bulat a berada di antara 0 sampai 2 dan b berada di antara negatif 4 sampai 5. Jika dipilih a sama dengan 0 dan b sama dengan 0, a dikurangi b adalah 0, sehingga ada solusi real. Namun jika dipilih a sama dengan 2 dan b sama dengan negatif 4, a dikurangi b adalah 6 yang lebih dari 3, sehingga tidak ada solusi real. Oleh karena itu kedua pernyataan bersama-sama tetap tidak cukup.',
          spokenFastTrack:
            'Cara cepat: syarat diskriminan menghasilkan a dikurangi b kurang dari atau sama dengan 3. Gabungkan kedua pernyataan: nilai a terbesar 2 dan b terkecil negatif 4 memberi selisih 6 yang tidak memenuhi, sedangkan nilai a terkecil 0 dan b terbesar 5 memberi selisih negatif 5 yang memenuhi. Karena masih ambigu, langsung pilih E.',
        },
      },
    ],
  },
];

/** Daftar datar seluruh 20 soal sesuai urutan PDF */
export const ALL_QUESTIONS: QuestionItem[] = EXAM_SLIDES.flatMap((slide) => slide.questions);

/** Peta cepat nomor soal -> indeks slide */
export const QUESTION_TO_SLIDE_INDEX: Record<number, number> = EXAM_SLIDES.reduce(
  (acc, slide, index) => {
    for (const q of slide.questions) {
      acc[q.number] = index;
    }
    return acc;
  },
  {} as Record<number, number>
);
