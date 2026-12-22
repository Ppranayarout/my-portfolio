import { useEffect, useState } from "react";
import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  MapPin,
  Database,
  Download,
} from "lucide-react";
import {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiHtml5,
  SiGit,
  SiPostman,
  SiAngular,
  SiWhatsapp,
} from "react-icons/si";
import "./my-portfolio.css";

const PHOTO = "/profile.jpg";
const EMAIL = "ppranayarout@gmail.com";
const GH = "https://github.com/Ppranayarout";
const LI = "https://www.linkedin.com/in/priyadarshi-pranaya-rout-04b7082a0";
const repo = (r) => `${GH}/${r}`;

const best = [
  {
    n: "01",
    title: "Civix",
    short: "Civic issue reporting platform",
    lang: "JavaScript",
    text: "MERN civic issue reporting platform. Citizens submit public grievances online; an admin dashboard lets authorities review, verify, update and resolve them.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    repo: "Civix-Digital-Civic-Engagement-Petition-Platform",
  },
  {
    n: "02",
    title: "Smartphone Finder",
    short: "Phone comparison tool",
    lang: "JavaScript",
    text: "Phone compatibility checker with comparison logic, spec filtering and Express + MongoDB backend APIs.",
    tech: ["React", "Express", "MongoDB"],
    repo: "smartphone-finder",
  },
  {
    n: "03",
    title: "Squeeze",
    short: "PDF tools app, like iLovePDF",
    lang: "TypeScript",
    text: "PDF tools web app in the style of iLovePDF.",
    tech: ["TypeScript", "PDF tools"],
    repo: "Squeeze",
  },
];
const more = [
  [
    "Voyage AI Planner",
    "AI-assisted travel planning app.",
    "TypeScript",
    "voyage-ai-planner-",
  ],
  [
    "Career Navigator AI",
    "AI career guidance app (private).",
    "TypeScript",
    null,
  ],
  [
    "Cricket Score App",
    "Cricket score tracking app.",
    "JavaScript",
    "cricket-score-app",
  ],
  ["hbplus-fit", "Fitness app.", "TypeScript", "hbplus-fit"],
  [
    "ai-partner-LOOP",
    "AI partner experiment.",
    "TypeScript",
    "ai-partner-LOOP",
  ],
  ["air-canva", "Design canvas experiment.", "TypeScript", "air-canva"],
  [
    "Pokédex",
    "Pokémon search with live PokéAPI data.",
    "JavaScript",
    "pokedex",
  ],
  [
    "auto-mail-and-wpmsg-sender",
    "Automated mail and WhatsApp sender.",
    "HTML",
    "auto-mail-and-wpmsg-sender",
  ],
  [
    "locationtracker-in-fake-ui",
    "Location tracker UI.",
    "TypeScript",
    "locationtracker-in-fake-ui",
  ],
  ["birthday-wish", "Birthday wish page.", "TypeScript", "birthday-wish"],
  [
    "instagram-login-react",
    "Instagram login clone.",
    "JavaScript",
    "instagram-login-react",
  ],
];

const stack = [
  ["React", SiReact, "#61dafb", 90],
  ["Angular", SiAngular, "#dd0031", 80],
  ["JavaScript", SiJavascript, "#f7df1e", 92],
  ["TypeScript", SiTypescript, "#3178c6", 70],
  ["Node.js", SiNodedotjs, "#68a063", 76],
  ["Express", SiExpress, "#ffffff", 74],
  ["MongoDB", SiMongodb, "#47a248", 72],
  ["SQL", Database, "#7fe8e4", 70],
  ["Tailwind", SiTailwindcss, "#38bdf8", 80],
  ["HTML / CSS", SiHtml5, "#e44d26", 90],
];
const tools = [
  [SiGit, "Git"],
  [Github, "GitHub"],
  [SiPostman, "Postman"],
];

const chips = [
  [SiReact, "React", "#61dafb"],
  [SiAngular, "Angular", "#dd0031"],
  [SiNodedotjs, "Node.js", "#68a063"],
  [SiJavascript, "JavaScript", "#f7df1e"],
  [SiTypescript, "TypeScript", "#3178c6"],
  [SiMongodb, "MongoDB", "#47a248"],
];

