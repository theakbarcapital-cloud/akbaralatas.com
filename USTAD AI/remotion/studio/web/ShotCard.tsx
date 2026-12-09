import React, { useRef, useState } from "react";
import {
  AudioMode,
  BOT_PROMPT_LIMIT,
  Episode,
  Shot,
  ShotType,
  shotReady,
  shotSeconds,
} from "../../src/episode-types";
import { mediaSrc, openFolder } from "./api";
import { Dropzone, NumberField, PromptBox, Star } from "./ui";

const fileName = (p: string) => p.split("/").pop() ?? p;

const statusOf = (s: Shot) => {
  if (shotReady(s)) return { cls: "ok", text: "Siap dirakit" };
  if (s.type === "still") return { cls: "warn", text: "Butuh gambar" };
  if (s.type === "video" && !s.selectedImage) return { cls: "warn", text: "Butuh gambar" };
  return { cls: "warn", text: "Butuh video" };
};

const TrimEditor: React.FC<{ shot: Shot; set: (fn: (s: Shot) => void) => void }> = ({ shot, set }) => {
  const v = useRef<HTMLVideoElement>(null);
  const take = shot.takes.find((t) => t.file === shot.selectedTake);
  const dur = take?.duration ?? 8;
  const [playing, setPlaying] = useState(false);

  const playCut = () => {
    const el = v.current;
    if (!el) return;
    el.currentTime = shot.trimIn;
    el.play();
    setPlaying(true);
  };
  const onTime = () => {
    const el = v.current;
    if (el && playing && el.currentTime >= shot.trimOut) {
      el.pause();
      setPlaying(false);
    }
  };
  const here = () => Math.round((v.current?.currentTime ?? 0) * 10) / 10;
  const pct = (x: number) => `${(x / dur) * 100}%`;

  if (!shot.selectedTake) return <p className="muted small">Pilih ★ salah satu take untuk mengatur potongan.</p>;
  return (
    <div className="trim">
      <video ref={v} src={mediaSrc(shot.selectedTake)} controls onTimeUpdate={onTime} onPause={() => setPlaying(false)} />
      <div className="trim-bar">
        <div className="trim-sel" style={{ left: pct(shot.trimIn), width: pct(Math.max(0, shot.trimOut - shot.trimIn)) }} />
      </div>
      <div className="trim-row">
        <NumberField label="Mulai (dtk)" value={shot.trimIn} max={dur} onChange={(x) => set((s) => (s.trimIn = Math.min(x, s.trimOut)))} />
        <NumberField label="Selesai (dtk)" value={shot.trimOut} max={dur} onChange={(x) => set((s) => (s.trimOut = Math.max(x, s.trimIn)))} />
        <div className="trim-actions">
          <button className="btn small" onClick={() => set((s) => (s.trimIn = Math.min(here(), s.trimOut)))}>
            Mulai = posisi
          </button>
          <button className="btn small" onClick={() => set((s) => (s.trimOut = Math.max(here(), s.trimIn)))}>
            Selesai = posisi
          </button>
          <button className="btn small primary" onClick={playCut}>
            ▶ Putar potongan
          </button>
        </div>
      </div>
      <div className="small muted">
        Dipakai {shotSeconds(shot).toFixed(1)} dtk dari klip {dur.toFixed(1)} dtk
      </div>
    </div>
  );
};

