export interface Article {
  id: string;
  source_id: string;
  topic_id: string | null;
  title: string;
  description: string | null;
  content: string | null;
  url: string;
  url_hash: string;
  image_url: string | null;
  author: string | null;
  published_at: string | null;
  country_code: string;
  raw_data?: string | null;
  images: string[] | null;
  fetched_at: string | null;
  source_name?: string;
  topic_code?: string;
}

export interface ArticleWithSource extends Article {
  sources?: { name: string; slug: string } | null;
  topics?: { code: string } | null;
}

export interface Topic {
  id: string;
  code: string;
  name: string;
}
