# 🍲 WARUNG LADS - Website Kuliner Modern

Selamat datang di repositori website **WARUNG LADS** (*Cita Rasa Juara, Harga Mahasiswa*). Website ini dirancang khusus untuk memenuhi kebutuhan kuliner modern dengan menu-menu makanan nusantara terpopuler, harga terjangkau, keranjang belanja interaktif, struk digital, serta sistem autentikasi terpisah untuk **Pelanggan** dan **Admin (Pengelola Resto)**.

---

## 🚀 Cara Menjalankan Website

Aplikasi ini dibuat secara fleksibel dan dapat dijalankan dengan **2 cara mudah**:

### Cara 1: Langsung di Browser (Tanpa Instalasi Apapun)
1. Buka folder proyek di File Explorer: `c:\Users\ASUS\Documents\Tugas\Warung Lads2`.
2. Klik ganda file **`index.html`** untuk membuka website pelanggan di Google Chrome, Microsoft Edge, atau browser lainnya.
3. Untuk halaman admin, buka **`admin.html`**.
4. Untuk halaman login, buka **`login.html`**.

### Cara 2: Menggunakan Server Lokal Node.js
Pastikan Node.js telah terpasang di komputer Anda:
```bash
# Menjalankan server lokal (tanpa perlu install library tambahan)
npm start
# atau
node server.js
```
Lalu buka tautan berikut di browser:
- 📱 **Halaman Pelanggan:** [http://localhost:3000](http://localhost:3000)
- ⚙️ **Panel Admin:** [http://localhost:3000/admin.html](http://localhost:3000/admin.html)
- 🔐 **Halaman Login:** [http://localhost:3000/login.html](http://localhost:3000/login.html)

---

## 🔐 Akun Login Demo (Tersedia Tombol 1-Klik)

Untuk mempermudah dosen, penguji, atau tester dalam mencoba seluruh fitur, disediakan akun demo yang dapat diisi otomatis dengan tombol **"1-Klik Demo"**:

| Peran (Role) | Email | Kata Sandi (Password) | Hak Akses |
| :--- | :--- | :--- | :--- |
| **Administrator / Kasir** | `admin@warunglads.com` | `admin123` | Akses penuh dashboard admin, kelola menu (CRUD), update status pesanan, lihat laporan penjualan |
| **Pelanggan Demo** | `pelanggan@warunglads.com` | `pelanggan123` | Pesan menu, gunakan kupon promo, checkout, cek riwayat pesanan & cetak struk |

> 💡 **Registrasi Pelanggan Baru:** Pelanggan baru juga dapat mendaftar langsung melalui menu **Daftar Akun Baru** pada halaman `login.html`.

---

## 🍽️ Menu Makanan Terbaik & Populer (Harga Terjangkau)

Daftar menu andalan WARUNG LADS terbagi ke dalam kategori:

1. **Makanan Berat & Best Seller 🍛:**
   - **Nasi Ayam Bakar Madu Lads** (Rp 22.000) - Bumbu madu karamel gurih legit + sambal terasi matang.
   - **Nasi Bebek Sambal Korek Juara** (Rp 26.000) - Bebek garing gurih + ulekan sambal korek nampol.
   - **Nasi Goreng Spesial Lads** (Rp 18.000) - Aroma smokey wajan baja, sosis, bakso, ayam suwir & telur mata sapi.
   - **Mie Nyemek Komplit Lads** (Rp 16.000) - Mie kuah nyemek medok kental, telur & bakso.
   - **Nasi Kulit Krispi Sambal Bawang** (Rp 15.000) - Kulit ayam super renyah kriuk + telur ceplok + sambal bawang.
   - **Indomie Bangladesh Premium** (Rp 14.000) - Racikan kuah rempah kari khas Medan/Aceh + telur setengah matang.
   - **Ayam Geprek Keju Mozarella** (Rp 20.000) - Fillet ayam digeprek sambal rawit merah + lelehan keju mozarella bakar.
   - **Nasi Gila Komplit Lads** (Rp 18.000) - Tumisan sosis, bakso, telur bumbu lada hitam di atas nasi pulen.

2. **Camilan & Snack 🍟:**
   - **Tahu Cabe Garam Krispi** (Rp 12.000) - Tahu sutra tepung krispi dengan tumisan cabai rawit & bawang putih garing.
   - **Pisang Goreng Keju Karamel** (Rp 14.000) - Pisang raja goreng krispi ditaburi parutan keju cheddar & susu karamel.
   - **Tempe Mendoan Royall Isi 4** (Rp 12.000) - Mendoan hangat bumbu ketumbar daun bawang + sambal kecap rawit.
   - **Cireng Crispy Bumbu Rujak** (Rp 12.000) - Cireng kenyal renyah di luar + cocolan saus rujak pedas manis asam.
   - **Dimsum Ayam Mentai Isi 4** (Rp 18.000) - Dimsum ayam padat juicy dengan saus mentai gurih torched.

3. **Minuman Segar & Kopi 🧋:**
   - **Es Teh Manis Jumbo Lads** (Rp 5.000) - Racikan teh melati wangi pekat gelas jumbo.
   - **Es Jeruk Nipis Selasih** (Rp 8.000) - Perasan jeruk nipis asli + selasih segar pelepas dahaga.
   - **Kopi Susu Gula Aren Lads** (Rp 15.000) - Espresso ganda biji lokal + susu creamy + gula aren asli.
   - **Es Cincau Milosaurus** (Rp 12.000) - Cincau lembut disiram Milo pekat + taburan bubuk Milo melimpah.

4. **Paket Hemat Kombo 🏷️:**
   - **Paket Kombo Mahasiswa Kenyang** (Rp 24.000) - Nasi Ayam Bakar Madu + Es Teh Manis Jumbo + Kerupuk.
   - **Paket Nongkrong Bareng Lads** (Rp 45.000) - Tahu Cabe Garam + Cireng Rujak + 2 Gelas Kopi Susu Aren.

---

## 🎟️ Kode Voucher Promo Aktif
- `LADSHEMAT` : Diskon 15% (Minimal transaksi Rp 30.000)
- `MAHASISWA5K`: Potongan langsung Rp 5.000 (Minimal belanja Rp 20.000)
- `WARUNGSERU` : Diskon 20% (Khusus transaksi besar / paket nongkrong)

---

## ✨ Fitur-Fitur Unggulan

### Fitur Sisi Pelanggan (Customer):
- **Katalog Interaktif:** Filter per kategori (Best Seller, Makanan, Camilan, Minuman, Paket), pencarian real-time, dan pengurutan harga/popularitas.
- **Detail Menu & Kustomisasi:** Modal detail untuk memilih tingkat kepedasan (Level 0 s/d 5) dan catatan pesanan khusus.
- **Keranjang Belanja (Cart Drawer):** Tambah, kurangi, hapus menu, dan kalkulasi otomatis.
- **Tipe Pesanan Lengkap:**
  - 🍽️ *Makan di Tempat (Dine-in)* dengan input nomor meja.
  - 🥡 *Bungkus Bawa Pulang (Takeaway)*.
  - 🛵 *Pesan Antar ke Alamat (Delivery)* dengan ongkir otomatis Rp 5.000.
- **Metode Pembayaran Lengkap:**
  - QRIS (dengan tampilan barcode digital QRIS).
  - Transfer Bank (BCA, Mandiri, BRI).
  - Tunai / Bayar di Kasir (COD).
- **Struk / Nota Pembelian Digital:** Bisa langsung dicetak (Print / Simpan PDF) dengan format kasir profesional.
- **Pelacakan "Pesanan Saya":** Melihat riwayat status pesanan secara real-time (*Menunggu*, *Dimasak*, *Siap/Antar*, *Selesai*).

### Fitur Sisi Administrator (Admin & Kasir):
- **Ringkasan Statistik (KPI Cards):** Total omzet/pendapatan, jumlah pesanan, pesanan aktif yang sedang diproses, total menu aktif, dan pelanggan terdaftar.
- **Manajemen Pesanan Real-Time:**
  - Filter pesanan berdasarkan status.
  - Pengubahan status pesanan (*Menunggu* &rarr; *Dimasak* &rarr; *Siap/Antar* &rarr; *Selesai* &rarr; *Dibatalkan*).
  - Modal rincian pesanan lengkap dengan nomor telepon pelanggan dan tombol direct WhatsApp (`wa.me`).
  - Cetak ulang struk kasir untuk dapur / kasir.
- **Manajemen Menu Makanan (CRUD Lengkap):**
  - Tambah menu baru dengan form lengkap (Nama, Kategori, Harga, Harga Coret, Level Pedas, Estimasi Waktu, Foto URL, Badge).
  - Edit menu yang sudah ada.
  - Toggle cepat ketersediaan stok (*Tersedia* / *Habis*).
  - Hapus menu.
- **Laporan Penjualan Produk:** Menampilkan kuantitas porsi terjual dan total omzet per menu untuk analisis laba resto.
- **Reset Database Default:** Tombol 1-klik untuk mengembalikan data awal jika ingin mengulang pengujian dari awal.

---

## 📁 Struktur Berkas Proyek

```
Warung Lads2/
├── index.html          # Halaman Utama Website Pelanggan
├── admin.html          # Panel Dashboard Administrator / Kasir
├── login.html          # Halaman Login Admin, Pelanggan, & Registrasi
├── server.js           # Server HTTP Node.js bawaan (zero-dependency)
├── package.json        # Konfigurasi npm script
├── README.md           # Dokumentasi lengkap proyek
├── css/
│   └── style.css       # Custom stylesheet, animasi, dan format cetak struk
└── js/
    ├── data.js         # Seed data awal (menu, user, order) & LocalStorage DB
    ├── auth.js         # Sistem autentikasi, proteksi halaman, session, toast
    ├── app.js          # Logika frontend pelanggan, katalog, cart, checkout
    └── admin.js        # Logika dashboard admin, CRUD menu, order updater
```

---

*Dibuat dengan dedikasi penuh untuk tugas pengembangan aplikasi web modern WARUNG LADS.*
