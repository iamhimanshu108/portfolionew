import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { gsap } from 'gsap';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { FiBox, FiMoon, FiSun } from 'react-icons/fi';
import { SiDocker, SiFastapi, SiGit, SiJavascript, SiLangchain, SiLinux, SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiPostgresql, SiPython, SiReact, SiTailwindcss, SiTypescript } from 'react-icons/si';
import { aboutContent } from '../data/aboutData.js';
import { experience } from '../data/experienceData.js';
import { profile } from '../data/profileData.js';
import { projects } from '../data/projectsData.js';
import { cn } from './lib/cn.js';
import { FullScreenScrollFX } from './components/ui/full-screen-scroll-fx.jsx';
import { ContactForm } from './components/ContactForm.jsx';
import { motionDuration, motionEase } from './lib/animation.js';

gsap.registerPlugin(ScrambleTextPlugin);



export const photo = new URL('../data/My.png', import.meta.url).href;
export const easeOut = motionEase;
export const navItems = [['About', '#about'], ['Experience', '#experience'], ['Projects', '#work'], ['Stack', '#stack'], ['GitHub', '#github'], ['Blog', '#blog'], ['Contact', '#contact']];
export const heroScenes = [
  { id: 'identity', label: '01 / Himanshu Kumar', headline: [['Himanshu', false], ['Kumar', true]], role: 'Software Engineer · Full-Stack & AI', intro: 'I build fast, reliable web apps, AI-powered tools, and automations with React, Next.js, Node.js, and Python.', tech: ['React', 'Next.js', 'Node.js', 'Python', 'AI Systems'], background: 'radial-gradient(circle at 78% 34%, color-mix(in srgb, var(--hero-accent) 18%, transparent), transparent 28%), linear-gradient(135deg, var(--hero-bg), color-mix(in srgb, var(--hero-bg) 78%, var(--hero-accent-2) 8%))' },
  { id: 'scroll', label: '02 / Scroll', headline: [['I build', false], ['useful products.', true]], role: 'Product Engineer', intro: 'Fast, dependable interfaces designed around the people who use them.', tech: ['React', 'Next.js', 'TypeScript', 'Product Systems', 'UX'], background: 'radial-gradient(circle at 22% 68%, color-mix(in srgb, var(--hero-accent-2) 18%, transparent), transparent 32%), linear-gradient(135deg, color-mix(in srgb, var(--hero-bg) 88%, var(--hero-accent) 7%), var(--hero-bg))' },
  { id: 'details', label: '03 / Details', headline: [['I help work', false], ['run smarter.', true]], role: 'AI Engineer', intro: 'AI workflows that connect your tools, remove repetitive tasks, and turn data into action.', tech: ['Python', 'FastAPI', 'Generative AI', 'RAG', 'Automation'], background: 'radial-gradient(circle at 74% 72%, color-mix(in srgb, var(--hero-accent) 15%, transparent), transparent 30%), linear-gradient(135deg, var(--hero-bg), color-mix(in srgb, var(--hero-bg) 82%, var(--hero-accent-2) 10%))' },
];
export const workflow = [
  ['01', 'Plan', 'Understand the problem before choosing the tools.', 'compass'],
  ['02', 'Build', 'Turn the best idea into a working, testable system.', 'brackets'],
  ['03', 'Ship', 'Get it into people’s hands with a clear path to value.', 'rocket'],
  ['04', 'Iterate', 'Learn from real usage and improve what matters most.', 'refresh'],
];
export const techGroups = [
  { title: 'Frontend', items: [['React', SiReact], ['Next.js', SiNextdotjs], ['JavaScript', SiJavascript], ['TypeScript', SiTypescript], ['Tailwind CSS', SiTailwindcss]] },
  { title: 'Backend', items: [['Node.js', SiNodedotjs], ['Python', SiPython], ['FastAPI', SiFastapi], ['REST APIs', FiBox]] },
  { title: 'AI / ML', items: [['Generative AI', SiLangchain], ['Agentic AI', SiLangchain], ['RAG', FiBox], ['LLMs', SiLangchain], ['AI Integrations', FiBox]] },
  { title: 'Databases', items: [['MongoDB', SiMongodb], ['PostgreSQL', SiPostgresql], ['MySQL', SiMysql]] },
  { title: 'DevOps & Tools', items: [['Docker', SiDocker], ['Git', SiGit], ['CI/CD', FiBox], ['Linux', SiLinux], ['n8n', FiBox]] },
];
export const projectFeatures = {
  'ats-score-analyzer': ['Compare a resume with a target role', 'Highlight missing skills', 'Suggest clear next steps'],
  'automation-router': ['Route triggers across multiple channels', 'Connect business tools through APIs', 'Run every workflow in Docker'],
  'crypto-tracker': ['Track live market prices', 'Follow trends and sentiment', 'Save personal watchlists'],
  'weather-dashboard': ['See location-aware forecasts', 'Compare with historical data', 'Get severe-weather alerts'],
};
export const aboutSkills = [
  ['Full-Stack Development', 'Web apps built with React, Next.js, Node.js, and Python.', 'brackets'],
  ['AI & Agents', 'Generative AI, RAG, LLMs, and agentic workflows.', 'compass'],
  ['Automation & DevOps', 'APIs, Docker, CI/CD, and pipelines that ship reliably.', 'rocket'],
];

