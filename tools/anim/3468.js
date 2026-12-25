const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3468, Find the Number of Copy Arrays. Equal differences mean the copy is the original slid by one constant, so the first number decides everything. Each bound becomes a range for that first number, and the ranges are intersected. Viewers play, pause, step or scrub, switch language, change speed and try random arrays with bounds.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 5, 4, 6], [[1, 6], [4, 9], [3, 8], [3, 7]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4], [[1, 2], [2, 3], [3, 4], [4, 5]]] },
    ex1: { name: ["Không có mảng nào", "No array works"], input: [[1, 2, 1, 2], [[1, 1], [2, 3], [3, 3], [2, 3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 5), a = arr(n, () => r(1, 6)); return [a, a.map((v) => { const l = Math.max(1, v + r(-2, 1)); return [l, l + r(2, 5)]; })];
  },
  code: [
    ["thấp, cao = giới hạn của phần tử 0", "low, high = the bounds of element 0"],
    ["với i = 1 … n − 1:", "for i = 1 … n − 1:"],
    ["    lệch = original[i] − original[0]", "    shift = original[i] − original[0]"],
    ["    thấp = max(thấp,   đầu dưới[i] − lệch)", "    low = max(low,   lower bound[i] − shift)"],
    ["    cao = min(cao,   đầu trên[i] − lệch)", "    high = min(high,   upper bound[i] − shift)"],
    ["đáp án = max(0,   cao − thấp + 1)", "answer = max(0,   high − low + 1)"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length; let lo = B[0][0], hi = B[0][1]; const T = [], G = []; let mn = lo, mx = hi; A.forEach((v, i) => { const s = v - A[0], a = B[i][0] - s, b = B[i][1] - s, o = [lo, hi]; lo = Math.max(lo, a); hi = Math.min(hi, b); mn = Math.min(mn, a); mx = Math.max(mx, b); if (i < 7) { G.push([a, b]); T.push({ i, s, a, b, lo, hi, o }); } }); const answer = Math.max(0, hi - lo + 1), sm = n <= 6 && mx - mn <= 13, ps = (x) => (x < 0 ? "− " + num(-x) : "+ " + num(x)), pe = (x) => (x < 0 ? "− " + numE(-x) : "+ " + numE(x)), D = A.slice(1, 7).map((v, i) => v - A[i]);
    push(0, ["Chép lại mảng, giữ nguyên các hiệu", "Copy the array, keeping the differences"], [`Các hiệu liên tiếp phải là ${D.map((v) => num(v)).join("; ")}${n > 7 ? "…" : ""}. Mỗi phần tử còn có <b>giới hạn riêng</b>.`, `The differences must be ${D.map((v) => numE(v)).join("; ")}${n > 7 ? "…" : ""}. Each element also has <b>its own bounds</b>.`], {});
    push(0, [`Có ${num(answer)} mảng thỏa mãn`, `${numE(answer)} array${es(answer)} work${answer === 1 ? "s" : ""}`], ["Mỗi mảng là bản gốc <b>dời đi một khoảng</b>.", "Each is the original <b>slid by some amount</b>."], { cp: true });
    push(1, ["Thử mọi giá trị đầu tiên?", "Try every first value?"], ["Có thể tới <b>một tỉ</b> giá trị, mỗi lần lại phải dựng cả mảng.", "Up to <b>a billion</b> values, each building a whole array."], {});
    push(1, ["Nhân số lựa chọn của từng phần tử?", "Multiply the choices of each element?"], ["Sai. Chọn phần tử đầu là <b>cả mảng đã xác định</b>.", "Wrong. Fixing the first element <b>fixes them all</b>."], {});
    push(2, ["Mọi thứ quy về copy[0]", "Everything comes down to copy[0]"], [`copy[i] = copy[0] + original[i] − ${num(A[0])}.`, `copy[i] = copy[0] + original[i] − ${numE(A[0])}.`], { lines: [2] });
    T.forEach((t) => push(2, t.lo > t.hi ? [`Phần tử ${t.i}: không còn giá trị chung`, `Element ${t.i}: nothing in common`] : [`Phần tử ${t.i}: copy[0] từ ${num(t.a)} tới ${num(t.b)}`, `Element ${t.i}: copy[0] from ${numE(t.a)} to ${numE(t.b)}`], t.i ? [`copy[${t.i}] = copy[0] ${ps(t.s)} nằm trong ${num(B[t.i][0])}…${num(B[t.i][1])}. ${t.lo > t.hi ? "Giao đã <b>rỗng</b>." : `Giao còn <b>${num(t.lo)}…${num(t.hi)}</b>.`}`, `copy[${t.i}] = copy[0] ${pe(t.s)} lies in ${numE(B[t.i][0])}…${numE(B[t.i][1])}. ${t.lo > t.hi ? "The overlap is <b>empty</b>." : `The overlap is <b>${numE(t.lo)}…${numE(t.hi)}</b>.`}`] : ["Giới hạn của chính nó.", "Its own bounds."], { t: t.i + 1, cur: t.i, R: [t.lo, t.hi], lines: t.i ? [1, 2, 3, 4] : [0] }));
    end([`Có <b>${num(answer)}</b> mảng.`, `<b>${numE(answer)}</b> array${es(answer)}.`], ["Một lượt duyệt: <b>O(n)</b>, bộ nhớ O(1).", "One pass: <b>O(n)</b>, O(1) memory."], ["Cả mảng do <b>một số</b> quyết định? Đổi mọi điều kiện về số đó rồi lấy giao.", "One number <b>decides the whole array</b>? Rewrite every condition for it and intersect."], { t: 99, R: [lo, hi], cp: true, lines: [5] });
    return { answer, steps, A, B, G, mn, mx, sm, lo, hi };
  },

  draw(st, g, { A, B, G, mn, mx, sm, lo, hi, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(khoảng giá trị quá rộng để vẽ)", "(ranges too wide to draw)"]); else { const n = A.length, k = mx - mn + 1, cs = Array.from({ length: k }, (_, i) => mn + i), t = st.t || 0; table("a", [A, B.map((q) => `${q[0]}–${q[1]}`)], (v, i, j) => (j === st.cur ? "g1!" : i ? "g3" : ""), { side: ["original", ["giới hạn", "bounds"]], sw: 66, max: 56, h: 30, size: 14 });
    note("n", ["các giá trị copy[0] được phép:", "allowed values of copy[0]:"], { size: 13 }); table("g", [...G.map(() => cs), cs], (v, i) => { if (i === G.length) return st.R ? (v >= st.R[0] && v <= st.R[1] ? "g2!" : "-") : "-"; if (i >= t) return "-"; const ok = v >= G[i][0] && v <= G[i][1]; return ok ? "g0" + (i === st.cur ? "!" : "") : "-"; }, { side: [...G.map((_, i) => [`từ ${i}`, `from ${i}`]), ["giao", "overlap"]], sw: 54, max: 32, h: 26, size: 13 });
    if (st.cp && answer) { note("c", ["các mảng:", "the arrays:"], { size: 13 }); chips("c", Array.from({ length: Math.min(4, answer) }, (_, q) => `[${A.map((v) => lo + q + v - A[0]).join(", ")}]`).concat(answer > 4 ? ["…"] : []), () => "g2", { size: 13, h: 26 }); } }
    if (st.done) ans([`${answer} mảng`, `${answer} array${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
