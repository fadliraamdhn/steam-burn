"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const isEnglish = pathname.startsWith("/en");

  return (
    <Link
      href={isEnglish ? "/" : "/en"}
      className="px-4 py-2 rounded-md bg-gradient-to-r from-orange-400 to-red-500 text-white font-bold shadow-md hover:scale-105 transition"
    >
      {isEnglish ? "ID" : "EN"}
    </Link>
  );
}
