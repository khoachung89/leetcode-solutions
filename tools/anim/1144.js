const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1144, Decrease Elements To Make Array Zigzag. There are just two zigzag shapes: valleys at even positions or at odd ones. Lowering a peak never helps, so each valley alone goes just below its lower neighbour. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[9, 6, 1, 6, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3]] },
    ex1: { name: ["Bằng nhau hết", "All equal"], input: [[4, 4, 4, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(1, 12))];
  },
  code: [
    ["với mỗi kiểu: đáy ở chỉ số chẵn, đáy ở chỉ số lẻ:", "for each shape: valleys at even, valleys at odd positions:"],
    ["    với mỗi đáy i:     thấp = nhỏ hơn trong hai số bên cạnh", "    for each valley i:     low = the smaller of its two neighbours"],
    ["        arr[i] ≥ thấp:     tốn arr[i] − thấp + 1          (hạ xuống thấp − 1)", "        arr[i] ≥ low:     costs arr[i] − low + 1          (down to low − 1)"],
    ["trả về kiểu tốn ít hơn", "return the cheaper shape"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, C = [0, 0], F = [[...A], [...A]], T = [[], []]; for (let i = 0; i < n; i++) { const p = i % 2, l = Math.min(i ? A[i - 1] : Infinity, i + 1 < n ? A[i + 1] : Infinity), nd = A[i] - l + 1; if (nd > 0) { C[p] += nd; F[p][i] = l - 1; } T[p].push({ i, l, nd: Math.max(0, nd), c: C[p] }); } const answer = Math.min(...C), w = C[0] <= C[1] ? 0 : 1, sm = n <= 9 && Math.max(...A) <= 40, v = (x) => String(x).replace("-", "−"), pn = [["chẵn", "even"], ["lẻ", "odd"]];
    push(0, ["Giảm bớt để mảng lên xuống xen kẽ", "Lower numbers to make a zigzag"], ["Mỗi lượt giảm một số đi 1. Kết quả phải <b>cao, thấp, cao, thấp…</b> hoặc <b>thấp, cao, thấp, cao…</b>, hai số kề nhau không được bằng.", "Each move lowers one number by 1. The result must go <b>high, low, high, low…</b> or <b>low, high, low, high…</b> with no equal neighbours."], { p: -1 });
    push(0, [`Ít nhất ${num(answer)} lượt`, `At least ${numE(answer)} move${es(answer)}`], [sm ? `Ví dụ thành ${F[w].map(v).join(", ")}.` : "Tính được trong một lượt.", sm ? `For example ${F[w].map(v).join(", ")}.` : "One pass is enough to find it."], sm ? { p: w, k: n, f: 1 } : { p: -1 });
    push(1, ["Đi từ trái, sửa dần từng số?", "Fix numbers one by one from the left?"], ["Hạ số này có thể làm hỏng cặp trước, rồi lại phải hạ tiếp. Hãy chọn trước <b>chỗ nào là đáy</b>.", "Lowering one may spoil the previous pair and force more lowering. First decide <b>where the valleys are</b>."], { p: -1 });
    push(2, ["Chỉ hạ các đáy, không bao giờ hạ đỉnh", "Lower only valleys, never peaks"], ["Hạ đỉnh chỉ làm các đáy bên cạnh phải xuống thấp hơn. Còn các đáy thì <b>không kề nhau</b>, nên tính riêng từng cái.", "Lowering a peak only forces its valleys lower. Valleys are <b>never next to each other</b>, so each is handled alone."], { p: -1, lines: [0] });
    if (sm) for (const p of [0, 1]) { if (!T[p].length) { push(2, [`Kiểu đáy ở chỉ số ${pn[p][0]}: 0 lượt`, `Valleys at ${pn[p][1]} positions: 0 moves`], ["Không có đáy nào.", "There is no valley."], { p, k: n, cs: [C[0], 0], lines: [0] }); continue; } T[p].forEach((t) => push(2, t.l === Infinity ? ["Chỉ có một số: không cần hạ", "Just one number: nothing to lower"] : t.nd ? [`Đáy ${pn[p][0]}: hạ ${A[t.i]} xuống ${v(t.l - 1)}, tốn ${t.nd}`, `Valley at ${pn[p][1]}: ${A[t.i]} down to ${v(t.l - 1)}, cost ${t.nd}`] : [`Đáy ${pn[p][0]}: ${A[t.i]} đã thấp hơn ${t.l}`, `Valley at ${pn[p][1]}: ${A[t.i]} is already below ${t.l}`], [`Bên cạnh thấp nhất là ${t.l === Infinity ? "không có" : t.l}. Kiểu này tốn <b>${t.c}</b> tới giờ.`, `Its lower neighbour is ${t.l === Infinity ? "none" : t.l}. This shape costs <b>${t.c}</b> so far.`], { p, k: t.i + 1, i: t.i, cs: p ? [C[0], t.c] : [t.c], lines: [0, 1, 2] })); } else push(2, ["Tính chi phí cho cả hai kiểu", "Cost both shapes"], [`Đáy chẵn: ${num(C[0])}. Đáy lẻ: ${num(C[1])}.`, `Even valleys: ${numE(C[0])}. Odd valleys: ${numE(C[1])}.`], { p: -1, cs: C, lines: [0, 1, 2] });
    push(2, [`Chọn kiểu rẻ hơn: ${num(answer)}`, `Take the cheaper: ${numE(answer)}`], [`Đáy chẵn tốn ${num(C[0])}, đáy lẻ tốn ${num(C[1])}.`, `Even valleys cost ${numE(C[0])}, odd ones ${numE(C[1])}.`], sm ? { p: w, k: n, cs: C, f: 1, lines: [3] } : { p: -1, cs: C, lines: [3] });
    end([`<b>${num(answer)}</b> lượt.`, `<b>${numE(answer)}</b> move${es(answer)}.`], ["Một lượt quét: <b>O(n)</b>.", "One pass: <b>O(n)</b>."], ["Chỉ có <b>vài hình dạng</b> cho kết quả? Cố định từng hình, tính riêng, rồi lấy nhỏ nhất.", "Only <b>a few shapes</b> possible? Fix each one, cost it on its own, take the smallest."], sm ? { p: w, k: n, cs: C, f: 1 } : { p: -1, cs: C });
    return { answer, steps, A: sm ? A : [], F, w, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, F, w, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(the array is too long to draw)"]); else { const v = (x) => String(x).replace("-", "−"), u = Math.min(56, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, mx = Math.max(...A, 1), H = 116, px = H / mx, yb = y + 26 + H; A.forEach((a, i) => { const val = st.p >= 0 && i % 2 === st.p, dn = val && i < st.k, f = dn ? F[st.p][i] : a, hv = Math.max(0, f) * px, cu = st.i === i, nb = st.i != null && Math.abs(st.i - i) === 1; if (f !== a) g.box("x" + i, X(i), yb - (Math.max(0, f) * px + a * px) / 2, u - 12, Math.max(4, a * px - hv), { t: "", r: 4, c: "red", fill: "none", dash: true }); g.box("b" + i, X(i), yb - Math.max(3, hv) / 2, u - 12, Math.max(3, hv), { t: "", r: 4, c: val ? "g1" : st.p >= 0 ? "g0" : "soft", fill: val && dn ? "solid" : "tint", on: cu || nb }); g.text("v" + i, X(i), yb - a * px - 11, f !== a ? v(a) + "→" + v(f) : v(a), { size: u < 44 && f !== a ? 11.5 : 14, bold: true, c: f !== a ? "red" : "ink" }); }); g.line("bs", X(0) - u / 2, yb + 1, X(n - 1) + u / 2, yb + 1, { c: "ink", w: 1.6 }); y = yb + 10; } if (st.cs) chips("cs", st.cs.map((q, i) => g.t(i ? ["đáy lẻ: ", "odd valleys: "] : ["đáy chẵn: ", "even valleys: "]) + q), (q, i) => (st.f && i === w ? "g2!" : i === st.p ? "g1" : "line"), { size: 13.5, h: 26 });
    if (st.done) ans([`${out} lượt`, `${outE} move${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
