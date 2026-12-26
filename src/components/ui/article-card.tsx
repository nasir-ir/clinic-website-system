import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Article = {
  slug: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  readTime: string;
};

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link href={`/journal/${article.slug}/`} className="article-card">
      <div className="article-image">
        <Image src={article.image} alt="" fill sizes="(max-width: 700px) 90vw, 33vw" />
      </div>
      <div className="article-meta">
        <span>{article.category}</span>
        <span>{article.readTime}</span>
      </div>
      <h3>{article.title}</h3>
      <p>{article.excerpt}</p>
      <span className="article-link">
        Read article <ArrowUpRight size={15} />
      </span>
    </Link>
  );
}
