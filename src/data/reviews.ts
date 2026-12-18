// Real reviews from the current website. Add Google reviews here as they come in.
export interface Review {
  name: string;
  date: string; // as shown
  tour: string;
  text: string;
  source: "Website" | "Google" | "Airbnb";
}

export const reviews: Review[] = [
  {
    name: "Dan Grady",
    date: "31 October 2026",
    tour: "Custom tour, 6 days",
    source: "Website",
    text: "Frank treated our team of 12 to an amazing Cape Town adventure. He curated custom tours with fantastic guides, prepared incredible one-off experiences wherever we went and added local history and culture to the travel. Over 6 days he made us feel like family. If you want the best, use Frank.",
  },
  {
    name: "Vitor Silva",
    date: "12 October 2026",
    tour: "Private tour",
    source: "Website",
    text: "I had a perfect private tour with Frank! He was attentive and knew Cape Town incredibly well, sharing fascinating stories about the history of every place we visited. He also took me to Langa, and I felt safe and comfortable throughout the entire experience. The price was excellent, making the tour great value for money.",
  },
  {
    name: "Josie Marsh",
    date: "8 October 2026",
    tour: "2 Day Garden Route Safari",
    source: "Website",
    text: "Frank is THE MAN! Do not hesitate to book a tour with him, you will be in very safe and kind hands. He was extremely knowledgeable and passionate about his homeland. If you're lucky you'll get to ride in his comfortable Audi! By the end of the tour he was like family to us.",
  },
];
