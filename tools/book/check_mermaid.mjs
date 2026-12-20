// Parses every ```mermaid block under book/ and reports the ones Mermaid rejects.
// Setup once: npm install --prefix tools/book    Run: node tools/book/check_mermaid.mjs
import { JSDOM } from "jsdom";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dom = new JSDOM("<!doctype html><html><body></body></html>");
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.DOMParser = dom.window.DOMParser;
const { default: mermaid } = await import("mermaid");
mermaid.initialize({ startOnLoad: false });

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../book");
const dirs = process.argv.length > 2 ? process.argv.slice(2) : ["problems", "intro"].map((d) => path.join(root, d));
let total = 0;
let bad = 0;
for (const dir of dirs) {
  const files = fs.statSync(dir).isDirectory() ? fs.readdirSync(dir).map((f) => path.join(dir, f)) : [dir];
  for (const file of files.filter((f) => f.endsWith(".md")).sort()) {
    const text = fs.readFileSync(file, "utf8");
    const re = /```mermaid\n([\s\S]*?)```/g;
    let m;
    let i = 0;
    while ((m = re.exec(text))) {
      i++;
      total++;
      try {
        await mermaid.parse(m[1]);
      } catch (e) {
        bad++;
        console.log(`FAIL ${path.relative(root, file)} diagram ${i}: ${String(e.message).split("\n").slice(0, 3).join(" ")}`);
      }
    }
  }
}
console.log(`${total} diagrams, ${bad} failing`);
process.exit(bad ? 1 : 0);
