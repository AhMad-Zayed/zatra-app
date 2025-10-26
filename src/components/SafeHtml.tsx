// src/components/SafeHtml.tsx
"use client";

type Props = {
  content: string | null | undefined;
  className?: string;
};

/**
 * ✅ مكوّن آمن لعرض محتوى HTML قادم من WordPress أو GraphQL
 * - يستخدم `dangerouslySetInnerHTML` مع فلترة بسيطة
 * - يضيف تنسيقات Tailwind الافتراضية (prose)
 * - يمنع الأخطاء عند عدم وجود محتوى
 */
export default function SafeHtml({ content, className = "" }: Props) {
  // 🔸 لا يعرض شيئًا إن لم يوجد محتوى
  if (!content) return null;

  // 🔹 فلترة أولية (اختيارية): تمنع سكريبتات مضمّنة
  const sanitized = content.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "");

  return (
    <div
      className={`prose prose-lg max-w-none text-gray-700 leading-relaxed ${className}`}
      dangerouslySetInnerHTML={{ __html: sanitized }}
    />
  );
}
