import "./global.css";

import { createRoot, hydrateRoot } from "react-dom/client";
import AppShell from "./AppShell";

const container = document.getElementById("root")!;
const app = <AppShell />;

const w = window as typeof window & {
  __appRoot?: ReturnType<typeof createRoot> | ReturnType<typeof hydrateRoot>;
};

if (w.__appRoot) {
  w.__appRoot.render(app);
} else if (import.meta.env.PROD && container.hasChildNodes()) {
  w.__appRoot = hydrateRoot(container, app);
} else {
  w.__appRoot = createRoot(container);
  w.__appRoot.render(app);
}
