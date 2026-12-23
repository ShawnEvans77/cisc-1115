import { Link } from "react-router-dom";
import { BreakfastCounter } from "../components/home/BreakfastCounter";
import { Butter } from "../components/home/Butter";
import { Explainer } from "../components/home/Explainer";
import { PancakeStack } from "../components/home/PancakeStack";

const ctaButtons = [
  { label: "exams",     path: "/exams",     variant: "syrup" },
  { label: "questions", path: "/questions", variant: "green" },
  { label: "solutions", path: "/solutions", variant: "orange" },
  { label: "notes",     path: "/notes",     variant: "neutral" },
];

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

function Home() {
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
      </section>

      <Explainer />

    </div>
  );
}

export default Home;