export function Icon({ name, size = 18 }) {
  const paths = {
    arrow: <path d="M4 9h11m-4-4 4 4-4 4" />,
    moon: <path d="M14.4 10.7A5.6 5.6 0 0 1 5.3 1.6 5.8 5.8 0 1 0 14.4 10.7Z" />,
    sun: <><circle cx="8" cy="8" r="2.5" /><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6 13 13M13 3l-1.4 1.4M4.4 11.6 3 13" /></>,
    menu: <><path d="M2 4h12M2 8h12M2 12h12" /></>,
    close: <><path d="m3 3 10 10M13 3 3 13" /></>,
    arrowUp: <path d="M8 14V2m-4 4 4-4 4 4" />,
    compass: <><circle cx="8" cy="8" r="6" /><path d="m10.5 5.5-1.4 3.6-3.6 1.4 1.4-3.6 3.6-1.4Z" /></>,
    brackets: <><path d="M5 3 2 8l3 5M11 3l3 5-3 5M9 2 7 14" /></>,
    rocket: <><path d="M9.5 3.1c1.8-1.2 3.5-1.2 3.5-1.2s0 1.7-1.2 3.5l-3.2 3.2-2.6-.3-.3-2.6 3.8-2.6Z" /><path d="m6.1 8.9-2.6 2.6M5.1 12.9l-1.9-.1-.1-1.9M8.6 9.4l2 2" /></>,
    refresh: <path d="M13 5V2l-2 2a5.5 5.5 0 1 0 1.2 6.1" />,
    external: <><path d="M9 3h4v4M13 3 7 9" /><path d="M11 8v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4" /></>,
    x: <path d="M3 3h2.6l2.1 3.1L10.4 3H13l-4 4.8L13.2 13h-2.6L8.2 9.6 5.6 13H3l4-4.8L3 3Z" fill="currentColor" stroke="none" />,
    github: <path d="M8 1.4a6.6 6.6 0 0 0-2.1 12.9c.3.1.4-.1.4-.3v-1.2c-1.7.4-2-.8-2-.8-.3-.8-.7-1-.7-1-.6-.4 0-.4 0-.4.7.1 1 .7 1 .7.6 1 1.6.7 2 .5.1-.4.2-.7.4-.9-1.3-.1-2.7-.7-2.7-2.9 0-.6.2-1.1.6-1.5-.1-.2-.3-.8.1-1.5 0 0 .5-.2 1.6.6a5.7 5.7 0 0 1 2.9 0c1.1-.8 1.6-.6 1.6-.6.4.7.2 1.3.1 1.5.4.4.6.9.6 1.5 0 2.2-1.4 2.8-2.7 2.9.2.2.4.6.4 1.1V14c0 .2.1.4.4.3A6.6 6.6 0 0 0 8 1.4Z" fill="currentColor" stroke="none" />,
    linkedin: <path d="M3 5.2A1.2 1.2 0 1 1 3 2.8a1.2 1.2 0 0 1 0 2.4ZM2 6.7h2V13H2V6.7Zm3.3 0h1.9v.9h.1c.3-.6 1-1.1 2-1.1 2.1 0 2.5 1.4 2.5 3.2V13h-2v-2.9c0-.7 0-1.7-1-1.7s-1.1.8-1.1 1.7V13h-2V6.7Z" fill="currentColor" stroke="none" />,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

export function Reveal({ children, className, delay = 0 }) {
  const reduceMotion = useReducedMotion();
  return <motion.div className={className} initial={reduceMotion ? false : { opacity: 0, y: 20 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: motionDuration.reveal, delay, ease: easeOut }}>{children}</motion.div>;
}

export function MagneticButton({ children, className, ...props }) {
  const ref = useRef(null); const x = useSpring(0, { stiffness: 500, damping: 35 }); const y = useSpring(0, { stiffness: 500, damping: 35 }); const bounds = useRef(null);
  const updateBounds = () => { bounds.current = ref.current?.getBoundingClientRect() ?? null; };
  const move = (event) => { const box = bounds.current; if (!box) return; x.set((event.clientX - box.left - box.width / 2) * 0.12); y.set((event.clientY - box.top - box.height / 2) * 0.12); };
  return <motion.a ref={ref} className={cn('button-base inline-flex min-h-12 items-center justify-center gap-3 px-5 py-3 text-sm font-medium', className)} style={{ x, y }} onPointerEnter={updateBounds} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }} {...props}>{children}</motion.a>;
}

