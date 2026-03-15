import { useEffect, useState } from "react";
import profilePhoto from "../bipin.jpeg";

const skills = [
  "React",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "Java",
  "JavaScript",
  "SQL",
  "JWT Auth",
  "Tailwind CSS",
];

const workItems = [
  {
    title: "FoundIt",
    category: "Full-stack MERN Project",
    description:
      "Built a searchable MERN application with secure JWT authentication, REST APIs, MongoDB CRUD flows, and filtering for faster discovery.",
    link: "https://found-it-rho.vercel.app/",
    cta: "View project",
  },
  {
    title: "Techno Exponent Internship",
    category: "Hands-on Industry Training",
    description:
      "Worked on practical development tasks, learned real-world software workflows, and strengthened both communication and engineering fundamentals.",
    link: "#experience",
    cta: "See experience",
  },
  {
    title: "Research Presentation",
    category: "CONFAB360 International Conference",
    description:
      "Presented a research paper on a viable brain typing system for people with speech disabilities and received the Best Presenter award.",
    link: "#experience",
    cta: "Read highlight",
  },
];

const metrics = [
  { value: "87%", label: "Class 12 score from Durgapur Public School" },
  { value: "80%", label: "Class 10 academic result" },
  { value: "2025", label: "Year of internship, research, and project work" },
];

const experienceItems = [
  {
    title: "Research Presenter",
    org: "CONFAB360 International Conference",
    period: "September 2025",
    points: [
      "Presented a paper titled 'Towards a Viable Brain Typing System for People with Speech Disabilities: A Feasibility Perspective.'",
      "Applied structured research methodology and communicated technical ideas clearly.",
      "Received the Best Presenter award for presentation clarity and content quality.",
    ],
  },
  {
    title: "Intern",
    org: "Techno Exponent Internship",
    period: "August 2025 - February 2026",
    points: [
      "Completed internship training focused on practical software development work.",
      "Learned how real-world development processes, collaboration, and delivery operate.",
      "Improved technical depth and communication through hands-on implementation.",
    ],
  },
];

const educationItems = [
  {
    title: "BCA Undergraduate",
    org: "NSHM Knowledge Campus Durgapur",
    period: "August 2024 - Present",
    detail: "Currently building stronger depth in software development, Java, and OOP.",
  },
  {
    title: "Class 12",
    org: "Durgapur Public School",
    period: "April 2021 - December 2023",
    detail: "Scored 87%.",
  },
  {
    title: "Class 10",
    org: "Durgapur Public School",
    period: "April 2020 - March 2021",
    detail: "Scored 80%.",
  },
];

const notes = [
  "Based in Durgapur, West Bengal",
  "Open to entry-level software development opportunities",
  "Interested in backend engineering and full-stack MERN development",
];

