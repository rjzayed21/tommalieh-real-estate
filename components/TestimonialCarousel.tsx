"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

export type Testimonial = {
  name: string;
  location: string;
  rating: number;
  quote: string;
  /** Where and when the review was posted, e.g. "Google, Nov 2026". Required. */
  source: string;
};

export default function TestimonialCarousel({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const [index, setIndex] = useState(0);

  if (!testimonials.length) return null;

  const current = testimonials[index];

  function prev() {
    setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  }

  function next() {
    setIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));
  }

  return (
    <div
      className="mx-auto max-w-2xl text-center"
      role="region"
      aria-roledescription="carousel"
      aria-label="Client reviews"
    >
      <div aria-live="polite">
        <div className="mb-4 flex justify-center gap-1">
          <span className="sr-only">{current.rating} out of 5 stars</span>
          {Array.from({ length: current.rating }).map((_, i) => (
            <Star
              key={i}
              aria-hidden="true"
              className="h-5 w-5 fill-gold-500 text-gold-500"
            />
          ))}
        </div>
        <p className="mb-6 text-lg italic leading-relaxed text-charcoal-600">
          &ldquo;{current.quote}&rdquo;
        </p>
        <p className="font-semibold text-charcoal-800">{current.name}</p>
        <p className="mb-6 text-sm text-charcoal-500">
          {current.location} &middot; {current.source}
        </p>
      </div>

      <div className="flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous review"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal-300 hover:border-gold-500 hover:text-gold-700"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <div className="flex">
          {testimonials.map((_, i) => (
            <button
              type="button"
              key={i}
              aria-label={`Review ${i + 1} of ${testimonials.length}`}
              aria-current={i === index ? "true" : undefined}
              onClick={() => setIndex(i)}
              className="flex h-6 w-6 items-center justify-center"
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  i === index ? "bg-gold-700" : "bg-charcoal-300"
                }`}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          aria-label="Next review"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal-300 hover:border-gold-500 hover:text-gold-700"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
