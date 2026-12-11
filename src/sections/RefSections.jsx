import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { FiArrowUp, FiArrowUpRight, FiDownload, FiGithub, FiGlobe, FiLinkedin, FiMail, FiBox } from 'react-icons/fi';
import { FaMedium, FaXTwitter } from 'react-icons/fa6';
import { SiSubstack, SiDocker, SiFastapi, SiGit, SiJavascript, SiLangchain, SiLinux, SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiPostgresql, SiPython, SiReact, SiTailwindcss, SiTypescript } from 'react-icons/si';
import { aboutContent } from '../../data/aboutData.js';
import { blogUrl, posts } from '../../data/blogData.js';
import { experience } from '../../data/experienceData.js';
import { profile } from '../../data/profileData.js';
import { projects } from '../../data/projectsData.js';
import { photo, techGroups, trackEvent } from '../portfolio-primitives.jsx';
import { ContactForm } from '../components/ContactForm.jsx';

const ease = [0.22, 1, 0.36, 1];

export const socials = [
  ['X', profile.xUrl, FaXTwitter],
  ['GitHub', profile.githubUrl, FiGithub],
  ['LinkedIn', profile.linkedinUrl, FiLinkedin],
  ['Medium', 'https://medium.com/@iamhimanshudotin', FaMedium],
  ['Substack', 'https://iamhimanshu108.substack.com', SiSubstack],
  ['Email', `mailto:${profile.email}`, FiMail],
];

const techIcons = { React: SiReact, 'Next.js': SiNextdotjs, JavaScript: SiJavascript, TypeScript: SiTypescript, 'Tailwind CSS': SiTailwindcss, 'Node.js': SiNodedotjs, Python: SiPython, FastAPI: SiFastapi, Docker: SiDocker, Git: SiGit, MongoDB: SiMongodb, PostgreSQL: SiPostgresql, MySQL: SiMysql, Linux: SiLinux, 'Generative AI': SiLangchain };

const ext = (href) => (href.startsWith('mailto') ? {} : { target: '_blank', rel: 'noreferrer' });

/* ---------- motion helpers ---------- */

export function BlurIn({ children, className, delay = 0, as = 'div', amount = 0.2 }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return <Tag className={className} initial={reduce ? false : { opacity: 0, y: 24, filter: 'blur(10px)' }} whileInView={reduce ? undefined : { opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, amount }} transition={{ duration: 0.8, delay, ease }}>{children}</Tag>;
}

const glyphs = '!<>-_\\/[]{}=+*^?#$%&0123456789';

