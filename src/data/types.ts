export type Category = "Half day" | "Full day" | "Overnight" | "Wildlife" | "Wine" | "Coast & scenery" | "Culture & history";

export interface Photo {
  src: string;
  alt: string;
}

export interface ItineraryDay {
  title: string;
  meals: string;
  stay: string;
}

export interface Tour {
  slug: string;
  name: string;
  /** Page title for Google, about 60 characters */
  seoTitle: string;
  /** Google description, about 150 characters */
  seoDescription: string;
  tagline: string;
  summary: string; // one or two lines, shown on cards
  intro: string[]; // paragraphs on the tour page
  highlights: string[];
  duration: string; // "Full day"
  categories: Category[];
  fromZAR: number;
  specialZAR?: number; // a special price that replaces fromZAR while it runs
  singleZAR?: number; // price for someone travelling alone (single supplement), shown under the main price
  priceUnit?: string; // shown after the price, e.g. "per person sharing"
  lunch?: boolean;
  featured?: boolean; // shown on the home page
  itinerary?: ItineraryDay[];
  included?: string[]; // added to the standard list
  extras?: string[];
  note?: string; // seasonal or practical note, shown in a gold box
  image: Photo;
  gallery: Photo[];
}
