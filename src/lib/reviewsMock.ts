export type Review = {
  id: string;
  tripSlug: string;
  name: string;
  rating: number;
  comment: string;
  createdAt: string;
};

export const reviewsMock: Review[] = [
  { id: "r1", tripSlug: "istanbul", name: "أحمد", rating: 5, comment: "تنظيم ممتاز!", createdAt: "2025-10-01T10:00:00Z" },
  { id: "r2", tripSlug: "petra", name: "سارة", rating: 4, comment: "وادي رم خيالي.", createdAt: "2025-09-25T13:00:00Z" },
  { id: "r3", tripSlug: "sharm", name: "ليان", rating: 5, comment: "شاطئ ساحر.", createdAt: "2025-09-20T09:30:00Z" },
];

export function addMockReview(r: Omit<Review, "id" | "createdAt">) {
  const newR: Review = {
    ...r,
    id: (globalThis.crypto?.randomUUID?.() as string) || String(Math.random()),
    createdAt: new Date().toISOString(),
  };
  reviewsMock.unshift(newR);
  return newR;
}
