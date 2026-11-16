import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// O CSS da biblioteca (no pacote publicado: import "flyer-react/style.css").
import "../../../flyer/flyer.css";
import { Portfolio } from "./Portfolio";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Portfolio />
  </StrictMode>
);
