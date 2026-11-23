import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Instagram, Mail, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  BEDS24_GUEST_RESERVATION_URL,
  createBeds24BookingUrl,
  DEFAULT_GUEST_COUNT,
  MAX_GUEST_COUNT,
  minimumCheckoutDate,
} from "@/lib/booking";
import bayImage from "@/assets/Jack and Isaac Bay_1828.webp.asset.json";
import logo from "@/assets/Seaview_Palms_Circular_Transparent_Logo.webp.asset.json";

const navigation = [
  { label: "Book Your Stay", to: "/stay" },
  { label: "The Villa", to: "/villa" },
  { label: "Photo Gallery", to: "/gallery" },
  { label: "Discover St. Croix", to: "/discover-st-croix" },
  { label: "Guest Policies", to: "/guest-policies" },
];

type Beds24WidgetOptions = {
  widgettype: "AvailabilityCalendar";
  widgetType: "AvailabilityCalendar";
  propid: string;
  backgroundColor: string;
  borderColor: string;
  boxShadow: boolean;
  defaultNumNight: string;
  numMonth: string;
  widgetLang: string;
  width: string;
  formAction: string;
  availableColor: string;
  availableBackgroundColor: string;
  pastColor: string;
  pastBackgroundColor: string;
  unavailableColor: string;
  unavailableBackgroundColor: string;
  requestColor: string;
  requestBackgroundColor: string;
};

type Beds24JQuery = ((selector: string) => {
  bookWidget?: (options: Beds24WidgetOptions) => void;
}) & { fn?: { bookWidget?: unknown } };

declare global {
  interface Window {
    jQuery?: Beds24JQuery;
  }
}

function loadExternalScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("The booking calendar could not be loaded."));
    document.head.append(script);
  });
}

let beds24WidgetReady: Promise<void> | undefined;

function loadBeds24Widget(): Promise<void> {
  if (!beds24WidgetReady) {
    beds24WidgetReady = (async () => {
      if (!window.jQuery) await loadExternalScript("https://code.jquery.com/jquery-3.7.1.min.js");
      if (!window.jQuery?.fn?.bookWidget)
        await loadExternalScript("https://media.xmlcal.com/widget/1.00/js/bookWidget.min.js");
    })().catch((error: unknown) => {
      beds24WidgetReady = undefined;
      throw error;
    });
  }
  return beds24WidgetReady;
}

