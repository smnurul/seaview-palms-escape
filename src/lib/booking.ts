export const BEDS24_PROPERTY_ID = "226844";
export const DEFAULT_GUEST_COUNT = 2;
export const MAX_GUEST_COUNT = 4;
export const MINIMUM_STAY_NIGHTS = 5;
export const BEDS24_BOOKING_URL = "https://beds24.com/booking.php";
export const BEDS24_GUEST_RESERVATION_URL = "https://my-booking.info";

function parseDate(value: string): Date {
  return new Date(`${value}T00:00:00.000Z`);
}

function formatDate(value: Date): string {
  return value.toISOString().slice(0, 10);
}

export function minimumCheckoutDate(checkIn: string): string {
  const date = parseDate(checkIn);
  date.setUTCDate(date.getUTCDate() + MINIMUM_STAY_NIGHTS);
  return formatDate(date);
}

export function checkoutDateForMinimumStay(checkIn: string, checkOut: string): string {
  if (!checkIn || !checkOut) return checkOut;
  return checkOut < minimumCheckoutDate(checkIn) ? minimumCheckoutDate(checkIn) : checkOut;
}

export function normalizeGuestCount(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_GUEST_COUNT;
  return Math.max(1, Math.min(MAX_GUEST_COUNT, Math.floor(value)));
}

export function createBeds24BookingUrl(
  checkIn: string,
  checkOut: string,
  guestCount: number,
): string {
  const normalizedCheckout = checkoutDateForMinimumStay(checkIn, checkOut);
  const nights = Math.max(
    MINIMUM_STAY_NIGHTS,
    Math.round(
      (parseDate(normalizedCheckout).getTime() - parseDate(checkIn).getTime()) / 86_400_000,
    ),
  );
  const url = new URL(BEDS24_BOOKING_URL);
  url.searchParams.set("propid", BEDS24_PROPERTY_ID);
  url.searchParams.set("numdisplayed", "2");
  url.searchParams.set("checkin", checkIn);
  url.searchParams.set("checkout", normalizedCheckout);
  url.searchParams.set("numnight", String(nights));
  url.searchParams.set("numadult", String(normalizeGuestCount(guestCount)));
  return url.toString();
}
