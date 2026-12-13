/**
 * Behaviour for the "Save Contact" and "Share" buttons.
 *
 * This function is serialised with Function.prototype.toString() and inlined
 * into the page by <CardScript />, so the site ships no framework JavaScript.
 * It MUST stay self-contained: use only its argument and browser globals —
 * no imports, no outer variables.
 */
export interface CardScriptConfig {
  vcard: string;
  vcardFileName: string;
  share: { title: string; text: string; url: string };
  copiedText: string;
  toastId: string;
}

export function initCard(cfg: CardScriptConfig): void {
  const toastEl = document.getElementById(cfg.toastId);
  let timer = 0;

  const showToast = (message: string) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      toastEl.hidden = true;
      toastEl.textContent = "";
    }, 2400);
  };

  const copyText = (text: string): Promise<boolean> => {
    const legacy = () => {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        ta.remove();
        return ok;
      } catch {
        return false;
      }
    };
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        () => true,
        () => legacy(),
      );
    }
    return Promise.resolve(legacy());
  };

  const saveContact = () => {
    const blob = new Blob([cfg.vcard], { type: "text/vcard;charset=utf-8" });
    const href = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = href;
    a.download = cfg.vcardFileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(href), 1000);
  };

  const fallbackCopy = () =>
    copyText(cfg.share.url).then((ok) => showToast(ok ? cfg.copiedText : cfg.share.url));

  const share = () => {
    const data = cfg.share;
    const canShare =
      typeof navigator.share === "function" && (!navigator.canShare || navigator.canShare(data));
    if (!canShare) {
      fallbackCopy();
      return;
    }
    navigator.share(data).catch((err: unknown) => {
      // Closing the share sheet is not an error.
      if (err instanceof DOMException && err.name === "AbortError") return;
      fallbackCopy();
    });
  };

  // Event delegation: works without waiting for DOMContentLoaded.
  document.addEventListener("click", (event) => {
    const target = event.target as Element | null;
    const btn = target && target.closest ? target.closest("[data-card-action]") : null;
    if (!btn) return;
    const action = btn.getAttribute("data-card-action");
    if (action === "save") saveContact();
    else if (action === "share") share();
  });
}
