import { useState, useLayoutEffect, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUp,
  ArrowUpRight,
  Plus,
  Minus,
  Menu,
  MoveRight,
  Check,
} from "lucide-react";
import { ConfigProvider, Drawer, Modal } from "antd";
import { Showcase } from "./Showcase";
import { Careers, Inquiry, Privacy } from "./Forms";
import { ServiceIcon } from "./ServiceIcon";
import { services, clients, processSteps } from "./content";
import "./style.css";
const nav = [
  ["Work", "work"],
  ["Services", "services"],
  ["Process", "process"],
  ["Studio", "about"],
  ["Careers", "careers"],
];
const Brand = () => (
  <a href="#home" className="brand" aria-label="Evoltrix Labs home">
    <svg viewBox="4 8 36 27" fill="currentColor" aria-hidden="true">
      <path
        stroke="none"
        d="m5 27 10-17h8L13 27zm9 6 13-23h8L22 33zm12 0 9-16 4 7-5 9z"
      />
    </svg>
    Evoltrix Labs
  </a>
);
function Header({ home }: { home: boolean }) {
  const [open, set] = useState(false);
  const bar = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    function update() {
      bar.current?.classList.toggle("opaque", !home || window.scrollY > 58);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [home]);
  const links = nav.map(([name, id]) => (
    <a key={id} href={"#" + id} onClick={() => set(false)}>
      {name}
    </a>
  ));
  return (
    <header ref={bar}>
      <div className="wrap bar">
        <Brand />
        <nav>{links}</nav>
        <a className="discuss" href="#contact">
          Let’s talk <ArrowUpRight />
        </a>
        <button
          aria-label="Open menu"
          className="menu"
          onClick={() => set(true)}
        >
          <Menu />
        </button>
      </div>
      <Drawer
        title="Evoltrix Labs"
        placement="top"
        size="auto"
        open={open}
        onClose={() => set(false)}
      >
        <nav className="menuList">
          {links}
          <a href="#contact" onClick={() => set(false)}>
            Contact
          </a>
        </nav>
      </Drawer>
    </header>
  );
}
function Clients() {
  const [all, show] = useState(false);
  return (
    <section id="clients" className="wrap clients">
      <div className="space">
        <span className="eyebrow">Client directory</span>
        <button
          className="small"
          onClick={() => show(!all)}
          aria-expanded={all}
        >
          {all ? "Show fewer" : "View all clients"} {all ? <Minus /> : <Plus />}
        </button>
      </div>
      <div className="marks">
        {clients.slice(0, all ? 11 : 5).map(([name, host], i) => (
          <a
            key={name}
            href={"https://" + host}
            target="_blank"
            rel="noreferrer"
            className={"mark mark" + i}
          >
            {i === 0 && <span className="windows" />}
            {name}
            {i === 1 && <span className="spark">✳</span>}
          </a>
        ))}
      </div>
    </section>
  );
}
function Services() {
  const [index, set] = useState<number | null>(null);
  const s = index === null ? null : services[index];
  return (
    <section id="services" className="wrap duo services block">
      <div>
        <span className="eyebrow">Services</span>
        <h2>
          What we <em>build.</em>
        </h2>
        <p>
          When a customer gets stuck or a team outgrows a spreadsheet, we design
          the software that helps them move on.
        </p>
      </div>
      <div>
        {services.map(([title], i) => (
          <button className="row" key={title} onClick={() => set(i)}>
            <ServiceIcon index={i} />
            {title}
            <Plus />
          </button>
        ))}
      </div>
      <Modal
        centered
        open={!!s}
        onCancel={() => set(null)}
        footer={null}
        title={s?.[0]}
      >
        {s && (
          <div className="detail">
            <span className="eyebrow">Example project</span>
            <h3>{s[1]}</h3>
            <p>{s[2]}</p>
            {s.slice(3).map((label) => (
              <div key={label}>
                <Check />
                {label}
              </div>
            ))}
            <a className="pill" href="#contact" onClick={() => set(null)}>
              Discuss a project <ArrowUpRight />
            </a>
          </div>
        )}
      </Modal>
    </section>
  );
}

