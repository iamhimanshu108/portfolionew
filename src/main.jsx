import * as UI from './portfolio-primitives.jsx';
const { navItems, Icon, Cursor, ThemeIcon, ProjectModal, ContactSection } = UI;
import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { profile } from '../data/profileData.js';
import { cn } from './lib/cn.js';
import { AboutPage, ExperiencePage, HomePage, StackPage, WorkPage } from './sections/SectionPages.jsx';
import { BlogPage, BootLoader, GitHubPage } from './sections/ExtraSections.jsx';
import { createRoot } from 'react-dom/client';
import './index.css';

function App() {
  const [isLoading, setIsLoading] = useState(() => sessionStorage.getItem('hky-booted') !== '1');
  const finishBoot = useCallback(() => { sessionStorage.setItem('hky-booted', '1'); setIsLoading(false); }, []);
  const [dark, setDark] = useState(() => { const stored = localStorage.getItem('hky-theme'); return stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches; });
  const [menuOpen, setMenuOpen] = useState(false); const [active, setActive] = useState('home'); const [filter, setFilter] = useState('All'); const [selectedProject, setSelectedProject] = useState(null); const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll(); const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  useMotionValueEvent(scrollY, 'change', (latest) => { const next = latest > 32; setScrolled((current) => current === next ? current : next); });
  useEffect(() => { document.documentElement.classList.toggle('dark', dark); localStorage.setItem('hky-theme', dark ? 'dark' : 'light'); }, [dark]);
  useEffect(() => { const stored = localStorage.getItem('hky-theme'); if (stored) return undefined; const media = window.matchMedia('(prefers-color-scheme: dark)'); const change = (event) => setDark(event.matches); media.addEventListener('change', change); return () => media.removeEventListener('change', change); }, []);
  useEffect(() => { const sections = ['home', 'about', 'experience', 'work', 'stack', 'github', 'blog', 'contact'].map((id) => document.getElementById(id)).filter(Boolean); const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-25% 0px -60% 0px' }); sections.forEach((section) => observer.observe(section)); return () => observer.disconnect(); }, [isLoading]);
  const border = 'border-app-line'; const muted = 'text-app-muted';
  if (isLoading) return <BootLoader onDone={finishBoot} />;
  return <div className="site-shell min-h-dvh bg-app-bg text-app-text">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <motion.div className="scroll-progress" style={{ scaleX: progressScale }} aria-hidden="true" />
    <header className={cn('site-nav-wrap', scrolled && 'is-scrolled')}><nav className={cn('site-nav', border)} aria-label="Main navigation"><a href="#home" className="brand brand-path" onClick={() => setMenuOpen(false)}><span>~</span>/himanshu</a><div className="desktop-nav">{navItems.map(([label, href]) => <a className={cn(active === href.slice(1) && 'is-active')} key={href} href={href}>{label}</a>)}</div><div className="nav-actions"><button className="theme-toggle" type="button" onClick={() => setDark((value) => !value)} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`} aria-pressed={dark}><ThemeIcon dark={dark} /></button><button className="menu-toggle" type="button" onClick={() => setMenuOpen((value) => !value)} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen}><Icon name={menuOpen ? 'close' : 'menu'} /></button></div></nav><AnimatePresence>{menuOpen && <motion.div className="mobile-menu" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>{navItems.map(([label, href], index) => <motion.a key={href} href={href} onClick={() => setMenuOpen(false)} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.04 }}>{label}<Icon name="arrow" size={15} /></motion.a>)}</motion.div>}</AnimatePresence></header>
    <main id="main-content">
      <HomePage />
      <AboutPage />
      <ExperiencePage />
      <WorkPage filter={filter} setFilter={setFilter} onOpen={setSelectedProject} />
      <StackPage />
      <GitHubPage />
      <BlogPage />
      <ContactSection />
    </main>
    <footer className={cn('site-footer page-grid', border, muted)}><span>© 2026 Himanshu Yadav</span><button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top <Icon name="arrowUp" size={14} /></button></footer>
    <AnimatePresence>{selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}</AnimatePresence>
    <Cursor />
  </div>;
}

const rootElement = document.getElementById('root');
const root = rootElement._hkyRoot ?? createRoot(rootElement);
rootElement._hkyRoot = root;
root.render(<App />);
