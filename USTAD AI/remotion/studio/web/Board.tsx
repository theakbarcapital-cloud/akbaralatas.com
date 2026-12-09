import React, { useEffect, useState } from "react";
import { Episode, episodeSeconds, shotReady } from "../../src/episode-types";
import { getJSON, postJSON } from "./api";

export const STATUS = { ide: "Ide", produksi: "Produksi", siap: "Siap tayang", tayang: "Tayang" } as const;

const fmtDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("id-ID", { weekday: "short", day: "numeric", month: "short" });

export const Board: React.FC = () => {
  const [eps, setEps] = useState<Episode[] | null>(null);
  const [id, setId] = useState("");
  const [title, setTitle] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    getJSON<Episode[]>("/api/episodes")
      .then((list) =>
        setEps(
          list.sort((a, b) => (a.schedule?.day ?? 999) - (b.schedule?.day ?? 999) || a.id.localeCompare(b.id)),
        ),
      ).catch((e) => setErr(String(e.message)));
  }, []);

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    try {
      await postJSON("/api/episodes", { id: id.trim(), title: title.trim() || id.trim() });
      window.location.hash = `#/ep/${id.trim()}/brief`;
    } catch (x) {
      setErr(String((x as Error).message));
    }
  };

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">◆</span> Ustad AI Studio
        </div>
        <div className="muted small">Produksi video · lokal</div>
      </header>

      <main className="board">
        <h1>Episode</h1>
        {eps && (
          <p className="muted board-stats">
            {(Object.keys(STATUS) as (keyof typeof STATUS)[]).map((k) => (
              <span key={k}>
                {STATUS[k]}: <strong>{eps.filter((e) => (e.status ?? "ide") === k).length}</strong>
              </span>
            ))}
          </p>
        )}
        {!eps && !err && <p className="muted">Memuat…</p>}
        <div className="ep-grid">
          {eps?.map((ep) => {
            const total = ep.shots.length;
            const ready = ep.shots.filter(shotReady).length;
            return (
              <a key={ep.id} className="ep-card" href={`#/ep/${ep.id}/shot`}>
                <div className="ep-card-head">
                  <span className="tag">{ep.id.toUpperCase()}</span>
                  {ep.schedule && <span className="small muted">{ep.schedule.day === 0 ? "Persiapan" : `Hari ${ep.schedule.day} · ${fmtDate(ep.schedule.date)}`}</span>}
                  <span className={`pill status-${ep.status ?? "ide"}`}>{STATUS[ep.status ?? "ide"]}</span>
                </div>
                <h2>{ep.title}</h2>
                <p className="muted clamp2">{ep.brief.question || "Belum ada pertanyaan"}</p>
                <div className="small muted">
                  {ep.brief.character}
                  {ep.brief.format && ` · Format ${ep.brief.format.slice(0, 1)}`}
                </div>
                <div className="progress">
                  <div style={{ width: `${total ? (ready / total) * 100 : 0}%` }} />
                </div>
                <div className="ep-card-foot small muted">
                  <span>
                    {ready}/{total} shot siap
                  </span>
                  <span>±{Math.round(episodeSeconds(ep))} dtk</span>
                </div>
              </a>
            );
          })}

          <form className="ep-card new" onSubmit={create}>
            <h2>Episode baru</h2>
            <label>
              ID
              <input value={id} onChange={(e) => setId(e.target.value.toLowerCase())} placeholder="ep02" required />
            </label>
            <label>
              Judul
              <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Doa Seorang Ibu" />
            </label>
            <button className="btn primary">Buat episode</button>
            {err && <p className="error small">{err}</p>}
          </form>
        </div>
      </main>
    </div>
  );
};