export function ScrambleLabel({ text }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [out, setOut] = useState(() => [...text].map((c) => [c, false]));
  useEffect(() => {
    if (reduce || !ref.current) return undefined;
    let frame; let start;
    const run = (t) => {
      if (!start) start = t;
      const p = Math.min(1, (t - start) / 900);
      const shown = Math.floor(p * text.length);
      setOut([...text].map((c, i) => (i < Math.max(2, shown) || c === ' ' ? [c, false] : [glyphs[Math.floor(Math.random() * glyphs.length)], true])));
      if (p < 1) frame = requestAnimationFrame(run);
    };
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { io.disconnect(); frame = requestAnimationFrame(run); } }, { threshold: 0.6 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [text, reduce]);
  return <span ref={ref} className="r-label" aria-label={text}><span aria-hidden="true">{out.map(([c, s], i) => (s ? <em key={i}>{c}</em> : c))}</span></span>;
}

export function ScrambleHover({ text }) {
  const [out, setOut] = useState(null);
  const raf = useRef(0);
  const reduce = useReducedMotion();
  const start = () => {
    if (reduce) return;
    cancelAnimationFrame(raf.current);
    let t0;
    const step = (t) => {
      if (!t0) t0 = t;
      const p = Math.min(1, (t - t0) / 420);
      const fixed = Math.floor(p * text.length);
      setOut([...text].map((c, i) => (i < fixed || c === ' ' ? [c, false] : [glyphs[Math.floor(Math.random() * glyphs.length)], true])));
      if (p < 1) raf.current = requestAnimationFrame(step); else setOut(null);
    };
    raf.current = requestAnimationFrame(step);
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  return <span className="r-scramble" onMouseEnter={start} onFocus={start} aria-label={text}><span aria-hidden="true">{out ? out.map(([c, s], i) => (s ? <em key={i}>{c}</em> : c)) : text}</span></span>;
}

function SectionHead({ path, title, sub, action }) {
  return <div className="r-head">
    <BlurIn className="r-head-copy"><ScrambleLabel text={`~/${path}`} /><h2>{title}</h2>{sub && <p>{sub}</p>}</BlurIn>
    {action && <BlurIn delay={0.1} className="r-head-action">{action}</BlurIn>}
  </div>;
}

function Pill({ name }) {
  const I = techIcons[name] ?? FiBox;
  return <span className="r-pill"><I aria-hidden="true" />{name}</span>;
}

/* ---------- Hero ---------- */

const roles = ['I automate the boring stuff ;)', 'I build full-stack web apps.', 'I ship AI tools that save time.', 'I turn spreadsheets into dashboards.'];

function TypeCycle({ lines, delay = 1.1 }) {
  const reduce = useReducedMotion();
  const [text, setText] = useState(reduce ? lines[0] : '');
  useEffect(() => {
    if (reduce) return undefined;
    let line = 0; let i = 0; let deleting = false; let timer;
    const tick = () => {
      const full = lines[line];
      if (!deleting) {
        i += 1; setText(full.slice(0, i));
        if (i === full.length) { deleting = true; timer = setTimeout(tick, 2200); return; }
        timer = setTimeout(tick, 48 + Math.random() * 40);
      } else {
        i -= 1; setText(full.slice(0, i));
        if (i === 0) { deleting = false; line = (line + 1) % lines.length; timer = setTimeout(tick, 380); return; }
        timer = setTimeout(tick, 22);
      }
    };
    timer = setTimeout(tick, delay * 1000);
    return () => clearTimeout(timer);
  }, [lines, delay, reduce]);
  return <span className="r-type" aria-label={lines[0]}><span aria-hidden="true">{text}</span><span className="r-caret" aria-hidden="true" /></span>;
}

function SplitName({ word, delay, className }) {
  const reduce = useReducedMotion();
  return <span className={className}>{[...word].map((ch, i) => <motion.span key={i} className="r-hero-char" aria-hidden="true" initial={reduce ? false : { opacity: 0, y: '0.6em', rotateX: -70, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }} transition={{ duration: 0.9, delay: delay + i * 0.045, ease }}><span className="r-hero-glyph">{ch}</span></motion.span>)}</span>;
}

function HeroPhoto({ enterProps }) {
  const reduce = useReducedMotion();
  const rx = useMotionValue(0); const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 160, damping: 18 }); const sry = useSpring(ry, { stiffness: 160, damping: 18 });
  const move = (e) => {
    if (reduce || e.pointerType === 'touch') return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5; const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 14); rx.set(-py * 10);
    e.currentTarget.style.setProperty('--px', `${(px + 0.5) * 100}%`); e.currentTarget.style.setProperty('--py', `${(py + 0.5) * 100}%`);
  };
  const leave = () => { rx.set(0); ry.set(0); };
  return <motion.div className="r-hero-photo-tilt" {...enterProps} style={reduce ? undefined : { rotateX: srx, rotateY: sry }} onPointerMove={move} onPointerLeave={leave}>
    <img src={photo} alt={`Portrait of ${profile.name}`} width="1254" height="1254" loading="eager" />
    <span className="r-hero-photo-shine" aria-hidden="true" />
  </motion.div>;
}

