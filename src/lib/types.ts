// القيم المشتركة بين الواجهة والباك-إند
export type TripType = "domestic" | "international" | "package" | "custom" | string;

export type Trip = {
  id: number | string;
  title: string;
  slug: string;
  destinationSlug: string | null; // مثال: "istanbul", "sharm-el-sheikh"
  type: TripType | null;          // مثال: "domestic" | "international"
  price: number | null;           // بالسعر النهائي المستخدم في الفلترة
  imageUrl: string | null;        // صورة البطاقة
  startDate?: string | null;
  endDate?: string | null;
  durationDays?: number | null;
  rating?: number | null;
  featured?: boolean | null;
  createdAt?: string | null;
  updatedAt?: string | null;

  // raw مرجع اختياري للحقل الأصلي (للتصحيح لاحقاً)
  _raw?: any;
};

// قيم الفلتر (نفس اللي كنا نستخدمها)
export type FilterValues = {
  search: string;
  destination: string; // slug
  type: string;        // TripType
  maxPrice: number;    // 0 يعني “لا حد أعلى”
};
