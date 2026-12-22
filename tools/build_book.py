#!/usr/bin/env python3
"""Build the Vietnamese book from book/ sources.

Sources (hand-written):
  book/chapters.json          chapter order, titles and the problems in each chapter
  book/preface.md             preface shown at the top of book/README.md and the HTML
  book/intro/NN-<slug>.md     chapter introduction (background knowledge, patterns, diagrams)
  book/problems/NNNN.md       one page per problem (see CONTRIBUTING.md)

Generated (do not edit by hand):
  book/README.md              table of contents
  book/chapters/NN-<slug>.md  each chapter: intro + problem pages + related problems by tag
  book/html/index.html        the HTML book: preface and contents; open it in a browser
  book/html/NN-<slug>.html    one HTML page per chapter, with zoomable diagrams
  book/html/menu.js, book.js, book.css   shared by every page (the side menu, rendering, styles)

Inside sources, write [[123]] to link problem 123 (to its page in the book if we have it,
otherwise to LeetCode), or [[123|Title]] for a problem that is not in data/problems.json yet.
"""
import html
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BOOK = os.path.join(ROOT, "book")
REPO_URL = "https://github.com/khoachung89/leetcode-solutions/blob/main/"
DIFF_VI = {"Easy": "Dễ", "Medium": "Trung bình", "Hard": "Khó"}


def load_json(path):
    return json.load(open(path, encoding="utf-8"))


def solved_meta():
    metas = {}
    for diff in ("easy", "medium", "hard"):
        base = os.path.join(ROOT, diff)
        if not os.path.isdir(base):
            continue
        for d in os.listdir(base):
            meta = os.path.join(base, d, "meta.json")
            if os.path.isfile(meta):
                m = load_json(meta)
                m["path"] = f"{diff}/{d}"
                metas[m["id"]] = m
    return metas


