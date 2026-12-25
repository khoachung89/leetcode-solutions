const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2919, Minimum Increment Operations to Make Array Beautiful. Any longer block contains a block of three, so only windows of three matter. Pick marked elements raised to k so that two marks are never more than three apart: the best with a mark at i builds on the three places before it. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays and a small k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 4, 0, 2, 3, 0, 1], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 0, 0, 2], 4] },
    ex1: { name: ["Đã đạt sẵn", "Already fine"], input: [[1, 1, 2], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 9), () => r(0, 6)), r(2, 8)];
  },
  code: [
    ["tốt[i] = ít thao tác nhất khi phần tử i được nâng tới k          (trước đầu dãy coi như 0)", "best[i] = fewest operations with element i raised to k          (0 before the start)"],
    ["với mỗi i:", "for each i:"],
    ["    tốt[i] = max(0, k − nums[i])   +   min(tốt[i − 1], tốt[i − 2], tốt[i − 3])", "    best[i] = max(0, k − nums[i])   +   min(best[i − 1], best[i − 2], best[i − 3])"],
    ["trả về số nhỏ nhất trong ba số cuối của tốt", "return the smallest of the last three of best"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 10 && k < 1000 && A.every((v) => v < 1000), D = [], P = [], T = []; for (let i = 0; i < n; i++) { let b = 0, p = -1; if (i >= 3) { b = D[i - 1]; p = i - 1; for (const j of [i - 2, i - 3]) if (D[j] < b) { b = D[j]; p = j; } } D.push(Math.max(0, k - A[i]) + b); P.push(p); if (sm) T.push({ i, b, p, c: Math.max(0, k - A[i]), D: [...D] }); } let z = n - 1; for (const j of [n - 2, n - 3]) if (D[j] < D[z]) z = j; const answer = D[z], X = []; for (let i = z; i >= 0; i = P[i]) X.push(i); X.reverse();
    push(0, [`Mọi đoạn từ 3 số phải có số ≥ ${num(k)}`, `Every block of 3 or more needs a number ≥ ${numE(k)}`], ["Mỗi thao tác tăng một phần tử thêm 1. Ít nhất mấy thao tác?", "Each operation raises one element by 1. How few are needed?"], {});
    push(0, [`Ít nhất ${num(answer)} thao tác`, `At least ${numE(answer)} operation${es(answer)}`], answer ? ["Phần cam là phần được tăng thêm.", "The orange parts are what gets added."] : ["Dãy đã đạt sẵn.", "The array is fine already."], { X: sm ? X : null });
    push(1, ["Nâng mọi số thấp lên k?", "Raise every low number to k?"], [`Tốn <b>${num(A.reduce((t, v) => t + Math.max(0, k - v), 0))}</b>, thừa: ba số liền nhau chỉ cần một số cao.`, `That costs <b>${numE(A.reduce((t, v) => t + Math.max(0, k - v), 0))}</b>, too much: three in a row need just one high number.`], {});
    push(2, ["Chọn các cột mốc cách nhau ≤ 3", "Choose marks at most 3 apart"], ["Cột mốc là số được nâng tới k. Giữa hai cột mốc <b>không quá hai số thường</b>.", "A mark is a number raised to k. Between two marks there are <b>at most two others</b>."], { D: [], lines: [0] });
    T.forEach((t) => push(2, [`Cột mốc ở ${t.i}: tốn ${t.D[t.i]}`, `Mark at ${t.i}: costs ${t.D[t.i]}`], t.i < 3 ? [`Nâng ${A[t.i]} lên ${k} tốn <b>${t.c}</b>. Có thể là cột mốc đầu tiên.`, `Raising ${A[t.i]} to ${k} costs <b>${t.c}</b>. It can be the first mark.`] : [`Nâng tốn ${t.c}, cộng nhỏ nhất của ba số trước, <b>${t.b}</b>.`, `Raising costs ${t.c}, plus the smallest of the three before, <b>${t.b}</b>.`], { D: t.D, i: t.i, p: t.p, lines: [1, 2] })); if (!sm) push(2, ["Chỉ cần nhớ ba số gần nhất", "Only the last three are kept"], ["Đi một lượt từ trái sang phải.", "One pass from left to right."], { lines: [1, 2] });
    push(2, ["Cột mốc cuối nằm trong ba số cuối", "The last mark is among the last three"], [`Nhỏ nhất trong ba số cuối: <b>${num(answer)}</b>.`, `The smallest of the last three: <b>${numE(answer)}</b>.`], { D: sm ? D : null, last: z, X: sm ? X : null, lines: [3] });
    end([`Ít nhất <b>${num(answer)}</b> thao tác.`, `At least <b>${numE(answer)}</b> operation${es(answer)}.`], ["Mỗi phần tử O(1): <b>O(n)</b>.", "O(1) per element: <b>O(n)</b>."], ["Không được bỏ ba phần tử liền nhau? Hỏi <b>phần tử được chọn trước đó</b> ở đâu.", "Never skip three in a row? Ask where the <b>previous chosen one</b> is."], { X: sm ? X : null, lines: [3] });
    return { answer, steps, A, k, n, sm, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { A, k, n, sm, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dãy quá lớn để vẽ)", "(array too large to draw)"]); else { y += 6; const X = st.X, C = bars("a", A, 100, (_, i) => (st.i === i ? "g1!" : X && X.includes(i) ? "g2" : A[i] >= k ? "g2" : ""), { max: 48, top: Math.max(k, 1), idx: true }); g.line("kl", C.X(0) - C.c / 2, C.Y(k), C.X(n - 1) + C.c / 2, C.Y(k), { c: "red", w: 2, dash: true }); if (X) X.forEach((i) => { if (A[i] < k) { const t = C.Y(k), b = C.Y(A[i]); g.box("up" + i, C.X(i), (t + b) / 2, C.c - 8, Math.max(3, b - t), { t: b - t > 17 ? `+${k - A[i]}` : "", size: 13, bold: true, r: 3, ...look("g1") }); } }); if (st.D) { note("dn", ["ít nhất nếu cột mốc nằm ở đây:", "fewest if a mark stands here:"], { size: 13 }); cells("d", A.map((_, i) => (i < st.D.length ? st.D[i] : "")), (v, i) => (v === "" ? "-" : st.i === i ? "g1!" : st.p === i ? "g2#" : st.i != null && i < st.i && i >= st.i - 3 ? "g0!" : st.last != null ? (i === st.last ? "g2#" : i >= n - 3 ? "g0!" : "") : ""), { max: 48, h: 30, idx: false }); } chips("z", [[`vạch đỏ: k = ${k}`, `red line: k = ${k}`]], () => "red", { size: 13 }); }
    if (st.done) ans([`${out} thao tác`, `${outE} ${one ? "operation" : "operations"}`]);
    g.text("floor", 0, y, "");
  },
};