function useRevealOnScroll() {
  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -10% 0px" },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme) {
      return storedTheme;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "night" : "day";
  });

  useRevealOnScroll();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "day" ? "night" : "day"));
  };

  return (
    <div className="page-shell">
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />

      <header className="topbar" data-reveal>
        <a className="brand" href="#home">
          Bipin Rajak
        </a>

        <nav className="nav">
          <a href="#work">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>

        <button className="theme-toggle" type="button" onClick={toggleTheme}>
          <span>{theme === "day" ? "Night" : "Day"}</span>
          <span className="theme-toggle-dot" />
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy" data-reveal>
            <p className="eyebrow">Portfolio / MERN Stack Developer</p>
            <h1>
              I build clean, useful web experiences with modern full-stack
              engineering.
            </h1>
            <p className="hero-text">
              I&apos;m a BCA student focused on React, Node.js, Express.js, MongoDB,
              and backend problem-solving. I enjoy creating practical products
              with strong fundamentals, thoughtful UI, and reliable APIs.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore projects
              </a>
              <a className="button button-secondary" href="mailto:rajakbipin2004@gmail.com">
                Hire me
              </a>
            </div>

            <div className="social-strip">
              <a href="mailto:rajakbipin2004@gmail.com">Email</a>
              <a href="tel:+918509407439">Call</a>
              <a href="http://www.linkedin.com/in/bipin-rajak" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href="https://github.com/bipin-2005" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
          </div>

          <aside className="hero-panel" data-reveal>
            <div className="panel-grid">
              <div className="profile-card">
                <div className="profile-photo-wrap">
                  <img className="profile-photo" src={profilePhoto} alt="Bipin Rajak portrait" />
                </div>
              </div>
              <div className="panel-card panel-card-large">
                <span className="panel-label">Professional summary</span>
                <strong>
                  Motivated developer with hands-on MERN experience, backend
                  interest, and a growing focus on Java and OOP.
                </strong>
              </div>
              <div className="panel-card">
                <span className="panel-label">Currently learning</span>
                <strong>Java, OOP, backend architecture</strong>
              </div>
              <div className="panel-card">
                <span className="panel-label">Location</span>
                <strong>Durgapur, West Bengal</strong>
              </div>
            </div>
          </aside>
        </section>

        <section className="marquee" data-reveal>
          <div className="marquee-track">
            {skills.concat(skills).map((skill, index) => (
              <span key={`${skill}-${index}`}>{skill}</span>
            ))}
          </div>
        </section>

        <section className="metrics" data-reveal>
          {metrics.map((metric) => (
            <article className="metric-card" key={metric.label}>
              <span>{metric.value}</span>
              <p>{metric.label}</p>
            </article>
          ))}
        </section>

        <section className="section-heading" id="work" data-reveal>
          <p className="eyebrow">Featured work</p>
          <h2>Projects and milestones that show how I learn fast and build with intent.</h2>
        </section>

        <section className="work-grid">
          {workItems.map((item, index) => (
            <article
              className="work-card"
              key={item.title}
              data-reveal
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              <p className="work-index">0{index + 1}</p>
              <div className="work-content">
                <span className="work-category">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <a className="work-link" href={item.link} target={item.link.startsWith("http") ? "_blank" : undefined} rel={item.link.startsWith("http") ? "noreferrer" : undefined}>
                {item.cta}
              </a>
            </article>
          ))}
        </section>

        <section className="split-section" id="experience">
          <div className="split-panel intro-panel" data-reveal>
            <p className="eyebrow">Experience</p>
            <h2>Hands-on work through internship, research, and project building.</h2>
            <p>
              I&apos;m looking for opportunities where I can contribute, keep
              learning quickly, and grow into a strong software engineer.
            </p>
          </div>

          <div className="split-panel list-panel" data-reveal>
            {experienceItems.map((item) => (
              <div className="timeline-row" key={item.title}>
                <div className="timeline-meta">
                  <p>{item.title}</p>
                  <span>{item.period}</span>
                </div>
                <div className="timeline-body">
                  <strong>{item.org}</strong>
                  {item.points.map((point) => (
                    <p key={point}>{point}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="journal" data-reveal>
          <div className="journal-card quote-card">
            <p>
              "I like building software that is practical, secure, and easy to
              use."
            </p>
          </div>

          <div className="journal-card notes-card">
            {notes.map((note) => (
              <div className="note-row" key={note}>
                <span className="note-bullet" />
                <p>{note}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="education-section">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">Education</p>
            <h2>Academic foundation supporting my growth in software development.</h2>
          </div>

          <div className="education-grid">
            {educationItems.map((item, index) => (
              <article
                className="education-card"
                key={item.title}
                data-reveal
                style={{ transitionDelay: `${index * 110}ms` }}
              >
                <span className="work-category">{item.period}</span>
                <h3>{item.title}</h3>
                <strong>{item.org}</strong>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-card" id="contact" data-reveal>
          <p className="eyebrow">Contact</p>
          <h2>Let&apos;s build something strong together.</h2>
          <p>
            I&apos;m open to internships, entry-level roles, and freelance web
            projects where I can contribute with React and MERN development.
          </p>
          <div className="contact-actions">
            <a className="button button-primary" href="mailto:rajakbipin2004@gmail.com">
              rajakbipin2004@gmail.com
            </a>
            <a className="button button-secondary" href="https://github.com/bipin-2005" target="_blank" rel="noreferrer">
              GitHub profile
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