def main():
    conf = load_json(os.path.join(BOOK, "chapters.json"))
    catalog = {p["id"]: p for p in load_json(os.path.join(ROOT, "data", "problems.json"))["problems"]}
    metas = solved_meta()
    chapter_of = {}
    for ch in conf["chapters"]:
        ch["file"] = f"{ch['id']:02d}-{ch['slug']}.md"
        for pid in ch["problems"]:
            chapter_of[pid] = ch
    warnings = []
    # A problem is "in the book" when it has a page and a chapter.
    in_book = {pid for pid in chapter_of if os.path.isfile(os.path.join(BOOK, "problems", f"{pid:04d}.md"))}
    for pid in sorted(metas):
        if pid not in chapter_of:
            warnings.append(f"problem {pid} is solved but not assigned to a chapter")
        elif pid not in in_book:
            warnings.append(f"problem {pid} has no book page yet")

    def link(pid, from_chapter, label=None):
        info = catalog.get(pid) or metas.get(pid)
        title = label or (f"{pid}. {info['title']}" if info else f"Bài {pid}")
        if pid in in_book:
            ch = chapter_of[pid]
            target = f"#p{pid:04d}" if ch is from_chapter else f"{ch['file']}#p{pid:04d}"
            return f"[{title}]({target})"
        if info:
            return f"[{title}](https://leetcode.com/problems/{info['slug']}/)"
        if label:
            slug = re.sub(r"[^a-z0-9]+", "-", label.split(". ", 1)[-1].lower()).strip("-")
            return f"[{title}](https://leetcode.com/problems/{slug}/)"
        return title

    def expand(text, ch):
        def rep(m):
            pid = int(m.group(1))
            label = m.group(2)
            return link(pid, ch, f"{pid}. {label}" if label else None)
        return re.sub(r"\[\[(\d+)(?:\|([^\]]+))?\]\]", rep, text)

    def related(pid, ch, limit=6):
        tags = set(metas[pid]["tags"])
        scored = []
        for other in in_book:
            if other == pid or other not in metas:
                continue
            shared = tags & set(metas[other]["tags"])
            if shared:
                scored.append((-len(shared), other, sorted(shared)))
        scored.sort()
        return [f"- {link(o, ch)} ({', '.join(s)})" for _, o, s in scored[:limit]]

    chapter_md = {}
    toc = []
    for ch in conf["chapters"]:
        parts = [f"# Chương {ch['id']}. {ch['title']}", ""]
        intro_path = os.path.join(BOOK, "intro", ch["file"])
        if os.path.isfile(intro_path):
            parts += [expand(open(intro_path, encoding="utf-8").read().strip(), ch), ""]
        else:
            warnings.append(f"chapter {ch['id']} has no intro yet ({os.path.relpath(intro_path, ROOT)})")
        rows = [pid for pid in ch["problems"] if pid in in_book]
        if rows:
            parts += ["## Các bài trong chương", "", "| # | Bài | Độ khó | Kỹ thuật |", "|---:|---|---|---|"]
            for pid in rows:
                m = metas[pid]
                parts.append(f"| {pid} | {link(pid, ch, m['title'])} | {DIFF_VI[m['difficulty']]} | {m['technique']} |")
            parts.append("")
        toc_items = []
        for pid in ch["problems"]:
            if pid not in in_book:
                continue
            m = metas[pid]
            body = expand(open(os.path.join(BOOK, "problems", f"{pid:04d}.md"), encoding="utf-8").read().strip(), ch)
            code = f"../../{m['path']}/"
            parts += [
                "---",
                "",
                f'## <a id="p{pid:04d}"></a>{pid}. {m["title"]}',
                "",
                f"**Độ khó:** {DIFF_VI[m['difficulty']]} · **Tag:** {', '.join(m['tags'])} · "
                f"[Đề bài trên LeetCode](https://leetcode.com/problems/{m['slug']}/) · "
                f"[Lời giải 4 ngôn ngữ]({code})",
                "",
                body,
                "",
            ]
            rel = related(pid, ch)
            if rel:
                parts += ["### Bài liên quan (cùng tag)", ""] + rel + [""]
            toc_items.append(pid)
        chapter_md[ch["id"]] = "\n".join(parts)
        os.makedirs(os.path.join(BOOK, "chapters"), exist_ok=True)
        open(os.path.join(BOOK, "chapters", ch["file"]), "w", encoding="utf-8").write(chapter_md[ch["id"]])
        toc.append((ch, toc_items))

    preface_path = os.path.join(BOOK, "preface.md")
    preface = open(preface_path, encoding="utf-8").read().strip() if os.path.isfile(preface_path) else ""
    readme = [f"# {conf['title']}", "", preface, "", "## Mục lục", ""]
    for ch, items in toc:
        readme.append(f"{ch['id']}. [{ch['title']}](chapters/{ch['file']}) ({len(items)} bài)")
        for pid in items:
            readme.append(f"   - [{pid}. {metas[pid]['title']}](chapters/{ch['file']}#p{pid:04d})")
    readme += ["", f"Tổng cộng {len(in_book)} bài trong sách.", ""]
    open(os.path.join(BOOK, "README.md"), "w", encoding="utf-8").write("\n".join(readme))

    write_html(conf, toc, chapter_md, preface, metas)
    for w in warnings:
        print("warning:", w)
    print(f"book: {len(conf['chapters'])} chapters, {len(in_book)} problem pages")
    return 0


def html_name(ch):
    return f"{ch['id']:02d}-{ch['slug']}.html"


def html_links(md, chapters, current=None):
    """Point chapter links at the per-chapter HTML files (or at an anchor on the same page),
    and code links at GitHub."""
    files = {ch["file"]: ch for ch in chapters}

    def rep(m):
        text, target = m.group(1), m.group(2)
        base, _, anchor = target.partition("#")
        if base in files:
            ch = files[base]
            anchor = anchor or f"ch{ch['id']}"
            return f"[{text}](#{anchor})" if ch is current else f"[{text}]({html_name(ch)}#{anchor})"
        if base.startswith("../../"):
            return f"[{text}]({REPO_URL}{base[6:]}{'#' + anchor if anchor else ''})"
        return m.group(0)
    return re.sub(r"\[([^\]]*)\]\(([^)\s]+)\)", rep, md)


