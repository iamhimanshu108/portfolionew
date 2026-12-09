// Blog posts shown in the "~/blog" section.
// Live posts come from /api/posts (api/posts.js), which reads the Substack RSS
// feed. Only published posts appear; drafts are never in the feed.
// `posts` below is the fallback shown in local dev or if Substack is unreachable.
// When there are no posts, the section shows a short "coming soon" note.
export const blogLinks = [
  { label: 'Substack', url: 'https://iamhimanshu108.substack.com' },
];

export const posts = [];
