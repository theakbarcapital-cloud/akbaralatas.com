import React from "react";
import { Episode, episodeSeconds, Shot, shotReady } from "../../src/episode-types";
import { useEpisode } from "./api";
import { Rakit, EpisodePreview } from "./Rakit";
import { ShotCard } from "./ShotCard";
import { Naskah } from "./Naskah";
import { Field, NumberField } from "./ui";
import { STATUS } from "./Board";

const TABS = [
  { id: "brief", label: "Brief" },
  { id: "naskah", label: "Naskah" },
  { id: "shot", label: "Shot" },
  { id: "ending", label: "Ending" },
  { id: "rakit", label: "Rakit & Render" },
];

const PATTERNS = [
  "#1 Bertanya di titik terendah",
  "#2 Hampir salah langkah",
  "#3 Kebiasaan yang terungkap",
  "#4 Disarankan orang lain",
  "#5 Pertanyaan polos anak",
  "#6 Jembatan di end card",
];

const newShot = (ep: Episode): Shot => {
  let n = ep.shots.length + 1;
  while (ep.shots.some((s) => s.id === `s${n}`)) n++;
  return {
    id: `s${n}`,
    title: `Shot ${n}`,
    type: "video",
    screenText: "",
    imagePrompt: "",
    motionPrompt: "",
    refs: [],
    qc: [],
    images: [],
    takes: [],
    trimIn: 0,
    trimOut: 5,
  };
};

export const Editor: React.FC<{ id: string; tab: string }> = ({ id, tab }) => {
  const { ep, error, save, update } = useEpisode(id);

  if (error) return <div className="page center error">Episode tidak bisa dibuka: {error}</div>;
  if (!ep) return <div className="page center muted">Memuat…</div>;

  const ready = ep.shots.filter(shotReady).length;
  const b = ep.brief;
  const setBrief = (k: keyof Episode["brief"]) => (v: string) =>
    update((e) => ((e.brief as Record<string, string>)[k] = v));
  const en = ep.ending;
  const setEnd = (k: keyof Episode["ending"]) => (v: string | number | boolean) =>
    update((e) => ((e.ending as Record<string, unknown>)[k] = v));

  return (
    <div className="page">
      <header className="topbar">
        <a className="brand" href="#/">
          <span className="brand-mark">◆</span> Ustad AI Studio
        </a>
        <div className="crumb">
          <span className="tag">{ep.id.toUpperCase()}</span>
          <input className="title-input" value={ep.title} onChange={(e) => update((x) => (x.title = e.target.value))} />
        </div>
        <div className="small muted">
          {ready}/{ep.shots.length} shot siap · ±{Math.round(episodeSeconds(ep))} dtk
        </div>
        <span className={`save ${save}`}>
          {save === "saving" ? "Menyimpan…" : save === "error" ? "Gagal menyimpan" : save === "saved" ? "Tersimpan" : save === "reloaded" ? "Dimuat ulang (ada perubahan dari Flow)" : ""}
        </span>
      </header>

      <nav className="tabs">
        {TABS.map((t) => (
          <a key={t.id} href={`#/ep/${ep.id}/${t.id}`} className={tab === t.id ? "active" : ""}>
            {t.label}
          </a>
        ))}
      </nav>

      <main className="content">
        {tab === "brief" && (
          <div className="panel narrow-panel">
            <div className="row">
              <label className="field narrow">
                <span>Status</span>
                <select value={ep.status ?? "ide"} onChange={(e) => update((x) => (x.status = e.target.value as Episode["status"]))}>
                  {(Object.keys(STATUS) as (keyof typeof STATUS)[]).map((k) => (
                    <option key={k} value={k}>{STATUS[k]}</option>
                  ))}
                </select>
              </label>
              <label className="field narrow">
                <span>Jadwal tayang</span>
                <input
                  type="date"
                  value={ep.schedule?.date ?? ""}
                  onChange={(e) => update((x) => (x.schedule = { day: x.schedule?.day ?? 0, date: e.target.value }))}
                />
              </label>
            </div>
            <Field label="Hook 0–3 detik (visual → teks layar · suara)" value={b.hook ?? ""} onChange={setBrief("hook")} multiline rows={3} />
            <Field label="Pertanyaan ke Ustad AI" value={b.question} onChange={setBrief("question")} />
            <label className="field">
              <span>Pola integrasi</span>
              <select value={b.pattern} onChange={(e) => setBrief("pattern")(e.target.value)}>
                <option value="">Pilih pola…</option>
                {PATTERNS.map((p) => (
                  <option key={p}>{p}</option>
                ))}
                {b.pattern && !PATTERNS.includes(b.pattern) && <option>{b.pattern}</option>}
              </select>
            </label>
            <div className="row">
              <Field label="Tokoh" value={b.character} onChange={setBrief("character")} />
              <Field label="CTA" value={b.cta} onChange={setBrief("cta")} />
            </div>
            <Field label="Pesan" value={b.message} onChange={setBrief("message")} />
            <Field label="Format" value={b.format} onChange={setBrief("format")} />
            <Field label="Sinopsis / alur" value={b.synopsis} onChange={setBrief("synopsis")} multiline rows={6} />
            <Field label="Rujukan dalil (wajib dicek ustadz)" value={b.references ?? ""} onChange={setBrief("references")} multiline rows={2} />
          </div>
        )}

        {tab === "naskah" && <Naskah ep={ep} update={update} />}

        {tab === "shot" && (
          <div className="shots">
            {ep.shots.map((s, i) => (
              <ShotCard key={s.id} ep={ep} index={i} update={update} />
            ))}
            <button className="btn add" onClick={() => update((e) => e.shots.push(newShot(e)))}>
              + Tambah shot
            </button>
          </div>
        )}

        {tab === "ending" && (
          <div className="split">
            <div className="panel">
              <label className="check">
                <input type="checkbox" checked={en.enabled} onChange={(e) => setEnd("enabled")(e.target.checked)} />
                Pakai kartu ayat + end card di akhir video
              </label>
              <h3>Kartu ayat</h3>
              <Field label="Teks Arab" value={en.ayatAr} onChange={setEnd("ayatAr")} multiline rows={2} dir="rtl" />
              <Field label="Terjemahan" value={en.ayatId} onChange={setEnd("ayatId")} multiline rows={3} />
              <div className="row">
                <Field label="Sumber" value={en.surah} onChange={setEnd("surah")} />
                <NumberField label="Durasi (dtk)" value={en.ayatSec} onChange={setEnd("ayatSec")} />
              </div>
              <h3>End card</h3>
              <div className="row">
                <Field label="Ajakan" value={en.ctaTitle} onChange={setEnd("ctaTitle")} />
                <Field label="Kata kunci (emas)" value={en.ctaHighlight} onChange={setEnd("ctaHighlight")} />
              </div>
              <Field label="Kalimat pendukung" value={en.ctaSub} onChange={setEnd("ctaSub")} />
              <div className="row">
                <Field label="Tombol" value={en.button} onChange={setEnd("button")} />
                <Field label="Baris bawah" value={en.store} onChange={setEnd("store")} />
                <NumberField label="Durasi (dtk)" value={en.endSec} onChange={setEnd("endSec")} />
              </div>
              <p className="small muted">Terjemahan ayat wajib dicek ustadz sebelum tayang.</p>
            </div>
            <div className="preview-col">
              <EpisodePreview episode={{ ...ep, shots: [] }} />
            </div>
          </div>
        )}

        {tab === "rakit" && <Rakit ep={ep} update={update} />}
      </main>
    </div>
  );
};
