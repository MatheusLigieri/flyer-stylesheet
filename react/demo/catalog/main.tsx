import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// O CSS da biblioteca (no pacote publicado: import "flyer-react/style.css").
import "../../../flyer/flyer.css";
import "../../../docs/catalog.css";
import "../demo.css";
import { Catalog } from "./Catalog";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Catalog />
  </StrictMode>
);