export function HeroBackdrop() {
  const x = useMotionValue(0); const y = useMotionValue(0); const sx = useSpring(x, { stiffness: 90, damping: 24 }); const sy = useSpring(y, { stiffness: 90, damping: 24 }); const bounds = useRef(null);
  const move = (event) => { const box = bounds.current; if (!box) return; x.set((event.clientX - box.left - box.width / 2) * 0.025); y.set((event.clientY - box.top - box.height / 2) * 0.025); };
  return <div className="hero-backdrop" onPointerEnter={(event) => { bounds.current = event.currentTarget.getBoundingClientRect(); }} onPointerMove={move}><div className="hero-grid" /><motion.div className="hero-orb hero-orb-one" style={{ x: sx, y: sy }} /><motion.div className="hero-orb hero-orb-two" style={{ x: useTransform(sx, (value) => value * -1), y: useTransform(sy, (value) => value * -1) }} /></div>;
}

export function Cursor() {
  const x = useMotionValue(-20); const y = useMotionValue(-20); const sx = useSpring(x, { stiffness: 500, damping: 40 }); const sy = useSpring(y, { stiffness: 500, damping: 40 }); const [active, setActive] = useState(false);
  useEffect(() => { if (!window.matchMedia('(pointer:fine)').matches) return undefined; const move = (event) => { x.set(event.clientX - 4); y.set(event.clientY - 4); }; const enter = () => setActive(true); const leave = () => setActive(false); window.addEventListener('pointermove', move, { passive: true }); const links = document.querySelectorAll('a,button'); links.forEach((link) => { link.addEventListener('mouseenter', enter); link.addEventListener('mouseleave', leave); }); return () => { window.removeEventListener('pointermove', move); links.forEach((link) => { link.removeEventListener('mouseenter', enter); link.removeEventListener('mouseleave', leave); }); }; }, [x, y]);
  return <><motion.div aria-hidden="true" className="custom-cursor-dot" style={{ x: sx, y: sy }} /><motion.div aria-hidden="true" className="custom-cursor-ring" style={{ x: sx, y: sy }} animate={{ scale: active ? 1.8 : 1, opacity: active ? 0.65 : 0.35 }} transition={{ duration: 0.16 }} /></>;
}

