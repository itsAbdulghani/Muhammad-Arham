import { useEffect, useLayoutEffect, useRef, useState } from "react";

const navigation = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Services", "#services"],
  ["Process", "#process"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
];

const skillGroups = [
  {
    number: "01",
    title: "Web development",
    skills: [
      "HTML5",
      "CSS3",
      "Responsive design",
      "Flexbox",
      "Media queries",
      "JavaScript basics",
      "DOM manipulation",
      "Git & GitHub basics",
      "Browser DevTools",
      "Website content updates",
      "Layout bug fixes",
    ],
  },
  {
    number: "02",
    title: "On-page SEO",
    skills: [
      "Title tags",
      "Meta descriptions",
      "Image alt text",
      "Heading structure",
      "Keyword research",
      "Keyword mapping",
      "Content quality checks",
    ],
  },
  {
    number: "03",
    title: "How I work",
    skills: [
      "Written communication",
      "Attention to detail",
      "Checklist-driven",
      "Progress reporting",
      "Time management",
      "Urdu · Native",
      "English · Professional",
    ],
  },
];

const services = [
  {
    number: "01",
    icon: "layout",
    title: "Website updates & fixes",
    description:
      "Keep live pages accurate and polished with careful content updates and practical HTML/CSS fixes.",
    details: ["Text & image updates", "Spacing & alignment", "Layout checks"],
  },
  {
    number: "02",
    icon: "responsive",
    title: "Responsive page support",
    description:
      "Review layouts on smaller screens and make focused adjustments using Flexbox and media queries.",
    details: ["Mobile display", "Flexbox layouts", "Media queries"],
  },
  {
    number: "03",
    icon: "search",
    title: "On-page SEO essentials",
    description:
      "Add and review the page-level details that make content clearer for visitors and search engines.",
    details: ["Title & description", "Heading structure", "Image alt text"],
  },
  {
    number: "04",
    icon: "content",
    title: "Keywords & content checks",
    description:
      "Organize keyword lists, map them to page content, and proofread details before publishing.",
    details: ["Keyword lists", "H1–H3 structure", "Spelling & formatting"],
  },
];

const processSteps = [
  {
    number: "01",
    title: "Understand",
    description: "Confirm the page, task, audience, and intended outcome.",
  },
  {
    number: "02",
    title: "Plan",
    description: "Organize the content, headings, and page details before editing.",
  },
  {
    number: "03",
    title: "Improve",
    description: "Make focused layout, content, or on-page SEO updates.",
  },
  {
    number: "04",
    title: "Review",
    description: "Check spelling, formatting, and mobile display; report what changed.",
  },
];

const workValues = [
  {
    number: "01",
    title: "Careful by default",
    description:
      "I follow the brief and a clear checklist, then review the page for small layout and content issues.",
  },
  {
    number: "02",
    title: "Clear updates",
    description:
      "I keep communication practical and share progress so the team knows what has been completed.",
  },
  {
    number: "03",
    title: "Ready to keep learning",
    description:
      "I bring hands-on web and SEO support experience, a completed NED Academy course, and room to grow.",
  },
];

const experience = [
  {
    date: "2024",
    role: "Freelance Web & SEO Support",
    company: "Upwork",
    tasks: [
      "Fixed HTML and CSS issues on client pages, including spacing, alignment, and mobile display.",
      "Built keyword lists and organized heading structures (H1–H3) for on-page SEO.",
      "Delivered assigned tasks and kept clients updated on progress.",
    ],
  },
  {
    date: "2023 — 2024",
    role: "Junior Web & Content Assistant",
    company: "LYNK-X",
    tasks: [
      "Updated text, images, and layouts on live website pages while keeping content accurate and consistent.",
      "Wrote and implemented SEO title tags, meta descriptions, and image alt text.",
      "Proofread and quality-checked pages for layout, spelling, and formatting before publishing.",
      "Completed small page edits and fixes from team instructions within deadlines.",
    ],
  },
];

