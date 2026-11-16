import { describe, expect, it } from "vitest";

import {
  BEDS24_PROPERTY_ID,
  DEFAULT_GUEST_COUNT,
  MAX_GUEST_COUNT,
  MINIMUM_STAY_NIGHTS,
  checkoutDateForMinimumStay,
  createBeds24BookingUrl,
  minimumCheckoutDate,
  normalizeGuestCount,
} from "@/lib/booking";

describe("Seaview Palms booking limits", () => {
  it("defaults to two guests and does not exceed the four-guest limit", () => {
    expect(DEFAULT_GUEST_COUNT).toBe(2);
    expect(MAX_GUEST_COUNT).toBe(4);
    expect(normalizeGuestCount(9)).toBe(4);
    expect(normalizeGuestCount(0)).toBe(1);
  });

  it("enforces the stated five-night minimum", () => {
    expect(MINIMUM_STAY_NIGHTS).toBe(5);
    expect(minimumCheckoutDate("2027-01-10")).toBe("2027-01-15");
    expect(checkoutDateForMinimumStay("2027-01-10", "2027-01-12")).toBe("2027-01-15");
    expect(checkoutDateForMinimumStay("2027-01-10", "2027-01-17")).toBe("2027-01-17");
  });

  it("opens the existing Beds24 property with the selected dates and guest count", () => {
    const url = new URL(createBeds24BookingUrl("2027-01-10", "2027-01-15", 3));
    expect(url.origin).toBe("https://beds24.com");
    expect(url.searchParams.get("propid")).toBe(BEDS24_PROPERTY_ID);
    expect(url.searchParams.get("checkin")).toBe("2027-01-10");
    expect(url.searchParams.get("checkout")).toBe("2027-01-15");
    expect(url.searchParams.get("numadult")).toBe("3");
  });
});
