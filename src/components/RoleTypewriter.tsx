"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function RoleTypewriter() {
  const reducedMotion = useReducedMotion();
  const [text, setText] = useState("");
  useEffect(() => {
    if (reducedMotion) return;
    const start = performance.now();
    let timer: ReturnType<typeof setTimeout>;
    function tick() {
      // Each SVG role occupies four seconds of the twelve-second cycle.
      const elapsed = (performance.now() - start) % 12000;
      const role = Math.min(2, Math.floor(elapsed / 4000));
      const phase = elapsed - role * 4000;
      const current = profile.roles[role];
      const step = role === 2 ? 72 : 77;
      const typed = Math.min(current.length, Math.max(0, 1 + Math.floor((phase - 176) / step)));
      const remaining = phase < 3250 ? typed : Math.max(0, current.length - Math.floor((phase - 3250) / 100) * 3);
      setText(current.slice(0, remaining));
      timer = setTimeout(tick, 35);
    }
    timer = setTimeout(tick, 176);
    return () => clearTimeout(timer);
  }, [reducedMotion]);
  return (
    <p className="role-line">
      <span className="sr-only">{profile.roles.join(" · ")}</span>
      <span aria-hidden="true">{reducedMotion ? profile.roles[0] : text}<i className="role-caret" /></span>
    </p>
  );
}
