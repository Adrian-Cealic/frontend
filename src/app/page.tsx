import Link from "next/link";
import { fetchArticles, fetchTopics } from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";
import { CategoryTabs } from "@/components/CategoryTabs";

interface HomeProps {
  searchParams: Promise<{ topic?: string }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const { topic } = await searchParams;
  const topicCode = topic?.trim() || null;

  let articles: Awaited<ReturnType<typeof fetchArticles>> = [];
  let topics: Awaited<ReturnType<typeof fetchTopics>> = [];
  try {
    [articles, topics] = await Promise.all([
      fetchArticles(24, 0, topicCode),
      fetchTopics(),
    ]);
  } catch {
    articles = [];
    topics = [];
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <Link href="/" className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            News Aggregator
          </Link>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            US tech, science & business news
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6 rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <CategoryTabs topics={topics} activeCode={topicCode} />
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
        {articles.length === 0 && (
          <div className="rounded-xl border border-zinc-200 bg-white p-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-zinc-500 dark:text-zinc-400">
              {topicCode ? `No articles in this category yet.` : "No articles yet."}
            </p>
            <p className="mt-2 text-sm text-zinc-400 dark:text-zinc-500">
              {topicCode
                ? "Try another category or run the n8n workflow."
                : "Configure Supabase or run the n8n workflow to fetch articles."}
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
