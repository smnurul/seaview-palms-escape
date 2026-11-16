import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AirVent,
  Bath,
  BedDouble,
  Coffee,
  CookingPot,
  Gamepad2,
  MapPin,
  ParkingSquare,
  Speaker,
  Tv,
  Waves,
  Wifi,
  WashingMachine,
  Utensils,
  Flame,
  Armchair,
} from "lucide-react";

import { BookingBanner, PageIntro, SiteLayout } from "@/components/seaview-site";
import introImage from "@/assets/8-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-8.webp.asset.json";
import bedroomOne from "@/assets/23-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-23.webp.asset.json";
import bathOne from "@/assets/20-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-20.webp.asset.json";
import bedroomTwo from "@/assets/26-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-26.webp.asset.json";
import bathTwo from "@/assets/31-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-31.webp.asset.json";
import livingImage from "@/assets/41-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-41.webp.asset.json";
import kitchenImage from "@/assets/39-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-39.webp.asset.json";
import diningImage from "@/assets/33-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-33.webp.asset.json";
import poolImage from "@/assets/35-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-35.webp.asset.json";

const amenities = [
  { icon: Waves, label: "Private Pool" },
  { icon: BedDouble, label: "Two King Suites" },
  { icon: Bath, label: "Two En-Suite Bathrooms" },
  { icon: CookingPot, label: "Fully Equipped Kitchen" },
  { icon: AirVent, label: "Air Conditioning" },
  { icon: Wifi, label: "Wi-Fi" },
  { icon: Utensils, label: "Outdoor Dining" },
  { icon: Flame, label: "Gas Grill" },
  { icon: WashingMachine, label: "Washer & Dryer" },
  { icon: ParkingSquare, label: "Free Parking" },
  { icon: Gamepad2, label: "Tennis & Pickleball" },
  { icon: Armchair, label: "Beach Chairs & Cooler" },
  { icon: Tv, label: "Smart TVs with Streaming" },
  { icon: Speaker, label: "Sonos Wireless Speakers" },
  { icon: Coffee, label: "Coffee Maker" },
];

