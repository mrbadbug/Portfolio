
import { Suspense, useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers3,
  Mail,
  Menu,
  Moon,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { Canvas } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Stars,
  Torus,
} from "@react-three/drei";
import "./App.css";

const BASE_URL = import.meta.env.BASE_URL;

type Project = {
  title: string;
  category: string;
  description: string;
  details: string;
  image: string;
  technologies: string[];
  github: string;
};

const projects: Project[] = [
  {
    title: "NovaBd",
    category: "Full-Stack",
    description:
      "A full-stack web application designed with a modern frontend and scalable backend architecture.",
    details:
      "Developed using React, Tailwind CSS, Node.js, Express, PostgreSQL and Prisma. Features JWT-based authentication and structured database management.",
    image: `${BASE_URL}vvt.png`,
    technologies: [
      "React", "Tailwind CSS", "Node.js", "Express",
      "PostgreSQL", "Prisma", "JWT",
    ],
    github: "https://github.com/mrbadbug/NovaBd",
  },
  {
    title: "eCard_Validator",
    category: "Machine Learning",
    description:
      "An intelligent validation system exploring machine learning and ensemble-based classification.",
    details:
      "Explores deep neural networks and ensemble learning approaches using Python, DNN, XGBoost, LightGBM and Streamlit.",
    image: `${BASE_URL}tt.png`,
    technologies: [
      "Python", "DNN", "XGBoost", "LightGBM", "Streamlit",
    ],
    github: "https://github.com/mrbadbug/eCard_Validator",
  },
  {
    title: "SummarIQ",
    category: "AI / NLP",
    description:
      "An NLP-based text summarization application powered by transformer architectures.",
    details:
      "Uses BART, Transformers and NLTK to explore natural language processing and automated text summarization.",
    image: `${BASE_URL}vv.webp`,
    technologies: [
      "Python", "BART", "Transformers", "NLTK", "NLP",
    ],
    github: "https://github.com/mrbadbug/SummarIQ",
  },
  {
    title: "KYT_Shop",
    category: "Web Development",
    description:
      "A web-based shopping application built using core web development technologies.",
    details:
      "A web development project using PHP, MySQL, HTML, CSS and JavaScript.",
    image: `${BASE_URL}ss.png`,
    technologies: [
      "PHP", "MySQL", "HTML", "CSS", "JavaScript",
    ],
    github: "https://github.com/mrbadbug/KYT_Shop",
  },
];

const skillGroups = [
  {
    title: "Frontend Development",
    icon: Layers3,
    description: "Creating responsive and accessible user interfaces.",
    skills: [
      "HTML", "CSS", "JavaScript", "TypeScript",
      "React", "Tailwind CSS",
    ],
  },
  {
    title: "Backend Development",
    icon: Code2,
    description: "Developing APIs, server-side logic and databases.",
    skills: [
      "Node.js", "Express.js", "PHP", "REST APIs",
      "PostgreSQL", "MySQL", "Prisma", "JWT",
    ],
  },
  {
    title: "Machine Learning & AI",
    icon: BrainCircuit,
    description: "Exploring data-driven applications and intelligent systems.",
    skills: [
      "Python", "Machine Learning", "Deep Learning",
      "XGBoost", "LightGBM", "NLP", "Transformers",
    ],
  },
  {
    title: "Tools & Workflow",
    icon: BriefcaseBusiness,
    description: "Working with modern development and collaboration tools.",
    skills: [
      "Git", "GitHub", "VS Code", "Streamlit",
      "Postman", "Linux",
    ],
  },
];

const navigation = [
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Research", "#research"],
  ["Education", "#education"],
  ["Contact", "#contact"],
];

const softSkills = [
  "Problem Solving",
  "Analytical Thinking",
  "Team Collaboration",
  "Adaptability",
  "Communication",
  "Continuous Learning",
];

