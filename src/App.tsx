import { useEffect, useState } from 'react';
import {
  Mail,
  Linkedin,
  Github,
  Phone,
  MapPin,
  Cpu,
  BrainCircuit,
  Code2,
  Sparkles,
  GraduationCap,
  Briefcase,
  Award,
  Globe,
  ExternalLink,
  Copy,
  Check,
  ArrowUpRight,
  ChevronRight,
  X,
} from 'lucide-react';
import { Scene3D } from './components/Scene3D';
import { TiltCard3D } from './components/TiltCard3D';
import { ProfilePortrait3D } from './components/ProfilePortrait3D';
import { ProjectMini3D } from './components/ProjectMini3D';
import { SkillOrb3D } from './components/SkillOrb3D';
import {
  PROFILE,
  SKILL_GROUPS,
  PROJECTS,
  INTERNSHIPS,
  EDUCATION,
  WORKSHOPS,
  ADDITIONAL_INFO,
  ProjectItem,
} from './data/resumeData';

export function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [contactName, setContactName] = useState('');
  const [contactReplyEmail, setContactReplyEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = PROFILE.emailHref;
    }
  };

  const buildGmailUrl = () => {
    const subject = encodeURIComponent(
      contactSubject.trim() || `Portfolio Inquiry from ${contactName.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Hi Vinoth,\n\n${contactMessage.trim() || 'I saw your 3D portfolio and would love to connect!'}\n\nBest regards,\n${contactName.trim() || ''}${contactReplyEmail.trim() ? `\n(${contactReplyEmail.trim()})` : ''}`
    );
    return `${PROFILE.gmailComposeUrl}&su=${subject}&body=${body}`;
  };

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(buildGmailUrl(), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="app-root">
      {/* Full-viewport interactive 3D WebGL Neural Scene */}
      <Scene3D scrollProgress={scrollProgress} />

      {/* Scroll Progress Indicator */}
      <div
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      {/* Floating Glass Navbar */}
      <header className="top-nav-wrap">
        <nav className="top-nav" aria-label="Primary Navigation">
          <a href="#top" className="brand-mark">
            <span className="brand-cube" aria-hidden="true" />
            <span>VINOTH G</span>
          </a>

          <div className="nav-links">
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="nav-social-pills">
            <a
              href={PROFILE.gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-pill"
              title={`Compose Gmail to ${PROFILE.email}`}
              aria-label="Send Email via Gmail"
            >
              <Mail size={16} />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-pill"
              title="Open LinkedIn Profile"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-pill"
              title="Open GitHub Profile"
              aria-label="GitHub Profile"
            >
              <Github size={16} />
            </a>
          </div>
        </nav>
      </header>

      <main id="top" className="main-content">
        {/* HERO SECTION */}
        <section className="hero-section">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="status-chip">
                <span className="pulse-dot" aria-hidden="true" />
                <span>B.Tech AI &amp; Data Science • Generative AI Specialist</span>
              </div>

              <h1 className="hero-title">
                <span className="hero-greeting">Hello, I&apos;m</span>
                <span className="hero-name">{PROFILE.name}</span>
              </h1>

              <p className="hero-subtitle">{PROFILE.focus}</p>

              <p className="hero-summary">{PROFILE.summary}</p>

              {/* Direct Clickable Redirect Buttons: Mail, LinkedIn, GitHub */}
              <div className="hero-cta-row">
                <a
                  href={PROFILE.gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-3d"
                >
                  <Mail size={17} />
                  <span>Mail Me</span>
                  <ArrowUpRight size={15} />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass-3d"
                >
                  <Linkedin size={17} />
                  <span>LinkedIn</span>
                  <ExternalLink size={14} />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass-3d"
                >
                  <Github size={17} />
                  <span>GitHub</span>
                  <ExternalLink size={14} />
                </a>
              </div>

              <div className="hero-meta-strip">
                <a
                  href={PROFILE.gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="meta-chip"
                >
                  <Mail size={14} />
                  <span>{PROFILE.email}</span>
                </a>
                <a href={PROFILE.phoneHref} className="meta-chip">
                  <Phone size={14} />
                  <span>+91 {PROFILE.phone}</span>
                </a>
                <span className="meta-chip">
                  <MapPin size={14} />
                  <span>{PROFILE.location}</span>
                </span>
              </div>
            </div>

            {/* 3D Interactive Portrait Placeholder */}
            <div className="hero-portrait-col">
              <ProfilePortrait3D />
            </div>
          </div>
        </section>

        {/* SKILLS & 3D SKILL ORB SECTION */}
        <section id="skills" className="section-block">
          <div className="section-header">
            <span className="section-eyebrow">
              <BrainCircuit size={15} /> Technical Stack &amp; Core Strengths
            </span>
            <h2>Skills &amp; Neural Matrix</h2>
            <p>
              Core competencies across Python, Generative AI, LLMs, RAG, Deep Learning, and modern
              engineering workflows.
            </p>
          </div>

          <div className="skills-layout">
            <div className="skills-cards-grid">
              {SKILL_GROUPS.map((group) => (
                <TiltCard3D key={group.category} className={`skill-card accent-${group.accent}`}>
                  <div className="skill-card-head">
                    <Code2 size={18} />
                    <h3>{group.category}</h3>
                  </div>
                  <div className="skill-tags">
                    {group.items.map((item) => (
                      <span key={item} className="skill-tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </TiltCard3D>
              ))}

              <TiltCard3D className="skill-card accent-cyan">
                <div className="skill-card-head">
                  <Sparkles size={18} />
                  <h3>Interests</h3>
                </div>
                <div className="skill-tags">
                  {ADDITIONAL_INFO.interests.map((interest) => (
                    <span key={interest} className="skill-tag">
                      {interest}
                    </span>
                  ))}
                </div>
              </TiltCard3D>

              <TiltCard3D className="skill-card accent-teal">
                <div className="skill-card-head">
                  <Globe size={18} />
                  <h3>Languages</h3>
                </div>
                <div className="skill-tags">
                  {ADDITIONAL_INFO.languages.map((lang) => (
                    <span key={lang} className="skill-tag">
                      {lang}
                    </span>
                  ))}
                </div>
              </TiltCard3D>
            </div>

            <TiltCard3D className="skill-orb-panel" maxTilt={6}>
              <SkillOrb3D />
            </TiltCard3D>
          </div>
        </section>

        {/* 3D PROJECTS SHOWCASE */}
        <section id="projects" className="section-block">
          <div className="section-header">
            <span className="section-eyebrow">
              <Cpu size={15} /> Featured Engineering &amp; AI Builds
            </span>
            <h2>3D Project Showcase</h2>
            <p>
              Real-world AI, Deep Learning, Generative Adversarial Networks, and embedded hardware
              systems built from concept to working solution.
            </p>
          </div>

          <div className="projects-grid">
            {PROJECTS.map((project, idx) => (
              <TiltCard3D key={project.id} className="project-card-3d" maxTilt={8}>
                <div className="project-card-content">
                  <div className="project-visual-header">
                    <ProjectMini3D mode={project.mode} />
                    <span className="project-index">0{idx + 1}</span>
                  </div>

                  <div className="project-body">
                    <span className="project-subtitle">{project.subtitle}</span>
                    <h3>{project.title}</h3>

                    <div className="project-metrics">
                      {project.metrics.map((m) => (
                        <div key={m.label} className="metric-box">
                          <strong>{m.value}</strong>
                          <span>{m.label}</span>
                        </div>
                      ))}
                    </div>

                    <ul className="project-bullets">
                      {project.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>

                    <div className="project-footer">
                      <div className="project-tags">
                        {project.tags.map((tag) => (
                          <span key={tag} className="tech-pill">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        className="project-inspect-btn"
                        onClick={() => setSelectedProject(project)}
                      >
                        <span>Inspect 3D Spec</span>
                        <ChevronRight size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </TiltCard3D>
            ))}
          </div>
        </section>

        {/* INTERNSHIPS & WORKSHOPS */}
        <section id="experience" className="section-block">
          <div className="section-header">
            <span className="section-eyebrow">
              <Briefcase size={15} /> Industry Training &amp; Seminars
            </span>
            <h2>Internships &amp; Workshops</h2>
            <p>Hands-on industry internships in AI/DS and AI/ML alongside specialized workshops.</p>
          </div>

          <div className="experience-grid">
            <div className="internships-col">
              {INTERNSHIPS.map((intern) => (
                <TiltCard3D key={intern.id} className="timeline-card-3d" maxTilt={7}>
                  <div className="timeline-top">
                    <div>
                      <h3>{intern.role}</h3>
                      <p className="timeline-org">{intern.company}</p>
                    </div>
                    <span className="period-badge">{intern.period}</span>
                  </div>
                  <p className="timeline-desc">{intern.description}</p>
                  <div className="project-tags">
                    {intern.tags.map((t) => (
                      <span key={t} className="tech-pill">
                        {t}
                      </span>
                    ))}
                  </div>
                </TiltCard3D>
              ))}
            </div>

            <TiltCard3D className="workshops-card-3d" maxTilt={7}>
              <div className="workshops-head">
                <Award size={20} />
                <h3>Workshops &amp; Certifications</h3>
              </div>
              <div className="workshops-list">
                {WORKSHOPS.map((w) => (
                  <div key={w.title} className="workshop-item">
                    <div className="workshop-dot" aria-hidden="true" />
                    <div>
                      <h4>{w.title}</h4>
                      <p>{w.focus}</p>
                    </div>
                  </div>
                ))}
              </div>
            </TiltCard3D>
          </div>
        </section>

        {/* EDUCATION TIMELINE */}
        <section id="education" className="section-block">
          <div className="section-header">
            <span className="section-eyebrow">
              <GraduationCap size={15} /> Academic Foundation
            </span>
            <h2>Education</h2>
          </div>

          <div className="education-grid">
            {EDUCATION.map((edu) => (
              <TiltCard3D key={edu.id} className="edu-card-3d" maxTilt={8}>
                <div className="edu-top">
                  <span className="period-badge">{edu.period}</span>
                  <div className="edu-score">
                    <span>{edu.scoreLabel}</span>
                    <strong>{edu.scoreValue}</strong>
                  </div>
                </div>
                <h3>{edu.degree}</h3>
                <p>{edu.institution}</p>
              </TiltCard3D>
            ))}
          </div>
        </section>

        {/* CONTACT & REDIRECT PORTAL */}
        <section id="contact" className="section-block contact-section">
          <div className="section-header">
            <span className="section-eyebrow">
              <Sparkles size={15} /> Connect &amp; Collaborate
            </span>
            <h2>Let&apos;s Build Intelligent Systems</h2>
            <p>
              Click any channel below to email directly, visit LinkedIn, explore GitHub, or compose
              a message.
            </p>
          </div>

          <div className="contact-layout">
            <div className="contact-links-grid">
              <a
                href={PROFILE.gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card-link"
              >
                <TiltCard3D className="contact-card-3d" maxTilt={9}>
                  <div className="contact-card-inner">
                    <div className="contact-icon cyan">
                      <Mail size={22} />
                    </div>
                    <div className="contact-text">
                      <span className="contact-label">Email (Gmail)</span>
                      <strong>{PROFILE.email}</strong>
                      <small>Redirects to Gmail compose</small>
                    </div>
                    <ArrowUpRight className="contact-arrow" size={18} />
                  </div>
                </TiltCard3D>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card-link"
              >
                <TiltCard3D className="contact-card-3d" maxTilt={9}>
                  <div className="contact-card-inner">
                    <div className="contact-icon indigo">
                      <Linkedin size={22} />
                    </div>
                    <div className="contact-text">
                      <span className="contact-label">LinkedIn</span>
                      <strong>Connect on LinkedIn</strong>
                      <small>Redirects to LinkedIn profile</small>
                    </div>
                    <ExternalLink className="contact-arrow" size={18} />
                  </div>
                </TiltCard3D>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card-link"
              >
                <TiltCard3D className="contact-card-3d" maxTilt={9}>
                  <div className="contact-card-inner">
                    <div className="contact-icon teal">
                      <Github size={22} />
                    </div>
                    <div className="contact-text">
                      <span className="contact-label">GitHub</span>
                      <strong>Explore Repositories</strong>
                      <small>Redirects to GitHub page</small>
                    </div>
                    <ExternalLink className="contact-arrow" size={18} />
                  </div>
                </TiltCard3D>
              </a>

              <div className="contact-utility-row">
                <a href={PROFILE.phoneHref} className="btn-glass-3d">
                  <Phone size={15} />
                  <span>Call +91 {PROFILE.phone}</span>
                </a>
                <button type="button" className="btn-glass-3d" onClick={handleCopyEmail}>
                  {copiedEmail ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copiedEmail ? 'Email Copied!' : 'Copy Email Address'}</span>
                </button>
              </div>
            </div>

            <TiltCard3D className="contact-composer-card" maxTilt={5}>
              <form onSubmit={handleComposeSubmit} className="contact-form">
                <h3>Quick Gmail Compose</h3>
                <p>
                  Fill out your message and click below to open Gmail addressed to{' '}
                  <strong>{PROFILE.email}</strong>.
                </p>

                <div className="form-row-2">
                  <label className="form-field">
                    <span>Your Name</span>
                    <input
                      type="text"
                      placeholder="Your name"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                    />
                  </label>

                  <label className="form-field">
                    <span>Your Email (for reply)</span>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={contactReplyEmail}
                      onChange={(e) => setContactReplyEmail(e.target.value)}
                    />
                  </label>
                </div>

                <label className="form-field">
                  <span>Subject</span>
                  <input
                    type="text"
                    placeholder="Generative AI Role / Project Collaboration"
                    value={contactSubject}
                    onChange={(e) => setContactSubject(e.target.value)}
                  />
                </label>

                <label className="form-field">
                  <span>Message</span>
                  <textarea
                    rows={3}
                    required
                    placeholder="Write your message here..."
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                  />
                </label>

                <div className="form-actions-stack">
                  <a
                    href={buildGmailUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glass-3d submit-full"
                  >
                    <Mail size={16} />
                    <span>Open in Gmail Compose</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </form>
            </TiltCard3D>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <p>
            © {new Date().getFullYear()} <strong>{PROFILE.name}</strong> • {PROFILE.location}
          </p>
          <div className="footer-links">
            <a href={PROFILE.gmailComposeUrl} target="_blank" rel="noopener noreferrer">
              Mail
            </a>
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </footer>

      {/* 3D Project Deep-Dive Modal */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              <X size={18} />
            </button>

            <div className="modal-visual">
              <ProjectMini3D mode={selectedProject.mode} />
            </div>

            <span className="project-subtitle">{selectedProject.subtitle}</span>
            <h3 id="modal-project-title" className="modal-title">
              {selectedProject.title}
            </h3>

            <div className="project-metrics">
              {selectedProject.metrics.map((m) => (
                <div key={m.label} className="metric-box">
                  <strong>{m.value}</strong>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>

            <ul className="project-bullets modal-bullets">
              {selectedProject.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>

            <div className="project-tags">
              {selectedProject.tags.map((tag) => (
                <span key={tag} className="tech-pill">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
