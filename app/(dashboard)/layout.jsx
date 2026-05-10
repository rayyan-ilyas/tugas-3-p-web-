import Link from "next/link";
import { handleLogout } from "@/libs/auth/action";
import { auth } from "@/auth";

async function LogoutButton() {
  return (
    <form
      action={handleLogout}
      className="contents"
    >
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
      <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="bg-white bg-opacity-20 p-2 rounded-lg">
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
            <h1 className="text-2xl font-bold">Maju Jaya IT</h1>
          </div>

          {/* Navigation */}
          <nav className="flex items-center space-x-6">
            <Link
              href="/"
              className="hover:text-blue-200 font-medium transition"
            >
              Beranda
            </Link>
            <Link
              href="/product"
              className="hover:text-blue-200 font-medium transition"
            >
              Product
            </Link>

            {/* User Info and Logout */}
            <div className="flex items-center space-x-4 pl-6 border-l border-blue-400">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium">{session?.user?.name}</p>
                  <p className="text-xs opacity-75">{session?.user?.email}</p>
                </div>
              </div>
              <LogoutButton />
            </div>
          </nav>
        </div>
      </header>

      {/* === CONTENT / VIEW === */}
      <main className="flex-grow max-w-6xl mx-auto w-full px-4 py-8">
        {children}
      </main>

      {/* === FOOTER === */}
      <footer className="bg-gray-800 text-gray-400 mt-12">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="text-white font-bold mb-4">Maju Jaya</h4>
              <p className="text-sm">
                Sistem manajemen inventaris UMKM terpercaya dan aman.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Fitur</h4>
              <ul className="text-sm space-y-2">
                <li>
                  <Link href="/product" className="hover:text-white transition">
                    Manajemen Produk
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Laporan
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Bantuan</h4>
              <ul className="text-sm space-y-2">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Dokumentasi
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Support
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm">
              © 2024 Maju Jaya. Hak Cipta Dilindungi.
            </p>
            <p className="text-sm mt-4 md:mt-0">
              Dikembangkan dengan Next.js, Tailwind CSS, dan MySQL
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
