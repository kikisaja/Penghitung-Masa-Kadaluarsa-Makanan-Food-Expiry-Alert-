# 🍎 Food Expiry Alert (Penghitung Masa Kadaluarsa Makanan)

Aplikasi pemantau masa kedaluarsa makanan (*Food Expiry Alert*) berbasis JavaScript murni untuk mencatat daftar bahan makanan, menghitung sisa hari secara otomatis terhadap tanggal hari ini, serta mengelompokkan status keamanan menggunakan penyimpanan lokal (*LocalStorage*).

---

## 🎯 Konsep Pembelajaran RPL / Pemrograman Web

1. **Date Object Difference Calculation:**
   Menghitung selisih milidetik antara tanggal kedaluarsa dengan tanggal hari ini, lalu dikonversi ke satuan hari menggunakan pembagian matematis (`Math.ceil`).
2. **Persistent Storage (`LocalStorage`):**
   Menyimpan, mengambil, dan memperbarui data array objek makanan ke penyimpanan lokal peramban agar data tidak hilang saat halaman dimuat ulang.
3. **Array Sorting & Dynamic Badge Status:**
   Mengurutkan daftar item berdasarkan tanggal kedaluarsa terdekat (`.sort()`) serta menerapkan kelas lencana warna dinamis (*safe*, *warning*, *expired*).

---

## 📂 Struktur Folder Proyek

```text
├── index.html       # Formulir input nama makanan & tanggal, serta wadah daftar item
├── style.css        # Desain Neobrutalism pink-pop, lencana status badge, & bayangan keras
└── script.js        # Logika selisih hari tanggal, LocalStorage persistence, & DOM renderer
