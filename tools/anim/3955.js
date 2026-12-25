const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3955, Valid Binary Strings With Cost Limit. The search tree grows one character at a time and a branch is only opened when it can still end well, so every leaf of the tree is an answer. Viewers play, pause, step or scrub, switch language, change speed and try random n and k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, 1] },
    ex1: { name: ["Không tốn đồng nào", "Zero budget"], input: [2, 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 4); return [n, r(0, n * (n - 1) / 2)];
  },
  code: [
    ["dựng(i, phí, trước_là_1):", "build(i, cost, prev_is_1):"],
    ["    nếu i = n:   ghi lại xâu, quay lui", "    if i = n:   record the string, go back"],
    ["    viết 0:   dựng(i + 1, phí, sai)", "    write 0:   build(i + 1, cost, false)"],
    ["    nếu không trước_là_1 và phí + i ≤ k:", "    if not prev_is_1 and cost + i ≤ k:"],
    ["        viết 1:   dựng(i + 1, phí + i, đúng)", "        write 1:   build(i + 1, cost + i, true)"],
    ["dựng(0, 0, sai)", "build(0, 0, false)"],
  ],

  record([n, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const answer = [], N = [{ s: "", c: 0, p: -1 }], cuts = [], leaf = []; const go = (u) => { const { s, c } = N[u], i = s.length; if (i === n) { answer.push(s); leaf.push({ u, cuts: cuts.splice(0) }); return; } N.push({ s: s + "0", c, p: u }); go(N.length - 1); if (s.at(-1) === "1") cuts.push({ s: s + "1", why: 0 }); else if (c + i > k) cuts.push({ s: s + "1", why: 1, c: c + i }); else { N.push({ s: s + "1", c: c + i, p: u }); go(N.length - 1); } }; go(0);
    const cost = (s) => [...s].reduce((t, x, i) => t + (x === "1" ? i : 0), 0), m = answer.length, last = cuts.splice(0), up = (u) => { const L = []; for (; u >= 0; u = N[u].p) L.push(u); return L; }, bad = Array.from({ length: Math.min(2 ** n, 4096) }, (_, v) => v.toString(2).padStart(n, "0")).find((s) => !s.includes("11") && cost(s) > k), two = Array(n).fill(0).map((_, i) => (i < 2 ? 1 : 0)).join("");
    push(0, ["Xâu 0 và 1, mỗi số 1 tốn bằng chỉ số", "Strings of 0 and 1, a 1 costs its index"], [`Dài <b>${n}</b>, không có hai số 1 đứng cạnh nhau, và tổng chỉ số của các số 1 <b>không quá ${k}</b>.`, `Length <b>${n}</b>, no two 1s side by side, and the indexes of the 1s add up to <b>at most ${k}</b>.`], { idx: true });
    push(0, ["Liệt kê mọi xâu hợp lệ", "List every valid string"], [`Có <b>${m}</b> xâu${m < 9 ? `: ${answer.join(", ")}` : ""}.`, `There ${m === 1 ? "is" : "are"} <b>${m}</b>${m < 9 ? `: ${answer.join(", ")}` : ""}.`], { idx: true, up: m });
    push(1, ["Sinh hết rồi lọc?", "Generate all, then filter?"], [`Có 2^${n} = ${num(2 ** n)} xâu mà chỉ ${m} xâu dùng được. Phần lớn công sức <b>đổ vào xâu hỏng</b>.`, `There are 2^${n} = ${numE(2 ** n)} strings and only ${m} survive. Most work <b>goes into broken ones</b>.`], { idx: true });
    push(1, ["Đợi viết xong mới kiểm tra?", "Check only at the end?"], [bad ? `Chẳng hạn ${bad} tốn ${cost(bad)} > ${k}. Chi phí chỉ tăng, nên đã vượt giữa chừng thì <b>dừng ngay</b>.` : "Hai số 1 cạnh nhau thì viết tiếp cũng vô ích, nên <b>dừng ngay</b> khi phạm luật.", bad ? `For example ${bad} costs ${cost(bad)} > ${k}. The cost only grows, so once over the limit, <b>stop at once</b>.` : "Two 1s side by side can never be mended, so <b>stop at once</b> when a rule breaks."], { idx: true });
    push(2, ["Dựng xâu từng chữ số", "Build one digit at a time"], ["Mỗi nút là một đoạn đầu. Rẽ trái viết 0, luôn được. Rẽ phải viết 1, <b>chỉ khi còn hợp lệ</b>.", "Each node is a beginning. Left writes 0, always fine. Right writes 1, <b>only when still valid</b>."], { u: 0, seen: 0, up: 0, lines: [0, 5] });
    leaf.slice(0, 9).forEach((l, i) => { const s = N[l.u].s, ct = l.cuts[0]; push(2, [`Được xâu ${s}`, `Found ${s}`], [`Chi phí <b>${cost(s)}</b>.${ct ? ` Trước đó đã cắt ${ct.s}: ${ct.why ? `tốn ${ct.c} > ${k}` : "hai số 1 cạnh nhau"}.` : ""}`, `Cost <b>${cost(s)}</b>.${ct ? ` Before it, ${ct.s} was cut: ${ct.why ? `cost ${ct.c} > ${k}` : "two 1s side by side"}.` : ""}`], { u: l.u, way: up(l.u), seen: l.u, up: i + 1, lines: ct ? [1, 2, 3] : s.at(-1) === "1" ? [1, 3, 4] : [1, 2] }); });
    end([`Có <b>${m}</b> xâu hợp lệ.`, `There ${m === 1 ? "is" : "are"} <b>${m}</b> valid string${es(m)}.`], ["Mọi lá đều là đáp án: với n = 12 nhiều nhất chỉ <b>377</b> xâu.", "Every leaf is an answer: for n = 12 there are at most <b>377</b>."], ["Quay lui: kiểm tra luật <b>ngay khi đặt</b> từng món, đừng đợi tới cuối.", "Backtracking: check the rules <b>as you place</b> each item, not at the end."], { seen: N.length, up: m, lines: [5] });
    return { answer, steps, n, k, N, m };
  },

  draw(st, g, { n, k, N, m, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (st.idx) { note("in", ["chỉ số, cũng là giá của số 1 ở đó", "index, also the price of a 1 there"], { size: 13 }); cells("i", Array.from({ length: n }, (_, i) => i), () => "g1", { idx: false, max: 50 }); }
    if (st.seen !== undefined && m < 10) { const rr = Math.min(15, (W - 10) / m / 2 - 2); tree("t", N.map((q) => q.p), (i) => (i > st.seen ? "-" : i === st.u && st.u ? "g2!" : st.way && st.way.includes(i) ? "g0!" : N[i].s.length === n ? "g2" : ""), { t: (i) => (i ? N[i].s.at(-1) : ""), r: rr, gap: 48, dy: 46, e: (i) => (i > st.seen ? "-" : st.way && st.way.includes(i) ? "g0!" : "") }); note("tn", ["đọc từ gốc xuống lá được một xâu", "read from the root down to a leaf"], { size: 13 }); if (st.u) chips("c", [[`chi phí ${N[st.u].c}, tối đa ${k}`, `cost ${N[st.u].c}, at most ${k}`]], () => "g1"); }
    if (st.up) chips("r", answer.slice(0, st.up), (v, i) => (i === st.up - 1 && st.u ? "g2!" : "g2"), { size: 14 });
    if (st.done) ans([`${m} xâu`, `${m} string${m === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
