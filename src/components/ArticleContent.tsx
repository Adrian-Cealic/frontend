interface ArticleContentProps {
  content: string | null;
}

export function ArticleContent({ content }: ArticleContentProps) {
  if (!content || typeof content !== "string") return null;

  const sanitized = content
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, "");

  return (
    <div
      className="article-body [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_p]:mb-4 [&_p]:leading-relaxed [&_a]:text-amber-600 [&_a]:underline hover:[&_a]:text-amber-700 dark:[&_a]:text-amber-500 [&_img]:my-4 [&_img]:rounded-lg"
      dangerouslySetInnerHTML={{ __html: sanitized }}
    />
  );
}
