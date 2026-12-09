import { useCallback, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BootScreen, Contact, Experience, Footer, Hero, Nav, Projects, Stack, Stats } from './sections/Terminal.jsx';
import './index.css';

function App() {
  const [booted, setBooted] = useState(() => sessionStorage.getItem('hky-booted') === '1');
  const [dark, setDark] = useState(() => (localStorage.getItem('hky-theme') ?? 'dark') === 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('hky-theme', dark ? 'dark' : 'light');
  }, [dark]);

  const finishBoot = useCallback(() => { sessionStorage.setItem('hky-booted', '1'); setBooted(true); }, []);

  if (!booted) return <BootScreen onDone={finishBoot} />;

  return <div className="site">
    <a className="skip-link" href="#main">Skip to content</a>
    <Nav dark={dark} setDark={setDark} />
    <main id="main">
      <Hero />
      <Experience />
      <Projects />
      <Stack />
      <Stats />
      <Contact />
    </main>
    <Footer />
  </div>;
}

const rootElement = document.getElementById('root');
const root = rootElement._hkyRoot ?? createRoot(rootElement);
rootElement._hkyRoot = root;
root.render(<App />);
