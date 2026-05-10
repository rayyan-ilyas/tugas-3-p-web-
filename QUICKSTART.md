# 🚀 QUICK START GUIDE - MAJU JAYA

## ⚡ 5 Menit Setup

### Step 1: Setup Database (2 menit)

**Buka phpMyAdmin** di browser:
```
http://localhost/phpmyadmin
```

**Copy-paste query ini:**
```sql
CREATE DATABASE IF NOT EXISTS latihan27;
USE latihan27;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO users (username, password, name) VALUES (
  'admin',
  '$2b$10$ZP/LL0BuFPzRqgldf5VQtux86fiRyim8Ld9RTI9AWWD.XRGaCyrh2',
  'Administrator'
);
```

✅ Database siap!

---

### Step 2: Install & Run Project (3 menit)

**Buka Terminal:**
```bash
cd c:\Users\USER\Desktop\latihan27
npm run dev
```

Tunggu hingga melihat:
```
▲ Next.js 14.x.x
  - Local: http://localhost:3000
```

✅ Server running!

---

## 🧪 Test Login

### 1. Buka Browser
```
http://localhost:3000/login
```

### 2. Masukkan Akun Demo
- **Username**: `admin`
- **Password**: `admin123`

### 3. Click "Masuk ke Dashboard"

✅ Jika berhasil → Redirect ke `/product`

---

## 📋 File-File Penting

| File | Kegunaan |
|------|----------|
| `.env.local` | Konfigurasi database |
| `auth.js` | Logika login |
| `app/(auth)/login/page.jsx` | Halaman login |
| `app/(auth)/register/page.jsx` | Halaman registrasi |
| `app/(dashboard)/product/page.jsx` | Dashboard |
| `libs/db.js` | Koneksi MySQL |
| `libs/auth/action.js` | Server actions |

---

## 🔗 Navigasi Cepat

| URL | Akses | Deskripsi |
|-----|-------|----------|
| `localhost:3000/` | Public | Landing page |
| `localhost:3000/login` | Public | Login page |
| `localhost:3000/register` | Public | Registrasi |
| `localhost:3000/about` | Public | Tentang |
| `localhost:3000/product` | **Perlu Login** | Dashboard |
| `localhost:3000/api/auth/signin` | API | Login endpoint |

---

## 🆘 Jika Ada Error

### Error: "Database connection failed"
```bash
# Pastikan MySQL running:
# 1. Buka XAMPP Control Panel
# 2. Click "Start" MySQL
```

### Error: "Login gagal"
```
Check .env.local:
DATABASE_HOST=localhost
DATABASE_USER=root
DATABASE_PASSWORD=
DATABASE_NAME=latihan27
```

### Error: "Cannot find module"
```bash
npm install
npm run dev
```

---

## 📖 Dokumentasi Lengkap

- **SETUP.md** - Panduan setup detail
- **MODUL.md** - Materi pembelajaran
- **CHECKLIST.md** - Verifikasi features
- **README.md** - Dokumentasi umum

---

## 🎨 Edit & Customize

### Ganti Warna
Edit file yang ada, cari `from-blue-600` dan ubah menjadi warna lain:
```jsx
className="bg-gradient-to-r from-red-600 to-pink-600"
```

### Tambah Field
Edit form di `login/page.jsx` atau `register/page.jsx`

### Ubah Text
Cari text yang mau diubah dan edit langsung

---

## ✅ Features yang Sudah Ready

- ✅ Login & Logout
- ✅ Registrasi user
- ✅ Password hashing (aman)
- ✅ Session management
- ✅ Route protection (middleware)
- ✅ Dashboard dengan stats
- ✅ Product management demo
- ✅ Responsive design
- ✅ Modern UI dengan Tailwind

---

## 🚀 Next Steps

1. **Jelajahi kode** struktur project
2. **Modifikasi UI** sesuai selera
3. **Tambah fitur** (password reset, profile, dll)
4. **Connect database** untuk products
5. **Deploy** ke Vercel

---

## 📞 Butuh Help?

1. Baca file SETUP.md
2. Cek browser console (F12)
3. Lihat terminal error message
4. Restart server (`npm run dev`)

---

**Selamat! Sistem Anda sudah ready to use! 🎉**

Versi: 1.0.0 | Updated: 2024 | By: SUWANTO
