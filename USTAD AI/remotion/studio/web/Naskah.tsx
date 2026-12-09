import React, { useState } from "react";
import { Episode, Shot, ShotType } from "../../src/episode-types";

const TYPE_LABEL: Record<ShotType, string> = { video: "Video", still: "Gambar + zoom", clip: "Klip / layar app" };

const AutoArea: React.FC<{ value: string; onChange: (v: string) => void; placeholder?: string; mono?: boolean }> = ({
  value,
  onChange,
  placeholder,
  mono,
}) => (
  <textarea
    className={`auto ${mono ? "mono" : ""}`}
    rows={Math.max(2, Math.ceil((value || "").length / 46) + (value.match(/\n/g)?.length ?? 0))}
    value={value}
    placeholder={placeholder}
    onChange={(e) => onChange(e.target.value)}
  />
);

/** Plain-text version of the whole script, for copying to chat/docs. */
const asText = (ep: Episode) => {
  const lines = [`${ep.id.toUpperCase()} · ${ep.title}`, `Hook: ${ep.brief.hook ?? ""}`, `Pertanyaan: ${ep.brief.question}`, ""];
  let t = 0;
  ep.shots.forEach((s, i) => {
    const d = s.targetSec ?? 0;
    lines.push(`[${i + 1}] ${s.title} (${TYPE_LABEL[s.type]}, ${t.toFixed(0)}–${(t + d).toFixed(0)} dtk)`);
    if (s.visual) lines.push(`  Visual: ${s.visual}`);
    if (s.screenText) lines.push(`  Teks layar: ${s.screenText}`);
    if (s.voice) lines.push(`  Suara: ${s.voice.replace(/\n/g, "\n         ")}`);
    if (s.sfx) lines.push(`  SFX: ${s.sfx}`);
    lines.push("");
    t += d;
  });
  if (ep.appAnswer) lines.push(`Jawaban Ustad AI di layar:\n${ep.appAnswer}`, "");
  lines.push(`Penutup: ${ep.ending.surah} · ${ep.ending.ayatId}`, `CTA: ${ep.ending.ctaTitle} "${ep.ending.ctaHighlight}" ${ep.ending.ctaSub}`);
  return lines.join("\n");
};

export const Naskah: React.FC<{ ep: Episode; update: (fn: (e: Episode) => void) => void }> = ({ ep, update }) => {
  const [copied, setCopied] = useState(false);
  const set = (i: number, k: keyof Shot) => (v: string) =>
    update((e) => ((e.shots[i] as Record<string, unknown>)[k] = v));
  const total = ep.shots.reduce((a, s) => a + (s.targetSec ?? 0), 0);
  const empty = ep.shots.every((s) => !s.visual && !s.voice);
  let clock = 0;

  return (
    <div className="naskah">
      <div className="naskah-head">
        <div>
          <div className="small muted">Hook</div>
          <div className="hook-line">{ep.brief.hook || "—"}</div>
        </div>
        <div className="naskah-meta small muted">
          {ep.shots.length} shot · rencana ±{Math.round(total)} dtk
          <button
            className="btn small"
            onClick={async () => {
              await navigator.clipboard.writeText(asText(ep));
              setCopied(true);
              setTimeout(() => setCopied(false), 1400);
            }}
          >
            {copied ? "Tersalin ✓" : "Salin naskah"}
          </button>
        </div>
      </div>
      {empty && <div className="notice">Naskah episode ini belum ditulis. Isi kolom di bawah, atau minta Claude menuliskannya.</div>}

      <table className="script">
        <thead>
          <tr>
            <th style={{ width: 70 }}>Shot</th>
            <th>Visual</th>
            <th style={{ width: "22%" }}>Teks layar</th>
            <th style={{ width: "26%" }}>Narasi / dialog</th>
            <th style={{ width: "13%" }}>SFX</th>
          </tr>
        </thead>
        <tbody>
          {ep.shots.map((s, i) => {
            const from = clock;
            clock += s.targetSec ?? 0;
            return (
              <tr key={s.id} className={s.type === "clip" ? "app-row" : ""}>
                <td>
                  <div className="shot-no">{i + 1}</div>
                  <div className="small"><strong>{s.title}</strong></div>
                  <div className="small muted">{TYPE_LABEL[s.type]}</div>
                  <label className="small muted sec">
                    <input
                      type="number"
                      step={0.5}
                      min={0}
                      value={s.targetSec ?? 0}
                      onChange={(e) => update((x) => (x.shots[i].targetSec = Number(e.target.value)))}
                    />
                    dtk
                  </label>
                  <div className="small muted mono">{from.toFixed(0)}–{clock.toFixed(0)}s</div>
                </td>
                <td><AutoArea value={s.visual ?? ""} onChange={set(i, "visual")} placeholder="Siapa, di mana, aksi, ekspresi, kamera" /></td>
                <td>
                  <AutoArea value={s.screenText} onChange={set(i, "screenText")} placeholder="—" />
                  <label className="check small">
                    <input type="checkbox" checked={!!s.highlight} onChange={(e) => update((x) => (x.shots[i].highlight = e.target.checked))} />
                    kuning
                  </label>
                </td>
                <td><AutoArea value={s.voice ?? ""} onChange={set(i, "voice")} placeholder="NARASI: … / NAMA: “…”" /></td>
                <td><AutoArea value={s.sfx ?? ""} onChange={set(i, "sfx")} placeholder="—" /></td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="panel app-answer">
        <h3>Jawaban Ustad AI di layar HP</h3>
        <div className="small muted">Pertanyaan yang diketik: “{ep.brief.question}”</div>
        <AutoArea value={ep.appAnswer ?? ""} onChange={(v) => update((x) => (x.appAnswer = v))} placeholder="Jawaban + dalil + sumber kitab" />
        <p className="small muted">Teks jawaban dan dalil wajib dicek ustadz sebelum mockup layar dibuat.</p>
      </div>
    </div>
  );
};
