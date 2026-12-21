import type { Faq } from "./faqs";
import type { Tour } from "./types";
import { formatRand, formatUsd } from "@/lib/price";

// Short questions and answers for each tour page. Search engines and AI assistants
// quote direct answers like these. Only use facts that are already on the site.
const SPECIFIC: Record<string, Faq[]> = {
  "cape-peninsula-tour": [
    { q: "Will we see the penguins?", a: "Yes. We stop at Boulders Beach in Simon's Town, home to a colony of African penguins. The Boulders Beach entrance fee is not included in the tour price." },
    { q: "Can we take a boat to Seal Island?", a: "Yes, boats to Seal Island leave from Hout Bay harbour, which we pass on the way. The boat trip is optional and not included in the tour price." },
    { q: "Is lunch included on the Cape Peninsula tour?", a: "Yes, a light lunch is included." },
  ],
  "cape-town-city-tour": [
    { q: "Why is Cape Town called the Mother City?", a: "Because it's the oldest city in South Africa. The tour starts at the Castle of Good Hope, the oldest building in the country." },
    { q: "What do we see on the city tour?", a: "The Castle of Good Hope, the Nelson Mandela exhibition at City Hall, the Company's Garden and city museums, the Bo-Kaap, and the V&A Waterfront." },
    { q: "Is lunch included on the city tour?", a: "Yes, a light lunch is included." },
  ],
  "cape-peninsula-and-winelands-tour": [
    { q: "Can you see the Cape Peninsula and the Winelands in one day?", a: "Yes. This private day tour covers the Cape Peninsula and the Stellenbosch Winelands, travelling along the False Bay coast. It's made for visitors who are short on time." },
    { q: "Can we choose which wine farms to visit?", a: "Yes. The tour is private, so you choose the wine farms." },
    { q: "Are wine tastings included?", a: "No. Wine tastings are optional and paid separately. A light lunch is included." },
  ],
  "garden-route-safari-2-day": [
    { q: "What is included in the 2 day safari?", a: "Game drives at Garden Route Game Lodge (one in the afternoon and one in the morning), a three-course dinner, an overnight stay and breakfast at the lodge, snacks on the road, private transport and your guide." },
    { q: "Will we see the Big Five?", a: "Garden Route Game Lodge is a Big Five reserve, and the tour includes an afternoon and a morning game drive. Wild animals keep their own schedule, so sightings can't be promised." },
    { q: "How fit do I need to be, and how big is the group?", a: "A moderate fitness level is enough, and the group is never more than 6 travellers." },
  ],
  "hermanus-whale-watching-tour": [
    { q: "When is whale season in Hermanus?", a: "Southern right whales visit Hermanus from about June to December, and sightings are usually best from September." },
    { q: "Are whale sightings guaranteed?", a: "No. Whales are wild animals and sightings can never be guaranteed, but the coastal drive and the town are beautiful all year." },
    { q: "Can we watch the whales from a boat?", a: "Yes. You can watch from the cliff paths for free or take a boat trip. Boat trips are optional and not included in the tour price." },
  ],
  "langa-township-tour": [
    { q: "What is Langa?", a: "Langa is South Africa's oldest township, founded in 1927. The tour covers its history, including its role in the struggle against apartheid, along with local crafts, music and township food." },
    { q: "How long is the Langa tour?", a: "It's a half-day tour with pickup from your accommodation." },
    { q: "Can we stay overnight in Langa?", a: "Yes. You can add a night at our township guest house, with bed and breakfast, for R900 extra." },
  ],
  "cape-winelands-wine-tour": [
    { q: "Which wine areas can we visit?", a: "Stellenbosch, Franschhoek, Paarl, Durbanville and Wellington, or Groot Constantia, South Africa's oldest wine estate, close to the city." },
    { q: "Are wine tastings included?", a: "No. Wine tastings are optional and paid separately, so you only pay for what you taste." },
  ],
  "aquila-safari-day-trip": [
    { q: "Can I go on a Big Five safari from Cape Town without flying?", a: "Yes. Aquila Game Reserve is in the Cape Karoo, a short drive from Cape Town, and is home to lion, elephant, buffalo, leopard and rhino." },
    { q: "When are the game drives at Aquila?", a: "You can choose an early-morning, afternoon or evening game drive." },
    { q: "Can we stay overnight at Aquila?", a: "Yes, overnight stays are available. Ask us when you book." },
  ],
  "cape-agulhas-tour": [
    { q: "Where is the southernmost tip of Africa?", a: "Cape Agulhas. It's also the official meeting point of the Indian and Atlantic Oceans." },
    { q: "What do we see at Cape Agulhas?", a: "We take the historic walk out to the point and visit the Cape Agulhas lighthouse, the second-oldest working lighthouse in South Africa." },
  ],
  "west-coast-tour": [
    { q: "Where can you see Table Mountain and Robben Island together?", a: "From Blaauwberg on the West Coast, one of the few places where you can see two World Heritage Sites at once." },
    { q: "Is quad biking included?", a: "Quad biking on the Atlantis dunes is an optional activity and is not included in the tour price." },
  ],
  "west-coast-birding-tour": [
    { q: "What birds will we see at the Geelbek hide?", a: "Waders such as Knot, Sanderling, Little Stint, Ruff and Bar-tailed Godwit, plus flamingos and great white pelicans. Rarer birds like the osprey, Little Egret and South African Shelduck are often seen too." },
    { q: "When is the best time for birding at Langebaan Lagoon?", a: "At high tide, when the rising water pushes the waders close to the hide. The tour is timed for the tide." },
    { q: "Who guides the birding tour?", a: "A bird specialist." },
  ],
};

export function tourFaqs(t: Tour): Faq[] {
  const price = t.specialZAR ?? t.fromZAR;
  const unit = t.priceUnit ? ` ${t.priceUnit}` : "";
  const single = t.singleZAR ? ` A single supplement applies if you travel alone: the price is then ${formatRand(t.singleZAR)} per person (about ${formatUsd(t.singleZAR)}).` : "";
  const special = t.specialZAR ? ` on special (usually from ${formatRand(t.fromZAR)})` : "";
  return [
    {
      q: `How much does the ${t.name} cost?`,
      a: `From ${formatRand(price)}${unit}${special}, about ${formatUsd(price)}.${single} Your exact price depends on your group size and is confirmed in writing before you book. Entrance fees and optional activities are extra.`,
    },
    {
      q: "Do you pick up from my hotel?",
      a: "Yes. We pick you up from your accommodation in and around Cape Town, in a private air-conditioned vehicle.",
    },
    ...(SPECIFIC[t.slug] ?? []),
  ];
}
