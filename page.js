import { notFound } from "next/navigation";
import Link from "next/link";
import ArticleCard from "@/components/ArticleCard";
import { getCategoryBySlug, getArticlesByCategory, getAllCategories } from "@/lib/articles";

const PER_PAGE = 9;

export function generateStaticParams() {
  return getAllCategories().map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }) {
  const category = getCategoryBySlug(params.slug);
  if (!category) return {};
  return {
    title: `${category.name} — ظلال الفكرة`,
    description: category.description
  };
}

export default function CategoryPage({ params, searchParams }) {
  const category = getCategoryBySlug(params.slug);
  if (!category) return notFound();

  const page = Math.max(1, parseInt(searchParams?.page || "1", 10));
  const all = getArticlesByCategory(params.slug);
  const totalPages = Math.ceil(all.length / PER_PAGE);
  const start = (page - 1) * PER_PAGE;
  const articles = all.slice(start, start + PER_PAGE);

  return (
    <main className="max-w-6xl mx-auto px-8 py-20">
      <nav className="font-meta text-xs text-ink-soft mb-6 flex gap-2">
        <Link href="/" className="hover:text-gold">الرئيسية</Link>
        <span>/</span>
        <span>{category.name}</span>
      </nav>

      <div className="eyebrow">تصنيف</div>
      <h1 className="font-display text-4xl mt-2 mb-3">{category.name}</h1>
      <p className="text-ink-soft font-light mb-4 max-w-lg">{category.description}</p>
      <p className="text-ink-soft font-meta text-sm mb-14">{all.length} مقالاً</p>

      {articles.length === 0 ? (
        <p className="text-ink-soft font-meta text-sm">
          لا توجد مقالات في هذا التصنيف بعد.
        </p>
      ) : (
        <>
          <div className="grid md:grid-cols-3 gap-9 mb-16">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center gap-2 font-meta text-sm">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <Link
                  key={p}
                  href={`/category/${params.slug}?page=${p}`}
                  className={`w-9 h-9 flex items-center justify-center border ${
                    p === page ? "bg-ink text-white border-ink" : "border-ink/20 text-ink-soft hover:border-gold hover:text-gold"
                  } transition-colors`}
                >
                  {p}
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </main>
  );
}