def write_html(conf, toc, chapter_md, preface, metas):
    """book/html/: index.html (preface and contents), one page per chapter, and the files every
    page shares: menu.js (the side menu with every chapter and problem), book.js and book.css.
    Plain <script src> tags only, so the pages also work when opened straight from disk."""
    out = os.path.join(BOOK, "html")
    os.makedirs(out, exist_ok=True)
    keep = {"index.html", "menu.js", "book.js", "book.css"} | {html_name(ch) for ch, _ in toc}
    for f in os.listdir(out):
        if f not in keep:
            os.remove(os.path.join(out, f))
    old = os.path.join(BOOK, "book.html")
    if os.path.exists(old):
        os.remove(old)

    menu = {"title": conf["title"], "chapters": [
        {"id": ch["id"], "title": ch["title"], "file": html_name(ch),
         "problems": [[p, metas[p]["title"]] for p in items]} for ch, items in toc]}
    open(os.path.join(out, "menu.js"), "w", encoding="utf-8").write(
        "// Generated by tools/build_book.py. The side menu shared by every page of the book.\n"
        "window.BOOK_MENU = " + json.dumps(menu, ensure_ascii=False) + ";\n" + MENU_JS)
    open(os.path.join(out, "book.js"), "w", encoding="utf-8").write(BOOK_JS)
    open(os.path.join(out, "book.css"), "w", encoding="utf-8").write(BOOK_CSS)

    def page(name, title, md, chapter_id, prev_ch, next_ch):
        pager = []
        if prev_ch:
            pager.append(f'<a href="{html_name(prev_ch)}">← Chương {prev_ch["id"]}. {html.escape(prev_ch["title"])}</a>')
        pager.append('<a href="index.html">Mục lục</a>')
        if next_ch:
            pager.append(f'<a href="{html_name(next_ch)}">Chương {next_ch["id"]}. {html.escape(next_ch["title"])} →</a>')
        data = json.dumps(md, ensure_ascii=False).replace("</", "<\\/")
        text = (PAGE_TEMPLATE.replace("__TITLE__", html.escape(title))
                .replace("__CHAPTER__", str(chapter_id)).replace("__PAGER__", " ".join(pager)))
        text = text.replace("__DATA__", data)
        open(os.path.join(out, name), "w", encoding="utf-8").write(text)

    # The preface is written for book/README.md; from book/html/ the HTML book is this folder.
    preface = preface.replace("](html/index.html)", "](index.html)")
    contents = [f"# {conf['title']}", "", preface, "", "## Mục lục", ""]
    for ch, items in toc:
        contents.append(f"{ch['id']}. [{ch['title']}]({html_name(ch)}) ({len(items)} bài)")
    page("index.html", conf["title"], "\n".join(contents), 0, None, toc[0][0] if toc else None)
    chs = [ch for ch, _ in toc]
    for i, ch in enumerate(chs):
        md = html_links(chapter_md[ch["id"]], conf["chapters"], ch)
        md = md.replace(f"# Chương {ch['id']}.", f'# <a id="ch{ch["id"]}"></a>Chương {ch["id"]}.', 1)
        page(html_name(ch), f"Chương {ch['id']}. {ch['title']} · {conf['title']}", md, ch["id"],
             chs[i - 1] if i else None, chs[i + 1] if i + 1 < len(chs) else None)


PAGE_TEMPLATE = r"""<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>__TITLE__</title>
<meta name="claude:search" content="A Vietnamese book on how to think through LeetCode problems, split into one page per topic chapter such as arrays, two pointers, binary search, backtracking and dynamic programming. Readers move between chapters from a shared sidebar, search problems by number or name, and open each flowchart in a zoomable viewer. It reads like an algorithms study guide or textbook.">
<link rel="stylesheet" href="book.css">
</head>
<body data-chapter="__CHAPTER__">
<nav id="nav"></nav>
<main id="content">Đang tải...</main>
<footer class="pager">__PAGER__</footer>
<div id="viewer" role="dialog" aria-label="Sơ đồ phóng to">
  <div class="bar">
    <button data-act="in">Phóng to +</button>
    <button data-act="out">Thu nhỏ −</button>
    <button data-act="reset">Vừa khung</button>
    <button data-act="close">Đóng (Esc)</button>
    <span>Cuộn chuột để phóng to, kéo để di chuyển</span>
  </div>
  <div class="stage"></div>
</div>
<script id="book-data" type="application/json">__DATA__</script>
<script src="menu.js"></script>
<script src="https://cdn.jsdelivr.net/npm/marked@15/marked.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/svg-pan-zoom@3.6.2/dist/svg-pan-zoom.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js"></script>
<script src="book.js"></script>
</body>
</html>
"""