export function SiteHeader({
  overlay = false,
  stickyHome = false,
}: {
  overlay?: boolean;
  stickyHome?: boolean;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);

  useEffect(() => {
    if (!stickyHome) return;

    const handleScroll = () => setHeaderScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [stickyHome]);

  return (
    <>
      <header
        className={`site-header${overlay ? " site-header--overlay" : ""}${
          stickyHome ? " site-header--home-sticky" : ""
        }${headerScrolled ? " site-header--scrolled" : ""}`}
      >
        <div className="site-header__inner">
          <Link to="/" className="site-header__logo" aria-label="Seaview Palms home">
            <img src={logo.url} alt="Seaview Palms at Villa Madeleine" />
          </Link>
          <nav className="site-header__links" aria-label="Main navigation">
            <Link to="/discover-st-croix">Discover St. Croix</Link>
            <Link to="/stay">Book Your Stay</Link>
            <a href={BEDS24_GUEST_RESERVATION_URL} target="_blank" rel="noreferrer">
              My Reservation
            </a>
          </nav>
          <Button
            variant="ghost"
            size="icon"
            className="site-menu-trigger"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu />
          </Button>
        </div>
      </header>
      {menuOpen && (
        <div className="site-menu" role="dialog" aria-modal="true" aria-label="Site menu">
          <div className="site-menu__image" style={{ backgroundImage: `url("${bayImage.url}")` }} />
          <div className="site-menu__veil" />
          <div className="site-menu__top">
            <Link to="/" onClick={() => setMenuOpen(false)} aria-label="Seaview Palms home">
              <img src={logo.url} alt="Seaview Palms" />
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="site-menu__close"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              <X />
            </Button>
          </div>
          <nav className="site-menu__nav" aria-label="All pages">
            {navigation.map((item) => (
              <Link key={item.label} to={item.to} onClick={() => setMenuOpen(false)}>
                {item.label}
                <ArrowRight aria-hidden="true" />
              </Link>
            ))}
            <Link to="/" hash="reviews" onClick={() => setMenuOpen(false)}>
              Reviews
              <ArrowRight aria-hidden="true" />
            </Link>
            <a href="/villa#amenities" onClick={() => setMenuOpen(false)}>
              Amenities
              <ArrowRight aria-hidden="true" />
            </a>
            <a href="/stay#availability" onClick={() => setMenuOpen(false)}>
              Book Now
              <ArrowRight aria-hidden="true" />
            </a>
            <a href={BEDS24_GUEST_RESERVATION_URL} target="_blank" rel="noreferrer">
              My Reservation
              <ArrowRight aria-hidden="true" />
            </a>
          </nav>
          <p className="site-menu__caption">Villa Madeleine · St. Croix, U.S. Virgin Islands</p>
        </div>
      )}
    </>
  );
}

export function SiteFooter({ homePage = false }: { homePage?: boolean }) {
  return (
    <footer className={`site-footer${homePage ? " site-footer--home" : ""}`}>
      <div className="site-footer__main">
        <Link to="/" className="site-footer__brand" aria-label="Seaview Palms home">
          <img src={logo.url} alt="Seaview Palms at Villa Madeleine" />
        </Link>
        <div className="site-footer__column">
          <h2>Helpful Links</h2>
          <Link to="/stay">Book Your Stay</Link>
          <Link to="/villa">The Villa</Link>
          <Link to="/discover-st-croix">Discover St. Croix</Link>
          <Link to="/guest-policies">Guest Policies</Link>
        </div>
        <div className="site-footer__column site-footer__contact">
          <h2>Contact Us</h2>
          <a href="mailto:info@seaviewpalms.com">
            <Mail aria-hidden="true" />
            info@seaviewpalms.com
          </a>
          <h2 className="site-footer__follow-title">Follow Us</h2>
          <a href="https://www.instagram.com/seaviewpalms.stx/" target="_blank" rel="noreferrer">
            <Instagram aria-hidden="true" />
            @seaviewpalms.stx
          </a>
        </div>
      </div>
      <div className={`site-footer__legal${homePage ? " site-footer__legal--home" : ""}`}>
        <div className="site-footer__copyright">
          {homePage
            ? "© 2026 Cool Digz, LLC. All Rights Reserved."
            : "© 2026 CoolDigz, LLC. All rights reserved."}
        </div>
        {homePage && (
          <div className="site-footer__attribution">
            Icons by{" "}
            <a href="https://icons8.com" target="_blank" rel="noreferrer">
              Icons8
            </a>
          </div>
        )}
      </div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}

export function BookingSearch({ compact = false }: { compact?: boolean }) {
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60_000)
    .toISOString()
    .slice(0, 10);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(String(DEFAULT_GUEST_COUNT));
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!checkIn || !checkOut) {
      setError("Choose your arrival and departure dates to continue.");
      return;
    }
    if (checkOut < minimumCheckoutDate(checkIn)) {
      setError("Seaview Palms has a five-night minimum. Your departure date has been adjusted.");
      const normalized = minimumCheckoutDate(checkIn);
      setCheckOut(normalized);
      return;
    }
    setError("");
    window.location.assign(createBeds24BookingUrl(checkIn, checkOut, Number(guests)));
  }

  return (
    <form
      className={`booking-search${compact ? " booking-search--compact" : ""}`}
      onSubmit={handleSubmit}
    >
      <div className="booking-search__field">
        <Label htmlFor={compact ? "arrival-compact" : "arrival"}>Check-in</Label>
        <Input
          id={compact ? "arrival-compact" : "arrival"}
          type="date"
          min={localToday}
          required
          value={checkIn}
          onChange={(event) => {
            setCheckIn(event.target.value);
            setCheckOut((current) =>
              current && event.target.value && current < minimumCheckoutDate(event.target.value)
                ? minimumCheckoutDate(event.target.value)
                : current,
            );
            setError("");
          }}
        />
      </div>
      <div className="booking-search__field">
        <Label htmlFor={compact ? "departure-compact" : "departure"}>Check-out</Label>
        <Input
          id={compact ? "departure-compact" : "departure"}
          type="date"
          min={checkIn ? minimumCheckoutDate(checkIn) : undefined}
          required
          value={checkOut}
          onChange={(event) => {
            setCheckOut(event.target.value);
            setError("");
          }}
        />
      </div>
      <div className="booking-search__field booking-search__field--guests">
        <Label htmlFor={compact ? "guests-compact" : "guests"}>Guests</Label>
        <select
          id={compact ? "guests-compact" : "guests"}
          value={guests}
          onChange={(event) => setGuests(event.target.value)}
        >
          {Array.from({ length: MAX_GUEST_COUNT }, (_, index) => index + 1).map((count) => (
            <option key={count} value={count}>
              {count} {count === 1 ? "guest" : "guests"}
            </option>
          ))}
        </select>
      </div>
      <Button className="booking-search__submit" type="submit">
        <CalendarDays aria-hidden="true" /> Check Availability &amp; Rates
      </Button>
      {error && (
        <p className="booking-search__message" role="status">
          {error}
        </p>
      )}
    </form>
  );
}

