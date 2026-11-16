import { createFileRoute } from "@tanstack/react-router";
import {
  Baby,
  Ban,
  Clock3,
  CreditCard,
  Dog,
  DoorOpen,
  Cigarette,
  Trash2,
  UsersRound,
  VolumeX,
} from "lucide-react";

import { BookingBanner, PageIntro, SiteLayout } from "@/components/seaview-site";

const policies = [
  {
    icon: UsersRound,
    title: "Occupancy",
    text: "A maximum of four overnight guests may stay at the villa. Parties, gatherings, events, and large groups are not permitted.",
  },
  { icon: Baby, title: "Children", text: "Children ages 12 and older are welcome." },
  {
    icon: Cigarette,
    title: "Smoke-free property",
    text: "Smoking is not allowed inside the villa or in the outdoor living areas.",
  },
  {
    icon: VolumeX,
    title: "Quiet hours",
    text: "Quiet hours are observed from 11:00 p.m. to 8:00 a.m.",
  },
  {
    icon: Dog,
    title: "Animals",
    text: "Pets are not permitted. Qualifying service animals are accommodated in accordance with applicable law.",
  },
  {
    icon: Clock3,
    title: "Check-in & checkout",
    text: "Check-in is at 3:00 p.m.; checkout is at 11:00 a.m. Early check-in or late checkout may be available upon request, subject to availability and additional fees.",
  },
  {
    icon: Trash2,
    title: "Before you leave",
    text: "Please dispose of trash in the designated trash bins before checkout.",
  },
  {
    icon: CreditCard,
    title: "Payment",
    text: "Full payment is required at the time of booking to confirm your reservation. Cancellations and refunds are subject to the cancellation policy below.",
  },
  {
    icon: DoorOpen,
    title: "Your reservation",
    text: "Please review all guest and cancellation policies before completing a reservation.",
  },
  {
    icon: Ban,
    title: "Be a considerate neighbor",
    text: "The home is in a private community. Please respect the home, its surroundings, and nearby residents throughout your stay.",
  },
];

export const Route = createFileRoute("/guest-policies")({
  head: () => ({
    meta: [
      { title: "Guest Policies | Seaview Palms, St. Croix" },
      {
        name: "description",
        content:
          "Review occupancy, age, smoking, quiet hours, check-in, payment, and cancellation policies for Seaview Palms.",
      },
      { property: "og:title", content: "Guest Policies | Seaview Palms, St. Croix" },
      {
        property: "og:description",
        content:
          "Review occupancy, age, smoking, quiet hours, check-in, payment, and cancellation policies for Seaview Palms.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GuestPoliciesPage,
});

function GuestPoliciesPage() {
  return (
    <SiteLayout>
      <PageIntro eyebrow="A comfortable stay for everyone" title="Guest Policies">
        <span>A few helpful details before your visit to Seaview Palms.</span>
      </PageIntro>
      <section className="policy-grid page-wrap">
        {policies.map(({ icon: Icon, title, text }) => (
          <article className="policy-item" key={title}>
            <span className="policy-item__icon">
              <Icon aria-hidden="true" />
            </span>
            <div>
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
          </article>
        ))}
      </section>
      <section className="cancellation-note page-wrap">
        <h2>Cancellation Policy</h2>
        <p>
          Cancellations made at least 60 days before check-in are eligible for a full refund.
          Cancellations made less than 60 days before check-in are nonrefundable. Eligible
          cancellation requests must be received by 11:59 p.m. Eastern Time on the last eligible
          day. We recommend purchasing travel insurance for your trip.
        </p>
      </section>
      <BookingBanner />
    </SiteLayout>
  );
}
