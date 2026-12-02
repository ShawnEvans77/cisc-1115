import { Link } from "react-router-dom";
import { useScrollReveal, type Reveal } from "../hooks/useScrollReveal";
import { cx } from "../utils/ui";

type Section = {
  label: string;
  path: string;
  description: string;
};

const sections: Section[] = [
  { label: "exams",     path: "/exams",     description: "raw exams from previous semesters" },
  { label: "questions", path: "/questions", description: "past exam questions" },
  { label: "solutions", path: "/solutions", description: "past exam questions with fully commented, step-by-step solutions" },
  { label: "notes",     path: "/notes",     description: "examples of important algorithms" },
  { label: "contact",   path: "/contact",   description: "who built this site, how to reach me, and how to contribute" },
];

const ctaButtons = [
  { label: "exams",     path: "/exams",     variant: "syrup"   },
  { label: "questions", path: "/questions", variant: "green"   },
  { label: "solutions", path: "/solutions", variant: "orange"  },
  { label: "notes",     path: "/notes",     variant: "neutral" },
];

// One per stagger step; elements that scroll into view together come in one after another.
const REVEAL_STEP_CLASSES = [
  "home-reveal--step-0",
  "home-reveal--step-1",
  "home-reveal--step-2",
  "home-reveal--step-3",
  "home-reveal--step-4",
  "home-reveal--step-5",
];

function revealClasses(reveal: Reveal | null) {
  return cx(
    "home-reveal",
    reveal && "home-reveal--shown",
    reveal && REVEAL_STEP_CLASSES[Math.min(reveal.step, REVEAL_STEP_CLASSES.length - 1)],
    reveal?.withEntrance && "home-reveal--after-entrance",
  );
}

type CtaButtonProps = {
  label: string;
  path: string;
  variant: string;
};

function CtaButton({ label, path, variant }: CtaButtonProps) {
  return (
    <Link to={path} className={`cta-btn cta-btn--${variant}`}>
      {label}
    </Link>
  );
}

type SectionRowProps = Section & {
  reveal: Reveal | null;
  revealRef: (element: Element | null) => void;
};

function SectionRow({ label, description, path, reveal, revealRef }: SectionRowProps) {
  return (
    <Link ref={revealRef} to={path} className={cx("home-card-link", revealClasses(reveal))}>
      <div className="home-card-grid">
        <div className="home-card-text">
          <h2 className="home-card-label">{label}</h2>
          <p className="home-card-desc">{description}</p>
        </div>
        <span className="home-card-arrow">→</span>
      </div>
    </Link>
  );
}

function Home() {
  // the divider first, then one per section row
  const { reveals, register } = useScrollReveal(sections.length + 1);

  return (
    <div className="home-root">

      <section className="hero-section">
        <div className="hero-grid-bg" />
        <div className="hero-line hero-line--top" />
        <div className="hero-line hero-line--bottom" />

        <div className="hero-content">
          <h1 className="hero-title">
            <span className="hero-title-line">
              <span className="hero-title-text">cisc</span>
            </span>
            <span className="hero-title-line">
              <span className="hero-title-text hero-title-accent">1115</span>
            </span>
          </h1>

          <div className="cta-group">
            {ctaButtons.map((btn) => (
              <CtaButton key={btn.path} {...btn} />
            ))}
          </div>
        </div>
      </section>

      <div className="home-divider-wrap">
        <hr ref={register(0)} className={cx("home-divider", revealClasses(reveals[0]))} />
      </div>

      <section className="home-sections-wrap">
        {sections.map((s, i) => (
          <SectionRow key={s.path} {...s} reveal={reveals[i + 1]} revealRef={register(i + 1)} />
        ))}
      </section>

    </div>
  );
}

export default Home;
