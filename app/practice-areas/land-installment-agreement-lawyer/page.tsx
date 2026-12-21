import type { Metadata } from "next";
import ArticleLayout from "@/components/ArticleLayout";
import { buildMetadata } from "@/lib/seo";
import { SECTION_FIRM_NAME } from "@/lib/constants";
import { data } from "@/content/practice-areas/land-installment-agreement-lawyer";

const SLUG = "land-installment-agreement-lawyer";
const PATH = `/practice-areas/${SLUG}`;

export const metadata: Metadata = buildMetadata({
  title: data.metaTitle,
  description: data.metaDescription,
  path: PATH,
  brand: SECTION_FIRM_NAME,
});

export default function Page() {
  return (
    <ArticleLayout
      data={data}
      eyebrow="Practice Area"
      currentPracticeAreaSlug={SLUG}
      breadcrumbs={[
        { name: "Practice Areas", path: "/practice-areas" },
        { name: data.h1, path: PATH },
      ]}
    />
  );
}
