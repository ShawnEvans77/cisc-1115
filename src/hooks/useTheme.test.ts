import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { STORAGE_KEY, THEME_COLORS } from "./useTheme";

// index.html sets the theme before any script loads, so it repeats these values.
describe("the inline theme script in index.html", () => {
  const html = readFileSync("index.html", "utf8");

  it("reads the same storage key", () => {
    expect(html).toContain(`localStorage.getItem("${STORAGE_KEY}")`);
  });

  it("uses the same theme colors", () => {
    expect(html).toContain(`theme === "dark" ? "${THEME_COLORS.dark}" : "${THEME_COLORS.light}"`);
    expect(html).toContain(`<meta name="theme-color" content="${THEME_COLORS.light}" />`);
  });
});
