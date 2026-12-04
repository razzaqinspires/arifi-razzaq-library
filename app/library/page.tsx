import { LibraryBrowser } from "@/components/library-browser";

export default async function LibraryPage({ searchParams }: { searchParams: Promise<{ category?: string; q?: string }> }) {
  const params = await searchParams;
  const category = params.category || "Semua";
  const query = params.q || "";
  return <main className="inner-page"><div className="shell">
    <header className="page-intro">
      <span className="eyebrow">OPEN FILE ARCHIVE</span>
      <h1>Library & dokumentasi.</h1>
      <p>Repositori publik untuk file, source code, skrip, panduan, dan rilis yang telah dipilih untuk dibagikan. Materi internal dan kredensial tidak dipublikasikan.</p>
    </header>
    <LibraryBrowser key={category + ":" + query} initialCategory={category} initialQuery={query}/>
  </div></main>;
}
