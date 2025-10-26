// src/lib/api.ts
import type { ToursListResponse, TourBySlugResponse } from "./graphql-types";

const GRAPHQL_ENDPOINT = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT;
if (!GRAPHQL_ENDPOINT) {
  throw new Error("NEXT_PUBLIC_GRAPHQL_ENDPOINT is not defined. Please check your .env.local file.");
}

// دالة جلب عامة
export async function gql<T>(query: string, variables: Record<string, any> = {}): Promise<T> {
  const res = await fetch(GRAPHQL_ENDPOINT!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 600 },
  });

  if (!res.ok) {
    const errorBody = await res.text();
    console.error("GraphQL HTTP Error:", res.status, errorBody);
    throw new Error(`GraphQL Error: ${res.status}`);
  }

  const json = await res.json();
  if (json.errors) {
    const msg = json.errors.map((e: any) => e?.message ?? "Unknown").join(" | ");
    console.error("GraphQL Query Errors:", json.errors);
    throw new Error(`GraphQL Error: ${msg}`);
  }

  return json.data as T;
}

/** ✅ استعلام القائمة (حقول أساسية مؤكدة) */
const TOURS_LIST_QUERY = `
query ToursList($first: Int = 12, $after: String) {
  tours(first: $first, after: $after) {
    pageInfo { hasNextPage endCursor }
    nodes {
      databaseId
      slug
      title
      featuredImage {
        node { sourceUrl altText }
      }
    }
  }
}
`;

/** ✅ استعلام التفاصيل (مبسّط — لحد ما نفعّل حقول Pods على GraphQL) */
const TOUR_BY_SLUG_QUERY = `
query TourBySlug($slug: String!) {
  tour(id: $slug, idType: SLUG) {
    databaseId
    slug
    title
    content(format: RENDERED)
    featuredImage {
      node { sourceUrl altText }
    }
  }
}
`;

export async function getToursList(variables: { first?: number; after?: string }) {
  return gql<ToursListResponse>(TOURS_LIST_QUERY, variables);
}

export async function getTourBySlug(slug: string) {
  return gql<TourBySlugResponse>(TOUR_BY_SLUG_QUERY, { slug });
}