MENU_JS = r"""
(function () {
  const menu = window.BOOK_MENU;
  const nav = document.getElementById("nav");
  if (!nav || !menu) return;
  const current = Number(document.body.dataset.chapter || 0);
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const here = (ch) => ch.id === current;
  const items = menu.chapters.map((ch) => {
    const base = here(ch) ? "" : ch.file;
    const sub = ch.problems.map(([id, t]) =>
      `<li><a href="${base}#p${String(id).padStart(4, "0")}">${id}. ${esc(t)}</a></li>`).join("");
    return `<li class="${here(ch) ? "open current" : ""}"><a class="ch" href="${ch.file}">${ch.id}. ${esc(ch.title)}</a>` +
      `<button class="toggle" aria-label="Mở danh sách bài">${here(ch) ? "−" : "+"}</button><ul>${sub}</ul></li>`;
  }).join("");
  nav.innerHTML = `<a class="home" href="index.html">${esc(menu.title)}</a>` +
    `<input id="filter" placeholder="Tìm bài (số hoặc tên)..." aria-label="Tìm bài"><ul>${items}</ul>`;
  nav.addEventListener("click", (e) => {
    const btn = e.target.closest("button.toggle");
    if (!btn) return;
    const li = btn.parentElement;
    li.classList.toggle("open");
    btn.textContent = li.classList.contains("open") ? "−" : "+";
  });
  nav.querySelector("#filter").addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    nav.querySelectorAll(":scope > ul > li").forEach((li) => {
      let any = false;
      li.querySelectorAll("li").forEach((item) => {
        const hit = !q || item.textContent.toLowerCase().includes(q);
        item.style.display = hit ? "" : "none";
        any = any || (hit && q);
      });
      li.classList.toggle("open", q ? Boolean(any) : li.classList.contains("current"));
    });
  });
  const cur = nav.querySelector("li.current");
  if (cur) nav.scrollTop = cur.offsetTop - 60;
})();
"""

BOOK_JS = r"""// Generated by tools/build_book.py. Renders one page of the book: Markdown with marked,
// diagrams with Mermaid as they come near the screen, and a zoomable viewer for each diagram.
// A classic script (not a module), because browsers refuse module scripts from file:// pages.
(function () {

const theme = document.documentElement.dataset.theme;
const dark = theme ? theme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
mermaid.initialize({ startOnLoad: false, theme: dark ? "dark" : "default", securityLevel: "strict" });

const content = document.getElementById("content");
const md = JSON.parse(document.getElementById("book-data").textContent);
const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const renderer = new marked.Renderer();
renderer.code = ({ text, lang }) => lang === "mermaid"
  ? `<div class="diagram"><button class="zoom" title="Mở sơ đồ ở chế độ phóng to">⤢ Phóng to</button><pre class="mermaid">${escape(text)}</pre></div>`
  : `<pre><code>${escape(text)}</code></pre>`;
marked.use({ renderer });
content.innerHTML = `<section>${marked.parse(md)}</section>`;

// Draw diagrams only when they come near the screen, a few at a time.
const waiting = new Set();
let busy = false;
async function drawSome() {
  if (busy || !waiting.size) return;
  busy = true;
  const nodes = [...waiting].slice(0, 8);
  nodes.forEach((n) => waiting.delete(n));
  try { await mermaid.run({ nodes }); } catch (err) { console.error(err); }
  busy = false;
  drawSome();
}
const seen = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.isIntersecting) { seen.unobserve(e.target); waiting.add(e.target); }
  }
  drawSome();
}, { rootMargin: "1500px 0px" });
content.querySelectorAll("pre.mermaid").forEach((n) => seen.observe(n));

if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
window.addEventListener("hashchange", () => document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView());

const viewer = document.getElementById("viewer");
const stage = viewer.querySelector(".stage");
let pz = null;
function openViewer(svg) {
  stage.innerHTML = "";
  const copy = svg.cloneNode(true);
  copy.removeAttribute("style");
  copy.setAttribute("width", "100%");
  copy.setAttribute("height", "100%");
  stage.appendChild(copy);
  viewer.classList.add("show");
  pz = svgPanZoom(copy, { zoomEnabled: true, controlIconsEnabled: false, fit: true, center: true, minZoom: 0.2, maxZoom: 40, zoomScaleSensitivity: 0.3 });
}
function closeViewer() { if (pz) { pz.destroy(); pz = null; } viewer.classList.remove("show"); stage.innerHTML = ""; }
content.addEventListener("click", (e) => {
  const btn = e.target.closest("button.zoom");
  const box = e.target.closest(".diagram");
  if (box && (btn || e.detail === 2)) { const svg = box.querySelector("svg"); if (svg) openViewer(svg); }
});
viewer.querySelector(".bar").addEventListener("click", (e) => {
  const act = e.target.dataset.act;
  if (act === "close") closeViewer();
  else if (pz && act === "in") pz.zoomIn();
  else if (pz && act === "out") pz.zoomOut();
  else if (pz && act === "reset") { pz.resetZoom(); pz.fit(); pz.center(); }
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeViewer(); });
})();
"""

