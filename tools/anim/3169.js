const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3169, Count Days Without Meetings. Counting busy days is easy once meetings no longer overlap. Sort them by start, glue each one to the current block if it touches it, and subtract the lengths of the blocks. Viewers play, pause, step or scrub, switch language, change speed and try random a few meetings in a short calendar.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [14, [[8, 10], [2, 4], [9, 12], [3, 5], [10, 11]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [10, [[5, 7], [1, 3], [9, 10]]] },
    ex1: { name: ["Không còn ngày trống", "No free day"], input: [6, [[1, 6], [2, 3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const d = r(6, 14); return [d, arr(r(2, 5), () => { const a = r(1, d); return [a, Math.min(d, a + r(0, 4))]; })];
  },
  code: [
    ["sắp các cuộc họp theo ngày bắt đầu", "sort the meetings by start day"],
    ["bận = 0,     khối hiện tại = rỗng", "busy = 0,     current block = empty"],
    ["với mỗi cuộc họp [s, e]:", "for each meeting [s, e]:"],
    ["    s > cuối khối:   cộng độ dài khối vào bận,   khối mới = [s, e]", "    s > end of the block:   add its length to busy,   new block = [s, e]"],
    ["    nếu không:   cuối khối = max(cuối khối,   e)", "    otherwise:   end of the block = max(end,   e)"],
    ["cộng nốt khối cuối vào bận", "add the last block to busy"],
    ["trả về số ngày − bận", "return days − busy"],
  ],

  record([D, E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const Q = [...E].sort((a, b) => a[0] - b[0] || a[1] - b[1]), sm = D <= 15 && E.length <= 6, B = [], T = []; let busy = 0; for (let i = 0; i < Q.length; i++) { const [s, e] = Q[i], L = B[B.length - 1], nw = !L || s > L[1]; const od = L ? [...L] : null; if (nw) B.push([s, e]); else L[1] = Math.max(L[1], e); if (sm) T.push({ i, nw, od, B: B.map((w) => [...w]), in: !nw && e <= od[1] }); } for (const [a, b] of B) busy += b - a + 1; const answer = D - busy, SB = sm ? B.map((w) => [...w]) : [];
    push(0, [`${num(D)} ngày, ${num(E.length)} cuộc họp`, `${numE(D)} day${es(D)}, ${numE(E.length)} meeting${es(E.length)}`], ["Đếm số ngày <b>không có cuộc họp nào</b>. Các cuộc họp có thể chồng nhau.", "Count the days <b>without any meeting</b>. Meetings may overlap."], {});
    push(0, [`Có ${num(answer)} ngày trống`, `${numE(answer)} free day${es(answer)}`], ["Ngày trống được tô xanh lá.", "Free days are green."], { fr: true, B: SB });
    push(1, ["Tô từng ngày một?", "Color every single day?"], ["Có thể tới <b>một tỉ</b> ngày.", "There can be <b>a billion</b> days."], {});
    push(2, ["Đếm ngày bận dễ hơn", "Busy days are easier to count"], ["Chỉ cần các đoạn <b>không chồng nhau</b>. Sắp theo ngày bắt đầu rồi gộp lại.", "They only must <b>not overlap</b>. Sort by start and merge."], { so: true, B: [], lines: [0, 1] });
    T.forEach((t) => { const [s, e] = Q[t.i]; push(2, t.nw ? [`Họp ngày ${s} tới ${e}: mở khối mới`, `Meeting ${s} to ${e}: a new block`] : [`Họp ngày ${s} tới ${e}: gộp vào khối`, `Meeting ${s} to ${e}: join the block`], t.nw ? [t.od ? `Ngày ${s} đứng sau ngày ${t.od[1]}, <b>không chạm</b> khối cũ.` : "Đây là khối đầu tiên.", t.od ? `Day ${s} is after day ${t.od[1]}, so it <b>misses</b> the old block.` : "This is the first block."] : t.in ? ["Nó nằm gọn trong khối, <b>không đổi gì</b>.", "It lies inside the block, <b>nothing changes</b>."] : [`Ngày ${s} đã nằm trong khối. Khối <b>dài tới ngày ${e}</b>.`, `Day ${s} is already in the block, which now <b>reaches day ${e}</b>.`], { ...t, so: true, lines: [2, t.nw ? 3 : 4] }); }); if (!sm) push(2, ["Gộp các đoạn chồng nhau", "Merge the overlapping ranges"], ["Chỉ phụ thuộc số cuộc họp.", "It depends only on the number of meetings."], { lines: [2, 3, 4] });
    push(2, [`Tổng cộng ${num(busy)} ngày bận`, `${numE(busy)} busy day${es(busy)} in total`], sm ? [`Độ dài các khối: <b>${B.map(([a, b]) => b - a + 1).join(" + ")}</b>.`, `The block lengths: <b>${B.map(([a, b]) => b - a + 1).join(" + ")}</b>.`] : ["Cộng độ dài các khối.", "Add the block lengths."], { so: true, B: SB, sum: true, lines: [5] });
    end([`${num(D)} − ${num(busy)} = <b>${num(answer)}</b> ngày trống.`, `${numE(D)} − ${numE(busy)} = <b>${numE(answer)}</b> free day${es(answer)}.`], ["Chủ yếu là sắp xếp m cuộc họp: <b>O(m log m)</b>.", "Mostly sorting m meetings: <b>O(m log m)</b>."], ["Các đoạn chồng nhau? <b>Sắp theo điểm đầu rồi gộp</b>.", "Overlapping ranges? <b>Sort by start and merge</b>."], { so: true, fr: true, B: SB, lines: [6] });
    return { answer, steps, D, E, Q: sm ? Q.map((w) => [...w]) : [], sm, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { D, E, Q, sm, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lịch quá dài để vẽ)", "(calendar too long to draw)"]); else { const u = Math.min(34, (W - 6) / D), X = (d) => W / 2 + (d - (D + 1) / 2) * u, B = st.B || [], inB = (d) => B.some(([a, b]) => d >= a && d <= b), L = st.so ? Q : E, y0 = y + 14; for (let d = 1; d <= D; d++) g.box("d" + d, X(d), y0, u - 3, 26, { t: d, size: u < 24 ? 12 : 14, bold: true, r: 4, ...look(inB(d) ? "g1" : st.fr ? "g2!" : "") }); y = y0 + 22; L.forEach(([a, b], i) => { const id = E.findIndex((w, q) => w[0] === a && w[1] === b && !L.slice(0, i).some((z, k) => z[0] === a && z[1] === b && k >= q)), k = st.i == null ? (st.sum || st.done ? "g0-" : "g0") : i === st.i ? "g1!" : i < st.i ? "g0-" : "g0"; g.box("m" + i, (X(a) + X(b)) / 2, y + 9, (b - a + 1) * u - 4, 15, { t: "", r: 4, ...look(k) }); y += 20; }); y += 8; if (st.so && B.length) { note("bn", ["các khối đã gộp:", "merged blocks:"], { size: 13 }); B.forEach(([a, b], i) => g.box("k" + i, (X(a) + X(b)) / 2, y + 13, (b - a + 1) * u - 3, 24, { t: b - a + 1, size: 14, bold: true, r: 5, ...look("g1" + (st.i != null && i === B.length - 1 ? "!" : "")) })); y += 32; } }
    if (st.done) ans([`${out} ngày trống`, `${outE} free day${one ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
