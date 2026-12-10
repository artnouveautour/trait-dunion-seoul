// Korea All In (Blogger) 글 목록 — 빌드할 때 한 번 받아 정적 페이지에 박는다.
export type BlogPost = {
  title: string;
  url: string;
  date: string;
  labels: string[];
  image?: string;
  excerpt: string;
};

const FEED = 'https://koreaallin.blogspot.com/feeds/posts/default?alt=json&max-results=500';
let cache: Promise<BlogPost[]> | null = null;

const strip = (html: string) =>
  html
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&[a-z]+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export function getBlogPosts(): Promise<BlogPost[]> {
  if (cache) return cache;
  cache = (async () => {
    try {
      const res = await fetch(FEED);
      if (!res.ok) return [];
      const json: any = await res.json();
      const entries: any[] = json?.feed?.entry || [];
      return entries
        .map((e) => {
          const html: string = e?.content?.$t || e?.summary?.$t || '';
          const img = html.match(/<img[^>]+src="([^"]+)"/i)?.[1];
          const text = strip(html);
          return {
            title: e?.title?.$t || '',
            url: (e?.link || []).find((l: any) => l.rel === 'alternate')?.href || '',
            date: (e?.published?.$t || '').slice(0, 10),
            labels: (e?.category || []).map((c: any) => c.term),
            image: img,
            excerpt: text.length > 170 ? text.slice(0, 167).replace(/\s\S*$/, '') + '…' : text,
          } as BlogPost;
        })
        .filter((p) => p.title && p.url);
    } catch {
      return [];
    }
  })();
  return cache;
}

// 라벨별로 묶기 (글이 많은 라벨부터)
export function groupByLabel(posts: BlogPost[], skip: string[] = []) {
  const counts = new Map<string, number>();
  for (const p of posts) for (const l of p.labels) if (!skip.includes(l)) counts.set(l, (counts.get(l) || 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([label, n]) => ({ label, n }));
}
