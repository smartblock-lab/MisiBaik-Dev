# MuKi · Fase 6.1.2 — GitHub Pages (DEMO)

Varian statis untuk pengujian PWA secara langsung di Android dan iPhone
berdasarkan UI Fase 6.1.1. Tidak ada koneksi ke Google Sheets atau Apps Script.
Semua data fiktif berjalan dalam memori Web Worker. Data, PIN dan pemeriksaan
akses demo dapat terlihat/diubah di browser; ini bukan keamanan produksi.
Data demo kembali ke awal saat halaman dimuat ulang/ditutup. Jangan masukkan
identitas atau kontak siswa/wali sungguhan. WA/email tidak dikirim.

## Hosting

1. Buat repository khusus demo, misalnya `muki-dev`, public untuk GitHub Pages gratis.
2. Ekstrak ZIP; upload **seluruh isi** folder hasil ekstrak, termasuk folder
   `assets`, `index.html`, `demo-client.js`, `demo-worker.js`, manifest,
   `sw.js`, dan file kosong `.nojekyll` ke root branch `main`.
   Jangan upload ZIP sebagai satu file. Bila .nojekyll tak terunggah, buat
   file kosong dengan nama itu di root. Tidak perlu menjalankan npm.
3. Commit changes.
4. Settings → Pages → Build and deployment → Source: Deploy from a branch;
   Branch: main, /(root) → Save. Tunggu deployment berhasil.
5. Buka URL yang ditampilkan Pages. URL biasanya
   https://USERNAME.github.io/muki-dev/ . Pastikan HTTPS.
6. Android Chrome: menu ⋮ → Install app / Tambahkan ke layar utama.
   iPhone Safari: Bagikan → Tambahkan ke Layar Utama (aktifkan Open as Web App jika ada).
   Buka dari ikon home screen. Jangan gunakan browser internal WhatsApp.

## Akun uji fiktif

* Siswa: aisyah.demo / 246810
* Wali: 975318 (dari menu Ruang Orang Tua setelah login siswa)
* Admin: admin / DemoAdmin!62026

Siswa demo memiliki saldo 300 poin dan satu jurnal menunggu verifikasi.
Seluruh data demo independen per halaman/per perangkat.

## Pengujian HP

- Login, keyboard PIN, scroll halaman, modal PIN wali dan scroll daftar.
- Jurnal: program, kalender, cek/uncek task (animasi dan audio), draft, submit.
- Wali: PIN salah/benar, verifikasi per subkategori, finalisasi, saldo berubah.
- Reward: redeem voucher, kuis, kembali ke beranda.
- Admin: login, daftar siswa, mapping wali, master program, kategori, subkategori, task.
- Loading: navigasi, login, simpan/submit, tidak terjadi blank/freeze, tombol cancel/submit simetris.
- PWA: buka dari ikon, layar berdiri, safe area dan scroll. Setelah aset tercache,
  demo dapat dimuat offline pada kondisi cache tersedia, tetapi data tidak persisten.

Jika sebelumnya menginstal versi lain, hapus ikon versi lama dan bersihkan data situs untuk
URL demo bila masih tampil build lama. Perubahan pada GitHub Pages dapat memerlukan
waktu hingga deployment selesai. Tes ini bukan tes API production, sinkronisasi
antar perangkat, notifikasi, atau performa Google Sheets. Integrasi backend nyata
dan arsitektur akses aman direncanakan pada fase 6.2.

## Verifikasi pengembangan

Uji otomatis di lingkungan JavaScript terkontrol lulus: cache PWA di subpath,
akses siswa/wali/admin, loader, checklist, review/poin, reward/kuis. Pengujian
browser HP fisik dan deployment live GitHub Pages belum dilakukan.
