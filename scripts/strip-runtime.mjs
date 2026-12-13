/**
 * Post-build step for the static export.
 *
 * The page is fully static: every interactive feature is a plain link or is
 * handled by the inline #card-actions script. Next.js still emits its React
 * runtime (~140 KB) for hydration, which would only cost load time here, so this
 * removes framework <script> tags and script preloads from the exported HTML.
 * Kept: JSON-LD, #card-actions and #splash-init.
 */
import { readdir, readFile, writeFile, rm } from "node:fs/promises";
import { join } from "node:path";

const OUT = "out";

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)])),
  );
  return files.flat();
}

const keepScript = (tag) => /type="application\/ld\+json"/.test(tag) || /id="card-actions"/.test(tag) || /id="splash-init"/.test(tag);

const files = await walk(OUT);
let stripped = 0;

for (const file of files) {
  if (file.endsWith(".html")) {
    const html = await readFile(file, "utf8");
    const out = html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, (tag) => (keepScript(tag) ? tag : ""))
      .replace(/<link\b[^>]*\bas="script"[^>]*\/?>/g, "")
      .replace(/<link\b[^>]*\brel="modulepreload"[^>]*\/?>/g, "");
    if (out !== html) {
      await writeFile(file, out);
      stripped++;
    }
  } else if (/(^|[\\/])(index|__next\.[^\\/]*)\.txt$/.test(file)) {
    // React Server Component payloads — only used by client-side navigation.
    await rm(file);
  }
}

console.log(`strip-runtime: removed framework JS from ${stripped} HTML file(s)`);
