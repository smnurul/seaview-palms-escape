import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";

import { BookingBanner, PageIntro, SiteLayout } from "@/components/seaview-site";
import { Button } from "@/components/ui/button";
import eastEndImage from "@/assets/Jack and Isaac Bay_1828.webp.asset.json";
import christianstedImage from "@/assets/iStock-485796748 (Downtown Christiansted Walkway Stock Photo).webp.asset.json";
import harborImage from "@/assets/Christiansted Harbor_0424.webp.asset.json";
import frederikstedImage from "@/assets/Saint_Croix_2012_Wade_7.webp.asset.json";
import localImage from "@/assets/Local Roosters at Christiansted Waterfront_6214.webp.asset.json";
import aerialImage from "@/assets/st-croix-aerial-view.webp.asset.json";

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
    guideHeading: "Our East End Favorites",
    guideSections: [
      {
        title: "Scenic Drives & Island Views",
        text: "Follow the winding coastal roads of the East End, taking in sweeping Caribbean views and the island’s distinctive landscape. Visit Point Udall, the easternmost point under U.S. jurisdiction and home to the Millennium Monument. It is a particularly beautiful spot to watch the sunrise.",
      },
      {
        title: "Beaches & Hiking",
        text: "Teague Bay Beach, known locally as Reef Beach, is just across from Villa Madeleine and is a lovely spot for a quiet beach walk. For a little more adventure, hike to Jack & Isaac Bay, where secluded beaches reward the journey. Bring plenty of water, pack a picnic and take time to enjoy the scenery along the way.",
      },
      {
        title: "Dining & Drinks",
        text: "An East End favorite since 1983, Duggan’s Reef combines waterfront dining with plenty of island character. Ollie’s at The Reef is a convenient stop for coffee, breakfast, sandwiches or a few grocery essentials. For a relaxed lunch or casual dinner, Cheeseburgers in Paradise offers an open-air setting and laid-back island atmosphere.",
      },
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
    guideHeading: "Our Christiansted Favorites",
    guideSections: [
      {
        title: "History, Art & Shopping",
        text: "Wander through Christiansted’s historic streets and discover its distinctive Danish colonial architecture, colorful buildings, art galleries and locally owned shops. Take time to browse island-made jewelry, artwork and locally crafted goods.",
      },
      {
        title: "Along the Waterfront",
        text: "The Christiansted Boardwalk is a wonderful place for a leisurely stroll, with views of the harbor and boats coming and going throughout the day. Take the short water taxi ride to Protestant Cay for an afternoon at the beach or a drink at the Beach Bar. For a different perspective of Christiansted, enjoy a harbor or sunset cruise with Tropical Tiki Tours.",
      },
      {
        title: "Dining & Drinks",
        text: "Start your morning at Toast Diner, where the rum cake French toast is one of our favorites. For casual waterfront dining, stop at Shupe’s on the Boardwalk or enjoy brick oven pizza at The Mill Boardwalk Bar & Brick Oven Pizza. For a special evening, Estera offers a creative seasonal menu, handcrafted cocktails and an open kitchen, while Savant’s intimate tropical courtyard provides a beautiful setting for a candlelit dinner.",
      },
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
    guideHeading: "Our Favorite Water Experiences",
    guideSections: [
      {
        title: "Buck Island Excursions",
        text: "A trip to Buck Island Reef National Monument is one experience we recommend to every first-time visitor. Snorkel the underwater trail, enjoy the beautiful white-sand beach and discover the island’s natural beauty. Big Beard’s Adventure Tours offers half-day and full-day excursions departing from Christiansted. We recommend booking in advance, particularly during peak travel season.",
      },
      {
        title: "Private Sailing",
        text: "Chartering a sailboat is a wonderful way to experience St. Croix at your own pace. Caribbean Sea Adventures offers private sailing experiences, including full-day and sunset sails departing from Christiansted.",
      },
      {
        title: "Snorkeling & Diving",
        text: "From colorful coral reefs and tropical marine life to dramatic underwater walls and shipwrecks, St. Croix offers exceptional opportunities to explore beneath the surface. Whether you’re interested in trying scuba diving for the first time or are an experienced diver, two highly rated local dive operators are Blue Salt Divers and St. Croix Ultimate Blue Water Adventures.",
      },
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
    guideHeading: "Our West End Favorites",
    guideSections: [
      {
        title: "History & Culture",
        text: "Known as Freedom City, Frederiksted holds a special place in St. Croix’s history. Visit Fort Frederik to learn about the island’s emancipation history, then wander through the colorful streets, admire the historic architecture and enjoy a stroll along the waterfront.",
      },
      {
        title: "Local Art & Shopping",
        text: "Explore the Caribbean Museum Center for the Arts, which showcases local and Caribbean artists. For something uniquely St. Croix, visit Crucian Clayworks, known for its handcrafted pottery and ceramics.",
      },
      {
        title: "Beaches & Sunsets",
        text: "Rainbow Beach is one of our favorite places to spend an afternoon on the West End. Rent beach chairs and an umbrella, enjoy lunch or a drink at Rhythms at Rainbow Beach, and settle into the island’s laid-back rhythm. Stay a little longer to enjoy a spectacular Caribbean sunset. For a different beach experience, visit Sandy Point National Wildlife Refuge, known for its expansive white-sand beach, turquoise waters and protected sea turtle nesting habitat. Public access is limited to weekends outside of turtle nesting season, so check current opening dates and hours before visiting.",
      },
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
    guideHeading: "A Taste of Island Life",
    guideSections: [
      {
        title: "Locally Crafted Spirits",
        text: "Visit Sion Farm Distillery, home of Mutiny Island Vodka, crafted on St. Croix using breadfruit. Stop in for a cocktail and discover what makes this locally produced spirit so distinctive. One of our favorites is the Island Mule, made with Mutiny Island Vodka, lime and ginger beer. On the West End, Prosperity Farm Distillery offers a farm-to-bottle experience, crafting small-batch spirits from locally grown sugarcane, fruits and botanicals. Explore the working farm on a guided tour or sample handcrafted spirits in the historic farmhouse tasting room.",
      },
      {
        title: "Farmers’ & Artisans’ Markets",
        text: "Explore the Southgate Corner Farmers Market or the East End Farmers’ & Artisans’ Market at The Hangar. These local markets are a wonderful opportunity to discover locally grown produce, meet island artisans and support small businesses. Market days and hours vary, so check current schedules before visiting.",
      },
      {
        title: "Beyond the Beaches",
        text: "Explore the lush tropical surroundings of St. George Village Botanical Garden, where the island’s natural beauty and history come together. For a uniquely St. Croix experience, head into the rainforest to visit the Domino Club, famous for its beer-drinking pigs.",
      },
    ],
  },
];

const travelInformation = [
  {
    title: "Getting to St. Croix",
    text: "St. Croix is served by Henry E. Rohlsen Airport (STX), with nonstop flights from select U.S. cities and connecting flights through the Caribbean. Airlines serving the island include American, Delta, JetBlue, United and Cape Air. Flight routes and schedule vary seasonally.",
  },
  {
    title: "Getting Around the Island",
    text: "We recommend renting a car to experience St. Croix at your own pace. Centerline Car Rentals is our preferred local car rental company, with convenient airport service. We recommend reserving your vehicle in advance, particularly during peak travel season. Remember, we drive on the left in the U.S. Virgin Islands.",
  },
  {
    title: "Travel Essentials",
    text: "As St. Croix is part of the U.S. Virgin Islands, if you are a U.S. citizen traveling from the United States, you do not need a passport, provided your itinerary does not include stops in a foreign country. English is the official language, the U.S. dollar is the official currency, and standard U.S. electrical outlets are used throughout the island.",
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
      <div className="page-wrap discover-booking">
        <Button asChild size="lg">
          <Link to="/stay">Book Your Stay</Link>
        </Button>
      </div>
      <section className="page-wrap content-section">
        {stories.map((story, index) => (
          <section className="discover-story" key={story.title}>
            <article className={`story-row${index % 2 === 1 ? " story-row--reverse" : ""}`}>
              <img src={story.image.url} alt={story.alt} loading="lazy" />
              <div className="story-row__copy">
                <span className="eyebrow">St. Croix, U.S. Virgin Islands</span>
                <h2>{story.title}</h2>
                {story.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
            <div className="discover-guide">
              <h3 className="discover-guide__label">{story.guideHeading}</h3>
              <div className="discover-guide__grid">
                {story.guideSections.map((section) => (
                  <section className="discover-guide__item" key={section.title}>
                    <h4>{section.title}</h4>
                    <p>{section.text}</p>
                  </section>
                ))}
              </div>
            </div>
          </section>
        ))}
      </section>
      <section className="page-wrap discover-planner">
        <div className="discover-planner__intro">
          <div className="discover-planner__copy">
            <h2>Plan Your Island Getaway</h2>
            <p>
              Your St. Croix adventure begins long before you arrive. Whether you&apos;re visiting
              for the first time or returning to a favorite island destination, a little planning
              can help you make the most of your time here.
            </p>
            <p>
              From choosing the right flight to exploring the island at your own pace, we&apos;ve
              gathered a few helpful details to make getting here and settling into island life a
              little easier.
            </p>
          </div>
          <img
            src={aerialImage.url}
            alt="Aerial view of St. Croix’s coastline, harbor, and green hills"
            loading="lazy"
          />
        </div>
        <div className="discover-guide discover-guide--travel">
          <h3 className="discover-guide__label">Helpful Travel Information</h3>
          <div className="discover-guide__grid">
            {travelInformation.map((section) => (
              <section className="discover-guide__item" key={section.title}>
                <h4>{section.title}</h4>
                <p>{section.text}</p>
              </section>
            ))}
          </div>
        </div>
      </section>
      <BookingBanner />
    </SiteLayout>
  );
}
