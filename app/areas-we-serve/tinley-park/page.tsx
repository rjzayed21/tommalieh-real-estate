import type { Metadata } from "next";
import ArticleLayout from "@/components/ArticleLayout";
import { buildMetadata } from "@/lib/seo";
import { SECTION_FIRM_NAME } from "@/lib/constants";
import { data } from "@/content/locations/tinley-park";

const SLUG = "tinley-park";
const PATH = `/areas-we-serve/${SLUG}`;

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
      eyebrow="Areas We Serve"
      breadcrumbs={[
        { name: "Areas We Serve", path: "/areas-we-serve" },
        { name: data.h1, path: PATH },
      ]}
    />
  );
}
