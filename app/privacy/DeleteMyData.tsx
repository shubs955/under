"use client";

import { useState } from "react";
import styles from "../legal.module.css";

/** Deletes this browser's game data after a confirmation. */
export function DeleteMyData() {
  const [state, setState] = useState<"idle" | "busy" | "done" | "none" | "error">("idle");
  return (
    <div>
      <button
        type="button"
        className={styles.danger}
        disabled={state === "busy" || state === "done"}
        onClick={async () => {
          if (!confirm("Delete your scores, streak and initials on this browser? This can't be undone."))
            return;
          setState("busy");
          try {
            const res = await fetch("/api/v1/me/delete", { method: "POST", cache: "no-store" });
            const json = (await res.json()) as { deleted?: boolean };
            setState(!res.ok ? "error" : json.deleted ? "done" : "none");
          } catch {
            setState("error");
          }
        }}
      >
        Delete my data
      </button>
      <p className={styles.note} role="status">
        {state === "done"
          ? "Done. Everything stored for this browser is gone."
          : state === "none"
            ? "There was nothing stored for this browser."
            : state === "error"
              ? "That didn't work. Try again in a minute."
              : ""}
      </p>
    </div>
  );
}
