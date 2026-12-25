const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3649, Number of Perfect Pairs. Signs drop out, and both conditions shrink to one: the larger absolute value is at most double the smaller. After sorting, each number's partners sit right before it, in a window that only moves forward. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-3, 2, 8, -1, 4, -5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 1, 2, 3]] },
    ex1: { name: ["Không có cặp nào", "No pairs"], input: [[1, 10, 100, 1000]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(-12, 12))];
  },
  code: [
    ["a = các trị tuyệt đối, sắp xếp tăng dần", "a = absolute values, sorted"],
    ["đếm = 0,   trái = 0", "count = 0,   left = 0"],
    ["với phải = 0 … n − 1:      (a[phải] là số lớn)", "for right = 0 … n − 1:      (a[right] is the larger)"],
    ["    khi 2 · a[trái] < a[phải]:   trái += 1", "    while 2 · a[left] < a[right]:   left += 1"],
    ["    đếm += phải − trái", "    count += right − left"],
    ["return đếm", "return count"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, B = A.map(Math.abs).sort((x, y) => x - y), T = []; let c = 0, l = 0; B.forEach((v, q) => { while (2 * B[l] < v) l++; c += q - l; T.push({ q, l, c }); }); const answer = c, x = Math.abs(A[0]), y2 = Math.abs(A[1] ?? A[0]), lo = Math.min(x, y2), hi = Math.max(x, y2), p1 = A[0], p2 = A[1] ?? A[0], ab = Math.abs(p1 - p2), ad = Math.abs(p1 + p2), good = hi <= 2 * lo, sn = (v) => (v < 0 ? "(" + num(v) + ")" : num(v)), se = (v) => (v < 0 ? "(" + numE(v) + ")" : numE(v));
    push(0, ["Đếm các cặp hoàn hảo", "Count the perfect pairs"], ["So hai số <b>|a − b|, |a + b|</b> với <b>|a|, |b|</b>: số nhỏ của cặp đầu không vượt số nhỏ của cặp sau, số lớn không kém số lớn.", "Compare <b>|a − b|, |a + b|</b> with <b>|a|, |b|</b>: the smaller must not exceed the smaller, the larger must reach the larger."], { raw: true });
    if (n > 1) push(0, [`Thử cặp ${num(p1)} và ${num(p2)}`, `Try ${numE(p1)} and ${numE(p2)}`], [`Được ${num(Math.min(ab, ad))} và ${num(Math.max(ab, ad))}, so với ${num(lo)} và ${num(hi)}: <b>${good ? "thỏa" : "không thỏa"}</b>.`, `They give ${numE(Math.min(ab, ad))} and ${numE(Math.max(ab, ad))}, against ${numE(lo)} and ${numE(hi)}: <b>${good ? "perfect" : "not perfect"}</b>.`], { raw: true, pr: [0, 1] });
    push(1, ["Xét mọi cặp?", "Check every pair?"], ["Với 100.000 số là <b>5 tỉ cặp</b>.", "With 100,000 numbers that is <b>5 billion pairs</b>."], { raw: true });
    push(1, ["Dấu âm có quan trọng không?", "Do the signs matter?"], ["Không. Đổi dấu chỉ làm |a − b| và |a + b| <b>đổi chỗ</b> cho nhau.", "No. Flipping a sign only <b>swaps</b> |a − b| and |a + b|."], { raw: true });
    push(2, ["Rút gọn điều kiện", "Shrink the condition"], ["Gọi trị tuyệt đối là x ≤ y. Hai số kia là y − x và x + y. Chỉ còn cần y − x ≤ x, tức <b>y ≤ 2x</b>.", "Call the absolute values x ≤ y. The other two are y − x and x + y. All that is left: y − x ≤ x, so <b>y ≤ 2x</b>."], { raw: true, lines: [] });
    push(2, ["Bỏ dấu rồi sắp xếp", "Drop the signs and sort"], ["Với mỗi số làm <b>số lớn</b>, tìm các số đứng trước không nhỏ hơn <b>một nửa</b> nó.", "Take each number as <b>the larger</b>; find those before it that are at least <b>half</b> of it."], { lines: [0, 1] });
    T.slice(0, 14).forEach((t) => { const k = t.q - t.l, v = B[t.q]; push(2, [`Số lớn là ${num(v)}: thêm ${k} cặp`, `Larger value ${numE(v)}: ${k} more pair${es(k)}`], k ? [`Một nửa là ${num(v / 2)}. Có <b>${k}</b> số đủ lớn đứng trước. Tổng: ${num(t.c)}.`, `Half is ${numE(v / 2)}. <b>${k}</b> earlier number${es(k)} reach${k === 1 ? "es" : ""} it. Total: ${numE(t.c)}.`] : [`Không có số nào đứng trước đạt một nửa là ${num(v / 2)}. Tổng: ${num(t.c)}.`, `No earlier number reaches half, ${numE(v / 2)}. Total: ${numE(t.c)}.`], { q: t.q, l: t.l, c: t.c, lines: [2, 3, 4] }); });
    end([`Có <b>${num(answer)}</b> cặp.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> pair${es(answer)}.`], ["Sắp xếp rồi hai con trỏ chỉ tiến: <b>O(n log n)</b>.", "Sort, then two pointers that only advance: <b>O(n log n)</b>."], ["Điều kiện rối? <b>Rút gọn</b> trước, rồi mới nghĩ tới thuật toán.", "A messy condition? <b>Simplify</b> it first, then think about the algorithm."], { c: answer, lines: [5] });
    return { answer, steps, A, B, n };
  },

  draw(st, g, { A, B, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mc = Math.min(52, (W - 10) / n), sg = (v) => (v < 0 ? "−" + -v : String(v)), big = Math.max(...B) > 99999;
    if (st.raw) { cells("r", A.map(sg), (v, i) => (st.pr && st.pr.includes(i) ? "g1!" : ""), { idx: false, max: big ? 90 : mc, h: 42, size: big ? 13 : 18 }); if (st.pr) { const [a, b] = [A[0], A[1]], S = [Math.abs(a - b), Math.abs(a + b)].sort((p, q) => p - q), Z = [Math.abs(a), Math.abs(b)].sort((p, q) => p - q); y += 6; table("t", [S, Z], (v, i, j) => { const ok = j ? S[1] >= Z[1] : S[0] <= Z[0]; return ok ? "g2" : "red"; }, { side: [["hiệu, tổng", "diff, sum"], "|a|, |b|"], top: [["nhỏ", "small"], ["lớn", "large"]], sw: 84, max: 70, h: 32, size: big ? 10 : 16 }); } }
    else { y += 8; const on = st.q != null, q = bars("b", B, 130, (v, i) => (!on ? "" : i === st.q ? "g1!" : i >= st.l && i < st.q ? "g2" : i < st.l ? "-" : ""), { max: mc, size: big ? 10 : undefined }); note("bn", ["trị tuyệt đối, đã sắp xếp", "absolute values, sorted"], { size: 13 }); if (on) { const Yh = (q.Y(B[st.q]) + q.base) / 2; g.line("hl", q.X(0) - mc / 2 + 2, Yh, q.X(st.q) + mc / 2 - 2, Yh, { c: "g1", w: 2.5, dash: true, layer: 2 }); note("hn", [`vạch đứt: một nửa của ${B[st.q]}`, `dashed: half of ${B[st.q]}`], { size: 13 }); } if (st.c != null && !st.done) chips("z", [[`tổng: ${st.c} cặp`, `total: ${st.c}`]], () => "g4"); }
    if (st.done) ans([`${answer} cặp`, `${answer} pair${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
