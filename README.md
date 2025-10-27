# BobStore - Aplikasi Kasir E-commerce

Aplikasi kasir modern dengan fitur lengkap untuk manajemen toko, point of sale, dan e-commerce.

## 🚀 Teknologi

- **Next.js 16** - React Framework
- **TypeScript** - Type Safety
- **Prisma** - ORM untuk MySQL
- **Clerk** - Authentication & User Management
- **Tailwind CSS** - Styling
- **Bun** - JavaScript Runtime & Package Manager

## 📋 Fitur

### 👤 3 Role Pengguna

#### 1. Admin
- ✅ Mengelola Data Barang (CRUD)
- ✅ Mengelola Akun Pengguna (CRUD)
- ✅ Melihat Laporan Penjualan
- ✅ Akses ke semua fitur Kasir

#### 2. Kasir
- ✅ Melakukan Transaksi Penjualan (POS)
- ✅ Mendaftarkan Pelanggan Baru sebagai Member
- ✅ Melihat Laporan Penjualan

#### 3. Pembeli
- ✅ Melihat Riwayat Transaksi
- ✅ Melakukan Pembelian (E-commerce)
- ✅ Menjadi Member

## 🛠️ Setup & Instalasi

### 1. Install Dependencies
```bash
bun install
```

### 2. Setup Database MySQL
Pastikan MySQL sudah berjalan, lalu update file `.env`:
```env
DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/kasir_bob_store"
```

### 3. Setup Clerk Authentication
1. Buat akun di [Clerk](https://clerk.com)
2. Buat aplikasi baru
3. Copy API keys ke file `.env`:
```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
```

### 4. Jalankan Migrasi Database
```bash
bunx prisma migrate dev
```

### 5. Jalankan Development Server
```bash
bun dev
```

Aplikasi akan berjalan di `http://localhost:3000`

## 🔐 Menambah Admin Pertama

Setelah setup:
1. Daftar akun baru melalui aplikasi
2. Akses database MySQL
3. Update role user menjadi ADMIN:
```sql
UPDATE User SET role = 'ADMIN' WHERE email = 'your-email@example.com';
```

## 📱 Halaman Aplikasi

- `/` - Landing Page
- `/sign-in` - Login
- `/sign-up` - Register
- `/dashboard` - Dashboard Admin/Kasir
- `/dashboard/products` - Manajemen Produk (Admin)
- `/dashboard/users` - Manajemen User (Admin)
- `/dashboard/kasir` - Point of Sale (Admin/Kasir)
- `/dashboard/reports` - Laporan Penjualan (Admin/Kasir)
- `/shop` - Toko (Pembeli)
- `/shop/history` - Riwayat Transaksi (Pembeli)

## 🔧 API Endpoints

### Products
- `GET /api/products` - List semua produk
- `POST /api/products` - Tambah produk (Admin)
- `PUT /api/products/[id]` - Update produk (Admin)
- `DELETE /api/products/[id]` - Hapus produk (Admin)

### Users
- `GET /api/users` - List semua user (Admin)
- `GET /api/users/me` - Get current user
- `PUT /api/users/[id]` - Update user (Admin)
- `DELETE /api/users/[id]` - Hapus user (Admin)

### Transactions
- `GET /api/transactions` - List transaksi (dengan filter)
- `POST /api/transactions` - Buat transaksi baru
- `PUT /api/transactions/[id]` - Update transaksi
- `GET /api/transactions/report` - Laporan penjualan

## 📄 License

MIT License

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
