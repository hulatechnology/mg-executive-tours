// Frank's Instagram posts, as shown on the old site. Thumbnails are saved locally
// so the page loads nothing from Instagram (no Instagram cookies).
export interface InstaPost {
  code: string;
  reel: boolean;
  alt: string;
}

export const instagramPosts: InstaPost[] = [
  { code: "DeCIaKPsE3E", reel: true, alt: "Sunset over the Atlantic from the mountain, from a Mother City tour reel" },
  { code: "Dd6dyRVsopI", reel: false, alt: "Illustrated poster of Table Mountain, a springbok and a protea with the South African flag" },
  { code: "Dd4GgfSsHP1", reel: false, alt: "Cape Town poster: people, nature, culture, adventure" },
  { code: "Dd1Rk_3NceA", reel: false, alt: "An elephant beside a tree on the open plains" },
  { code: "DQtti2JkXsZ", reel: true, alt: "Boardwalk to the lodge, from a Big Five safari reel" },
  { code: "DOoSMTBDss8", reel: true, alt: "Explore Cape Town with MG Executive Travel & Tours" },
];

export const instaUrl = (p: InstaPost) => `https://www.instagram.com/${p.reel ? "reel" : "p"}/${p.code}/`;
