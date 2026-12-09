// Ustad AI Studio: local API + media server + render queue.
// Run with `npm run dashboard` from the remotion/ folder.
import express from "express";
import multer from "multer";
import fs from "node:fs";
import path from "node:path";
import { spawn, execFile } from "node:child_process";
import { fileURLToPath } from "node:url";

const PORT = 4100;
const HERE = path.dirname(fileURLToPath(import.meta.url));
const REMOTION_DIR = path.resolve(HERE, "..");
const ROOT = path.resolve(REMOTION_DIR, ".."); // the "USTAD AI" project folder
const EPISODE_DIR = path.join(ROOT, "episode");

const app = express();
app.use(express.json({ limit: "5mb" }));

const rel = (abs: string) => path.relative(ROOT, abs).split(path.sep).join("/");
const insideRoot = (p: string) => {
  const abs = path.resolve(ROOT, p);
  return abs.startsWith(ROOT + path.sep) ? abs : null;
};
const validId = (id: string) => /^[a-z0-9-]+$/.test(id);
const epFile = (id: string) => path.join(EPISODE_DIR, id, "episode.json");

// ---------- media ----------
// Serves any file in the project folder (with HTTP range support) for the
// browser preview and for the Remotion renderer.
// CORS is needed because the Remotion render page (another localhost port)
// decodes video in the browser with fetch().
app.use("/media", (_req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Expose-Headers", "Content-Length, Content-Range, Accept-Ranges");
  next();
});
app.use("/media", express.static(ROOT, { dotfiles: "ignore", fallthrough: false }));

// ---------- episodes ----------
app.get("/api/episodes", (_req, res) => {
  const list = fs.existsSync(EPISODE_DIR)
    ? fs
        .readdirSync(EPISODE_DIR, { withFileTypes: true })
        .filter((d) => d.isDirectory() && fs.existsSync(epFile(d.name)))
        .map((d) => JSON.parse(fs.readFileSync(epFile(d.name), "utf8")))
    : [];
  res.json(list);
});

app.get("/api/episodes/:id", (req, res) => {
  const f = epFile(req.params.id);
  if (!validId(req.params.id) || !fs.existsSync(f)) return res.status(404).json({ error: "not found" });
  res.json(JSON.parse(fs.readFileSync(f, "utf8")));
});

// Every write bumps `rev`. A PUT based on an older rev is rejected (409) so the
// dashboard never overwrites media that the Flow extension added meanwhile.
const readEp = (id: string) => JSON.parse(fs.readFileSync(epFile(id), "utf8"));
const writeEp = (id: string, ep: { rev?: number }) => {
  fs.mkdirSync(path.dirname(epFile(id)), { recursive: true });
  fs.writeFileSync(epFile(id), JSON.stringify(ep, null, 2), "utf8");
};

// Starred images in the "karakter" episode become karakter/<shot_id>.png, the
// reference files the Flow extension attaches to every shot.
type SheetShot = { id: string; selectedImage?: string };
const syncCharacterSheets = (id: string, ep: { shots: SheetShot[] }) => {
  if (id !== "karakter") return;
  for (const s of ep.shots) {
    if (!s.selectedImage) continue;
    const src = path.resolve(ROOT, s.selectedImage);
    const dest = path.join(ROOT, "karakter", `${s.id.replace(/-/g, "_")}.png`);
    if (!fs.existsSync(src)) continue;
    const stamp = path.join(ROOT, "karakter", `.${s.id}.src`);
    if (fs.existsSync(dest) && fs.existsSync(stamp) && fs.readFileSync(stamp, "utf8") === s.selectedImage) continue;
    execFile("ffmpeg", ["-v", "error", "-y", "-i", src, "-frames:v", "1", dest], (err) => {
      if (!err) fs.writeFileSync(stamp, s.selectedImage!);
      else console.error("Gagal menyalin sheet", s.id, err.message);
    });
  }
};

app.put("/api/episodes/:id", (req, res) => {
  const { id } = req.params;
  if (!validId(id)) return res.status(400).json({ error: "bad id" });
  const current = fs.existsSync(epFile(id)) ? readEp(id) : null;
  const curRev = current?.rev ?? 0;
  if (current && (req.body.rev ?? 0) !== curRev) return res.status(409).json(current);
  const next = { ...req.body, rev: curRev + 1 };
  writeEp(id, next);
  syncCharacterSheets(id, next);
  res.json({ ok: true, rev: next.rev });
});

