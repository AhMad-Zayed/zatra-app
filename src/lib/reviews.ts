export type Review = {
  id: string;
  tripSlug: string;
  name: string;
  rating: number;
  comment: string;
  createdAt: string;
};

export const reviewsMock: Review[] = [
  {
    id: "r1",
    tripSlug: "istanbul",
    name: "أحمد",
    rating: 5,
    comment: "تنظيم ممتاز والفندق رائع.",
    createdAt: "2025-10-01T10:00:00Z",
  },
  {
    id: "r2",
    tripSlug: "petra",
    name: "سارة",
    rating: 4,
    comment: "وادي رم خيالي والمخيم جميل.",
    createdAt: "2025-09-25T13:00:00Z",
  },
  {
    id: "r3",
    tripSlug: "sharm",
    name: "ليان",
    rating: 5,
    comment: "شاطئ هادئ وتجربة رائعة.",
    createdAt: "2025-09-20T09:30:00Z",
  },
];

export function addMockReview(r: Omit<Review, "id" | "createdAt">) {
  const newR: Review = {
    ...r,
    id: globalThis.crypto?.randomUUID?.() || Math.random().toString(),
    createdAt: new Date().toISOString(),
  };
  reviewsMock.unshift(newR);
  return newR;
}