const technologies = [
  {
    name: "React",
    category: "Frontend",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "TypeScript",
    category: "Language",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  {
    name: "JavaScript",
    category: "Language",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "Node.js",
    category: "Backend",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  {
    name: "Python",
    category: "Language",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  {
    name: "PostgreSQL",
    category: "Database",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  {
    name: "Tailwind CSS",
    category: "Styling",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  },
  {
    name: "Git",
    category: "Workflow",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  {
    name: "PHP",
    category: "Backend",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
  },
  {
    name: "MySQL",
    category: "Database",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  },
  {
    name: "Express",
    category: "Backend",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  },
  {
    name: "Linux",
    category: "Environment",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
  },
];

const spring = {
  type: "spring" as const,
  stiffness: 85,
  damping: 18,
};

const reveal = {
  hidden: { opacity: 0, y: 38, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { ...spring, duration: 0.75 },
  },
};

const cardReveal = {
  hidden: { opacity: 0, y: 42, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { ...spring, duration: 0.7 },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.05,
    },
  },
};

const tagReveal = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35 },
  },
};

// 3D HERO OBJECT

function TechScene() {
  return (
    <div className="tech-scene" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1.3} />
        <directionalLight position={[4, 4, 5]} intensity={2} />
        <pointLight position={[-4, -2, 3]} intensity={2.5} color="#ff806b" />

        <Suspense fallback={null}>
          <Stars
            radius={35}
            depth={25}
            count={650}
            factor={2}
            fade
            speed={0.4}
          />

          <Float speed={1.4} rotationIntensity={0.45} floatIntensity={0.8}>
            <mesh position={[0, 0, 0]}>
              <icosahedronGeometry args={[1.35, 5]} />
              <MeshDistortMaterial
                color="#ff806b"
                roughness={0.2}
                metalness={0.55}
                distort={0.32}
                speed={1.8}
              />
            </mesh>
          </Float>

          <Float speed={1.1} rotationIntensity={0.3} floatIntensity={0.4}>
            <Torus
              args={[2.05, 0.012, 12, 120]}
              rotation={[0.8, 0.3, 0.4]}
            >
              <meshStandardMaterial
                color="#ffad96"
                emissive="#ff806b"
                emissiveIntensity={0.7}
                metalness={0.8}
              />
            </Torus>
          </Float>

          <Float speed={1.5} floatIntensity={1}>
            <mesh position={[1.8, 1.1, -0.5]} scale={0.2}>
              <octahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color="#f7d9c5"
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
          </Float>

          <Float speed={1.8} floatIntensity={0.8}>
            <mesh position={[-1.8, -1.2, -0.6]} scale={0.16}>
              <icosahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color="#ff806b"
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
          </Float>
        </Suspense>
      </Canvas>
    </div>
  );
}

// PRELOADER

function Preloader({ onComplete }: { onComplete: () => void }) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(
      onComplete,
      prefersReducedMotion ? 150 : 1200
    );
    return () => window.clearTimeout(timer);
  }, [onComplete, prefersReducedMotion]);

  return (
    <motion.div
      className="preloader editorial-preloader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
    >
      <div className="preloader-content">
        <motion.div
          className="preloader-logo"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          ZAKIR HUSSAIN MONIR<span>.</span>
        </motion.div>

        <div className="loader-track">
          <motion.div
            className="loader-progress"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{
              duration: prefersReducedMotion ? 0.1 : 1,
              ease: "easeInOut",
            }}
          />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          FULL STACK WEB DEVELOPER
        </motion.p>
      </div>
    </motion.div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.div className="section-heading" variants={reveal}>
      <span className="section-eyebrow">
        <Sparkles size={14} />
        {eyebrow}
      </span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </motion.div>
  );
}

