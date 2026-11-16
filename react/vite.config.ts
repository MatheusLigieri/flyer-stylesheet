import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

const here = (path: string) => fileURLToPath(new URL(path, import.meta.url));

// Dois modos:
// - padrão (dev, build:demo): demo com duas páginas, catálogo (index.html) e portfólio (portfolio.html).
// - lib (npm run build): biblioteca em dist/, com React como dependência externa.
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: "./",
  // No demo, "flyer-react" aponta para o código-fonte, como se fosse o pacote instalado.
  resolve: { alias: { "flyer-react": here("./src/index.ts") } },
  server: { fs: { allow: [".."] } },
  build:
    mode === "lib"
      ? {
          outDir: "dist",
          emptyOutDir: true,
          lib: { entry: here("./src/index.ts"), formats: ["es"], fileName: "flyer-react", cssFileName: "flyer-react" },
          rollupOptions: { external: ["react", "react-dom", "react/jsx-runtime"] },
        }
      : {
          outDir: "dist-demo",
          emptyOutDir: true,
          rollupOptions: { input: { catalog: here("./index.html"), portfolio: here("./portfolio.html") } },
        },
}));
