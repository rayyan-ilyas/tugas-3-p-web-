# 📚 MODUL PRAKTIKUM PEMROGRAMAN WEB
## Pengembangan Web Sisi Server dengan Next.js App Router & MySQL
### Versi JavaScript

---

## 📖 MODUL 1: AUTENTIKASI & KEAMANAN ROUTE

### 🎯 Tujuan Pembelajaran

Mahasiswa mampu mengimplementasikan:
- ✅ Sistem Login dengan database MySQL
- ✅ Manajemen Session dengan NextAuth.js
- ✅ Proteksi halaman menggunakan Middleware
- ✅ Enkripsi password dengan bcryptjs (Hashing)

---

### 🔧 LANGKAH 1: PERSIAPAN DATABASE MYSQL

#### A. Pastikan MySQL Berjalan

**Jika menggunakan XAMPP:**
1. Buka XAMPP Control Panel
2. Klik tombol "Start" untuk MySQL
3. Status berubah menjadi "Running" (hijau)

**Jika menggunakan Hosting/Server lain:**
- Pastikan server MySQL dapat diakses
- Catat host, username, password MySQL Anda

#### B. Buka MySQL Client

Pilih salah satu sesuai preferensi Anda:

**Option 1: phpMyAdmin (Web-based)**
```
URL: http://localhost/phpmyadmin
```

**Option 2: MySQL Workbench (GUI Desktop)**
```
Download: https://www.mysql.com/products/workbench/
```

**Option 3: HeidiSQL (GUI Desktop)**
```
Download: https://www.heidisql.com/
```

**Option 4: Command Line**
```bash
mysql -u root -p
# (tekan Enter jika tidak ada password)
```

#### C. Jalankan SQL Script

Copy-paste script berikut di MySQL Client:

```sql
-- =============================================
-- 1. BUAT DATABASE
-- =============================================
CREATE DATABASE IF NOT EXISTS latihan27;
USE latihan27;

-- =============================================
-- 2. BUAT TABEL USERS
-- =============================================
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- =============================================
-- 3. INSERT USER DEMO
-- =============================================
-- Password: admin123
-- Hash dibuat dengan bcryptjs.hash('admin123', 10)
INSERT INTO users (username, password, name) 
VALUES (
  'admin',
  '$2b$10$ZP/LL0BuFPzRqgldf5VQtux86fiRyim8Ld9RTI9AWWD.XRGaCyrh2',
  'Administrator'
);

-- =============================================
-- 4. VERIFIKASI DATA
-- =============================================
SELECT * FROM users;
```

✅ **Jika berhasil**, akan tampil 1 row dengan username "admin"

---

### 📦 LANGKAH 2: INSTALASI LIBRARY PENDUKUNG

#### A. Buka Terminal di Folder Project

```bash
cd c:\Users\USER\Desktop\latihan27
```

#### B. Install Dependencies

```bash
npm install next-auth@beta bcryptjs
```

**Penjelasan package:**
| Package | Versi | Kegunaan |
|---------|-------|----------|
| next-auth | @beta | Framework autentikasi untuk Next.js |
| bcryptjs | 2.4+ | Hashing password dengan algoritma bcrypt |

---

### 🎨 LANGKAH 3: KONFIGURASI AUTH.CONFIG.JS

**File**: `auth.config.js` (dibuat di root project)

**Fungsi**: Mendefinisikan konfigurasi dasar autentikasi seperti halaman login custom dan callback logic.

```javascript
export const authConfig = {
  pages: {
    signIn: "/login", // Redirect ke halaman login custom kita
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      // Cek apakah user sudah login
      const isLoggedIn = !!auth?.user;
      
      // Cek apakah mengakses halaman dashboard
      const isOnDashboard = nextUrl.pathname.startsWith("/product");
      
      if (isOnDashboard) {
        if (isLoggedIn) return true; // Boleh akses
        return false; // Redirect ke login
      }
      
      return true; // Akses halaman publik
    },
  },
  providers: [], // Kosongkan, akan diisi di auth.js
};
```

**Penjelasan:**
- `pages.signIn`: Halaman login custom (bukan default NextAuth)
- `callbacks.authorized`: Mengecek hak akses sebelum render halaman
- `providers`: Array provider (credentials, google, github, dll)

---

