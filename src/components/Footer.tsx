export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 pt-16 pb-8 grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-right">
        <div>
          <h3 className="text-xl font-bold mb-4">زعترة للسياحة</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            نصمم لك تجارب سفر فريدة لا تُنسى. شغفنا هو صناعة رحلتك التي تبقى في الذاكرة.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4 text-gray-200">روابط سريعة</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/about" className="text-gray-400 hover:text-white transition">من نحن</a></li>
            <li><a href="/#trips" className="text-gray-400 hover:text-white transition">كل الرحلات</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition">سياسة الخصوصية</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4 text-gray-200">تواصل معنا</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><i className="fas fa-phone-alt text-indigo-400 ml-2"></i>0599-123-456</li>
            <li><i className="fab fa-whatsapp text-indigo-400 ml-2"></i>واتساب مباشر</li>
            <li><i className="fas fa-envelope text-indigo-400 ml-2"></i>info@zatratravel.com</li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4 text-gray-200">تابعنا على</h3>
          <div className="flex justify-center md:justify-start space-x-5 space-x-reverse text-2xl">
            <i className="fab fa-facebook-f text-gray-400 hover:text-white transition"></i>
            <i className="fab fa-instagram text-gray-400 hover:text-white transition"></i>
            <i className="fab fa-snapchat-ghost text-gray-400 hover:text-white transition"></i>
            <i className="fab fa-tiktok text-gray-400 hover:text-white transition"></i>
          </div>
        </div>
      </div>
      <div className="bg-black py-4 text-center text-gray-500 text-sm">
        © 2025 شركة زعترة للسياحة والسفر. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}
