import React, { useEffect, useState } from "react";
import { Player } from "@remotion/player";
import { Episode as EpisodeComp } from "../../src/Episode";
import {
  Episode,
  episodeFrames,
  FPS,
  HEIGHT,
  shotReady,
  shotSeconds,
  WIDTH,
} from "../../src/episode-types";
import { getJSON, mediaSrc, openFolder, postJSON } from "./api";
import { Dropzone } from "./ui";

type Job = {
  id: string;
  status: "queued" | "running" | "done" | "error";
  progress: number;
  output?: string;
  log: string[];
};

export const EpisodePreview: React.FC<{ episode: Episode }> = ({ episode }) => (
  <div className="player-wrap">
    <Player
      component={EpisodeComp}
      inputProps={{ episode, mediaBase: "" }}
      durationInFrames={episodeFrames(episode)}
      fps={FPS}
      compositionWidth={WIDTH}
      compositionHeight={HEIGHT}
      style={{ width: "100%", aspectRatio: "9 / 16" }}
      controls
      acknowledgeRemotionLicense
    />
  </div>
);

export const Rakit: React.FC<{ ep: Episode; update: (fn: (e: Episode) => void) => void }> = ({ ep, update }) => {
  const [job, setJob] = useState<Job | null>(null);
  const [err, setErr] = useState("");
  const ready = ep.shots.filter(shotReady);
  const missing = ep.shots.filter((s) => !shotReady(s));
  const total = ready.reduce((a, s) => a + shotSeconds(s), 0) + (ep.ending.enabled ? ep.ending.ayatSec + ep.ending.endSec : 0);

  useEffect(() => {
    if (!job || job.status !== "running") return;
    const t = window.setInterval(async () => {
      const j = await getJSON<Job>(`/api/jobs/${job.id}`).catch(() => null);
      if (j) setJob(j);
    }, 1000);
    return () => window.clearInterval(t);
  }, [job]);

  const render = async () => {
    setErr("");
    try {
      setJob(await postJSON<Job>(`/api/episodes/${ep.id}/render`, {}));
    } catch (e) {
      setErr(String((e as Error).message));
    }
  };

  const output = job?.output ?? ep.lastRender?.file;

  return (
    <div className="split">
      <div className="panel">
        <h3>Timeline</h3>
        {ready.length === 0 && <p className="muted">Belum ada shot yang siap. Pilih ★ gambar atau take di tab Shot.</p>}
        <div className="timeline">
          {ready.map((s) => (
            <div key={s.id} className={`tl-item ${s.type}`} style={{ flexGrow: shotSeconds(s) }} title={`${s.title} · ${shotSeconds(s).toFixed(1)} dtk`}>
              <span>{s.title}</span>
              <small>{shotSeconds(s).toFixed(1)}s</small>
            </div>
          ))}
          {ep.ending.enabled && (
            <>
              <div className="tl-item end" style={{ flexGrow: ep.ending.ayatSec }}>
                <span>Ayat</span>
                <small>{ep.ending.ayatSec}s</small>
              </div>
              <div className="tl-item end" style={{ flexGrow: ep.ending.endSec }}>
                <span>CTA</span>
                <small>{ep.ending.endSec}s</small>
              </div>
            </>
          )}
        </div>
        <p className="small muted">Total {total.toFixed(1)} dtk · 1080×1920 · {FPS} fps</p>

        {missing.length > 0 && (
          <div className="notice">
            <strong>{missing.length} shot belum ikut dirakit:</strong> {missing.map((s) => s.title).join(", ")}.
            Pilih ★ take (atau gambar untuk jenis "Gambar + zoom") supaya shot masuk timeline.
          </div>
        )}

        <h3>Musik</h3>
        {ep.music?.file ? (
          <div className="music">
            <audio src={mediaSrc(ep.music.file)} controls />
            <label className="small">
              Volume {Math.round(ep.music.volume * 100)}%
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={ep.music.volume}
                onChange={(e) => update((x) => (x.music!.volume = Number(e.target.value)))}
              />
            </label>
            <button className="btn small danger" onClick={() => update((x) => delete x.music)}>Lepas musik</button>
          </div>
        ) : (
          <Dropzone
            episodeId={ep.id}
            kind="music"
            accept="audio/*"
            label="Tarik file musik / nasheed ke sini, atau klik"
            onUploaded={(r) => update((x) => (x.music = { file: r.file, volume: 0.4 }))}
          />
        )}

        <h3>Render</h3>
        <div className="row">
          <button className="btn primary big" onClick={render} disabled={ready.length === 0 || job?.status === "running"}>
            {job?.status === "running" ? "Merender…" : "Render MP4 final"}
          </button>
          <button className="btn" onClick={() => openFolder(`aset/${ep.id}/render`)}>Buka folder render</button>
        </div>
        {job && (
          <div className="job">
            <div className="progress big">
              <div className={job.status} style={{ width: `${Math.round(job.progress * 100)}%` }} />
            </div>
            <div className="small muted">
              {job.status === "running" && `Merender ${Math.round(job.progress * 100)}%`}
              {job.status === "done" && "Selesai ✓"}
              {job.status === "error" && "Render gagal. Log:"}
            </div>
            {job.status === "error" && <pre className="log">{job.log.slice(-15).join("")}</pre>}
          </div>
        )}
        {err && <p className="error">{err}</p>}
        {output && (
          <div className="output">
            <div className="small muted">Hasil terakhir: {output}</div>
            <video src={mediaSrc(output)} controls />
          </div>
        )}
      </div>
      <div className="preview-col">
        <EpisodePreview episode={ep} />
        <p className="small muted">Pratinjau langsung. Perubahan di tab lain langsung terlihat di sini.</p>
      </div>
    </div>
  );
};
