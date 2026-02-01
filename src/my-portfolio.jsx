import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Code2,
  Rocket,
  Zap,
  Star,
  ArrowRight,
} from "lucide-react";
import "./my-portfolio.css";

export default function Portfolio() {
  const [scrollY, setScrollY] = useState(0);
  const [activeCard, setActiveCard] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [visibleSections, setVisibleSections] = useState({});
  const sectionRefs = useRef({});

  const generateParticles = () => {
    return [...Array(250)].map(() => ({
      top: Math.random() * 100,
      left: Math.random() * 100,
      delay: Math.random() * 1.5,
      duration: 8 + Math.random() * 1.2,
    }));
  };

  const generateParallaxOrbs = () => {
    return [...Array(10)].map(() => ({
      width: 50 + Math.random() * 150,
      height: 50 + Math.random() * 150,
      top: Math.random() * 100,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 5 + Math.random() * 10,
    }));
  };

  const particles = useMemo(() => generateParticles(), []);
  const parallaxOrbs = useMemo(() => generateParallaxOrbs(), []);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => ({
              ...prev,
              [entry.target.id]: true,
            }));
          }
        });
      },
      { threshold: 0.1 },
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      observer.disconnect();
    };
  }, []);

  const projects = [
    {
      title: "WeatherFlow Pro",
      description:
        "Real-time weather tracking with beautiful UI, location services, and multi-city support",
      tech: ["React", "Node.js", "Express", "MongoDB", "Weather API"],
      gradient: "blue-gradient",
      icon: "⛅",
    },
    {
      title: "SpecMatch",
      description:
        "Smart phone comparison tool with advanced filtering and side-by-side analysis",
      tech: [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "React Components",
        "Data Filtering",
      ],
      gradient: "purple-gradient",
      icon: "📱",
    },
    {
      title: "PokéDex Universe",
      description:
        "Interactive Pokémon encyclopedia with smooth animations and search",
      tech: [
        "JavaScript",
        "PokéAPI",
        "CSS3",
        "Responsive",
        "html5",
        "annimation",
      ],
      gradient: "orange-gradient",
      icon: "🐦‍🔥",
    },
  ];

  const skills = [
    { name: "React ", icon: "⚛️", color: "#3b82f6" },
    { name: "Node.js ", icon: "🔗", color: "#10b981" },
    { name: "MongoDB", icon: "🍃", color: "#059669" },
    { name: "Express", icon: "🚂", color: "#f59e0b" },
    { name: "JavaScript", icon: "🇯🇸", color: "#eab308" },
    { name: "HTML5", icon: "📄", color: "#f97316" },
    { name: "CSS3", icon: "🎨", color: "#ec4899" },
    { name: "java", icon: "☕", color: "#ef4444" },
    { name: "Git & GitHub", icon: "👾", color: "#a855f7" },
  ];

  const experiences = [
    {
      company: "Glassersoft Technologies",
      role: "Angular Developer Intern",
      period: "Jul - Aug 2025",
      description:
        "Developed backend services using Node.js and Express, built and integrated RESTful APIs,and supported frontend applications with efficient data handling and business logic.",
      color: "blue-exp",
    },
    {
      company: "Infosys Springboard",
      role: "Virtual Internship - React Developer",
      period: "Sep - Nov 2025",
      description:
        "Built modular React applications, developed responsive user interfaces using hooks and state management, and implemented frontend logic to simulate real-world application behavior.",
      color: "purple-exp",
    },
    {
      company: "Innotech",
      role: "Graphic Design Intern",
      period: "Jan - Feb 2025",
      description:
        "Built digital creatives and social media visuals, collaborated with design and development teams, and delivered brand-aligned graphic assets for multiple platforms.",
      color: "orange-exp",
    },
  ];

  return (
    <div className="portfolio-container">
      {/* Animated Background */}
      <div className="animated-background">
        <div className="floating-orb orb-1" />
        <div className="floating-orb orb-2" />
        <div className="floating-orb orb-3" />

        {particles.map((particle, i) => {
          const particleX = (particle.left / 100) * window.innerWidth;
          const particleY = (particle.top / 100) * window.innerHeight;
          const distance = Math.sqrt(
            Math.pow(particleX - mousePos.x, 2) +
              Math.pow(particleY - mousePos.y, 2),
          );
          const moveDistance = (Math.max(0, 100 - distance) / 100) * 30;
          const angle = Math.atan2(
            particleY - mousePos.y,
            particleX - mousePos.x,
          );
          const offsetX = Math.cos(angle) * moveDistance;
          const offsetY = Math.sin(angle) * moveDistance;

          return (
            <div
              key={i}
              className="particle"
              style={{
                top: `${particle.top}%`,
                left: `${particle.left}%`,
                animationDelay: `${particle.delay}s`,
                animationDuration: `${particle.duration}s`,
                transform: `translate(calc(${offsetX}px + var(--float-x, 0px)), calc(${offsetY}px + var(--float-y, 0px))) scale(var(--particle-scale, 1))`,
                transition: "transform 0.1s ease-out",
              }}
            />
          );
        })}
      </div>

      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-content">
          <div className="logo-container">
            <div className="logo-box">P</div>
            <span className="logo-text">PRIYADARSHI PRANAYA ROUT</span>
          </div>
          <div className="nav-links">
            <a href="#work" className="nav-link">
              Work
            </a>
            <a href="#skills" className="nav-link">
              Skills
            </a>
            <a href="#experiences" className="nav-link">
              Experience
            </a>
            <a href="#contact" className="nav-btn">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div
          className="parallax-bg"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        >
          {parallaxOrbs.map((orb, i) => (
            <div
              key={i}
              className="parallax-orb"
              style={{
                width: `${orb.width}px`,
                height: `${orb.height}px`,
                top: `${orb.top}%`,
                left: `${orb.left}%`,
                animationDelay: `${orb.delay}s`,
                animationDuration: `${orb.duration}s`,
              }}
            />
          ))}
        </div>

        <div className="hero-content">
          <div className="hero-badge animate-fade-in">
            <span className="badge-text">✨ Full Stack Developer</span>
          </div>

          <h1 className="hero-title">
            <div className="title-line">
              <div className="animate-slide-up">Hi, I'm </div>
            </div>
            <div className="title-line">
              <span className="name-gradient animate-slide-up delay-1">
                Priyadarshi Pranaya Rout
              </span>
            </div>
            <br />
            <div className="title-line">
              <span className="subtitle animate-slide-up delay-2">
                I Build Amazing
              </span>
            </div>
            <div className="title-line">
              <span className="shimmer-text animate-slide-up delay-3">
                Web applications using modern technologies.
              </span>
            </div>
          </h1>

          <p
            className="hero-description animate-fade-in-delayed"
            style={{ transform: `translateY(${scrollY * 0.1}px)` }}
          >
            Crafting performant and user-focused web applications using React,
            Node.js, using modern web technologies and clean, maintainable code.
          </p>

          <div className="hero-buttons animate-fade-in-more-delayed">
            <a href="#work" className="btn-primary">
              View My Work
              <ArrowRight className="btn-icon" />
            </a>
            <a href="#contact" className="btn-secondary">
              Get In Touch
            </a>
          </div>

          <div className="social-links animate-fade-in-more-delayed">
            <a
              href="https://github.com/Ppranayarout"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
            >
              <Github size={20} />
            </a>
            <a
              href="https://linkedin.com/in/priyadarshi-pranaya-rout-04b7082a0"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:priyadarshi.pranaya.rout@gmail.com"
              className="social-icon"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="scroll-indicator">
          <div className="scroll-mouse">
            <div className="scroll-wheel" />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="work"
        ref={(el) => (sectionRefs.current.work = el)}
        className="section projects-section"
      >
        <div className="container">
          <div
            className={`section-header ${visibleSections.work ? "visible" : ""}`}
          >
            <h2 className="section-title">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="section-subtitle">Some of my recent works</p>
          </div>

          <div className="projects-grid">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className={`project-card ${visibleSections.work ? "visible" : ""}`}
                style={{
                  transitionDelay: `${idx * 0.2}s`,
                  transform:
                    activeCard === idx
                      ? `perspective(1000px) rotateX(${(mousePos.y - window.innerHeight / 2) * 0.01}deg) rotateY(${(mousePos.x - window.innerWidth / 2) * -0.01}deg) scale(1.05)`
                      : "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)",
                }}
                onMouseEnter={() => setActiveCard(idx)}
                onMouseLeave={() => setActiveCard(null)}
              >
                <div className={`project-gradient ${project.gradient}`} />
                <div
                  className={`project-shine ${activeCard === idx ? "active" : ""}`}
                />

                <div className="project-icon">{project.icon}</div>

                <h3 className="project-title">{project.title}</h3>

                <p className="project-description">{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div
                  className={`project-link ${activeCard === idx ? "visible" : ""}`}
                >
                  View Project
                  <ArrowRight className="link-arrow" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        ref={(el) => (sectionRefs.current.skills = el)}
        className="section skills-section"
      >
        <div className="container">
          <div
            className={`section-header ${visibleSections.skills ? "visible" : ""}`}
          >
            <h2 className="section-title">
              Technical <span className="gradient-text">Skills</span>
            </h2>
            <p className="section-subtitle">Technologies i work with</p>
          </div>

          <div className="skills-grid">
            {skills.map((skill, idx) => (
              <div
                key={idx}
                className={`skill-card ${visibleSections.skills ? "visible" : ""}`}
                style={{
                  transitionDelay: `${idx * 0.1}s`,
                  borderColor: skill.color,
                  boxShadow: `0 0 20px ${skill.color}40`,
                }}
              >
                <div className="skill-header">
                  <span className="skill-icon" style={{ color: skill.color }}>
                    {skill.icon}
                  </span>

                  <h3 className="skill-name" style={{ color: skill.color }}>
                    {skill.name}
                  </h3>

                  <div />
                </div>
              </div>
            ))}
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">
                <Code2 size={32} />
              </div>
              <div className="stat-number">10+</div>
              <div className="stat-label">Projects Built</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <Rocket size={32} />
              </div>
              <div className="stat-number">3+</div>
              <div className="stat-label">Internships</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <Star size={32} />
              </div>
              <div className="stat-number">5+</div>
              <div className="stat-label">Certifications</div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        id="experiences"
        ref={(el) => (sectionRefs.current.experiences = el)}
        className="section experience-section"
      >
        <div className="container">
          <div
            className={`section-header ${visibleSections.experiences ? "visible" : ""}`}
          >
            <h2 className="section-title">
              Work <span className="gradient-text">Experience</span>
            </h2>
            <p className="section-subtitle">My professional journey</p>
          </div>

          <div className="experience-list">
            {experiences.map((exp, idx) => (
              <div key={idx} className={`experience-card ${exp.color}`}>
                <div className="exp-overlay" />

                <div className="exp-header">
                  <div className="exp-info">
                    <h3 className="exp-company">{exp.company}</h3>
                    <p className="exp-role">{exp.role}</p>
                  </div>
                  <span className="exp-period">{exp.period}</span>
                </div>

                <p className="exp-description">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section contact-section">
        <div className="container-small">
          <div className="contact-content">
            <h2 className="contact-title">
              Let's Work <span className="gradient-text">Together</span>
            </h2>
            <p className="contact-subtitle">
              Have a project in mind? Let's create something amazing!
            </p>
          </div>

          <div className="contact-card">
            <div className="contact-info">
              <div className="contact-item">
                <Mail className="contact-icon" />
                <a
                  href="mailto:ppranayarout@gmail.com"
                  className="contact-link"
                >
                  ppranayarout@gmail.com
                </a>
              </div>

              <div className="contact-details">
                📍 Bhubaneswar, Odisha | 📞+91 7894843957
              </div>

              <div className="contact-cta">
                <a
                  href="mailto:priyadarshi.pranaya.rout@gmail.com"
                  className="btn-large"
                >
                  Send Message
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p className="footer-text">
            © 2026 Priyadarshi Pranaya Rout. All rights reserved.
          </p>
          <div className="footer-links">
            <a
              href="https://github.com/Pranayarout"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon"
            >
              <Github size={20} />
            </a>
            <a
              href="https://linkedin.com/in/priyadarshi-pranaya-rout-04b7082a0"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:priyadarshi.pranaya.rout@gmail.com"
              className="footer-icon"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
