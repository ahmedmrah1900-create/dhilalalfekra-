"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { searchArticles, getCategoryBySlug } from "@/lib/articles";

export default function SearchBar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const results = searchArticles(query);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="بحث"
        className="text-ink-soft hover:text-gold transition-colors"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </button>

      {open && (
        <div
          className="fixed inset-0 bg-ink/40 z-[100] flex items-start justify-center pt-24 px-6"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-white w-full max-w-xl p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-ink/15 pb-4">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-ink-soft shrink-0">
                <circle cx="11" cy="11" r="7" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ابحث عن مقال، كاتب، أو موضوع..."
                className="w-full outline-none font-body text-lg bg-transparent"
              />
              <button onClick={() => setOpen(false)} className="text-ink-soft hover:text-gold text-sm font-meta">
                إغلاق
              </button>
            </div>

            <div className="mt-5 max-h-80 overflow-y-auto">
              {query.trim().length >= 2 && results.length === 0 && (
                <p className="text-ink-soft text-sm font-meta py-6 text-center">
                  لا توجد نتائج مطابقة لـ «{query}»
                </p>
              )}
              <ul className="space-y-5">
                {results.map((article) => {
                  const category = getCategoryBySlug(article.category);
                  return (
                    <li key={article.slug}>
                      <Link
                        href={`/article/${article.slug}`}
                        onClick={() => setOpen(false)}
                        className="block group"
                      >
                        <span className="font-meta text-xs text-gold">{category?.name}</span>
                        <h4 className="font-display text-lg group-hover:text-gold transition-colors">
                          {article.title}
                        </h4>
                        <p className="text-sm text-ink-soft font-light line-clamp-1">{article.excerpt}</p>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