### 🔐 LANGKAH 4: SETUP AUTH.JS

**File**: `auth.js` (dibuat di root project)

**Fungsi**: "Otak" autentikasi yang menghubungkan form login dengan database.

```javascript
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { authConfig } from "./auth.config";
import pool from "@/libs/db";
import bcrypt from "bcryptjs";

export const { auth, signIn, signOut, handlers } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const { username, password } = credentials;

        try {
          // 1. CARI USER DI DATABASE
          const [users] = await pool.query(
            "SELECT * FROM users WHERE username = ?",
            [username]
          );
          
          const user = users[0];

          // 2. CEK APAKAH USER DITEMUKAN
          if (!user) return null;

          // 3. BANDINGKAN PASSWORD
          const passwordsMatch = await bcrypt.compare(
            password,
            user.password
          );

          // 4. JIKA COCOK, RETURN USER DATA
          if (passwordsMatch) {
            return { 
              id: user.id, 
              name: user.name, 
              email: user.username 
            };
          }

          return null;
        } catch (error) {
          console.error("Authorization error:", error);
          return null;
        }
      },
    }),
  ],
});
```

**Alur Kerja:**
```
1. User input username & password di form login
   ↓
2. authorize() function dipanggil dengan credentials
   ↓
3. Query ke database cari user dengan username
   ↓
4. Jika user ada, bandingkan password menggunakan bcrypt.compare()
   ↓
5. Jika cocok, return user object (berhasil login)
   ↓
6. Session dibuat otomatis oleh NextAuth
```

---

### 🔗 LANGKAH 5: SETUP DATABASE CONNECTION

**File**: `libs/db.js`

**Fungsi**: Membuat connection pool ke MySQL untuk digunakan di seluruh aplikasi.

```javascript
import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export default pool;
```

**Penjelasan Config:**
- `host`: Lokasi MySQL server (localhost untuk local)
- `user`: Username MySQL (biasanya "root")
- `password`: Password MySQL (kosong jika tidak ada)
- `database`: Nama database (latihan27)
- `connectionLimit`: Maksimal 10 koneksi simultan
- `queueLimit`: Queue tidak terbatas

---

### 🚪 LANGKAH 6: SETUP API ROUTE HANDLER

**File**: `app/api/auth/[...nextauth]/route.js`

**Fungsi**: Endpoint API yang menangani login/logout request.

```javascript
import { handlers } from "@/auth";

export const { GET, POST } = handlers;
```

**Penjelasan:**
- `handlers` berisi GET dan POST handler dari NextAuth
- GET: Untuk request info session, callback, dll
- POST: Untuk login, logout, signIn request

**Endpoint yang dibuat otomatis:**
- `POST /api/auth/signin` - Login
- `POST /api/auth/signout` - Logout
- `GET /api/auth/session` - Get session info
- `GET /api/auth/providers` - Get provider list
- `GET /api/auth/callback/[provider]` - OAuth callback

---

### 🛡️ LANGKAH 7: SETUP MIDDLEWARE (ROUTE PROTECTION)

**File**: `middleware.js` (dibuat di root project)

**Fungsi**: Melindungi semua route secara otomatis sebelum server render.

```javascript
import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

export default NextAuth(authConfig).auth;

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\..*).*)",
  ],
};
```

**Penjelasan Matcher:**
- `api` - Exclude API routes (publik)
- `_next/static` - Exclude static files (publik)
- `_next/image` - Exclude image optimization (publik)
- `favicon.ico|sitemap.xml|robots.txt` - Exclude metadata files
- `.*\\..*` - Exclude semua file dengan extension (.css, .js, .png, dll)

**Hasilnya:**
- ✅ `/` - Publik, bisa diakses siapa saja
- ✅ `/login` - Publik, bisa diakses siapa saja
- ✅ `/register` - Publik, bisa diakses siapa saja
- 🔒 `/product` - Harus login dulu
- ✅ `/api/auth/signin` - Publik (API route)
- ✅ `/static/image.png` - Publik (static file)

---

### 🎬 LANGKAH 8: BUAT SERVER ACTIONS

**File**: `libs/auth/action.js`

**Fungsi**: Server-side functions yang dipanggil dari client (form submit).