BOOK_CSS = r""":root { --bg: #ffffff; --fg: #1f2328; --muted: #59636e; --line: #d1d9e0; --panel: #f6f8fa; --accent: #0969da; }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme=light]) { --bg: #0d1117; --fg: #e6edf3; --muted: #9198a1; --line: #30363d; --panel: #161b22; --accent: #4493f8; }
}
:root[data-theme=dark] { --bg: #0d1117; --fg: #e6edf3; --muted: #9198a1; --line: #30363d; --panel: #161b22; --accent: #4493f8; }
* { box-sizing: border-box; }
body { margin: 0; font: 16px/1.65 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color: var(--fg); background: var(--bg); }
#nav { position: fixed; top: 0; left: 0; bottom: 0; width: 300px; overflow-y: auto; padding: 16px; border-right: 1px solid var(--line); background: var(--panel); font-size: 14px; }
#nav .home { display: block; font-weight: 600; margin-bottom: 10px; color: var(--fg); text-decoration: none; }
#nav ul { list-style: none; padding-left: 0; margin: 0; }
#nav > ul > li { position: relative; padding-right: 28px; }
#nav ul ul { padding-left: 14px; margin: 2px 0 8px; display: none; }
#nav li.open > ul { display: block; }
#nav li.current > a.ch { font-weight: 600; color: var(--accent); }
#nav a { color: var(--fg); text-decoration: none; display: block; padding: 2px 0; }
#nav a:hover { color: var(--accent); }
#nav button.toggle { position: absolute; top: 0; right: 0; width: 24px; height: 24px; border: 1px solid var(--line); border-radius: 4px; background: var(--bg); color: var(--fg); cursor: pointer; line-height: 1; }
#nav input { width: 100%; padding: 6px 8px; margin-bottom: 12px; border: 1px solid var(--line); border-radius: 6px; background: var(--bg); color: var(--fg); font-size: 16px; }
main, .pager { margin-left: 300px; padding: 24px 48px; max-width: 1000px; }
main a, .pager a { color: var(--accent); }
.pager { display: flex; flex-wrap: wrap; gap: 16px; justify-content: space-between; border-top: 1px solid var(--line); padding-bottom: 80px; }
h1 { border-bottom: 1px solid var(--line); padding-bottom: 8px; margin-top: 48px; }
h2 { margin-top: 40px; }
hr { border: 0; border-top: 1px solid var(--line); margin: 40px 0; }
code { background: var(--panel); padding: 1px 5px; border-radius: 4px; font-size: 90%; }
pre { background: var(--panel); padding: 12px 16px; border-radius: 6px; overflow-x: auto; }
pre code { background: none; padding: 0; }
table { border-collapse: collapse; margin: 12px 0; }
th, td { border: 1px solid var(--line); padding: 6px 10px; text-align: left; }
blockquote { margin: 0; padding: 0 16px; color: var(--muted); border-left: 4px solid var(--line); }
.diagram { position: relative; border: 1px solid var(--line); border-radius: 8px; padding: 12px; margin: 16px 0; background: var(--bg); overflow: hidden; min-height: 120px; }
.diagram pre.mermaid:not([data-processed]) { color: var(--muted); }
.diagram svg { max-width: 100%; height: auto; display: block; margin: 0 auto; }
.diagram button.zoom { position: absolute; top: 8px; right: 8px; border: 1px solid var(--line); background: var(--panel); color: var(--fg); border-radius: 6px; padding: 4px 10px; cursor: pointer; font-size: 13px; }
#viewer { position: fixed; inset: 0; background: var(--bg); display: none; z-index: 10; }
#viewer.show { display: block; }
#viewer .stage { position: absolute; inset: 48px 0 0 0; }
#viewer .stage svg { width: 100%; height: 100%; max-width: none !important; }
#viewer .bar { position: absolute; top: 0; left: 0; right: 0; height: 48px; display: flex; gap: 8px; align-items: center; padding: 0 12px; border-bottom: 1px solid var(--line); background: var(--panel); }
#viewer .bar button { border: 1px solid var(--line); background: var(--bg); color: var(--fg); border-radius: 6px; padding: 4px 12px; cursor: pointer; }
#viewer .bar span { color: var(--muted); font-size: 13px; margin-left: auto; }
@media (max-width: 800px) { #nav { position: static; width: auto; height: auto; max-height: 40vh; } main, .pager { margin-left: 0; padding: 16px; } }
"""

if __name__ == "__main__":
    sys.exit(main())
