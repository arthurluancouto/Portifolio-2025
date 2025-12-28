import { ToggleButtons } from "./toggle-buttons";
import "../css/header.css";

export function Header() {
  return (
    <header className="header">
      <nav className="header-nav">
        <a href="/projects">
          [p] <span>projects</span>
        </a>
        <a href="/writing">
          [w] <span>writing</span>
        </a>
        <a href="/">
          [H] <span>Home</span>
        </a>
      </nav>
      <ToggleButtons />
    </header>
  );
}
