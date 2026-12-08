import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.jsx";
import "./styles.css";
import ToolsContext from "./context/ToolsContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ToolsContext>
    <App />
    </ToolsContext>
  </StrictMode>
);
