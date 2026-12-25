const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2786, Visit Array Positions to Maximize Score. Of the whole path so far only two things matter: the score, and whether the last number was even or odd. So two running bests are enough, one for each kind, and each number updates the one of its own kind. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with a small penalty.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 1, 6, 9, 3, 2, 8], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 6, 1, 9, 2], 5] },
    ex1: { name: ["Phạt nặng: ở lại một loại", "A heavy penalty: stay with one kind"], input: [[2, 1, 1, 1, 2], 100] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 8), () => r(1, 12)), r(1, 9)];
  },
  code: [
    ["chẵn = lẻ = −∞,     loại của nums[0] = nums[0]", "even = odd = −∞,     the kind of nums[0] = nums[0]"],
    ["với mỗi số v sau đó,     loại p:", "for each later number v,     of kind p:"],
    ["    nối = max(tốt[p],   tốt[loại kia] − x) + v", "    extend = max(best[p],   best[other] − x) + v"],
    ["    tốt[p] = max(tốt[p], nối)          (được bỏ qua v)", "    best[p] = max(best[p], extend)          (v may be skipped)"],
    ["trả về max(chẵn, lẻ)", "return max(even, odd)"],
  ],

  record([A, x]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 9 && A.every((v) => v < 100), I = -Infinity, B = [I, I], E = [null, null], H = [], T = []; B[A[0] % 2] = A[0]; const par = Array(n).fill(-1); E[A[0] % 2] = 0; const f = (v) => (v === I ? "−∞" : String(v).replace("-", "−")); if (sm) H.push([...B]); for (let i = 1; i < n; i++) { const v = A[i], p = v % 2, a = B[p], b = B[1 - p] - x, same = a >= b, c = Math.max(a, b) + v, up = c > B[p], o = [...B]; if (up) { B[p] = c; par[i] = same ? E[p] : E[1 - p]; E[p] = i; } if (sm) { H.push([...B]); T.push({ i, p, a, b, c, same, up, o, fr: up ? par[i] : null }); } } const q = B[0] >= B[1] ? 0 : 1, answer = B[q], path = []; if (sm) for (let i = E[q]; i >= 0; i = par[i]) path.unshift(i); let ch = 0; for (let i = 1; i < path.length; i++) if (A[path[i]] % 2 !== A[path[i - 1]] % 2) ch++; const all = A.reduce((a, b) => a + b, 0) - x * A.filter((v, i) => i && v % 2 !== A[i - 1] % 2).length;
    push(0, ["Nhảy sang phải, cộng điểm từng ô", "Jump right and collect scores"], [`Bắt đầu ở ô đầu, bỏ qua ô nào cũng được. Nhảy giữa số <b>chẵn và lẻ</b> bị trừ <b>${num(x)}</b>.`, `Start on the first cell and skip any you like. A jump between <b>even and odd</b> costs <b>${numE(x)}</b>.`], {});
    push(0, [`Điểm lớn nhất là ${num(answer)}`, `The best score is ${numE(answer)}`], sm ? [`${path.map((i) => A[i]).join(" + ")}${ch ? ` − ${ch} × ${x}` : ""} = <b>${answer}</b>.`, `${path.map((i) => A[i]).join(" + ")}${ch ? ` − ${ch} × ${x}` : ""} = <b>${answer}</b>.`] : ["Đổi loại chỉ khi đáng giá.", "Change kind only when it pays."], { path });
    push(1, ["Ghé mọi ô luôn cho chắc?", "Visit every cell to be safe?"], all < answer ? [`Chỉ được <b>${num(all)}</b>: đổi loại nhiều lần nên bị trừ nhiều.`, `That gives only <b>${numE(all)}</b>: many changes, many penalties.`] : ["Ở đây thì tốt, nhưng đổi loại nhiều lần sẽ <b>bị trừ nhiều</b>.", "Good here, but many changes bring <b>many penalties</b>."], { path: sm ? A.map((_, i) => i) : [], bad: all < answer });
    push(2, ["Chỉ cần nhớ hai con số", "Remember just two numbers"], ["Điểm tốt nhất khi số cuối là <b>chẵn</b>, và khi số cuối là <b>lẻ</b>. Vị trí cụ thể không quan trọng.", "The best score ending on an <b>even</b> number, and ending on an <b>odd</b> one. The exact place does not matter."], { col: true, k: 1, lines: [0] });
    T.forEach((t) => { const v = A[t.i], nm = [["chẵn", "even"], ["lẻ", "odd"]][t.p]; push(2, [`Số ${v} (${nm[0]}): ${t.up ? `${nm[0]} = ${t.c}` : "bỏ qua"}`, `Number ${v} (${nm[1]}): ${t.up ? `${nm[1]} = ${t.c}` : "skip"}`], [`Cùng loại: ${f(t.a)} + ${v} = ${f(t.a + v)}. Đổi loại: ${f(t.o[1 - t.p])} − ${x} + ${v} = ${f(t.b + v)}.${t.up ? "" : ` Đều không hơn ${f(t.a)}.`}`, `Same kind: ${f(t.a)} + ${v} = ${f(t.a + v)}. Changing: ${f(t.o[1 - t.p])} − ${x} + ${v} = ${f(t.b + v)}.${t.up ? "" : ` Neither beats ${f(t.a)}.`}`], { col: true, k: t.i + 1, ...t, on: true, lines: [1, 2, 3] }); }); if (!sm) push(2, ["Cập nhật từng số", "Update number by number"], ["Mỗi số chỉ đổi con số cùng loại với nó.", "Each number changes only the best of its own kind."], { lines: [1, 2, 3] });
    end([`Điểm lớn nhất: <b>${num(answer)}</b>.`, `The best score: <b>${numE(answer)}</b>.`], ["Đi một lượt với hai biến: <b>O(n)</b>.", "One pass with two variables: <b>O(n)</b>."], ["Hỏi: quyết định tiếp theo <b>cần biết gì</b> về quá khứ? Chỉ nhớ đúng thứ đó.", "Ask what the next decision <b>needs to know</b> of the past. Keep just that."], { col: true, k: sm ? n : 0, path, lines: [4] });
    return { answer, steps, A, x, sm, H: H.map((h) => h.map(f)), n, out: num(answer), outE: numE(answer), xv: num(x), xE: numE(x) };
  },

  draw(st, g, { A, x, sm, H, n, out, outE, xv, xE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const sw = 44, M = { sw, max: 44, h: 30, size: 15 }, kd = (v) => (v % 2 ? "g1" : "g0"), P = st.path || []; y += 34; const top = y, C = table("a", [A], (v, _, i) => (st.on ? (i === st.i ? kd(v) + "!" : i > st.i ? "-" : kd(v)) : st.path ? (P.includes(i) ? kd(v) + "!" : "-") : st.col || !st.part ? kd(v) : ""), { ...M, side: [["số", "value"]] }); const arc = (k, a, b, bad) => g.line(k, C.X(a), top - 2, C.X(b), top - 2, { c: bad ? "red" : "g2", w: 2.6, bend: Math.min(26, 10 + (C.X(b) - C.X(a)) * 0.12), arrow: true }); for (let i = 1; i < P.length; i++) arc("p" + P[i], P[i - 1], P[i], A[P[i]] % 2 !== A[P[i - 1]] % 2); if (st.on && st.fr != null) arc("fr", st.fr, st.i, !st.same); if (st.col) { y += 2; table("t", [0, 1].map((r) => A.map((_, i) => (i < st.k ? H[i][r] : ""))), (v, r, i) => (v === "" ? "~" : st.on && i === st.i ? (r === st.p ? (st.up ? "g2!" : "g4!") : "") : st.on && i === st.i - 1 ? "g3" : i < st.k - 1 && st.on ? "-" : ""), { ...M, size: 14, side: [["chẵn", "even"], ["lẻ", "odd"]] }); } note("nn", ["xanh: chẵn; cam: lẻ; mũi tên đỏ: bị trừ", "blue: even; orange: odd; red arrow: penalty"], { size: 12.5 }); }
    chips("z", [[`x = ${xv}`, `x = ${xE}`]], () => "soft", { size: 13 });
    if (st.done) ans([`${out} điểm`, `score ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
