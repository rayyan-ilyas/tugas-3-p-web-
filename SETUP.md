# 📖 Panduan Setup Lengkap Sistem Maju Jaya

## ✅ Checklist Persiapan

- [ ] MySQL sudah diinstall dan running
- [ ] Node.js versi 18+ sudah diinstall
- [ ] npm atau yarn tersedia
- [ ] Code editor (VS Code recommended)

## 🔧 Langkah-Langkah Setup

### Step 1: Persiapan Database

#### A. Buka MySQL Client
- **XAMPP**: Klik Apache & MySQL "Start" di Control Panel
- **phpMyAdmin**: Buka browser → `http://localhost/phpmyadmin`
- **MySQL Workbench**: Buka aplikasi dan connect ke MySQL server
- **HeidiSQL**: Buka aplikasi dan koneksi ke localhost

#### B. Buat Database dan Tabel

Copy-paste query SQL berikut di MySQL Client Anda:

```sql
-- STEP 1: Buat Database
CREATE DATABASE IF NOT EXISTS latihan27;
USE latihan27;

-- STEP 2: Buat Tabel Users
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- STEP 3: Insert User Demo
-- Password: admin123 (sudah di-hash dengan bcryptjs)
INSERT INTO users (username, password, name) VALUES (
  'admin',
  '$2b$10$ZP/LL0BuFPzRqgldf5VQtux86fiRyim8Ld9RTI9AWWD.XRGaCyrh2',
  'Administrator'
);

-- STEP 4: Buat Tabel Products (opsional untuk expand)
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  category VARCHAR(50),
  stock INT DEFAULT 0,
  price INT,
  description TEXT,
  user_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- STEP 5: Verifikasi
SELECT * FROM users;
```

✅ **Jika tidak ada error**, database sudah siap!

### Step 2: Setup Project Node.js

#### A. Buka Terminal/Command Prompt

```bash
# Masuk folder project
cd c:\Users\USER\Desktop\latihan27

# Verifikasi Node.js & npm
node --version
npm --version
```

#### B. Install Dependencies

```bash
npm install
```

Tunggu hingga semua package terinstall (biasanya 1-2 menit).

### Step 3: Konfigurasi Environment

#### A. Edit file `.env.local`

Buka file `.env.local` di root project, pastikan isinya:

```env
# Database Configuration
DATABASE_HOST=localhost
DATABASE_USER=root
DATABASE_PASSWORD=
DATABASE_NAME=latihan27

# NextAuth Configuration
NEXTAUTH_SECRET=my-super-secret-key-12345-change-this-in-production
NEXTAUTH_URL=http://localhost:3000
```

**Penjelasan setiap variable:**

| Variable | Nilai Default | Penjelasan |
|----------|---------------|-----------|
| `DATABASE_HOST` | `localhost` | Host server MySQL |
| `DATABASE_USER` | `root` | Username MySQL (default root) |
| `DATABASE_PASSWORD` | (kosong) | Password MySQL (XAMPP default kosong) |
| `DATABASE_NAME` | `latihan27` | Nama database yang dibuat |
| `NEXTAUTH_SECRET` | (set random) | Secret untuk enkripsi session (ubah untuk production!) |
| `NEXTAUTH_URL` | `http://localhost:3000` | URL aplikasi |

**Tips:**
- Jika MySQL pakai password, sesuaikan di `DATABASE_PASSWORD`
- Generate NEXTAUTH_SECRET dengan: `openssl rand -base64 32`

### Step 4: Jalankan Development Server

```bash
npm run dev
```

Tunggu hingga melihat output:

```
▲ Next.js 14.x.x
  - Local:        http://localhost:3000
  - Environments: .env.local
```

### Step 5: Test Aplikasi

1. **Buka browser**: `http://localhost:3000`
2. **Halaman Beranda**: Seharusnya muncul landing page Maju Jaya
3. **Click "Masuk"** atau buka: `http://localhost:3000/login`
4. **Login dengan akun demo**:
   - Username: `admin`
   - Password: `admin123`
5. **Berhasil login**: Redirect ke `/product`

## 🧪 Test Cases

### Test Login
```
✅ Login dengan username/password benar
   Expected: Redirect ke /product

✅ Login dengan password salah
   Expected: Pesan error "Username atau Password salah"

✅ Login dengan username tidak terdaftar
   Expected: Pesan error "Username atau Password salah"

✅ Akses /product tanpa login
   Expected: Redirect ke /login
```

