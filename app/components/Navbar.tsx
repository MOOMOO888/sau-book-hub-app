"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) =>
    pathname === path
      ? "text-blue-600 font-semibold"
      : "text-gray-700 dark:text-gray-300";

  return (
    <nav className="w-full bg-white dark:bg-gray-900 border-b shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-blue-600">
          📚 BookCommunity
        </Link>

        <div className="hidden md:flex gap-6">
          <Link href="/" className={isActive("/")}>
            หน้าแรก
          </Link>
          <Link href="/books" className={isActive("/books")}>
            หนังสือ
          </Link>
          <Link href="/groups" className={isActive("/groups")}>
            ห้องพูดคุย
          </Link>
        </div>

        <div className="flex gap-3">
          <Link
            href="/login"
            className="px-4 py-1 rounded-lg border border-blue-600 text-blue-600 hover:bg-blue-50 dark:hover:bg-gray-800"
          >
            เข้าสู่ระบบ
          </Link>
          <Link
            href="/register"
            className="px-4 py-1 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          >
            สมัครสมาชิก
          </Link>
        </div>
      </div>
    </nav>
  );
}
