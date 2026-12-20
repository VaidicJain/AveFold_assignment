import { profile } from "@/data/profile";
import { ThemeToggle } from "./ThemeToggle";

export function TitleBar() {
  return (
    <header className="title-bar relative grid items-center">
      <div className="title-dots flex gap-1.5" aria-hidden="true"><i /><i /><i /></div>
      <span className="terminal-title">{profile.terminal}</span>
      <div className="title-controls flex items-center justify-end gap-3">
        <span className="online">{profile.online}</span>
        <ThemeToggle />
      </div>
    </header>
  );
}
