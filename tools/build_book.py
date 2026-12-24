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
  book/html/NN-<slug>.html    one HTML page per chapter: its introduction and problem list
  book/html/parts/NN-MM.js    the problem texts of a chapter, PART_SIZE at a time, loaded when needed
  book/html/anim/NNNN.html    copies of <problem folder>/animation.html, for the problems that have one
  book/html/problems.js       every problem number and title, loaded for the menu search
  book/html/menu.js, book.js, book.css   shared by every page (the menu, rendering, styles)

The HTML book shows one problem at a time (NN-<slug>.html#pNNNN) so that it stays light on a phone.

Every problem page also gets a section "Đầu vào, đầu ra và ví dụ" (signature and examples), made by
tools/book_examples.py from the problem's solution.py and tests.json; do not write it in the sources.

Inside sources, write [[123]] to link problem 123 (to its page in the book if we have it,
otherwise to LeetCode), or [[123|Title]] for a problem that is not in data/problems.json yet.
"""
import html
import json
import os
import re
import sys

from book_examples import add_section

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BOOK = os.path.join(ROOT, "book")
REPO_URL = "https://github.com/khoachung89/leetcode-solutions/blob/main/"
PART_SIZE = 20  # problems per file in book/html/parts/: about 100 KB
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
                m["animated"] = os.path.isfile(os.path.join(base, d, "animation.html"))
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
    html_src = {}  # chapter id -> (introduction, {problem id: text}), for the HTML book
    toc = []
    for ch in conf["chapters"]:
        parts = [f"# Chương {ch['id']}. {ch['title']}", ""]
        intro_path = os.path.join(BOOK, "intro", ch["file"])
        if os.path.isfile(intro_path):
            parts += [expand(open(intro_path, encoding="utf-8").read().strip(), ch), ""]
        else:
            warnings.append(f"chapter {ch['id']} has no intro yet ({os.path.relpath(intro_path, ROOT)})")
        intro = "\n".join(parts)
        texts = {}
        rows = [pid for pid in ch["problems"] if pid in in_book]
        if rows:
            parts += ["## Các bài trong chương", "", "| # | Bài | Độ khó | Kỹ thuật |", "|---:|---|---|---|"]
            for pid in rows:
                m = metas[pid]
                mark = f" · [▶ Hoạt hình](../../{m['path']}/animation.html)" if m["animated"] else ""
                parts.append(f"| {pid} | {link(pid, ch, m['title'])}{mark} | {DIFF_VI[m['difficulty']]} | {m['technique']} |")
            parts.append("")
        toc_items = []
        for pid in ch["problems"]:
            if pid not in in_book:
                continue
            m = metas[pid]
            body = expand(open(os.path.join(BOOK, "problems", f"{pid:04d}.md"), encoding="utf-8").read().strip(), ch)
            body = add_section(body, os.path.join(ROOT, m["path"]))
            code = f"../../{m['path']}/"
            text = [
                f"**Độ khó:** {DIFF_VI[m['difficulty']]} · **Tag:** {', '.join(m['tags'])} · "
                f"[Đề bài trên LeetCode](https://leetcode.com/problems/{m['slug']}/) · "
                f"[Lời giải 4 ngôn ngữ]({code})"
                + (f" · **[▶ Xem hoạt hình]({code}animation.html)**" if m["animated"] else ""),
                "",
                body,
                "",
            ]
            rel = related(pid, ch)
            if rel:
                text += ["### Bài liên quan (cùng tag)", ""] + rel + [""]
            parts += ["---", "", f'## <a id="p{pid:04d}"></a>{pid}. {m["title"]}', ""] + text
            texts[pid] = "\n".join([f"# {pid}. {m['title']}", ""] + text)
            toc_items.append(pid)
        html_src[ch["id"]] = (intro, texts)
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
            readme.append(f"   - [{pid}. {metas[pid]['title']}](chapters/{ch['file']}#p{pid:04d})"
                          + (f" · [▶ Hoạt hình](../{metas[pid]['path']}/animation.html)" if metas[pid]["animated"] else ""))
    readme += ["", f"Tổng cộng {len(in_book)} bài trong sách.", ""]
    open(os.path.join(BOOK, "README.md"), "w", encoding="utf-8").write("\n".join(readme))

    write_html(conf, toc, html_src, preface, metas)
    for w in warnings:
        print("warning:", w)
    print(f"book: {len(conf['chapters'])} chapters, {len(in_book)} problem pages")
    return 0


def html_name(ch):
    return f"{ch['id']:02d}-{ch['slug']}.html"


def html_links(md, chapters, current=None):
    """Point chapter links at the per-chapter HTML files (or at an anchor on the same page),
    animations at their copy in anim/, and code links at GitHub."""
    files = {ch["file"]: ch for ch in chapters}

    def rep(m):
        text, target = m.group(1), m.group(2)
        base, _, anchor = target.partition("#")
        if base in files:
            ch = files[base]
            anchor = anchor or f"ch{ch['id']}"
            return f"[{text}](#{anchor})" if ch is current else f"[{text}]({html_name(ch)}#{anchor})"
        animation = re.fullmatch(r"\.\./\.\./\w+/(\d{4})-[^/]+/animation\.html", base)
        if animation:
            return f"[{text}](anim/{animation.group(1)}.html)"
        if base.startswith("../../"):
            return f"[{text}]({REPO_URL}{base[6:]}{'#' + anchor if anchor else ''})"
        return m.group(0)
    return re.sub(r"\[([^\]]*)\]\(([^)\s]+)\)", rep, md)


def write_html(conf, toc, html_src, preface, metas):
    """book/html/: index.html (preface and contents), one light page per chapter (introduction and
    problem list), the problem texts in parts/, and the files every page shares.
    Plain script tags only, so the pages also work when opened straight from disk."""
    out = os.path.join(BOOK, "html")
    parts_dir = os.path.join(out, "parts")
    anim_dir = os.path.join(out, "anim")
    os.makedirs(parts_dir, exist_ok=True)
    os.makedirs(anim_dir, exist_ok=True)
    written = set()

    def write(name, text):
        written.add(name)
        open(os.path.join(out, name), "w", encoding="utf-8").write(text)

    def to_json(value):
        return json.dumps(value, ensure_ascii=False, separators=(",", ":"))

    note = "// Generated by tools/build_book.py. "
    menu = {"title": conf["title"], "chapters": [
        {"id": ch["id"], "title": ch["title"], "file": html_name(ch), "count": len(items)} for ch, items in toc]}
    write("menu.js", note + "The menu shared by every page of the book.\n"
          "window.BOOK_MENU = " + to_json(menu) + ";\n" + MENU_JS)
    write("problems.js", note + "Problem numbers and titles by chapter, for the menu.\n"
          "window.BOOK_PROBLEMS = " + to_json({ch["id"]: [[p, metas[p]["title"]] for p in items] for ch, items in toc}) + ";\n")
    write("book.js", BOOK_JS)
    write("book.css", BOOK_CSS)

    def page(name, title, chapter_id, data):
        text = (PAGE_TEMPLATE.replace("__TITLE__", html.escape(title)).replace("__CHAPTER__", str(chapter_id)))
        write(name, text.replace("__DATA__", to_json(data).replace("</", "<\\/")))

    # The preface is written for book/README.md; from book/html/ the HTML book is this folder.
    preface = preface.replace("](html/index.html)", "](index.html)")
    page("index.html", conf["title"], 0, {
        "intro": f"# {conf['title']}\n\n{preface}", "ids": {ch["id"]: items for ch, items in toc},
        "animated": [[p, metas[p]["title"], ch["id"]] for ch, items in toc for p in items if metas[p]["animated"]]})
    for ch, items in toc:
        intro, texts = html_src[ch["id"]]
        page(html_name(ch), f"Chương {ch['id']}. {ch['title']} · {conf['title']}", ch["id"], {
            "intro": html_links(intro, conf["chapters"], ch),
            "partSize": PART_SIZE,
            "problems": [[p, metas[p]["title"], DIFF_VI[metas[p]["difficulty"]], metas[p]["technique"]]
                         + ([1] if metas[p]["animated"] else []) for p in items]})
        for start in range(0, len(items), PART_SIZE):
            n = start // PART_SIZE + 1
            part = {p: html_links(texts[p], conf["chapters"], ch) for p in items[start:start + PART_SIZE]}
            write(f"parts/{ch['id']:02d}-{n:02d}.js", note + f"Chapter {ch['id']}, part {n}.\n"
                  f"BOOK_PART({n}, {to_json(part)});\n")

        for p in items:
            if metas[p]["animated"]:
                text = open(os.path.join(ROOT, metas[p]["path"], "animation.html"), encoding="utf-8").read()
                own_link = '<a id="back" href="solution.md">← Lời giải viết</a>'
                if own_link not in text:
                    raise SystemExit(f"{metas[p]['path']}/animation.html must contain {own_link}")
                write(f"anim/{p:04d}.html", text.replace(
                    own_link, f'<a id="back" href="../{html_name(ch)}#p{p:04d}">← Về bài trong sách</a>'))

    for folder, prefix in ((out, ""), (parts_dir, "parts/"), (anim_dir, "anim/")):
        for f in os.listdir(folder):
            if prefix + f not in written and os.path.isfile(os.path.join(folder, f)):
                os.remove(os.path.join(folder, f))


PAGE_TEMPLATE = r"""<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>__TITLE__</title>
<meta name="claude:search" content="A Vietnamese book on how to think through LeetCode problems, split into topic chapters such as arrays, two pointers, binary search, backtracking and dynamic programming. Readers see one problem at a time with previous and next, continue where they stopped, star problems, see which ones they have read, search by number or name, and pinch or scroll to zoom each flowchart. It reads like an algorithms study guide or textbook.">
<link rel="stylesheet" href="book.css">
</head>
<body data-chapter="__CHAPTER__">
<nav id="nav" aria-label="Menu sách"></nav>
<div id="shade"></div>
<div id="page">
<header id="bar">
  <button id="menu-open" aria-label="Mở menu" aria-controls="nav" aria-expanded="false">☰</button>
  <a id="where" href="index.html"></a>
  <button id="star" class="step" aria-pressed="false" hidden>☆</button>
  <a id="prev" class="step">‹</a>
  <a id="next" class="step">›</a>
</header>
<a id="jump" hidden></a>
<main id="content">Đang tải...</main>
<footer id="pager"></footer>
</div>
<div id="viewer" role="dialog" aria-modal="true" aria-label="Sơ đồ phóng to">
  <div class="bar">
    <button data-act="in" aria-label="Phóng to">+</button>
    <button data-act="out" aria-label="Thu nhỏ">−</button>
    <button data-act="reset">Vừa khung</button>
    <button data-act="close">Đóng</button>
  </div>
  <div class="stage"></div>
  <p class="touch">Chụm hai ngón để phóng to, kéo để di chuyển</p>
  <p class="mouse">Cuộn chuột để phóng to, kéo để di chuyển</p>
</div>
<script id="book-data" type="application/json">__DATA__</script>
<script src="menu.js"></script>
<script src="https://cdn.jsdelivr.net/npm/marked@15.0.12/marked.min.js"></script>
<script src="book.js"></script>
</body>
</html>
"""

MENU_JS = r"""
(function () {
  const menu = window.BOOK_MENU;
  const nav = document.getElementById("nav");
  const page = document.getElementById("page");
  const shade = document.getElementById("shade");
  const opener = document.getElementById("menu-open");
  const chapter = Number(document.body.dataset.chapter || 0);
  const wide = window.matchMedia("(min-width: 801px)");
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const anchor = (id) => "#p" + String(id).padStart(4, "0");
  const fileOf = (id) => id === chapter ? "" : menu.chapters.find((ch) => ch.id === id).file;
  const row = (ch, [id, title]) =>
    `<li><a data-p="${id}" class="${isRead(id) ? "read" : ""}" href="${fileOf(ch)}${anchor(id)}">${id}. ${esc(title)}</a></li>`;

  let own = [];        // problems of this chapter, given by book.js
  let current = null;  // problem on screen
  let built = false;
  let isRead = () => false;
  let saved = "";      // links to the reader's last place and starred problems, given by book.js
  let all = null;      // promise of every chapter's problems (problems.js), loaded on first need

  function loadAll() {
    if (!all) {
      all = new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = "problems.js";
        s.onload = () => resolve(window.BOOK_PROBLEMS);
        s.onerror = () => { all = null; s.remove(); reject(new Error("problems.js")); };
        document.head.appendChild(s);
      });
    }
    return all;
  }

  async function expand(li, open) {
    const id = Number(li.dataset.ch);
    const btn = li.querySelector("button.toggle");
    li.classList.toggle("open", open);
    btn.textContent = open ? "−" : "+";
    btn.setAttribute("aria-expanded", open);
    const ul = li.querySelector("ul");
    if (!open || ul.childElementCount) return;
    try {
      const list = id === chapter ? own : (await loadAll())[id];
      ul.innerHTML = list.map((p) => row(id, p)).join("");
    } catch { ul.innerHTML = ""; expand(li, false); }
  }

  function mark() {
    nav.querySelectorAll("a[aria-current]").forEach((a) => a.removeAttribute("aria-current"));
    const a = current && nav.querySelector(`.chapters a[data-p="${current}"]`);
    const target = a || nav.querySelector("li.current");
    if (a) a.setAttribute("aria-current", "page");
    if (target) nav.scrollTop += target.getBoundingClientRect().top - nav.getBoundingClientRect().top - nav.clientHeight / 3;
  }

  // The menu is only built when it can be seen: at once on a wide screen, on first opening on a phone.
  function build() {
    if (built) return;
    built = true;
    nav.innerHTML = `<div class="top"><a class="home" href="index.html">${esc(menu.title)}</a>` +
      `<button class="close" aria-label="Đóng menu">✕</button></div>` +
      `<input id="filter" type="search" placeholder="Tìm bài (số hoặc tên)..." aria-label="Tìm bài">` +
      `<div class="saved">${saved}</div><ul class="results" hidden></ul><ul class="chapters">` + menu.chapters.map((ch) =>
        `<li data-ch="${ch.id}" class="${ch.id === chapter ? "current" : ""}">` +
        `<a class="ch" href="${ch.id === chapter ? "#ch" + ch.id : ch.file}">${ch.id}. ${esc(ch.title)}</a>` +
        `<button class="toggle" aria-expanded="false" aria-label="Danh sách bài chương ${ch.id}">+</button><ul></ul></li>`).join("") + `</ul>`;
    const cur = nav.querySelector("li.current");
    if (cur && own.length) expand(cur, true);
    const input = nav.querySelector("#filter");
    input.addEventListener("focus", () => loadAll().catch(() => {}));
    input.addEventListener("input", () => search(input.value.trim().toLowerCase()));
  }

  async function search(q) {
    const results = nav.querySelector(".results");
    results.hidden = !q;
    nav.querySelector(".chapters").hidden = Boolean(q);
    if (!q) return;
    let lists;
    try { lists = await loadAll(); } catch { results.innerHTML = "<li>Không tải được danh sách bài. Kiểm tra mạng rồi gõ lại.</li>"; return; }
    if (nav.querySelector("#filter").value.trim().toLowerCase() !== q) return;
    const hits = [];
    for (const ch of menu.chapters) for (const p of lists[ch.id]) {
      const text = `${p[0]}. ${p[1]}`.toLowerCase();
      const at = text.indexOf(q);
      if (at >= 0) hits.push([String(p[0]) === q ? 0 : at === 0 ? 1 : text.includes(" " + q) ? 2 : 3, p[0], ch.id, p]);
    }
    hits.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const max = 60;
    results.innerHTML = hits.slice(0, max).map((h) => row(h[2], h[3])).join("") +
      (hits.length > max ? `<li class="more">Còn ${hits.length - max} bài nữa, gõ thêm để lọc.</li>` : "") +
      (hits.length ? "" : `<li class="more">Không có bài nào khớp.</li>`);
  }

  function toggleMenu(open) {
    if (open) build();
    document.body.classList.toggle("menu-open", open);
    opener.setAttribute("aria-expanded", open);
    page.inert = open;
    if (open) { mark(); nav.querySelector("button.close").focus(); }
  }

  opener.addEventListener("click", () => toggleMenu(true));
  shade.addEventListener("click", () => toggleMenu(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.body.classList.contains("menu-open")) { toggleMenu(false); opener.focus(); }
  });
  nav.addEventListener("click", (e) => {
    const toggle = e.target.closest("button.toggle");
    if (toggle) { const li = toggle.parentElement; expand(li, !li.classList.contains("open")); }
    else if (e.target.closest("button.close")) { toggleMenu(false); opener.focus(); }
    else if (e.target.closest("a")) toggleMenu(false);
  });
  wide.addEventListener("change", () => { toggleMenu(false); if (wide.matches) { build(); mark(); } });

  window.bookMenu = {
    start(problems, read) { own = problems; isRead = read; if (wide.matches) build(); },
    all: loadAll,
    refresh(html) {
      saved = html;
      if (!built) return;
      nav.querySelector(".saved").innerHTML = html;
      nav.querySelectorAll("a[data-p]").forEach((a) => a.classList.toggle("read", isRead(a.dataset.p)));
    },
    show(id) { current = id; if (built) mark(); },
  };
})();
"""

BOOK_JS = r"""// Generated by tools/build_book.py. Shows one screen of the book at a time: the chapter's
// introduction and problem list, or one problem (#p0001). Problem texts come from parts/NN-MM.js,
// Markdown is rendered with marked, and Mermaid is only downloaded when a diagram comes near the screen.
// A classic script (not a module), because browsers refuse module scripts from file:// pages.
(function () {

const MERMAID = "https://cdn.jsdelivr.net/npm/mermaid@11.17.2/dist/mermaid.esm.min.mjs";
const content = document.getElementById("content");
const pager = document.getElementById("pager");
const data = JSON.parse(document.getElementById("book-data").textContent);
const problems = data.problems || [];
const order = new Map(problems.map((p, i) => [p[0], i]));
const chapters = window.BOOK_MENU.chapters;
const chapter = Number(document.body.dataset.chapter);
const chapterAt = chapters.findIndex((ch) => ch.id === chapter);
const chapterName = (ch) => `Chương ${ch.id}. ${ch.title}`;
const pageTitle = document.title;
const escape = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const anchor = (id) => "#p" + String(id).padStart(4, "0");
if ("scrollRestoration" in history) history.scrollRestoration = "manual";

/* ---------- text ---------- */

if (window.marked) {
  marked.use({ renderer: {
    code({ text, lang }) {
      return lang === "mermaid"
        ? `<div class="diagram"><button class="zoom">⤢ Phóng to</button><div class="draw"><pre class="mermaid">${escape(text)}</pre></div></div>`
        : `<pre><code>${escape(text)}</code></pre>`;
    },
    table(token) { return `<div class="scroll">${marked.Renderer.prototype.table.call(this, token)}</div>`; },
  } });
}
const toHtml = (md) => window.marked ? marked.parse(md)
  : `<p class="problem">Không tải được thư viện hiển thị. Kiểm tra mạng rồi tải lại trang.</p><pre>${escape(md)}</pre>`;

/* ---------- parts of a chapter ---------- */

const parts = new Map();
const texts = {};
window.BOOK_PART = (n, list) => Object.assign(texts, list);
function loadPart(n) {
  if (!parts.has(n)) {
    parts.set(n, new Promise((resolve, reject) => {
      const two = (x) => String(x).padStart(2, "0");
      const s = document.createElement("script");
      s.src = `parts/${two(chapter)}-${two(n)}.js`;
      s.onload = resolve;
      s.onerror = () => { parts.delete(n); s.remove(); reject(new Error(s.src)); };
      document.head.appendChild(s);
    }));
  }
  return parts.get(n);
}

/* ---------- what the reader has done: last place, problems read, starred problems ----------
   Kept in this browser (localStorage). On claude.ai it is also kept in the page's database, in the
   reader's own private part, so it follows them to their other devices. Both may be missing: the book
   then works the same and only forgets. Everything read back is checked and escaped before it is shown. */

const KEYS = { place: "leetcode-book.place", marks: "leetcode-book.marks" };
let place = null;                      // { p: problem, ch, title, i, n, k: block at the top of the screen, f: how far into it, t: ms }
const marks = { read: {}, star: {} };  // problem -> time in seconds, negative when switched off, so the newest choice wins
const has = (kind, id) => marks[kind][id] > 0;

function absorbPlace(x) {
  if (!x || !Number.isInteger(x.p) || x.p < 1 || !Number.isFinite(x.t)) return false;
  const t = Math.min(x.t, Date.now());
  if (place && place.t >= t) return false;
  const num = (v) => Number.isFinite(v) && v >= 0 ? v : 0;
  place = { p: x.p, ch: num(x.ch), title: String(x.title || "").slice(0, 200), i: num(x.i), n: num(x.n), k: num(x.k), f: Math.min(num(x.f), 1), t };
  return true;
}
function absorbMarks(x) {
  let changed = false;
  for (const kind of ["read", "star"]) for (const [id, v] of Object.entries((x && x[kind]) || {})) {
    if (/^\d{1,6}$/.test(id) && Number.isFinite(v) && Math.abs(v) > Math.abs(marks[kind][id] || 0)) { marks[kind][id] = v; changed = true; }
  }
  return changed;
}
const absorb = { place: absorbPlace, marks: absorbMarks };
const own = { place: () => place, marks: () => marks };

function readLocal(name) {
  try { return absorb[name](JSON.parse(localStorage.getItem(KEYS[name]))); } catch { return false; }
}
function save(name) {
  readLocal(name); // another tab may have saved something newer
  try { localStorage.setItem(KEYS[name], JSON.stringify(own[name]())); } catch { /* storage is off or full */ }
  push(name, name === "place" ? 5000 : 1000);
}
function setMark(kind, id, on) {
  const t = Math.max(Math.floor(Date.now() / 1000), Math.abs(marks[kind][id] || 0) + 1);
  marks[kind][id] = on ? t : -t;
  save("marks");
  refresh();
}

const cloud = {}; // name -> { ref, remote: what the database holds, ready, busy, again, timer }
function newer(name) {
  const { remote } = cloud[name];
  if (name === "place") return Boolean(place) && !(remote && remote.t >= place.t);
  return ["read", "star"].some((kind) => Object.entries(marks[kind]).some(([id, v]) => !(Math.abs(((remote && remote[kind]) || {})[id] || 0) >= Math.abs(v))));
}
function push(name, delay) {
  const c = cloud[name];
  if (c && c.ready && !c.timer) c.timer = setTimeout(() => flush(name), delay);
}
async function flush(name) {
  const c = cloud[name];
  if (!c || !c.ready) return;
  clearTimeout(c.timer);
  c.timer = 0;
  if (c.busy) { c.again = true; return; }
  if (!newer(name)) return;
  c.busy = true;
  const value = JSON.parse(JSON.stringify(own[name]()));
  try { await c.ref.set(value); c.remote = value; }
  catch (err) { if (!err || err.code !== "unavailable") c.ready = false; } // refused: stay with this browser's copy
  c.busy = false;
  if (c.again) { c.again = false; push(name, 1000); }
}
async function connect() {
  if (!window.claude || !window.claude.use) return;
  const [db, user] = await Promise.all([window.claude.use("db"), window.claude.use("user")]);
  const id = db && user && await user.id();
  if (!id) return;
  for (const name of ["place", "marks"]) {
    const c = cloud[name] = { ref: db.doc(`data/users/${id}/${name}`), remote: null, ready: false };
    c.ref.onSnapshot((snap) => {
      if (snap.metadata.hasPendingWrites) return;
      const value = snap.exists ? snap.data() : null;
      if (absorb[name](value)) {
        try { localStorage.setItem(KEYS[name], JSON.stringify(own[name]())); } catch { /* see save() */ }
        if (name === "place") elsewhere = true;
        if (name === "place" && !hands && place.p === shown) goToPlace();
        refresh();
      }
      if (snap.metadata.fromCache) return;
      c.remote = value;
      if (!c.ready) { c.ready = true; push(name, 500); }
    }, () => { c.ready = false; });
  }
}

/* The place inside a problem: the block at the top of the screen, so it holds on any screen width. */
const topLine = () => document.getElementById("bar").getBoundingClientRect().bottom + 8;
let shown = null;    // number of the problem whose text is on screen
let hands = false;   // an old tab that merely reopens must not replace a newer place: wait until the reader moves
let elsewhere = false; // a newer place came from another device while this page was open
let spotHere = null; // the place this page last saved or went back to
let aim = null;      // block to keep at the top while diagrams above and around it are still being drawn
function record() {
  if (!hands || shown === null || aim) return;
  const i = order.get(shown);
  const line = topLine();
  let k = 0, f = 0;
  if (window.scrollY > 8) [...content.children].some((el, n) => {
    const r = el.getBoundingClientRect();
    if (r.top > line) return true;
    k = n;
    f = r.height ? Math.min((line - r.top) / r.height, 1) : 0;
  });
  f = Math.round(f * 1000) / 1000;
  // Only a move made here counts: leaving a page open must not replace a newer place from another device.
  if (spotHere && spotHere.p === shown && spotHere.k === k && Math.abs(spotHere.f - f) < 0.002) return;
  spotHere = { p: shown, k, f };
  const changed = !place || place.p !== shown;
  place = { p: shown, ch: chapter, title: problems[i][1], i: i + 1, n: problems.length, k, f, t: Date.now() };
  save("place");
  if (changed) refresh();
}
function takeAim() {
  if (!aim) return;
  const r = aim.el.getBoundingClientRect();
  window.scrollBy(0, r.top + r.height * aim.f - topLine());
}
function goToPlace() {
  const el = (place.k || place.f) && content.children[place.k];
  spotHere = { p: place.p, k: place.k, f: place.f };
  if (!el) return;
  const target = aim = { el, f: place.f };
  takeAim();
  setTimeout(() => { if (aim === target) aim = null; }, 8000);
}
function touched() { aim = null; hands = true; }
for (const type of ["pointerdown", "wheel", "keydown", "touchstart"]) window.addEventListener(type, touched, { passive: true });
let scrollTimer = 0;
window.addEventListener("scroll", () => { if (!scrollTimer) scrollTimer = setTimeout(() => { scrollTimer = 0; record(); }, 400); }, { passive: true });
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") { record(); flush("place"); flush("marks"); } });
window.addEventListener("pagehide", record);
window.addEventListener("storage", (e) => { if (Object.values(KEYS).includes(e.key) && (readLocal("place") | readLocal("marks"))) refresh(); });
window.addEventListener("pageshow", (e) => { if (e.persisted && (readLocal("place") | readLocal("marks"))) refresh(); });

/* Shows the current state on whatever is on screen, without drawing the screen again. */
function placeLink() {
  const ch = place && chapters.find((c) => c.id === (data.ids ? chapterOf(place.p) : place.ch));
  return ch ? { href: (ch.id === chapter ? "" : ch.file) + anchor(place.p), title: `${place.p}. ${place.title}`, note: `Chương ${ch.id} · bài ${place.i}/${place.n}`, ch } : null;
}
const chapterOf = (id) => { const e = Object.entries(data.ids).find(([, ids]) => ids.includes(id)); return e && Number(e[0]); };
const starred = () => Object.keys(marks.star).filter((id) => has("star", id)).sort((a, b) => marks.star[b] - marks.star[a]).map(Number);
function refresh() {
  const link = placeLink();
  const stars = starred().length;
  const starsHref = (chapter ? "index.html" : "") + "#danh-dau";
  window.bookMenu.refresh((link && link.ch && place.p !== shown ? `<a href="${link.href}"><b>Đọc tiếp</b> ${escape(link.title)}</a>` : "") +
    (stars ? `<a href="${starsHref}">★ Bài đã đánh dấu (${stars})</a>` : ""));
  const jump = document.getElementById("jump");
  jump.hidden = !(elsewhere && link && shown !== null && place.p !== shown);
  if (!jump.hidden) { jump.href = link.href; jump.textContent = `Đọc tiếp: ${link.title}`; }
  const top = document.getElementById("resume");
  if (top) top.innerHTML =
    (link && (!chapter || link.ch.id === chapter) ? `<a class="go" href="${link.href}"><small>Đọc tiếp</small><b>${escape(link.title)}</b><small>${link.note}</small></a>` : "") +
    (stars && !chapter ? `<a href="${starsHref}">★ Bài đã đánh dấu (${stars})</a>` : "");
  content.querySelectorAll(".list a[data-p]").forEach((a) => {
    const id = a.dataset.p;
    a.querySelector("i").textContent = (has("star", id) ? " ★" : "") + (has("read", id) ? " ✓" : "");
  });
  content.querySelectorAll("[data-count]").forEach((el) => {
    const ids = data.ids ? data.ids[el.dataset.count] : problems.map((p) => p[0]);
    const n = ids.filter((id) => has("read", id)).length;
    el.textContent = n ? ` · đã đọc ${n}` : "";
  });
  const star = document.getElementById("star");
  star.hidden = shown === null;
  if (shown !== null) {
    const on = has("star", shown);
    star.textContent = on ? "★" : "☆";
    star.setAttribute("aria-pressed", on);
    star.setAttribute("aria-label", star.title = on ? "Bỏ đánh dấu bài này" : "Đánh dấu bài này");
    const done = document.getElementById("done");
    if (done) {
      done.setAttribute("aria-pressed", has("read", shown));
      done.textContent = has("read", shown) ? "✓ Đã đọc" : "Đánh dấu là đã đọc";
    }
  }
}
document.getElementById("star").addEventListener("click", () => { if (shown !== null) setMark("star", shown, !has("star", shown)); });

/* Reaching the end of a problem ticks it; the button there takes the tick off or puts it back. */
let endTimer = 0;
const atEnd = new IntersectionObserver((entries) => {
  clearTimeout(endTimer);
  const id = shown;
  if (entries[entries.length - 1].isIntersecting) endTimer = setTimeout(() => {
    if (id === shown && hands && !has("read", id)) { atEnd.disconnect(); setMark("read", id, true); }
  }, 1500);
});
function addEnd() {
  const p = document.createElement("p");
  p.className = "problem end";
  p.innerHTML = `<button id="done"></button>`;
  p.firstChild.addEventListener("click", () => { atEnd.disconnect(); clearTimeout(endTimer); setMark("read", shown, !has("read", shown)); });
  content.appendChild(p);
  atEnd.disconnect();
  atEnd.observe(p);
}

/* ---------- screens ---------- */

const list = (rows) => `<ol class="list">${rows.map(([href, title, note, extra]) =>
  `<li><a href="${href}"${extra && extra.p ? ` data-p="${extra.p}"` : ""}><b>${escape(title)}<i></i></b><small>${escape(note)}${extra && extra.count ? `<span data-count="${extra.count}"></span>` : ""}</small></a></li>`).join("")}</ol>`;
const problemLink = (i) => ({ href: anchor(problems[i][0]), title: `${problems[i][0]}. ${problems[i][1]}` });
const chapterLink = (i) => ({ href: chapters[i].file, title: chapterName(chapters[i]) });
const contents = { href: "index.html", title: "Mục lục" };

function steps(prev, next, prevLabel, nextLabel) {
  for (const [id, to] of [["prev", prev], ["next", next]]) {
    const a = document.getElementById(id);
    a.hidden = !to;
    if (to) { a.href = to.href; a.title = to.title; a.setAttribute("aria-label", (id === "prev" ? "Trước: " : "Tiếp: ") + to.title); }
  }
  pager.innerHTML = (prev ? `<a href="${prev.href}"><small>← ${prevLabel}</small>${escape(prev.title)}</a>` : "") +
    (next ? `<a class="next" href="${next.href}"><small>${nextLabel} →</small>${escape(next.title)}</a>` : "");
}
function where(text, href) {
  const a = document.getElementById("where");
  a.textContent = text;
  a.href = href;
}

let screen = 0;
let last = null; // problem shown before, to find the reader's place in the list again

function leave() {
  shown = null;
  aim = null;
  clearTimeout(endTimer);
  atEnd.disconnect();
}
function showFront() {
  screen++;
  document.title = pageTitle;
  window.bookMenu.show(null);
  if (!chapter) {
    where(window.BOOK_MENU.title, "index.html");
    content.innerHTML = `<div id="resume"></div>` + toHtml(data.intro) +
      (data.animated.length ? "<h2>▶ Bài có hoạt hình</h2>" + list(data.animated.map(([id, title, ch]) =>
        [`anim/${String(id).padStart(4, "0")}.html`, `${id}. ${title}`, chapterName(chapters.find((c) => c.id === ch))])) : "") +
      "<h2>Mục lục</h2>" +
      list(chapters.map((ch) => [ch.file, `${ch.id}. ${ch.title}`, `${ch.count} bài`, { count: ch.id }]));
    steps(null, chapterLink(0), "", "Bắt đầu");
  } else {
    where("Mục lục", "index.html");
    content.innerHTML = `<div id="resume"></div>` + toHtml(data.intro) +
      `<h2>Các bài trong chương</h2><p class="problem">${problems.length} bài<span data-count="${chapter}"></span></p>` +
      list(problems.map((p) => [anchor(p[0]), `${p[0]}. ${p[1]}`, `${p[4] ? "▶ Có hoạt hình · " : ""}${p[2]} · ${p[3]}`, { p: p[0] }]));
    steps(chapterAt ? chapterLink(chapterAt - 1) : contents, problemLink(0), chapterAt ? "Chương trước" : "Về", "Bài đầu tiên");
  }
  const seen = last && content.querySelector(`.list a[href="${anchor(last)}"]`);
  refresh();
  if (seen) { seen.classList.add("seen"); seen.scrollIntoView({ block: "center" }); } else window.scrollTo(0, 0);
  watchDiagrams();
}

async function showStars() {
  const mine = ++screen;
  document.title = `Bài đã đánh dấu · ${pageTitle}`;
  window.bookMenu.show(null);
  where("Mục lục", "index.html");
  steps(contents, null, "Về", "");
  window.scrollTo(0, 0);
  const ids = starred();
  const head = "<h1>★ Bài đã đánh dấu</h1>";
  if (!ids.length) content.innerHTML = head + `<p>Chưa có bài nào. Khi đọc một bài, chạm ☆ ở thanh trên cùng để đánh dấu.</p>`;
  else {
    content.innerHTML = head + `<p class="problem">Đang tải...</p>`;
    let names = null;
    try { names = await window.bookMenu.all(); } catch (err) { console.error(err); }
    if (mine !== screen) return;
    content.innerHTML = head + list(ids.flatMap((id) => {
      const ch = chapters.find((c) => c.id === chapterOf(id));
      const p = ch && names && names[ch.id].find((x) => x[0] === id);
      return ch ? [[ch.file + anchor(id), p ? `${id}. ${p[1]}` : `Bài ${id}`, chapterName(ch), { p: id }]] : [];
    }));
  }
  refresh();
}

async function showProblem(i, arrived) {
  const mine = ++screen;
  const id = problems[i][0];
  last = id;
  document.title = `${id}. ${problems[i][1]} · ${window.BOOK_MENU.title}`;
  window.bookMenu.show(id);
  where(`Chương ${chapter} · bài ${i + 1}/${problems.length}`, "#ch" + chapter);
  steps(i ? problemLink(i - 1) : { href: "#ch" + chapter, title: chapterName(chapters[chapterAt]) },
    i + 1 < problems.length ? problemLink(i + 1) : chapterAt + 1 < chapters.length ? chapterLink(chapterAt + 1) : contents,
    i ? "Bài trước" : "Đầu chương",
    i + 1 < problems.length ? "Bài tiếp theo" : chapterAt + 1 < chapters.length ? "Chương tiếp theo" : "Hết sách");
  window.scrollTo(0, 0);
  if (!(id in texts)) {
    content.innerHTML = `<h1>${id}. ${escape(problems[i][1])}</h1><p class="problem">Đang tải bài...</p>`;
    try { await loadPart(Math.floor(i / data.partSize) + 1); } catch (err) { console.error(err); }
    if (mine !== screen) return;
  }
  if (id in texts) {
    content.innerHTML = toHtml(texts[id]);
    shown = id;
    // Opening the problem read last goes back to the same spot.
    const again = place && place.p === id;
    addEnd();
    spotHere = arrived && !again ? null : { p: id, k: 0, f: 0 };
    if (again) goToPlace();
    if (arrived) hands = true;
    record();
    refresh();
  } else {
    content.innerHTML = `<h1>${id}. ${escape(problems[i][1])}</h1><p class="problem">Không tải được bài này. Kiểm tra mạng rồi <button id="again">Thử lại</button></p>`;
    document.getElementById("again").addEventListener("click", show);
  }
  watchDiagrams();
}

function show(event) {
  closeViewer();
  leave();
  const m = /^#(p|ch)0*(\d+)$/.exec(location.hash);
  if (!chapter) {
    // The book's own link plus #p0072 or #ch10 opens that problem or chapter.
    const ch = m && chapters.find((c) => c.id === (m[1] === "p" ? chapterOf(Number(m[2])) : Number(m[2])));
    if (ch) location.replace(ch.file + location.hash);
    else if (location.hash === "#danh-dau") showStars();
    else showFront();
    return;
  }
  const i = m && m[1] === "p" ? order.get(Number(m[2])) : undefined;
  if (i === undefined) showFront(); else showProblem(i, Boolean(event));
}

/* ---------- diagrams ---------- */

let mermaidReady = null;
function loadMermaid() {
  if (!mermaidReady) {
    mermaidReady = import(MERMAID).then((m) => {
      const theme = document.documentElement.dataset.theme;
      const dark = theme ? theme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
      m.default.initialize({ startOnLoad: false, theme: dark ? "dark" : "default", securityLevel: "strict" });
      return m.default;
    });
    mermaidReady.catch(() => { mermaidReady = null; });
  }
  return mermaidReady;
}

// Draw diagrams only when they come near the screen, one batch at a time.
const waiting = new Set();
let busy = false;
async function drawSome() {
  if (busy) return;
  busy = true;
  while (waiting.size) {
    const nodes = [...waiting].filter((n) => n.isConnected);
    waiting.clear();
    if (!nodes.length) break;
    try {
      const mermaid = await loadMermaid();
      await mermaid.run({ nodes: nodes.filter((n) => n.isConnected) });
    } catch (err) {
      console.error(err);
      if (!mermaidReady) nodes.forEach((n) => n.closest(".diagram").classList.add("failed"));
    }
    nodes.forEach(fitDiagram);
  }
  busy = false;
}
// A wide diagram squeezed into a phone screen can't be read, so keep it at 60% or more and let it scroll.
function fitDiagram(node) {
  const svg = node.querySelector("svg");
  if (!svg) return;
  node.closest(".diagram").classList.add("drawn");
  const width = svg.viewBox.baseVal.width;
  if (width) svg.style.minWidth = `${Math.round(Math.min(width * 0.6, 1200))}px`;
  takeAim();
}
const near = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { near.unobserve(e.target); waiting.add(e.target); }
  drawSome();
}, { rootMargin: "800px 0px" });
function watchDiagrams() {
  near.disconnect();
  content.querySelectorAll("pre.mermaid").forEach((n) => near.observe(n));
}