function Journey() {
  const [step, choose] = useState(0);
  const studio = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = studio.current!;
    const picture = root.querySelector("img")!;
    let frame = 0;
    function draw() {
      frame = 0;
      const rect = picture.parentElement!.getBoundingClientRect();
      const v = Math.min(
        1,
        Math.max(0, (innerHeight - rect.top) / (innerHeight + rect.height)),
      );
      picture.style.transform =
        "translateY(" + (v - 0.5) * 12 + "%) scale(1.14)";
      picture.parentElement!.style.clipPath =
        "inset(0 " +
        Math.max(0, 0.45 - v) * 15 +
        "% round " +
        Math.max(0, 0.45 - v) * 58 +
        "px)";
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    draw();
    addEventListener("scroll", schedule, { passive: true });
    return () => {
      removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <>
      <section className="process block" id="process">
        <div className="wrap">
          <div className="space">
            <span className="eyebrow">Studio process</span>
            <span className="eyebrow">0{step + 1} / 05</span>
          </div>
          <div className="cycle">
            {processSteps.map(([name], i) => (
              <button
                key={name}
                onClick={() => choose(i)}
                aria-pressed={step === i}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="step">
            <p key={step} aria-live="polite">
              {processSteps[step][1]}
            </p>
            <button className="small" onClick={() => choose((step + 1) % 5)}>
              {step === 4 ? "Start again" : "Next step"} <MoveRight />
            </button>
          </div>
        </div>
      </section>
      <section ref={studio} className="studio" id="about">
        <div className="studioPic">
          <img
            src="./studio.webp"
            loading="lazy"
            alt="An illustrative studio scene with two designers reviewing a phone prototype"
          />
        </div>
        <div className="wrap duo block">
          <div>
            <span className="eyebrow">Inside Evoltrix</span>
            <h2>
              One <em>studio.</em>
            </h2>
          </div>
          <div>
            <p>
              We’re designers and engineers who work alongside your team. The
              people who sketch the first screen stay involved through testing
              and launch.
            </p>
            <p>
              Our tools depend on the job. That might mean React for a
              storefront, Flutter for an offline app or Python for a search
              assistant.
            </p>
            <a className="link" href="#careers">
              Explore careers <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="space">
          <Brand />
          <a href="#home" className="back" aria-label="Return home">
            <ArrowUp />
          </a>
        </div>
        <nav>
          {[
            ...nav,
            ["Clients", "clients"],
            ["Contact", "contact"],
            ["Privacy", "privacy"],
          ].map(([name, id]) => (
            <a href={"#" + id} key={name}>
              {name}
            </a>
          ))}
        </nav>
        <div className="space note">
          <span>Independent design concept</span>
          <a href="https://www.evoltrixlabs.com/">
            Original website <ArrowUpRight />
          </a>
        </div>
      </div>
    </footer>
  );
}
const motion = window.matchMedia(
  "(prefers-reduced-motion: reduce), (max-height: 589px), (max-width: 359px), (max-width: 760px) and (max-height: 690px)",
);
function App() {
  const [reduced, setReduced] = useState(motion.matches);
  const [anchor, setAnchor] = useState(location.hash.slice(1) || "home");
  const page =
    anchor === "careers" || anchor === "openings"
      ? "careers"
      : anchor === "privacy"
        ? "privacy"
        : "home";
  useEffect(() => {
    const jump = () => {
      if (location.hash !== "#main")
        setAnchor(location.hash.slice(1) || "home");
    };
    const change = () => setReduced(motion.matches);
    addEventListener("hashchange", jump);
    motion.addEventListener("change", change);
    return () => {
      removeEventListener("hashchange", jump);
      motion.removeEventListener("change", change);
    };
  }, []);
  useLayoutEffect(() => {
    document.title =
      (page === "privacy"
        ? "Privacy"
        : page === "careers"
          ? "Careers"
          : "Design & engineering") + " | Evoltrix Labs";
    const target = document.getElementById(anchor);
    if (target && anchor !== "home") target.scrollIntoView();
    else scrollTo({ top: 0, behavior: "instant" });
  }, [anchor, page]);
  return (
    <ConfigProvider
      theme={{
        token: {
          fontFamily: "DM Sans, sans-serif",
          fontSize: 16,
          colorPrimary: "#1b2a24",
          colorText: "#17241f",
          borderRadius: 12,
          controlHeight: 47,
          motion: !reduced,
        },
        components: {
          Modal: { borderRadiusLG: 24 },
          Segmented: { trackBg: "#eef0ea" },
        },
      }}
    >
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header home={page === "home"} />
      <main id="main" className={reduced ? "static" : ""}>
        {page === "careers" ? (
          <Careers />
        ) : page === "privacy" ? (
          <Privacy />
        ) : (
          <>
            <Showcase reduced={reduced} key={String(reduced)} />
            <Clients />
            <Services />
            <Journey />
            <section className="contact block" id="contact">
              <div className="wrap duo">
                <div>
                  <span className="eyebrow">Contact</span>
                  <h2>
                    Tell us about
                    <br /> <em>your project.</em>
                  </h2>
                </div>
                <Inquiry />
              </div>
            </section>
          </>
        )}
      </main>
      <Footer />
    </ConfigProvider>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
import "./layout.css";
