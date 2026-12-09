import React, { useRef, useState } from "react";
import { uploadFile, UploadResult } from "./api";

export const Field: React.FC<{
  label: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
  rows?: number;
  placeholder?: string;
  dir?: "rtl" | "ltr";
}> = ({ label, value, onChange, multiline, rows = 3, placeholder, dir }) => (
  <label className="field">
    <span>{label}</span>
    {multiline ? (
      <textarea value={value} rows={rows} dir={dir} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    ) : (
      <input value={value} dir={dir} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    )}
  </label>
);

export const NumberField: React.FC<{
  label: string;
  value: number;
  onChange: (v: number) => void;
  step?: number;
  min?: number;
  max?: number;
}> = ({ label, value, onChange, step = 0.1, min = 0, max }) => (
  <label className="field narrow">
    <span>{label}</span>
    <input
      type="number"
      value={Number.isFinite(value) ? value : 0}
      step={step}
      min={min}
      max={max}
      onChange={(e) => onChange(Number(e.target.value))}
    />
  </label>
);

/** Prompt text box with character counter, optional hard limit, and copy button. */
export const PromptBox: React.FC<{
  label: string;
  value: string;
  onChange: (v: string) => void;
  limit?: number;
  rows?: number;
}> = ({ label, value, onChange, limit, rows = 7 }) => {
  const [copied, setCopied] = useState(false);
  const n = value.length;
  const over = limit !== undefined && n > limit;
  const copy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };
  return (
    <div className="prompt">
      <div className="prompt-head">
        <span className="label">{label}</span>
        <span className={`count ${over ? "over" : limit && n > limit * 0.9 ? "near" : ""}`}>
          {n.toLocaleString("id-ID")}
          {limit ? ` / ${limit.toLocaleString("id-ID")}` : " karakter"}
        </span>
        <button className="btn small" onClick={copy} disabled={over || !value} title={over ? "Prompt melebihi batas bot" : ""}>
          {copied ? "Tersalin ✓" : "Copy"}
        </button>
      </div>
      <textarea className={over ? "over" : ""} value={value} rows={rows} onChange={(e) => onChange(e.target.value)} />
      {over && <div className="error small">Lewat {n - limit!} karakter dari batas bot. Pendekkan dulu sebelum dikirim.</div>}
    </div>
  );
};

export const Dropzone: React.FC<{
  episodeId: string;
  kind: "image" | "take" | "music";
  shot?: string;
  accept: string;
  label: string;
  onUploaded: (r: UploadResult) => void;
}> = ({ episodeId, kind, shot, accept, label, onUploaded }) => {
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const [busy, setBusy] = useState(0);
  const [err, setErr] = useState("");

  const handle = async (files: FileList | null) => {
    if (!files?.length) return;
    setErr("");
    for (const f of Array.from(files)) {
      setBusy((b) => b + 1);
      try {
        onUploaded(await uploadFile(episodeId, kind, f, shot));
      } catch (e) {
        setErr(String((e as Error).message));
      } finally {
        setBusy((b) => b - 1);
      }
    }
  };

  return (
    <div
      className={`drop ${over ? "over" : ""}`}
      onClick={() => input.current?.click()}
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        handle(e.dataTransfer.files);
      }}
    >
      <input ref={input} type="file" accept={accept} multiple hidden onChange={(e) => handle(e.target.files)} />
      {busy ? `Mengunggah ${busy} file…` : label}
      {err && <div className="error small">{err}</div>}
    </div>
  );
};

export const Star: React.FC<{ on: boolean; onClick: () => void; title?: string }> = ({ on, onClick, title }) => (
  <button
    className={`star ${on ? "on" : ""}`}
    title={title ?? (on ? "Terpilih" : "Pilih ini")}
    onClick={(e) => {
      e.stopPropagation();
      onClick();
    }}
  >
    {on ? "★" : "☆"}
  </button>
);
