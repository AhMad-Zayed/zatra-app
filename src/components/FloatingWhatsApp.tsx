"use client";
import { FaWhatsapp } from "react-icons/fa";

export default function FloatingWhatsApp() {
  const phone = process.env.NEXT_PUBLIC_WA_PHONE ?? "970599123456";

  return (
    <a
      href={`https://wa.me/${phone}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل عبر واتساب مع زعترة للسياحة"
      className="fixed bottom-6 left-6 bg-green-500 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-40"
    >
      <FaWhatsapp className="text-3xl" />
    </a>
  );
}
