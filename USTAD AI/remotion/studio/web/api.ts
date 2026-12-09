import { useCallback, useEffect, useRef, useState } from "react";
import type { Episode } from "../../src/episode-types";

export const mediaSrc = (file: string) =>
  `/media/${file.split("/").map(encodeURIComponent).join("/")}`;

export async function getJSON<T>(url: string): Promise<T> {
  const r = await fetch(url);
  if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || r.statusText);
  return r.json();
}

export async function postJSON<T>(url: string, body: unknown): Promise<T> {
  const r = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || r.statusText);
  return r.json();
}

export type UploadResult = {
  file: string;
  original: string;
  duration?: number;
  width?: number;
  height?: number;
};

export async function uploadFile(
  episodeId: string,
  kind: "image" | "take" | "music",
  file: File,
  shot?: string,
): Promise<UploadResult> {
  const fd = new FormData();
  fd.append("file", file);
  const q = new URLSearchParams({ kind, ...(shot ? { shot } : {}) });
  const r = await fetch(`/api/episodes/${episodeId}/upload?${q}`, { method: "POST", body: fd });
  if (!r.ok) throw new Error("Upload gagal");
  return r.json();
}

export const openFolder = (path: string) => postJSON("/api/open", { path });

export type SaveState = "idle" | "saving" | "saved" | "error" | "reloaded";

/** Loads an episode and autosaves every change (debounced). */
export function useEpisode(id: string) {
  const [ep, setEp] = useState<Episode | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [save, setSave] = useState<SaveState>("idle");
  const timer = useRef<number | undefined>(undefined);
  const latest = useRef<Episode | null>(null);

  useEffect(() => {
    getJSON<Episode>(`/api/episodes/${id}`)
      .then((e) => {
        latest.current = e;
        setEp(e);
      })
      .catch((e) => setError(String(e.message || e)));
  }, [id]);

  const replace = (e: Episode) => {
    latest.current = e;
    setEp(e);
  };

  const flush = useCallback(async () => {
    if (!latest.current) return;
    timer.current = undefined;
    setSave("saving");
    try {
      const r = await fetch(`/api/episodes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(latest.current),
      });
      if (r.status === 409) {
        // Someone else (the Flow extension) wrote first: load their version.
        replace(await r.json());
        setSave("reloaded");
        return;
      }
      if (!r.ok) return setSave("error");
      const { rev } = await r.json();
      if (latest.current) latest.current = { ...latest.current, rev };
      setEp((p) => (p ? { ...p, rev } : p));
      setSave("saved");
    } catch {
      setSave("error");
    }
  }, [id]);

  // Pick up changes written by others (e.g. images added by the Flow extension).
  useEffect(() => {
    const t = window.setInterval(async () => {
      if (timer.current !== undefined || document.hidden || !latest.current) return;
      const fresh = await getJSON<Episode>(`/api/episodes/${id}`).catch(() => null);
      if (fresh && timer.current === undefined && (fresh.rev ?? 0) !== (latest.current.rev ?? 0)) replace(fresh);
    }, 4000);
    return () => window.clearInterval(t);
  }, [id]);

  const update = useCallback(
    (fn: (draft: Episode) => void) => {
      setEp((prev) => {
        if (!prev) return prev;
        const next = structuredClone(prev);
        fn(next);
        latest.current = next;
        return next;
      });
      setSave("saving");
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(flush, 500);
    },
    [flush],
  );

  return { ep, error, save, update };
}
