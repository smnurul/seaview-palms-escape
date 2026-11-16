import { createFileRoute } from "@tanstack/react-router";

import { BookingBanner, PageIntro, SiteLayout } from "@/components/seaview-site";
import image05 from "@/assets/5-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-5.webp.asset.json";
import image06 from "@/assets/6-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-6.webp.asset.json";
import image08 from "@/assets/8-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-8.webp.asset.json";
import image10 from "@/assets/10-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-10.webp.asset.json";
import image16 from "@/assets/16-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-16.webp.asset.json";
import image17 from "@/assets/17-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-17.webp.asset.json";
import image20 from "@/assets/20-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-20.webp.asset.json";
import image23 from "@/assets/23-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-23.webp.asset.json";
import image25 from "@/assets/25-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-25.webp.asset.json";
import image26 from "@/assets/26-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-26.webp.asset.json";
import image28 from "@/assets/28-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-28.webp.asset.json";
import image31 from "@/assets/31-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-31.webp.asset.json";
import image33 from "@/assets/33-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-33.webp.asset.json";
import image35 from "@/assets/35-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-35.webp.asset.json";
import image36 from "@/assets/36-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-36.webp.asset.json";
import image39 from "@/assets/39-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-39.webp.asset.json";
import image40 from "@/assets/40-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-40.webp.asset.json";
import image41 from "@/assets/41-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-41.webp.asset.json";
import image44 from "@/assets/44-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-44.webp.asset.json";
import image47 from "@/assets/47-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-47.webp.asset.json";
import image48 from "@/assets/48-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-48.webp.asset.json";

const gallery = [
  [image36.url, "The private pool and terrace"],
  [image05.url, "An aerial view over Villa Madeleine"],
  [image06.url, "The Villa Madeleine community from above"],
  [image08.url, "Villa Madeleine nestled among tropical gardens"],
  [image10.url, "A lush garden path through the community"],
  [image16.url, "Villa Madeleine gardens and walkways"],
  [image17.url, "Welcoming villa entrance"],
  [image20.url, "Bright private en-suite bathroom"],
  [image23.url, "King bedroom suite"],
  [image25.url, "The poolside king suite"],
  [image26.url, "Four-poster king bedroom"],
  [image28.url, "Spacious bedroom with garden views"],
  [image31.url, "Fresh, bright bathroom"],
  [image33.url, "Outdoor poolside dining"],
  [image35.url, "A sunlit private pool"],
  [image39.url, "The fully equipped kitchen"],
  [image40.url, "Living and dining area"],
  [image41.url, "A bright and spacious great room"],
  [image44.url, "Open-plan living space"],
  [image47.url, "Laundry conveniently located in a suite"],
  [image48.url, "Tropical community entrance"],
];

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Photo Gallery | Seaview Palms, St. Croix" },
      {
        name: "description",
        content:
          "Browse the private pool, two king suites, garden setting, and living spaces at Seaview Palms on St. Croix.",
      },
      { property: "og:title", content: "Photo Gallery | Seaview Palms, St. Croix" },
      {
        property: "og:description",
        content:
          "Browse the private pool, two king suites, garden setting, and living spaces at Seaview Palms on St. Croix.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <SiteLayout>
      <PageIntro eyebrow="Take a look around" title="Photo Gallery">
        <span>A closer look at Seaview Palms, Villa Madeleine, and your St. Croix stay.</span>
      </PageIntro>
      <section className="gallery-grid page-wrap" aria-label="Seaview Palms photo gallery">
        {gallery.map(([src, alt]) => (
          <figure key={src}>
            <img src={src} alt={alt} loading="lazy" />
            <figcaption>{alt}</figcaption>
          </figure>
        ))}
      </section>
      <BookingBanner />
    </SiteLayout>
  );
}