### Test Registrasi
```
✅ Register dengan data lengkap
   Expected: Redirect ke /login dengan pesan sukses

✅ Register dengan username yang sudah ada
   Expected: Pesan error "Username sudah digunakan"

✅ Register dengan field kosong
   Expected: Pesan error "Semua field harus diisi"

✅ Password strength indicator
   Expected: Indikator warna berubah sesuai kekuatan password
```

### Test Logout
```
✅ Click tombol Logout
   Expected: Redirect ke /login dan session clear

✅ Akses /product setelah logout
   Expected: Redirect ke /login
```

## 🔍 Debugging Tips

### Jika Error: "ECONNREFUSED 127.0.0.1:3306"
Berarti MySQL tidak berjalan.

**Solusi:**
1. Buka XAMPP Control Panel
2. Click "Start" button untuk Apache & MySQL
3. Tunggu status berubah menjadi "Running"

### Jika Error: "Unknown database 'latihan27'"
Berarti database belum dibuat.

**Solusi:**
1. Buka phpMyAdmin: `http://localhost/phpmyadmin`
2. Buat database baru bernama `latihan27`
3. Jalankan SQL script dari `database/schema.sql`

### Jika Login tidak bisa, password salah terus
Pastikan user sudah di-insert dengan query SQL yang benar.

**Debug:**
1. Buka phpMyAdmin
2. Buka database `latihan27` → tabel `users`
3. Pastikan ada 1 row dengan username `admin`

### Jika Middleware redirect infinite loop
Edit `middleware.js` matcher config:

```javascript
matcher: [
  "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\..*).*)"
],
```

## 📊 Database Schema

### Tabel `users`
```sql
CREATE TABLE users (
  id           INT PRIMARY KEY AUTO_INCREMENT,
  username     VARCHAR(50) UNIQUE NOT NULL,
  password     VARCHAR(255) NOT NULL,
  name         VARCHAR(100),
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Tabel `products` (untuk future development)
```sql
CREATE TABLE products (
  id           INT PRIMARY KEY AUTO_INCREMENT,
  name         VARCHAR(150) NOT NULL,
  category     VARCHAR(50),
  stock        INT DEFAULT 0,
  price        INT,
  description  TEXT,
  user_id      INT (FK → users.id),
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🔐 Password Hash Info

Akun demo sudah memiliki password yang di-hash:

```
Password Hash: $2b$10$ZP/LL0BuFPzRqgldf5VQtux86fiRyim8Ld9RTI9AWWD.XRGaCyrh2
Plain Password: admin123
Hashing Method: bcryptjs (salt rounds: 10)
```

Jika ingin membuat password hash baru, jalankan di Node.js:

```javascript
const bcrypt = require('bcryptjs');

const password = 'yourpassword';
const hashedPassword = await bcrypt.hash(password, 10);
console.log(hashedPassword);
```

## 📂 File Structure Penting

```
latihan27/
├── .env.local                        ← CONFIG DATABASE
├── auth.js                           ← KONFIGURASI AUTH
├── auth.config.js                    ← CALLBACK LOGIC
├── middleware.js                     ← ROUTE PROTECTION
│
├── app/
│   ├── page.jsx                      ← BERANDA
│   ├── (auth)/
│   │   ├── login/page.jsx            ← LOGIN PAGE
│   │   └── register/page.jsx         ← REGISTER PAGE
│   ├── (dashboard)/
│   │   ├── layout.jsx                ← NAVBAR & FOOTER
│   │   └── product/page.jsx          ← DASHBOARD
│   └── api/auth/[...nextauth]/
│       └── route.js                  ← AUTH API
│
├── libs/
│   ├── db.js                         ← MYSQL CONNECTION
│   └── auth/action.js                ← SERVER ACTIONS
│
└── database/
    └── schema.sql                    ← SQL SCHEMA
```

## 🚀 Next Steps

Setelah setup berhasil:

1. **Explore kode** struktur auth di file-file kunci
2. **Coba modifikasi** UI dengan Tailwind CSS
3. **Tambah fitur** seperti edit profile, password reset
4. **Extend database** untuk tabel produk, kategori, dll
5. **Deploy** ke Vercel atau hosting lain

## 📚 Referensi

- **Next.js Docs**: https://nextjs.org/docs
- **NextAuth.js Docs**: https://authjs.dev
- **Tailwind CSS**: https://tailwindcss.com
- **MySQL Docs**: https://dev.mysql.com/doc
- **bcryptjs**: https://github.com/dcodeIO/bcrypt.js

---

**Dibuat untuk Modul Praktikum Pemrograman Web oleh Suwanto**

✅ Setup Complete! Selamat belajar! 🎉
