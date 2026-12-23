import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { preloadLinkedPage, router } from "./app/router";
import "./index.css";
import "./styles/components.css";

document.addEventListener("pointerover", preloadLinkedPage, { passive: true });
document.addEventListener("focusin", preloadLinkedPage);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
