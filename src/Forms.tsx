import { useState } from "react";
import { Segmented, Drawer, Form, Input, Button } from "antd";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowRight,
  FileText,
  RotateCcw,
  CircleCheck,
  ChevronDown,
  MapPin,
  BriefcaseBusiness,
} from "lucide-react";
import { jobs } from "./content";
function Label({ children }: { children: string }) {
  return <span className="eyebrow">{children}</span>;
}
export function Inquiry({ role }: { role?: string }) {
  const [sent, finish] = useState(false);
  const [sample, attach] = useState(false);
  if (sent)
    return (
      <div role="status" className="success">
        <CircleCheck size={38} />
        <h3>{role ? "Application" : "Project brief"} preview complete.</h3>
        <p>This demo hasn’t sent or saved your details.</p>
        <button
          className="textlink"
          onClick={() => {
            finish(false);
            attach(false);
          }}
        >
          Start again <RotateCcw />
        </button>
      </div>
    );
  return (
    <Form
      layout="vertical"
      requiredMark={false}
      autoComplete="off"
      onFinish={() => finish(true)}
    >
      <div className="notice">
        Design demo. Use sample details only. Nothing will be sent.
      </div>
      <div className="fields">
        <Form.Item
          name="name"
          label="Full name"
          rules={[
            { required: true, whitespace: true, message: "Enter a name." },
          ]}
        >
          <Input placeholder="Alex Chen" />
        </Form.Item>
        <Form.Item
          name="email"
          label="Email"
          rules={[
            {
              type: "email",
              required: true,
              message: "Enter a valid email address.",
            },
          ]}
        >
          <Input placeholder="alex@example.com" />
        </Form.Item>
      </div>
      {role && (
        <>
          <div className="fields">
            <Form.Item name="phone" label="Phone (optional)">
              <Input type="tel" />
            </Form.Item>
            <Form.Item name="years" label="Experience in years (optional)">
              <Input type="number" min={0} />
            </Form.Item>
          </div>
          <Form.Item
            name="portfolio"
            label="Portfolio or LinkedIn (optional)"
            rules={[{ type: "url", message: "Include https:// in your link." }]}
          >
            <Input />
          </Form.Item>
        </>
      )}
      <Form.Item
        name="notes"
        label={role ? "Note (optional)" : "Project overview"}
        rules={
          role
            ? []
            : [
                {
                  required: true,
                  whitespace: true,
                  message: "Add a little about your project.",
                },
              ]
        }
      >
        <Input.TextArea
          rows={role ? 2 : 4}
          placeholder={
            role ? "What interests you about this role?" : "We’re building…"
          }
        />
      </Form.Item>
      {role && (
        <button
          className="attach"
          type="button"
          aria-pressed={sample}
          onClick={() => attach(!sample)}
        >
          <FileText />
          {sample ? "Sample CV.pdf · Remove" : "Attach a sample résumé"}
        </button>
      )}
      <Button
        type="primary"
        htmlType="submit"
        disabled={!!role && !sample}
        shape="round"
      >
        Preview {role ? "application" : "message"} <ArrowRight size={17} />
      </Button>
    </Form>
  );
}

export function Careers() {
  const [filter, set] = useState("All");
  const [expanded, toggle] = useState("");
  const [role, apply] = useState("");
  const list = jobs.filter((j) => filter === "All" || j[0] === filter);
  return (
    <div className="wrap careers">
      <section className="duo careerIntro">
        <div>
          <Label>Careers</Label>
          <h1>
            Come work <em>with us.</em>
          </h1>
          <p>
            Design and ship products with a small team. Own a feature, learn
            through code reviews and work directly with the people using it.
          </p>
          <a href="#openings" className="pill">
            Explore roles <ArrowDown />
          </a>
        </div>
        <img
          src="./studio.webp"
          alt="Illustrative scene of designers and developers collaborating"
        />
      </section>
      <section className="block" id="openings">
        <h2>
          Open roles
          <span className="count" aria-live="polite">
            {list.length}
          </span>
        </h2>
        <p className="notice">
          Sample listings from the studio’s careers page. Applications are
          simulated.
        </p>
        <Segmented
          value={filter}
          onChange={(v) => {
            set(v);
            toggle("");
          }}
          options={["All", "Entry", "Mid", "Senior", "Leadership"]}
        />
        {list.map(([level, title, years, detail]) => {
          const id = title + years,
            open = expanded === id;
          return (
            <article key={id} className="job">
              <button
                className="jobTitle"
                aria-expanded={open}
                onClick={() => toggle(open ? "" : id)}
              >
                <span>
                  {title}
                  <small>
                    {level} · {years} experience
                  </small>
                </span>
                <ChevronDown className={open ? "up" : ""} />
              </button>
              {open && (
                <div className="jobInfo">
                  <div>
                    <MapPin /> Remote (India) <BriefcaseBusiness /> Full-time
                  </div>
                  <p>{detail}</p>
                  <button className="pill" onClick={() => apply(title)}>
                    Apply <ArrowUpRight />
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </section>
      <Drawer
        open={!!role}
        title={role}
        size={560}
        onClose={() => apply("")}
        destroyOnHidden
      >
        {role && <Inquiry key={role} role={role} />}
      </Drawer>
    </div>
  );
}

export function Privacy() {
  return (
    <article className="wrap privacy block">
      <Label>Independent concept</Label>
      <h1>
        Your <em>privacy.</em>
      </h1>
      <h3>What this demo does</h3>
      <p>
        This independent design preview runs in your browser. It has no
        accounts, analytics scripts or application backend. Please use fictional
        information when trying the forms.
      </p>
      <h3>Messages and applications</h3>
      <p>
        Forms check your entries locally. The sample résumé is a visual
        placeholder. The demo cannot access files on your device, send email or
        submit a job application. Refreshing the page clears the demo state.
      </p>
      <h3>Hosting and external links</h3>
      <p>
        The host may log requests when it serves this page. External websites
        have their own privacy policies. For the live studio’s practices, see{" "}
        <a href="https://www.evoltrixlabs.com/privacy">
          Evoltrix Labs’ privacy policy
        </a>
        .
      </p>
    </article>
  );
}
