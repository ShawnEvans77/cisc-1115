import { useMemo } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";

type MathDisplayProps = {
  latex: string;
};

// Renders a LaTeX string with KaTeX. Only a few questions have math, so pages load
// this component lazily and KaTeX, its stylesheet, and its fonts stay out of the main bundle.
export function MathDisplay({ latex }: MathDisplayProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode:  true,
        throwOnError: false, // renders the error in red rather than crashing
        trust:        false,
      });
    } catch {
      return null;
    }
  }, [latex]);

  if (html === null) {
    return <p className="math-display math-error">Invalid LaTeX: {latex}</p>;
  }

  return (
    <div className="math-display" dangerouslySetInnerHTML={{ __html: html }} />
  );
}
