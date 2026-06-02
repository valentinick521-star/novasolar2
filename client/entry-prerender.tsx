import { renderToString } from "react-dom/server";
import AppShell from "./AppShell";

export function render(url: string): string {
  return renderToString(<AppShell path={url} />);
}
