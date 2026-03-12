import Link from "next/link";
import type { Topic } from "@/types/article";

interface CategoryTabsProps {
  topics: Topic[];
  activeCode: string | null;
}

export function CategoryTabs({ topics, activeCode }: CategoryTabsProps) {
  return (
    <nav
      className="flex gap-1 overflow-x-auto border-b border-zinc-200 bg-white pb-px dark:border-zinc-800 dark:bg-zinc-900"
      aria-label="Categories"
    >
      <Link
        href="/"
        className={`whitespace-nowrap px-4 py-3 text-sm font-medium transition-colors ${
          !activeCode
            ? "border-b-2 border-amber-600 text-amber-600 dark:border-amber-500 dark:text-amber-500"
            : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
        }`}
      >
        All
      </Link>
      {topics.map((topic) => (
        <Link
          key={topic.id}
          href={`/?topic=${encodeURIComponent(topic.code)}`}
          className={`whitespace-nowrap px-4 py-3 text-sm font-medium transition-colors ${
            activeCode === topic.code
              ? "border-b-2 border-amber-600 text-amber-600 dark:border-amber-500 dark:text-amber-500"
              : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
          }`}
        >
          {topic.name}
        </Link>
      ))}
    </nav>
  );
}
