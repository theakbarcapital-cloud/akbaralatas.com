// Runs in the page (MAIN world). When the extension has queued files to upload,
// the next file-picker that Flow opens receives those files instead of showing
// the OS dialog. Nothing changes when no files are queued.
(() => {
  let pending = null;
  window.addEventListener("message", (ev) => {
    if (ev.source !== window || !ev.data || ev.data.__ustad !== "queue-files") return;
    pending = ev.data.files; // File[] (structured-cloned)
  });
  const origClick = HTMLInputElement.prototype.click;
  HTMLInputElement.prototype.click = function () {
    if (this.type === "file" && pending && pending.length) {
      const dt = new DataTransfer();
      for (const f of pending) dt.items.add(f);
      pending = null;
      this.files = dt.files;
      this.dispatchEvent(new Event("input", { bubbles: true }));
      this.dispatchEvent(new Event("change", { bubbles: true }));
      window.postMessage({ __ustad: "files-delivered" }, "*");
      return;
    }
    return origClick.call(this);
  };
})();
