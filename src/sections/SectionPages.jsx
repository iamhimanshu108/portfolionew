import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FiFileText, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { FaXTwitter } from 'react-icons/fa6';
import { aboutContent } from '../../data/aboutData.js';
import { profile } from '../../data/profileData.js';
import { projects } from '../../data/projectsData.js';
import { experience } from '../../data/experienceData.js';
import * as UI from '../portfolio-primitives.jsx';
import { motionDuration, motionEase } from '../lib/animation.js';
import { cn } from '../lib/cn.js';

const { AboutHeading, AboutSkills, Reveal, HeroBackdrop, HeroHeadline, ScrambleText, MagneticButton, Icon, PhotoBlock, HeroTechMarquee, StackSectionContent, ProjectCard, Timeline, trackEvent } = UI;
const easeOut = motionEase;
const workflow = [
  ['01', 'Plan', 'Understand the problem before choosing the tools.', 'compass'],
  ['02', 'Build', 'Turn the best idea into a working, testable system.', 'brackets'],
  ['03', 'Ship', 'Get it into people’s hands with a clear path to value.', 'rocket'],
  ['04', 'Iterate', 'Learn from real usage and improve what matters most.', 'refresh'],
];

const heroSocials = [
  ['GitHub', profile.githubUrl, FiGithub],
  ['LinkedIn', profile.linkedinUrl, FiLinkedin],
  ['X', profile.xUrl, FaXTwitter],
  ['Email', `mailto:${profile.email}`, FiMail],
  ['Resume', profile.resumeUrl, FiFileText],
];

