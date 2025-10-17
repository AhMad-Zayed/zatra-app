export type Review = {
  id: string;           // temp ID for UI
  tripSlug: string;     // which trip this review belongs to
  name: string;
  rating: number;       // 1..5
  comment: string;
  createdAt: string;    // ISO
};

// initial mock data
export const reviewsMock: Review[] = [
  {
    id: "r1",
    tripSlug: "istanbul",
    name: "أحمد",
    rating: 5,
    comment: "تنظيم ممتاز والفندق رائع.. شكراً زعترة!",
    createdAt: "2025-10-01T10:00:00Z",
  },
  {
    id: "r2",
    tripSlug: "petra",
    name: "سارة",
    rating: 4,
    comment: "وادي رم خيالي. أحببت المخيم.",
    createdAt: "2025-09-25T13:00:00Z",
  },
  {
    id: "r3",
    tripSlug: "sharm",
    name: "ليان",
    rating: 5,
    comment: "شاطئ ساحر وطاقم محترف.",
    createdAt: "2025-09-20T09:30:00Z",
  },
];

// simple in-memory “mutation” for demo only
export function addMockReview(r: Omit<Review, "id"|"createdAt">) {
  const newR: Review = {
    ...r,
    id: crypto.randomUUID?.() || String(Math.random()),
    createdAt: new Date().toISOString(),
  };
  reviewsMock.unshift(newR);
  return newR;
}