```javascript
"use server";

import { signIn, signOut } from "@/auth";
import { AuthError } from "next-auth";

// ========== FUNCTION 1: LOGIN ==========
export async function authenticate(formData) {
  try {
    await signIn("credentials", {
      username: formData.get("username"),
      password: formData.get("password"),
      redirectTo: "/product",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return "Username atau Password salah.";
        default:
          return "Terjadi kesalahan sistem.";
      }
    }
    throw error;
  }
}

// ========== FUNCTION 2: LOGOUT ==========
export async function handleLogout() {
  await signOut({ redirectTo: "/login" });
}
```

**Penjelasan:**
- `"use server"`: Menandakan ini server-side code (secure)
- `authenticate()`: Dipanggil saat form login di-submit
- `handleLogout()`: Dipanggil saat tombol logout di-click
- `try-catch`: Menangkap error dan mengembalikan pesan ke user

---

### 🎨 LANGKAH 9: BUAT HALAMAN LOGIN

**File**: `app/(auth)/login/page.jsx`

**Fungsi**: UI halaman login dengan styling modern.

```javascript
"use client";

import { useState } from "react";
import { authenticate } from "@/libs/auth/action";
import { useFormStatus } from "react-dom";
import Link from "next/link";

export default function LoginPage() {
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (formData) => {
    const error = await authenticate(formData);
    if (error) setErrorMessage(error);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl p-8 space-y-6">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-gray-900">Maju Jaya</h1>
            <p className="text-gray-600">Sistem Manajemen Inventaris UMKM</p>
          </div>

          <form action={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Username
              </label>
              <input
                type="text"
                name="username"
                required
                placeholder="Masukkan username"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                name="password"
                required
                placeholder="Masukkan password"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {errorMessage && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                <p className="text-sm">{errorMessage}</p>
              </div>
            )}

            <LoginButton />
          </form>

          <div className="text-center">
            <p className="text-gray-600 text-sm">
              Belum punya akun?{" "}
              <Link
                href="/register"
                className="text-blue-600 font-semibold hover:text-blue-700"
              >
                Daftar di sini
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

// Tombol dengan loading state
function LoginButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-2 rounded-lg hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-400 transition"
    >
      {pending ? "Memproses..." : "Masuk ke Dashboard"}
    </button>
  );
}
```

---

### 🚪 LANGKAH 10: SETUP NAVBAR DENGAN LOGOUT

**File**: `app/(dashboard)/layout.jsx`

```javascript
import { handleLogout } from "@/libs/auth/action";
import { auth } from "@/auth";

async function LogoutButton() {
  return (
    <form action={handleLogout} className="contents">
      <button
        type="submit"
        className="text-red-200 hover:text-red-100 font-medium transition"
      >
        Logout
      </button>
    </form>
  );
}

export default async function DashboardLayout({ children }) {
  const session = await auth();

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* === NAVBAR === */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Maju Jaya IT</h1>
          
          <nav className="flex items-center space-x-6">
            <Link href="/">Beranda</Link>
            <Link href="/product">Product</Link>
            
            <div className="flex items-center space-x-4 pl-6 border-l border-blue-400">
              <p className="text-sm font-medium">{session?.user?.name}</p>
              <LogoutButton />
            </div>
          </nav>
        </div>
      </header>

      {/* === CONTENT === */}
      <main className="flex-grow max-w-6xl mx-auto w-full px-4 py-8">
        {children}
      </main>

      {/* === FOOTER === */}
      <footer className="bg-gray-800 text-gray-400 py-8">
        <p className="text-center">© 2024 Maju Jaya</p>
      </footer>
    </div>
  );
}
```

---

## 📚 MODUL 2: REGISTRASI USER & MANAJEMEN PASSWORD

### 🎯 Tujuan Pembelajaran

Mahasiswa mampu mengimplementasikan:
- ✅ Fitur registrasi user baru
- ✅ Validasi input (tidak boleh kosong, username unik)
- ✅ Password hashing dengan bcryptjs
- ✅ UI halaman registrasi yang menarik

---

### 🔧 LANGKAH 1: TAMBAH SERVER ACTION REGISTRASI

**File**: `libs/auth/action.js` (tambahkan fungsi baru)

