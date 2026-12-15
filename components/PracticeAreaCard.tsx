import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getIcon } from "./icons";
import type { PracticeArea } from "@/lib/constants";
import { PRACTICE_AREA_CITY } from "@/lib/constants";
import { PRACTICE_AREA_CARD_IMAGES } from "@/lib/practiceAreaImages";

export default function PracticeAreaCard({ area }: { area: PracticeArea }) {
  const Icon = getIcon(area.icon);
  const photo = PRACTICE_AREA_CARD_IMAGES[area.slug];

  return (
    <Link
      href={`/${PRACTICE_AREA_CITY}/${area.slug}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-charcoal-100 bg-white shadow-card transition-shadow hover:shadow-lg"
    >
      {photo && (
        <div className="relative aspect-[16/10] overflow-hidden bg-charcoal-100">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/50 via-transparent to-transparent" />
        </div>
      )}
      <div className="relative flex flex-1 flex-col p-6">
        <div
          className={`mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-charcoal-900 ${
            photo ? "-mt-12 ring-4 ring-white" : ""
          }`}
        >
          <Icon className="h-6 w-6 text-gold-500" />
        </div>
        <h3 className="mb-2 text-lg font-bold text-charcoal-800">
          {area.title}
        </h3>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-charcoal-500">
          {area.summary}
        </p>
        <span className="flex items-center gap-1 text-sm font-semibold text-gold-700 transition-all group-hover:gap-2">
          Learn More <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