content.addEventListener("click", (e) => {
  const box = e.target.closest(".diagram");
  if (!box) return;
  if (box.classList.contains("failed")) {
    box.classList.remove("failed");
    waiting.add(box.querySelector("pre.mermaid"));
    drawSome();
    return;
  }
  const svg = box.querySelector("svg");
  const touch = window.matchMedia("(pointer: coarse)").matches;
  if (svg && (e.target.closest("button.zoom") || touch || e.detail === 2)) openViewer(svg);
});

/* ---------- full-screen viewer: pinch, wheel and buttons zoom, one finger or the mouse drags ---------- */

const viewer = document.getElementById("viewer");
const stage = viewer.querySelector(".stage");
let view = null; // { svg, x, y, w, h: the diagram's own box; k: scale; tx, ty: shift }
let pushed = false;

function paint() {
  if (!view || view.frame) return;
  view.frame = requestAnimationFrame(() => {
    if (!view) return;
    view.frame = 0;
    const { svg, k, tx, ty } = view;
    svg.setAttribute("viewBox", `${-tx / k} ${-ty / k} ${stage.clientWidth / k} ${stage.clientHeight / k}`);
  });
}
function fit() {
  if (!view) return;
  const w = stage.clientWidth, h = stage.clientHeight;
  view.fit = Math.min(w / view.w, h / view.h) * 0.94;
  view.k = Math.min(view.fit, 2);
  view.tx = (w - view.w * view.k) / 2 - view.x * view.k;
  view.ty = (h - view.h * view.k) / 2 - view.y * view.k;
  paint();
}
function zoomAt(px, py, factor) {
  if (!view) return;
  const k = Math.max(view.fit * 0.5, Math.min(Math.max(view.fit, 1) * 12, view.k * factor));
  view.tx = px - (px - view.tx) * k / view.k;
  view.ty = py - (py - view.ty) * k / view.k;
  view.k = k;
  paint();
}
function openViewer(svg) {
  const box = svg.viewBox.baseVal;
  const copy = svg.cloneNode(true);
  copy.removeAttribute("style");
  copy.setAttribute("width", "100%");
  copy.setAttribute("height", "100%");
  view = { svg: copy, x: box.x, y: box.y, w: box.width || 1, h: box.height || 1 };
  stage.replaceChildren(copy);
  viewer.classList.add("show");
  fit();
  // The phone's Back button closes the diagram instead of leaving the problem.
  try { history.pushState({ diagram: true }, ""); pushed = true; } catch { pushed = false; }
  viewer.querySelector("[data-act=close]").focus({ preventScroll: true });
}
function closeViewer() {
  if (!view) return;
  view = null;
  fingers.clear();
  viewer.classList.remove("show");
  stage.replaceChildren();
}
function dismiss() {
  closeViewer();
  if (pushed) { pushed = false; history.back(); }
}
window.addEventListener("popstate", () => { pushed = false; closeViewer(); });

