// Centralized types for our application

export type Trip = {
  title: string;
  slug: string;
  databaseId: number;
  content: string; // Main description
  tripDetails: {
    priceFrom: number;
    durationDays: number;
    destination: string;
    heroImage: {
      node: {
        sourceUrl: string;
        altText: string;
      };
    };
    // Add other fields from ACF here
    inclusions: string;
    exclusions: string;
    itinerary: string;
  };
};

export type Review = {
  author: { node: { name: string } };
  content: string;
  reviewFields: {
    rating: number;
  };
};
