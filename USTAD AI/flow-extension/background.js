// Talks to the local Ustad AI Studio server (content scripts on flow.google.com
// cannot call localhost directly because of CORS / mixed content).
const API = "http://localhost:4100";

async function api(path, init) {
  const r = await fetch(API + path, init);
  if (!r.ok) throw new Error(`${r.status} ${await r.text().catch(() => "")}`.slice(0, 200));
  return r.json();
}

// Trusted clicks via the Chrome DevTools protocol. Flow ignores synthetic
// element.click() on its Generate button, so we press it like a real mouse.
const attached = new Set();
async function ensureAttached(tabId) {
  if (attached.has(tabId)) return;
  await chrome.debugger.attach({ tabId }, "1.3");
  attached.add(tabId);
}
async function trustedClick(tabId, x, y) {
  const target = { tabId };
  await ensureAttached(tabId);
  const base = { x, y, button: "left", clickCount: 1 };
  await chrome.debugger.sendCommand(target, "Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
  await chrome.debugger.sendCommand(target, "Input.dispatchMouseEvent", { ...base, type: "mousePressed" });
  await chrome.debugger.sendCommand(target, "Input.dispatchMouseEvent", { ...base, type: "mouseReleased" });
}
chrome.debugger.onDetach.addListener((src) => attached.delete(src.tabId));

chrome.runtime.onMessage.addListener((msg, sender, reply) => {
  (async () => {
    try {
      if (msg.type === "attach") {
        await ensureAttached(sender.tab.id);
        return reply({ ok: true, data: true });
      }
      if (msg.type === "trustedClick") {
        await trustedClick(sender.tab.id, msg.x, msg.y);
        return reply({ ok: true, data: true });
      }
      if (msg.type === "release") {
        if (attached.has(sender.tab.id)) await chrome.debugger.detach({ tabId: sender.tab.id }).catch(() => {});
        attached.delete(sender.tab.id);
        return reply({ ok: true, data: true });
      }
      if (msg.type === "episodes") return reply({ ok: true, data: await api("/api/episodes") });
      if (msg.type === "episode") return reply({ ok: true, data: await api(`/api/episodes/${msg.id}`) });
      if (msg.type === "saveImage") {
        // msg.dataUrl: "data:image/...;base64,..."
        const blob = await (await fetch(msg.dataUrl)).blob();
        const fd = new FormData();
        fd.append("file", blob, `flow.${(blob.type.split("/")[1] || "jpg").replace("jpeg", "jpg")}`);
        fd.append("note", msg.note || "Google Flow");
        const data = await api(`/api/episodes/${msg.episode}/shots/${msg.shot}/images`, { method: "POST", body: fd });
        return reply({ ok: true, data });
      }
      if (msg.type === "media") {
        // Fetch a reference file from the dashboard and hand it back as a data URL.
        const r = await fetch(`${API}/media/${msg.path.split("/").map(encodeURIComponent).join("/")}`);
        if (!r.ok) throw new Error(`File referensi tidak ada: ${msg.path}`);
        const b = await r.blob();
        const dataUrl = await new Promise((res) => {
          const fr = new FileReader();
          fr.onload = () => res(fr.result);
          fr.readAsDataURL(b);
        });
        return reply({ ok: true, data: { dataUrl, type: b.type } });
      }
      reply({ ok: false, error: "unknown message" });
    } catch (e) {
      reply({ ok: false, error: String(e.message || e) });
    }
  })();
  return true; // async reply
});
