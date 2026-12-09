import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { FiArrowUpRight, FiBookOpen, FiGitBranch, FiStar, FiUsers } from 'react-icons/fi';
import { profile } from '../../data/profileData.js';
import { blogLinks, posts as fallbackPosts } from '../../data/blogData.js';
import * as UI from '../portfolio-primitives.jsx';

const { Reveal } = UI;

/* ---------- Boot-style loading screen ---------- */

const bootLines = [
  ':: running early hook [udev]',
  ':: running hook [keymap]',
  ':: mounting /home/himanshu',
  '[  OK  ] Started node.service - JavaScript runtime.',
  '[  OK  ] Started python.service - FastAPI workers.',
  '[  OK  ] Started docker.service - Container engine.',
  '[  OK  ] Started agents.service - Agentic AI workflows.',
  '[  OK  ] Reached target portfolio.target.',
  '',
  `${profile.githubUsername} login: guest`,
  'Welcome. Loading ~/himanshu ...',
];

export function BootLoader({ onDone }) {
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduceMotion) { onDone(); return undefined; }
    const skip = () => onDone();
    window.addEventListener('keydown', skip);
    window.addEventListener('pointerdown', skip);
    return () => { window.removeEventListener('keydown', skip); window.removeEventListener('pointerdown', skip); };
  }, [onDone, reduceMotion]);

  useEffect(() => {
    if (count >= bootLines.length) { const t = setTimeout(onDone, 450); return () => clearTimeout(t); }
    const t = setTimeout(() => setCount((c) => c + 1), count < 3 ? 90 : 140);
    return () => clearTimeout(t);
  }, [count, onDone]);

  return <div className="boot-loader" role="status" aria-label="Loading portfolio">
    <pre>{bootLines.slice(0, count).map((line, i) => <div key={i}>{line.startsWith('[  OK  ]') ? <><span className="boot-ok">[  OK  ]</span>{line.slice(8)}</> : line}</div>)}<span className="boot-caret" /></pre>
    <p className="boot-skip">press any key to skip</p>
  </div>;
}

/* ---------- GitHub section ---------- */

function useGitHub() {
  const [data, setData] = useState({ user: null, repos: null, error: false });
  useEffect(() => {
    let cancelled = false;
    const base = `https://api.github.com/users/${profile.githubUsername}`;
    Promise.all([fetch(base).then((r) => (r.ok ? r.json() : Promise.reject())), fetch(`${base}/repos?per_page=100&sort=pushed`).then((r) => (r.ok ? r.json() : Promise.reject()))])
      .then(([user, repos]) => { if (!cancelled) setData({ user, repos, error: false }); })
      .catch(() => { if (!cancelled) setData((d) => ({ ...d, error: true })); });
    return () => { cancelled = true; };
  }, []);
  return data;
}

function topLanguages(repos) {
  if (!repos) return [];
  const counts = {};
  repos.filter((r) => !r.fork && r.language).forEach((r) => { counts[r.language] = (counts[r.language] || 0) + 1; });
  const total = Object.values(counts).reduce((a, b) => a + b, 0) || 1;
  return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([name, n]) => [name, Math.round((n / total) * 100)]);
}

