import Link from "next/link";
import { getTrendingArticles, getAllCategories } from "@/lib/articles";

export default function Sidebar() {
  const trending = getTrendingArticles();
  const categories = getAllCategories();

  return (
    <aside className="space-y-12">
      {/* الأكثر قراءة */}
      <div>
        <h3 className="font-display text-xl border-b border-gold pb-3 mb-5">
          الأكثر قراءة
        </h3>
        <ol className="space-y-5">
          {trending.map((article, i) => (
            <li key={article.slug} className="flex gap-4">
              <span className="font-display text-3xl text-gold/40 leading-none">
                {String(i + 1).padStart(2, "0")}
              </span>
              <Link
                href={`/article/${article.slug}`}
                className="font-body text-sm leading-snug hover:text-gold transition-colors"
              >
                {article.title}
              </Link>
            </li>
          ))}
        </ol>
      </div>

      {/* دليل الأقسام */}
      <div>
        <h3 className="font-display text-xl border-b border-gold pb-3 mb-5">
          الأقسام
        </h3>
        <ul className="space-y-3">
          {categories.map((cat) => (
            <li key={cat.slug} className="flex justify-between font-meta text-sm">
              <Link href={`/category/${cat.slug}`} className="text-ink-soft hover:text-gold transition-colors">
                {cat.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* بطاقة النشرة */}
      <div className="bg-ink text-white p-7">
        <h4 className="font-display text-lg mb-2">لا تفوّت عددًا جديدًا</h4>
        <p className="text-sm text-white/70 font-light mb-5">
          نشرة فصلية إلى بريدك، بلا إزعاج.
        </p>
        <form className="flex flex-col gap-2">
          <input
            type="email"
            placeholder="بريدك الإلكتروني"
            className="bg-white/10 border border-white/20 px-4 py-2.5 text-sm outline-none focus:border-gold"
          />
          <button className="bg-gold py-2.5 font-meta text-sm font-semibold hover:bg-gold-dim transition-colors">
            اشتراك
          </button>
        </form>
      </div>
    </aside>
  );
}
