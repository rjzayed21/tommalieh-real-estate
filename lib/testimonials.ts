import type { Testimonial } from "@/components/TestimonialCarousel";

/**
 * REAL client reviews only. The earlier placeholder testimonials were removed
 * on 2026-12-14 (FTC Consumer Review Rule + Illinois RPC 7.1).
 *
 * Before adding one:
 *  - it must be a genuine review (Google, Avvo, email) quoted word for word,
 *  - get the client's permission to republish it,
 *  - fill in `source` (e.g. "Google, Nov 2026"),
 *  - don't add only the 5-star ones while implying they're representative.
 *
 * While this list is empty, the home-page reviews section, the "Reviews" nav
 * link and /reviews (which redirects to /our-firm) stay hidden.
 */
export const TESTIMONIALS: Testimonial[] = [];

export const TESTIMONIAL_DISCLAIMER =
  "Client reviews reflect individual experiences. Every matter is different, and past results do not guarantee a similar outcome.";