const projects = [
  {
    number: "01",
    type: "WEB DEVELOPMENT",
    title: "Personal Portfolio",
    description:
      "A responsive personal website built with semantic HTML, clear heading structure, and SEO-friendly metadata.",
    stack: "HTML · CSS · JavaScript",
    visual: "portfolio",
  },
  {
    number: "02",
    type: "FRONT-END COURSE",
    title: "Responsive Landing Pages",
    description:
      "Mobile-first landing page practice using Flexbox and media queries, with a focus on tidy layouts across screen sizes.",
    stack: "HTML · CSS · Responsive design",
    visual: "landing",
  },
  {
    number: "03",
    type: "SEO PRACTICE",
    title: "On-Page SEO Audit",
    description:
      "A sample review of page titles, meta descriptions, headings, and image alt text, with a concise list of suggested fixes.",
    stack: "Metadata · Headings · Content checks",
    visual: "audit",
  },
];

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3 10h13m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}

function SideOrnaments() {
  return (
    <div className="side-ornaments" aria-hidden="true">
      {["left", "right"].map((side) => (
        <svg
          className={`side-ornament side-ornament-${side}`}
          viewBox="0 0 88 720"
          preserveAspectRatio="none"
          key={side}
        >
          <path className="side-rail-line" d="M44 0v92c0 20 24 20 24 42v94M44 290v34m0 62v82l20 20v70M44 610v110" />
          <ellipse className="side-rail-orbit" cx="44" cy="344" rx="19" ry="38" />
          <ellipse className="side-rail-orbit side-rail-orbit-inner" cx="44" cy="344" rx="8" ry="38" />
          <path className="side-rail-line" d="M17 344h54M44 306v76" />
          <circle className="side-rail-dot" cx="44" cy="92" r="3" />
          <circle className="side-rail-dot side-rail-dot-offset" cx="68" cy="134" r="2" />
          <circle className="side-rail-dot" cx="44" cy="344" r="3" />
          <circle className="side-rail-dot side-rail-dot-offset" cx="64" cy="558" r="3" />
          <text className="side-rail-label" x="44" y="188" textAnchor="middle" transform="rotate(-90 44 188)">DESIGN · BUILD · REFINE</text>
          <text className="side-rail-index" x="44" y="674" textAnchor="middle">01 — 06</text>
        </svg>
      ))}
    </div>
  );
}

function ServiceIcon({ type }) {
  const paths = {
    layout: "M4 5h16v14H4zM4 9h16M8 5v4m-1 5h5m-5 3h8",
    responsive: "M5 4h10v15H5zM8 7h4m-4 9h4m5-7h3v10h-3z",
    search: "M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm5 11 4 4M8 8h5m-5 3h4",
    content: "M6 4h9l4 4v12H6zM15 4v5h4m-10 3h6m-6 3h6m-6 3h4",
  };

  return (
    <svg className="service-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={paths[type]} />
    </svg>
  );
}