export function PhotoBlock() {
  const x = useSpring(0, { stiffness: 250, damping: 30 }); const y = useSpring(0, { stiffness: 250, damping: 30 }); const rotate = useSpring(0, { stiffness: 250, damping: 30 }); const [ready, setReady] = useState(false);
  const move = (event) => { const box = event.currentTarget.getBoundingClientRect(); x.set(((event.clientX - box.left) / box.width - 0.5) * 7); y.set(((event.clientY - box.top) / box.height - 0.5) * 7); rotate.set(((event.clientX - box.left) / box.width - 0.5) * 3); };
  return <div className="photo-float"><motion.div className="photo-frame" style={{ x, y, rotate }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); rotate.set(0); }}><motion.img className="photo-img absolute inset-0 size-full object-cover" src={photo} alt="Portrait of Himanshu Kumar" width="1254" height="1254" loading="eager" initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 1.1, ease: easeOut }} /><motion.span className="absolute inset-0 z-10 bg-accent" initial={{ y: 0 }} animate={{ y: ready ? '-100%' : 0 }} transition={{ duration: 0.7, ease: easeOut }} onAnimationComplete={() => setReady(true)} aria-hidden="true" /><span className="photo-caption">/ 01 — Himanshu Kumar</span></motion.div><motion.span className="photo-badge" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.45, ease: easeOut }}><span className="status-dot" />Available for work</motion.span></div>;
}

export function ThemeIcon({ dark }) { return dark ? <FiSun aria-hidden="true" size={17} /> : <FiMoon aria-hidden="true" size={17} />; }

export function ScrambleText({ children, className }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    if (!ref.current || reduceMotion) return undefined;
    const text = ref.current.textContent;
    const tween = gsap.to(ref.current, { duration: motionDuration.reveal, ease: 'power2.out', scrambleText: { text, chars: 'upperAndLowerCase', speed: 0.45 } });
    return () => tween.kill();
  }, [reduceMotion]);
  return <span ref={ref} className={className}>{children}</span>;
}

export function TechIcon({ IconComponent }) {
  return <IconComponent aria-hidden="true" />;
}

export function trackEvent(name, props = {}) {
  if (typeof window !== 'undefined' && typeof window.plausible === 'function') {
    window.plausible(name, { props });
  }
}

export function StackMarqueeRow({ items, reverse = false }) {
  const renderItems = (duplicate = false) => <div className={cn('stack-marquee-set', duplicate && 'stack-marquee-duplicate')} aria-hidden={duplicate}>{items.map(([name, IconComponent], index) => <span className="stack-marquee-item" key={`${name}-${duplicate ? 'duplicate' : 'visible'}-${index}`}><TechIcon IconComponent={IconComponent} />{name}</span>)}</div>;
  return <div className={cn('stack-marquee-row', reverse && 'is-reverse')}><div className="stack-marquee-track">{renderItems()}{renderItems(true)}</div></div>;
}

export function StackSectionContent() {
  const marqueeItems = techGroups.flatMap((group) => group.items);
  return <div className="stack-content"><div className="stack-marquee" aria-label="Technology stack marquee"><StackMarqueeRow items={marqueeItems} /><StackMarqueeRow items={[...marqueeItems].reverse()} reverse /></div></div>;
}

export function HeroHeadline({ words }) {
  const reduceMotion = useReducedMotion();
  return <h1>{words.map(([word, gradient], index) => <motion.span key={word} className={gradient ? 'gradient-text' : undefined} initial={reduceMotion ? false : { opacity: 0, y: 32, filter: 'blur(10px)' }} animate={reduceMotion ? undefined : { opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.7, delay: 0.08 + index * 0.09, ease: easeOut }}>{word}{index < words.length - 1 ? ' ' : ''}</motion.span>)}</h1>;
}

export function AboutHeading() {
  const reduceMotion = useReducedMotion();
  const words = [['Useful', false], ['complexity,', false], ['made', false], ['clear.', true]];
  return <h2 className="about-heading">{words.map(([word, gradient], index) => <motion.span key={word} className={gradient ? 'gradient-text' : undefined} initial={reduceMotion ? false : { opacity: 0, y: 24 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.7 }} transition={{ duration: 0.5, delay: index * 0.07, ease: easeOut }}>{word}{index < words.length - 1 ? ' ' : ''}</motion.span>)}</h2>;
}

