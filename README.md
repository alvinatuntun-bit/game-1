# Petualangan Bermain Bersama — Kuis Tematik PPKn & PJOK

Game kuis pilihan ganda interaktif untuk pembelajaran **Tematik SD** dengan integrasi mata pelajaran **PPKn** dan **PJOK** pada materi **Bermain Bersama dengan Disiplin, Sportif, dan Kerja Sama**.

## Fitur Utama

- **20 Soal Tematik Terstruktur** (10 soal **PPKn** + 10 soal **PJOK**) mencakup 3 nilai karakter utama:
  - **Disiplin** (antre giliran, mematuhi aturan, tepat waktu, pemanasan, mendengar aba-aba peluit, merapikan alat).
  - **Sportif** (jujur, menerima kekalahan dengan lapang dada, tidak mengejek teman, menghormati wasit, berjabat tangan).
  - **Kerja Sama** (musyawarah, berbagi tugas, saling menolong, kompak saat tarik tambang/estafet, mengoper bola, komunikasi tim).
- **Pilihan Mode Bermain:**
  - Filter mata pelajaran: *Semua*, *Fokus PPKn*, atau *Fokus PJOK*.
  - Pilihan jumlah soal: 10, 15, atau 20 soal.
  - Mode waktu: *25 Detik/soal* (dengan bonus kecepatan) atau *Santai* (tanpa batas waktu).
- **Pengacakan Otomatis:** Urutan soal dan posisi pilihan jawaban (A–D) diacak di setiap permainan.
- **Mekanik Game Seru:**
  - Sistem skor dengan **Streak Bonus** dan **Bonus Kecepatan**.
  - Bantuan **50:50** (2x per sesi) untuk menghilangkan 2 pilihan yang salah.
  - Efek suara ceria (Web Audio API, tanpa file audio eksternal) yang bisa dimatikan.
  - Efek konfeti untuk jawaban benar dan layar kemenangan.
- **Umpan Balik Edukatif:** Pembahasan lengkap dan pesan nilai karakter langsung muncul setiap kali menjawab.
- **Laporan Hasil & Cetak Sertifikat:**
  - Rekap skor, bintang (1–3), akurasi, dan streak terbaik.
  - Statistik penguasaan per **Nilai Karakter** dan per **Mata Pelajaran**.
  - Daftar **Pembahasan Jawaban** dengan filter (*Semua*, *Perlu Belajar*, *Benar*).
  - Tombol **Cetak Sertifikat** yang rapi langsung dari browser.
- **Ringkasan Materi (*Belajar Cepat*)**: Panduan singkat sebelum bermain.
- **Rekor Lokal:** Skor tertinggi, streak terbaik, dan jumlah permainan disimpan otomatis di `localStorage`.
- **Responsif & Aksesibel:** Nyaman dimainkan di HP, tablet, maupun laptop (mendukung shortcut keyboard `A–D` / `1–4` dan `Enter`).

## Struktur File

| File | Keterangan |
| --- | --- |
| `index.html` | Halaman utama game (beranda, layar kuis, layar hasil, dan modal materi). |
| `styles.css` | Desain visual ramah anak, responsif, animasi, dan style cetak sertifikat. |
| `questions.js` | Bank 20 soal Tematik PPKn & PJOK (mudah ditambah atau diubah oleh guru). |
| `audio.js` | Sintesis efek suara ringan menggunakan Web Audio API. |
| `game.js` | Logika kuis, pengacakan, timer, bantuan 50:50, statistik, review, dan konfeti. |

## Cara Menjalankan

Tidak memerlukan instalasi maupun *build step*! Cukup buka file `index.html` di browser modern (Chrome, Edge, Firefox, Safari).

### Publikasi di GitHub Pages

1. Buka tab **Settings → Pages** pada repository GitHub ini.
2. Pada bagian **Build and deployment**, pilih **Source: Deploy from a branch**.
3. Pilih branch **`main`** dan folder **`/ (root)`**, lalu klik **Save**.
4. Tunggu beberapa saat, game dapat langsung dimainkan melalui tautan GitHub Pages!

## Menambah Soal Baru

Buka `questions.js` dan tambahkan objek baru ke dalam array `QUESTION_BANK`:

```js
{
  id: 'ppkn-11',
  subject: 'PPKn', // 'PPKn' atau 'PJOK'
  value: 'Disiplin', // 'Disiplin' | 'Sportif' | 'Kerja Sama'
  icon: '🎯',
  question: 'Tulis pertanyaan di sini...',
  options: ['Pilihan 1', 'Pilihan 2', 'Pilihan 3', 'Pilihan 4'],
  correctIndex: 0, // indeks jawaban benar (0 sampai 3)
  explanation: 'Penjelasan singkat mengapa jawaban tersebut benar.',
  tip: 'Pesan nilai karakter untuk siswa.'
}
```
