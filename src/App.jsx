import { useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  ZoomIn,
  Sparkles,
  Code2,
  Menu,
  X,
  Terminal,
  BrainCircuit,
  Rocket,
  BookOpen,
  Database,
  Palette,
  GitBranch,
  Layers3,
  FileText,
  Wrench,
  Mail,
} from 'lucide-react'

const EMAIL = 'abdullahrehman102030@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/abdullahrehman12/'
const GITHUB = 'https://github.com/abdullahrehman102030-ui'

const skillGroups = [
  {
    title: 'Software & Web Development',
    description:
      'Building responsive interfaces and practical applications using modern development technologies.',
    icon: Code2,
    skills: [
      'Python',
      'HTML5',
      'CSS3',
      'JavaScript',
      'React.js',
      'FastAPI',
      'Streamlit',
      'Tailwind CSS',
      'Vite',
      'Framer Motion',
      'Git & GitHub',
      'Responsive Web Design',
      'Component-Based Development',
    ],
  },
  {
    title: 'AI, Machine Learning & Data Science',
    description:
      'Exploring intelligent systems, predictive models, data analysis, and AI-powered solutions.',
    icon: BrainCircuit,
    skills: [
      'Scikit-learn',
      'Random Forest',
      'Pandas',
      'NumPy',
      'Plotly',
      'Data Analysis',
      'Predictive Modeling',
      'Machine Learning Fundamentals',
      'Large Language Models (LLMs)',
      'Gemini API',
      'Prompt Engineering',
      'AI Application Development',
    ],
  },
  {
    title: 'AI Engineering & Document Intelligence',
    description:
      'Developing intelligent document workflows through text extraction, search, processing, and automation.',
    icon: FileText,
    skills: [
      'OCR',
      'Semantic Search',
      'Text Processing',
      'PDF Processing',
      'Image Analysis',
      'PDF Report Generation',
      'API Integration',
      'Document Intelligence',
      'AI-Powered Applications',
      'Data Extraction',
      'Application Testing',
      'Debugging & Troubleshooting',
    ],
  },
  {
    title: 'Design, Tools & Engineering Workflow',
    description:
      'Combining creative design, development tools, and reliable workflows to bring digital ideas to life.',
    icon: Wrench,
    skills: [
      'Figma',
      'Canva',
      'UI/UX Design Fundamentals',
      'Video Editing (CapCut)',
      'ChatGPT',
      'Claude',
      'VS Code',
      'Streamlit Community Cloud',
      'Application Deployment',
      'Environment Configuration',
      'Google Workspace',
      'Microsoft Office',
      'Slack',
      'Interface Prototyping',
      'Responsive UI Design',
    ],
  },
]

const projects = [
  {
    number: '01',
    title: 'Cognify AI',
    category: 'AI Application',
    theme: 'blue',
    description:
      'An AI-powered document assistant that helps users upload, understand, analyse, and interact with documents and images. Features include OCR, semantic search, document summarisation, AI question answering, image analysis, and PDF report generation.',
    tags: [
      'Python',
      'Streamlit',
      'Gemini API',
      'OCR',
      'Semantic Search',
      'PyMuPDF',
    ],
    demo: 'https://cognify-ai-gbvafsmwblobmtubgq9yoj.streamlit.app/',
    source: 'https://github.com/abdullahrehman102030-ui/Cognify-AI',
    icon: BrainCircuit,
    images: [
      '/images/cognify/cognify-1.png',
      '/images/cognify/cognify-2.png',
      '/images/cognify/cognify-3.png',
    ],
  },
  {
    number: '02',
    title: 'Student Success AI',
    category: 'Machine Learning',
    theme: 'violet',
    description:
      'A machine learning application that analyses student performance data and identifies students who may be at academic risk. Includes Random Forest prediction, interactive visualisations, performance metrics, and downloadable student reports.',
    tags: [
      'Python',
      'Scikit-learn',
      'Random Forest',
      'Pandas',
      'Plotly',
      'Streamlit',
    ],
    demo: 'https://student-success-ai-yn5eomr8afzspbotdtcvsb.streamlit.app/',
    source:'https://github.com/abdullahrehman102030-ui/Student-Success-AI',
    icon: Database,
    images: [
      '/images/student-success/student-1.png',
      '/images/student-success/student-2.png',
      '/images/student-success/student-3.png',
    ],
  },
  {
    number: '03',
    title: 'EduNova',
    category: 'UI/UX Design Concept',
    theme: 'cyan',
    description:
      'A modern EdTech SaaS design concept focused on creating an intuitive and engaging digital learning experience. The visual direction combines a clean interface, structured layouts, reusable components, and a contemporary design language.',
    tags: [
      'Figma',
      'UI/UX Design',
      'Auto Layout',
      'Components',
      'Variants',
      'Prototyping',
    ],
    demo: 'https://edunova-three-eta.vercel.app/',
    source: 'https://github.com/abdullahrehman102030-ui/EduNova',
    icon: Palette,
    images: [
      '/images/edunova/edunova-1.png',
      '/images/edunova/edunova-2.png',
      '/images/edunova/edunova-3.png',
    ],
  },
]

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="section-eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p className="section-description">{description}</p>
    </div>
  )
}