export function RefHero() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const nameY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const nameOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const enter = (delay, from = { y: 30 }) => (reduce ? {} : { initial: { opacity: 0, filter: 'blur(14px)', ...from }, animate: { opacity: 1, filter: 'blur(0px)', x: 0, y: 0, scale: 1 }, transition: { duration: 1, delay, ease } });
  const onMove = (e) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`);
    ref.current.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  const [first, ...rest] = profile.name.split(' ');
  return <section id="home" ref={ref} className="r-hero" onPointerMove={onMove}>
    <div className="r-hero-grid" aria-hidden="true" />
    <div className="r-hero-spot" aria-hidden="true" />
    <div className="r-hero-glow" aria-hidden="true" />
    <motion.h1 className="r-hero-name" aria-label={profile.name} style={reduce ? undefined : { y: nameY, opacity: nameOpacity }}>
      <SplitName word={first} delay={0.05} className="is-outline" />{' '}
      <SplitName word={rest.join(' ')} delay={0.3} />
    </motion.h1>
    <motion.div className="r-hero-photo" style={reduce ? undefined : { y: photoY }}>
      <HeroPhoto enterProps={enter(0.45, { y: 60, scale: 1.04 })} />
    </motion.div>
    <div className="r-hero-copy">
      <motion.span className="r-hero-status" {...enter(0.6, { y: 12 })}><span className="r-pulse" aria-hidden="true" />Open to work</motion.span>
      <motion.h2 {...enter(0.7, { y: 20 })}>Full-Stack &amp; AI<br />Software Engineer</motion.h2>
      <motion.p {...enter(0.85, { y: 12 })}><TypeCycle lines={roles} delay={1.6} /></motion.p>
      <motion.div className="r-hero-ctas" {...enter(1, { y: 12 })}>
        <a className="r-btn r-btn-light" href={profile.resumeUrl} download={profile.resumeFile} onClick={() => trackEvent('Resume click', { from: 'hero' })}><FiDownload /> Resume</a>
        <a className="r-btn r-btn-dark" href="#contact">Let’s talk <FiArrowUpRight /></a>
      </motion.div>
    </div>
    <ul className="r-hero-socials" aria-label="Social links">
      {socials.map(([label, href, I], i) => <motion.li key={label} {...enter(0.8 + i * 0.07, { x: 16 })}><a href={href} {...ext(href)} aria-label={label} title={label}><I aria-hidden="true" /></a></motion.li>)}
    </ul>
    <motion.a href="#about" className="r-scroll-cue" aria-label="Scroll to About" {...enter(1.4, { y: -8 })}><span /></motion.a>
  </section>;
}

/* ---------- About ---------- */

export function RefAbout() {
  const facts = [
    ['Currently', `${experience[0].role} @ ${experience[0].company}`],
    ['Based in', profile.location],
    ['Focus', 'Full-stack & AI'],
    ['Status', 'Open to work'],
  ];
  return <section id="about" className="r-section r-about">
    <div className="r-wrap">
      <BlurIn><ScrambleLabel text="~/about" /></BlurIn>
      <BlurIn delay={0.05} as="h2" className="r-about-lead">I build web apps, AI tools and automations <span>that take repetitive work off people’s plates.</span></BlurIn>
      <BlurIn delay={0.1} as="p" className="r-about-sub">Full-stack developer working with React, Next.js, Node.js and Python.</BlurIn>
      <BlurIn delay={0.15}><dl className="r-about-facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></BlurIn>
    </div>
  </section>;
}

/* ---------- Experience ---------- */

const months = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
function duration(period) {
  const [a, b] = period.split('–').map((s) => s.trim());
  const parse = (s) => { if (/present/i.test(s)) { const d = new Date(); return d.getFullYear() * 12 + d.getMonth(); } const [m, y] = s.split(' '); return Number(y) * 12 + months[m]; };
  const n = parse(b) - parse(a) + 1;
  if (!Number.isFinite(n) || n < 1) return '';
  if (n < 12) return `${n} mo${n > 1 ? 's' : ''}`;
  const y = Math.floor(n / 12); const m = n % 12;
  return `${y} yr${y > 1 ? 's' : ''}${m ? ` ${m} mo${m > 1 ? 's' : ''}` : ''}`;
}

export function RefExperience() {
  return <section id="experience" className="r-section">
    <div className="r-wrap r-split">
      <SectionHead path="experience" title="Where I've worked" sub="Roles I've held so far." />
      <ol className="r-timeline">
        {experience.map((item, i) => <BlurIn as="li" key={item.id} delay={i * 0.08} className="r-tl-item">
          <span className="r-tl-dot" aria-hidden="true" />
          <span className="r-tl-company">{item.company}</span>
          <h3>{item.role}</h3>
          <span className="r-tl-period">{item.period} <em>({duration(item.period)})</em></span>
          <ul>{item.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
        </BlurIn>)}
      </ol>
    </div>
  </section>;
}

/* ---------- Projects ---------- */

function ProjectImage({ project }) {
  const [failed, setFailed] = useState(false);
  if (failed || !project.imageUrl) return <div className="r-card-fallback" aria-hidden="true">{project.fileName ?? project.title}</div>;
  return <img src={project.imageUrl} alt={`${project.title} preview`} loading="lazy" width="1200" height="800" onError={() => setFailed(true)} />;
}

export function RefProjects() {
  return <section id="work" className="r-section">
    <div className="r-wrap">
      <SectionHead path="projects" title="Things I've built" sub="Products I designed, built and shipped end to end." action={<a className="r-btn r-btn-dark" href={profile.githubUrl} target="_blank" rel="noreferrer">See all on GitHub <FiArrowUpRight /></a>} />
      <div className="r-stack">
        {projects.map((p, i) => <div key={p.id} className="r-card-slot" style={{ '--i': i }}>
          <BlurIn amount={0.1} className="r-card">
            <div className="r-card-media"><ProjectImage project={p} /></div>
            <div className="r-card-body">
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="r-pills">{p.technologies.map((t) => <Pill key={t} name={t} />)}</div>
              <div className="r-card-actions">
                {p.liveUrl && <a className="r-btn r-btn-light" href={p.liveUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent('Project', { project: p.id, link: 'live' })}><FiGlobe /> Live <FiArrowUpRight /></a>}
                {p.repoUrl && <a className="r-btn r-btn-dark" href={p.repoUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent('Project', { project: p.id, link: 'repo' })}><FiGithub /> GitHub <FiArrowUpRight /></a>}
              </div>
            </div>
          </BlurIn>
        </div>)}
      </div>
    </div>
  </section>;
}

/* ---------- Stack ---------- */

export function RefStack() {
  return <section id="stack" className="r-section">
    <div className="r-wrap r-split">
      <SectionHead path="stack" title="Tools I use" sub="The stack I reach for to design, build and ship." />
      <ul className="r-rows">
        {techGroups.map((g, i) => <BlurIn as="li" key={g.title} delay={i * 0.05} className="r-row r-row-stack">
          <span className="r-row-title">{g.title}</span>
          <span className="r-pills">{g.items.map(([name, I]) => <span key={name} className="r-pill"><I aria-hidden="true" />{name}</span>)}</span>
        </BlurIn>)}
      </ul>
    </div>
  </section>;
}

/* ---------- GitHub stats ---------- */

function useGitHubStats() {
  const [state, setState] = useState({ user: null, repos: null, days: null, total: null });
  useEffect(() => {
    let off = false;
    const u = profile.githubUsername;
    const get = (url) => fetch(url).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));
    get(`https://api.github.com/users/${u}`).then((user) => !off && setState((s) => ({ ...s, user }))).catch(() => {});
    get(`https://api.github.com/users/${u}/repos?per_page=100`).then((repos) => !off && setState((s) => ({ ...s, repos }))).catch(() => {});
    get(`https://github-contributions-api.jogruber.de/v4/${u}?y=last`).then((d) => !off && setState((s) => ({ ...s, days: d.contributions, total: d.total?.lastYear ?? null }))).catch(() => !off && setState((s) => ({ ...s, days: [] })));
    return () => { off = true; };
  }, []);
  return state;
}

