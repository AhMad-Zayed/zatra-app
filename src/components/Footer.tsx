import Link from "next/link";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
} from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // قيم من env (اختياري)
  const phone = process.env.NEXT_PUBLIC_PHONE ?? "+970599123456";
  const phoneDisplay = process.env.NEXT_PUBLIC_PHONE_DISPLAY ?? "0599-123-456";
  const email = process.env.NEXT_PUBLIC_EMAIL ?? "info@zatratravel.com";
  const waPhone = (process.env.NEXT_PUBLIC_WA_PHONE ?? phone).replace(/\D/g, "");

  return (
    <footer id="contact" className="bg-gray-900 text-white" role="contentinfo">
      <div className="container mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-4 md:text-right">
          {/* وصف قصير */}
          <div>
            <h3 className="mb-4 text-xl font-bold text-white">زعترة للسياحة</h3>
            <p className="text-sm leading-relaxed text-gray-400">
              نصمم لك تجارب سفر فريدة لا تُنسى. شغفنا هو صناعة رحلتك التي تبقى في الذاكرة.
            </p>
          </div>

          {/* روابط سريعة */}
          <nav aria-label="روابط سريعة">
            <h3 className="mb-4 text-lg font-semibold text-gray-200">روابط سريعة</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="transition text-gray-400 hover:text-white">
                  من نحن
                </Link>
              </li>
              <li>
                {/* هاش داخل الصفحة الرئيسية بدون ريفرش كامل */}
                <Link
                  href={{ pathname: "/", hash: "trips" }}
                  className="transition text-gray-400 hover:text-white"
                >
                  كل الرحلات
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="transition text-gray-400 hover:text-white">
                  سياسة الخصوصية
                </Link>
              </li>
            </ul>
          </nav>

          {/* تواصل معنا */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-gray-200">تواصل معنا</h3>
            <address className="space-y-3 text-sm not-italic text-gray-400">
              <div className="flex items-center justify-center gap-3 md:justify-start">
                <FaPhoneAlt className="text-indigo-400" aria-hidden />
                <a href={`tel:${phone.replace(/\s+/g, "")}`} className="hover:text-white" aria-label={`اتصال هاتفي على ${phoneDisplay}`}>
                  {phoneDisplay}
                </a>
              </div>
              <div className="flex items-center justify-center gap-3 md:justify-start">
                <FaWhatsapp className="text-indigo-400" aria-hidden />
                <a
                  href={`https://wa.me/${waPhone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                  aria-label="واتساب مباشر"
                >
                  واتساب مباشر
                </a>
              </div>
              <div className="flex items-center justify-center gap-3 md:justify-start">
                <FaEnvelope className="text-indigo-400" aria-hidden />
                <a href={`mailto:${email}`} className="hover:text-white" aria-label={`مراسلة بريدية إلى ${email}`}>
                  {email}
                </a>
              </div>
            </address>
          </div>

          {/* تابعنا */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-gray-200">تابعنا على</h3>
            <div className="flex justify-center space-x-5 space-x-reverse text-2xl md:justify-start">
              <a
                href="https://facebook.com/zataratraviling"
                target="_blank"
                rel="noopener noreferrer"
                className="transition text-gray-400 hover:text-white"
                aria-label="فيسبوك زعترة"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://instagram.com/zatra_tours_travel"
                target="_blank"
                rel="noopener noreferrer"
                className="transition text-gray-400 hover:text-white"
                aria-label="انستغرام زعترة"
              >
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* حقوق النشر */}
      <div className="bg-black py-4">
        <p className="text-center text-sm text-gray-500">
          &copy; {currentYear} شركة زعترة للسياحة والسفر. جميع الحقوق محفوظة.
        </p>
      </div>
    </footer>
  );
}
