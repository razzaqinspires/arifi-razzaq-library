import { UnifiedSearch } from "@/components/unified-search";

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const params = await searchParams;
  return <main className="inner-page"><div className="shell">
    <header className="page-intro"><span className="eyebrow">UNIFIED DISCOVERY · PUBLIC INDEX</span><h1>Pencarian terpadu.</h1><p>Temukan repository, catatan pengembangan, diskusi yang dipublikasikan, dan rilis digital dari satu tempat.</p></header>
    <UnifiedSearch initialQuery={params.q || ""}/>
  </div></main>;
}
