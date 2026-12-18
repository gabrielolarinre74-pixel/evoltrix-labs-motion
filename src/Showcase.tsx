import { useLayoutEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Mountain,
  Check,
  Bookmark,
  MapPin,
  Activity,
  Clock3,
} from "lucide-react";
import { Modal, Segmented } from "antd";

const studies = [
  {
    name: "Ridgeline",
    image: "./ridge.webp",
    type: "Mobile app · Outdoor navigation",
    description:
      "Plan a hike, check the climb and keep the route on your phone when the signal disappears.",
    title: "A trail guide that works offline.",
    text: "The first decision on a trail is whether you have enough time. The route puts distance, climbing and daylight in one place. Try saving the sample route.",
  },
  {
    name: "Forma",
    image: "./forma.webp",
    type: "Web design · Architecture",
    description:
      "A gallery for an architecture practice, with the project drawings and materials always one tap away.",
    title: "From the photograph to the details.",
    text: "The house stays in view as you move between its specifications and material palette. Switch views to explore the example.",
  },
  {
    name: "Relay",
    image: "./relay.webp",
    type: "Product design · Fitness",
    description:
      "A training companion that adapts a session to the time a runner has today.",
    title: "A plan for the time you have.",
    text: "Set a window for today’s run. The session adapts the warm-up, effort and recovery without asking you to build a plan from scratch.",
  },
];
const clamp = (v: number) => Math.max(0, Math.min(1, v));
function ease(v: number) {
  const t = clamp(v);
  return t * t * (3 - 2 * t);
}
function Concept({ index }: { index: number }) {
  const [save, mark] = useState(false);
  const [tab, select] = useState("Details");
  const [time, duration] = useState(30);
  const item = studies[index];
  return (
    <div className="concept">
      <img src={item.image} alt="" />
      <div className="inner">
        <span className="eyebrow">Interactive concept / {item.name}</span>
        <h3>{item.title}</h3>
        <p>{item.text}</p>
        {index === 0 ? (
          <>
            <div className="metrics">
              <span>
                <MapPin /> 8.4 km
              </span>
              <span>
                <Mountain /> +620 m
              </span>
              <span>
                <Clock3 /> 3h 25m
              </span>
            </div>
            <button
              className="pill"
              aria-pressed={save}
              onClick={() => mark(!save)}
            >
              {save ? (
                <>
                  <Check /> Saved in demo
                </>
              ) : (
                <>
                  <Bookmark />
                  Save route
                </>
              )}
            </button>
          </>
        ) : index === 1 ? (
          <>
            <Segmented
              block
              options={["Details", "Materials"]}
              value={tab}
              onChange={select}
            />
            <div className="metrics" aria-live="polite">
              {tab === "Details"
                ? "Desert House  /  285 m²  /  Two levels"
                : "Board-formed concrete, oak and low-iron glass"}
            </div>
          </>
        ) : (
          <>
            <Segmented
              block
              options={[20, 30, 45].map((value) => ({
                value,
                label: value + " min",
              }))}
              value={time}
              onChange={duration}
            />
            <div className="metrics" aria-live="polite">
              <Activity /> 5 min easy · {time - 10} min tempo · 5 min recovery
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function ProductUI({ id }: { id: number }) {
  return id === 1 ? (
    <div className="browser">
      <div className="browserNav">
        <b>Forma</b>
        <span>Practice　　 Projects　　 Contact</span>
      </div>
      <div className="browserFoot">
        Desert House <ArrowUpRight />
      </div>
    </div>
  ) : (
    <div className={"screen " + (id === 0 ? "trail" : "run")}>
      <div className="status">
        <span>9:41</span>
        <div />
        <span>▮▮▮</span>
      </div>
      <div className="appLogo">
        {id === 0 ? <Mountain /> : <Activity />} {studies[id].name}
      </div>
      <div className="appCopy">
        <div>{id === 0 ? "HARD　 /　 LOOP" : "WEEK 04　 /　 TEMPO"}</div>
        <strong>{id === 0 ? "Summit Trail" : "Evening run"}</strong>
        <div className="data">
          {id === 0 ? "8.4 km　 +620 m　 3h 25m" : "30 min　 •　 5:20 / km"}
        </div>
        <div className="appBtn">
          {id === 0 ? "View route" : "Start session"} <ArrowRight />
        </div>
      </div>
    </div>
  );
}

export function Showcase({ reduced }: { reduced: boolean }) {
  const rail = useRef<HTMLElement>(null);
  const [start, setStart] = useState(0);
  const [selected, open] = useState<number | null>(null);
  const [active, activate] = useState(-1);
  const order = [start, (start + 1) % 3, (start + 2) % 3];
  useLayoutEffect(() => {
    const r = rail.current!;
    const frame = r.querySelector<HTMLElement>(".stage")!;
    const plate = r.querySelector<HTMLElement>(".plate")!;
    const layers = Array.from(r.querySelectorAll<HTMLElement>(".landscape"));
    const stories = Array.from(r.querySelectorAll<HTMLElement>(".story"));
    const copy = r.querySelector<HTMLElement>(".intro")!;
    const base = r.querySelector<HTMLElement>(".heroBase")!;
    let raf = 0,
      last = -2,
      lastT = -1;
    let h = 0,
      w = 0,
      travel = 0,
      compact = false;
    const render = () => {
      raf = 0;
      const t = 3 * clamp(-r.getBoundingClientRect().top / travel);
      if (lastT === t) return;
      lastT = t;
      const step = t < 0.53 ? -1 : t < 1.5 ? 0 : t < 2.5 ? 1 : 2;
      if (step !== last) {
        last = step;
        activate(step);
      }
      if (reduced) return;
      const k = ease((t - 0.035) / 0.91);
      const startY = compact ? 0.115 * h : 0.15 * h;
      const endHeight = compact ? h * 0.39 : h * 0.745;
      const endWidth = compact ? w * 0.89 : w * 0.52;
      const endLeft = compact ? w * 0.055 : w * 0.425;
      const f = ease(t * 2.45);
      copy.style.opacity = String(1 - f);
      copy.style.transform = "translateY(" + -55 * f + "px)";
      base.style.opacity = String(1 - f);
      plate.style.clipPath =
        "inset(" +
        startY * k +
        "px " +
        (w - endWidth - endLeft) * k +
        "px " +
        (h - endHeight - startY) * k +
        "px " +
        endLeft * k +
        "px round " +
        k * 24 +
        "px)";
      for (let i = 0; i < 3; i++) {
        const layer = layers[i];
        const cover = i === 0 ? 1 : ease((t - i - 0.16) / 0.68);
        const end = i === 2 ? 0 : ease((t - i - 1.16) / 0.68);
        layer.style.visibility = cover === 0 || end >= 1 ? "hidden" : "visible";
        layer.style.clipPath = "inset(" + (100 - 100 * cover) + "% 0 0)";
        const image = layer.firstElementChild as HTMLElement;
        const cx = (endLeft + endWidth / 2 - w / 2) * k;
        const cy = (startY + endHeight / 2 - h / 2) * k;
        image.style.transform =
          "translate3d(" +
          cx +
          "px," +
          cy +
          "px,0) scale(" +
          (1.015 - (compact ? 0 : 0.18) * k + 0.08 * (1 - cover) - 0.06 * end) +
          ")";
        const vis = i === 0 ? ease((t - 0.52) / 0.45) : 1;
        layer.style.setProperty("--vis", String(vis));
        layer.style.setProperty("--on", String(k));
        const show =
          (i === 0 ? ease((t - 0.47) / 0.47) : ease((t - i - 0.39) / 0.29)) *
          (1 - ease((t - i - 1.31) / 0.25));
        stories[i].style.opacity = String(show);
        stories[i].style.transform =
          "translate3d(0," + (1 - show) * (t > i + 1 ? -26 : 32) + "px,0)";
      }
    };
    const resize = () => {
      w = frame.clientWidth;
      h = frame.clientHeight;
      travel = Math.max(1, r.offsetHeight - h);
      compact = window.matchMedia(
        "(max-width:760px) and (orientation:portrait)",
      ).matches;
      lastT = -1;
      render();
    };
    const scroll = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };
    resize();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", resize);
    };
  }, [start, reduced]);
  function go(i: number) {
    const r = rail.current!;
    if (reduced) {
      r.querySelectorAll(".story")[i]?.scrollIntoView();
      return;
    }
    const height =
      r.offsetHeight - r.querySelector<HTMLElement>(".stage")!.offsetHeight;
    window.scrollTo({
      top:
        window.scrollY + r.getBoundingClientRect().top + (height * (i + 1)) / 3,
      behavior: "smooth",
    });
  }
  const controls = (
    <div className="slideControls">
      <span className="counter" aria-live="polite">
        0{start + 1}{" "}
        <span className="line">
          <i style={{ width: ((start + 1) / 3) * 100 + "%" }} />
        </span>
        03
      </span>
      <button
        aria-label="Previous scene"
        onClick={() => setStart((start + 2) % 3)}
      >
        <ArrowLeft />
      </button>
      <button aria-label="Next scene" onClick={() => setStart((start + 1) % 3)}>
        <ArrowRight />
      </button>
    </div>
  );
  const inIntro = reduced || active < 0;
  return (
    <section
      className="rail"
      id="home"
      ref={rail}
      aria-label="Evoltrix Labs and selected work"
    >
      {!reduced && <div id="work" className="workTarget" />}
      <div className="stage">
        <div className="plate" aria-hidden="true">
          {order.map((id, i) => (
            <div className={"landscape scene" + id} key={id}>
              <img
                className="backdrop"
                fetchPriority={i ? "low" : "high"}
                alt=""
                src={studies[id].image}
              />
              <div className="shade" />
              <div className="object">
                <ProductUI id={id} />
              </div>
            </div>
          ))}
        </div>
        <div className="intro" inert={!inIntro}>
          <div className="eyebrow">
            <i />
            Design & engineering studio
          </div>
          <h1>
            Digital products,
            <br />
            made <em>human.</em>
          </h1>
          <p>
            Evoltrix Labs designs and builds software, mobile apps and AI tools
            for the way people actually work.
          </p>
          <a className="pill light" href="#contact">
            Start a project <ArrowUpRight />
          </a>
        </div>
        <div className="heroBase" inert={!inIntro}>
          <a href="#work" className="scroll">
            <span>
              <ArrowDown />
            </span>
            Scroll to explore
          </a>
          {controls}
        </div>
        <div className="workStories" id={reduced ? "work" : undefined}>
          {order.map((id, i) => {
            const study = studies[id];
            return (
              <article
                className="story"
                key={id}
                inert={!reduced && active !== i}
              >
                {reduced && <img className="still" alt="" src={study.image} />}
                <span className="eyebrow">Concept study　/　0{i + 1}</span>
                <h2>{study.name}</h2>
                <b>{study.type}</b>
                <p>{study.description}</p>
                <button className="link" onClick={() => open(id)}>
                  Try the concept <ArrowUpRight />
                </button>
              </article>
            );
          })}
        </div>
        {!reduced && (
          <div
            className="projectNav"
            inert={active < 0}
            aria-label="Choose concept"
          >
            {order.map((id, i) => (
              <button
                key={id}
                aria-label={"Show " + studies[id].name}
                aria-current={i === active}
                onClick={() => go(i)}
              >
                0{i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
      <Modal
        centered
        className="caseModal"
        open={selected !== null}
        footer={null}
        onCancel={() => open(null)}
        destroyOnHidden
        width={500}
        title={selected !== null ? studies[selected].name : ""}
      >
        {selected !== null && <Concept index={selected} />}
      </Modal>
    </section>
  );
}
