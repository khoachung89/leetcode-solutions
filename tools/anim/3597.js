const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3597, Partition String. The current piece only grows by one letter at a time, so \"seen before?\" is one step down a letter tree. A missing child means the piece is new: add it, cut, and return to the root. Viewers play, pause, step or scrub, switch language, change speed and try random strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aabacbabbac"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abbccccd"] },
    ex1: { name: ["Một chữ lặp lại", "One repeated letter"], input: ["aaaa"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 11), () => "aab bc"[r(0, 5)].trim() || "a").join("")];
  },
  code: [
    ["cây chỉ có gốc,   nút = gốc,   đoạn = rỗng", "tree with only a root,   node = root,   piece = empty"],
    ["với mỗi chữ c:", "for each letter c:"],
    ["    thêm c vào đoạn", "    add c to the piece"],
    ["    nếu nút có nhánh c:   nút = nhánh đó      (đoạn đã gặp)", "    if node has a branch c:   node = that branch      (seen before)"],
    ["    ngược lại:   tạo nhánh c,   xuất đoạn,   nút = gốc,   đoạn = rỗng", "    otherwise:   create branch c,   output the piece,   node = root,   piece = empty"],
    ["return các đoạn      (phần dư đã gặp thì bỏ)", "return the pieces      (a repeated leftover is dropped)"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, N = [{ p: -1, c: "" }], ch = [new Map()], T = [], out = []; let u = 0, b = 0; for (let i = 0; i < n; i++) { const c = s[i], v = ch[u].get(c); if (v !== undefined) { u = v; if (T.length < 24) T.push({ i, c, b, u, nw: false, k: N.length, o: out.length }); } else { ch[u].set(c, N.length); N.push({ p: u, c }); ch.push(new Map()); out.push(s.slice(b, i + 1)); if (T.length < 24) T.push({ i, c, b, u: N.length - 1, nw: true, k: N.length, o: out.length }); b = i + 1; u = 0; } } const answer = out, sg = []; { let a = 0; out.forEach((w) => { sg.push([a, a + w.length]); a += w.length; }); } const lf = s.slice(b), l5 = out.slice(0, 8).join(", ") + (out.length > 8 ? ", …" : "");
    push(0, ["Cắt chuỗi thành các đoạn khác nhau", "Cut the string into distinct pieces"], ["Kéo dài đoạn từng chữ. Khi nó <b>chưa từng có</b> trước đó thì cắt.", "Grow the piece letter by letter. Cut as soon as it <b>has not appeared before</b>."], { i: n, o: 0 });
    push(0, [`Được ${num(answer.length)} đoạn`, `${numE(answer.length)} piece${es(answer.length)}`], [`<b>${l5}</b>.${lf ? ` Phần dư "${lf.slice(0, 10)}" đã có rồi, bỏ.` : ""}`, `<b>${l5}</b>.${lf ? ` The leftover "${lf.slice(0, 10)}" is a repeat and is dropped.` : ""}`], { i: n, o: answer.length, fin: true });
    push(1, ["Dùng một tập các đoạn đã cắt?", "Keep a set of the pieces?"], ["Đúng, nhưng mỗi lần thêm một chữ lại phải băm <b>cả đoạn</b> từ đầu.", "Correct, but every added letter means hashing <b>the whole piece</b> again."], { i: n, o: 0 });
    push(1, ["Phần dư ở cuối thì sao?", "What about the leftover?"], ["Nếu nó trùng một đoạn cũ thì <b>không được xuất ra</b>.", "If it repeats an earlier piece it is <b>not output</b>."], { i: n, o: answer.length, fin: true });
    push(2, ["Lưu các đoạn vào một cây chữ", "Store the pieces in a letter tree"], ["Mỗi đường đi từ gốc xuống là một đoạn đã có. Thêm một chữ chỉ là <b>bước xuống một nhánh</b>.", "Each path from the root is a known piece. Adding a letter is just <b>one step down</b>."], { i: -1, o: 0, k: 1, u: 0, lines: [0] });
    T.slice(0, 18).forEach((t) => { const w = s.slice(t.b, t.i + 1); push(2, t.nw ? [`"${w}" chưa có: cắt`, `"${w}" is new: cut`] : [`"${w}" đã có: đi tiếp`, `"${w}" is known: go on`], t.nw ? [`Không có nhánh <b>${t.c}</b>, tạo mới rồi quay về gốc.`, `There is no branch <b>${t.c}</b>, so create it and return to the root.`] : [`Có nhánh <b>${t.c}</b>, bước xuống.`, `Branch <b>${t.c}</b> exists, step down.`], { i: t.i, b: t.b, nw: t.nw, u: t.u, k: t.k, o: t.o, lines: t.nw ? [1, 2, 4] : [1, 2, 3] }); });
    end([`<b>${l5}</b>.`, `<b>${l5}</b>.`], ["Mỗi chữ một bước trên cây: <b>O(n)</b>.", "One tree step per letter: <b>O(n)</b>."], ["Chuỗi lớn dần từng chữ và hỏi đã gặp chưa? Dùng <b>cây chữ (trie)</b>.", "A string growing letter by letter, asking if seen? Use a <b>trie</b>."], { i: n, o: answer.length, fin: true, k: N.length, lines: [5] });
    return { answer, steps, s, n, N, sg };
  },

  draw(st, g, { s, n, N, sg, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const co = ["g0", "g1", "g2", "g3", "g4"], of = (i) => sg.findIndex(([a, b], q) => q < st.o && i >= a && i < b); const w = n <= 12 ? n : 12; for (let i = 0; i < Math.min(n, 36); i += w) { const q = cells("s" + i, [...s.slice(i, i + w)], (v, j) => { const x = i + j, k = of(x); return st.b != null && !st.nw && x >= st.b && x <= st.i ? "soft!" : k >= 0 ? co[k % 5] + (st.nw && k === st.o - 1 ? "!" : "") : st.fin ? "-~" : ""; }, { max: 40, h: 36, size: 18, idx: false }); y -= 2; }
    if (st.k && N.length <= 16) { y += 6; const way = new Set(); for (let v = st.u; v != null && v >= 0; v = N[v].p) way.add(v); const lf = N.filter((_, i) => !N.some((q) => q.p === i)).length; tree("t", N.map((q) => q.p), (i) => (i >= st.k ? "-" : way.has(i) && st.b != null ? (st.nw && i === st.u ? "g2!" : "g1!") : i ? "g0" : ""), { t: (i) => (i >= st.k ? "" : i ? N[i].c : "●"), r: 14, gap: 54, dy: 42, size: 15, e: (i) => (i >= st.k ? "-" : way.has(i) && st.b != null ? "g1!" : "") }); note("tn", ["mỗi đường từ gốc là một đoạn đã có", "each path from the root is a known piece"], { size: 13 }); }
    if (st.o && !st.done) { chips("z", answer.slice(0, Math.min(st.o, 14)), (_, i) => co[i % 5] + (st.nw && i === st.o - 1 ? "!" : ""), { size: 14, h: 26 }); } if (st.done) ans([`${answer.length} đoạn`, `${answer.length} piece${answer.length === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