function ContributionGrid({ days }) {
  const weeks = useMemo(() => {
    if (!days?.length) return [];
    const out = []; let week = new Array(new Date(days[0].date).getDay()).fill(null);
    days.forEach((d) => { week.push(d); if (week.length === 7) { out.push(week); week = []; } });
    if (week.length) out.push(week);
    return out;
  }, [days]);
  if (!weeks.length) return <img className="r-gh-fallback" src={`https://ghchart.rshah.org/2f81f7/${profile.githubUsername}`} alt={`GitHub contribution chart for ${profile.githubUsername}`} loading="lazy" />;
  return <div className="r-gh-grid" role="img" aria-label="Contribution calendar for the last year">
    {weeks.map((w, i) => <div key={i} className="r-gh-week">{w.map((d, j) => <span key={j} className={d ? `l${d.level}` : 'is-empty'} title={d ? `${d.count} on ${d.date}` : undefined} />)}</div>)}
  </div>;
}

export function RefGitHub() {
  const { user, repos, days, total } = useGitHubStats();
  const stars = repos ? repos.reduce((s, r) => s + (r.fork ? 0 : r.stargazers_count), 0) : null;
  const tiles = [
    [user?.public_repos, 'public repositories'],
    [stars, 'stars earned'],
    [user?.followers, 'followers'],
    [user ? new Date(user.created_at).getFullYear() : null, 'on GitHub since'],
  ];
  return <section id="github" className="r-section">
    <div className="r-wrap">
      <SectionHead path="stats" title="By the numbers" sub="Live from GitHub, where I build in public." />
      <BlurIn className="r-panel r-gh">
        <div className="r-gh-top">
          <div><FiGithub className="r-gh-icon" aria-hidden="true" /><strong>{total == null ? '—' : total.toLocaleString()}</strong><span>contributions in the last year</span></div>
          <a className="r-btn r-btn-dark" href={profile.githubUrl} target="_blank" rel="noreferrer">@{profile.githubUsername} <FiArrowUpRight /></a>
        </div>
        <div className="r-gh-scroll">{days === null ? <div className="r-gh-loading">Loading contributions…</div> : <ContributionGrid days={days} />}</div>
      </BlurIn>
      <div className="r-tiles">
        {tiles.map(([v, label], i) => <BlurIn key={label} delay={i * 0.05} className="r-panel r-tile"><strong>{v ?? '—'}</strong><span>{label}</span></BlurIn>)}
      </div>
    </div>
  </section>;
}