function App() {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const prefersReducedMotion = useReducedMotion();

  const filters = [
    "All",
    "Full-Stack",
    "Machine Learning",
    "AI / NLP",
    "Web Development",
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const motionReveal = prefersReducedMotion
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : reveal;

  const motionCard = prefersReducedMotion
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : cardReveal;

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <main
      className={`portfolio editorial-theme ${
        darkMode ? "" : "theme-light"
      }`}
    >
      <AnimatePresence mode="wait">
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          className="portfolio-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.55 }}
        >
          <div className="ambient ambient-one" />
          <div className="ambient ambient-two" />
          <div className="ambient ambient-three" />
          <div className="grid-background" />

          {/* NAVIGATION */}

          <header className="site-header">
            <a href="#home" className="brand">
              <span className="brand-mark">M</span>
              <span>MONIR<span className="brand-dot">.</span></span>
            </a>

            <nav className="desktop-nav">
              {navigation.map(([label, href]) => (
                <a href={href} key={label}>{label}</a>
              ))}
            </nav>

            <div className="header-actions">
              <button
                className="theme-toggle"
                aria-label="Toggle theme"
                onClick={() => setDarkMode(!darkMode)}
              >
                {darkMode ? <Sun size={17} /> : <Moon size={17} />}
              </button>

              <a className="header-contact" href="#contact">
                Let's Talk <ArrowUpRight size={15} />
              </a>

              <button
                className="mobile-menu-toggle"
                aria-label="Toggle navigation"
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>

            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.nav
                  className="mobile-nav"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  {navigation.map(([label, href]) => (
                    <a
                      href={href}
                      key={label}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {label}
                    </a>
                  ))}
                </motion.nav>
              )}
            </AnimatePresence>
          </header>

          <div className="page-content">

            {/* HERO */}

            <motion.section
              id="home"
              className="hero section-shell"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.div className="hero-copy" variants={motionReveal}>
                <div className="availability">
                  <span className="availability-dot" />
                  COMPUTER SCIENCE & ENGINEERING GRADUATE
                </div>

                <p className="hero-intro">Hello, I'm</p>

                <h1>
                  Zakir Hussain
                  <span>Monir<span className="accent-dot">.</span></span>
                </h1>

                <h2>Full-Stack Web Developer</h2>
                <h2>ML Engineer</h2>

                <p className="hero-description">
                  I develop web applications across the frontend and
                  backend, with additional interests in Machine Learning
                  and intelligent systems. I enjoy solving engineering
                  problems, learning modern technologies and turning
                  ideas into reliable software.
                </p>

                <div className="hero-actions">
                  <a className="primary-button" href="#projects">
                    View My Projects <ArrowUpRight size={17} />
                  </a>

                  <a
                    className="secondary-button"
                    href={`${BASE_URL}Resume.pdf`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FileText size={16} /> View Resume
                  </a>
                </div>

                <div className="hero-socials">
                  <a
                    href="https://github.com/mrbadbug"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub <ExternalLink size={13} />
                  </a>
                  <span />
                  <a
                    href="https://codeforces.com/profile/monir00"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Codeforces <ExternalLink size={13} />
                  </a>
                </div>
              </motion.div>

              <motion.div className="hero-visual" variants={motionReveal}>
                <TechScene />

                <motion.div
                  className="profile-orbit orbit-one"
                  animate={prefersReducedMotion ? {} : { rotate: 360 }}
                  transition={{
                    duration: 45,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                <motion.div
                  className="profile-orbit orbit-two"
                  animate={prefersReducedMotion ? {} : { rotate: -360 }}
                  transition={{
                    duration: 60,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                <motion.div
                  className="profile-card"
                  whileHover={
                    prefersReducedMotion
                      ? {}
                      : { rotateY: -5, rotateX: 4, y: -6 }
                  }
                  transition={spring}
                >
                  <div className="profile-card-top">
                    <span>PORTFOLIO / 001</span>
                    <span className="profile-status">DEVELOPER</span>
                  </div>

                  <div className="profile-image-wrap">
                    <img
                      src={`${BASE_URL}profile.jpeg`}
                      alt="Zakir Hussain Monir"
                    />
                  </div>

                  <div className="profile-card-info">
                    <span>COMPUTER SCIENCE & ENGINEERING</span>
                    <h3>Zakir Hussain Monir</h3>
                    <p>Full-Stack Web Developer</p>
                  </div>

                  <div className="profile-card-bottom">
                    <span>ENGINEER. BUILD. IMPROVE.</span>
                    <Code2 size={18} />
                  </div>
                </motion.div>

                <motion.div
                  className="floating-chip chip-top"
                  animate={prefersReducedMotion ? {} : { y: [0, -7, 0] }}
                  transition={{ duration: 5, repeat: Infinity }}
                >
                  <Code2 size={17} /> Full-Stack
                </motion.div>

                <motion.div
                  className="floating-chip chip-bottom"
                  animate={prefersReducedMotion ? {} : { y: [0, 7, 0] }}
                  transition={{ duration: 6, repeat: Infinity }}
                >
                  <BrainCircuit size={17} /> Machine Learning
                </motion.div>
              </motion.div>

              <a href="#about" className="hero-scroll">
                <span>SCROLL TO EXPLORE</span>
                <ArrowDown size={15} />
              </a>
            </motion.section>

            {/* EXPERTISE OVERVIEW */}

            <motion.div
              className="overview-strip section-shell"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
            >
              {[
                ["01", "Full-Stack Development"],
                ["02", "Machine Learning"],
                ["03", "Software Engineering"],
              ].map(([number, label]) => (
                <motion.div
                  className="overview-item"
                  variants={motionCard}
                  key={number}
                >
                  <span>{number}</span>
                  <p>{label}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* TECHNOLOGY LOGOS */}

            <motion.section
              className="section-shell technology-section"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={staggerContainer}
            >
              <SectionHeading
                eyebrow="MY TECHNOLOGY STACK"
                title="Built with modern tools."
                description="Technologies I use to build, experiment and bring software ideas to life."
              />

              <motion.div
                className="technology-grid"
                variants={staggerContainer}
              >
                {technologies.map((tech, index) => (
                  <motion.div
                    className="technology-logo glass-panel"
                    key={tech.name}
                    variants={motionCard}
                    whileHover={
                      prefersReducedMotion
                        ? {}
                        : { y: -8, scale: 1.045, rotateX: 5 }
                    }
                    transition={spring}
                  >
                    <div className="technology-logo-image">
                      <img
                        src={tech.logo}
                        alt={`${tech.name} logo`}
                        loading="lazy"
                      />
                    </div>
                    <h3>{tech.name}</h3>
                    <span>{tech.category}</span>
                    <small>0{index + 1}</small>
                  </motion.div>
                ))}
              </motion.div>
            </motion.section>

            {/* ABOUT */}

            <motion.section
              id="about"
              className="section-shell content-section"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={staggerContainer}
            >
              <SectionHeading
                eyebrow="ABOUT ME"
                title="Engineering with purpose."
                description="A software developer focused on practical solutions, continuous learning and thoughtful engineering."
              />

              <div className="about-layout">
                <motion.div
                  className="about-copy glass-panel"
                  variants={motionReveal}
                >
                  <span className="panel-label">MY BACKGROUND</span>
                  <h3>From ideas to<span> working solutions.</span></h3>

                  <p>
                    I'm Zakir Hussain Monir, a Computer Science and
                    Engineering graduate with a focus on Full-Stack
                    Web Development and an interest in Machine Learning.
                  </p>

                  <p>
                    I enjoy understanding how systems work, developing
                    applications across the stack and exploring
                    technologies that solve real-world problems. I value
                    readable code, structured development and continuous
                    improvement.
                  </p>

                  <a className="text-link" href="mailto:monir0000@gmail.com">
                    Contact me <ArrowUpRight size={15} />
                  </a>
                </motion.div>

                <motion.div className="about-facts" variants={staggerContainer}>
                  {[
                    ["01", "Full-Stack Development", "Frontend, backend and database integration"],
                    ["02", "Problem Solving", "Analytical thinking and structured solutions"],
                    ["03", "Research & Exploration", "Machine Learning, NLP and explainable AI"],
                  ].map(([number, title, text]) => (
                    <motion.div
                      className="fact-card glass-panel"
                      variants={motionCard}
                      key={number}
                    >
                      <span>{number}</span>
                      <div>
                        <h4>{title}</h4>
                        <p>{text}</p>
                      </div>
                      <ArrowUpRight size={17} />
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.section>

            {/* PROJECTS */}

            <motion.section
              id="projects"
              className="section-shell content-section"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.12 }}
              variants={staggerContainer}
            >
              <SectionHeading
                eyebrow="SELECTED PROJECTS"
                title="Work that demonstrates my skills."
                description="Selected software development and machine learning projects, highlighting practical implementation and technical exploration."
              />

              <motion.div className="project-filters" variants={motionReveal}>
                {filters.map((filter) => (
                  <button
                    key={filter}
                    className={activeFilter === filter ? "active" : ""}
                    onClick={() => {
                      setActiveFilter(filter);
                      setExpandedProject(null);
                    }}
                  >
                    {filter}
                  </button>
                ))}
              </motion.div>

              <motion.div className="projects-grid" layout>
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project, index) => (
                    <motion.article
                      className="project-card glass-panel"
                      key={project.title}
                      layout
                      variants={motionCard}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.16 }}
                      exit={{ opacity: 0, scale: 0.95, y: 20 }}
                      transition={{
                        ...spring,
                        delay: prefersReducedMotion ? 0 : index * 0.1,
                      }}
                      whileHover={
                        prefersReducedMotion ? {} : { y: -7, scale: 1.01 }
                      }
                    >
                      <div className="project-image">
                        <img
                          src={project.image}
                          alt={`${project.title} preview`}
                        />
                        <span className="project-number">
                          PROJECT / 0{projects.indexOf(project) + 1}
                        </span>
                        <a
                          className="project-image-link"
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open ${project.title} repository`}
                        >
                          <ArrowUpRight size={20} />
                        </a>
                      </div>

                      <div className="project-body">
                        <div className="project-category">{project.category}</div>
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>

                        <AnimatePresence>
                          {expandedProject === project.title && (
                            <motion.p
                              className="project-details"
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                            >
                              {project.details}
                            </motion.p>
                          )}
                        </AnimatePresence>

                        <div className="project-tags">
                          {project.technologies.map((technology) => (
                            <span key={technology}>{technology}</span>
                          ))}
                        </div>

                        <div className="project-footer">
                          <button
                            className="text-link"
                            onClick={() =>
                              setExpandedProject(
                                expandedProject === project.title
                                  ? null
                                  : project.title
                              )
                            }
                          >
                            {expandedProject === project.title
                              ? "Show less"
                              : "Project details"}
                            <ArrowUpRight size={15} />
                          </button>

                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.title} GitHub repository`}
                          >
                            <Code2 size={18} />
                          </a>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>
            </motion.section>

            {/* TECHNICAL SKILLS */}

            <motion.section
              id="skills"
              className="section-shell content-section"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.12 }}
              variants={staggerContainer}
            >
              <SectionHeading
                eyebrow="TECHNICAL EXPERTISE"
                title="Tools I work with."
                description="My technical toolkit across frontend, backend, machine learning and development workflows."
              />

              <motion.div className="skills-grid" variants={staggerContainer}>
                {skillGroups.map((group, index) => {
                  const Icon = group.icon;

                  return (
                    <motion.article
                      className="skill-card glass-panel"
                      key={group.title}
                      variants={motionCard}
                      whileHover={
                        prefersReducedMotion ? {} : { y: -7, scale: 1.015 }
                      }
                      transition={spring}
                    >
                      <div className="skill-card-top">
                        <div className="skill-icon"><Icon size={22} /></div>
                        <span>0{index + 1}</span>
                      </div>

                      <h3>{group.title}</h3>
                      <p>{group.description}</p>

                      <motion.div
                        className="skill-tags"
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                      >
                        {group.skills.map((skill) => (
                          <motion.span key={skill} variants={tagReveal}>
                            {skill}
                          </motion.span>
                        ))}
                      </motion.div>
                    </motion.article>
                  );
                })}
              </motion.div>
            </motion.section>

            {/* PROFESSIONAL SKILLS */}

            <motion.section
              id="soft-skills"
              className="section-shell content-section soft-skills-section"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={staggerContainer}
            >
              <SectionHeading
                eyebrow="WORKING APPROACH"
                title="Beyond writing code."
                description="The habits and working principles I bring to engineering projects."
              />

              <motion.div className="soft-skills-grid" variants={staggerContainer}>
                {softSkills.map((skill, index) => (
                  <motion.div
                    className="soft-skill-item glass-panel"
                    key={skill}
                    variants={motionCard}
                    whileHover={prefersReducedMotion ? {} : { y: -5 }}
                  >
                    <span>0{index + 1}</span>
                    <h3>{skill}</h3>
                    <ArrowUpRight size={17} />
                  </motion.div>
                ))}
              </motion.div>
            </motion.section>

            {/* RESEARCH */}

            <motion.section
              id="research"
              className="section-shell content-section"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={staggerContainer}
            >
              <SectionHeading
                eyebrow="RESEARCH & PUBLICATION"
                title="Exploring beyond applications."
                description="Academic research in machine learning, interpretability and explainable AI."
              />

              <motion.article
                className="research-card glass-panel"
                variants={motionCard}
                whileHover={prefersReducedMotion ? {} : { y: -6 }}
              >
                <div className="research-icon"><BrainCircuit size={25} /></div>

                <div className="research-content">
                  <span className="panel-label">RESEARCH PUBLICATION</span>
                  <h3>
                    An Interpretable Ensemble Learning Framework for
                    Predicting Academic Performance: Quantifying Social
                    Media's Influence Through Explainable AI
                  </h3>
                  <p>
                    Research focused on interpretable ensemble learning
                    and understanding the influence of social media
                    through explainable artificial intelligence.
                  </p>
                  <a
                    href="https://doi.org/10.1109/QPAIN69676.2026.11546503"
                    target="_blank"
                    rel="noreferrer"
                    className="text-link"
                  >
                    Read publication <ExternalLink size={15} />
                  </a>
                </div>

                <span className="research-decoration">RESEARCH / 001</span>
              </motion.article>
            </motion.section>

            {/* EDUCATION */}

            <motion.section
              id="education"
              className="section-shell content-section"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={staggerContainer}
            >
              <SectionHeading
                eyebrow="EDUCATION"
                title="Academic foundation."
                description="My educational background in science and computer science."
              />

              <div className="education-layout">
                <motion.div className="education-list" variants={staggerContainer}>
                  <motion.article
                    className="education-card glass-panel"
                    variants={motionCard}
                  >
                    <div className="education-icon"><GraduationCap size={21} /></div>
                    <div>
                      <span className="education-date">2022 — 2026</span>
                      <h3>BSc in Computer Science & Engineering</h3>
                      <p>Daffodil International University</p>
                    </div>
                  </motion.article>

                  <motion.article
                    className="education-card glass-panel"
                    variants={motionCard}
                  >
                    <div className="education-icon"><GraduationCap size={21} /></div>
                    <div>
                      <span className="education-date">2017 — 2021</span>
                      <h3>SSC & HSC — Science</h3>
                      <p>Dhaka Residential Model College</p>
                      <span className="education-result">GPA 5.0 / 5.0</span>
                    </div>
                  </motion.article>
                </motion.div>

                <motion.div className="language-card glass-panel" variants={motionCard}>
                  <span className="panel-label">LANGUAGES</span>
                  <h3>Communication</h3>
                  <div className="language-row">
                    <span>English</span>
                    <strong>Fluent</strong>
                  </div>
                  <div className="language-row">
                    <span>Bangla</span>
                    <strong>Fluent</strong>
                  </div>
                </motion.div>
              </div>
            </motion.section>

            {/* CONTACT */}

            <motion.section
              id="contact"
              className="section-shell content-section contact-section"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={staggerContainer}
            >
              <motion.div className="contact-card glass-panel" variants={motionReveal}>
                <div className="contact-decoration">
                  <span /><span /><span />
                </div>

                <span className="section-eyebrow">
                  <Mail size={14} /> GET IN TOUCH
                </span>

                <h2>Let's discuss<span> the next opportunity.</span></h2>

                <p>
                  I'm interested in graduate software engineering
                  opportunities, full-stack development and collaborative
                  projects where I can contribute and continue growing
                  as an engineer.
                </p>

                <a className="primary-button" href="mailto:monir0000@gmail.com">
                  Contact Me <ArrowUpRight size={17} />
                </a>

                <span className="contact-email">monir0000@gmail.com</span>
              </motion.div>
            </motion.section>

            {/* FOOTER */}

            <footer className="site-footer section-shell">
              <a href="#home" className="brand">
                <span className="brand-mark">M</span>
                <span>MONIR<span className="brand-dot">.</span></span>
              </a>

              <p>Designed & built with purpose.</p>

              <div className="footer-links">
                <a href="https://github.com/mrbadbug" target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a href="https://codeforces.com/profile/monir00" target="_blank" rel="noreferrer">
                  Codeforces
                </a>
                <a href="mailto:monir0000@gmail.com">Email</a>
              </div>

              <button
                type="button"
                onClick={scrollToTop}
                className="back-to-top"
              >
                Back to top <ArrowUpRight size={14} />
              </button>

              <span className="copyright">
                © {new Date().getFullYear()} Monir. All rights reserved.
              </span>
            </footer>
          </div>
        </motion.div>
      )}
    </main>
  );
}

export default App;
