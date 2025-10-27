# 🚀 Quick Start Guide - BobStore

## Langkah Cepat Setup (5 Menit)

### 1️⃣ Persiapan Database MySQL

Buka MySQL Command Line atau MySQL Workbench, lalu jalankan:

```sql
CREATE DATABASE kasir_bob_store;
```

### 2️⃣ Update File .env

File `.env` sudah ada di project. Update baris berikut:

```env
DATABASE_URL="mysql://root:PASSWORD_ANDA@localhost:3306/kasir_bob_store"
```

Ganti `PASSWORD_ANDA` dengan password MySQL Anda. Jika tidak ada password, kosongkan:
```env
DATABASE_URL="mysql://root:@localhost:3306/kasir_bob_store"
```

### 3️⃣ Setup Clerk (Authentication)

1. Buka [https://clerk.com](https://clerk.com) dan buat akun gratis
2. Klik **"Add application"**
3. Nama: `BobStore`
4. Pilih metode login: **Email** (atau tambahkan Google/Facebook)
5. Setelah dibuat, akan muncul API keys
6. Copy kedua keys dan paste ke file `.env`:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxx
CLERK_SECRET_KEY=sk_test_xxxxxxxx
```

### 4️⃣ Install & Migrate

Buka terminal di folder project, lalu jalankan:

```bash
# Install dependencies
bun install

# Migrasi database
bunx prisma migrate dev

# Generate Prisma Client
bunx prisma generate
```

### 5️⃣ Jalankan Aplikasi

```bash
bun dev
```

Buka browser: `http://localhost:3000` 🎉

---

## 🔑 Membuat Admin Pertama (2 Langkah)

### Langkah 1: Daftar Akun
1. Buka `http://localhost:3000`
2. Klik **"Masuk Sebagai Admin/Kasir"**
3. Klik **"Sign up"**
4. Daftar dengan email Anda
5. Verify email (cek inbox)

### Langkah 2: Set Role Admin
Buka MySQL dan jalankan:

```sql
USE kasir_bob_store;

-- Lihat semua user
SELECT id, nama, email, role FROM User;

-- Update role menjadi ADMIN (ganti email dengan email Anda)
UPDATE User SET role = 'ADMIN' WHERE email = 'your-email@example.com';

-- Cek hasil
SELECT id, nama, email, role FROM User;
```

✅ Sekarang Anda sudah bisa login sebagai Admin!

---

## 📝 Testing Fitur (5 Menit)

### Test 1: Tambah Produk (Admin)

1. Login sebagai Admin
2. Klik **"Produk"** di sidebar
3. Klik **"Tambah Produk"**
4. Isi form:
   - Nama: `Indomie Goreng`
   - Harga: `3500`
   - Stok: `100`
   - Satuan: `pcs`
5. Klik **"Simpan"**

Ulangi untuk beberapa produk lagi.

### Test 2: POS System (Kasir)

1. Buat user baru atau ubah role user lain menjadi KASIR
2. Login sebagai Kasir
3. Klik **"Kasir"**
4. Klik produk untuk tambahkan ke keranjang
5. Masukkan Jumlah Bayar: `10000`
6. Lihat kembalian otomatis
7. Klik **"Proses Pembayaran"**

### Test 3: Shopping (Pembeli)

1. Buat user baru (default role: PEMBELI)
2. Login sebagai Pembeli
3. Otomatis masuk halaman **Toko**
4. Klik **"Tambah ke Keranjang"** pada beberapa produk
5. Klik tombol **"Keranjang"** di pojok kanan atas
6. Klik **"Checkout"**
7. Klik **"Riwayat"** untuk lihat pesanan

---

## 🎯 Shortcut Akses Halaman

Setelah setup selesai:

### Untuk Admin:
- Dashboard: `http://localhost:3000/dashboard`
- Produk: `http://localhost:3000/dashboard/products`
- User: `http://localhost:3000/dashboard/users`
- Laporan: `http://localhost:3000/dashboard/reports`

### Untuk Kasir:
- POS: `http://localhost:3000/dashboard/kasir`
- Laporan: `http://localhost:3000/dashboard/reports`

### Untuk Pembeli:
- Toko: `http://localhost:3000/shop`
- Riwayat: `http://localhost:3000/shop/history`

---

## ⚡ Troubleshooting Cepat

### Error: "Can't reach database"
```bash
# Cek apakah MySQL berjalan
# Cek username/password di .env
# Pastikan database kasir_bob_store sudah dibuat
```

### Error: "Clerk: Missing publishable key"
```bash
# Pastikan .env ada di root folder
# Cek lagi API keys dari Clerk
# Restart: Ctrl+C lalu bun dev lagi
```

### Error: Module not found
```bash
bunx prisma generate
bun install
```

---

## 📱 Akun Testing (Optional)

Anda bisa membuat beberapa akun untuk testing:

1. **admin@bobstore.com** - ADMIN
2. **kasir@bobstore.com** - KASIR
3. **pembeli@bobstore.com** - PEMBELI

Update role di MySQL sesuai kebutuhan.

---

## 🎉 Done!

Aplikasi siap digunakan. Lihat `USAGE.md` untuk panduan lengkap penggunaan setiap fitur.

---

## 📞 Need Help?

- Baca `README.md` untuk dokumentasi lengkap
- Baca `USAGE.md` untuk panduan per fitur
- Baca `PROJECT_SUMMARY.md` untuk overview project

Happy coding! 🚀
