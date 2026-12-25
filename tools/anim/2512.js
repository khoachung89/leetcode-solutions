const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2512, Reward Top K Students. One table turns each word into points: +3 for praise, −1 for criticism, 0 otherwise. Add up each report, then sort by score, with the smaller id first on a tie. Viewers play, pause, step or scrub, switch language, change speed and try random reports made of short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["smart", "kind", "neat"], ["late", "loud"], ["smart but late", "kind and neat", "loud and loud", "neat not late"], [8, 5, 2, 3], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["smart", "brilliant", "studious"], ["not"], ["this student is not studious", "the student is smart"], [1, 2], 2] },
    ex1: { name: ["Bằng điểm thì xét mã số", "Ties go to the smaller id"], input: [["a"], ["b"], ["c", "d", "e"], [30, 10, 20], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = ["kind", "neat", "late", "loud", "and", "so"], n = r(2, 5), ids = []; while (ids.length < n) { const v = r(1, 20); if (!ids.includes(v)) ids.push(v); } return [["kind", "neat"], ["late", "loud"], arr(n, () => arr(r(1, 4), () => w[r(0, 5)]).join(" ")), ids, r(1, n)];
  },
  code: [
    ["bảng = rỗng;     mỗi từ khen → +3,     mỗi từ chê → −1", "table = empty;     each praise word → +3,     each criticism word → −1"],
    ["với mỗi bản nhận xét:", "for each report:"],
    ["    điểm = tổng bảng[từ],   từ lạ tính 0", "    score = sum of table[word],   unknown words give 0"],
    ["sắp xếp:   điểm giảm dần,     bằng điểm thì mã số tăng dần", "sort:   score descending,     ties by id ascending"],
    ["trả về k mã số đầu", "return the first k ids"],
  ],

  record([P, N, R, D, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = new Map(); P.forEach((w) => M.set(w, 3)); N.forEach((w) => M.set(w, -1)); const n = R.length, rows = R.map((t, i) => { const ws = t.split(" ").filter(Boolean), v = ws.map((w) => M.get(w) || 0); return { i, id: D[i], ws, v, s: v.reduce((a, b) => a + b, 0) }; }), ord = [...rows].sort((a, b) => b.s - a.s || a.id - b.id), answer = ord.slice(0, k).map((r0) => r0.id), sm = n <= 6 && R.every((t) => t.length <= 32), f = (v) => (v < 0 ? "−" + -v : String(v)), tie = ord.findIndex((r0, i) => i && ord[i - 1].s === r0.s);
    push(0, [`Chọn ${num(k)} học sinh đứng đầu`, `Pick the top ${numE(k)} student${es(k)}`], ["Trong bản nhận xét, mỗi từ khen <b>+3</b>, mỗi từ chê <b>−1</b>, từ khác không tính.", "In a report each praise word gives <b>+3</b>, each criticism word <b>−1</b>, others nothing."], { u: -1 });
    push(0, [`Kết quả: ${answer.slice(0, 5).map(num).join(", ")}${answer.length > 5 ? ", …" : ""}`, `Result: ${answer.slice(0, 5).map(numE).join(", ")}${answer.length > 5 ? ", …" : ""}`], ["Bằng điểm thì <b>mã số nhỏ hơn</b> đứng trước.", "On a tie the <b>smaller id</b> goes first."], { u: n, top: true });
    push(1, ["Dò từng từ trong hai danh sách?", "Look each word up in both lists?"], ["Mỗi danh sách có thể dài 10.000 từ. Mỗi từ mà dò <b>cả danh sách</b> thì rất chậm.", "Each list may hold 10,000 words. Scanning <b>whole lists</b> for every word is very slow."], { u: -1 });
    push(2, ["Gộp thành một bảng tra điểm", "One table from word to points"], ["Không từ nào vừa khen vừa chê, nên <b>một bảng</b> là đủ. Tra mỗi từ mất O(1).", "No word is both, so <b>one table</b> will do. Each lookup is O(1)."], { u: -1, tb: true, lines: [0] });
    if (sm) rows.forEach((r0) => { const nz = r0.v.filter((v) => v); push(2, [`Học sinh ${num(r0.id)}: ${f(r0.s)} điểm`, `Student ${numE(r0.id)}: ${f(r0.s)} point${Math.abs(r0.s) === 1 ? "" : "s"}`], nz.length ? [`${nz.map((v, i) => (v < 0 ? (i ? " − 1" : "−1") : (i ? " + 3" : "3"))).join("")} = <b>${f(r0.s)}</b>.`, `${nz.map((v, i) => (v < 0 ? (i ? " − 1" : "−1") : (i ? " + 3" : "3"))).join("")} = <b>${f(r0.s)}</b>.`] : ["Không có từ khen hay chê nào.", "No praise and no criticism here."], { u: r0.i, cur: r0.i, lines: [1, 2] }); }); else push(2, ["Cộng điểm từng bản nhận xét", "Score every report"], ["Tra từng từ rồi cộng lại.", "Look up each word and add."], { u: -1, lines: [1, 2] });
    push(2, ["Sắp xếp theo điểm", "Sort by score"], tie > 0 ? [`Học sinh ${num(ord[tie - 1].id)} và ${num(ord[tie].id)} bằng điểm: <b>mã nhỏ hơn đứng trước</b>.`, `Students ${numE(ord[tie - 1].id)} and ${numE(ord[tie].id)} tie: <b>smaller id first</b>.`] : ["Điểm cao đứng trên.", "Higher scores go on top."], { u: n, ord: true, lines: [3] });
    end([`Lấy ${num(k)} người đầu: <b>${answer.slice(0, 8).map(num).join(", ")}${answer.length > 8 ? ", …" : ""}</b>.`, `Take the first ${numE(k)}: <b>${answer.slice(0, 8).map(numE).join(", ")}${answer.length > 8 ? ", …" : ""}</b>.`], ["Đọc hết các từ rồi sắp xếp: <b>O(L + n log n)</b>.", "Read every word, then sort: <b>O(L + n log n)</b>."], ["Hỏi đi hỏi lại \"từ này là gì?\" thì dùng <b>bảng băm</b>.", "Asking \"what is this word?\" again and again calls for a <b>hash table</b>."], { u: n, ord: true, top: true, lines: [4] });
    return { answer, steps, P0: P.slice(0, 4), N0: N.slice(0, 4), rows: sm ? rows : [], pos: ord.map((_, i) => ord.findIndex((q) => q.i === i)), k, sm, answer };
  },

  draw(st, g, { P0, N0, rows, pos, k, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều chữ để vẽ)", "(too many words to draw)"]); else { const n = rows.length, long = Math.max(...rows.map((q) => q.ws.join(" ").length)), nw = Math.max(...rows.map((q) => q.ws.length)), sw = Math.max(22, Math.max(...rows.map((q) => String(q.id).length)) * 7 + 8), avail = W - sw - 40, fs = Math.max(11, Math.min(14, (avail - nw * 9) / (long * 0.56))), h = 30, t0 = y + 18; if (st.tb) { chips("tb", [...P0.map((w) => `${w}: +3`), ...N0.map((w) => `${w}: −1`)], (_, i) => (i < P0.length ? "g2" : "red"), { size: 12.5, h: 25 }); } const y0 = st.tb ? y + 4 : t0 - 14; g.text("hi", sw / 2, y0 + 4, ["mã", "id"], { size: 12, c: "soft" }); g.text("hs", W - 18, y0 + 4, ["điểm", "score"], { size: 12, c: "soft" }); rows.forEach((q, i) => { const p = st.ord || st.top ? pos[i] : i, cy = y0 + 28 + p * h, on = st.u >= i, sel = st.top && p < k; if (sel || st.cur === i) g.box("bg" + i, W / 2, cy, W - 4, h - 3, { c: sel ? "g2" : "g1", fill: "none", r: 7, layer: 0, on: true }); g.text("id" + i, sw / 2 + 1, cy, String(q.id), { size: 14, bold: true, c: sel ? "g2" : "ink" }); let x = sw + 4; q.ws.forEach((w, j) => { const bw = w.length * fs * 0.56 + 8, v = q.v[j], show = on || st.tb; g.box(`w${i}_${j}`, x + bw / 2, cy, bw, 21, { t: w, size: fs, r: 5, c: show && v ? (v > 0 ? "g2" : "red") : "soft", fill: show && v ? "tint" : "pane" }); x += bw + 2; }); g.text("s" + i, W - 18, cy, on ? (q.s < 0 ? "−" + -q.s : String(q.s)) : "?", { size: 15, bold: true, c: on ? (st.cur === i ? "g1" : "ink") : "soft" }); }); y = y0 + 28 + n * h - 6; }
    if (st.done) ans(answer.length <= 8 ? answer.join(", ") : `${answer.slice(0, 6).join(", ")}, …`);
    g.text("floor", 0, y, "");
  },
};
