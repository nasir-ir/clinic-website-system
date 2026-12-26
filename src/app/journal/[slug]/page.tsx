import Image from "next/image";
import { notFound } from "next/navigation";
import { articles } from "@/config/content";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <article className="article-page">
      <header className="article-page-header">
        <p className="eyebrow">{article.category} / {article.date}</p>
        <h1>{article.title}</h1>
        <p className="page-lede">{article.excerpt}</p>
        <span>{article.readTime}</span>
      </header>
      <div className="article-page-image">
        <Image src={article.image} alt="" fill sizes="100vw" />
      </div>
      <div className="article-body">
        <p className="article-dropcap">
          The best place to begin is with a better understanding of your own skin.
          Every person's skin has its own history, habits and needs, which is why
          thoughtful care should never begin with a one-size-fits-all answer.
        </p>
        <h2>Start with a conversation.</h2>
        <p>
          A considered approach means taking time to understand what you want to
          achieve, what your skin needs and what is realistic. It also means
          knowing when to keep things simple. A good plan should make sense in
          your everyday life, not add another layer of pressure.
        </p>
        <h2>Make room for consistency.</h2>
        <p>
          Small, well-chosen steps can be more useful than a complicated routine.
          Ask questions, seek qualified guidance and give your skin time to respond.
          Your care should feel like a partnership.
        </p>
        <p className="article-disclaimer">This article is for general information and is not a substitute for individual medical advice.</p>
      </div>
    </article>
  );
}
