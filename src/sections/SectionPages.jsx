import { AnimatePresence, motion } from 'motion/react';
import { aboutContent } from '../../data/aboutData.js';
import { profile } from '../../data/profileData.js';
import { projects } from '../../data/projectsData.js';
import { FullScreenScrollFX } from '../components/ui/full-screen-scroll-fx.jsx';
import * as UI from '../portfolio-primitives.jsx';
import { motionDuration, motionEase } from '../lib/animation.js';
import { cn } from '../lib/cn.js';

const { AboutHeading, AboutSkills, Reveal, HeroBackdrop, HeroHeadline, ScrambleText, MagneticButton, Icon, PhotoBlock, HeroTechMarquee, StackSectionContent, ProjectCard, Timeline, trackEvent } = UI;
const easeOut = motionEase;
const workflow = [
  ['01', 'Plan', 'Make the problem legible before choosing the tools.', 'compass'],
  ['02', 'Build', 'Turn the sharpest idea into a useful, testable system.', 'brackets'],
  ['03', 'Ship', 'Put the work in people’s hands with a clear path to value.', 'rocket'],
  ['04', 'Iterate', 'Listen to the signal, then improve what matters most.', 'refresh'],
];

export function HomePage() {
  return <section id="home" className="hero-section"><FullScreenScrollFX sections={UI.heroScenes}>{({ section }) => <><HeroBackdrop /><div className="page-grid hero-inner"><div className="hero-copy"><AnimatePresence mode="wait" initial={false}><motion.div key={section.id} className="hero-scene-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35, ease: easeOut }}><HeroHeadline words={section.headline} /><motion.p className="hero-role" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}><ScrambleText>{section.role}</ScrambleText><span className="typing-caret" /></motion.p><p className="hero-intro">{section.intro}</p><div className="hero-actions"><MagneticButton href="#work" className="button-primary" onClick={() => trackEvent('Contact', { destination: 'projects' })}>View projects <Icon name="arrow" size={16} /></MagneticButton><MagneticButton href="#contact" className="button-ghost" onClick={() => trackEvent('Contact', { destination: 'contact' })}>Contact me <Icon name="arrow" size={15} /></MagneticButton></div></motion.div></AnimatePresence></div><PhotoBlock /></div><HeroTechMarquee items={section.tech} /></>}</FullScreenScrollFX></section>;
}

export function AboutPage() {
  return <section id="about" className="section-block about-section"><div className="page-grid about-layout"><div className="about-main"><Reveal><span className="eyebrow">01 / About</span><AboutHeading /></Reveal><Reveal delay={0.12} className="about-body"><p>{aboutContent.workSummary}</p></Reveal></div><aside className="about-aside"><AboutSkills /><Reveal delay={0.2} className="quick-facts"><div className="quick-facts-heading"><span>Quick facts</span><span>///</span></div><dl><div><dt>Location</dt><dd>{profile.location}</dd></div><div><dt>Focus</dt><dd>Full-stack + AI systems</dd></div><div><dt>Stack</dt><dd>React · Next · Node · Python</dd></div><div><dt>Availability</dt><dd className="fact-available"><span className="status-dot" />Open to select work</dd></div></dl></Reveal></aside></div></section>;
}

export function StackPage() {
  return <section id="stack" className="section-block section-dark stack-section"><div className="page-grid section-heading"><Reveal><span className="eyebrow">02 / Stack</span><h2>Tools that earn<br /><span className="gradient-text">their keep.</span></h2></Reveal></div><Reveal className="page-grid"><StackSectionContent /></Reveal></section>;
}

export function WorkPage({ filter, setFilter, onOpen }) {
  const filteredProjects = filter === 'All' ? projects : projects.filter((project) => UI.projectCategory(project) === filter);
  return <section id="work" className="section-block"><div className="page-grid section-heading"><Reveal><span className="eyebrow">03 / Selected work</span><h2>Built to be<br /><span className="gradient-text">used.</span></h2></Reveal></div><div className="page-grid projects-toolbar"><div className="filter-tabs" role="tablist" aria-label="Filter projects">{['All', 'Full-Stack', 'AI', 'Automation'].map((item) => <button key={item} type="button" className={cn(filter === item && 'is-selected')} onClick={() => setFilter(item)} role="tab" aria-selected={filter === item}>{item}</button>)}</div><span className="text-app-muted">{String(filteredProjects.length).padStart(2, '0')} projects</span></div><motion.div layout className="page-grid projects-grid"><AnimatePresence mode="popLayout">{filteredProjects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} onOpen={onOpen} />)}</AnimatePresence></motion.div></section>;
}

export function ExperiencePage() {
  return <section id="experience" className="section-block section-dark"><div className="page-grid section-heading"><Reveal><span className="eyebrow">04 / Experience</span><h2>A short<br /><span className="gradient-text">timeline.</span></h2></Reveal></div><div className="page-grid experience-layout"><Timeline /><Reveal className="how-work"><span className="eyebrow">How I work</span><h3>Clarity in, momentum out.</h3><div className="workflow-grid"><motion.div className="workflow-line" aria-hidden="true" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: motionDuration.reveal, ease: easeOut }} />{workflow.map(([number, title, text, icon], index) => <motion.div key={title} className="workflow-card" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}><span className="workflow-icon"><Icon name={icon} size={17} /></span><span className="workflow-number">{number}</span><h4>{title}</h4><p>{text}</p></motion.div>)}</div></Reveal></div></section>;
}

export function ContactPage({ submitContact, formState, copyEmail }) {
  return <section id="contact" className="contact-section"><div className="page-grid contact-grid"><Reveal className="contact-copy"><span className="eyebrow">05 / Contact</span><h2>Let’s build<br /><span className="gradient-text">something</span><br />together.</h2><div className="contact-details"><a href={`mailto:${profile.email}`}>{profile.email}</a><button type="button" className="copy-email" onClick={copyEmail}>Copy email</button><span>{profile.location}</span></div><div className="contact-links"><a className="social-link" href={profile.xUrl} target="_blank" rel="noreferrer" aria-label="X profile" title="X"><Icon name="x" size={18} /></a><a className="social-link" href={profile.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub profile" title="GitHub"><Icon name="github" size={18} /></a><a className="social-link" href={profile.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" title="LinkedIn"><Icon name="linkedin" size={18} /></a><a className="text-social-link" href={profile.resumeUrl} target="_blank" rel="noreferrer">Resume</a></div></Reveal><Reveal delay={0.08} className="contact-form-wrap"><form className="contact-form" onSubmit={submitContact}><label className="field"><input name="name" required placeholder=" " /><span>Name</span></label><label className="field"><input name="email" required type="email" placeholder=" " /><span>Email</span></label><label className="field"><textarea name="message" required rows="4" placeholder=" " /><span>Message</span></label><button className="button-base button-primary form-submit" type="submit">Send enquiry <Icon name="arrow" size={16} /></button>{formState.type !== 'idle' && <p className={cn('form-status', formState.type)} role="status">{formState.message}</p>}</form></Reveal></div></section>;
}
