import { Metadata } from "next";
import { SubPageHero } from "@/components/ui/sub-page-hero";
import { WorksList } from "@/components/sections/works-list";
import { works } from "@/lib/works";

export const metadata: Metadata = {
  title: "施工実績 | 株式会社ウェルテック",
  description:
    "株式会社ウェルテックの施工実績。国土交通省・自衛隊施設などの官公庁工事から、大手企業の工場・店舗の空調・電気・EV充電設備工事まで掲載しています。",
  alternates: { canonical: "/works" },
};

export default function WorksPage() {
  const publicCount = works.filter((w) => w.sector === "官公庁").length;
  const privateCount = works.length - publicCount;

  return (
    <div className="min-h-screen">
      <SubPageHero
        title="施工実績"
        label="Works"
        description={"官公庁の工事から、民間の工場・店舗・ホテルまで。\n直近の施工実績をご紹介します。"}
        breadcrumbItems={[
          { label: "ホーム", href: "/" },
          { label: "施工実績" },
        ]}
      />

      <section className="relative py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-[var(--wt-gray)] mb-8">
            掲載 {works.length}件（官公庁 {publicCount}件・民間 {privateCount}件）。
            写真を押すと拡大して見られます。
          </p>
          <WorksList />
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "施工実績 | 株式会社ウェルテック",
            url: "https://well-tech.top/works",
          }),
        }}
      />
    </div>
  );
}
