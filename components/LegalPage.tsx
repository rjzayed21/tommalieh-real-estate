import type { ReactNode } from "react";
import Breadcrumbs from "./Breadcrumbs";

export const LEGAL_EFFECTIVE_DATE = "December 14, 2026";

export default function LegalPage({
  title,
  path,
  children,
}: {
  title: string;
  path: string;
  children: ReactNode;
}) {
  return (
    <>
      <section className="bg-charcoal-900">
        <div className="container-content py-14">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">{title}</h1>
          <p className="mt-3 text-sm text-white/70">
            Effective {LEGAL_EFFECTIVE_DATE}
          </p>
        </div>
      </section>
      <Breadcrumbs items={[{ name: title, path }]} />
      <section className="section pt-8">
        <div className="container-content">
          <div className="prose-article max-w-3xl">{children}</div>
        </div>
      </section>
    </>
  );
}