export function HomePage() {
  const reduceMotion = useReducedMotion();
  const rise = (delay, y = 16) => (reduceMotion ? {} : { initial: { opacity: 0, y }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay, ease: easeOut } });
  return <section id="home" className="hero-v2">
    <HeroBackdropStatic />
    <div className="hero-v2-inner">
      <h1 className="hero-v2-name" aria-label={profile.name}>
        <motion.span className="hero-v2-first" initial={reduceMotion ? false : { opacity: 0, y: 40, filter: 'blur(12px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.9, ease: easeOut }}>Himanshu</motion.span>{' '}
        <motion.span className="hero-v2-last" initial={reduceMotion ? false : { opacity: 0, y: 40, filter: 'blur(12px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.9, delay: 0.12, ease: easeOut }}>Kumar</motion.span>
      </h1>
      <motion.div className="hero-v2-photo" initial={reduceMotion ? false : { opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1, delay: 0.25, ease: easeOut }}>
        <img src={UI.photo} alt={`Portrait of ${profile.name}`} width="1254" height="1254" loading="eager" />
      </motion.div>
      <div className="hero-v2-copy">
        <motion.span className="status-chip hero-chip" {...rise(0.45, 10)}><span className="status-dot" />Open to new work · {profile.location}</motion.span>
        <motion.h2 className="hero-v2-role" {...rise(0.55)}>Full-Stack &amp; AI<br />Software Engineer</motion.h2>
        <motion.p className="hero-v2-tag" {...rise(0.65, 10)}><ScrambleText>I automate the boring stuff ;)</ScrambleText><span className="typing-caret" /></motion.p>
        <motion.div className="hero-actions" {...rise(0.75, 12)}><MagneticButton href="#work" className="button-primary" onClick={() => trackEvent('Contact', { destination: 'projects' })}>View projects <Icon name="arrow" size={16} /></MagneticButton><MagneticButton href="#contact" className="button-ghost" onClick={() => trackEvent('Contact', { destination: 'contact' })}>Contact me <Icon name="arrow" size={15} /></MagneticButton></motion.div>
      </div>
      <ul className="hero-v2-socials" aria-label="Social links">
        {heroSocials.map(([label, href, SocialIcon], index) => <motion.li key={label} {...(reduceMotion ? {} : { initial: { opacity: 0, x: 16 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.45, delay: 0.6 + index * 0.07, ease: easeOut } })}><a href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer" aria-label={label} title={label}><SocialIcon aria-hidden="true" /></a></motion.li>)}
      </ul>
    </div>
  </section>;
}

function HeroBackdropStatic() {
  return <div className="hero-v2-backdrop" aria-hidden="true"><div className="hero-grid" /><div className="hero-orb hero-orb-one" /><div className="hero-orb hero-orb-two" /></div>;
}

export function AboutPage() {
  return <section id="about" className="section-block about-section"><div className="page-grid about-layout"><div className="about-main"><Reveal><span className="eyebrow">~/about</span><AboutHeading /></Reveal><Reveal delay={0.12} className="about-body"><p>{aboutContent.workSummary}</p><p>{aboutContent.approach}</p></Reveal><Reveal delay={0.16} className="about-highlights">{[[String(projects.length).padStart(2, '0'), 'Projects shipped'], ['2025', 'Building professionally since'], [String(experience.length).padStart(2, '0'), 'Roles at BizSkill']].map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</Reveal><Reveal delay={0.2} className="about-stack">{aboutContent.stack.map((item) => <span key={item}>{item}</span>)}</Reveal><Reveal delay={0.24} className="about-actions"><MagneticButton href={profile.resumeUrl} target="_blank" rel="noreferrer" className="button-primary" onClick={() => trackEvent('Resume click')}>View resume <Icon name="external" size={15} /></MagneticButton><MagneticButton href="#contact" className="button-ghost">Let’s talk <Icon name="arrow" size={15} /></MagneticButton></Reveal></div><aside className="about-aside"><AboutSkills /><Reveal delay={0.2} className="quick-facts"><div className="quick-facts-heading"><span>Quick facts</span><span>///</span></div><dl><div><dt>Role</dt><dd>{experience[0].role} @ {experience[0].company}</dd></div><div><dt>Location</dt><dd>{profile.location}</dd></div><div><dt>Focus</dt><dd>Full-stack &amp; AI systems</dd></div><div><dt>Stack</dt><dd>React · Next · Node · Python</dd></div><div><dt>Availability</dt><dd className="fact-available"><span className="status-dot" />Open to new work</dd></div></dl></Reveal></aside></div></section>;
}

export function StackPage() {
  return <section id="stack" className="section-block section-dark stack-section"><div className="page-grid section-heading"><Reveal><span className="eyebrow">~/stack</span><h2>Tools that earn<br /><span className="gradient-text">their keep.</span></h2></Reveal></div><Reveal className="page-grid"><StackSectionContent /></Reveal></section>;
}

export function WorkPage({ filter, setFilter, onOpen }) {
  const filteredProjects = filter === 'All' ? projects : projects.filter((project) => UI.projectCategory(project) === filter);
  return <section id="work" className="section-block"><div className="page-grid section-heading"><Reveal><span className="eyebrow">~/projects</span><h2>Built to be<br /><span className="gradient-text">used.</span></h2></Reveal></div><div className="page-grid projects-toolbar"><div className="filter-tabs" role="tablist" aria-label="Filter projects">{['All', 'Full-Stack', 'AI', 'Automation'].map((item) => <button key={item} type="button" className={cn(filter === item && 'is-selected')} onClick={() => setFilter(item)} role="tab" aria-selected={filter === item}>{item}</button>)}</div><span className="text-app-muted">{String(filteredProjects.length).padStart(2, '0')} projects</span></div><motion.div layout className="page-grid projects-grid"><AnimatePresence mode="popLayout">{filteredProjects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} onOpen={onOpen} />)}</AnimatePresence></motion.div></section>;
}

export function ExperiencePage() {
  return <section id="experience" className="section-block section-dark"><div className="page-grid section-heading"><Reveal><span className="eyebrow">~/experience</span><h2>A short<br /><span className="gradient-text">timeline.</span></h2></Reveal></div><div className="page-grid experience-layout"><Timeline /><Reveal className="how-work"><span className="eyebrow">How I work</span><h3>Clarity in, momentum out.</h3><div className="workflow-grid"><motion.div className="workflow-line" aria-hidden="true" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: motionDuration.reveal, ease: easeOut }} />{workflow.map(([number, title, text, icon], index) => <motion.div key={title} className="workflow-card" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}><span className="workflow-icon"><Icon name={icon} size={17} /></span><span className="workflow-number">{number}</span><h4>{title}</h4><p>{text}</p></motion.div>)}</div></Reveal></div></section>;
}