const fingers = new Map();
const spot = (e) => { const r = stage.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
const middle = () => {
  const [a, b] = [...fingers.values()];
  return b ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) } : { x: a.x, y: a.y, d: 0 };
};
stage.addEventListener("pointerdown", (e) => {
  if (fingers.size >= 2) return;
  fingers.set(e.pointerId, spot(e));
  stage.setPointerCapture(e.pointerId);
});
stage.addEventListener("pointermove", (e) => {
  if (!view || !fingers.has(e.pointerId)) return;
  const before = middle();
  fingers.set(e.pointerId, spot(e));
  const after = middle();
  view.tx += after.x - before.x;
  view.ty += after.y - before.y;
  if (before.d > 0 && after.d > 0) zoomAt(after.x, after.y, after.d / before.d);
  paint();
});
for (const type of ["pointerup", "pointercancel"]) stage.addEventListener(type, (e) => fingers.delete(e.pointerId));
stage.addEventListener("wheel", (e) => {
  e.preventDefault();
  const p = spot(e);
  zoomAt(p.x, p.y, Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.002)));
}, { passive: false });
// Without this the browser may treat a quick drag as a fling and swallow the next tap, such as Close.
stage.addEventListener("touchmove", (e) => e.preventDefault(), { passive: false });
stage.addEventListener("dblclick", (e) => { const p = spot(e); zoomAt(p.x, p.y, 2); });
viewer.querySelector(".bar").addEventListener("click", (e) => {
  const act = e.target.dataset.act;
  if (act === "close") dismiss();
  else if (act === "reset") fit();
  else if (act) zoomAt(stage.clientWidth / 2, stage.clientHeight / 2, act === "in" ? 1.5 : 1 / 1.5);
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && view) dismiss(); });
window.addEventListener("resize", fit);

