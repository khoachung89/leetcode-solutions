const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2580, Count Ways to Group Overlapping Ranges. Ranges that touch must stay together, and that passes on from one to the next, so they form blocks. Sorted by start, a new block opens whenever a range begins after the farthest end so far (red line). Every block doubles the ways. Viewers play, pause, step or scrub, switch language, change speed and try random short lists of ranges.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[6, 8], [1, 4], [13, 16], [3, 5], [8, 11], [14, 15]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 3], [10, 20], [2, 5], [4, 8]]] },
    ex1: { name: ["Chạm nhau ở một điểm", "Touching at one point"], input: [[[1, 2], [2, 3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 7), () => { const a = r(0, 16); return [a, a + r(0, 5)]; })];
  },
  code: [
    ["sắp các đoạn theo điểm đầu", "sort the ranges by start"],
    ["cách = 1,     xa nhất = −1", "ways = 1,     reach = −1"],
    ["với mỗi đoạn [đ, c]:", "for each range [s, e]:"],
    ["    đ > xa nhất:   cách × 2          (mở một khối mới)", "    s > reach:   ways × 2          (a new block opens)"],
    ["    xa nhất = max(xa nhất,   c)", "    reach = max(reach,   e)"],
    ["trả về cách mod 10⁹ + 7", "return ways mod 10⁹ + 7"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [...A].sort((a, b) => a[0] - b[0] || a[1] - b[1]), n = S.length, sm = n <= 8 && S.every((q) => q[1] <= 40), T = [], B = []; let answer = 1, re = -1, bk = 0; S.forEach(([s, e], i) => { const nw = s > re, o = re; if (nw) { answer = answer * 2 % 1000000007; bk++; } re = Math.max(re, e); B.push(bk - 1); if (sm) T.push({ i, s, e, nw, o, re, ways: answer, bk }); });
    push(0, ["Chia các đoạn vào hai nhóm", "Put the ranges into two groups"], ["Hai đoạn có <b>điểm chung</b> phải ở cùng nhóm. Có bao nhiêu cách chia?", "Two ranges with <b>a common point</b> must be in the same group. How many ways are there?"], { raw: true });
    push(0, [`Có ${num(answer)} cách`, `${numE(answer)} ways`], ["Mỗi màu là một khối phải đi cùng nhau.", "Each colour is a block that must stay together."], { k: n });
    push(1, ["Thử mọi cách chia?", "Try every split?"], [`Có <b>2ⁿ</b> cách gán, lại phải xét từng cặp đoạn. Quá nhiều.`, `There are <b>2ⁿ</b> assignments, each checked pair by pair. Far too many.`], { raw: true });
    push(2, ["Chồng nhau thì dây chuyền", "Overlaps chain together"], ["A chạm B, B chạm C thì cả ba <b>cùng nhóm</b>. Mỗi khối như vậy được chọn nhóm 1 hoặc 2: <b>nhân đôi</b>.", "A touches B, B touches C: all three are <b>together</b>. Each block picks group 1 or 2: <b>times two</b>."], { k: 0, lines: [0, 1] });
    T.forEach((t) => push(2, t.nw ? [`[${t.s}, ${t.e}]: khối mới, ${t.ways} cách`, `[${t.s}, ${t.e}]: new block, ${t.ways} ways`] : [`[${t.s}, ${t.e}]: cùng khối`, `[${t.s}, ${t.e}]: same block`], t.nw ? (t.i ? [`Bắt đầu ở ${t.s}, sau điểm xa nhất ${t.o}: không chạm ai phía trước.`, `It starts at ${t.s}, past the farthest end ${t.o}: it touches nothing before.`] : ["Đoạn đầu tiên luôn mở khối.", "The first range always opens a block."]) : [`Bắt đầu ở ${t.s} ≤ ${t.o}, nên <b>chạm</b> khối đang có.`, `It starts at ${t.s} ≤ ${t.o}, so it <b>touches</b> the current block.`], { ...t, k: t.i + 1, cur: t.i, lines: t.nw ? [2, 3, 4] : [2, 4] })); if (!T.length) push(2, ["Quét từ trái sang phải", "Sweep from left to right"], [`Có <b>${num(bk)}</b> khối.`, `There ${bk === 1 ? "is" : "are"} <b>${numE(bk)}</b> block${es(bk)}.`], { lines: [2, 3, 4] });
    end([`${num(bk)} khối, nên có <b>${num(answer)}</b> cách.`, `${numE(bk)} block${es(bk)}, so <b>${numE(answer)}</b> ways.`], ["Sắp xếp rồi quét: <b>O(n log n)</b>.", "Sort, then sweep: <b>O(n log n)</b>."], ["Các đoạn chồng nhau? Sắp theo điểm đầu và nhớ <b>điểm cuối xa nhất</b>.", "Overlapping ranges? Sort by start and remember <b>the farthest end</b>."], { k: n, lines: [5] });
    return { answer, steps, A, S, B, n, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, S, B, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const spans = (k, list, f = () => "", o = {}) => { const lo = o.lo ?? Math.min(...list.map((s) => s[0])), hi = Math.max(lo + 1, o.hi ?? Math.max(...list.map((s) => s[1]))), pad = o.pad || 20, ww = Math.min(o.w || W - 2 * pad, o.most || 620), x0 = (W - ww) / 2, X = (v) => x0 + (v - lo) / (hi - lo) * ww, h = o.h || 28, top = y, Y = (i) => top + (i + .5) * h; list.forEach(([a, b, t], i) => { const w = Math.max(12, X(b) - X(a)); g.box(k + i, (X(a) + X(b)) / 2, Y(i), w, h - 6, { t: t ?? "", size: 13, bold: true, r: 5, ...look(f(i)) }); }); y = top + list.length * h + 4; const base = y; g.line(k + "ax", x0, base, x0 + ww, base, { c: "line" }); const step = Math.max(1, Math.ceil((hi - lo) / Math.floor(ww / 26))); if (o.ticks !== false) { for (let v = lo; v <= hi; v += step) g.text(k + "t" + v, X(v), base + 11, v, { size: 12.5 }); y = base + 26; } else y += 6; return { X, Y, top, base, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(too much data to draw)"]); else { const kd = ["g0", "g3", "g4", "g1", "g2", "ink", "red"], L = st.raw ? A : S, lo = S[0][0], hi = Math.max(...S.map((q) => q[1])), k = st.k || 0, C = spans("s", L.map((q) => [q[0], q[1], ""]), (i) => (st.raw ? "" : i < k ? kd[B[i] % 7] + (i === st.cur ? "!" : "") : "-"), { lo, hi, h: 27, pad: 26 }); if (st.cur != null && st.o >= 0) { g.line("re", C.X(st.o), C.top - 2, C.X(st.o), C.top + 27 * n + 3, { c: "red", w: 2, dash: true, layer: 0 }); } if (st.cur != null) chips("z", [[`${st.bk} khối`, `${st.bk} block${st.bk === 1 ? "" : "s"}`], [`${st.ways} cách`, `${st.ways} ways`], [`xa nhất: ${st.re}`, `reach: ${st.re}`]], (_, i) => ["", st.nw ? "g2!" : "g2", "red"][i], { size: 13 }); }
    if (st.done) ans([`${out} cách`, `${outE} ways`]);
    g.text("floor", 0, y, "");
  },
};
