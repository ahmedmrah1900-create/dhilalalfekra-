import Link from "next/link";
import { getCategoryBySlug } from "@/lib/articles";

export default function ArticleCard({ article }) {
  const category = getCategoryBySlug(article.category);

  return (
    <Link href={`/article/${article.slug}`} className="group block">
      <div className="h-44 mb-5 overflow-hidden bg-paper-alt">
        {/* استبدل هذه الصورة بصورة المقال الحقيقية */}
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <span className="font-meta text-xs text-gold mb-2 block">{category?.name}</span>
      <h3 className="font-display text-xl mb-2 group-hover:text-gold transition-colors">
        {article.title}
      </h3>
      <p className="text-sm text-ink-soft font-light">{article.excerpt}</p>
    </Link>
  );
}
