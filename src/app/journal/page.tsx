import { articles } from "@/config/content";
import { ArticleCard } from "@/components/ui/article-card";

export const metadata = {
  title: "Journal",
  description: "Notes, advice and little reminders from the Auréle team.",
};

export default function JournalPage() {
  return (
    <>
      <section className="page-hero page-hero-centered">
        <p className="eyebrow">The Auréle journal</p>
        <h1>Notes on<br /><em>feeling good.</em></h1>
        <p className="page-lede">Thoughts, advice and little reminders from our world.</p>
      </section>
      <section className="journal-section section-pad">
        <div className="article-grid journal-grid">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>
    </>
  );
}
