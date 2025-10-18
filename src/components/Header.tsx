"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaInstagram,
  FaFacebookF,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { usePathname } from "next/navigation";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  // بيانات الاتصال من env (اختياري)
  const phone = process.env.NEXT_PUBLIC_PHONE ?? "+970599123456";
  const phoneDisplay = process.env.NEXT_PUBLIC_PHONE_DISPLAY ?? "0599-123-456";
  const email = process.env.NEXT_PUBLIC_EMAIL ?? "info@zatratravel.com";

  // أغلق قائمة الموبايل عند تغيير الصفحة
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gray-800 text-white text-xs sm:text-sm">
        <div className="container mx-auto flex items-center justify-between px-6 py-2">
          <div className="flex items-center gap-4">
            <a
              href={`tel:${phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-2 transition hover:text-amber-400"
              aria-label={`اتصال هاتفي على ${phoneDisplay}`}
            >
              <FaPhoneAlt className="shrink-0" />
              <span className="hidden sm:inline">{phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${email}`}
              className="hidden items-center gap-2 transition hover:text-amber-400 sm:flex"
              aria-label={`مراسلة بريدية إلى ${email}`}
            >
              <FaEnvelope className="shrink-0" />
              <span>{email}</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://facebook.com/zataratraviling"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-amber-400"
              aria-label="فيسبوك زعترة"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://instagram.com/zatra_tours_travel"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-amber-400"
              aria-label="انستغرام زعترة"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm md:bg-white/95 md:backdrop-blur-md">
        <nav
          className="container mx-auto flex items-center justify-between px-6 py-4"
          aria-label="التنقل الرئيسي"
        >
          <Link href="/" className="text-3xl font-extrabold text-indigo-600">
            زعترة
          </Link>

          {/* Desktop Menu */}
          <div className="hidden items-center space-x-8 space-x-reverse font-semibold md:flex">
            <Link href="/" className="transition text-gray-700 hover:text-indigo-600">
              الرئيسية
            </Link>
            <Link href="/about" className="transition text-gray-700 hover:text-indigo-600">
              من نحن
            </Link>
            {/* رابط داخل الصفحة الرئيسية بدون إعادة تحميل كامل */}
            <Link
              href={{ pathname: "/", hash: "trips" }}
              className="transition text-gray-700 hover:text-indigo-600"
            >
              رحلاتنا
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen((v) => !v)}
              className="text-gray-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              aria-label={isMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMenuOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div
          id="mobile-menu"
          className={`md:hidden border-t bg-white px-6 transition-all duration-300 ${
            isMenuOpen ? "max-h-60 opacity-100 py-4" : "max-h-0 overflow-hidden opacity-0"
          }`}
        >
          <Link
            href="/"
            className="block py-2 text-gray-700 transition hover:text-indigo-600"
          >
            الرئيسية
          </Link>
          <Link
            href="/about"
            className="block py-2 text-gray-700 transition hover:text-indigo-600"
          >
            من نحن
          </Link>
          <Link
            href={{ pathname: "/", hash: "trips" }}
            className="block py-2 text-gray-700 transition hover:text-indigo-600"
          >
            رحلاتنا
          </Link>
        </div>
      </header>
    </>
  );
}