export const ShotCard: React.FC<{
  ep: Episode;
  index: number;
  update: (fn: (e: Episode) => void) => void;
}> = ({ ep, index, update }) => {
  const shot = ep.shots[index];
  const set = (fn: (s: Shot) => void) => update((e) => fn(e.shots[index]));
  const [open, setOpen] = useState(!shotReady(shot));
  const st = statusOf(shot);
  const move = (d: number) =>
    update((e) => {
      const j = index + d;
      if (j < 0 || j >= e.shots.length) return;
      [e.shots[index], e.shots[j]] = [e.shots[j], e.shots[index]];
    });

  return (
    <section className={`shot ${open ? "open" : ""}`}>
      <header className="shot-head" onClick={() => setOpen(!open)}>
        <span className="shot-no">{index + 1}</span>
        <div className="shot-title">
          <strong>{shot.title || "Tanpa judul"}</strong>
          <span className="muted small clamp1">{shot.screenText || "—"}</span>
        </div>
        {shot.selectedImage && <img className="shot-thumb" src={mediaSrc(shot.selectedImage)} alt="" />}
        <span className="small muted">{shotSeconds(shot).toFixed(1)} dtk</span>
        <span className={`pill ${st.cls}`}>{st.text}</span>
        <span className="chev">{open ? "▾" : "▸"}</span>
      </header>

      {open && (
        <div className="shot-body">
          <div className="row">
            <label className="field">
              <span>Judul shot</span>
              <input value={shot.title} onChange={(e) => set((s) => (s.title = e.target.value))} />
            </label>
            <label className="field narrow">
              <span>Jenis</span>
              <select value={shot.type} onChange={(e) => set((s) => (s.type = e.target.value as ShotType))}>
                <option value="video">Video Seedance</option>
                <option value="still">Gambar + zoom</option>
                <option value="clip">Klip jadi (Remotion)</option>
              </select>
            </label>
            <div className="shot-tools">
              <button className="btn small" onClick={() => move(-1)} disabled={index === 0}>↑</button>
              <button className="btn small" onClick={() => move(1)} disabled={index === ep.shots.length - 1}>↓</button>
              <button className="btn small" onClick={() => openFolder(`aset/${ep.id}/${shot.id}`)}>Folder</button>
              <button
                className="btn small danger"
                onClick={() => confirm(`Hapus shot "${shot.title}" dari episode? File di folder tidak ikut terhapus.`) && update((e) => e.shots.splice(index, 1))}
              >
                Hapus
              </button>
            </div>
          </div>
          {(shot.visual || shot.voice) && (
            <div className="script-brief">
              {shot.visual && (
                <div>
                  <span className="small muted">Visual</span> {shot.visual}
                </div>
              )}
              {shot.voice && (
                <div className="voice">
                  <span className="small muted">Suara</span> {shot.voice}
                </div>
              )}
              {shot.sfx && (
                <div>
                  <span className="small muted">SFX</span> {shot.sfx}
                </div>
              )}
              <a className="small" href={`#/ep/${ep.id}/naskah`}>Edit di tab Naskah</a>
            </div>
          )}
          <div className="row">
            <label className="field">
              <span>Teks di layar</span>
              <input value={shot.screenText} onChange={(e) => set((s) => (s.screenText = e.target.value))} />
            </label>
            <label className="check">
              <input type="checkbox" checked={!!shot.highlight} onChange={(e) => set((s) => (s.highlight = e.target.checked))} />
              Highlight kuning
            </label>
          </div>

          <div className="cols">
            {/* -------- IMAGE (Flow) -------- */}
            <div className="col">
              <h3>
                <span className="step">1</span> Gambar <span className="muted small">Google Flow · manual</span>
              </h3>
              {shot.refs.length > 0 && (
                <div className="refs">
                  <span className="small muted">Lampirkan referensi:</span>
                  {shot.refs.map((r) => (
                    <span key={r} className="chip">{fileName(r)}</span>
                  ))}
                  <button className="btn small ghost" onClick={() => openFolder("karakter")}>Buka folder karakter</button>
                </div>
              )}
              <PromptBox label="Prompt gambar" value={shot.imagePrompt} onChange={(v) => set((s) => (s.imagePrompt = v))} />
              <div className="thumbs">
                {shot.images.map((im) => (
                  <figure key={im.file} className={im.file === shot.selectedImage ? "sel" : ""}>
                    <a href={mediaSrc(im.file)} target="_blank" rel="noreferrer">
                      <img src={mediaSrc(im.file)} alt="" />
                    </a>
                    <Star on={im.file === shot.selectedImage} onClick={() => set((s) => (s.selectedImage = im.file))} />
                    <figcaption className="small muted">{fileName(im.file)}</figcaption>
                  </figure>
                ))}
              </div>
              <Dropzone
                episodeId={ep.id}
                kind="image"
                shot={shot.id}
                accept="image/*"
                label="Tarik gambar hasil Flow ke sini, atau klik"
                onUploaded={(r) =>
                  set((s) => {
                    s.images.push({ file: r.file, note: r.original, addedAt: new Date().toISOString() });
                    s.selectedImage ??= r.file;
                  })
                }
              />
              {shot.qc.length > 0 && (
                <div className="qc">
                  <div className="small muted">Cek sebelum dikirim ke bot</div>
                  {shot.qc.map((q, i) => (
                    <label key={i} className="check">
                      <input type="checkbox" checked={q.done} onChange={(e) => set((s) => (s.qc[i].done = e.target.checked))} />
                      {q.label}
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* -------- VIDEO -------- */}
            <div className="col">
              {shot.type === "still" ? (
                <>
                  <h3>
                    <span className="step">2</span> Gerak gambar <span className="muted small">tanpa biaya generate</span>
                  </h3>
                  <div className="row">
                    <NumberField label="Durasi (dtk)" value={shot.stillSec ?? 3} onChange={(x) => set((s) => (s.stillSec = x))} />
                    <label className="field narrow">
                      <span>Zoom</span>
                      <select value={shot.stillZoom ?? "in"} onChange={(e) => set((s) => (s.stillZoom = e.target.value as "in" | "out"))}>
                        <option value="in">Masuk pelan</option>
                        <option value="out">Keluar pelan</option>
                      </select>
                    </label>
                  </div>
                  <p className="muted small">Gambar terpilih di-zoom pelan saat dirakit. Cocok untuk shot transisi atau shot yang tidak butuh akting.</p>
                </>
              ) : (
                <>
                  <h3>
                    <span className="step">2</span> Video{" "}
                    <span className="muted small">{shot.type === "video" ? "Seedance · bot Telegram" : "klip render Remotion"}</span>
                  </h3>
                  {shot.type === "video" && (
                    <>
                      <PromptBox
                        label="Prompt gerakan (8 dtk)"
                        value={shot.motionPrompt}
                        limit={BOT_PROMPT_LIMIT}
                        onChange={(v) => set((s) => (s.motionPrompt = v))}
                      />
                      {shot.selectedImage && (
                        <a className="btn small ghost" href={mediaSrc(shot.selectedImage)} download>
                          ⤓ Unduh gambar terpilih untuk bot
                        </a>
                      )}
                    </>
                  )}
                  <div className="takes">
                    {shot.takes.map((t, ti) => (
                      <div key={t.file} className={`take ${t.file === shot.selectedTake ? "sel" : ""}`}>
                        <video src={mediaSrc(t.file)} muted preload="metadata" />
                        <div className="take-info">
                          <div className="small">
                            <strong>{fileName(t.file)}</strong>
                          </div>
                          <div className="small muted">
                            {t.duration ? `${t.duration.toFixed(1)} dtk` : ""} {t.width ? `· ${t.width}×${t.height}` : ""}
                          </div>
                          {t.note && <div className="small muted clamp1">{t.note}</div>}
                          <label className="small">
                            Audio{" "}
                            <select
                              value={t.audio ?? "keep"}
                              onChange={(e) => set((s) => (s.takes[ti].audio = e.target.value as AudioMode))}
                            >
                              <option value="keep">Pakai</option>
                              <option value="low">Kecilkan</option>
                              <option value="mute">Mute</option>
                            </select>
                          </label>
                        </div>
                        <Star
                          on={t.file === shot.selectedTake}
                          onClick={() =>
                            set((s) => {
                              s.selectedTake = t.file;
                              const d = t.duration ?? 8;
                              if (s.trimOut > d) s.trimOut = d;
                              if (s.trimIn >= s.trimOut) s.trimIn = 0;
                            })
                          }
                        />
                      </div>
                    ))}
                  </div>
                  <Dropzone
                    episodeId={ep.id}
                    kind="take"
                    shot={shot.id}
                    accept="video/*"
                    label="Tarik video hasil bot ke sini, atau klik"
                    onUploaded={(r) =>
                      set((s) => {
                        s.takes.push({
                          file: r.file,
                          note: r.original,
                          duration: r.duration,
                          width: r.width,
                          height: r.height,
                          audio: "keep",
                          addedAt: new Date().toISOString(),
                        });
                        if (!s.selectedTake) {
                          s.selectedTake = r.file;
                          if (r.duration && s.trimOut > r.duration) s.trimOut = r.duration;
                        }
                      })
                    }
                  />
                  <h3>
                    <span className="step">3</span> Potongan
                  </h3>
                  <TrimEditor shot={shot} set={set} />
                </>
              )}
            </div>
          </div>

          <label className="field">
            <span>Catatan</span>
            <textarea rows={2} value={shot.notes ?? ""} onChange={(e) => set((s) => (s.notes = e.target.value))} />
          </label>
        </div>
      )}
    </section>
  );
};