```javascript
export async function registerUser(formData) {
  const name = formData.get("name");
  const username = formData.get("username");
  const password = formData.get("password");

  // 1. VALIDASI INPUT
  if (!name || !username || !password) {
    return "Semua field harus diisi.";
  }

  try {
    // 2. CEK USERNAME SUDAH ADA?
    const [existingUser] = await pool.query(
      "SELECT id FROM users WHERE username = ?",
      [username]
    );

    if (existingUser.length > 0) {
      return "Username sudah digunakan.";
    }

    // 3. HASH PASSWORD
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. SIMPAN KE DATABASE
    await pool.query(
      "INSERT INTO users (name, username, password) VALUES (?, ?, ?)",
      [name, username, hashedPassword]
    );
  } catch (error) {
    console.error("Register Error:", error);
    return "Gagal melakukan registrasi.";
  }

  // 5. REDIRECT KE LOGIN
  redirect("/login?message=Registrasi Berhasil, silakan login.");
}
```

**Alur Registrasi:**
```
1. User isi form (nama, username, password)
   ↓
2. Validasi: tidak boleh ada yang kosong
   ↓
3. Query database: apakah username sudah ada?
   ↓
4. Jika sudah ada, return error
   ↓
5. Jika belum, hash password dengan bcryptjs
   ↓
6. INSERT ke database users
   ↓
7. Redirect ke /login dengan pesan sukses
```

---

### 🎨 LANGKAH 2: BUAT HALAMAN REGISTRASI

**File**: `app/(auth)/register/page.jsx`

```javascript
"use client";

import { registerUser } from "@/libs/auth/action";
import { useState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";

export default function RegisterPage() {
  const [error, setError] = useState("");
  const [passwordStrength, setPasswordStrength] = useState(0);

  const handlePasswordChange = (e) => {
    const pwd = e.target.value;
    let strength = 0;
    
    if (pwd.length >= 8) strength++;
    if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) strength++;
    if (/\d/.test(pwd)) strength++;
    if (/[^a-zA-Z\d]/.test(pwd)) strength++;
    
    setPasswordStrength(strength);
  };

  const clientAction = async (formData) => {
    const result = await registerUser(formData);
    if (result) setError(result);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl p-8 space-y-6">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-gray-900">Daftar Akun</h1>
            <p className="text-gray-600">Bergabunglah dengan Maju Jaya</p>
          </div>

          <form action={clientAction} className="space-y-4">
            {/* Nama Lengkap */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Nama Lengkap
              </label>
              <input
                type="text"
                name="name"
                required
                placeholder="Masukkan nama lengkap"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Username */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Username
              </label>
              <input
                type="text"
                name="username"
                required
                placeholder="Pilih username unik"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-500">
                Username harus unik dan tidak boleh mengandung spasi
              </p>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                name="password"
                required
                onChange={handlePasswordChange}
                placeholder="Buat password yang kuat"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              {/* Password Strength Indicator */}
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all ${
                    passwordStrength === 0 ? "bg-gray-300 w-0" :
                    passwordStrength === 1 ? "bg-red-500 w-1/4" :
                    passwordStrength === 2 ? "bg-yellow-500 w-1/2" :
                    passwordStrength === 3 ? "bg-blue-500 w-3/4" :
                    "bg-green-500 w-full"
                  }`}
                ></div>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                <p className="text-sm">{error}</p>
              </div>
            )}

            <SubmitButton />
          </form>

          <div className="text-center">
            <p className="text-gray-600 text-sm">
              Sudah punya akun?{" "}
              <Link href="/login" className="text-blue-600 font-semibold">
                Login di sini
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-2 rounded-lg hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-400 transition"
    >
      {pending ? "Mendaftarkan..." : "Daftar Sekarang"}
    </button>
  );
}
```

---

## 🔒 Penjelasan Password Hashing

### Apa itu Password Hashing?

**Tanpa Hashing (BURUK ❌):**
```
Database:
username    | password
------------|----------
admin       | admin123
user1       | password456
```

Jika database bocor, semua password ketahuan!

**Dengan Hashing (BAIK ✅):**
```
Database:
username    | password (hashed)
------------|--------------------------------------------------
admin       | $2b$10$ZP/LL0BuFPzRqgldf5VQtux86fiRyim8Ld9RTI9AWWD.XRGaCyrh2
user1       | $2b$10$abcdefghijklmnopqrstuvwxyz1234567890abcd
```

Bahkan jika database bocor, password tidak bisa didekripsi!

### Bagaimana Bcryptjs Bekerja?

**Proses Hashing (saat registrasi):**
```javascript
const plainPassword = "admin123";
const hashedPassword = await bcrypt.hash(plainPassword, 10);
// Hasil: $2b$10$ZP/LL0BuFPzRqgldf5VQtux86fiRyim8Ld9RTI9AWWD.XRGaCyrh2
```

**Proses Verifikasi (saat login):**
```javascript
const plainPassword = "admin123";
const hashedPassword = "$2b$10$ZP/LL0BuFPzRqgldf5VQtux86fiRyim8Ld9RTI9AWWD.XRGaCyrh2";

