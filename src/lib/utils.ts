// src/lib/utils.ts

/**
 * ✅ تحويل JSON string بأمان
 * - يرجع null إذا فشل التحويل
 * - يمكن تفعيل الوضع الصارم (strict) ليرمي الخطأ بدل تجاهله
 */
export function safeJsonParse<T>(
  jsonString: string | null | undefined,
  strict = false
): T | null {
  if (!jsonString) return null;
  try {
    return JSON.parse(jsonString) as T;
  } catch (error) {
    console.error("❌ Failed to parse JSON:", error, jsonString);
    if (strict) throw error;
    return null;
  }
}

/**
 * ✅ تنسيق التاريخ
 * - يضمن تطابق التواريخ القادمة من السيرفر
 * - يعالج حالات التواريخ غير المعرّفة بمنطقة زمنية
 */
const dateFormatter = new Intl.DateTimeFormat("ar-EG", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

export function formatDate(dateString?: string | null) {
  if (!dateString) return "غير محدد";
  try {
    // إصلاح لبعض السلاسل التي تفتقد إلى المنطقة الزمنية
    const normalized = dateString.endsWith("Z")
      ? dateString
      : `${dateString}Z`;
    return dateFormatter.format(new Date(normalized));
  } catch {
    return "تاريخ غير صالح";
  }
}

/**
 * ✅ تنسيق العملة
 * - يعتمد على Intl API مع عملة افتراضية USD
 * - يعالج الحالات التي لا تحتوي على رمز عملة صالح
 */
export function formatCurrency(
  amount?: number | null,
  currencyCode?: string | null,
  options?: { showFractions?: boolean }
) {
  const code = (currencyCode || "USD").toUpperCase();
  const value = amount ?? 0;
  const showFractions = options?.showFractions ?? false;

  try {
    return new Intl.NumberFormat("ar", {
      style: "currency",
      currency: code,
      maximumFractionDigits: showFractions ? 2 : 0,
      minimumFractionDigits: showFractions ? 2 : 0,
    }).format(value);
  } catch (error) {
    console.warn(`⚠️ Invalid currency code "${code}", fallback to USD`);
    return new Intl.NumberFormat("ar", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
      minimumFractionDigits: 0,
    }).format(value);
  }
}

/**
 * ✅ دالة إضافية: تقصير النصوص الطويلة
 * مثالية للوصف المختصر في بطاقات الرحلات
 */
export function truncateText(text: string | null | undefined, maxLength = 100) {
  if (!text) return "";
  const stripped = text.replace(/<[^>]+>/g, ""); // إزالة HTML
  return stripped.length > maxLength
    ? stripped.slice(0, maxLength).trim() + "..."
    : stripped;
}
