const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2530, Maximal Score After Applying K Operations. Bars show the current values. Each turn takes the tallest bar and shrinks it to a third, rounded up. Bars only ever shrink, so waiting to take the largest never helps. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays and a few turns.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[10, 25, 4, 12], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 10, 3, 3, 3], 3] },
    ex1: { name: ["Chỉ một số", "One number"], input: [[9], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 7), () => r(1, 40)), r(1, 6)];
  },
  code: [
    ["heap = mọi số,   số lớn nhất ở đỉnh", "heap = all numbers,   largest on top"],
    ["lặp k lần:", "repeat k times:"],
    ["    x = lấy đỉnh heap ra", "    x = take the top out"],
    ["    điểm += x", "    score += x"],
    ["    đưa lại vào heap:   (x + 2) chia nguyên 3          (x / 3 làm tròn lên)", "    push back:   (x + 2) div 3          (x / 3 rounded up)"],
    ["trả về điểm", "return score"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 8 && k <= 8, V = [...A], T = []; let answer = 0; if (sm) for (let q = 0; q < k; q++) { let b = 0; for (let i = 1; i < n; i++) if (V[i] > V[b]) b = i; const x = V[b]; answer += x; V[b] = Math.floor((x + 2) / 3); T.push({ b, x, nx: V[b], V: [...V], s: answer, q }); } else { const H = [...A].sort((a, b) => a - b), Q = []; let h = 0; const push1 = (v) => { Q.push(v); }; for (let q = 0; q < k; q++) { let bi = -1, bv = H.length ? H[H.length - 1] : -1; for (let i = 0; i < Q.length; i++) if (Q[i] > bv) { bv = Q[i]; bi = i; } if (bi < 0) H.pop(); else Q.splice(bi, 1); answer += bv; push1(Math.floor((bv + 2) / 3)); } }
    const once = A.slice().sort((a, b) => b - a).slice(0, k).reduce((a, b) => a + b, 0) + (k > n ? 0 : 0);
    push(0, [`${num(k)} lượt lấy điểm`, `${numE(k)} turn${es(k)} to score`], ["Mỗi lượt cộng <b>một số</b> vào điểm, rồi số đó chỉ còn <b>một phần ba</b>, làm tròn lên.", "Each turn adds <b>one number</b> to the score, then that number drops to <b>a third</b>, rounded up."], { V: A });
    push(0, [`Nhiều nhất ${num(answer)} điểm`, `At most ${numE(answer)}`], ["Được lấy lại một số nhiều lần.", "A number may be taken more than once."], { V: A, ch: true });
    push(1, ["Lấy mỗi số một lần?", "Take each number just once?"], once < answer ? [`Lần lượt các số lớn nhất ban đầu: chỉ được <b>${num(once)}</b>. Số lớn bị chia ba có khi vẫn lớn hơn số khác.`, `The largest starting numbers give only <b>${numE(once)}</b>. A big number cut to a third may still beat the others.`] : ["Số lớn sau khi chia ba có khi vẫn lớn hơn số khác, nên phải <b>so lại sau mỗi lượt</b>.", "A big number cut to a third may still beat the others, so <b>compare again every turn</b>."], { V: A, bad: true });
    push(2, ["Luôn lấy số lớn nhất lúc này", "Always take the largest now"], ["Các số chỉ <b>nhỏ đi</b>, không bao giờ lớn lên. Để dành số lớn chẳng lợi gì.", "Numbers only <b>shrink</b>, never grow. Saving a big one gains nothing."], { V: A, lines: [0] });
    T.forEach((t) => push(2, [`Lượt ${t.q + 1}: lấy ${num(t.x)}`, `Turn ${t.q + 1}: take ${numE(t.x)}`], [`Số này còn <b>${num(t.nx)}</b>. Điểm: <b>${num(t.s)}</b>.`, `It becomes <b>${numE(t.nx)}</b>. Score: <b>${numE(t.s)}</b>.`], { V: t.V, b: t.b, x: t.x, s: t.s, tk: T.slice(0, t.q + 1).map((u) => u.x), lines: [1, 2, 3, 4] })); if (!sm) push(2, ["Lặp lại k lần", "Repeat k times"], ["Heap cho ngay số lớn nhất.", "The heap gives the largest at once."], { lines: [1, 2, 3, 4] });
    end([`Điểm lớn nhất: <b>${num(answer)}</b>.`, `Best score: <b>${numE(answer)}</b>.`], ["Dựng heap O(n), mỗi lượt O(log n): <b>O(n + k log n)</b>.", "Build the heap in O(n), O(log n) per turn: <b>O(n + k log n)</b>."], ["Lấy số lớn nhất nhiều lần mà giá trị thay đổi? Nghĩ tới <b>heap</b>.", "Repeatedly take the largest while values change? Think <b>heap</b>."], { V: sm ? V : A, s: answer, tk: T.map((u) => u.x), lines: [5] });
    return { answer, steps, A, k0: k, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, k0, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const mx = Math.max(1, ...A), H = 92, C = bars("v", st.V, H, (v, i) => (i === st.b ? "g1!" : st.bad ? "red" : v < A[i] ? "g3" : "g0"), { max: 46, top: mx }); if (st.b != null) { const w = C.c / 2 - 3, x = C.X(st.b), a = C.Y(st.x), b = C.Y(st.nx); if (b - a > 26) { g.box("old", x, (a + b - 18) / 2, w * 2, b - 18 - a, { fill: "none", c: "g1", dash: true, r: 5, layer: 0 }); } g.line("ot", x - w, a, x + w, a, { c: "g1", w: 2, dash: true }); } if (st.tk) { note("tn", ["các số đã lấy", "numbers taken"], { size: 12.5 }); chips("tk", st.tk.map(String), (_, i) => (i === st.tk.length - 1 && st.b != null ? "g1!" : "g2"), { size: 13, h: 25, min: 28 }); } }
    if (st.done) ans([`điểm: ${out}`, `score: ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
