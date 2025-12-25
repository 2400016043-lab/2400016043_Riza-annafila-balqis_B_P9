import './globals.css'
import Link from 'next/link'

export const metadata = {
  title: 'Next.js App',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="bg-white text-gray-900 min-h-screen flex flex-col">

        {/* ================= NAVBAR ================= */}
        <nav className="border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-4 flex gap-8 text-sm">

            <Link
              href="/"
              className="font-semibold text-black border-b-2 border-black pb-1"
            >
              Home
            </Link>

            <Link
              href="/blog"
              className="text-gray-600 hover:text-black"
            >
              Blog
            </Link>

            <Link
              href="/about"
              className="text-gray-600 hover:text-black"
            >
              About
            </Link>

          </div>
        </nav>

        {/* ================= CONTENT ================= */}
        <main className="flex-grow flex justify-center">
          <div className="w-full max-w-7xl px-6 flex items-center justify-center">
            {children}
          </div>
        </main>

      </body>
    </html>
  )
}
