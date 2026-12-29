"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  Plus,
  X,
  Menu,
  MessageCircle,
  Mouse,
  LayoutGrid,
  Pause,
  Play,
  Globe2,
  CodeXml,
  Palette,
  Handshake,
} from "lucide-react";
import { faqs, projects, services, contact } from "./content";
import Brief from "./brief";
import BitCube from "./bit-cube";

const links = ["Home", "Services", "Work", "About", "FAQ"];
const disciplines = [
  "Web Design",
  "Brand Identity",
  "Digital Marketing",
  "Development",
  "Social Media",
  "Content Creation",
  "AI Automation",
];

function Logo() {
  return (
    <a href="#home" className="logo" aria-label="Qbit Digitals home">
      <Image
        src="/images/qbit.webp"
        alt="Qbit Digitals"
        width="1536"
        height="1024"
        priority
      />
    </a>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <i className="bits" aria-hidden="true" />
      {children}
    </div>
  );
}

function Header({ start }: { start: () => void }) {
  const [current, setCurrent] = useState("Home");
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = links.map((name) =>
      document.getElementById(name.toLowerCase()),
    );
    function update() {
      setScrolled(window.scrollY > 16);
      const end =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      const current = sections.reduce(
        (active, item, i) =>
          item && item.getBoundingClientRect().top <= window.innerHeight * 0.34
            ? i
            : active,
        0,
      );
      setCurrent(end ? "FAQ" : links[current]);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!menu) return;
    document
      .querySelector<HTMLElement>("#navigation a")
      ?.focus({ preventScroll: true });
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        toggle.current?.focus();
      }
    };
    const resize = () => {
      if (window.innerWidth >= 830) setMenu(false);
    };
    window.addEventListener("resize", resize);
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("keydown", close);
      window.removeEventListener("resize", resize);
    };
  }, [menu]);

  return (
    <header
      className={scrolled || menu ? "solid" : ""}
      onBlur={(e) => {
        if (
          e.relatedTarget &&
          !e.currentTarget.contains(e.relatedTarget as Node)
        )
          setMenu(false);
      }}
    >
      {menu && <div className="nav-mask" onClick={() => setMenu(false)} />}
      <div className="wrap nav-inner">
        <div onClick={() => setMenu(false)}>
          <Logo />
        </div>
        <nav
          id="navigation"
          className={menu ? "open" : ""}
          aria-label="Main navigation"
        >
          {links.map((label) => (
            <a
              href={"#" + label.toLowerCase()}
              key={label}
              onClick={() => setMenu(false)}
              aria-current={current === label ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button
            className="talk"
            onClick={() => {
              setMenu(false);
              start();
            }}
          >
            Let’s talk <MessageCircle size={17} strokeWidth={1.9} />
          </button>
          <button
            ref={toggle}
            className="menu-button"
            onClick={() => setMenu(!menu)}
            aria-expanded={menu}
            aria-controls="navigation"
            aria-label={menu ? "Close menu" : "Open menu"}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero({ start }: { start: () => void }) {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setPaused(media.matches);
    change();
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  return (
    <section
      id="home"
      className={paused ? "hero paused" : "hero"}
      aria-labelledby="intro-heading"
    >
      <div className="stage wrap">
        <div className="intro">
          <Label>Creative digital agency</Label>
          <h1 id="intro-heading">
            Small Bits.
            <br />
            <span>Big Impact.</span>
          </h1>
          <p>
            We build websites, shape brands and run digital campaigns that turn
            attention into action.
          </p>
          <div className="actions">
            <button className="primary" onClick={start}>
              Start a project
            </button>
            <a className="secondary" href="#work">
              <LayoutGrid size={18} strokeWidth={1.8} />
              View our work
            </a>
          </div>
        </div>
        <BitCube paused={paused} />
        <div className="hero-foot">
          <a href="#services" className="scroll">
            <Mouse size={20} strokeWidth={1.5} />
            Scroll to explore
          </a>
          <button
            className="motion"
            aria-label={paused ? "Play motion" : "Pause motion"}
            title={paused ? "Play motion" : "Pause motion"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? (
              <Play size={15} fill="currentColor" />
            ) : (
              <Pause size={14} fill="currentColor" />
            )}
          </button>
        </div>
      </div>
      <div className="ticker" aria-label="Disciplines">
        <div className="track">
          {[0, 1, 2].map((idx) => (
            <div className="loop" key={idx} aria-hidden={idx !== 0}>
              {disciplines.map((name) => (
                <span key={name}>
                  <svg
                    viewBox="0 0 32 32"
                    aria-hidden="true"
                    width="25"
                    height="25"
                  >
                    <path
                      d="M16 1v30M1 16h30M5.4 5.4l21.2 21.2M5.4 26.6 26.6 5.4"
                      stroke="currentColor"
                      strokeWidth="4.4"
                    />
                  </svg>
                  {name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StudioTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Colombo",
      hour: "2-digit",
      minute: "2-digit",
    });
    const update = () => setTime(formatter.format(new Date()));
    update();
    const clock = setInterval(update, 10000);
    return () => clearInterval(clock);
  }, []);
  return (
    <div className="local">
      <Globe2 size={18} /> Sri Lanka{" "}
      <span>
        {time} {time && "·"} UTC+5:30
      </span>
    </div>
  );
}

type Overlay =
  | { type: "brief"; service?: number }
  | { type: "case"; index: number };

export default function Home() {
  const [overlay, setOverlay] = useState<Overlay | null>(null);
  const [service, setService] = useState<number | null>(0);
  const [faq, setFaq] = useState<number | null>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = modal.current;
    if (!dialog) return;
    if (overlay) {
      if (!dialog.open) {
        trigger.current = document.activeElement as HTMLElement;
        dialog.showModal();
        document.documentElement.classList.add("locked");
      }
      dialog.scrollTop = 0;
      closeButton.current?.focus({ preventScroll: true });
    } else if (dialog.open) {
      dialog.close();
      document.documentElement.classList.remove("locked");
      trigger.current?.focus({ preventScroll: true });
    }
  }, [overlay]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("entered");
            observer.unobserve(entry.target);
          }
        }),
      { rootMargin: "0px 0px -4% 0px" },
    );
    document
      .querySelectorAll("[data-enter]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const start = (index?: number) =>
    setOverlay({ type: "brief", service: index });
  const project = overlay?.type === "case" ? projects[overlay.index] : null;
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header start={() => start()} />
      <main id="main">
        <Hero start={() => start()} />
        <section className="wrap section split" id="services">
          <div className="section-intro" data-enter>
            <Label>Services</Label>
            <h2>
              What we do<span>.</span>
            </h2>
            <p>
              Start with a single project or bring your website, brand and
              marketing together.
            </p>
          </div>
          <div className="rows" data-enter>
            {services.map(
              ({ icon: Icon, name, description, deliverables }, i) => (
                <div className="row" key={name}>
                  <h3>
                    <button
                      aria-expanded={service === i}
                      aria-controls={"service-" + i}
                      onClick={() => setService(service === i ? null : i)}
                    >
                      <Icon className="service-icon" strokeWidth={1.6} />
                      <span>{name}</span>
                      <Plus className="plus" strokeWidth={1.5} />
                    </button>
                  </h3>
                  <div
                    id={"service-" + i}
                    className="reveal"
                    inert={service !== i}
                  >
                    <div>
                      <div className="row-content">
                        <p>{description}</p>
                        <div className="tags">
                          {deliverables.map((tag) => (
                            <span key={tag}>{tag}</span>
                          ))}
                        </div>
                        <button className="text-link" onClick={() => start(i)}>
                          Add to project brief
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ),
            )}
          </div>
        </section>

        <section className="work section" id="work">
          <div className="wrap">
            <div className="work-header" data-enter>
              <div>
                <Label>Selected work</Label>
                <h2>
                  Studio concepts<span>.</span>
                </h2>
              </div>
              <p>
                Two self-initiated studies in how a brand looks, feels and works
                across different screens.
              </p>
            </div>
            <div className="work-grid">
              {projects.map((item, i) => (
                <button
                  data-enter
                  key={item.name}
                  className="project"
                  onClick={() => setOverlay({ type: "case", index: i })}
                  aria-label={"Explore " + item.name + " concept"}
                >
                  <div className="project-pic">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      width="1448"
                      height="1086"
                    />
                  </div>
                  <div className="project-caption">
                    <div>
                      <h3>{item.name}</h3>
                      <p>{item.type}</p>
                    </div>
                    <span className="project-control">
                      <Plus strokeWidth={1.5} />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="wrap section" id="about">
          <div className="split studio" data-enter>
            <div className="section-intro">
              <Label>About Qbit</Label>
              <h2>
                One studio<span>.</span>
                <br />
                Every bit<span>.</span>
              </h2>
              <StudioTime />
            </div>
            <div className="story">
              <p>
                We’re an independent digital studio in Sri Lanka bringing
                design, development and marketing to the same table.
              </p>
              <p>
                That means the promise people see in your ad carries through to
                the page they land on, the words they read and the form they
                fill in.
              </p>
            </div>
          </div>
          <div className="steps" data-enter>
            {[
              {
                Icon: Handshake,
                title: "Understand",
                text: "We start with your customers, your goals and the problem worth solving. Together we agree on a brief.",
              },
              {
                Icon: Palette,
                title: "Create",
                text: "We explore a visual direction and build a working draft. You review real screens and creative ideas early.",
              },
              {
                Icon: CodeXml,
                title: "Launch",
                text: "We check the details across devices, launch the work and use what we learn to plan the next improvement.",
              },
            ].map(({ Icon, title, text }) => (
              <div key={title}>
                <Icon size={29} strokeWidth={1.6} />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap section split faq" id="faq">
          <div className="section-intro" data-enter>
            <Label>FAQ</Label>
            <h2>
              Questions<span>?</span>
            </h2>
          </div>
          <div className="rows" data-enter>
            {faqs.map(([question, answer], i) => (
              <div key={question} className="row">
                <h3>
                  <button
                    aria-expanded={faq === i}
                    aria-controls={"faq-" + i}
                    onClick={() => setFaq(faq === i ? null : i)}
                  >
                    <span>{question}</span>
                    <Plus className="plus" strokeWidth={1.5} />
                  </button>
                </h3>
                <div className="reveal" id={"faq-" + i} inert={faq !== i}>
                  <div>
                    <p>{answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="closing" id="contact">
          <div className="wrap" data-enter>
            <Label>Get in touch</Label>
            <h2>
              What’s your <span>big idea?</span>
            </h2>
            <button className="primary" onClick={() => start()}>
              Start a project
            </button>
            {contact.email && (
              <a className="email" href={"mailto:" + contact.email}>
                {contact.email}
              </a>
            )}
            {contact.whatsapp && (
              <a
                className="email"
                href={"https://wa.me/" + contact.whatsapp}
                target="_blank"
                rel="noreferrer"
              >
                Chat on WhatsApp
              </a>
            )}
          </div>
        </section>
      </main>
      <footer className="wrap">
        <Logo />
        <span>© {new Date().getFullYear()} Qbit Digitals</span>
        <a href="#home">Back to top</a>
      </footer>
      <dialog
        ref={modal}
        aria-labelledby="modal-title"
        onCancel={(e) => {
          e.preventDefault();
          setOverlay(null);
        }}
        onClick={(e) => {
          if (e.target === modal.current) setOverlay(null);
        }}
      >
        <div className="dialog-inner">
          <button
            className="close"
            ref={closeButton}
            aria-label="Close dialog"
            onClick={() => setOverlay(null)}
          >
            <X size={21} />
          </button>
          {overlay?.type === "brief" && (
            <Brief initialService={overlay.service} />
          )}
          {project && (
            <article className="detail">
              <Image
                src={project.image}
                alt={project.alt}
                width={1448}
                height={1086}
              />
              <div className="pad">
                <Label>Studio concept</Label>
                <h2 id="modal-title">{project.name}</h2>
                <div className="tags">
                  {project.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <p>{project.brief}</p>
                <h3>{project.headline}</h3>
                <p>{project.idea}</p>
                <button
                  className="primary"
                  onClick={() => start(project.service)}
                >
                  Plan a similar project
                </button>
              </div>
            </article>
          )}
        </div>
      </dialog>
    </>
  );
}
