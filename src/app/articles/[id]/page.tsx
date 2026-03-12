import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchArticleById } from "@/lib/articles";
import { ArticleContent } from "@/components/ArticleContent";

interface PageProps {
  params: Promise<{ id: string }>;
}

function formatDate(iso: string | null): string {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return "";
  }
}

export default async function ArticlePage({ params }: PageProps) {
  const { id } = await params;
  const article = await fetchArticleById(id);
  if (!article) notFound();

  const sourceName = (article as { sources?: { name: string; website_url?: string } | null }).sources?.name ?? "Unknown";
  const sourceUrl = (article as { sources?: { website_url?: string } | null }).sources?.website_url;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="text-sm font-medium text-amber-600 hover:text-amber-700 dark:text-amber-500 dark:hover:text-amber-400"
          >
            ← Back to articles
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        {article.image_url && (
          <div className="mb-8 overflow-hidden rounded-xl">
            <img
              src={article.image_url}
              alt=""
              className="h-auto w-full object-cover"
            />
          </div>
        )}
        <h1 className="mb-4 text-3xl font-bold leading-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
          {article.title}
        </h1>
        <footer className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-zinc-500 dark:text-zinc-400">
          {sourceUrl ? (
            <a
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-amber-600 hover:underline dark:text-amber-500"
            >
              {sourceName}
            </a>
          ) : (
            <span>{sourceName}</span>
          )}
          {article.author && <span>· {article.author}</span>}
          {article.published_at && <span>· {formatDate(article.published_at)}</span>}
        </footer>
        {article.description && (
          <p className="mb-8 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            {article.description}
          </p>
        )}
        <ArticleContent content={article.content} />
        {article.url && (
          <p className="mt-10 pt-8 border-t border-zinc-200 dark:border-zinc-800">
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-amber-600 hover:underline dark:text-amber-500"
            >
              Read original article →
            </a>
          </p>
        )}
      </article>
    </div>
  );
}
