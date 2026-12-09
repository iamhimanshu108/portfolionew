import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { FiArrowUpRight, FiBookOpen, FiGitBranch, FiStar, FiUsers } from 'react-icons/fi';
import { profile } from '../../data/profileData.js';
import { blogUrl, posts } from '../../data/blogData.js';
import * as UI from '../portfolio-primitives.jsx';

const { Reveal } = UI;

/* ---------- Boot-style loading screen ---------- */

const bootLines = [
  [0.012, 'info', 'Booting himanshu-os 2026.12 (x86_64)'],
  [0.087, 'info', 'Mounting /home/himanshu'],
  [0.164, 'ok', 'Started node.service — JavaScript runtime'],
  [0.231, 'ok', 'Started python.service — FastAPI workers'],
  [0.302, 'ok', 'Started docker.service — container engine'],
  [0.389, 'ok', 'Started agents.service — agentic AI workflows'],
  [0.457, 'ok', 'Loaded projects, experience and stack'],
  [0.521, 'ok', 'Reached target portfolio.target'],
];

export function BootLoader({ onDone }) {
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const total = bootLines.length + 1;
  const progress = Math.min(100, Math.round((count / total) * 100));

  useEffect(() => {
    if (reduceMotion) { onDone(); return undefined; }
    const skip = () => setLeaving(true);
    window.addEventListener('keydown', skip);
    window.addEventListener('pointerdown', skip);
    return () => { window.removeEventListener('keydown', skip); window.removeEventListener('pointerdown', skip); };
  }, [onDone, reduceMotion]);

  useEffect(() => {
    if (leaving) { const t = setTimeout(onDone, 320); return () => clearTimeout(t); }
    if (count >= total) { const t = setTimeout(() => setLeaving(true), 520); return () => clearTimeout(t); }
    const t = setTimeout(() => setCount((c) => c + 1), count === 0 ? 220 : 150);
    return () => clearTimeout(t);
  }, [count, total, leaving, onDone]);

  return <div className={`boot-loader${leaving ? ' is-leaving' : ''}`} role="status" aria-live="polite" aria-label="Loading portfolio">
    <div className="boot-glow" aria-hidden="true" />
    <div className="boot-window">
      <div className="boot-bar"><span /><span /><span /><em>guest@himanshu: ~</em></div>
      <div className="boot-body">
        <pre>{bootLines.slice(0, count).map(([time, kind, text]) => <div key={text} className="boot-line"><span className="boot-time">[{time.toFixed(3).padStart(7, ' ')}]</span>{kind === 'ok' ? <span className="boot-ok"> OK </span> : <span className="boot-info"> :: </span>}{text}</div>)}{count >= total && <div className="boot-line boot-welcome"><span className="boot-prompt">guest@himanshu</span>:<span className="boot-path">~</span>$ open portfolio</div>}<span className="boot-caret" /></pre>
        <div className="boot-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
        <div className="boot-meta"><span>{count >= total ? 'Ready' : 'Loading ~/himanshu'}</span><span>{progress}%</span></div>
      </div>
    </div>
    <p className="boot-skip"><kbd>any key</kbd> or tap to skip</p>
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

export function BlogPage() {
  return <section id="blog" className="section-block blog-section">
    <div className="page-grid section-heading">
      <Reveal><span className="eyebrow">~/blog</span><h2>Notes &amp;<br /><span className="gradient-text">writing.</span></h2></Reveal>
      <Reveal delay={0.08} className="section-heading-copy"><p>What I learn while building with AI, automation, and the web.</p>{blogUrl && <a className="blog-all" href={blogUrl} target="_blank" rel="noreferrer">Read all posts <FiArrowUpRight /></a>}</Reveal>
    </div>
    <div className="page-grid">
      <ul className="blog-list">
        {posts.map((post, i) => {
          const Tag = post.url ? 'a' : 'div';
          return <li key={post.id}><Reveal delay={i * 0.05}>
            <Tag className="blog-item" {...(post.url ? { href: post.url, target: '_blank', rel: 'noreferrer' } : {})}>
              <span className="blog-meta">{post.date} · {post.readTime}</span>
              <div className="blog-copy"><h3>{post.title}</h3><p>{post.summary}</p></div>
              <span className="blog-tags">{post.tags.map((t) => <span key={t}>{t}</span>)}</span>
              <span className="blog-arrow" aria-hidden="true"><FiArrowUpRight /></span>
            </Tag>
          </Reveal></li>;
        })}
      </ul>
    </div>
  </section>;
}
