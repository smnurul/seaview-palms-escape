import { createFileRoute } from "@tanstack/react-router";

import { BookingBanner, PageIntro, SiteLayout } from "@/components/seaview-site";
import eastEndImage from "@/assets/Jack and Isaac Bay_1828.webp.asset.json";
import christianstedImage from "@/assets/iStock-485796748 (Downtown Christiansted Walkway Stock Photo).webp.asset.json";
import harborImage from "@/assets/Christiansted Harbor_0424.webp.asset.json";
import frederikstedImage from "@/assets/Saint_Croix_2012_Wade_7.webp.asset.json";
import localImage from "@/assets/Local Roosters at Christiansted Waterfront_6214.webp.asset.json";

const stories = [
  {
    title: "Explore the East End",
    image: eastEndImage,
    alt: "Coastal hills and sea at Jack and Isaac Bay",
    paragraphs: [
      "St. Croix’s East End is one of our favorite parts of the island. With beautiful beaches, scenic coastal drives, and a relaxed pace, there’s plenty to discover just a short drive from Seaview Palms.",
      "Start your day at Point Udall, take in the views along the coast, or explore the natural beauty of Jack and Isaac’s Bay. Spend an afternoon at Teague Bay, then enjoy a leisurely meal overlooking the water at Duggan’s Reef.",
      "Whether you’re heading out for an adventure or simply enjoying the scenery, the East End is a wonderful place to experience the quieter side of St. Croix.",
    ],
  },
  {
    title: "Discover Christiansted",
    image: christianstedImage,
    alt: "Colorful historic walkway in Christiansted",
    paragraphs: [
      "With its colorful Danish colonial architecture, historic streets, and lively waterfront, Christiansted is one of our favorite places to spend a day on St. Croix.",
      "Start with breakfast at Toast Diner, then wander through the historic streets, browse the local shops and art galleries, and make your way to the Christiansted Boardwalk. Stop at Shupe’s for a casual bite overlooking the harbor, or enjoy a special dinner at Estera or Savant.",
      "Whether you’re exploring the town’s history, discovering a favorite shop or gallery, or lingering over dinner, Christiansted offers a wonderful mix of island charm, history, and great food.",
    ],
  },
  {
    title: "Get Out on the Water",
    image: harborImage,
    alt: "Boats anchored in the clear waters of Christiansted Harbor",
    paragraphs: [
      "Some of St. Croix’s most memorable experiences happen on the water. From snorkeling among colorful marine life to sailing across the turquoise Caribbean Sea, there’s no shortage of ways to enjoy the island’s beautiful coastline.",
      "A visit to Buck Island Reef National Monument is a highlight of any St. Croix vacation, with its beautiful beaches and underwater snorkeling trail. For a different perspective, spend an afternoon sailing along the coast, enjoy a sunset sail, or book a private boat excursion for a more personalized experience.",
      "Whether you’re looking for adventure or a relaxing day on the water, it’s one of our favorite ways to experience St. Croix.",
    ],
  },
  {
    title: "Spend a Day in Frederiksted",
    image: frederikstedImage,
    alt: "Waterfront and historic buildings in Frederiksted",
    paragraphs: [
      "On St. Croix’s west end, Frederiksted offers a different side of island life, with colorful historic buildings, a charming waterfront, and beautiful beaches known for their calm, clear waters.",
      "Explore Fort Frederik, stroll along the waterfront, and discover the island’s creative side at the Caribbean Museum Center for the Arts and Crucian Clayworks. Then head to Rainbow Beach for an afternoon of swimming, relaxing by the water, or enjoying a drink and a casual meal at Rhythms.",
      "Whether you’re drawn to the island’s history, local art, or a beautiful beach day, Frederiksted is well worth exploring.",
    ],
  },
  {
    title: "Experience Local Favorites",
    image: localImage,
    alt: "A local rooster in the tropical gardens of Christiansted",
    paragraphs: [
      "Part of what makes St. Croix special is its distinctive island culture, welcoming community, and local traditions. Beyond the beaches and historic towns, there are plenty of experiences that give you a taste of everyday life on the island.",
      "Visit Sion Farm Distillery and try an Island Mule, explore a weekend market, or stop by a local shop to discover something made right here on St. Croix. Take time to meet the people, enjoy the island’s flavors, and embrace the relaxed pace that makes St. Croix so memorable.",
      "And don’t be surprised when someone greets you with a friendly “Good morning” or “Good afternoon.” It’s a small but meaningful part of island life, and one of the things we love about St. Croix.",
    ],
  },
];

export const Route = createFileRoute("/discover-st-croix")({
  head: () => ({
    meta: [
      { title: "Discover St. Croix | Seaview Palms" },
      {
        name: "description",
        content:
          "Explore the quiet East End, historic Christiansted, turquoise waters, Frederiksted, and local favorites on St. Croix.",
      },
      { property: "og:title", content: "Discover St. Croix | Seaview Palms" },
      {
        property: "og:description",
        content:
          "Explore the quiet East End, historic Christiansted, turquoise waters, Frederiksted, and local favorites on St. Croix.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DiscoverPage,
});

function DiscoverPage() {
  return (
    <SiteLayout>
      <PageIntro eyebrow="A little island inspiration" title="Discover St. Croix">
        <span>
          There’s something special about St. Croix. From its beautiful beaches and turquoise waters
          to its historic towns, local restaurants, and welcoming island culture, there’s always
          something new to discover.
          <br />
          <br />
          Whether you’re planning your first visit or returning to explore more of the island, we’ve
          gathered some of our favorite places and experiences to help you make the most of your
          stay.
          <br />
          <br />
          And after a day of exploring, there’s nothing quite like returning to your own private
          villa and pool at Seaview Palms.
        </span>
      </PageIntro>
      <section className="page-wrap content-section">
        {stories.map((story, index) => (
          <article
            className={`story-row${index % 2 === 1 ? " story-row--reverse" : ""}`}
            key={story.title}
          >
            <img src={story.image.url} alt={story.alt} loading="lazy" />
            <div className="story-row__copy">
              <span className="eyebrow">St. Croix, U.S. Virgin Islands</span>
              <h2>{story.title}</h2>
              {story.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
        ))}
      </section>
      <BookingBanner />
    </SiteLayout>
  );
}
