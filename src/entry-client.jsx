import { StrictMode } from "react";
import { hydrateRoot, createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";

const el = document.getElementById("root");
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
// Pages are pre-rendered at build time; hydrate them. (createRoot is used by `npm run dev`.)
if (el.hasChildNodes()) hydrateRoot(el, app);
else createRoot(el).render(app);
