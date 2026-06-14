import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Home, Compass, User } from "lucide-react";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Test Nguyễn Minh Tú - 854",
  description: "Test Nguyễn Minh Tú - 854",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-zinc-900 text-white overflow-hidden`}>
        <div className="flex h-screen w-full">

          {/* PC Sidebar */}
          <aside className="hidden sm:flex flex-col w-64 border-r border-zinc-800 p-4 space-y-6">
            <h1 className="text-2xl font-bold text-white mb-8">Video</h1>
            <nav className="flex flex-col space-y-4 text-lg">
              <Link href="/" className="flex items-center gap-4 hover:bg-zinc-800 p-3 rounded-lg text-red-500 font-semibold">
                <Home /> Trang chủ
              </Link>
              <Link href="#" className="flex items-center gap-4 hover:bg-zinc-800 p-3 rounded-lg">
                <Compass /> Khám phá
              </Link>
              <Link href="#" className="flex items-center gap-4 hover:bg-zinc-800 p-3 rounded-lg">
                <User /> Hồ sơ
              </Link>
            </nav>
          </aside>

          {/* Main Content  */}
          <main className="flex-1 relative h-full">
            {children}
          </main>

          {/* Mobile Nav */}
          <nav className="sm:hidden absolute bottom-0 w-full h-14 bg-black border-t border-zinc-800 flex items-center justify-around z-50 pb-safe">
            <Link href="/" className="flex flex-col items-center text-red-500">
              <Home className="w-6 h-6" />
              <span className="text-[10px]">Trang chủ</span>
            </Link>
            <Link href="#" className="flex flex-col items-center text-gray-400">
              <Compass className="w-6 h-6" />
              <span className="text-[10px]">Khám phá</span>
            </Link>
            <Link href="#" className="flex flex-col items-center text-gray-400">
              <User className="w-6 h-6" />
              <span className="text-[10px]">Hồ sơ</span>
            </Link>
          </nav>
        </div>
      </body>
    </html>
  );
}