function Brand() {
  return (
    <a href="#home" className="brand" aria-label="Abdullah home">
      <img
        src="/favicon.ico"
        alt=""
        className="brand-mark"
      />

      <span className="brand-copy">
        <span className="brand-name">ABDULLAH</span>
        <span className="brand-role">AI DEVELOPER</span>
      </span>
    </a>
  )
}

function ProjectPreview({ project }) {
  const [activeImage, setActiveImage] = useState(0)
  const [isZoomed, setIsZoomed] = useState(false)
  const images = project.images || []

  const showPrevious = () => {
    setActiveImage((current) =>
      current === 0 ? images.length - 1 : current - 1
    )
  }

  const showNext = () => {
    setActiveImage((current) =>
      current === images.length - 1 ? 0 : current + 1
    )
  }

  return (
    <div className={`project-preview project-${project.theme}`}>
      <div className="preview-window project-image-window">
        <div className="preview-topbar">
          <div className="preview-dots">
            <span />
            <span />
            <span />
          </div>
          <span>PROJECT_{project.number}</span>
        </div>

        <div className="project-carousel">
          <motion.img
            key={images[activeImage]}
            src={images[activeImage]}
            alt={`${project.title} screenshot ${activeImage + 1}`}
            className="project-carousel-image"
            initial={{ opacity: 0.4, scale: 1.015 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            onClick={() => setIsZoomed(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                setIsZoomed(true)
              }
            }}
            aria-label="Zoom in on screenshot"
          />

          <button
            type="button"
            className="carousel-zoom-button"
            onClick={() => setIsZoomed(true)}
            aria-label="Zoom screenshot"
          >
            <ZoomIn size={17} />
          </button>

          <button
            type="button"
            className="carousel-arrow carousel-arrow-left"
            onClick={showPrevious}
            aria-label="Previous screenshot"
          >
            <ArrowLeft size={18} />
          </button>

          <button
            type="button"
            className="carousel-arrow carousel-arrow-right"
            onClick={showNext}
            aria-label="Next screenshot"
          >
            <ArrowRight size={18} />
          </button>

          <div className="project-carousel-dots">
            {images.map((image, index) => (
              <button
                key={image}
                type="button"
                className={`carousel-dot ${
                  activeImage === index ? 'active' : ''
                }`}
                onClick={() => setActiveImage(index)}
                aria-label={`Show screenshot ${index + 1}`}
                aria-current={activeImage === index ? 'true' : undefined}
              />
            ))}
          </div>

          <span className="carousel-counter">
            {String(activeImage + 1).padStart(2, '0')} /{' '}
            {String(images.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      {isZoomed && createPortal((
        <div
          className="image-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} screenshot viewer`}
          onClick={() => setIsZoomed(false)}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setIsZoomed(false)}
            aria-label="Close enlarged screenshot"
          >
            <X size={24} />
          </button>

          <button
            type="button"
            className="lightbox-arrow lightbox-arrow-left"
            onClick={(event) => {
              event.stopPropagation()
              showPrevious()
            }}
            aria-label="Previous screenshot"
          >
            <ArrowLeft size={24} />
          </button>

          <img
            src={images[activeImage]}
            alt={`${project.title} screenshot ${activeImage + 1}`}
            className="lightbox-image"
            onClick={(event) => event.stopPropagation()}
          />

          <button
            type="button"
            className="lightbox-arrow lightbox-arrow-right"
            onClick={(event) => {
              event.stopPropagation()
              showNext()
            }}
            aria-label="Next screenshot"
          >
            <ArrowRight size={24} />
          </button>

          <span className="lightbox-counter">
            {String(activeImage + 1).padStart(2, '0')} /{' '}
            {String(images.length).padStart(2, '0')}
          </span>
        </div>
      ), document.body)}

      <span className="project-index">PROJECT {project.number}</span>
    </div>
  )
}

function ProjectCard({ project, index }) {
  return (
    <motion.article
      className={`project-card project-${project.theme} ${
        project.number === '03' ? 'project-wide' : ''
      }`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <ProjectPreview project={project} />

      <div className="project-body">
        <div className="project-meta">
          <span>{project.category}</span>
          <span>{project.number} / 03</span>
        </div>

        <h3>{project.title}</h3>

        <p className="project-description">{project.description}</p>

        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="project-links">
          {project.demo && (
            <a
              className="project-link-primary"
              href={project.demo}
              target="_blank"
              rel="noreferrer"
            >
              Live Demo <ArrowUpRight size={16} />
            </a>
          )}

          {project.source && (
            <a
              className="project-link-secondary"
              href={project.source}
              target="_blank"
              rel="noreferrer"
            >
              GitHub Repository <Code2 size={16} />
            </a>
          )}

          {!project.demo && !project.source && (
            <span className="project-note">
              Design concept · Portfolio showcase
            </span>
          )}
        </div>
      </div>
    </motion.article>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <div className="site-shell">
      <div className="background-grid" />
      <div className="glow glow-one" />
      <div className="glow glow-two" />

      <header className="site-header">
        <nav className="nav-container">
          <Brand />

          <div className="desktop-nav">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>

          <a className="nav-cta" href="#contact">
            Let's talk <ArrowUpRight size={16} />
          </a>

          <button
            className="mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={
              menuOpen ? 'Close navigation' : 'Open navigation'
            }
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </nav>

        {menuOpen && (
          <div className="mobile-nav">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.label} <ArrowUpRight size={15} />
              </a>
            ))}
          </div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section id="home" className="hero-section">
          <div className="section-container">
            <div className="hero-grid">
              <motion.div
                className="hero-copy"
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                <div className="availability-pill">
                  <Sparkles size={15} />
                  Aspiring AI & Software Developer
                </div>

                <p className="hero-greeting">
                  Hello, I'm Abdullah Rehman
                </p>

                <h1>
                  Building the
                  <span className="gradient-text">
                    Intelligent Future
                  </span>
                </h1>

                <p className="hero-description">
                  I explore the intersection of software development and
                  artificial intelligence, building practical applications
                  and turning ideas into meaningful digital experiences.
                </p>

                <div className="hero-actions">
                  <a
                    className="button button-primary"
                    href="#projects"
                  >
                    Explore my projects <ArrowUpRight size={17} />
                  </a>

                  <a
                    className="button button-secondary"
                    href="#contact"
                  >
                    Let's connect
                  </a>
                </div>

                <div className="hero-focus">
                  <div>
                    <Terminal size={18} />
                    Software Development
                  </div>
                  <div>
                    <BrainCircuit size={18} />
                    Artificial Intelligence
                  </div>
                  <div>
                    <Rocket size={18} />
                    Continuous Learning
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="hero-visual"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="hero-orbit" />
                <div className="hero-orbit hero-orbit-two" />

                <div className="code-card">
                  <div className="code-card-header">
                    <div className="preview-dots">
                      <span />
                      <span />
                      <span />
                    </div>
                    <span>developer.py</span>
                  </div>

                  <div className="code-lines">
                    <p className="code-purple">class Developer:</p>
                    <p className="indent">
                      name = <span className="code-green">"Abdullah"</span>
                    </p>
                    <p className="indent">
                      focus = <span className="code-green">"AI & Software"</span>
                    </p>
                    <p className="indent">
                      mindset ={' '}
                      <span className="code-green">
                        "Build. Learn. Improve."
                      </span>
                    </p>
                    <p className="code-blue">def build_future(self):</p>
                    <p className="indent">
                      return{' '}
                      <span className="code-green">
                        "Something meaningful"
                      </span>
                    </p>
                  </div>

                  <div className="code-card-footer">
                    <span className="live-dot" />
                    Always learning, always building
                  </div>
                </div>

                <div className="floating-label floating-label-top">
                  <BrainCircuit size={16} />
                  AI & Machine Learning
                </div>

                <div className="floating-label floating-label-bottom">
                  <Code2 size={16} />
                  Software Engineering
                </div>
              </motion.div>
            </div>

          </div>
        </section>

        {/* About */}
        <section id="about" className="section section-muted">
          <div className="section-container">
            <SectionHeading
              eyebrow="A little about me"
              title="Beyond the code, there's a vision."
              description="My journey is driven by curiosity, experimentation, and the desire to build technology that solves real problems."
            />

            <div className="about-grid">
              <div className="about-main">
                <h3>Turning curiosity into creation.</h3>

                <p>
                  I'm an aspiring AI and software developer with a growing
                  interest in intelligent systems, application development,
                  and emerging technologies. From learning HTML and Python
                  to building AI-powered applications, I enjoy understanding
                  how things work and applying that knowledge to real projects.
                </p>

                <p>
                  Building projects like Cognify AI and Student Success AI has
                  strengthened my interest in combining software engineering
                  with artificial intelligence. I believe consistent learning
                  and practical experimentation are essential to becoming a
                  better developer.
                </p>
              </div>

              <div className="about-highlights">
                {[
                  {
                    icon: BrainCircuit,
                    title: 'AI & Technology',
                    text: 'Exploring machine learning, AI tools, and intelligent applications.',
                  },
                  {
                    icon: Layers3,
                    title: 'Practical Building',
                    text: 'Learning by creating projects, testing ideas, and solving problems.',
                  },
                  {
                    icon: Rocket,
                    title: 'Future Direction',
                    text: 'Working towards deeper expertise in AI and software engineering.',
                  },
                ].map((item) => (
                  <div className="highlight-card" key={item.title}>
                    <div className="highlight-icon">
                      <item.icon size={21} />
                    </div>

                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Projects — moved above Skills */}
        <section id="projects" className="section section-muted">
          <div className="section-container">
            <SectionHeading
              eyebrow="Selected work"
              title="Ideas transformed into reality."
              description="A collection of projects where I apply software development, artificial intelligence, and creative problem-solving to build practical digital experiences."
            />

            <div className="projects-grid">
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.number}
                  project={project}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Skills — now after Projects */}
        <section id="skills" className="section">
          <div className="section-container">
            <SectionHeading
              eyebrow="What I work with"
              title="Skills & technologies."
              description="A toolkit developed through hands-on projects, experimentation, and continuous learning across software development, AI engineering, data science, and design."
            />

            <div className="skills-grid">
              {skillGroups.map((group, index) => {
                const Icon = group.icon

                return (
                  <motion.article
                    className="skill-card"
                    key={group.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.07,
                    }}
                  >
                    <div className="skill-card-top">
                      <div className="skill-icon">
                        <Icon size={23} />
                      </div>
                      <span className="skill-number">
                        0{index + 1}
                      </span>
                    </div>

                    <h3>{group.title}</h3>

                    <p className="skill-description">
                      {group.description}
                    </p>

                    <div className="skill-divider" />

                    <div className="skill-tags">
                      {group.skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>
                  </motion.article>
                )
              })}
            </div>

            <div className="learning-note">
              <GitBranch size={20} />
              <p>
                My skills continue to evolve through practical development,
                experimentation, and a commitment to learning new technologies
                and applying them to meaningful projects.
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section contact-section">
          <div className="section-container">
            <motion.div
              className="contact-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="contact-glow contact-glow-one" />
              <div className="contact-glow contact-glow-two" />

              <div className="contact-content">
                <div className="availability-pill">
                  <Sparkles size={14} />
                  Get in touch
                </div>

                <h2>
                  Let's create something
                  <span className="gradient-text">
                    meaningful together.
                  </span>
                </h2>

                <p>
                  I'm always interested in connecting with people who share
                  a passion for technology, artificial intelligence, and
                  building ideas that make a difference.
                </p>

                <div className="contact-actions">
                  <a
                    className="button button-primary"
                    href={`mailto:${EMAIL}`}
                  >
                    <Mail size={17} />
                    Email me
                  </a>

                  <a
                    className="button button-secondary"
                    href={LINKEDIN}
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn <ArrowUpRight size={16} />
                  </a>

                  <a
                    className="button button-secondary"
                    href={GITHUB}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub <Code2 size={16} />
                  </a>
                </div>

                <div className="contact-bottom">
                  Open to learning, collaboration, and new opportunities.
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-inner">
          <Brand />

          <p>
            Building, learning, and exploring the possibilities of technology.
          </p>

          <a className="footer-link" href="#home">
            Back to top <ArrowUpRight size={15} />
          </a>
        </div>

        <p className="footer-copyright">
          © {new Date().getFullYear()} Abdullah Rehman. All rights reserved.
        </p>
      </footer>
    </div>
  )
}

export default App
