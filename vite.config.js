import { readFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const tools = JSON.parse(readFileSync("./data/tools.json", "utf8"));

function toolsApi() {
  return {
    name: "tools-api",
    configureServer(server) {
      server.middlewares.use("/api/tools", (req, res) => {
        setTimeout(() => {
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify(tools));
        }, 800);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), toolsApi()],
});
