import { supabase } from "./supabase";
import type { Article, Topic } from "@/types/article";

const ARTICLE_LIST_QUERY = `
  id, title, description, url, image_url, author, published_at, source_id, topic_id, country_code, sources(name, slug), topics(code)
`;

export async function fetchTopics(): Promise<Topic[]> {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return fetchMockTopics();
  }
  const { data, error } = await supabase
    .from("topics")
    .select("id, code, name")
    .order("name");
  if (error) throw error;
  return (data ?? []) as unknown as Topic[];
}

export async function fetchArticles(
  limit = 20,
  offset = 0,
  topicCode?: string | null
): Promise<Article[]> {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return fetchMockArticles(limit, offset, topicCode);
  }

  let query = supabase
    .from("articles")
    .select(ARTICLE_LIST_QUERY)
    .order("published_at", { ascending: false })
    .range(offset, offset + limit - 1);

  if (topicCode && topicCode.trim()) {
    const { data: topicRow } = await supabase
      .from("topics")
      .select("id")
      .eq("code", topicCode)
      .limit(1)
      .single();
    if (topicRow?.id) {
      query = query.eq("topic_id", topicRow.id);
    }
  }

  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []) as unknown as Article[];
}

export async function fetchArticleById(id: string): Promise<Article | null> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return fetchMockArticleById(id);
  }

  const { data, error } = await supabase
    .from("articles")
    .select(
      "id, title, description, content, url, image_url, author, published_at, source_id, topic_id, country_code, sources(name, slug, website_url), topics(code)"
    )
    .eq("id", id)
    .single();

  if (error || !data) return null;
  return data as unknown as Article;
}

export async function fetchArticleByUrlHash(urlHash: string): Promise<Article | null> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return null;
  }

  const { data, error } = await supabase
    .from("articles")
    .select(
      "id, title, description, content, url, image_url, author, published_at, source_id, topic_id, country_code, sources(name, slug, website_url), topics(code)"
    )
    .eq("url_hash", urlHash)
    .single();

  if (error || !data) return null;
  return data as unknown as Article;
}

function fetchMockTopics(): Topic[] {
  return [
    { id: "t1", code: "technology", name: "Technology" },
    { id: "t2", code: "science", name: "Science" },
    { id: "t3", code: "business", name: "Business" },
    { id: "t4", code: "world", name: "World" },
  ];
}

async function fetchMockArticles(
  limit: number,
  offset: number,
  topicCode?: string | null
): Promise<Article[]> {
  const mock = await import("@/data/mock-articles.json");
  const items = (mock.default ?? mock) as Article[];
  const filtered = topicCode
    ? items.filter((a) => (a as { topics?: { code?: string } | null }).topics?.code === topicCode)
    : items;
  return filtered.slice(offset, offset + limit);
}

async function fetchMockArticleById(id: string): Promise<Article | null> {
  const mock = await import("@/data/mock-articles.json");
  const items = (mock.default ?? mock) as Article[];
  return items.find((a) => a.id === id) ?? null;
}