readLocal("place");
readLocal("marks");
window.bookMenu.start(problems, (id) => has("read", id));
window.addEventListener("hashchange", show);
show();
connect().catch((err) => console.error(err));
})();
"""

BOOK_CSS = r""":root { --bg: #ffffff; --fg: #1f2328; --muted: #59636e; --line: #d1d9e0; --panel: #f6f8fa; --accent: #0969da; --done: #1a7f37; --star: #9a6700; --bar: 48px; color-scheme: light; }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme=light]) { --bg: #0d1117; --fg: #e6edf3; --muted: #9198a1; --line: #30363d; --panel: #161b22; --accent: #4493f8; --done: #3fb950; --star: #d29922; color-scheme: dark; }
}
:root[data-theme=dark] { --bg: #0d1117; --fg: #e6edf3; --muted: #9198a1; --line: #30363d; --panel: #161b22; --accent: #4493f8; --done: #3fb950; --star: #d29922; color-scheme: dark; }
* { box-sizing: border-box; }
[hidden] { display: none !important; }
html { scroll-padding-top: calc(var(--bar) + 8px); -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }
body { margin: 0; font: 16px/1.65 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color: var(--fg); background: var(--bg); }
button { font: inherit; color: var(--fg); cursor: pointer; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

/* menu */
#nav { position: fixed; top: 0; left: 0; bottom: 0; width: 300px; overflow-y: auto; overscroll-behavior: contain; padding: 16px; border-right: 1px solid var(--line); background: var(--panel); font-size: 14px; z-index: 5; }
#nav .top { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
#nav .home { flex: 1; font-weight: 600; }
#nav button.close { display: none; }
#nav ul { list-style: none; padding: 0; margin: 0; }
#nav .chapters > li { position: relative; }
#nav a.ch { padding-right: 36px; }
#nav .chapters ul { padding-left: 14px; margin: 2px 0 8px; display: none; }
#nav li.open > ul { display: block; }
#nav li.current > a.ch { font-weight: 600; color: var(--accent); }
#nav a { color: var(--fg); text-decoration: none; display: block; padding: 3px 0; overflow-wrap: anywhere; }
#nav a:hover { color: var(--accent); }
#nav a[aria-current] { color: var(--accent); font-weight: 600; }
#nav a.read::after { content: " ✓"; color: var(--done); }
#nav .saved a { padding: 8px 10px; margin-bottom: 8px; border: 1px solid var(--line); border-radius: 6px; background: var(--bg); }
#nav .more { color: var(--muted); padding: 6px 0; }
#nav button.toggle { position: absolute; top: 2px; right: 0; width: 26px; height: 26px; border: 1px solid var(--line); border-radius: 4px; background: var(--bg); line-height: 1; padding: 0; }
#nav input { width: 100%; padding: 8px 10px; margin-bottom: 12px; border: 1px solid var(--line); border-radius: 6px; background: var(--bg); color: var(--fg); font: inherit; font-size: 16px; }
#shade { display: none; }

/* page */
#page { margin-left: 300px; }
#bar { position: sticky; top: 0; z-index: 3; height: var(--bar); display: flex; align-items: center; gap: 4px; padding: 0 48px; max-width: 1000px; background: var(--bg); border-bottom: 1px solid var(--line); }
#bar a, #bar button { text-decoration: none; color: var(--fg); }
#where { flex: 1; min-width: 0; line-height: var(--bar); font-size: 14px; color: var(--muted) !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
#bar .step { flex: none; width: 48px; height: 44px; display: grid; place-items: center; font-size: 28px; line-height: 1; border-radius: 6px; }
#bar .step:hover { background: var(--panel); }
#bar button.step { border: 0; background: none; font-size: 22px; }
#star[aria-pressed=true] { color: var(--star) !important; }
#menu-open { display: none; }
main { padding: 24px 48px; max-width: 1000px; min-height: 60vh; overflow-wrap: break-word; }
main a, #pager a { color: var(--accent); }
h1 { font-size: 1.9rem; line-height: 1.25; margin: 8px 0 16px; }
h2 { font-size: 1.4rem; line-height: 1.3; margin: 36px 0 12px; }
h3 { font-size: 1.15rem; line-height: 1.35; margin: 28px 0 8px; }
hr { border: 0; border-top: 1px solid var(--line); margin: 32px 0; }
code { background: var(--panel); padding: 1px 5px; border-radius: 4px; font-size: 90%; overflow-wrap: anywhere; }
pre { background: var(--panel); padding: 12px 16px; border-radius: 6px; overflow-x: auto; }
pre code { background: none; padding: 0; overflow-wrap: normal; }
.scroll { overflow-x: auto; margin: 12px 0; }
table { border-collapse: collapse; }
th, td { border: 1px solid var(--line); padding: 6px 10px; text-align: left; }
.scroll code { overflow-wrap: normal; }
blockquote { margin: 0; padding: 0 16px; color: var(--muted); border-left: 4px solid var(--line); }
.problem { color: var(--muted); }
.problem button { min-height: 44px; padding: 0 16px; border: 1px solid var(--line); border-radius: 6px; background: var(--panel); }
.list { list-style: none; padding: 0; margin: 0; border-top: 1px solid var(--line); }
.list li { border-bottom: 1px solid var(--line); content-visibility: auto; contain-intrinsic-size: auto 62px; }
.list a { display: block; padding: 9px 8px; text-decoration: none; line-height: 1.4; }
.list a:hover, .list a.seen { background: var(--panel); }
.list b { font-weight: 600; display: block; }
#jump { display: block; margin: 12px 48px 0; max-width: 904px; padding: 10px 14px; border: 1px solid var(--accent); border-radius: 8px; background: var(--panel); color: var(--accent); text-decoration: none; }
.list i { font-style: normal; color: var(--done); white-space: pre; }
.end { margin-top: 32px; }
.end button[aria-pressed=true] { color: var(--done); }
#resume { display: grid; gap: 8px; margin-bottom: 16px; }
#resume:empty { display: none; }
#resume a { display: block; padding: 12px 14px; border: 1px solid var(--line); border-radius: 8px; text-decoration: none; line-height: 1.4; }
#resume a.go { border-color: var(--accent); background: var(--panel); }
#resume b { display: block; color: var(--fg); }
#resume small { color: var(--muted); font-size: 14px; }
.list small { color: var(--muted); font-size: 14px; }
#pager { max-width: 1000px; padding: 16px 48px 64px; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
#pager a { border: 1px solid var(--line); border-radius: 8px; padding: 10px 14px; text-decoration: none; line-height: 1.35; min-width: 0; overflow-wrap: anywhere; }
#pager a:hover { background: var(--panel); }
#pager .next { text-align: right; grid-column: 2; }
#pager small { display: block; color: var(--muted); font-size: 13px; }

/* diagrams */
.diagram { position: relative; border: 1px solid var(--line); border-radius: 8px; margin: 16px 0; background: var(--bg); min-height: 120px; }
.diagram .draw { overflow-x: auto; padding: 48px 12px 12px; }
.diagram pre.mermaid { margin: 0; padding: 0; background: none; overflow: visible; }
.diagram:not(.drawn) pre.mermaid { font-size: 0; }
.diagram:not(.drawn) .draw::after { content: "Đang vẽ sơ đồ..."; color: var(--muted); font-size: 14px; }
.diagram.failed { cursor: pointer; }
.diagram.failed .draw::after { content: "Không tải được thư viện vẽ sơ đồ. Kiểm tra mạng rồi chạm vào đây để thử lại."; }
.diagram:not(.drawn) button.zoom { display: none; }
.diagram svg { max-width: 100%; height: auto; display: block; margin: 0 auto; }
.diagram button.zoom { position: absolute; top: 6px; right: 6px; z-index: 1; border: 1px solid var(--line); background: var(--panel); border-radius: 6px; padding: 4px 10px; min-height: 36px; font-size: 13px; }
#viewer { position: fixed; inset: 0; background: var(--bg); display: none; z-index: 10; }
#viewer.show { display: block; }
#viewer .stage { position: absolute; inset: 52px 0 40px 0; touch-action: none; cursor: grab; user-select: none; -webkit-user-select: none; }
#viewer .stage svg { display: block; width: 100%; height: 100%; }
#viewer .bar { position: absolute; top: 0; left: 0; right: 0; height: 52px; display: flex; gap: 8px; align-items: center; padding: 0 8px; border-bottom: 1px solid var(--line); background: var(--panel); }
#viewer .bar button { flex: none; min-width: 44px; height: 44px; border: 1px solid var(--line); background: var(--bg); border-radius: 6px; padding: 0 12px; }
#viewer .bar [data-act=close] { margin-left: auto; }
#viewer > p { position: absolute; left: 0; right: 0; bottom: 0; margin: 0; padding: 8px 16px 12px; color: var(--muted); font-size: 13px; text-align: center; pointer-events: none; }
#viewer .touch { display: none; }
@media (pointer: coarse) { #viewer .touch { display: block; } #viewer .mouse { display: none; } }

@media (max-width: 800px) {
  #nav { width: min(340px, 88vw); font-size: 16px; padding: 8px 16px 32px; visibility: hidden; transform: translateX(-100%); transition: transform .18s, visibility .18s; }
  .menu-open #nav { visibility: visible; transform: none; }
  #nav button.close { display: block; width: 44px; height: 44px; border: 0; background: none; font-size: 18px; }
  #nav a { padding: 10px 0; line-height: 1.4; }
  #nav a.ch { padding-right: 52px; }
  #nav button.toggle { top: 0; width: 44px; height: 44px; font-size: 20px; }
  #shade { position: fixed; inset: 0; background: rgba(0, 0, 0, .45); z-index: 4; }
  .menu-open #shade { display: block; }
  .menu-open { overflow: hidden; }
  #page { margin-left: 0; }
  #bar { padding: 0 4px; }
  #menu-open { display: block; flex: none; width: 48px; height: 44px; border: 0; background: none; font-size: 22px; line-height: 1; }
  main { padding: 16px; }
  #jump { margin: 12px 16px 0; }
  main ul, main ol:not(.list) { padding-left: 24px; }
  h1 { font-size: 1.5rem; }
  h2 { font-size: 1.25rem; }
  #pager { padding: 8px 16px 48px; }
}
@media (prefers-reduced-motion: reduce) { #nav { transition: none; } }
"""


if __name__ == "__main__":
    sys.exit(main())