/* ---------- Blog ---------- */

export function RefBlog() {
  return <section id="blog" className="r-section">
    <div className="r-wrap">
      <SectionHead path="blog" title="Latest writing" sub="Notes on what I learn while building with AI, automation and the web." action={blogUrl ? <a className="r-btn r-btn-dark" href={blogUrl} target="_blank" rel="noreferrer">All posts <FiArrowUpRight /></a> : null} />
      <ul className="r-posts">
        {posts.map((post, i) => {
          const Tag = post.url ? 'a' : 'div';
          return <BlurIn as="li" key={post.id} delay={i * 0.05}>
            <Tag className="r-post" {...(post.url ? { href: post.url, target: '_blank', rel: 'noreferrer' } : {})}>
              <span className="r-post-meta">{post.date}, {post.readTime}</span>
              <h3>{post.title}</h3>
              <p>{post.summary}</p>
              <FiArrowUpRight className="r-post-arrow" aria-hidden="true" />
            </Tag>
          </BlurIn>;
        })}
      </ul>
    </div>
  </section>;
}

/* ---------- Contact ---------- */

export function RefContact() {
  return <section id="contact" className="r-section">
    <div className="r-wrap r-split">
      <div className="r-head-col">
        <SectionHead path="contact" title="Let's work together" sub="Have a project, a role or an idea? Send me a message and I'll get back to you within a day." />
        <BlurIn delay={0.1} className="r-contact-alt"><span>Prefer email?</span><a href={`mailto:${profile.email}`} onClick={() => trackEvent('Contact', { destination: 'email' })}>{profile.email} <FiArrowUpRight aria-hidden="true" /></a><span className="r-contact-alt-gap">Want the details?</span><a href={profile.resumeUrl} download={profile.resumeFile} onClick={() => trackEvent('Resume click', { from: 'contact' })}>Download my resume (PDF) <FiDownload aria-hidden="true" /></a></BlurIn>
      </div>
      <BlurIn delay={0.08} className="r-form"><ContactForm /></BlurIn>
    </div>
  </section>;
}

export function RefFooter() {
  return <footer className="r-footer">
    <div className="r-wrap">
      <span>© 2026 {profile.name}</span>
      <ul>{socials.map(([label, href, I]) => <li key={label}><a href={href} {...ext(href)} aria-label={label} title={label}><I aria-hidden="true" /></a></li>)}</ul>
      <button type="button" className="r-btn r-btn-dark r-top-btn" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top <FiArrowUp aria-hidden="true" /></button>
    </div>
  </footer>;
}
