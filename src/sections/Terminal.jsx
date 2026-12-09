import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { FiArrowUpRight, FiFileText, FiGithub, FiLinkedin, FiMail, FiMoon, FiSun, FiMenu, FiX } from 'react-icons/fi';
import { FaXTwitter } from 'react-icons/fa6';
import { SiDocker, SiFastapi, SiGit, SiJavascript, SiLangchain, SiLinux, SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiPostgresql, SiPython, SiReact, SiTailwindcss, SiTypescript } from 'react-icons/si';
import { aboutContent } from '../../data/aboutData.js';
import { experience } from '../../data/experienceData.js';
import { profile } from '../../data/profileData.js';
import { projects } from '../../data/projectsData.js';
import { ContactForm } from '../components/ContactForm.jsx';

export const photo = new URL('../../data/My.png', import.meta.url).href;

export const navItems = [
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Stack', '#stack'],
  ['Stats', '#stats'],
  ['Contact', '#contact'],
];

const socials = [
  ['GitHub', profile.githubUrl, FiGithub],
  ['LinkedIn', profile.linkedinUrl, FiLinkedin],
  ['X', profile.xUrl, FaXTwitter],
  ['Email', `mailto:${profile.email}`, FiMail],
  ['Resume', profile.resumeUrl, FiFileText],
];

const stack = [
  { dir: 'frontend', items: [['React', SiReact], ['Next.js', SiNextdotjs], ['JavaScript', SiJavascript], ['TypeScript', SiTypescript], ['Tailwind CSS', SiTailwindcss]] },
  { dir: 'backend', items: [['Node.js', SiNodedotjs], ['Python', SiPython], ['FastAPI', SiFastapi]] },
  { dir: 'ai', items: [['Generative AI', SiLangchain], ['Agentic AI', SiLangchain], ['RAG / LLMs', SiLangchain]] },
  { dir: 'databases', items: [['MongoDB', SiMongodb], ['PostgreSQL', SiPostgresql], ['MySQL', SiMysql]] },
  { dir: 'devops', items: [['Docker', SiDocker], ['Git', SiGit], ['Linux', SiLinux]] },
];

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

/** Deterministic 7-char "commit hash" from a string. */
function shortHash(input) {
  let h = 2166136261;
  for (const ch of input) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return (h >>> 0).toString(16).padStart(8, '0').slice(0, 7);
}

export function BootScreen({ onDone }) {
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

  return <div className="boot" role="status" aria-label="Loading portfolio">
    <pre>{bootLines.slice(0, count).map((line, i) => <div key={i}>{line.startsWith('[  OK  ]') ? <><span className="ok">[  OK  ]</span>{line.slice(8)}</> : line}</div>)}<span className="caret" /></pre>
    <p className="boot-skip">press any key to skip</p>
  </div>;
}

export function Nav({ dark, setDark }) {
  const [open, setOpen] = useState(false);
  return <header className="nav-wrap">
    <nav className="nav container" aria-label="Main navigation">
      <a href="#home" className="nav-brand"><span className="accent">~</span>/himanshu</a>
      <div className="nav-links">{navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div>
      <div className="nav-actions">
        <button type="button" className="icon-btn" onClick={() => setDark((d) => !d)} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}>{dark ? <FiSun /> : <FiMoon />}</button>
        <button type="button" className="icon-btn nav-menu" onClick={() => setOpen((o) => !o)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>{open ? <FiX /> : <FiMenu />}</button>
      </div>
    </nav>
    {open && <div className="nav-mobile container">{navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}><span className="accent">cd</span> ~/{label.toLowerCase()}</a>)}</div>}
  </header>;
}

