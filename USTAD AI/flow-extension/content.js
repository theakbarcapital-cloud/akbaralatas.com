// Ustad AI Studio → Google Flow
// Adds a small panel to flow.google.com that sends shot prompts from the local
// dashboard to Flow, presses Generate, and saves the resulting images back into
// the right shot. It only clicks what a person would click: if Flow asks for a
// verification, the queue stops and waits for you.
(() => {
  if (window.__ustadPanel) return;
  window.__ustadPanel = true;

  // ---------- helpers ----------
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const send = (msg) =>
    new Promise((res, rej) =>
      chrome.runtime.sendMessage(msg, (r) => (r && r.ok ? res(r.data) : rej(new Error(r ? r.error : "Extension tidak merespons")))),
    );
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const visible = (el) => !!el && el.getClientRects().length > 0;
  async function waitFor(fn, timeout = 8000, step = 200) {
    const t0 = Date.now();
    while (Date.now() - t0 < timeout) {
      const v = fn();
      if (v) return v;
      await sleep(step);
    }
    return null;
  }
  const click = (el) => {
    el.scrollIntoView({ block: "center" });
    el.click();
  };
  const setNativeValue = (input, value) => {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
    setter.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  };

  // ---------- Flow selectors (Indonesian + English UI) ----------
  const SEL = {
    editor: () => $('.ProseMirror[contenteditable="true"]'),
    addBtn: () =>
      $('button[aria-label="Tambahkan bahan ke kotak perintah"]') ||
      $$("button").find((b) => /bahan|ingredient/i.test(b.getAttribute("aria-label") || "")),
    settingsBtn: () => $("button.settings-trigger-button"),
    generateBtn: () =>
      $('button[aria-label="Mulai pembuatan"]') ||
      $$("button[type=submit]").find((b) => /pembuatan|generate|create/i.test(b.getAttribute("aria-label") || "")),
    assetSearch: () => $$("input").find((i) => /aset|asset/i.test(i.getAttribute("aria-label") || i.placeholder || "")),
    assetItems: () => $$('button.asset-item[role="option"]'),
    addToPrompt: () => $$("button").find((b) => /add-to-promp/.test(b.className) || /Tambahkan ke perintah|Add to prompt/i.test(b.innerText)),
    uploadBtn: () => $$("button").find((b) => /Upload media/i.test(b.innerText)),
    imageTiles: () => $$("flow-image-tile img.image").filter((i) => /\/asb\//.test(i.src)),
    radio: (re) => $$('button[role="radio"]').find((b) => re.test(b.innerText)),
  };
  const baseOf = (src) => src.split("=")[0];

  // ---------- settings ----------
  const DEFAULTS = {
    count: 2,
    delaySec: 20,
    timeoutSec: 240,
    useVisual: true,
    autoRename: true,
    stylePrefix:
      "3D animated family-film style, cinematic lighting, warm expressive faces, vertical 9:16 composition, the lower third kept simple for on-screen text.",
    suffix: "No text, no logos, no watermark.",
    // Key = words that must ALL appear in the shot (joined with "+"), value = Flow asset name.
    charMap: {
      Raka: "raka_master",
      Nisa: "nisa_master",
      Zahra: "zahra_master",
      "Bu Aminah": "aminah_master",
      "Pak Hasan": "hasan_master",
      Dimas: "dimas_master",
      "Dimas+motor": "motor_dimas",
      "Pak Hasan+motor": "motor_hasan",
      gerobak: "gerobak_raka",
    },
  };
  let S = { ...DEFAULTS };
  const loadSettings = () =>
    new Promise((r) =>
      chrome.storage.local.get("ustadSettings", (v) => {
        const saved = v.ustadSettings || {};
        S = { ...DEFAULTS, ...saved, charMap: { ...DEFAULTS.charMap, ...(saved.charMap || {}) } };
        r(S);
      }),
    );
  const saveSettings = () => chrome.storage.local.set({ ustadSettings: S });

  // ---------- Flow actions ----------
  async function ensureImageMode(aspect = "9:16") {
    const btn = SEL.settingsBtn();
    if (!btn) throw new Error("Tombol pengaturan Flow tidak ditemukan. Buka sebuah project dulu.");
    click(btn);
    await waitFor(() => SEL.radio(/Gambar|Image/));
    for (const re of [/Gambar|Image/, new RegExp(aspect), new RegExp(`^\\s*x${S.count}\\s*$`)]) {
      const r = SEL.radio(re);
      const on = r && (r.getAttribute("aria-checked") === "true" || r.getAttribute("aria-pressed") === "true");
      if (r && !on) {
        click(r);
        await sleep(300);
      }
    }
    document.body.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await sleep(300);
    if (SEL.radio(/Gambar|Image/) && visible(SEL.radio(/Gambar|Image/))) click(btn); // close if still open
    await sleep(300);
  }

  async function setPrompt(text) {
    const ed = SEL.editor();
    if (!ed) throw new Error("Kolom prompt Flow tidak ditemukan.");
    ed.focus();
    document.execCommand("selectAll", false);
    document.execCommand("delete", false);
    document.execCommand("insertText", false, text);
    await sleep(300);
    if (!ed.innerText.includes(text.slice(0, 30))) throw new Error("Prompt gagal diisi ke Flow.");
  }

  async function uploadRef(path) {
    const { dataUrl, type } = await send({ type: "media", path });
    const blob = await (await fetch(dataUrl)).blob();
    const file = new File([blob], path.split("/").pop(), { type });
    window.postMessage({ __ustad: "queue-files", files: [file] }, "*");
    const up = SEL.uploadBtn();
    if (!up) throw new Error("Tombol Upload media tidak ditemukan.");
    click(up);
    await sleep(4000);
  }

  async function addRef(name, filePath) {
    const plus = SEL.addBtn();
    if (!plus) throw new Error("Tombol + (bahan) Flow tidak ditemukan.");
    click(plus);
    if (!(await waitFor(SEL.assetSearch, 2000))) await trustedClickEl(plus);
    const search = await waitFor(SEL.assetSearch);
    if (!search) throw new Error("Pemilih aset Flow tidak terbuka.");
    const find = () => SEL.assetItems().find((b) => b.innerText.toLowerCase().includes(name.toLowerCase()));
    setNativeValue(search, name);
    let item = await waitFor(find, 4000);
    if (!item && filePath) {
      try {
        log(`  Referensi "${name}" belum ada di Flow, mengunggah ${filePath}…`);
        await uploadRef(filePath);
        setNativeValue(search, "");
        setNativeValue(search, name);
        item = await waitFor(find, 15000);
      } catch (e) {
        log(`  ⚠ ${e.message}`);
      }
    }
    if (!item) {
      document.body.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      log(`⚠ Referensi "${name}" tidak ditemukan di Flow, dilewati.`);
      return false;
    }
    click(item);
    await sleep(500);
    const pickerOpen = () => !!SEL.assetSearch();
    const add = await waitFor(SEL.addToPrompt, 4000);
    if (add) {
      click(add);
      // Flow ignores synthetic clicks on this button too: fall back to a real click.
      if (!(await waitFor(() => !pickerOpen(), 2000))) {
        const again = SEL.addToPrompt();
        if (again) await trustedClickEl(again);
      }
    }
    if (!(await waitFor(() => !pickerOpen(), 5000))) {
      document.body.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      log(`⚠ Referensi "${name}" terpilih tapi gagal ditambahkan ke prompt.`);
      return false;
    }
    await sleep(400);
    return true;
  }

  // Signs that Flow accepted the request: the prompt box was cleared or a new tile appeared.
  const tileCount = () => $$("flow-image-tile, flow-video-tile").length;
  async function pressGenerate() {
    const gen = SEL.generateBtn();
    if (!gen || gen.disabled) throw new Error("Tombol generate tidak aktif. Cek prompt dan kredit Flow.");
    const tiles0 = tileCount();
    const started = () => tileCount() > tiles0 || !(SEL.editor()?.innerText || "").trim();
    click(gen);
    if (await waitFor(started, 5000)) return;
    // Flow ignores synthetic clicks: press it with a real (trusted) mouse event.
    // Attach first: Chrome's "debugging this browser" bar shifts the page down,
    // so the button position is measured only after the layout has settled.
    try {
      log("  klik biasa diabaikan Flow, memakai klik asli (Chrome debugger)…");
      await send({ type: "attach" });
      await sleep(1200);
      const b = SEL.generateBtn();
      if (b) {
        b.scrollIntoView({ block: "center" });
        await sleep(300);
        const r = b.getBoundingClientRect();
        await send({ type: "trustedClick", x: r.left + r.width / 2, y: r.top + r.height / 2 });
        if (await waitFor(started, 8000)) return;
      }
    } catch (e) {
      log(`  klik asli gagal: ${e.message}`);
    }
    log("  👉 Tekan tombol → di Flow sekarang. Extension menunggu dan tetap menyimpan hasilnya.");
    if (!(await waitFor(started, S.timeoutSec * 1000, 500))) throw new Error("Generate tidak dimulai.");
  }

  async function collectNew(before, expected) {
    const t0 = Date.now();
    let fresh = [];
    while (Date.now() - t0 < S.timeoutSec * 1000) {
      if (stopRequested) throw new Error("Dihentikan.");
      fresh = SEL.imageTiles().filter((i) => !before.has(baseOf(i.src)));
      if (fresh.length >= expected) break;
      if (Date.now() - t0 > 60000 && fresh.length === 0 && SEL.editor()?.innerText.trim()) {
        // Prompt still in the box and nothing appeared: generation did not start.
      }
      await sleep(3000);
    }
    return fresh;
  }

  // ---------- rename a generated asset in Flow ----------
  // Opens the asset's detail view, edits its title (the editable text at the
  // top left, same component as the project title), then returns to the grid.
  const inDetail = () => /\/edit\//.test(location.pathname);
  async function trustedClickEl(el) {
    el.scrollIntoView({ block: "center" });
    await sleep(250);
    const r = el.getBoundingClientRect();
    await send({ type: "attach" });
    await send({ type: "trustedClick", x: r.left + r.width / 2, y: r.top + r.height / 2 });
  }
  const titleInput = () =>
    $$("input.editable-text-input, input[aria-label='Teks yang dapat diedit'], input[aria-label='Editable text']").find(
      (i) => visible(i) && i.getBoundingClientRect().top < 120,
    );
  async function renameAsset(base, name) {
    const img = SEL.imageTiles().find((i) => baseOf(i.src) === base);
    if (!img) return log(`  ⚠ rename: gambar tidak ditemukan di grid`), false;
    img.click();
    if (!(await waitFor(inDetail, 3000))) {
      await trustedClickEl(img);
      if (!(await waitFor(inDetail, 5000))) return log("  ⚠ rename: tampilan detail tidak terbuka"), false;
    }
    await sleep(800);
    let input = titleInput();
    if (!input) {
      // Some builds show plain text first; clicking it turns it into an input.
      const label = $$("header *, [class*=title], span, div").find((el) => {
        const r = el.getBoundingClientRect();
        return visible(el) && r.top < 80 && r.left < 500 && el.children.length === 0 && (el.innerText || "").trim().length > 2;
      });
      if (label) {
        await trustedClickEl(label);
        input = await waitFor(titleInput, 3000);
      }
    }
    let ok = false;
    if (input) {
      input.focus();
      setNativeValue(input, name);
      input.dispatchEvent(new Event("change", { bubbles: true }));
      input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", bubbles: true }));
      input.dispatchEvent(new KeyboardEvent("keyup", { key: "Enter", code: "Enter", bubbles: true }));
      input.blur();
      await sleep(1000);
      ok = (titleInput()?.value || document.body.innerText.slice(0, 400)).includes(name);
    }
    const back =
      $$("button").find((b) => /kembali|back/i.test(b.getAttribute("aria-label") || "")) || null;
    if (back) back.click();
    else history.back();
    if (!(await waitFor(() => !inDetail() && SEL.editor(), 6000))) history.back();
    await waitFor(() => SEL.editor(), 6000);
    await sleep(600);
    log(ok ? `  ✎ di-rename di Flow: ${name}` : `  ⚠ rename "${name}" tidak berhasil. Ganti nama manual di Flow (klik gambar → nama di kiri atas).`);
    return ok;
  }

  // Fixed series rules appended to every prompt built from the script's visual description.
  const SERIES_RULES =
    "Setting: an ordinary neighbourhood in Jakarta, Indonesia (not the Middle East). Every adult Muslim woman wears a hijab that fully covers her hair. Characters wear exactly the outfits from their reference sheets.";

  function buildPrompt(shot) {
    if (shot.imagePrompt && shot.imagePrompt.trim()) return { text: shot.imagePrompt.trim(), src: "prompt" };
    if (S.useVisual && shot.visual) return { text: `${S.stylePrefix} ${shot.visual} ${SERIES_RULES} ${S.suffix}`, src: "visual" };
    return null;
  }

  function refsFor(shot) {
    const out = new Map(); // assetName -> optional file path
    const hay = `${shot.visual || ""} ${shot.voice || ""}`;
    const low = hay.toLowerCase();
    for (const [key, asset] of Object.entries(S.charMap)) {
      if (!asset) continue;
      const words = key.split("+").map((w) => w.trim().toLowerCase()).filter(Boolean);
      if (words.length && words.every((w) => low.includes(w))) out.set(asset, `karakter/${asset}.png`);
    }
    for (const r of shot.refs || []) {
      const name = r.split("/").pop().replace(/\.[a-z0-9]+$/i, "");
      out.set(name, r.includes("/") ? r : `karakter/${r}`);
    }
    return out;
  }

  async function runShot(ep, shot) {
    const p = buildPrompt(shot);
    if (!p) throw new Error(`${shot.title}: belum ada prompt gambar atau deskripsi visual.`);
    log(`▶ ${shot.title}: mengisi prompt (${p.src === "visual" ? "dari deskripsi visual" : "prompt gambar"})`);
    await ensureImageMode(shot.aspect || "9:16");
    await setPrompt(p.text);
    for (const [name, file] of refsFor(shot)) {
      if (stopRequested) throw new Error("Dihentikan.");
      log(`  + referensi ${name}`);
      await addRef(name, file);
    }
    const before = new Set(SEL.imageTiles().map((i) => baseOf(i.src)));
    await pressGenerate();
    log(`  … menunggu ${S.count} gambar (maks. ${S.timeoutSec} dtk)`);
    const fresh = await collectNew(before, S.count);
    if (!fresh.length) throw new Error("Tidak ada gambar baru. Mungkin Flow meminta verifikasi atau gagal generate. Antrean dihentikan.");
    for (const img of fresh.slice(0, S.count)) {
      const url = baseOf(img.src) + "=s0";
      const blob = await (await fetch(url, { credentials: "include" })).blob();
      const dataUrl = await new Promise((r) => {
        const fr = new FileReader();
        fr.onload = () => r(fr.result);
        fr.readAsDataURL(blob);
      });
      const saved = await send({ type: "saveImage", episode: ep.id, shot: shot.id, dataUrl, note: `Google Flow · ${new Date().toLocaleTimeString("id-ID")}` });
      log(`  ✓ tersimpan ${saved.file}`);
    }
    // Character sheets get a fixed name in Flow so later shots can attach them as references.
    const flowName = shot.flowName || (ep.id === "karakter" ? shot.id.replace(/-/g, "_") : "");
    if (flowName && S.autoRename) {
      const bases = fresh.slice(0, S.count).map((i) => baseOf(i.src));
      for (const [k, b] of bases.entries()) await renameAsset(b, k === 0 ? flowName : `${flowName}_alt${k}`);
    }
  }

  // ---------- panel ----------
  let episodes = [];
  let current = null;
  let running = false;
  let stopRequested = false;

  const panel = document.createElement("div");
  panel.id = "ustad-panel";
  panel.innerHTML = `
    <div class="up-head"><b>◆ Ustad AI → Flow</b><span class="up-actions"><button data-a="settings" title="Pengaturan">⚙</button><button data-a="min" title="Kecilkan">–</button></span></div>
    <div class="up-body">
      <div class="up-row"><select data-r="ep"><option>Memuat episode…</option></select><button data-a="reload" title="Muat ulang">↻</button></div>
      <div class="up-settings" hidden>
        <label>Gambar per shot <select data-s="count"><option>1</option><option>2</option><option>3</option><option>4</option></select></label>
        <label>Jeda antar-shot (dtk) <input data-s="delaySec" type="number" min="5"></label>
        <label>Batas tunggu (dtk) <input data-s="timeoutSec" type="number" min="60"></label>
        <label class="chk"><input data-s="useVisual" type="checkbox"> Pakai deskripsi visual kalau prompt gambar kosong</label>
        <label class="chk"><input data-s="autoRename" type="checkbox"> Rename otomatis sheet karakter di Flow (nisa_master, …)</label>
        <label>Gaya (awalan prompt visual)<textarea data-s="stylePrefix" rows="3"></textarea></label>
        <label>Tokoh → nama aset di Flow (JSON)<textarea data-s="charMap" rows="4"></textarea></label>
      </div>
      <div class="up-list"></div>
      <div class="up-row up-run"><label class="chk"><input type="checkbox" data-r="all"> Semua</label><button data-a="run" class="primary">Generate yang dicentang</button><button data-a="stop">Stop</button></div>
      <div class="up-log"></div>
    </div>`;
  document.documentElement.appendChild(panel);
  const q = (s) => panel.querySelector(s);
  const log = (t) => {
    const el = q(".up-log");
    el.insertAdjacentHTML("beforeend", `<div>${t.replace(/</g, "&lt;")}</div>`);
    el.scrollTop = el.scrollHeight;
  };

  function renderList() {
    const list = q(".up-list");
    if (!current) return (list.innerHTML = "");
    list.innerHTML = current.shots
      .map((s, i) => {
        const p = buildPrompt(s);
        const dis = s.type === "clip" || !p;
        const tag = s.type === "clip" ? "klip" : !p ? "tanpa prompt" : p.src === "visual" ? "visual" : "prompt";
        return `<label class="up-shot ${dis ? "dis" : ""}"><input type="checkbox" data-i="${i}" ${dis ? "disabled" : ""}>
          <span class="n">${i + 1}</span><span class="t">${s.title}</span><span class="b ${tag}">${tag}</span><span class="c">${s.images.length} gbr</span></label>`;
      })
      .join("");
  }

  async function loadEpisodes() {
    try {
      episodes = (await send({ type: "episodes" })).sort((a, b) => (a.schedule?.day ?? 999) - (b.schedule?.day ?? 999));
      const sel = q('[data-r="ep"]');
      const keep = sel.value;
      sel.innerHTML = episodes.map((e) => `<option value="${e.id}">${e.id.toUpperCase()} · ${e.title}</option>`).join("");
      if (episodes.some((e) => e.id === keep)) sel.value = keep;
      await selectEpisode(sel.value);
    } catch (e) {
      log(`⚠ Dashboard tidak bisa dihubungi (${e.message}). Jalankan: npm --prefix remotion run dashboard`);
    }
  }
  async function selectEpisode(id) {
    current = await send({ type: "episode", id });
    renderList();
  }

  function fillSettings() {
    for (const el of panel.querySelectorAll("[data-s]")) {
      const k = el.dataset.s;
      if (el.type === "checkbox") el.checked = !!S[k];
      else el.value = k === "charMap" ? JSON.stringify(S[k], null, 1) : S[k];
    }
  }
  panel.addEventListener("change", (e) => {
    const el = e.target;
    if (el.dataset.s) {
      const k = el.dataset.s;
      try {
        S[k] = el.type === "checkbox" ? el.checked : k === "charMap" ? JSON.parse(el.value) : el.type === "number" || k === "count" ? Number(el.value) : el.value;
        saveSettings();
        renderList();
      } catch {
        log("⚠ JSON tokoh tidak valid.");
      }
    }
    if (el.dataset.r === "ep") selectEpisode(el.value);
    if (el.dataset.r === "all") panel.querySelectorAll(".up-shot input:not(:disabled)").forEach((c) => (c.checked = el.checked));
  });

  panel.addEventListener("click", async (e) => {
    const a = e.target.dataset?.a;
    if (!a) return;
    if (a === "min") panel.classList.toggle("min");
    if (a === "settings") q(".up-settings").hidden = !q(".up-settings").hidden;
    if (a === "reload") loadEpisodes();
    if (a === "stop") {
      stopRequested = true;
      log("■ Berhenti setelah langkah ini…");
    }
    if (a === "run" && !running) {
      const idx = [...panel.querySelectorAll(".up-shot input:checked")].map((c) => Number(c.dataset.i));
      if (!idx.length) return log("Centang minimal satu shot.");
      if (!confirm(`Generate ${idx.length} shot × ${S.count} gambar di Google Flow?\nIni memakai kredit Flow Anda.`)) return;
      running = true;
      stopRequested = false;
      q('[data-a="run"]').disabled = true;
      try {
        for (const [k, i] of idx.entries()) {
          if (stopRequested) break;
          await runShot(current, current.shots[i]);
          await selectEpisode(current.id);
          if (k < idx.length - 1) {
            log(`  jeda ${S.delaySec} dtk`);
            await sleep(S.delaySec * 1000);
          }
        }
        log(stopRequested ? "■ Antrean dihentikan." : "✔ Selesai. Pilih ★ gambar terbaik di dashboard.");
      } catch (err) {
        log(`✖ ${err.message}`);
      } finally {
        send({ type: "release" }).catch(() => {});
        running = false;
        q('[data-a="run"]').disabled = false;
        renderList();
      }
    }
  });

  loadSettings().then(() => {
    fillSettings();
    loadEpisodes();
  });
})();
