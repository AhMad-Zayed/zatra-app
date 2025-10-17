export const metadata = {
  title: "من نحن | شركة زعترة للسياحة والسفر",
  description: "تعرف على رؤيتنا ورسالتنا وخدماتنا.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative text-white h-[45vh] flex items-center justify-center text-center">
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
          alt="فريق زعترة"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 px-6">
          <p className="text-amber-400 font-semibold text-lg">قصتنا</p>
          <h1 className="text-4xl md:text-6xl font-extrabold mt-2">شغفنا هو صناعة رحلتك التي لا تُنسى</h1>
        </div>
      </section>

      {/* Our Story / Mission */}
      <section className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">من نحن</h2>
            <p className="mt-6 text-lg text-gray-600 leading-8">
              في زعترة للسياحة، نؤمن بأن السفر هو أكثر من مجرد زيارة أماكن جديدة؛ إنه تجربة تثري الروح وتوسع الآفاق.
              مهمتنا هي تصميم رحلات استثنائية تتجاوز توقعاتك، مع التركيز على أدق التفاصيل لضمان راحتك ورضاك.
            </p>
            <ul className="mt-6 space-y-3 text-gray-700">
              <li>• برامج مصممة بعناية لعائلات، مجموعات، ورحلات الأعمال</li>
              <li>• باقات مرنة وأسعار شفافة بعملة الشيكيل (₪)</li>
              <li>• دعم كامل قبل وأثناء الرحلة</li>
            </ul>
          </div>
          <div className="h-[340px] rounded-2xl overflow-hidden shadow-xl">
            <iframe
              title="موقع الشركة"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108347.38241031331!2d35.13834164335937!3d31.95478499999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151d1e10cbcf9913%3A0x49896684ada33a60!2sRamallah!5e0!3m2!1sen!2sps!4v1729188034033!5m2!1sen!2sps"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* Contact / CTA */}
      <section className="bg-indigo-50 py-16">
        <div className="container mx-auto px-6">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">اتصل بنا</h3>
                <p className="text-gray-600">نحن هنا لمساعدتك في أي استفسار أو حجز.</p>
                <ul className="mt-4 space-y-3 text-gray-700">
                  <li><i className="fas fa-phone-alt text-indigo-500 ml-2" /> 0599-123-456</li>
                  <li><i className="fab fa-whatsapp text-indigo-500 ml-2" /> <a href="https://wa.me/970599123456" target="_blank" className="underline">واتساب مباشر</a></li>
                  <li><i className="fas fa-envelope text-indigo-500 ml-2" /> info@zatratravel.com</li>
                </ul>
              </div>

              {/* Quick Inquiry Form (static mock – no backend yet) */}
              <form className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">الاسم</label>
                  <input className="w-full p-3 rounded-lg border focus:outline-none focus:ring focus:ring-indigo-200" placeholder="اسمك الكريم" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">البريد الإلكتروني</label>
                  <input type="email" className="w-full p-3 rounded-lg border focus:outline-none focus:ring focus:ring-indigo-200" placeholder="you@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">رقم الهاتف</label>
                  <input className="w-full p-3 rounded-lg border focus:outline-none focus:ring focus:ring-indigo-200" placeholder="0599-123-456" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">الوجهة</label>
                  <input className="w-full p-3 rounded-lg border focus:outline-none focus:ring focus:ring-indigo-200" placeholder="مثال: اسطنبول" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-1">رسالتك</label>
                  <textarea className="w-full p-3 h-28 rounded-lg border focus:outline-none focus:ring focus:ring-indigo-200" placeholder="كيف يمكننا مساعدتك؟" />
                </div>
                <div className="md:col-span-2">
                  <button className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition">
                    إرسال الاستفسار
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/970599123456"
        target="_blank"
        className="fixed bottom-6 left-6 bg-green-500 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition"
        aria-label="تواصل عبر واتساب"
      >
        <i className="fab fa-whatsapp text-3xl" />
      </a>
    </>
  );
}
