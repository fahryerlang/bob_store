# Panduan Penggunaan BobStore

## 📝 Langkah-Langkah Setup Awal

### 1. Persiapan

Pastikan sudah terinstall:
- Node.js (v18+) atau Bun
- MySQL Server
- Git (opsional)

### 2. Setup Database

1. Buka MySQL dan buat database:
```sql
CREATE DATABASE kasir_bob_store;
```

2. Update file `.env` dengan credentials MySQL Anda:
```env
DATABASE_URL="mysql://root:password@localhost:3306/kasir_bob_store"
```
Ganti `root` dan `password` sesuai dengan username dan password MySQL Anda.

### 3. Setup Clerk (Authentication)

1. Kunjungi [https://clerk.com](https://clerk.com) dan buat akun gratis
2. Klik "Add application" / "Create application"
3. Beri nama aplikasi (misal: "BobStore")
4. Pilih metode login yang diinginkan (Email, Google, dll)
5. Setelah dibuat, copy API keys:
   - **Publishable Key** (dimulai dengan `pk_test_...`)
   - **Secret Key** (dimulai dengan `sk_test_...`)
6. Paste ke file `.env`:
```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxx
CLERK_SECRET_KEY=sk_test_xxxxx
```

### 4. Install & Migrasi

```bash
# Install dependencies
bun install

# Jalankan migrasi database
bunx prisma migrate dev

# Generate Prisma Client
bunx prisma generate
```

### 5. Jalankan Aplikasi

```bash
bun dev
```

Buka browser dan akses: `http://localhost:3000`

---

## 👤 Membuat Admin Pertama

### Cara 1: Melalui Database (Recommended)

1. Daftar akun baru di aplikasi
2. Buka MySQL dan jalankan query:
```sql
USE kasir_bob_store;
UPDATE User SET role = 'ADMIN' WHERE email = 'email-anda@example.com';
```

### Cara 2: Melalui Prisma Studio

```bash
bunx prisma studio
```
- Buka User table
- Cari user Anda
- Ubah field `role` menjadi `ADMIN`
- Save

---

## 🎯 Panduan Penggunaan per Role

### 👑 ADMIN

#### A. Mengelola Produk

1. Login sebagai Admin
2. Klik menu **"Produk"** di sidebar
3. **Menambah Produk:**
   - Klik tombol **"Tambah Produk"**
   - Isi form:
     - Nama Produk (misal: "Indomie Goreng")
     - Harga (misal: 3500)
     - Stok (misal: 100)
     - Satuan (misal: "pcs")
     - Deskripsi (opsional)
     - URL Gambar (opsional)
   - Klik **"Simpan"**

4. **Mengubah Produk:**
   - Klik icon **Edit** (pensil) pada produk
   - Ubah data yang diperlukan
   - Klik **"Simpan"**

5. **Menghapus Produk:**
   - Klik icon **Hapus** (tempat sampah)
   - Konfirmasi penghapusan

#### B. Mengelola Pengguna

1. Klik menu **"Pengguna"** di sidebar
2. **Mengubah Role User:**
   - Klik icon **Edit** pada user
   - Pilih Role:
     - **ADMIN**: Akses penuh
     - **KASIR**: Bisa proses transaksi & lihat laporan
     - **PEMBELI**: Bisa belanja online
   - Centang **"Member"** jika user adalah member
   - Isi No. HP dan Alamat (opsional)
   - Klik **"Simpan"**

3. **Menghapus User:**
   - Klik icon **Hapus**
   - Konfirmasi penghapusan

#### C. Melihat Laporan

1. Klik menu **"Laporan"**
2. Pilih rentang tanggal
3. Sistem menampilkan:
   - Total Pendapatan
   - Total Transaksi
   - Penjualan per Produk
   - Daftar detail transaksi
4. Klik **"Cetak Laporan"** untuk print

---

### 💰 KASIR

#### A. Melakukan Transaksi (Point of Sale)

1. Login sebagai Kasir
2. Klik menu **"Kasir"**
3. **Proses Transaksi:**
   - Cari produk menggunakan search box
   - Klik produk untuk menambahkan ke keranjang
   - Atur jumlah dengan tombol **+** dan **-**
   - (Opsional) Pilih pelanggan member dari dropdown
   - Masukkan **Jumlah Bayar**
   - Sistem otomatis hitung **Kembalian**
   - Klik **"Proses Pembayaran"**
   - Transaksi selesai, struk bisa dicetak

#### B. Mendaftarkan Member Baru

Saat ini dilakukan melalui menu Users (jika kasir diberi akses) atau pembeli mendaftar sendiri, kemudian kasir/admin mengaktifkan status member.

#### C. Melihat Laporan

Sama seperti Admin, kasir bisa:
- Klik menu **"Laporan"**
- Filter berdasarkan tanggal
- Lihat total penjualan
- Print laporan untuk tutup kasir

---

### 🛒 PEMBELI

#### A. Belanja Online

1. Login sebagai Pembeli
2. Otomatis diarahkan ke halaman **Toko**
3. **Cara Belanja:**
   - Browse produk yang tersedia
   - Klik **"Tambah ke Keranjang"**
   - Klik tombol **"Keranjang"** di pojok kanan atas
   - Cek item di keranjang
   - Atur jumlah jika perlu
   - Klik **"Checkout"**
   - Pesanan dibuat dengan status **PENDING**

4. **Pembayaran:**
   - Lakukan pembayaran secara offline (kasir)
   - Kasir akan memproses pembayaran
   - Status berubah menjadi **COMPLETED**

#### B. Melihat Riwayat Transaksi

1. Klik menu **"Riwayat"**
2. Lihat semua transaksi Anda
3. Klik transaksi untuk melihat detail:
   - Tanggal pembelian
   - Status (Pending/Completed/Cancelled)
   - List produk yang dibeli
   - Total pembayaran

---

## 💡 Tips & Trik

### Untuk Admin/Kasir:

1. **Stock Management:**
   - Cek stok produk secara berkala
   - Update stok saat ada barang masuk
   - Hapus produk yang sudah tidak dijual

2. **Laporan:**
   - Buat laporan harian untuk tutup kasir
   - Analisis produk terlaris dari laporan
   - Filter berdasarkan periode tertentu

3. **Member Management:**
   - Aktifkan status member untuk pelanggan loyal
   - Member bisa dipilih saat transaksi di kasir
   - Bisa dikembangkan untuk sistem diskon

### Untuk Pembeli:

1. **Belanja Efektif:**
   - Gunakan search untuk cari produk cepat
   - Cek stok sebelum checkout
   - Simpan riwayat transaksi untuk referensi

2. **Status Pesanan:**
   - **PENDING** = Menunggu pembayaran
   - **COMPLETED** = Sudah dibayar
   - **CANCELLED** = Dibatalkan

---

## 🔧 Troubleshooting

### Database Connection Error
```
Error: P1001: Can't reach database server
```
**Solusi:**
- Pastikan MySQL berjalan
- Cek username/password di `.env`
- Pastikan database `kasir_bob_store` sudah dibuat

### Clerk Authentication Error
```
Clerk: Missing publishable key
```
**Solusi:**
- Pastikan file `.env` ada di root folder
- Cek API keys dari Clerk Dashboard
- Restart development server (`bun dev`)

### Prisma Client Error
```
Cannot find module '@prisma/client'
```
**Solusi:**
```bash
bunx prisma generate
```

### Port Already in Use
```
Error: Port 3000 is already in use
```
**Solusi:**
- Hentikan process yang menggunakan port 3000
- Atau ubah port di `package.json`: `"dev": "next dev -p 3001"`

---

## 📞 Support

Jika ada pertanyaan atau menemukan bug, silakan buat issue di repository atau hubungi developer.

---

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Clerk Documentation](https://clerk.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
