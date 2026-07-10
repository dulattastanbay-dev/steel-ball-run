import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ command }) => ({
  // GitHub Pages serves the site at /steel-ball-run/; dev stays at root
  base: command === "build" ? "/steel-ball-run/" : "/",
  plugins: [react(), tailwindcss()],
}));
