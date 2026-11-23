import { createFileRoute, Link } from "@tanstack/react-router";
import { BedDouble, CookingPot, Utensils, Waves } from "lucide-react";

import {
  BookingBanner,
  BookingSearch,
  SectionHeading,
  SiteFooter,
  SiteHeader,
} from "@/components/seaview-site";
import heroImage from "@/assets/36-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-36.webp.asset.json";
import logo from "@/assets/Seaview_Palms_Circular_Transparent_Logo.webp.asset.json";
import welcomeImage from "@/assets/8-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-8.webp.asset.json";
import outdoorImage from "@/assets/33-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-33.webp.asset.json";
import livingImage from "@/assets/40-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-40.webp.asset.json";
import bedroomImage from "@/assets/25-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-25.webp.asset.json";
import livingDetailImage from "@/assets/44-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-44.webp.asset.json";
import bedroomDetailImage from "@/assets/28-web-or-mls-CD Home Real Estate Media_Atlanta Georgia_St Croix-28.webp.asset.json";
import bayImage from "@/assets/Jack and Isaac Bay_1828.webp.asset.json";

const reviews = [
  {
    name: "Jamie",
    platform: "Airbnb",
    date: "July 2026",
    rating: "5 / 5",
    quote:
      "The layout is perfect each unit has two separate bungalow-style bedrooms, each with its own private bathroom, making it ideal for couples or families. Having your own private pool is an incredible bonus and made our stay even more relaxing.",
  },
  {
    name: "Kevin G.",
    platform: "Vrbo",
    date: "April 2026",
    rating: "10 / 10",
    quote:
      "The Seaview Palms Villa was AMAZING! My wife and I enjoyed the seclusion and privacy of the villa’s location in the gated community. The lush tropical plants lining the path to the villa were very tranquil.",
  },
  {
    name: "Emily J.",
    platform: "Vrbo",
    date: "January 2026",
    rating: "10 / 10",
    quote:
      "The villa was beautiful! It was so clean and organized. Linden & Jennifer were so communicative. From booking, emailing before we arrived and checking in during our stay, they were fantastic! We will be coming back.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Seaview Palms | A Private Pool Villa on St. Croix" },
      {
        name: "description",
        content:
          "Discover St. Croix. Come home to Seaview Palms, a private two-suite villa with its own pool on the island’s East End.",
      },
      { property: "og:title", content: "Seaview Palms | A Private Pool Villa on St. Croix" },
      {
        property: "og:description",
        content:
          "Discover St. Croix. Come home to Seaview Palms, a private two-suite villa with its own pool on the island’s East End.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <section className="hero" style={{ backgroundImage: `url("${heroImage.url}")` }}>
        <SiteHeader overlay stickyHome />
        <div className="hero__content">
          <img className="hero__mark" src={logo.url} alt="Seaview Palms at Villa Madeleine" />
          <h1>Seaview Palms</h1>
          <p className="hero__tagline">Discover St. Croix. Come home to Seaview Palms.</p>
          <BookingSearch compact />
        </div>
      </section>
      <main>
        <section className="welcome page-wrap">
          <img
            className="welcome__image"
            src={welcomeImage.url}
            alt="Seaview Palms villa amid tropical greenery on St. Croix"
          />
          <div className="welcome__copy">
            <span className="eyebrow">A private East End retreat</span>
            <h2>Find your own island rhythm.</h2>
            <p>
              Seaview Palms at Villa Madeleine is a thoughtfully curated East End retreat where
              comfort, privacy, and the relaxed rhythm of St. Croix come together. Spend your days
              exploring Buck Island National Monument, beautiful beaches, and the historic
              Christiansted waterfront, then return to your own private pool surrounded by lush
              tropical landscaping and refreshing Caribbean trade winds. The perfect place to unwind
              after a day discovering everything the island has to offer.
            </p>
          </div>
        </section>
        <section className="feature-strip page-wrap" aria-label="Villa highlights">
          <div className="feature-strip__item">
            <Waves aria-hidden="true" />
            <span>Private Pool</span>
          </div>
          <div className="feature-strip__item">
            <BedDouble aria-hidden="true" />
            <span>Two King Suites</span>
          </div>
          <div className="feature-strip__item">
            <CookingPot aria-hidden="true" />
            <span>Fully Equipped Kitchen</span>
          </div>
          <div className="feature-strip__item">
            <Utensils aria-hidden="true" />
            <span>Outdoor Living &amp; Dining</span>
          </div>
        </section>
        <BookingBanner homePage />
        <section className="retreat page-wrap">
          <SectionHeading eyebrow="Room to unwind" title="Your Private St. Croix Retreat" />
          <div className="retreat__grid">
            <img
              src={outdoorImage.url}
              alt="Private pool, terrace, and outdoor dining at Seaview Palms"
            />
            <img src={livingImage.url} alt="Bright open-plan living and dining room" />
          </div>
          <p className="retreat__copy">
            Designed for up to four guests, Seaview Palms features two spacious king bedroom suites,
            each with a private en-suite bathroom, a fully equipped kitchen, and bright, open living
            spaces. Step outside to your private outdoor living space, complete with a secluded
            pool, gas grill, outdoor dining, and comfortable lounge seating. Whether you’re enjoying
            a leisurely breakfast by the pool or unwinding after a day exploring St. Croix, Seaview
            Palms offers the comfort and privacy to enjoy the island at your own pace.
          </p>
        </section>
        <section className="photo-strip page-wrap" aria-label="A closer look at the villa">
          <img src={bedroomImage.url} alt="One of the king bedroom suites" />
          <img src={livingDetailImage.url} alt="Comfortable shared living space" />
          <img src={bedroomDetailImage.url} alt="Airy second bedroom suite" />
        </section>
        <section className="discover-band" style={{ backgroundImage: `url("${bayImage.url}")` }}>
          <div className="discover-band__copy">
            <span className="eyebrow">Island time starts here</span>
            <h2>Discover St. Croix</h2>
            <p>
              Quiet coves, rich history, and the unmistakable warmth of island life await just
              beyond your door.
            </p>
            <Link className="text-link-button" to="/discover-st-croix">
              Discover St. Croix <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
        <section className="reviews" id="reviews">
          <div className="page-wrap">
            <SectionHeading eyebrow="Shared with love" title="Kind Words from Our Guests" />
            <div className="reviews__grid">
              {reviews.map((review) => (
                <article className="review-card" key={review.name}>
                  <div className="review-card__rating" aria-label={`${review.rating} guest rating`}>
                    ★★★★★ <span>{review.rating}</span>
                  </div>
                  <blockquote>“{review.quote}”</blockquote>
                  <div className="review-card__byline">
                    <strong>{review.name}</strong>
                    <span>
                      {review.platform} · {review.date}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter homePage />
    </>
  );
}
