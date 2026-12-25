const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2105, Watering Plants II. The rules fix every step, so just play them out with two pointers moving towards each other. The only care is the middle plant, watered once by whoever has more water left. Viewers play, pause, step or scrub, switch language, change speed and try random short rows of plants.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 4, 3, 5, 1, 6, 3], 6, 8] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 2, 3, 3], 5, 5] },
    ex1: { name: ["Chỉ một cây", "A single plant"], input: [[5], 10, 8] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const p = arr(r(1, 9), () => r(1, 7)), m = Math.max(...p); return [p, m + r(0, 5), m + r(0, 5)];
  },
  code: [
    ["i = 0,     j = n − 1,     hai bình đầy", "i = 0,     j = n − 1,     both cans full"],
    ["khi i < j:", "while i < j:"],
    ["    Alice: bình a < cây i thì đổ đầy, đếm += 1;     a −= cây i;     i += 1", "    Alice: if a < plant i, refill, count += 1;     a −= plant i;     i += 1"],
    ["    Bob: bình b < cây j thì đổ đầy, đếm += 1;     b −= cây j;     j −= 1", "    Bob: if b < plant j, refill, count += 1;     b −= plant j;     j −= 1"],
    ["còn đúng một cây ở giữa:     max(a, b) < cây đó thì đếm += 1", "one plant left in the middle:     if max(a, b) < its need, count += 1"],
    ["trả về đếm", "return count"],
  ],

  record([P, A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, sm = n <= 9 && Math.max(A, B) <= 60, T = []; let i = 0, j = n - 1, a = A, b = B, answer = 0; while (i < j) { const ra = a < P[i], a0 = a; if (ra) { answer++; a = A; } a -= P[i]; const rb = b < P[j], b0 = b; if (rb) { answer++; b = B; } b -= P[j]; if (sm) T.push({ i, j, a, b, a0, b0, ra, rb, c: answer }); i++; j--; } if (i === j) { const w = a >= b ? 0 : 1, h = Math.max(a, b), rf = h < P[i], b0 = b, a0 = a; if (rf) answer++; if (sm) { if (w) b = (rf ? B : b) - P[i]; else a = (rf ? A : a) - P[i]; T.push({ m: true, i, w, rf, a, b, a0, b0, h, c: answer }); } } const sum = P.reduce((x, z) => x + z, 0), idl = Math.max(0, Math.ceil((sum - A - B) / Math.max(A, B)));
    push(0, ["Hai người tưới từ hai đầu", "Two people water from both ends"], [`Alice từ trái (bình ${num(A)}), Bob từ phải (bình ${num(B)}). Không đủ nước cho cây kế tiếp thì <b>đổ đầy ngay</b>. Đếm số lần đổ.`, `Alice starts on the left (can ${numE(A)}), Bob on the right (can ${numE(B)}). Whoever lacks water for the next plant <b>refills first</b>. Count the refills.`], { a: A, b: B, k: 0 });
    push(0, [`Đổ đầy ${num(answer)} lần`, `${numE(answer)} refill${es(answer)}`], ["Số trên mỗi cây là lượng nước nó cần.", "The number on a plant is the water it needs."], { a, b, k: 99 });
    push(1, ["Chia tổng lượng nước cho bình?", "Divide the total water by the cans?"], idl !== answer ? [`Tổng cần ${num(sum)}, tính vậy chỉ ra <b>${num(idl)}</b> lần. Nhưng nước thừa trong bình không đủ cho cây kế thì <b>coi như bỏ phí</b>.`, `They need ${numE(sum)} in all, which suggests <b>${numE(idl)}</b>. But water left over that is not enough for the next plant <b>is wasted</b>.`] : ["Lần này trùng, nhưng phần nước không đủ cho cây kế tiếp <b>bị bỏ phí</b>, nên không chia được.", "It agrees here, but water that is not enough for the next plant <b>is wasted</b>, so dividing fails."], { a: A, b: B, k: 0 });
    push(2, ["Cứ làm đúng theo luật", "Just follow the rules"], ["Không có gì để chọn, chỉ cần mô phỏng. Hai con trỏ i và j <b>tiến lại gần nhau</b>.", "There is nothing to choose, only to simulate. Pointers i and j <b>move towards each other</b>."], { a: A, b: B, k: 0, c: 0, lines: [0] });
    if (sm) T.forEach((t, z) => t.m ? push(2, [`Cây giữa: ${t.w ? "Bob" : "Alice"} tưới`, `The middle plant: ${t.w ? "Bob" : "Alice"} waters it`], t.rf ? [`Người nhiều nước hơn có ${t.h}, vẫn thiếu cho cây cần ${P[t.i]}: <b>đổ thêm một lần</b>.`, `The fuller can holds ${t.h}, not enough for ${P[t.i]}: <b>one more refill</b>.`] : [`Người nhiều nước hơn có ${t.h}, đủ cho cây cần ${P[t.i]}.`, `The fuller can holds ${t.h}, enough for ${P[t.i]}.`], { a: t.a, b: t.b, k: z + 1, m: t.i, w: t.w, ra: t.rf && !t.w, rb: t.rf && t.w === 1, c: t.c, lines: [4] }) : push(2, [`Alice tưới cây ${t.i}, Bob tưới cây ${t.j}`, `Alice waters plant ${t.i}, Bob plant ${t.j}`], [`Alice có ${t.a0}, cần ${P[t.i]}${t.ra ? ": <b>đổ đầy</b>" : ""}. Bob có ${t.b0}, cần ${P[t.j]}${t.rb ? ": <b>đổ đầy</b>" : ""}.`, `Alice has ${t.a0}, needs ${P[t.i]}${t.ra ? ": <b>refill</b>" : ""}. Bob has ${t.b0}, needs ${P[t.j]}${t.rb ? ": <b>refill</b>" : ""}.`], { a: t.a, b: t.b, k: z + 1, i: t.i, j: t.j, ra: t.ra, rb: t.rb, c: t.c, lines: [1, 2, 3] })); else push(2, ["Đi từ hai đầu vào giữa", "From both ends to the middle"], ["Mỗi bước hai cây.", "Two plants per step."], { a, b, k: 99, lines: [1, 2, 3, 4] });
    end([`Đổ đầy <b>${num(answer)}</b> lần.`, `<b>${numE(answer)}</b> refill${es(answer)}.`], ["Mỗi cây xét một lần: <b>O(n)</b>.", "Each plant once: <b>O(n)</b>."], ["Hai người đi ngược chiều? <b>Hai con trỏ</b>, và để ý cây ở giữa.", "Two walking towards each other? <b>Two pointers</b>, and mind the middle."], { a, b, k: 99, lines: [5] });
    return { answer, steps, P: sm ? P : [], A, B, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { P, A, B, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều cây để vẽ)", "(too many plants to draw)"]); else { const n = P.length, s = Math.min(42, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * s, yp = y + 44; g.line("gr", X(0) - s / 2, yp + 21, X(n - 1) + s / 2, yp + 21, { c: "soft", w: 2 }); P.forEach((v, i) => { const d = Math.min(i, n - 1 - i), wet = d < st.k, cur = i === st.i || i === st.j || i === st.m; g.line("s" + i, X(i), yp + 20, X(i), yp, { c: "g2", w: 3 }); g.box("p" + i, X(i), yp - 6, Math.min(32, s - 5), 32, { t: String(v), size: 16, bold: true, r: 16, c: wet ? "g2" : "line", fill: wet ? "tint" : "pane", on: cur }); }); if (st.i != null) { g.text("wa", X(st.i), yp - 34, "Alice", { size: 12.5, bold: true, c: "g0" }); g.text("wb", X(st.j), yp - 34, "Bob", { size: 12.5, bold: true, c: "g1" }); } if (st.m != null) g.text("wm", X(st.m), yp - 34, st.w ? "Bob" : "Alice", { size: 12.5, bold: true, c: st.w ? "g1" : "g0" }); const H = 84, yb = yp + 48 + H, mx = Math.max(A, B); [["Alice", st.a, A, "g0", st.ra, W / 2 - 74], ["Bob", st.b, B, "g1", st.rb, W / 2 + 74]].forEach(([nm, v, c, col, rf, cx], z) => { const h = (H * c) / mx, w = (H * v) / mx; g.box("t" + z, cx, yb - h / 2, 58, h, { t: "", r: 5, c: rf ? "red" : col, fill: "none", on: rf, layer: 0 }); if (w > 0) g.box("w" + z, cx, yb - w / 2, 52, w, { t: "", r: 4, c: col, fill: "solid" }); g.text("n" + z, cx, yb + 13, `${nm}: ${v} / ${c}`, { size: 13, bold: true, c: col }); if (rf) g.text("r" + z, cx + (z ? 50 : -50), yb - h / 2, "+1", { size: 16, bold: true, c: "red" }); }); y = yb + 28; if (st.c != null) chips("c", [[`đổ đầy: ${st.c}`, `refills: ${st.c}`]], () => (st.ra || st.rb ? "red!" : "red"), { size: 14, h: 27 }); }
    if (st.done) ans([`${out} lần`, `${outE} refill${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