const jobs = [
  [
    "Apr 2026 – Present",
    "Ingeni Infosystem Pvt Ltd",
    "Software Engineer",
    "Front-end development with JavaScript, building user-friendly interfaces and improving user experience.",
  ],
  [
    "Sep – Nov 2025",
    "Infosys Springboard",
    "Virtual Internship 6.0 (React.js)",
    "Structured training in programming fundamentals and application development, with case-based project simulations and exposure to SDLC practices.",
  ],
  [
    "Jul – Aug 2025",
    "Glassiersoft Technologies",
    "Frontend Developer Intern",
    "Built reusable React components and feature-level routing, integrated REST APIs with HTTP interceptors, and helped debug Node.js and Express APIs in a Git feature-branch workflow.",
  ],
  [
    "Jan – Feb 2025",
    "Innotech",
    "Graphic Design Intern",
    "Created digital and social media visuals and brand-aligned assets.",
  ],
];
const belt = [...best.map((p) => [p.title, p.text, p.lang, p.repo]), ...more];
const stats = [
  ["15", "GitHub repos"],
  ["4", "roles & internships"],
  ["2026", "B.Tech graduate"],
  ["3", "certificates & awards"],
];

export default function Portfolio() {
  const [photo, setPhoto] = useState(true);
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const els = [...document.querySelectorAll(".reveal")];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((e) => e.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (list) =>
        list.forEach((e) => e.target.classList.toggle("in", e.isIntersecting)),
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  return (
    <div className="page">
      <div className="screen">
        <nav className="nav">
          <a href="#top" className="logo">
            {photo ? (
              <img className="avatar" src={PHOTO} alt="" />
            ) : (
              <span>[P]</span>
            )}
            <b>
              PRIYADARSHI<small>— Software Engineer</small>
            </b>
          </a>
          <div className="pill">
            {["About", "Projects", "Experience", "Education", "Contact"].map(
              (n) => (
                <a key={n} href={`#${n.toLowerCase()}`}>
                  {n}
                </a>
              ),
            )}
          </div>
          <div className="nav-r">
            <small>Bhubaneswar, IN • {time} IST</small>
            <a href={`mailto:${EMAIL}`} className="btn grad">
              Connect <ArrowUpRight size={16} />
            </a>
          </div>
        </nav>

        <header id="top" className="hero">
          <div>
            <span className="eyebrow">
              ✦ Front-end &amp; MERN stack developer
            </span>
            <h1>
              PRIYADARSHI
              <br />
              <span className="g">PRANAYA ROUT</span>
            </h1>
            <p className="lead">
              Software engineer skilled in JavaScript, React and the MERN stack.
              Turning ideas and backend logic into clean, user-friendly digital
              products.
            </p>
            <div className="actions">
              <a href="#projects" className="btn grad glow">
                Explore Work <ArrowUpRight size={16} />
              </a>
              <a href="#contact" className="btn ghost">
                Get in touch <ArrowUpRight size={16} />
              </a>
            </div>
            <ul className="chips">
              {chips.map(([I, n, c]) => (
                <li key={n}>
                  <I color={c} size={16} />
                  {n}
                </li>
              ))}
            </ul>
            <pre className="term">
              <span>~ priyadarshi %</span> <b>npx whoami --live</b>
              {"\n"}
              <em>✓</em> <i>Core Stack:</i> React • Node • Express • MongoDB
              {"\n"}
              <em>✓</em> <i>Experience:</i> Software Engineer • 3 internships •
              15 repos
            </pre>
          </div>

          <div className="portrait">
            <div className="layer l1" />
            <div className="layer l2" />
            <div className="frame">
              {photo ? (
                <img
                  src={PHOTO}
                  alt="Priyadarshi Pranaya Rout"
                  onError={() => setPhoto(false)}
                />
              ) : (
                <span>Add public/profile.jpg</span>
              )}
            </div>
            <span className="float f1">
              <MapPin size={11} />
              Bhubaneswar
            </span>
            <span className="float f2">Software Engineer</span>
            <span className="float f3">Ingeni Infosystem</span>
          </div>
        </header>

        <section className="bento">
          <div id="stack" className="box">
            <h4>Core tech stack &amp; ecosystem</h4>
            <div className="tiles">
              {stack.map(([n, I, c, v]) => (
                <div key={n} className="tile">
                  <I size={24} color={c} />
                  {n}
                  <i style={{ "--v": v + "%" }} />
                </div>
              ))}
            </div>
            <p className="tools">
              {tools.map(([I, n]) => (
                <span key={n}>
                  <I size={14} />
                  {n}
                </span>
              ))}
              <span>REST APIs</span>
            </p>
          </div>
          <div className="box">
            <h4>Contributions &amp; impact</h4>
            <dl className="stats">
              {stats.map(([n, l]) => (
                <div key={l}>
                  <dt>{n}</dt>
                  <dd>{l}</dd>
                </div>
              ))}
            </dl>
            <div className="socials">
              <a href={GH} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github size={17} />
              </a>
              <a
                href={LI}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={17} />
              </a>
              <a href={`mailto:${EMAIL}`} aria-label="Email">
                <Mail size={17} />
              </a>
            </div>
          </div>
        </section>
      </div>

      <section id="about">
        <h2 className="reveal" data-from="l">
          About <span className="g">me</span>
        </h2>
        <div className="grid2">
          <div className="box about reveal" data-from="l">
            <p>
              I’m Priyadarshi, a software engineer from Bhubaneswar, Odisha. I
              graduated with a B.Tech in Computer Science from Gandhi
              Engineering College and now work as a Software Engineer at Ingeni
              Infosystem, focusing on front-end development and JavaScript.
            </p>
            <p>
              I enjoy building user-friendly interfaces and full-stack MERN
              apps, and shaping technical solutions around what teams and users
              really need. Along the way I’ve done internships in React and
              front-end development, and won the Human-AI Collaboration event at
              my college TechFest.
            </p>
          </div>
          <dl className="box facts reveal" data-from="r">
            {[
              ["Based in", "Bhubaneswar, Odisha"],
              ["Role", "Software Engineer, Ingeni Infosystem"],
              ["Education", "B.Tech CSE, GEC (2026)"],
              ["Focus", "Front-end & MERN stack"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="projects">
        <h2 className="reveal" data-from="l">
          All <span className="g">projects</span>
        </h2>
        <div className="belt reveal" data-from="u">
          <div className="track">
            {[0, 1].map((copy) =>
              belt.map(([t, d, l, r]) => {
                const Tag = r ? "a" : "div";
                return (
                  <Tag
                    key={copy + t}
                    aria-hidden={copy ? "true" : undefined}
                    tabIndex={copy ? -1 : undefined}
                    {...(r
                      ? { href: repo(r), target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="box mini"
                  >
                    <b>{t}</b>
                    <p>{d}</p>
                    <small>
                      {l}
                      {r ? " ↗" : ""}
                    </small>
                  </Tag>
                );
              }),
            )}
          </div>
        </div>
        <a
          href={`${GH}?tab=repositories`}
          target="_blank"
          rel="noreferrer"
          className="btn ghost all"
        >
          See all repositories <ArrowUpRight size={16} />
        </a>
      </section>

      <section id="experience">
        <h2 className="reveal" data-from="l">
          Work <span className="g">experience</span>
        </h2>
        <div className="box timeline">
          {jobs.map(([d, c, r, t], i) => (
            <article key={c} className="reveal" data-from={i % 2 ? "r" : "l"}>
              <time>{d}</time>
              <div>
                <h3>{c}</h3>
                <strong>{r}</strong>
                <p>{t}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="education">
        <h2 className="reveal" data-from="r">
          Education &amp; <span className="g">certifications</span>
        </h2>
        <div className="grid2">
          <div className="box reveal" data-from="l">
            <h4>Education</h4>
            <h3>Gandhi Engineering College</h3>
            <strong>B.Tech, Computer Science &amp; Engineering</strong>
            <p>2022 – 2026 · Bhubaneswar</p>
            <ul className="edu">
              <li>Senior Secondary (XII), CHSE Board</li>
              <li>Secondary (X), BSE Odisha</li>
            </ul>
          </div>
          <div className="box reveal" data-from="r">
            <h4>Certifications &amp; awards</h4>
            <ul className="edu big">
              <li>
                Full Stack Web Development (MERN Stack)
                <small>Apna College</small>
              </li>
              <li>
                Data Structures &amp; Algorithms in Java
                <small>Apna College</small>
              </li>
              <li>
                Human-AI Collaboration, Winner<small>College TechFest</small>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="contact" className="box contact reveal" data-from="u">
        <h2>
          Let’s build something <span className="g">together</span>
        </h2>
        <div className="actions">
          <a href={`mailto:${EMAIL}`} className="btn grad glow">
            {EMAIL} <ArrowUpRight size={16} />
          </a>
          <a
            href="https://wa.me/917894843957"
            target="_blank"
            rel="noreferrer"
            className="btn ghost"
          >
            <SiWhatsapp size={16} color="#25d366" />
            +91 78948 43957
          </a>
          <a
            href="/resume.pdf"
            download="Priyadarshi_Pranaya_Rout_Resume.pdf"
            className="btn ghost"
          >
            <Download size={16} />
            Download resume
          </a>
        </div>
      </section>
      <footer>© 2026 Priyadarshi Pranaya Rout · Bhubaneswar, Odisha</footer>
    </div>
  );
}
