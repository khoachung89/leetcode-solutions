const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2537, Count the Number of Good Subarrays. Arcs join equal numbers inside the window. Once there are k of them, every longer stretch from the same left end is good too, so all of those are counted at once and the left end moves on. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with few values.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 1, 1, 2, 3, 1], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1, 4, 3, 2, 2, 4], 2] },
    ex1: { name: ["Cả mảng mới đủ", "Only the whole array"], input: [[1, 1, 1, 1, 1], 10] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 8), () => r(1, 3)), r(1, 4)];
  },
  code: [
    ["trái = 0,     cặp = 0,     đếm = rỗng,     đáp án = 0", "left = 0,     pairs = 0,     count = empty,     answer = 0"],
    ["với mỗi phải,   x = A[phải]:", "for each right,   x = A[right]:"],
    ["    cặp += đếm[x],     đếm[x] += 1          (x ghép với mọi bản trước nó)", "    pairs += count[x],     count[x] += 1          (x pairs with each earlier copy)"],
    ["    chừng nào cặp ≥ k:", "    while pairs ≥ k:"],
    ["        đáp án += n − phải          (kéo dài thêm vẫn tốt)", "        answer += n − right          (longer ones stay good)"],
    ["        đếm[A[trái]] −= 1,     cặp −= đếm[A[trái]],     trái += 1", "        count[A[left]] −= 1,     pairs −= count[A[left]],     left += 1"],
    ["trả về đáp án", "return answer"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 9 && A.every((v) => v < 1000), C = new Map(), T = []; let l = 0, p = 0, answer = 0, W1 = null; for (let i = 0; i < n; i++) { const c = C.get(A[i]) || 0; p += c; C.set(A[i], c + 1); if (sm) T.push({ i, l, p, c, a: answer }); const l0 = l, p0 = p; while (p >= k) { answer += n - i; if (!W1) W1 = [l, i]; const z = C.get(A[l]) - 1; C.set(A[l], z); p -= z; l++; } if (sm && l > l0) T.push({ i, l, l0, p, p0, sh: l - l0, add: (l - l0) * (n - i), a: answer }); }
    push(0, [`Đoạn có ít nhất ${num(k)} cặp bằng nhau`, `Stretches with at least ${numE(k)} equal pair${es(k)}`], ["Đếm các đoạn liền nhau chứa <b>đủ số cặp vị trí</b> mang cùng giá trị.", "Count the contiguous stretches holding <b>enough pairs of positions</b> with equal values."], {});
    push(0, [`Có ${num(answer)} đoạn tốt`, `${numE(answer)} good stretch${answer === 1 ? "" : "es"}`], W1 && sm ? [`Ví dụ đoạn từ ${W1[0]} đến ${W1[1]}. Mỗi cung nối một cặp.`, `For example from ${W1[0]} to ${W1[1]}. Each arc joins a pair.`] : ["Cả mảng cũng không đủ số cặp.", "Even the whole array has too few pairs."], { w: sm ? W1 || [0, n - 1] : null, ok: !!W1 });
    push(1, ["Đếm cặp cho từng đoạn?", "Count pairs for each stretch?"], ["Có <b>O(n²)</b> đoạn. Quá chậm khi n = 100.000.", "There are <b>O(n²)</b> stretches. Too slow for n = 100,000."], {});
    push(2, ["Dài ra không bao giờ mất cặp", "Growing never loses a pair"], ["Đoạn đã tốt thì <b>kéo dài thêm vẫn tốt</b>. Bỏ bên trái thì số cặp chỉ giảm. Vậy dùng cửa sổ trượt.", "A good stretch <b>stays good when extended</b>. Dropping on the left only loses pairs. So slide a window."], { lines: [0] });
    T.forEach((t) => push(2, t.sh ? [`Đủ cặp: thêm ${t.add} đoạn`, `Enough pairs: ${t.add} more`] : [`Thêm ${A[t.i]}: có ${t.p} cặp`, `Add ${A[t.i]}: ${t.p} pair${es(t.p)}`], t.sh ? [`Có ${t.sh} đầu trái còn tốt, mỗi đầu kéo tới ${n - t.i} điểm cuối: ${t.sh} × ${n - t.i}. Tổng <b>${t.a}</b>.`, `${t.sh} left end${es(t.sh)} still good, each with ${n - t.i} right end${es(n - t.i)}: ${t.sh} × ${n - t.i}. Total <b>${t.a}</b>.`] : t.c ? [`${A[t.i]} ghép với ${t.c} bản đang có trong cửa sổ.`, `${A[t.i]} pairs with ${t.c} cop${t.c === 1 ? "y" : "ies"} in the window.`] : [`Chưa có ${A[t.i]} nào khác trong cửa sổ.`, `No other ${A[t.i]} in the window.`], { w: [t.l, t.i], ...t, on: true, lines: t.sh ? [3, 4, 5] : [1, 2] })); if (!T.length) push(2, ["Trượt cửa sổ", "Slide the window"], ["Mỗi số vào và ra đúng một lần.", "Each number enters and leaves once."], { lines: [1, 2, 3, 4, 5] });
    end([`Số đoạn tốt: <b>${num(answer)}</b>.`, `Good stretches: <b>${numE(answer)}</b>.`], ["Mỗi số vào, ra cửa sổ một lần: <b>O(n)</b>.", "Each number enters and leaves once: <b>O(n)</b>."], ["\"Ít nhất k\" và chỉ tăng khi dài ra? <b>Cửa sổ trượt</b>, đếm cả loạt.", "\"At least k\" and it only grows? <b>Sliding window</b>, count in bulk."], { w: sm ? W1 || [0, n - 1] : null, ok: !!W1, lines: [6] });
    return { answer, steps, A, k0: k, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, k0, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { y += 38; const top = y, w = st.w, inn = (i) => w && i >= w[0] && i <= w[1], kd = ["g0", "g3", "g4", "g2"], vs = [...new Set(A)], C = cells("a", A, (v, i) => (!w ? "" : inn(i) ? kd[vs.indexOf(v) % 4] + (st.on && i === st.i ? "!" : "") : st.sh && i >= st.l0 && i < st.l ? "red-" : st.sh && i > st.i ? "" : "-"), { max: 44 }); if (w) { for (let i = w[0]; i <= w[1]; i++) for (let j = i + 1; j <= w[1]; j++) if (A[i] === A[j]) { const nw = st.on && !st.sh && j === st.i; g.line(`p${i}_${j}`, C.X(i), top - 2, C.X(j), top - 2, { c: nw ? "g1" : "soft", w: nw ? 3 : 1.8, bend: Math.min(34, 8 + 6 * (j - i)) }); } if (w[1] >= w[0]) g.line("w", C.X(w[0]) - C.c / 2 + 3, y + 2, C.X(w[1]) + C.c / 2 - 3, y + 2, { c: st.ok ? "g2" : "g1", w: 3.2 }); if (st.sh) g.line("ext", C.X(st.i), y + 9, C.X(n - 1) + C.c / 2 - 3, y + 9, { c: "g2", w: 2.4, dash: true }); y += 16; } if (st.on) chips("z", [[`cặp: ${st.p}, cần ${k0}`, `pairs: ${st.p} of ${k0}`], [`đáp án: ${st.a}`, `answer: ${st.a}`]], (_, i) => (i ? (st.sh ? "g2!" : "g2") : st.p >= k0 ? "g1!" : ""), { size: 13 }); }
    if (st.done) ans([`${out} đoạn`, `${outE} stretch${answer === 1 ? "" : "es"}`]);
    g.text("floor", 0, y, "");
  },
};