export function GitHubPage() {
  const { user, repos, error } = useGitHub();
  const stars = repos ? repos.reduce((sum, r) => sum + (r.fork ? 0 : r.stargazers_count), 0) : null;
  const since = user ? new Date(user.created_at).getFullYear() : null;
  const langs = topLanguages(repos);
  const stats = [
    [user?.public_repos ?? '—', 'Public repos', FiGitBranch],
    [stars ?? '—', 'Stars earned', FiStar],
    [user?.followers ?? '—', 'Followers', FiUsers],
    [since ?? '—', 'On GitHub since', FiBookOpen],
  ];
  return <section id="github" className="section-block github-section">
    <div className="page-grid section-heading">
      <Reveal><span className="eyebrow">~/github</span><h2>Shipping in<br /><span className="gradient-text">public.</span></h2></Reveal>
      <Reveal delay={0.08} className="section-heading-copy"><p>Live stats from my GitHub profile and a year of contributions.</p></Reveal>
    </div>
    <div className="page-grid gh-stats">
      {stats.map(([value, label, Icon], i) => <Reveal key={label} delay={i * 0.05} className="gh-stat">
        <Icon aria-hidden="true" />
        <strong>{value}</strong>
        <span>{label}</span>
      </Reveal>)}
    </div>
    <div className="page-grid gh-detail">
      <Reveal className="gh-card gh-graph">
        <div className="gh-card-head"><span>Contributions</span><a href={profile.githubUrl} target="_blank" rel="noreferrer">@{profile.githubUsername} <FiArrowUpRight /></a></div>
        <div className="gh-graph-scroll"><img src={`https://ghchart.rshah.org/FF7A4D/${profile.githubUsername}`} alt={`GitHub contribution chart for ${profile.githubUsername}`} loading="lazy" width="828" height="128" /></div>
      </Reveal>
      <Reveal delay={0.08} className="gh-card gh-langs">
        <div className="gh-card-head"><span>Top languages</span><span>by repo</span></div>
        {langs.length ? <ul>{langs.map(([name, pct]) => <li key={name}><div><span>{name}</span><span>{pct}%</span></div><span className="gh-bar"><span style={{ width: `${pct}%` }} /></span></li>)}</ul> : <p className="gh-empty">{error ? 'GitHub is busy right now. Please check back in a minute.' : 'Loading from GitHub…'}</p>}
      </Reveal>
    </div>
  </section>;
}

/* ---------- Blog section ---------- */

const formatDate = (iso) => (iso ? new Date(iso).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Coming soon');

function useBlogPosts() {
  const [posts, setPosts] = useState(fallbackPosts);
  useEffect(() => {
    let alive = true;
    fetch('/api/posts')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => { if (alive && data?.posts?.length) setPosts(data.posts.slice(0, 6)); })
      .catch(() => {});
    return () => { alive = false; };
  }, []);
  return posts;
}

export function BlogPage() {
  const posts = useBlogPosts();
  return <section id="blog" className="section-block blog-section">
    <div className="page-grid section-heading">
      <Reveal><span className="eyebrow">~/blog</span><h2>Notes &amp;<br /><span className="gradient-text">writing.</span></h2></Reveal>
      <Reveal delay={0.08} className="section-heading-copy"><p>What I learn while building with AI, automation, and the web.</p>{blogLinks.length > 0 && <span className="blog-all-links">{blogLinks.map((l) => <a key={l.url} className="blog-all" href={l.url} target="_blank" rel="noreferrer">{l.label} <FiArrowUpRight /></a>)}</span>}</Reveal>
    </div>
    <div className="page-grid">
      {posts.length === 0 && <Reveal className="blog-empty"><p>First posts are on the way. <a href={blogLinks[0]?.url} target="_blank" rel="noreferrer">Subscribe on Substack <FiArrowUpRight /></a></p></Reveal>}
      {posts.length > 0 && <ul className="blog-list">
        {posts.map((post, i) => {
          const Tag = post.url ? 'a' : 'div';
          return <li key={post.id}><Reveal delay={i * 0.05}>
            <Tag className="blog-item" {...(post.url ? { href: post.url, target: '_blank', rel: 'noreferrer' } : {})}>
              <span className="blog-meta">{post.date || formatDate(post.isoDate)}{post.readTime ? ` · ${post.readTime}` : ''}</span>
              <div className="blog-copy"><h3>{post.title}</h3>{post.summary && <p>{post.summary}</p>}</div>
              <span className="blog-tags">{post.tags.map((t) => <span key={t}>{t}</span>)}</span>
              <span className="blog-arrow" aria-hidden="true"><FiArrowUpRight /></span>
            </Tag>
          </Reveal></li>;
        })}
      </ul>}
    </div>
  </section>;
}
