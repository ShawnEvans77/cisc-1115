import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { BreakfastCounter } from "../components/home/BreakfastCounter";
import { Butter } from "../components/home/Butter";
import { Explainer } from "../components/home/Explainer";
import { PancakeStack } from "../components/home/PancakeStack";
import { cx } from "../utils/ui";

const ctaButtons = [
  { label: "exams",     path: "/exams",     variant: "syrup" },
  { label: "questions", path: "/questions", variant: "green" },
  { label: "solutions", path: "/solutions", variant: "orange" },
  { label: "notes",     path: "/notes",     variant: "neutral" },
] as const;

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [offscreen, setOffscreen] = useState(false);

  // The pitchers and the steam move for as long as the page is open, which keeps the
  // browser busy, so breakfast.css pauses them while the hero is scrolled out of view.
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(entries => setOffscreen(!entries[entries.length - 1].isIntersecting));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className={cx("hero-section", offscreen && "hero-section--offscreen")}>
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
            <Link key={path} to={path} className={cx("cta-btn", `cta-btn--${variant}`)}>{label}</Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <div className="home-root">
      <Hero />
      <Explainer />
    </div>
  );
}

export default Home;
