"use client";

import Link from "next/link";
import { useState, useEffect, useMemo } from "react";
import { usePathname } from "next/navigation";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaInstagram,
  FaFacebookF,
  FaBars,
  FaTimes,
} from "react-icons/fa";

// === إعدادات قابلة للتعديل/البيئة ===
const PHONE_RAW = process.env.NEXT_PUBLIC_PHONE ?? "+970599123456";
const PHONE_DISPLAY = process.env.NEXT_PUBLIC_PHONE_DISPLAY ?? "0599-123-456";
const EMAIL = process.env.NEXT_PUBLIC_EMAIL ?? "info@zatratravel.com";
const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? "زعترة";

// نظّف رقم الهاتف لرابط tel: (يُبقي + والأرقام فقط)
function telHref(number: string) {
  return number.replace(/[^\d+]/g, "");
}

// روابط السوشال (تأكد من صحة الحسابات)
const SOCIALS = [
  {
    href: "https://facebook.com/zataratraviling",
    label: "فيسبوك زعترة",
    Icon: FaFacebookF,
  },
  {
    href: "https://instagram.com/zatra_tours_travel",
    label: "انستغرام زعترة",
    Icon: FaInstagram,
  },
] as const;

// روابط التنقل الرئيسية
const NAV_LINKS = [
  { href: "/", label: "الرئيسية", match: (p: string) => p === "/" },
  {
    href: "/tours",
    label: "كل الرحلات",
    match: (p: string) => p === "/tours" || p.startsWith("/tours/"),
  },
  { href: "/compass", label: "بوصلة زعترة", match: (p: string) => p.startsWith("/compass") },
  { href: "/about", label: "من نحن", match: (p: string) => p.startsWith("/about") },
  { href: "/contact", label: "تواصل معنا", match: (p: string) => p.startsWith("/contact") },
] as const;

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // إغلاق القائمة عند تغيير المسار
    setIsMenuOpen(false);
  }, [pathname]);

  const phoneHref = useMemo(() => telHref(PHONE_RAW), []);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gray-800 text-white text-xs sm:text-sm" dir="rtl">
        <div className="container mx-auto flex items-center justify-between px-6 py-2">
          <div className="flex items-center gap-4">
            <a
              href={`tel:${phoneHref}`}
              className="flex items-center gap-2 transition hover:text-amber-400"
              aria-label={`اتصال هاتفي على ${PHONE_DISPLAY}`}
            >
              <FaPhoneAlt className="shrink-0" />
              <span className="hidden sm:inline">{PHONE_DISPLAY}</span>
            </a>

            <a
              href={`mailto:${EMAIL}`}
              className="hidden items-center gap-2 transition hover:text-amber-400 sm:flex"
              aria-label={`مراسلة بريدية إلى ${EMAIL}`}
            >
              <FaEnvelope className="shrink-0" />
              <span>{EMAIL}</span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            {SOCIALS.map(({ href, label, Icon }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-amber-400"
                aria-label={label}
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm md:bg-white/95 md:backdrop-blur-md" dir="rtl">
        <nav
          className="container mx-auto flex items-center justify-between px-6 py-4"
          aria-label="التنقل الرئيسي"
        >
          <Link href="/" className="text-3xl font-extrabold text-indigo-600" aria-label={SITE_NAME}>
            {SITE_NAME}
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center font-bold">
            <div className="flex items-center gap-8 lg:gap-10">
              {NAV_LINKS.map((link) => {
                const active = link.match(pathname || "/");
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`transition hover:text-indigo-600 ${
                      active ? "text-indigo-600" : "text-gray-700"
                    }`}
                    {...(active ? { "aria-current": "page" } : {})}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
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
            isMenuOpen ? "max-h-96 opacity-100 py-4" : "max-h-0 overflow-hidden opacity-0"
          }`}
          aria-hidden={!isMenuOpen}
        >
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const active = link.match(pathname || "/");
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`block py-2 transition ${
                      active ? "text-indigo-600 font-semibold" : "text-gray-700 hover:text-indigo-600"
                    }`}
                    {...(active ? { "aria-current": "page" } : {})}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </header>
    </>
  );
}
