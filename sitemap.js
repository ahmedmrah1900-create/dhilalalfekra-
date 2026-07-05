import { getAllArticles, getAllCategories } from "@/lib/articles";

const BASE_URL = "https://dhilal-fikra.com"; // غيّر هذا لدومينك الفعلي بعد النشر

export default function sitemap() {
  const articles = getAllArticles().map((a) => ({
    url: `${BASE_URL}/article/${a.slug}`,
    lastModified: a.date,
    changeFrequency: "monthly",
    priority: 0.8
  }));

  const categories = getAllCategories().map((c) => ({
    url: `${BASE_URL}/category/${c.slug}`,
    changeFrequency: "weekly",
    priority: 0.6
  }));

  return [
    { url: BASE_URL, changeFrequency: "daily", priority: 1 },
    { url: `${BASE_URL}/archive`, changeFrequency: "daily", priority: 0.7 },
    ...categories,
    ...articles
  ];
}