export function BookingBanner({ homePage = false }: { homePage?: boolean }) {
  return (
    <section className={`booking-banner${homePage ? " booking-banner--home" : ""}`}>
      <div className="booking-banner__copy">
        <span className="eyebrow">A better way to stay</span>
        <h2>Book Direct &amp; Save</h2>
        <p>Best price guaranteed, with no third-party booking fees.</p>
      </div>
      <Button asChild variant="outline" className="booking-banner__button">
        <Link to="/stay">
          Book Your Stay
          <ArrowRight aria-hidden="true" />
        </Link>
      </Button>
    </section>
  );
}

export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-intro">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-heading">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

export function BookingCalendar() {
  const [calendarError, setCalendarError] = useState("");

  useEffect(() => {
    let active = true;

    void loadBeds24Widget()
      .then(() => {
        const widget = window.jQuery?.("#seaview-beds24-calendar");
        if (!widget?.bookWidget) throw new Error("The booking calendar could not be initialized.");

        const styles = getComputedStyle(document.documentElement);
        const token = (name: string) => styles.getPropertyValue(name).trim();
        widget.bookWidget({
          widgettype: "AvailabilityCalendar",
          widgetType: "AvailabilityCalendar",
          propid: "226844",
          backgroundColor: token("--warm-white"),
          borderColor: token("--border"),
          boxShadow: false,
          defaultNumNight: "5",
          numMonth: "2",
          widgetLang: "en",
          width: "100%",
          formAction: "https://beds24.com/booking.php",
          availableColor: token("--charcoal"),
          availableBackgroundColor: token("--sea-glass"),
          pastColor: token("--muted-foreground"),
          pastBackgroundColor: token("--blue-gray"),
          unavailableColor: token("--muted-foreground"),
          unavailableBackgroundColor: token("--blue-gray"),
          requestColor: token("--charcoal"),
          requestBackgroundColor: token("--muted-coral"),
        });
      })
      .catch(() => {
        if (active)
          setCalendarError(
            "The live availability calendar is temporarily unavailable. Please use the date search above to check rates.",
          );
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="booking-calendar">
      <div
        className="beds24-calendar__month"
        id="seaview-beds24-calendar"
        aria-label="Live Seaview Palms availability calendar"
      />
      {calendarError && (
        <p className="booking-calendar__error" role="status">
          {calendarError}
        </p>
      )}
    </div>
  );
}
