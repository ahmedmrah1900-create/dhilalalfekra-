import Link from "next/link";
import { getAllCategories } from "@/lib/articles";
import SearchBar from "@/components/SearchBar";

export default function Header() {
  const categories = getAllCategories();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-ink/10">
      {/* شريط العدد */}
      <div className="bg-ink text-white">
        <div className="max-w-6xl mx-auto px-8 py-2 flex justify-between items-center font-meta text-xs">
          <span>العدد الرابع عشر — صيف 2026</span>
          <span className="text-gold-dim">الجمعة، 4 يوليو 2026</span>
        </div>
      </div>

      {/* الشعار */}
      <div className="max-w-6xl mx-auto px-8 py-5 flex items-center justify-between">
        <Link href="/" className="font-display text-3xl font-bold text-ink">
          ظلال الفكرة
        </Link>
        <div className="flex items-center gap-6">
          <SearchBar />
          <Link
            href="/#newsletter"
            className="hidden md:inline-block font-meta text-xs border border-gold text-gold px-4 py-2 hover:bg-gold hover:text-white transition-colors"
          >
            اشترك في النشرة
          </Link>
        </div>
      </div>

      {/* التنقل بالأقسام */}
      <nav className="border-t border-ink/10">
        <ul className="max-w-6xl mx-auto px-8 flex gap-8 overflow-x-auto font-meta text-sm py-3.5">
          {categories.map((cat) => (
            <li key={cat.slug} className="whitespace-nowrap">
              <Link
                href={`/category/${cat.slug}`}
                className="text-ink-soft hover:text-gold transition-colors"
              >
                {cat.name}
              </Link>
            </li>
          ))}
          <li className="whitespace-nowrap">
            <Link href="/archive" className="text-ink-soft hover:text-gold transition-colors">
              الأرشيف
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