function Reveal({ children, className, delay = 0, as = 'div' }) {
  const reduceMotion = useReducedMotion();
  const Tag = motion[as];
  return <Tag className={className} initial={reduceMotion ? false : { opacity: 0, y: 16 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</Tag>;
}

function SectionHead({ path, title, desc }) {
  return <Reveal className="section-head">
    <span className="path">~/{path}</span>
    <h2>{title}</h2>
    {desc && <p>{desc}</p>}
  </Reveal>;
}

export function Hero() {
  return <section id="home" className="hero container">
    <div className="hero-copy">
      <Reveal><p className="prompt"><span className="accent">guest@himanshu</span>:<span className="blue">~</span>$ whoami</p></Reveal>
      <Reveal delay={0.05} as="h1">{profile.name}</Reveal>
      <Reveal delay={0.1}><p className="hero-role">Full-Stack &amp; AI Developer</p></Reveal>
      <Reveal delay={0.15}><p className="hero-bio">{aboutContent.specialization}</p></Reveal>
      <Reveal delay={0.2}><p className="hero-tag"><span className="muted">#</span> I automate the boring stuff ;)</p></Reveal>
      <Reveal delay={0.25} className="socials">
        {socials.map(([label, href, Icon]) => <a key={label} href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer" aria-label={label} title={label}><Icon /></a>)}
      </Reveal>
    </div>
    <Reveal delay={0.1} className="hero-photo">
      <div className="window">
        <div className="window-bar"><span /><span /><span /><em>himanshu.png</em></div>
        <img src={photo} alt={`Portrait of ${profile.name}`} width="1254" height="1254" loading="eager" />
      </div>
    </Reveal>
  </section>;
}

export function Experience() {
  return <section id="experience" className="section container">
    <SectionHead path="experience" title="Where I've worked" desc="git log --oneline --graph, but for my career." />
    <ol className="gitlog">
      {experience.map((item, i) => <Reveal as="li" key={item.id} delay={i * 0.06} className="commit">
        <div className="commit-meta">
          <span className="hash">{shortHash(item.id)}</span>
          {i === 0 && <span className="head">(HEAD -&gt; main)</span>}
          <span className="date">{item.period}</span>
        </div>
        <h3>{item.role} <span className="muted">@</span> <span className="accent">{item.company}</span></h3>
        <ul>{item.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
      </Reveal>)}
    </ol>
  </section>;
}

export function Projects() {
  return <section id="projects" className="section container">
    <SectionHead path="projects" title="Things I've built" desc="Products and tools I've shipped, from AI to automation." />
    <div className="project-grid">
      {projects.map((p, i) => <Reveal as="article" key={p.id} delay={i * 0.05} className="card project">
        <div className="project-img"><img src={p.imageUrl} alt={`${p.title} screenshot`} loading="lazy" width="1200" height="800" /></div>
        <div className="project-body">
          <div className="project-top"><h3>{p.title}</h3><span className="status"><span className="dot" />{p.status}</span></div>
          <p>{p.description}</p>
          <ul className="tech">{p.technologies.map((t) => <li key={t}>{t}</li>)}</ul>
          <div className="btn-row">
            <a className="btn" href={p.liveUrl} target="_blank" rel="noreferrer">[ Live <FiArrowUpRight /> ]</a>
            <a className="btn" href={p.repoUrl} target="_blank" rel="noreferrer">[ GitHub <FiGithub /> ]</a>
          </div>
        </div>
      </Reveal>)}
    </div>
  </section>;
}

export function Stack() {
  return <section id="stack" className="section container">
    <SectionHead path="stack" title="What I work with" desc="ls -R ~/stack" />
    <div className="stack-grid">
      {stack.map((group, i) => <Reveal key={group.dir} delay={i * 0.05} className="card stack-group">
        <span className="stack-dir"><span className="blue">{group.dir}/</span></span>
        <ul>{group.items.map(([name, Icon]) => <li key={name}><Icon aria-hidden="true" />{name}</li>)}</ul>
      </Reveal>)}
    </div>
  </section>;
}

function useGitHubStats() {
  const [stats, setStats] = useState(null);
  useEffect(() => {
    let cancelled = false;
    fetch(`https://api.github.com/users/${profile.githubUsername}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (!cancelled && d) setStats({ repos: d.public_repos, followers: d.followers }); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);
  return stats;
}

export function Stats() {
  const gh = useGitHubStats();
  const items = [
    [gh?.repos ?? '—', 'public repos', profile.githubUrl, 'GitHub'],
    [gh?.followers ?? '—', 'GitHub followers', profile.githubUrl, 'GitHub'],
    [projects.length, 'shipped projects', '#projects', 'Projects'],
    [experience.length, 'roles at BizSkill', '#experience', 'Experience'],
  ];
  return <section id="stats" className="section container">
    <SectionHead path="stats" title="By the numbers" desc="A quick snapshot, pulled live where possible." />
    <div className="stats-grid">
      {items.map(([value, label, href, linkLabel], i) => <Reveal key={label} delay={i * 0.05} className="card stat">
        <strong>{value}</strong>
        <span>{label}</span>
        <a href={href} target={href.startsWith('#') ? undefined : '_blank'} rel="noreferrer">{linkLabel} <FiArrowUpRight /></a>
      </Reveal>)}
    </div>
  </section>;
}

export function Contact() {
  return <section id="contact" className="section container">
    <SectionHead path="contact" title="Let's talk" desc="Open to freelance and full-time roles. Say hi." />
    <div className="contact-grid">
      <Reveal className="card contact-info">
        <p className="prompt"><span className="accent">$</span> cat contact.txt</p>
        <dl>
          <div><dt>email</dt><dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd></div>
          <div><dt>location</dt><dd>{profile.location}</dd></div>
          <div><dt>status</dt><dd><span className="dot" /> available</dd></div>
        </dl>
        <div className="btn-row">
          <a className="btn" href={profile.resumeUrl} target="_blank" rel="noreferrer">[ Resume <FiArrowUpRight /> ]</a>
          <a className="btn" href={profile.linkedinUrl} target="_blank" rel="noreferrer">[ LinkedIn <FiArrowUpRight /> ]</a>
        </div>
      </Reveal>
      <Reveal delay={0.08} className="card"><ContactForm /></Reveal>
    </div>
  </section>;
}

export function Footer() {
  return <footer className="footer container">
    <span>© {new Date().getFullYear()} {profile.name}. Built with React &amp; Vite.</span>
    <div className="socials small">
      {socials.map(([label, href, Icon]) => <a key={label} href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer" aria-label={label}><Icon /></a>)}
    </div>
  </footer>;
}