const match = await bcrypt.compare(plainPassword, hashedPassword);
// Hasil: true atau false
```

### Salt Rounds Dijelaskan

```javascript
await bcrypt.hash(password, 10);
//                          ↑
//                  Salt Rounds (biasanya 10)
```

- **Salt**: Data random ditambahkan sebelum hash
- **Rounds**: Berapa kali hashing dilakukan
- **10 rounds**: Secure + reasonable speed
- **12+ rounds**: Lebih secure tapi lebih lambat

---

## ✅ Ringkasan Modul 1 & 2

### Konsep Kunci

1. **Whitelist Logic**
   - Semua route terlindungi kecuali yang di-whitelist
   - Middleware mengecek setiap request

2. **NextAuth.js**
   - Framework standar untuk autentikasi Next.js
   - Mengelola Session dan Cookies otomatis
   - Support berbagai provider (credentials, google, github, dll)

3. **Password Hashing (bcryptjs)**
   - Password tidak disimpan plain text
   - Menggunakan algoritma bcrypt yang aman
   - Verifikasi dengan bcryptjs.compare()

4. **Server Actions**
   - Code yang berjalan di server (secure)
   - Dipanggil dari client (form submit)
   - Direct akses ke database tanpa API endpoint

5. **Middleware/Proxy Protection**
   - Lapis keamanan di Edge Runtime
   - Sebelum server render halaman
   - Config matcher untuk include/exclude routes

---

## 📋 Testing Checklist

Sebelum submit, pastikan semua bekerja:

### ✅ Database
- [ ] Database latihan27 sudah ada
- [ ] Tabel users sudah ada
- [ ] 1 user demo (admin) sudah ada

### ✅ Login
- [ ] Bisa login dengan admin/admin123
- [ ] Redirect ke /product setelah login
- [ ] Pesan error jika password salah
- [ ] Tidak bisa akses /product tanpa login

### ✅ Registrasi
- [ ] Bisa membuat akun baru
- [ ] Tidak bisa daftar dengan username duplikat
- [ ] Password strength indicator berfungsi
- [ ] Redirect ke login setelah registrasi

### ✅ Logout
- [ ] Tombol logout di navbar berfungsi
- [ ] Redirect ke /login setelah logout
- [ ] Tidak bisa akses /product setelah logout

### ✅ UI/UX
- [ ] Responsive di mobile, tablet, desktop
- [ ] Loading state saat proses login/registrasi
- [ ] Pesan error/success ditampilkan dengan jelas
- [ ] Styling menarik dan konsisten

---

## 📞 Troubleshooting

### Error: "Database connection failed"
```
Cek:
1. MySQL running?
2. .env.local benar?
3. Database latihan27 ada?
4. Firewall memblokir?
```

### Error: "Username atau Password salah"
```
Cek:
1. User demo sudah di-insert?
2. Password di-hash dengan benar?
3. Username yang di-input benar?
```

### Error: "Redirect loop"
```
Cek:
1. auth.config.js sudah benar?
2. middleware.js matcher benar?
3. Restart server (npm run dev)
```

---

## 🎓 Learning Outcomes

Setelah modul ini, Anda mampu:

✅ Membuat sistem autentikasi dari nol  
✅ Melindungi route dengan middleware  
✅ Hash password dengan bcryptjs  
✅ Mengelola session dengan NextAuth.js  
✅ Membuat form registrasi & login  
✅ Implementasi server actions  
✅ UI/UX dengan Tailwind CSS  

---

**Happy Learning! 🚀**

Versi: 1.0.0  
Last Updated: 2024  
Instruktur: SUWANTO
