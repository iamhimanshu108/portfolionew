import * as UI from './portfolio-primitives.jsx';
const { navItems, Icon, ThemeIcon } = UI;
import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { FiArrowUpRight } from 'react-icons/fi';
import { profile } from '../data/profileData.js';
import { cn } from './lib/cn.js';
import { BootLoader } from './sections/ExtraSections.jsx';
import { ScrambleHover, RefAbout, RefBlog, RefContact, RefExperience, RefFooter, RefGitHub, RefHero, RefProjects, RefStack } from './sections/RefSections.jsx';
import { createRoot } from 'react-dom/client';
import './index.css';
import './ref.css';

function App() {
  const [isLoading, setIsLoading] = useState(() => sessionStorage.getItem('hky-booted') !== '1');
  const finishBoot = useCallback(() => { sessionStorage.setItem('hky-booted', '1'); setIsLoading(false); }, []);
  const [dark, setDark] = useState(() => localStorage.getItem('hky-theme-v2') !== 'light');
  const [menuOpen, setMenuOpen] = useState(false); const [active, setActive] = useState('home'); const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (latest) => { const next = latest > 32; setScrolled((current) => current === next ? current : next); });
  useEffect(() => { document.documentElement.classList.toggle('dark', dark); localStorage.setItem('hky-theme-v2', dark ? 'dark' : 'light'); }, [dark]);
  useEffect(() => { const sections = ['home', 'about', 'experience', 'work', 'stack', 'github', 'blog', 'contact'].map((id) => document.getElementById(id)).filter(Boolean); const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-25% 0px -60% 0px' }); sections.forEach((section) => observer.observe(section)); return () => observer.disconnect(); }, [isLoading]);
  if (isLoading) return <BootLoader onDone={finishBoot} />;
  return <div className="site-shell ref-site min-h-dvh">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className={cn('r-nav', scrolled && 'is-scrolled', menuOpen && 'is-open')}>
      <nav className="r-nav-inner" aria-label="Main navigation">
        <a href="#home" className="r-brand" onClick={() => setMenuOpen(false)}>~/himanshu</a>
        <div className="r-nav-links">{navItems.map(([label, href]) => <a className={cn(active === href.slice(1) && 'is-active')} key={href} href={href}><ScrambleHover text={label} /></a>)}</div>
        <div className="r-nav-actions">
          <button className="r-icon-btn" type="button" onClick={() => setDark((value) => !value)} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`} aria-pressed={dark}><ThemeIcon dark={dark} /></button>
          <a className="r-btn r-btn-dark r-nav-cta" href={profile.resumeUrl} target="_blank" rel="noreferrer">Resume <FiArrowUpRight /></a>
          <button className="r-icon-btn r-menu-btn" type="button" onClick={() => setMenuOpen((value) => !value)} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
        </div>
      </nav>
      <AnimatePresence>{menuOpen && <motion.div className="r-mobile-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>{navItems.map(([label, href], index) => <motion.a key={href} href={href} onClick={() => setMenuOpen(false)} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.035 }}><span>{label}</span><FiArrowUpRight /></motion.a>)}<a href={profile.resumeUrl} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}><span>Resume</span><FiArrowUpRight /></a></motion.div>}</AnimatePresence>
    </header>
    <main id="main-content">
      <RefHero />
      <RefAbout />
      <RefExperience />
      <RefProjects />
      <RefStack />
      <RefGitHub />
      <RefBlog />
      <RefContact />
    </main>
    <RefFooter />
  </div>;
}

const rootElement = document.getElementById('root');
const root = rootElement._hkyRoot ?? createRoot(rootElement);
rootElement._hkyRoot = root;
root.render(<App />);