// Used by the Flow extension: save an image straight into a shot.
const shotUpload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 50 * 1024 * 1024 } });
app.post("/api/episodes/:id/shots/:shot/images", shotUpload.single("file"), (req, res) => {
  const { id, shot } = req.params;
  if (!validId(id) || !/^[a-z0-9-]+$/.test(shot) || !req.file) return res.status(400).json({ error: "bad request" });
  if (!fs.existsSync(epFile(id))) return res.status(404).json({ error: "not found" });
  const ep = readEp(id);
  const s = ep.shots.find((x: { id: string }) => x.id === shot);
  if (!s) return res.status(404).json({ error: "shot not found" });

  const ext = { "image/png": ".png", "image/webp": ".webp", "image/jpeg": ".jpg" }[req.file.mimetype] ?? ".jpg";
  const dir = path.join(ROOT, "aset", id, shot);
  fs.mkdirSync(dir, { recursive: true });
  let n = 1;
  while (fs.readdirSync(dir).some((f) => f.startsWith(`img_v${n}.`))) n++;
  const abs = path.join(dir, `img_v${n}${ext}`);
  fs.writeFileSync(abs, req.file.buffer);

  const file = rel(abs);
  s.images.push({ file, note: String(req.body.note || "Google Flow"), addedAt: new Date().toISOString() });
  s.selectedImage ??= file;
  ep.rev = (ep.rev ?? 0) + 1;
  writeEp(id, ep);
  syncCharacterSheets(id, ep);
  res.json({ file, rev: ep.rev });
});

app.post("/api/episodes", (req, res) => {
  const { id, title } = req.body as { id: string; title: string };
  if (!validId(id)) return res.status(400).json({ error: "ID hanya huruf kecil, angka, dan tanda -" });
  if (fs.existsSync(epFile(id))) return res.status(409).json({ error: "Episode sudah ada" });
  const ep = {
    id,
    title,
    createdAt: new Date().toISOString().slice(0, 10),
    brief: { question: "", pattern: "", message: "", cta: "", character: "", format: "", synopsis: "" },
    shots: [],
    ending: {
      enabled: true,
      ayatAr: "",
      ayatId: "",
      surah: "",
      ctaTitle: "Komen",
      ctaHighlight: "",
      ctaSub: "",
      button: "Tanya Ustad AI, gratis",
      store: "Download di Play Store",
      ayatSec: 4,
      endSec: 3,
    },
  };
  fs.mkdirSync(path.dirname(epFile(id)), { recursive: true });
  fs.writeFileSync(epFile(id), JSON.stringify(ep, null, 2), "utf8");
  res.json(ep);
});

// ---------- uploads ----------
const probe = (abs: string) =>
  new Promise<{ duration?: number; width?: number; height?: number }>((resolve) => {
    execFile(
      "ffprobe",
      ["-v", "error", "-show_entries", "format=duration:stream=width,height", "-of", "json", abs],
      (err, out) => {
        if (err) return resolve({});
        try {
          const j = JSON.parse(out);
          const v = (j.streams || []).find((s: { width?: number }) => s.width);
          resolve({ duration: Number(j.format?.duration) || undefined, width: v?.width, height: v?.height });
        } catch {
          resolve({});
        }
      },
    );
  });

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 500 * 1024 * 1024 } });

// kind: image | take | music
app.post("/api/episodes/:id/upload", upload.single("file"), async (req, res) => {
  const { id } = req.params;
  const kind = String(req.query.kind || "");
  const shot = String(req.query.shot || "");
  if (!validId(id) || !req.file || !["image", "take", "music"].includes(kind))
    return res.status(400).json({ error: "bad request" });
  if (kind !== "music" && !/^[a-z0-9-]+$/.test(shot)) return res.status(400).json({ error: "bad shot" });

  const ext = path.extname(req.file.originalname).toLowerCase() || (kind === "image" ? ".jpg" : ".mp4");
  const dir = kind === "music" ? path.join(ROOT, "aset", id, "audio") : path.join(ROOT, "aset", id, shot);
  fs.mkdirSync(dir, { recursive: true });
  const prefix = kind === "image" ? "img_v" : kind === "take" ? "take" : "musik_";
  let n = 1;
  while (fs.readdirSync(dir).some((f) => f.startsWith(`${prefix}${n}.`))) n++;
  const abs = path.join(dir, `${prefix}${n}${ext}`);
  fs.writeFileSync(abs, req.file.buffer);
  const info = kind === "image" ? {} : await probe(abs);
  res.json({ file: rel(abs), original: req.file.originalname, ...info });
});