function AnimatedText({ text, accent = "" }) {
  const segments = [
    { value: text, isAccent: false },
    { value: accent, isAccent: true },
  ];
  let charIndex = 0;

  return (
    <span className="animated-text">
      <span className="visually-hidden">{text}{accent ? ` ${accent}` : ""}</span>
      <span className="animated-text-visual" aria-hidden="true">
        {segments.map((segment, segmentIndex) => (
          <span
            className={segment.isAccent ? "animated-text-accent" : ""}
            key={segmentIndex}
          >
            {segment.isAccent && " "}
            {Array.from(segment.value).map((character) => {
              const index = charIndex;
              charIndex += 1;
              if (character === " ") return " ";
              return (
                <span
                  className="animated-char"
                  key={index}
                  style={{ "--char-index": index }}
                >
                  {character}
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </span>
  );
}

function CountUp({ target, suffix = "", padded = false }) {
  const numberRef = useRef(null);
  const finalValue = `${padded && target < 10 ? `0${target}` : target}${suffix}`;

  useEffect(() => {
    const number = numberRef.current;
    if (!number) return undefined;
    let frame = 0;
    let observer;

    const finish = () => {
      number.textContent = finalValue;
    };

    const animate = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finish();
        return;
      }

      const start = performance.now();
      const duration = 1000;
      const update = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - (1 - progress) ** 4;
        const current = Math.round(target * eased);
        const formatted =
          padded && current < 10 ? `0${current}` : String(current);
        number.textContent = `${formatted}${suffix}`;
        if (progress < 1) frame = requestAnimationFrame(update);
        else number.textContent = finalValue;
      };

      frame = requestAnimationFrame(update);
    };

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer.disconnect();
            animate();
          }
        },
        { threshold: 0.6 },
      );
      observer.observe(number);
    } else {
      animate();
    }

    return () => {
      observer?.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [finalValue, padded, suffix, target]);

  return <strong ref={numberRef}>{finalValue}</strong>;
}

function HeroGraphic() {
  return (
    <div className="hero-graphic">
      <svg className="graphic-orbit" viewBox="0 0 520 520" aria-hidden="true">
        <circle cx="260" cy="260" r="205" />
        <circle cx="260" cy="260" r="165" />
        <ellipse cx="260" cy="260" rx="90" ry="205" />
        <path d="M55 260h410M82 160h356M82 360h356" />
        <path className="graphic-dash" d="M102 95c62 42 95 73 156 73s94-31 160-73M102 425c62-42 95-73 156-73s94 31 160 73" />
        <circle className="graphic-dot dot-one" cx="101" cy="95" r="7" />
        <circle className="graphic-dot dot-two" cx="418" cy="425" r="6" />
        <circle className="graphic-dot dot-three" cx="416" cy="95" r="4" />
      </svg>
      <span className="portrait-halo" aria-hidden="true" />
      <img
        className="portrait-image"
        src="/images/arham-portrait.webp"
        alt="Muhammad Arham wearing a suit"
      />
      <div className="graphic-chip chip-code">
        <span className="chip-symbol">&lt;/&gt;</span>
        <span>Clean code<br />clear structure</span>
      </div>
      <div className="graphic-chip chip-search">
        <span className="search-lens" />
        <span>ON-PAGE<br />SEO</span>
      </div>
      <span className="graphic-cross cross-one" aria-hidden="true">+</span>
      <span className="graphic-cross cross-two" aria-hidden="true">+</span>
    </div>
  );
}

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <div
      className={`reveal ${className}`}
      style={{ "--reveal-delay": `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function SectionHeading({ index, eyebrow, title, highlight }) {
  return (
    <div className="section-heading reveal">
      <span className="eyebrow"><span>{index}</span> / {eyebrow}</span>
      <h2>
        <AnimatedText text={title} accent={highlight} />
      </h2>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef(null);
  const processSectionRef = useRef(null);
  const processPinRef = useRef(null);
  const processTrackRef = useRef(null);
  const experienceSectionRef = useRef(null);

  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");
    let observer;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries, currentObserver) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              currentObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -44px 0px" },
      );
      revealElements.forEach((element) => observer.observe(element));
    } else {
      revealElements.forEach((element) => element.classList.add("is-visible"));
    }

    let animationFrame = 0;
    const updateProgress = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0;
        if (!progressRef.current) return;
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress =
          scrollableHeight > 0
            ? Math.min(1, window.scrollY / scrollableHeight)
            : 0;
        progressRef.current.style.transform = `scaleX(${progress})`;
      });
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  useLayoutEffect(() => {
    const section = processSectionRef.current;
    const pin = processPinRef.current;
    const track = processTrackRef.current;
    if (!section || !pin || !track) return undefined;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const steps = Array.from(track.querySelectorAll(".process-step"));
    let maxScroll = 0;
    let frame = 0;

    const setActiveStep = (activeIndex) => {
      steps.forEach((step, index) => {
        const isActive = index === activeIndex;
        step.classList.toggle("is-active", isActive);
        if (isActive) step.setAttribute("aria-current", "step");
        else step.removeAttribute("aria-current");
      });
    };

    const updatePosition = () => {
      frame = 0;
      if (!section.classList.contains("is-scroll-pinned")) return;
      maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const travelDistance = Math.max(1, section.offsetHeight - pin.offsetHeight);
      const progress = Math.max(
        0,
        Math.min(1, (window.scrollY - sectionTop) / travelDistance),
      );
      track.scrollLeft = maxScroll * progress;
      const activeIndex = Math.min(
        steps.length - 1,
        Math.floor(progress * steps.length + 0.02),
      );
      setActiveStep(activeIndex);
    };

    const schedulePositionUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updatePosition);
    };

    const measure = () => {
      maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const shouldPin =
        !motionPreference.matches && maxScroll > 1 && window.innerHeight > 560;
      section.classList.toggle("is-scroll-pinned", shouldPin);
      setActiveStep(shouldPin ? 0 : -1);
      if (shouldPin) {
        section.style.setProperty("--process-scroll-distance", `${maxScroll}px`);
        track.style.scrollBehavior = "auto";
        track.style.scrollSnapType = "none";
        track.style.overflowX = "hidden";
      } else {
        section.style.removeProperty("--process-scroll-distance");
        track.style.removeProperty("scroll-behavior");
        track.style.removeProperty("scroll-snap-type");
        track.style.removeProperty("overflow-x");
      }
      schedulePositionUpdate();
    };

    const resizeObserver =
      "ResizeObserver" in window ? new ResizeObserver(measure) : null;
    resizeObserver?.observe(track);
    window.addEventListener("scroll", schedulePositionUpdate, { passive: true });
    window.addEventListener("resize", measure);
    motionPreference.addEventListener("change", measure);
    measure();

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", schedulePositionUpdate);
      window.removeEventListener("resize", measure);
      motionPreference.removeEventListener("change", measure);
      if (frame) window.cancelAnimationFrame(frame);
      section.classList.remove("is-scroll-pinned");
      section.style.removeProperty("--process-scroll-distance");
      track.style.removeProperty("scroll-behavior");
      track.style.removeProperty("scroll-snap-type");
      track.style.removeProperty("overflow-x");
    };
  }, []);

  useLayoutEffect(() => {
    const section = experienceSectionRef.current;
    if (!section) return undefined;
    const items = Array.from(section.querySelectorAll(".experience-item"));
    let frame = 0;

    const updateFocus = () => {
      frame = 0;
      const visibleItems = items
        .map((item) => {
          const rect = item.getBoundingClientRect();
          return {
            item,
            center: rect.top + rect.height / 2,
            visible: rect.bottom > 0 && rect.top < window.innerHeight,
          };
        })
        .filter((entry) => entry.visible);
      const focusedItem = visibleItems.reduce((closest, entry) => {
        if (!closest) return entry;
        return Math.abs(entry.center - window.innerHeight / 2) <
          Math.abs(closest.center - window.innerHeight / 2)
          ? entry
          : closest;
      }, null);

      items.forEach((item) => {
        item.classList.toggle("is-active", item === focusedItem?.item);
      });
    };

    const scheduleFocusUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateFocus);
    };

    window.addEventListener("scroll", scheduleFocusUpdate, { passive: true });
    window.addEventListener("resize", scheduleFocusUpdate);
    scheduleFocusUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleFocusUpdate);
      window.removeEventListener("resize", scheduleFocusUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <SideOrnaments />
      <div
        className="scroll-progress"
        ref={progressRef}
        aria-hidden="true"
      />
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="Muhammad Arham, home">
            <span className="brand-mark">A<span>.</span></span>
            <span className="brand-name">MUHAMMAD ARHAM<small>WEB DEVELOPER · SEO</small></span>
          </a>
          <button
            className={`menu-toggle${menuOpen ? " is-open" : ""}`}
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
          <nav className={menuOpen ? "navigation is-open" : "navigation"} aria-label="Main navigation">
            {navigation.map(([label, href]) => (
              <a key={href} href={href} onClick={closeMenu}>{label}</a>
            ))}
            <a className="nav-contact" href="#contact" onClick={closeMenu}>
              Let’s talk <ArrowIcon diagonal />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero section-shell" id="home">
          <div className="container">
            <div className="service-ticker" aria-label="Areas of focus">
              <div className="ticker-track">
                {[0, 1].map((copy) => (
                  <span className="ticker-group" key={copy} aria-hidden={copy === 1}>
                    <span>WEB DEVELOPMENT</span><i />
                    <span>ON-PAGE SEO</span><i />
                    <span>RESPONSIVE DESIGN</span><i />
                    <span>CONTENT QUALITY</span><i />
                  </span>
                ))}
              </div>
              <span className="ticker-status"><i /> OPEN TO REMOTE</span>
            </div>

            <div className="hero-grid">
              <div className="hero-copy">
                <Reveal>
                  <p className="hero-intro"><span className="intro-line" />WELCOME TO MY PORTFOLIO</p>
                  <h1>
                    <span className="hero-first"><AnimatedText text="I’M" /></span>
                    <span className="hero-name"><AnimatedText text="MUHAMMAD" /><br /><AnimatedText text="ARHAM" /></span>
                    <span className="hero-role"><AnimatedText text="WEB DEVELOPER" /><br /><AnimatedText text="& ON-PAGE SEO" /></span>
                  </h1>
                  <p className="hero-description">
                    I help keep websites clean, accurate, and easy to navigate —
                    from responsive page fixes to thoughtful on-page SEO.
                  </p>
                  <div className="hero-actions">
                    <a className="button button-lime" href="#projects">
                      Explore my work <ArrowIcon />
                    </a>
                    <a className="text-link" href="#contact">
                      Get in touch <ArrowIcon diagonal />
                    </a>
                  </div>
                </Reveal>
              </div>
              <Reveal className="hero-art-wrap" delay={140}>
                <HeroGraphic />
                <div className="availability-note">
                  <span className="availability-dot" />
                  <span>BASED IN KARACHI<br /><b>AVAILABLE FOR REMOTE</b></span>
                </div>
              </Reveal>
              <Reveal className="hero-side-copy" delay={240}>
                <span className="vertical-index">01 — PROFILE</span>
                <p>
                  Junior Web Developer<br />
                  <span>&amp; On-Page SEO Assistant</span>
                </p>
                <a href="#about" className="scroll-cue">
                  SCROLL TO EXPLORE <span>↓</span>
                </a>
              </Reveal>
            </div>
          </div>
          <span className="hero-watermark" aria-hidden="true">ARHAM</span>
        </section>

        <section className="proof-strip" aria-label="Career highlights">
          <div className="container proof-grid">
            <Reveal className="proof-item">
              <CountUp target={1} suffix="+" />
              <span>Year of hands-on<br />web &amp; SEO experience</span>
            </Reveal>
            <Reveal className="proof-item" delay={90}>
              <CountUp target={6} padded />
              <span>Month front-end<br />developer course</span>
            </Reveal>
            <Reveal className="proof-item" delay={180}>
              <CountUp target={2} padded />
              <span>Work settings<br />in-house &amp; freelance</span>
            </Reveal>
            <span className="proof-note">A PRACTICAL START<br />WITH ROOM TO GROW <i>↗</i></span>
          </div>
        </section>

        <section className="about section-shell" id="about">
          <div className="container about-grid">
            <Reveal>
              <SectionHeading index="01" eyebrow="ABOUT ME" title="Good work starts" highlight="with care." />
              <p className="about-lede">
                I’m Arham, a front-end developer and on-page SEO assistant with
                over a year of hands-on experience supporting real websites.
              </p>
            </Reveal>
            <Reveal className="about-details" delay={130}>
              <p>
                I update live pages, fix HTML and CSS issues, and write useful
                SEO metadata. After completing a six-month front-end course at
                NED Academy, I’ve continued building responsive pages and
                strengthening my practical skills.
              </p>
              <p>
                I work carefully, follow checklists, and communicate progress
                clearly. I’m looking for a junior web development, SEO support,
                or website maintenance role where I can contribute and keep learning.
              </p>
              <div className="about-facts">
                <div><span>BASED IN</span><b>Karachi, Pakistan</b></div>
                <div><span>WORK STYLE</span><b>Remote friendly</b></div>
                <div><span>LANGUAGES</span><b>Urdu · English</b></div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="skills section-shell" id="skills">
          <div className="container">
            <Reveal>
              <SectionHeading index="02" eyebrow="WHAT I BRING" title="Skills built for" highlight="the details." />
            </Reveal>
            <div className="skill-grid">
              {skillGroups.map((group, index) => (
                <Reveal className="skill-panel" delay={index * 100} key={group.number}>
                  <span className="panel-number">{group.number}</span>
                  <h3>{group.title}</h3>
                  <div className="skill-list">
                    {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="services section-shell" id="services">
          <div className="container">
            <Reveal className="services-heading">
              <div>
                <SectionHeading index="03" eyebrow="PRACTICAL SUPPORT" title="Useful work," highlight="done carefully." />
              </div>
              <p>Focused support for the small but important jobs that keep a website clear, current, and ready for visitors.</p>
            </Reveal>
            <div className="service-grid">
              {services.map((service, index) => (
                <Reveal className="service-card" delay={index * 75} key={service.number}>
                  <div className="service-card-top">
                    <span>{service.number} / SUPPORT</span>
                    <ServiceIcon type={service.icon} />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="service-details">
                    {service.details.map((detail) => <span key={detail}>{detail}</span>)}
                  </div>
                  <span className="service-card-mark" aria-hidden="true">↗</span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="process section-shell" id="process" ref={processSectionRef}>
          <div className="process-pin" ref={processPinRef}>
            <div className="container">
              <Reveal className="process-heading">
                <SectionHeading index="04" eyebrow="MY PROCESS" title="From clear brief" highlight="to checked page." />
                <p>A simple, transparent flow that keeps the work organized and makes the handoff clear.</p>
              </Reveal>
              <div className="process-track" ref={processTrackRef} id="process-track" role="region" tabIndex={0} aria-label="Process steps that advance as you scroll">
                <div className="process-grid">
                  {processSteps.map((step, index) => (
                    <Reveal className="process-step" delay={index * 90} key={step.number}>
                      <div className="process-number"><span>{step.number}</span><i /></div>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </Reveal>
                  ))}
                </div>
              </div>
              <p className="process-scroll-note"><span aria-hidden="true" />Keep scrolling to follow each step</p>
            </div>
          </div>
        </section>

        <section className="experience section-shell" id="experience" ref={experienceSectionRef}>
          <div className="container">
            <Reveal>
              <SectionHeading index="05" eyebrow="EXPERIENCE" title="Learning by" highlight="doing." />
            </Reveal>
            <div className="experience-list">
              {experience.map((job, index) => (
                <Reveal className="experience-item" delay={index * 120} key={job.company}>
                  <div className="experience-date"><span>{job.date}</span><i /></div>
                  <div className="experience-content">
                    <span className="experience-company">{job.company}</span>
                    <h3>{job.role}</h3>
                    <ul>{job.tasks.map((task) => <li key={task}>{task}</li>)}</ul>
                  </div>
                  <span className="experience-count">0{index + 1}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="projects section-shell" id="projects">
          <div className="container">
            <Reveal className="projects-heading">
              <SectionHeading index="06" eyebrow="SELECTED WORK" title="Practice with" highlight="purpose." />
              <p>Small projects that put responsive design, clean structure, and SEO fundamentals into practice.</p>
            </Reveal>
            <div className="project-grid">
              {projects.map((project, index) => (
                <Reveal className="project-card" delay={index * 100} key={project.number}>
                  <div className={`project-visual visual-${project.visual}`}>
                    <span className="project-visual-index">{project.number} / 03</span>
                    {project.visual === "portfolio" && (
                      <div className="mini-browser">
                        <div className="mini-bar"><i /><i /><i /><span>arham.dev</span></div>
                        <div className="mini-browser-body"><b>Clear pages.<br /><em>Thoughtful details.</em></b><span /><span /></div>
                      </div>
                    )}
                    {project.visual === "landing" && (
                      <div className="landing-stack"><i /><i /><i /><span>LAYOUT<br />01—03</span></div>
                    )}
                    {project.visual === "audit" && (
                      <div className="audit-sheet">
                        <b>PAGE CHECK</b>
                        <span><i />Title tag</span><span><i />Description</span><span><i />Headings</span><span><i />Alt text</span>
                      </div>
                    )}
                    <span className="visual-orbit" aria-hidden="true" />
                  </div>
                  <div className="project-info">
                    <span className="project-type">{project.type}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-meta"><span>{project.stack}</span><ArrowIcon diagonal /></div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="approach section-shell" id="approach">
          <div className="container approach-grid">
            <Reveal className="approach-intro">
              <SectionHeading index="07" eyebrow="WHAT TO EXPECT" title="Good communication." highlight="Careful follow-through." />
              <p>Reliable support is more than making an edit. It’s understanding the task, checking the details, and keeping you informed.</p>
            </Reveal>
            <div className="approach-list">
              {workValues.map((value, index) => (
                <Reveal className="approach-item" delay={index * 90} key={value.number}>
                  <span>{value.number}</span>
                  <div><h3>{value.title}</h3><p>{value.description}</p></div>
                  <ArrowIcon diagonal />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="education section-shell" id="education">
          <div className="container education-grid">
            <Reveal>
              <SectionHeading index="08" eyebrow="EDUCATION" title="A foundation for" highlight="what’s next." />
            </Reveal>
            <div className="education-list">
              <Reveal className="education-item">
                <span>2024 — PRESENT</span>
                <div><h3>BS Islamic Studies &amp; Computer Technology</h3><p>Sheikh Zayed Islamic Center</p></div>
                <ArrowIcon diagonal />
              </Reveal>
              <Reveal className="education-item" delay={90}>
                <span>COMPLETED</span>
                <div><h3>Front-End Developer Course</h3><p>NED Academy · 6 months</p></div>
                <ArrowIcon diagonal />
              </Reveal>
              <Reveal className="education-item" delay={180}>
                <span>COMPLETED</span>
                <div><h3>Diploma of Associate Engineering</h3><p>Govt. Jamia Millia Polytechnic</p></div>
                <ArrowIcon diagonal />
              </Reveal>
            </div>
          </div>
        </section>

        <section className="contact section-shell" id="contact">
          <div className="container">
            <Reveal className="contact-content">
              <span className="eyebrow"><span>09</span> / CONTACT</span>
              <h2>LET’S MAKE<br /><span>GOOD WORK.</span></h2>
              <p>Have a junior web, SEO support, or website maintenance opportunity? I’d be glad to hear from you.</p>
              <a className="button button-lime" href="mailto:arhamamin321@gmail.com">
                arhamamin321@gmail.com <ArrowIcon diagonal />
              </a>
              <a className="contact-phone" href="tel:+923333902501">+92 333 3902501</a>
            </Reveal>
            <div className="contact-stamp" aria-hidden="true"><span>ARHAM</span><b>AVAILABLE<br />FOR WORK</b></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="footer-brand" href="#home">A<span>.</span> MUHAMMAD ARHAM</a>
          <span>Karachi, Pakistan · Open to remote</span>
          <a href="#home">BACK TO TOP ↑</a>
          <span className="copyright">© {new Date().getFullYear()} Muhammad Arham</span>
        </div>
      </footer>
    </>
  );
}

export default App;