export function AboutSkills() {
  const reduceMotion = useReducedMotion();
  return <div className="about-skill-list">{aboutSkills.map(([title, text, icon], index) => <motion.article key={title} className="about-skill-card" initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.45, delay: index * 0.1, ease: easeOut }}><span className="about-skill-icon"><Icon name={icon} size={17} /></span><div><h3>{title}</h3><p>{text}</p></div></motion.article>)}</div>;
}

export function HeroTechMarquee({ items }) {
  return <div className="hero-tech page-grid"><span className="hero-tech-label">Built with</span><div className="hero-tech-window"><div className="hero-tech-track">{[...items, ...items].map((item, index) => <span key={`${item}-${index}`}>{item}</span>)}</div></div></div>;
}

export function projectCategory(project) {
  if (project.technologies.some((technology) => /generative ai|agentic ai|\brag\b|\bllms?\b|ai integrations/i.test(technology))) return 'AI';
  if (project.technologies.some((technology) => /automation|docker|fastapi/i.test(technology))) return 'Automation';
  return 'Full-Stack';
}

export const projectImpact = {
  'ats-score-analyzer': 'Turns a long resume review into clear next steps.',
  'automation-router': 'One routing layer for everyday business workflows.',
  'crypto-tracker': 'Market data that is easy to read and act on at a glance.',
  'weather-dashboard': 'Forecasts and alerts tailored to where you are.',
};

export function ProjectCard({ project, index, onOpen }) {
  const [spot, setSpot] = useState({ x: 50, y: 50 }); const [tilt, setTilt] = useState({ x: 0, y: 0 }); const bounds = useRef(null);
  const move = (event) => { if (!bounds.current) bounds.current = event.currentTarget.getBoundingClientRect(); const box = bounds.current; const px = (event.clientX - box.left) / box.width; const py = (event.clientY - box.top) / box.height; setSpot({ x: px * 100, y: py * 100 }); setTilt({ x: (0.5 - py) * 5, y: (px - 0.5) * 5 }); };
  return <motion.article className={cn('project-card group', index === 0 && 'project-card-featured')} layout initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 14 }} transition={{ duration: 0.4, ease: easeOut }} style={{ '--spot-x': `${spot.x}%`, '--spot-y': `${spot.y}%`, rotateX: tilt.x, rotateY: tilt.y }} onPointerMove={move} onPointerLeave={() => { bounds.current = null; setTilt({ x: 0, y: 0 }); }}><button className="project-open" type="button" onClick={() => onOpen(project)} aria-label={`Open case study for ${project.title}`}><div className="project-image"><img src={project.imageUrl} alt={`${project.title} project screenshot`} loading="lazy" width="1200" height="800" /><div className="project-image-overlay"><span>{String(index + 1).padStart(2, '0')}</span><Icon name="arrow" /></div></div><div className="project-content"><div className="project-meta"><span>{projectCategory(project)}</span></div><h3>{project.title}</h3><p>{projectImpact[project.id] ?? project.description}</p><ul className="project-features">{(projectFeatures[project.id] ?? []).map((feature) => <li key={feature}>{feature}</li>)}</ul><div className="tag-row">{project.technologies.slice(0, 3).map((technology) => <span key={technology}>{technology}</span>)}</div></div></button><div className="project-actions"><a href={project.liveUrl} target="_blank" rel="noreferrer" onClick={(event) => { event.stopPropagation(); trackEvent('Project link click', { project: project.title, destination: 'live' }); }}>Live <Icon name="external" size={14} /></a><a href={project.repoUrl} target="_blank" rel="noreferrer" onClick={(event) => { event.stopPropagation(); trackEvent('Project link click', { project: project.title, destination: 'github' }); }}>GitHub <Icon name="external" size={14} /></a></div></motion.article>;
}

