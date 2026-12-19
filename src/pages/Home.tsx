import { Link } from "react-router-dom";
import { BreakfastCounter } from "../components/home/BreakfastCounter";
import { Butter } from "../components/home/Butter";
import { PancakeStack } from "../components/home/PancakeStack";
import { SyrupSpill } from "../components/home/SyrupSpill";
import { useScrollReveal, type Reveal } from "../hooks/useScrollReveal";
import { cx } from "../utils/ui";

type Section = {
  label: string;
  path: string;
  // the color of the menu row, and of the hero button if the section has one
  variant: "syrup" | "green" | "orange" | "neutral" | "brown";
  description: string;
};

const sections: Section[] = [
  { label: "exams",     path: "/exams",     variant: "syrup",   description: "raw exams from previous semesters" },
  { label: "questions", path: "/questions", variant: "green",   description: "past exam questions" },
  { label: "solutions", path: "/solutions", variant: "orange",  description: "past exam questions with fully commented, step-by-step solutions" },
  { label: "notes",     path: "/notes",     variant: "neutral", description: "examples of important algorithms" },
  { label: "contact",   path: "/contact",   variant: "brown",   description: "who built this site, how to reach me, and how to contribute" },
];

const ctaButtons = sections.filter(section => section.path !== "/contact");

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

function SectionRow({ label, description, path, variant, reveal, revealRef }: SectionRowProps) {
  return (
    <Link ref={revealRef} to={path} className={cx("home-card-link", `home-card-link--${variant}`, revealClasses(reveal))}>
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
  const { reveals, register } = useScrollReveal(sections.length);

  return (
    <div className="home-root">

      <section className="hero-section">
        <PancakeStack size="tall" />
        <PancakeStack size="short" className="pancake-stack--right" />
        <BreakfastCounter />

        <div className="hero-content">
          <h1 className="hero-title" aria-label="cisc 1115">
            <span className="hero-title-line">
              c<span className="hero-title-i">ı<Butter className="hero-butter" /></span>sc
            </span>
            <span className="hero-title-line hero-title-accent">1115</span>
          </h1>

          <div className="cta-group">
            {ctaButtons.map(({ label, path, variant }) => (
              <CtaButton key={path} label={label} path={path} variant={variant} />
            ))}
          </div>
        </div>

        <SyrupSpill />
      </section>

      <section className="home-sections-wrap">
        {sections.map((s, i) => (
          <SectionRow key={s.path} {...s} reveal={reveals[i]} revealRef={register(i)} />
        ))}
      </section>

    </div>
  );
}

export default Home;
