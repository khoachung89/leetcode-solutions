const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3824, Minimum K to Reduce Array Within Limit. As k grows the number of steps falls and k² rises, so once k works every larger k works too: binary search the first one that does. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[9, 12, 5, 10]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 7, 5]] },
    ex1: { name: ["Chỉ một số nhỏ", "One small number"], input: [[1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 6), () => r(1, 12))];
  },
  code: [
    ["trái = 1,   phải = max(số lớn nhất, ⌈√n⌉)       (chắc chắn dùng được)", "lo = 1,   hi = max(largest number, ⌈√n⌉)       (certain to work)"],
    ["khi trái < phải:", "while lo < hi:"],
    ["    k = (trái + phải) / 2,   lần = tổng ⌈x / k⌉ của mọi x", "    k = (lo + hi) / 2,   steps = sum of ⌈x / k⌉ over all x"],
    ["    lần ≤ k²:   phải = k", "    steps ≤ k²:   hi = k"],
    ["    không thì:   trái = k + 1", "    otherwise:   lo = k + 1"],
    ["return trái", "return lo"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, H = Math.max(Math.max(...A), Math.ceil(Math.sqrt(n))), op = (k) => A.reduce((s, x) => s + Math.ceil(x / k), 0), log = []; let lo = 1, hi = H; while (lo < hi) { const k = (lo + hi) >> 1, c = op(k), ok = c <= k * k; const q = { k, c, ok, lo, hi }; if (ok) hi = k; else lo = k + 1; log.push({ ...q, lo2: lo, hi2: hi }); } const answer = lo, ca = op(answer), sm = (k) => A.slice(0, 8).map((x) => Math.ceil(x / k)).join(" + ") + (n > 8 ? " + …" : "");
    push(0, ["Trừ dần k cho tới khi không còn dương", "Subtract k until not positive"], ["Số x cần <b>⌈x / k⌉</b> lần trừ. Cộng số lần của mọi số trong mảng.", "A number x needs <b>⌈x / k⌉</b> subtractions. Add these up over the array."], { k: Math.min(2, H) });
    push(0, ["Tìm k nhỏ nhất có tổng ≤ k²", "The least k with total ≤ k²"], [`Đáp án <b>${num(answer)}</b>: cần ${num(ca)} lần, và ${num(answer)}² = ${num(answer * answer)}.`, `The answer is <b>${numE(answer)}</b>: it takes ${numE(ca)}, and ${numE(answer)}² = ${numE(answer * answer)}.`], { k: answer });
    push(1, ["Thử k = 1, 2, 3, …?", "Try k = 1, 2, 3, …?"], ["Mỗi lần thử phải đi hết mảng. Có <b>cách bỏ qua nhiều k</b> cùng lúc.", "Each try walks the whole array. We can <b>rule out many k at once</b>."], {});
    push(1, ["Có giá trị k nào sai xen giữa không?", "Could a bad k hide among good ones?"], ["Không. k tăng thì số lần trừ <b>giảm hoặc giữ nguyên</b>, còn k² <b>tăng</b>. Đã đúng thì đúng mãi.", "No. As k grows the steps <b>fall or stay</b> while k² <b>rises</b>. Once true, always true."], {});
    push(2, ["Khoảng cần tìm", "The search range"], [`k = ${num(H)} chắc chắn được: mỗi số chỉ cần 1 lần, tổng ${n} ≤ ${num(H * H)}.`, `k = ${numE(H)} surely works: each number needs 1 step, ${n} ≤ ${numE(H * H)}.`], { lo: 1, hi: H, lines: [0] });
    log.slice(0, 10).forEach((l) => push(2, [`k = ${num(l.k)}: ${num(l.c)} ${l.ok ? "≤" : ">"} ${num(l.k * l.k)}`, `k = ${numE(l.k)}: ${numE(l.c)} ${l.ok ? "≤" : ">"} ${numE(l.k * l.k)}`], l.ok ? [`Được. Đáp án là ${num(l.k)} hoặc <b>nhỏ hơn</b>.`, `It works. The answer is ${numE(l.k)} or <b>smaller</b>.`] : [`Không được. Mọi k tới ${num(l.k)} đều sai, tìm <b>lớn hơn</b>.`, `It fails. Every k up to ${numE(l.k)} is bad; look <b>higher</b>.`], { lo: l.lo, hi: l.hi, k: l.k, cut: l.ok ? 1 : -1, lines: [2, l.ok ? 3 : 4] }));
    end([`k nhỏ nhất là <b>${num(answer)}</b>.`, `The smallest k is <b>${numE(answer)}</b>.`], ["Khoảng 17 lần thử, mỗi lần đi hết mảng: <b>O(n log M)</b>.", "About 17 tries, each one pass: <b>O(n log M)</b>."], ["Sai sai sai rồi đúng mãi? <b>Tìm nhị phân trên đáp án</b>.", "False, false, then true forever? <b>Binary search the answer</b>."], { lo: answer, hi: answer, k: answer, lines: [5] });
    return { answer, steps, A, H, V: Array.from({ length: Math.min(H, 24) }, (_, i) => op(i + 1) <= (i + 1) ** 2) };
  },

  draw(st, g, { A, H, V, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const L = [A]; if (st.k) L.push(A.map((x) => Math.ceil(x / st.k))); table("t", L, (v, i) => (i ? "g1" : "g0"), { side: [["nums", "nums"], ["số lần", "steps"]], sw: 46, max: 54, h: 36 });
    if (st.k) { const c = L[1].reduce((a, b) => a + b, 0), ok = c <= st.k * st.k; chips("c", [`k = ${st.k}`, [`tổng ${c} ${ok ? "≤" : ">"} ${st.k * st.k}`, `total ${c} ${ok ? "≤" : ">"} ${st.k * st.k}`]], (v, i) => (i ? (ok ? "g2!" : "red!") : "g3")); }
    if (st.lo && H <= 24) { note("ln", ["các giá trị k (mờ: đã loại)", "values of k (faded: ruled out)"], { size: 13 }); const c = cells("l", V.map((_, i) => i + 1), (v) => (v < st.lo || v > st.hi ? "-" : v === st.k ? (st.done || V[v - 1] ? "g2#" : "red#") : "g3"), { max: 40, h: 34, idx: false }); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
