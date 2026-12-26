const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3452, Sum of Good Numbers. Each element is compared with just two others, k places to the left and k places to the right, and a missing side counts as passed. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 2, 1, 5, 4], 2] },
    ex1: { name: ["Hai phần tử", "Two elements"], input: [[2, 1], 1] },
    ex2: { name: ["Bằng nhau thì không tốt", "Equal is not good"], input: [[4, 4, 7, 4, 7, 1], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 8); return [arr(n, () => r(1, 12)), r(1, n >> 1)];
  },
  code: [
    "total = 0",
    "for i, x in enumerate(nums):",
    "    left = i - k < 0 or x > nums[i - k]",
    "    right = i + k >= n or x > nums[i + k]",
    "    if left and right:",
    "        total += x",
    "return total",
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, good = [], S = []; let s = 0; A.forEach((x, i) => { const l = i - k < 0 ? null : A[i - k], q = i + k >= n ? null : A[i + k], lo = l === null || x > l, ro = q === null || x > q; if (lo && ro) { good.push(i); s += x; } S.push({ i, x, l, q, lo, ro, s, good: [...good] }); });
    const answer = s, plain = A.reduce((t, x, i) => (A.some((v, j) => Math.abs(i - j) === k && v >= x) ? t : t + x), 0); if (plain !== answer) throw new Error("recorded run differs from checking all pairs");
    const peak = A.map((_, i) => i).filter((i) => (i === 0 || A[i] > A[i - 1]) && (i === n - 1 || A[i] > A[i + 1])), ps = peak.reduce((t, i) => t + A[i], 0), sum = (l, f) => l.map((i) => f(A[i])).join(" + ") || "0", fin = { i: -1, good };
    push(0, [`So với số cách ${num(k)} ô hai bên`, `Compare with ${numE(k)} place${es(k)} away on each side`], [`Một số là <b>tốt</b> nếu nó <b>lớn hơn hẳn</b> số cách nó ${num(k)} ô về bên trái và bên phải. Bên nào không có số thì coi như đạt. Tính tổng các số tốt.`, `A number is <b>good</b> if it is <b>strictly greater</b> than the numbers ${numE(k)} place${es(k)} to its left and right. A side with no number counts as passed. Add up the good numbers.`], { i: -1, good: [] });
    push(0, [`Tổng các số tốt: ${num(answer)}`, `Sum of the good numbers: ${numE(answer)}`], [good.length ? `${sum(good, num)}${good.length > 1 ? ` = <b>${num(answer)}</b>` : ""}.` : "Không có số nào tốt.", good.length ? `${sum(good, numE)}${good.length > 1 ? ` = <b>${numE(answer)}</b>` : ""}.` : "No number is good."], fin);
    push(1, k > 1 && ps !== answer ? [`So với hai số ngay cạnh: ${num(ps)}, sai`, `The two next-door numbers give ${numE(ps)}: wrong`] : ["Coi chừng ra ngoài mảng", "Beware of leaving the array"], k > 1 && ps !== answer ? [`Đọc vội thì tưởng là tìm đỉnh: ${sum(peak, num)} = ${num(ps)}. Nhưng đề so với số cách <b>${num(k)} ô</b>, đáp án là ${num(answer)}.`, `At a glance it looks like finding peaks: ${sum(peak, numE)} = ${numE(ps)}. But the comparison is <b>${numE(k)} places</b> away, and the answer is ${numE(answer)}.`] : [`Ô 0 không có số nào ở bên trái. Trong Python, <b>nums[−${num(k)}]</b> không báo lỗi mà lấy nhầm số ở cuối mảng.`, `Cell 0 has nothing on its left. In Python <b>nums[−${numE(k)}]</b> gives no error: it silently reads from the end of the array.`], k > 1 && ps !== answer ? { i: -1, good: [], wrong: peak } : { i: 0, good: [], ask: 1 });
    push(1, ["Hỏi “có số ở đó không” trước", "First ask whether a number is there"], ["Viết: <b>không có số bên trái, hoặc</b> lớn hơn số bên trái. Vế đầu đúng thì vế sau không được đọc tới, nên không bao giờ ra ngoài mảng.", "Write: <b>no number on the left, or</b> greater than it. When the first part holds, the second is never read, so we never leave the array."], { i: -1, good: [] });
    push(2, ["Tổng bắt đầu từ 0", "The total starts at 0"], ["Xét từng số từ trái sang.", "Go through the numbers from left to right."], { i: -1, good: [], s: 0, lines: [0] });
    S.forEach((q) => { const ok = q.lo && q.ro, side = (v, f, z) => (v === null ? z : q.x > v ? `${f(q.x)} > ${f(v)}` : q.x === v ? `${f(q.x)} = ${f(v)}` : `${f(q.x)} < ${f(v)}`); push(2, ok ? [`Số ${num(q.x)} ở ô ${q.i}: tốt, cộng vào`, `${numE(q.x)} in cell ${q.i}: good, add it`] : [`Số ${num(q.x)} ở ô ${q.i}: không tốt`, `${numE(q.x)} in cell ${q.i}: not good`], [`Trái: ${side(q.l, num, "không có số")}. Phải: ${side(q.q, num, "không có số")}.${(q.l === q.x && q.l !== null) || (q.q === q.x && q.q !== null) ? " Bằng nhau là <b>không đạt</b>." : ""}`, `Left: ${side(q.l, numE, "no number")}. Right: ${side(q.q, numE, "no number")}.${(q.l === q.x && q.l !== null) || (q.q === q.x && q.q !== null) ? " Being equal <b>does not pass</b>." : ""}`], { i: q.i, good: q.good, s: q.s, cmp: 1, lo: q.lo, ro: q.ro, lines: ok ? [1, 2, 3, 4, 5] : [1, 2, 3, 4] }); });
    end([`Tổng các số tốt là <b>${num(answer)}</b>.`, `The good numbers add up to <b>${numE(answer)}</b>.`], ["Mỗi số so với nhiều nhất hai số khác: <b>O(n)</b>.", "Each number is compared with at most two others: <b>O(n)</b>."], ["Khi so với hàng xóm, viết <b>kiểm tra biên trước</b>, nối bằng “hoặc”. Và đọc kỹ: lớn hơn hẳn hay lớn hơn hoặc bằng?", "When comparing with neighbours, put the <b>bounds check first</b>, joined by “or”. And read closely: strictly greater, or equal too?"], { ...fin, s: answer, lines: [6] });
    return { answer, steps, A, k, n, as: num(answer) };
  },

  draw(st, g, { A, k, n, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 44; const R = cells("a", A, (v, i) => (st.wrong ? (st.wrong.includes(i) ? "red" : "g0") : i === st.i ? (st.cmp ? (st.lo && st.ro ? "g2#" : "red") : "g1#") : st.good.includes(i) ? "g2" : i < st.i || st.done ? "soft" : "g0"), { max: 50 }), top = R.y - R.h / 2 - 3;
    if (st.i >= 0) for (const d of [-k, k]) { const j = st.i + d; if (j < 0 || j >= n) continue; const ok = A[st.i] > A[j], a = Math.min(st.i, j), b = Math.max(st.i, j); g.line("arc" + (d < 0 ? "l" : "r"), R.X(a) + (d > 0 ? 5 : 0), top, R.X(b) - (d < 0 ? 5 : 0), top, { bend: 30, c: st.ask ? "g1" : ok ? "g2" : "red", w: 2.6 }); }
    y += 4; const side = (j) => (j < 0 || j >= n ? null : A[j]), show = (v, l) => (v === null ? [`${l[0]}: không có`, `${l[1]}: none`] : [`${l[0]}: ${v}`, `${l[1]}: ${v}`]);
    if (st.i >= 0) chips("c", [show(side(st.i - k), ["trái", "left"]), show(side(st.i + k), ["phải", "right"])], (v, q) => (st.ask ? "line" : (q ? st.ro : st.lo) ? "g2" : "red"), { min: 110 }); else if (st.s !== undefined) y += 40;
    if (st.s !== undefined) note("s", [`tổng: ${st.s}`, `total: ${st.s}`], { size: 15.5, bold: true, c: "g2" });
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