export function ProjectModal({ project, onClose }) {
  useEffect(() => { if (!project) return undefined; const closeOnEscape = (event) => { if (event.key === 'Escape') onClose(); }; document.body.style.overflow = 'hidden'; window.addEventListener('keydown', closeOnEscape); return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', closeOnEscape); }; }, [project, onClose]);
  if (!project) return null;
  return <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.currentTarget === event.target) onClose(); }}><motion.div className="case-modal" role="dialog" aria-modal="true" aria-labelledby="case-study-title" initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 14, scale: 0.98 }}><button className="modal-close" type="button" onClick={onClose} aria-label="Close case study"><Icon name="close" /></button><img src={project.imageUrl} alt="" /><div className="modal-copy"><span className="eyebrow">Case study / {projectCategory(project)}</span><h2 id="case-study-title">{project.title}</h2><p>{project.description}</p><div className="modal-detail-grid"><div><span>Problem</span><strong>Make a complex task easier to understand and act on.</strong></div><div><span>Solution</span><strong>A focused interface with smart automation under the hood.</strong></div><div><span>Stack</span><strong>{project.technologies.join(' · ')}</strong></div><div><span>Result</span><strong>{projectImpact[project.id] ?? 'A practical system built for repeat use.'}</strong></div></div><div className="project-actions modal-actions"><a href={project.liveUrl} target="_blank" rel="noreferrer">Open live <Icon name="external" size={14} /></a><a href={project.repoUrl} target="_blank" rel="noreferrer">View GitHub <Icon name="external" size={14} /></a></div></div></motion.div></motion.div>;
}

export function ContactSection() {
  const [toast, setToast] = useState('');
  const copyEmail = async () => { try { await navigator.clipboard.writeText(profile.email); setToast('Copied!'); } catch { setToast('Copy failed — use the email link'); } window.setTimeout(() => setToast(''), 2200); };
  return <section id="contact" className="contact-section contact-section-polished"><div className="page-grid contact-grid"><Reveal className="contact-copy"><span className="eyebrow">~/contact</span><h2>Let’s build<br /><span className="gradient-text">something</span><br />together.</h2><p className="contact-intro">Have a product idea, an AI workflow to automate, or a frontend that needs polish? I’d love to hear what you’re working on.</p><p className="availability-note"><span className="status-dot" />Open to freelance projects and full-time roles</p><div className="contact-details"><a href={`mailto:${profile.email}`} onClick={() => trackEvent('Contact', { destination: 'email' })}>{profile.email}</a><button type="button" className="copy-email" onClick={copyEmail}>Copy email</button><span>{profile.location}</span></div><div className="contact-links"><a className="contact-card" href={`mailto:${profile.email}`} aria-label="Email Himanshu"><span className="contact-card-icon">@</span><span>Email</span><span className="contact-card-arrow" aria-hidden="true">↗</span></a><a className="contact-card" href={profile.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><span className="contact-card-icon">in</span><span>LinkedIn</span><span className="contact-card-arrow" aria-hidden="true">↗</span></a><a className="contact-card" href={profile.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub profile"><span className="contact-card-icon">GH</span><span>GitHub</span><span className="contact-card-arrow" aria-hidden="true">↗</span></a><a className="contact-card" href={profile.resumeUrl} target="_blank" rel="noreferrer" aria-label="Download resume" onClick={() => trackEvent('Resume click')}><span className="contact-card-icon">CV</span><span>Resume</span><span className="contact-card-arrow" aria-hidden="true">↗</span></a></div></Reveal><Reveal delay={0.08} className="contact-form-wrap"><ContactForm /></Reveal></div>{toast && <div className="toast" role="status" aria-live="polite">{toast}</div>}</section>;
}

function commitHash(input) {
  let h = 2166136261;
  for (const ch of input) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return (h >>> 0).toString(16).padStart(8, '0').slice(0, 7);
}

export function Timeline() {
  const ref = useRef(null); const { scrollYProgress } = useScroll({ target: ref, offset: ['start 72%', 'end 38%'] }); const scaleY = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  return <div ref={ref} className="timeline"><div className="timeline-rail"><motion.div style={{ scaleY }} /></div>{experience.map((item, index) => <Reveal key={item.id} delay={index * 0.08} className="timeline-item"><span className="timeline-dot" /><div className="timeline-header"><span><span className="commit-hash">{commitHash(item.id)}</span>{index === 0 && <span className="commit-head">(HEAD -&gt; main)</span>}{item.period}</span><span>0{index + 1}</span></div><h3>{item.role} <em>at</em> {item.company}</h3><ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul></Reveal>)}</div>;
}

