export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="/" className="text-3xl font-extrabold text-indigo-600">زعترة</a>
        <nav className="hidden md:flex space-x-8 space-x-reverse font-semibold">
          <a href="/" className="text-gray-700 hover:text-indigo-600 transition">الرئيسية</a>
          <a href="/about" className="text-gray-700 hover:text-indigo-600 transition">من نحن</a>
          <a href="/#trips" className="text-gray-700 hover:text-indigo-600 transition">رحلاتنا</a>
          <a href="#contact" className="bg-indigo-600 text-white px-5 py-2 rounded-full hover:bg-indigo-700 transition shadow-lg font-bold">تواصل معنا</a>
        </nav>
        <button className="md:hidden text-gray-600 text-2xl">
          <i className="fas fa-bars"></i>
        </button>
      </div>
    </header>
  );
}