// ---------- open a folder in Explorer ----------
app.post("/api/open", (req, res) => {
  const abs = insideRoot(String(req.body.path || ""));
  if (!abs) return res.status(400).json({ error: "bad path" });
  const target = fs.existsSync(abs) && fs.statSync(abs).isDirectory() ? abs : path.dirname(abs);
  fs.mkdirSync(target, { recursive: true });
  spawn("explorer", [target], { detached: true, stdio: "ignore" }).unref();
  res.json({ ok: true });
});

// ---------- render queue ----------
type Job = {
  id: string;
  episode: string;
  status: "queued" | "running" | "done" | "error";
  progress: number;
  output?: string;
  log: string[];
  startedAt: string;
};
const jobs = new Map<string, Job>();

app.post("/api/episodes/:id/render", (req, res) => {
  const { id } = req.params;
  const f = epFile(id);
  if (!validId(id) || !fs.existsSync(f)) return res.status(404).json({ error: "not found" });
  const running = [...jobs.values()].find((j) => j.episode === id && j.status === "running");
  if (running) return res.json(running);

  const episode = JSON.parse(fs.readFileSync(f, "utf8"));
  const outDir = path.join(ROOT, "aset", id, "render");
  fs.mkdirSync(outDir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:T]/g, "-").slice(0, 16);
  const outAbs = path.join(outDir, `${id}_final_${stamp}.mp4`);
  const propsFile = path.join(outDir, `.props_${stamp}.json`);
  fs.writeFileSync(propsFile, JSON.stringify({ episode, mediaBase: `http://localhost:${PORT}` }));

  const job: Job = {
    id: `${id}-${stamp}`,
    episode: id,
    status: "running",
    progress: 0,
    log: [],
    startedAt: new Date().toISOString(),
  };
  jobs.set(job.id, job);

  // Relative paths: the project folder contains spaces, which break shell args on Windows.
  const r = (abs: string) => path.relative(REMOTION_DIR, abs).split(path.sep).join("/");
  const child = spawn(
    "npx",
    ["remotion", "render", "src/index.ts", "Episode", r(outAbs), `--props=${r(propsFile)}`],
    { cwd: REMOTION_DIR, shell: true },
  );
  const onData = (b: Buffer) => {
    const s = b.toString();
    job.log.push(s);
    if (job.log.length > 200) job.log.shift();
    const m = [...s.matchAll(/(\d+)\/(\d+)/g)].pop();
    if (m) job.progress = Math.min(0.99, Number(m[1]) / Number(m[2]));
  };
  child.stdout.on("data", onData);
  child.stderr.on("data", onData);
  child.on("close", (code) => {
    fs.rmSync(propsFile, { force: true });
    if (code === 0 && fs.existsSync(outAbs)) {
      job.status = "done";
      job.progress = 1;
      job.output = rel(outAbs);
      episode.lastRender = { file: job.output, at: new Date().toISOString() };
      // Re-read so edits made during the render are not lost.
      const fresh = JSON.parse(fs.readFileSync(f, "utf8"));
      fresh.lastRender = episode.lastRender;
      fresh.rev = (fresh.rev ?? 0) + 1;
      fs.writeFileSync(f, JSON.stringify(fresh, null, 2), "utf8");
    } else {
      job.status = "error";
    }
  });
  res.json(job);
});

app.get("/api/jobs", (_req, res) => res.json([...jobs.values()].reverse()));
app.get("/api/jobs/:id", (req, res) => {
  const j = jobs.get(req.params.id);
  return j ? res.json(j) : res.status(404).json({ error: "not found" });
});

app.listen(PORT, "127.0.0.1", () => {
  console.log(`Ustad AI Studio API → http://localhost:${PORT}  (proyek: ${ROOT})`);
});
