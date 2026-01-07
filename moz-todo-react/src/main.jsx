import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

const DATA = [
  {
    id: "todo-0",
    name: "Mange",
    completed: true,
  },
  {
    id: "todo-1",
    name: "Dors",
    completed: false,
  },
  {
    id: "todo-2",
    name: "Répète",
    completed: false,
  },
];

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App tasks={DATA} />
  </StrictMode>
);
