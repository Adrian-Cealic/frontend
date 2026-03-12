import Link from "next/link";
import type { Article } from "@/types/article";

interface ArticleCardProps {
  article: Article & { sources?: { name: string; slug: string } | null; topics?: { code: string } | null };
}

function formatDate(iso: string | null): string {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return "";
  }
}

export function ArticleCard({ article }: ArticleCardProps) {
  const sourceName = (article.sources as { name?: string } | null)?.name ?? "Unknown";
  const topicCode = (article.topics as { code?: string } | null)?.code;

  return (
    <article className="group relative overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      {article.image_url && (
        <Link href={`/articles/${article.id}`} className="block aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
          <img
            src={article.image_url}
            alt=""
            className="h-full w-full object-cover transition group-hover:scale-[1.02]"
          />
        </Link>
      )}
      <div className="p-5">
        {topicCode && (
          <span className="mb-2 inline-block text-xs font-medium uppercase tracking-wider text-amber-600 dark:text-amber-500">
            {topicCode}
          </span>
        )}
        <h2 className="mb-2 line-clamp-2 text-lg font-semibold leading-tight text-zinc-900 dark:text-zinc-50">
          <Link href={`/articles/${article.id}`} className="hover:text-amber-600 dark:hover:text-amber-500">
            {article.title}
          </Link>
        </h2>
        {article.description && (
          <p className="mb-3 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
            {article.description}
          </p>
        )}
        <footer className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500 dark:text-zinc-500">
          <span>{sourceName}</span>
          {article.author && <span>· {article.author}</span>}
          {article.published_at && <span>· {formatDate(article.published_at)}</span>}
        </footer>
      </div>
    </article>
  );
}
