"use client";

import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <header className="bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-2 rounded-lg">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Maju Jaya</h1>
          </div>
          <nav className="flex gap-4 items-center">
            <Link
              href="/"
              className="text-gray-700 hover:text-blue-600 font-medium transition"
            >
              Beranda
            </Link>
            <Link
              href="/login"
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition font-medium"
            >
              Masuk
            </Link>
          </nav>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Tentang Maju Jaya
          </h1>
          <p className="text-xl text-gray-600">
            Solusi Manajemen Inventaris Modern untuk UMKM Indonesia
          </p>
        </div>

        {/* About Content */}
        <div className="space-y-12">
          {/* Mission */}
          <section className="bg-white rounded-2xl shadow-md p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <svg
                className="w-8 h-8 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              Misi Kami
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              Menyediakan platform manajemen inventaris yang mudah digunakan,
              aman, dan terjangkau untuk membantu UMKM Indonesia mengelola
              persediaan produk mereka dengan lebih efisien. Kami percaya bahwa
              teknologi yang baik dapat mendorong pertumbuhan bisnis dan
              meningkatkan produktivitas.
            </p>
          </section>

          {/* Vision */}
          <section className="bg-white rounded-2xl shadow-md p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <svg
                className="w-8 h-8 text-indigo-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
              Visi Kami
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              Menjadi platform manajemen inventaris terdepan di Indonesia yang
              dipercaya oleh ribuan UMKM untuk mengelola bisnis mereka dengan
              percaya diri dan efisien.
            </p>
          </section>

          {/* Features */}
          <section className="bg-white rounded-2xl shadow-md p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <svg
                className="w-8 h-8 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                />
              </svg>
              Fitur Unggulan
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Feature 1 */}
              <div className="p-6 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  💻 Antarmuka Intuitif
                </h3>
                <p className="text-gray-700">
                  Desain yang user-friendly membuat siapa saja dapat menggunakan
                  sistem tanpa training khusus.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="p-6 border-l-4 border-indigo-500 bg-indigo-50 rounded-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  🔐 Keamanan Tinggi
                </h3>
                <p className="text-gray-700">
                  Enkripsi password dengan bcryptjs dan middleware protection
                  untuk menjaga data Anda tetap aman.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="p-6 border-l-4 border-green-500 bg-green-50 rounded-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  📊 Dashboard Real-time
                </h3>
                <p className="text-gray-700">
                  Pantau stok, harga, dan nilai inventaris Anda secara real-time
                  dari mana saja.
                </p>
              </div>

              {/* Feature 4 */}
              <div className="p-6 border-l-4 border-purple-500 bg-purple-50 rounded-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  ☁️ Cloud-based
                </h3>
                <p className="text-gray-700">
                  Akses dari perangkat apa pun dengan koneksi internet tanpa
                  perlu instalasi software.
                </p>
              </div>
            </div>
          </section>

          {/* Technology Stack */}
          <section className="bg-white rounded-2xl shadow-md p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <svg
                className="w-8 h-8 text-orange-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 20l4-16m4 4l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
              Teknologi yang Digunakan
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { name: "Next.js", emoji: "⚛️" },
                { name: "React", emoji: "🔵" },
                { name: "Tailwind CSS", emoji: "🎨" },
                { name: "NextAuth.js", emoji: "🔐" },
                { name: "MySQL", emoji: "🗄️" },
                { name: "bcryptjs", emoji: "🔒" },
              ].map((tech, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg text-center border border-blue-200"
                >
                  <p className="text-3xl mb-2">{tech.emoji}</p>
                  <p className="font-semibold text-gray-900">{tech.name}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Team */}
          <section className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-md p-8 text-white">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 10a3 3 0 11-6 0 3 3 0 016 0zM6 20h12v-2a9 9 0 00-18 0v2z"
                />
              </svg>
              Tim Pengembang
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur">
                <p className="text-2xl mb-2">👨‍🏫</p>
                <h3 className="text-xl font-bold mb-2">SUWANTO</h3>
                <p className="text-blue-100">
                  Instruktur Praktikum Pemrograman Web
                </p>
              </div>

              <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur">
                <p className="text-2xl mb-2">👨‍💻</p>
                <h3 className="text-xl font-bold mb-2">Mahasiswa</h3>
                <p className="text-blue-100">
                  Peserta Praktikum Pemrograman Web
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <div className="text-center space-y-6 py-8">
            <h3 className="text-3xl font-bold text-gray-900">
              Siap Memulai Perjalanan Anda?
            </h3>
            <p className="text-lg text-gray-600">
              Daftarkan akun Anda sekarang dan rasakan kemudahan mengelola
              inventaris
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link
                href="/register"
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition font-semibold"
              >
                Daftar Gratis
              </Link>
              <Link
                href="/"
                className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition font-semibold"
              >
                Kembali ke Beranda
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 mt-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p>© 2024 Sistem Manajemen Inventaris Maju Jaya. Hak Cipta Dilindungi.</p>
          <p className="mt-2 text-sm">
            Dikembangkan dengan Next.js, Tailwind CSS, dan MySQL
          </p>
        </div>
      </footer>
    </main>
  );
}