export const Route = createFileRoute("/villa")({
  head: () => ({
    meta: [
      { title: "The Villa | Seaview Palms at Villa Madeleine" },
      {
        name: "description",
        content:
          "Explore the private pool, two king suites, open living spaces, and thoughtful amenities at Seaview Palms on St. Croix.",
      },
      { property: "og:title", content: "The Villa | Seaview Palms at Villa Madeleine" },
      {
        property: "og:description",
        content:
          "Explore the private pool, two king suites, open living spaces, and thoughtful amenities at Seaview Palms on St. Croix.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VillaPage,
});

function VillaPage() {
  return (
    <SiteLayout>
      <PageIntro eyebrow="Welcome to Villa Madeleine" title="The Villa">
        <span>
          Seaview Palms at Villa Madeleine is a thoughtfully curated East End retreat designed for
          travelers seeking comfort, privacy, and a relaxing island experience on St. Croix.
        </span>
      </PageIntro>
      <section className="story-row page-wrap content-section">
        <img
          src={introImage.url}
          alt="Seaview Palms at Villa Madeleine surrounded by tropical gardens"
        />
        <div className="story-row__copy">
          <span className="eyebrow">Designed for four guests</span>
          <h2>Two suites. Equal comfort.</h2>
          <p>
            Traveling together doesn’t have to mean deciding who gets the better bedroom. Seaview
            Palms comfortably accommodates up to four guests with two spacious king bedroom suites,
            each featuring a private en-suite bathroom. One suite is located just off the great
            room, while the second enjoys its own private entrance from the pool deck, providing
            additional privacy for couples, families, or friends traveling together.
          </p>
        </div>
      </section>
      <section className="content-section">
        <div className="page-wrap">
          <div className="section-heading">
            <span className="eyebrow">Sleep well</span>
            <h2>Two peaceful king suites</h2>
          </div>
          <div className="suite-pairs">
            <div>
              <img src={bedroomOne.url} alt="First king suite with a private en-suite bathroom" />
              <img src={bathOne.url} alt="Bathroom adjoining the first suite" />
            </div>
            <div>
              <img src={bedroomTwo.url} alt="Second king suite with four-poster bed" />
              <img src={bathTwo.url} alt="Bright second en-suite bathroom" />
            </div>
          </div>
        </div>
      </section>
      <section className="story-row story-row--reverse page-wrap content-section">
        <img
          src={livingImage.url}
          alt="Open great room with French doors and comfortable seating"
        />
        <div className="story-row__copy">
          <span className="eyebrow">Comfortable living</span>
          <h2>Make yourself at home.</h2>
          <p>
            Some days on St. Croix are best spent close to home. Open the French doors, let in the
            Caribbean breeze, linger over breakfast, or settle in after a day exploring the island.
            Sometimes the best part of vacation is simply having nowhere you need to be.
          </p>
        </div>
      </section>
      <section className="content-section">
        <div className="page-wrap">
          <div className="section-heading">
            <span className="eyebrow">Made for staying in</span>
            <h2>Good food, slow evenings.</h2>
            <p>
              After a day exploring St. Croix, sometimes dinner by the pool sounds better than
              another night out. The fully equipped kitchen makes it easy to prepare everything from
              a quick breakfast before heading to the beach to a leisurely dinner at home. Fire up
              the grill, pour a drink, and enjoy dinner outside by the pool. As the sun goes down,
              settle in for an evening under the Caribbean stars.
            </p>
          </div>
          <div className="villa-dining-grid">
            <img src={kitchenImage.url} alt="Fully equipped, bright villa kitchen" />
            <img src={diningImage.url} alt="Outdoor dining beside the private pool" />
          </div>
        </div>
      </section>
      <section className="story-row page-wrap content-section">
        <img src={poolImage.url} alt="Private swimming pool at Seaview Palms" />
        <div className="story-row__copy">
          <span className="eyebrow">Your own private pool</span>
          <h2>Room to slow down.</h2>
          <p>
            One of our favorite things is having a private pool just steps from the main living area
            and both bedroom suites. Start the morning with a swim, spend a quiet afternoon lounging
            by the water, or cool off after a day exploring. With the pool at the heart of the
            villa’s outdoor living space, it’s easy to spend as much time outside as possible. No
            schedules. No crowds. Just your own place to slow down and enjoy island time.
          </p>
        </div>
      </section>
      <section className="amenities" id="amenities">
        <div className="page-wrap">
          <div className="section-heading">
            <span className="eyebrow">Thoughtful comforts</span>
            <h2>Everything You Need to Feel at Home</h2>
          </div>
          <div className="amenity-grid">
            {amenities.map(({ icon: Icon, label }) => (
              <div className="amenity" key={label}>
                <span className="amenity__icon">
                  <Icon aria-hidden="true" />
                </span>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="content-section">
        <div className="location page-wrap">
          <div>
            <div className="section-heading">
              <span className="eyebrow">St. Croix’s East End</span>
              <h2>Discover the island from here.</h2>
              <p>
                Located within the private Villa Madeleine community on St. Croix’s East End,
                Seaview Palms puts you close to beautiful beaches, snorkeling, golf, local
                restaurants, and the island’s many outdoor adventures. Historic Christiansted, with
                its waterfront dining, shops, and Danish colonial architecture, is just a short
                drive away.
              </p>
            </div>
            <Link className="text-link-button text-link-button--solid" to="/stay">
              Book Your Stay <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="location__map">
            <iframe
              title="Map of Villa Madeleine and Christiansted on St. Croix"
              loading="lazy"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-64.75%2C17.70%2C-64.54%2C17.80&amp;layer=mapnik"
            />
            <div className="location__marker location__marker--christiansted">
              <MapPin aria-hidden="true" />
              <span>Christiansted</span>
            </div>
            <div className="location__marker location__marker--villa">
              <MapPin aria-hidden="true" />
              <span>Villa Madeleine</span>
            </div>
          </div>
        </div>
      </section>
      <BookingBanner />
    </SiteLayout>
  );
}
