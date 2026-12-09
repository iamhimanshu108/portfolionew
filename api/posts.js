// Vercel serverless function: GET /api/posts
// Pulls published posts from Himanshu's Substack RSS feed, newest first. Drafts never appear in these feeds.
// Responses are cached at the edge for an hour, so new posts show up within ~1h.

const FEEDS = [
  { source: 'Substack', url: 'https://iamhimanshu108.substack.com/feed' },
];

const decode = (s = '') => s
  .replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/, '$1')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&#39;|&apos;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n))
  .replace(/&amp;/g, '&')
  .trim();

const tag = (xml, name) => {
  const m = xml.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]) : '';
};

const allTags = (xml, name) => [...xml.matchAll(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'g'))].map((m) => decode(m[1]));

const plain = (html) => html.replace(/<figure[\s\S]*?<\/figure>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

const clip = (text, max = 160) => (text.length <= max ? text : `${text.slice(0, max).replace(/\s+\S*$/, '')}…`);

const titleCase = (t) => t.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()).replace(/\bAi\b/g, 'AI');

export function parseFeed(xml, source) {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, item]) => {
    const body = plain(tag(item, 'content:encoded'));
    const description = plain(tag(item, 'description'));
    const words = body ? body.split(' ').length : 0;
    const date = new Date(tag(item, 'pubDate'));
    return {
      id: `${source}-${tag(item, 'guid') || tag(item, 'link')}`,
      title: tag(item, 'title'),
      summary: clip(description || body),
      url: tag(item, 'link').split('?')[0],
      isoDate: Number.isNaN(date.getTime()) ? null : date.toISOString(),
      readTime: words ? `${Math.max(1, Math.round(words / 230))} min read` : null,
      tags: [source, ...allTags(item, 'category').slice(0, 2).map(titleCase)],
      source,
    };
  });
}

async function load({ source, url }) {
  const res = await fetch(url, { headers: { 'user-agent': 'portfolio-blog-feed/1.0', accept: 'application/rss+xml, application/xml' } });
  if (!res.ok) throw new Error(`${source} feed returned ${res.status}`);
  return parseFeed(await res.text(), source);
}

export default async function handler(req, res) {
  const results = await Promise.allSettled(FEEDS.map(load));
  const posts = results
    .flatMap((r) => (r.status === 'fulfilled' ? r.value : []))
    .sort((a, b) => (b.isoDate || '').localeCompare(a.isoDate || ''));
  const errors = results.filter((r) => r.status === 'rejected').map((r) => String(r.reason?.message || r.reason));
  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
  res.status(posts.length || !errors.length ? 200 : 502).json({ posts, errors });
}
