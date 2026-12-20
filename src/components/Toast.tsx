import { profile } from "@/data/profile";

export function Toast({ status }: { status: "copied" | "failed" | null }) {
  return (
    <div className={`toast ${status ? "toast-visible" : ""}`} role="status" aria-live="polite">
      {status ? profile.messages[status] : ""}
    </div>
  );
}
