import * as UI from './portfolio-primitives.jsx';
const { navItems, Icon, Cursor, ThemeIcon, trackEvent, ProjectModal } = UI;
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { profile } from '../data/profileData.js';
import { cn } from './lib/cn.js';
import { AboutPage, ContactPage, ExperiencePage, HomePage, StackPage, WorkPage } from './sections/SectionPages.jsx';
import { createRoot } from 'react-dom/client';
import './index.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [dark, setDark] = useState(() => { const stored = localStorage.getItem('hky-theme'); return stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches; });
  const [menuOpen, setMenuOpen] = useState(false); const [active, setActive] = useState('home'); const [filter, setFilter] = useState('All'); const [selectedProject, setSelectedProject] = useState(null); const [formState, setFormState] = useState({ type: 'idle', message: '' }); const [toast, setToast] = useState(''); const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll(); const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  useMotionValueEvent(scrollY, 'change', (latest) => { const next = latest > 32; setScrolled((current) => current === next ? current : next); });
  useEffect(() => { const frame = window.requestAnimationFrame(() => setIsLoading(false)); return () => window.cancelAnimationFrame(frame); }, []);
  useEffect(() => { const form = document.querySelector('.contact-form'); if (!form || form.querySelector('[name="website"]')) return undefined; const field = document.createElement('input'); field.name = 'website'; field.tabIndex = -1; field.autocomplete = 'off'; field.className = 'honeypot'; form.appendChild(field); return () => field.remove(); }, []);
  useEffect(() => { document.documentElement.classList.toggle('dark', dark); localStorage.setItem('hky-theme', dark ? 'dark' : 'light'); }, [dark]);
  useEffect(() => { const stored = localStorage.getItem('hky-theme'); if (stored) return undefined; const media = window.matchMedia('(prefers-color-scheme: dark)'); const change = (event) => setDark(event.matches); media.addEventListener('change', change); return () => media.removeEventListener('change', change); }, []);
  useEffect(() => { const sections = ['home', 'about', 'stack', 'work', 'experience', 'contact'].map((id) => document.getElementById(id)).filter(Boolean); const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-25% 0px -60% 0px' }); sections.forEach((section) => observer.observe(section)); return () => observer.disconnect(); }, []);
  const copyEmail = async () => { try { await navigator.clipboard.writeText(profile.email); setToast('Email copied'); } catch { setToast('Copy failed â€” use the email link'); } window.setTimeout(() => setToast(''), 2200); };
  const submitContact = (event) => { event.preventDefault(); const form = new FormData(event.currentTarget); const email = String(form.get('email') || ''); const message = String(form.get('message') || ''); if (form.get('website')) return; if (!email || !message || !event.currentTarget.checkValidity()) { setFormState({ type: 'error', message: 'Add a valid email and a short message.' }); return; } setFormState({ type: 'loading', message: 'Preparing your messageâ€¦' }); trackEvent('Contact form submit'); try { const subject = encodeURIComponent(`Project enquiry from ${form.get('name')}`); const body = encodeURIComponent(`${message}\n\nReply to: ${email}`); window.setTimeout(() => { window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`; setFormState({ type: 'success', message: 'Opening your email appâ€¦' }); }, 350); } catch { setFormState({ type: 'error', message: 'Something went wrong. Please email me directly.' }); } };
  const border = 'border-app-line'; const muted = 'text-app-muted';
  if (isLoading) return <div className="app-loader" role="status" aria-label="Loading portfolio"><span className="loader-mark">H:</span></div>;
  return <div className="site-shell min-h-dvh bg-app-bg text-app-text">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <motion.div className="scroll-progress" style={{ scaleX: progressScale }} aria-hidden="true" />
    <header className={cn('site-nav-wrap', scrolled && 'is-scrolled')}><nav className={cn('site-nav', border)} aria-label="Main navigation"><a href="#home" className="brand" onClick={() => setMenuOpen(false)}>Himanshu</a><div className="desktop-nav">{navItems.map(([label, href]) => <a className={cn(active === href.slice(1) && 'is-active')} key={href} href={href}>{label}</a>)}</div><div className="nav-actions"><button className="theme-toggle" type="button" onClick={() => setDark((value) => !value)} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`} aria-pressed={dark}><ThemeIcon dark={dark} /></button><button className="menu-toggle" type="button" onClick={() => setMenuOpen((value) => !value)} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen}><Icon name={menuOpen ? 'close' : 'menu'} /></button></div></nav><AnimatePresence>{menuOpen && <motion.div className="mobile-menu" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>{navItems.map(([label, href], index) => <motion.a key={href} href={href} onClick={() => setMenuOpen(false)} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.04 }}>{label}<Icon name="arrow" size={15} /></motion.a>)}</motion.div>}</AnimatePresence></header>
    <main id="main-content">
      <HomePage />
      <AboutPage />
      <StackPage />
      <WorkPage filter={filter} setFilter={setFilter} onOpen={setSelectedProject} />
      <ExperiencePage />
      <ContactPage submitContact={submitContact} formState={formState} copyEmail={copyEmail} />
    </main>
    <footer className={cn('site-footer page-grid', border, muted)}><span>Â© 2026 Himanshu Yadav</span><button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top <Icon name="arrowUp" size={14} /></button></footer>
    {toast && <div className="toast" role="status" aria-live="polite">{toast}</div>}
    <AnimatePresence>{selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}</AnimatePresence>
    <Cursor />
  </div>;
}

const rootElement = document.getElementById('root');
const root = rootElement._hkyRoot ?? createRoot(rootElement);
rootElement._hkyRoot = root;
root.render(<App />);
