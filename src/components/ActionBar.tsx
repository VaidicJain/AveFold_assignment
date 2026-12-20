"use client";

import { profile } from "@/data/profile";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { Toast } from "./Toast";

export function ActionBar() {
  const { status, copy } = useCopyToClipboard();
  return (
    <div className="action-area">
      <div className="action-bar grid grid-cols-2 gap-2 sm:grid-cols-4">
        <a href={profile.github} target="_blank" rel="noopener noreferrer">{profile.actions.github}</a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">{profile.actions.linkedin}</a>
        <a className="primary-action" href={profile.resume} download={profile.resumeName}>{profile.actions.download}</a>
        <button type="button" onClick={() => void copy(profile.email)}>{profile.actions.copy}</button>
      </div>
      <Toast status={status} />
    </div>
  );
}
