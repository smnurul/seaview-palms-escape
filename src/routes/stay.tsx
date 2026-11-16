import { createFileRoute, Link } from "@tanstack/react-router";

import { BookingCalendar, BookingSearch, PageIntro, SiteLayout } from "@/components/seaview-site";

export const Route = createFileRoute("/stay")({
  head: () => ({
    meta: [
      { title: "Book Your Stay | Seaview Palms, St. Croix" },
      {
        name: "description",
        content:
          "Check dates and book a five-night-or-longer stay at Seaview Palms, a private pool villa on St. Croix.",
      },
      { property: "og:title", content: "Book Your Stay | Seaview Palms, St. Croix" },
      {
        property: "og:description",
        content:
          "Check dates and book a five-night-or-longer stay at Seaview Palms, a private pool villa on St. Croix.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StayPage,
});

function StayPage() {
  return (
    <SiteLayout>
      <div className="booking-page">
        <PageIntro eyebrow="Your island escape" title="Book Your Stay">
          <span>Find your perfect dates at Seaview Palms.</span>
        </PageIntro>
        <section className="booking-panel">
          <h2>Check dates and rates</h2>
          <p>Plan for at least five nights. Up to four guests.</p>
          <BookingSearch />
        </section>
        <section className="booking-calendar-section" id="availability">
          <div className="section-heading">
            <span className="eyebrow">Live availability</span>
            <h2>Find the right dates.</h2>
            <p>Choose an available arrival date in the Beds24 calendar to continue booking.</p>
          </div>
          <BookingCalendar />
        </section>
        <section className="cancellation-note">
          <h2>Before you book</h2>
          <p>
            Full payment is due at the time of booking to confirm your reservation. Cancellations
            made at least 60 days before check-in are eligible for a full refund. Cancellations made
            less than 60 days before check-in are nonrefundable. Eligible cancellation requests
            must be received by 11:59 p.m. Eastern Time (ET) on the last eligible day. Please
            review our{" "}
            <Link to="/guest-policies">Guest Policies</Link> before completing your reservation.
            Travel insurance is recommended.
          </p>
        </section>
      </div>
    </SiteLayout>
  );
}
