const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4074, Maximum Product Pair With Target Sum. Once the sum is fixed, the partner of x must be target − x, so a table from value to index finds it at once; keep the pair with the largest product. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 9, 5, 5, 4, 6], 10] },
    ex1: { name: ["Có số âm", "With negatives"], input: [[-3, -1, 4, 2], 1] },
    ex2: { name: ["Không có cặp", "No pair"], input: [[3, 3, 5], 6] },
  },
  raw: (x) => x,
  expected: (c) => c.output,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const A = arr(r(3, 8), () => r(-6, 12)), i = r(0, A.length - 1), j = (i + 1) % A.length; return [A, A[i] + A[j]];
  },
  code: [
    "first = {}          # value -> index",
    "for i, x in enumerate(nums):",
    "    first.setdefault(x, i)",
    "best, ans = None, [-1, -1]",
    "for i, x in enumerate(nums):",
    "    y = target - x",
    "    if x > y and y in first and (best is None or x*y > best):",
    "        best, ans = x*y, [i, first[y]]",
    "return ans",
  ],

  record([A, T]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const first = new Map(); A.forEach((x, i) => { if (!first.has(x)) first.set(x, i); });
    let best = null, answer = [-1, -1], firstPair = null; const S = [];
    A.forEach((x, i) => { const v = T - x, has = first.has(v); let kind = x <= v ? "small" : !has ? "none" : best === null || x * v > best ? "up" : "low"; if (kind === "up") { best = x * v; answer = [i, first.get(v)]; } if (!firstPair && x > v && has) firstPair = [i, first.get(v)]; S.push({ i, x, v, kind, best, a: [...answer] }); });
    let plain = null; A.forEach((x, i) => A.forEach((v, j) => { if (i !== j && x > v && x + v === T && (plain === null || x * v > plain)) plain = x * v; }));
    if (plain !== best || (best !== null && (A[answer[0]] + A[answer[1]] !== T || A[answer[0]] <= A[answer[1]]))) throw new Error("recorded run differs from trying every pair");
    const ok = best !== null, p = (v, f) => v < 0 ? `(${f(v)})` : f(v), mul = (a, b, f) => `${p(a, f)} × ${p(b, f)} = ${f(a * b)}`, plus = (a, b, f) => `${p(a, f)} + ${p(b, f)}`, bad = ok && A[firstPair[0]] * A[firstPair[1]] !== best, none = { a: [-1, -1] };
    push(0, [`Hai số cộng lại bằng ${num(T)}, tích lớn nhất`, `Two numbers summing to ${numE(T)}, largest product`], ["Số thứ nhất phải <b>lớn hơn hẳn</b> số thứ hai. Trả về <b>hai chỉ số</b> theo thứ tự đó, hoặc [−1, −1].", "The first must be <b>strictly larger</b> than the second. Return the <b>two indexes</b> in that order, or [−1, −1]."], none);
    push(0, ok ? [`Đáp án: chỉ số ${answer[0]} và ${answer[1]}`, `Answer: indexes ${answer[0]} and ${answer[1]}`] : ["Không có cặp nào: [−1, −1]", "No pair: [−1, −1]"], ok ? [`${plus(A[answer[0]], A[answer[1]], num)} = ${num(T)} và <b>${mul(A[answer[0]], A[answer[1]], num)}</b>.`, `${plus(A[answer[0]], A[answer[1]], numE)} = ${numE(T)} and <b>${mul(A[answer[0]], A[answer[1]], numE)}</b>.`] : ["Không có hai số nào vừa đủ tổng, vừa hơn hẳn nhau.", "No two numbers have the right sum with one strictly larger."], { a: answer });
    push(1, bad ? ["Cái bẫy: lấy cặp đầu tiên gặp", "The trap: take the first pair found"] : ["Thử mọi cặp?", "Try every pair?"], bad ? [`${plus(A[firstPair[0]], A[firstPair[1]], num)} = ${num(T)} đúng tổng, nhưng tích chỉ ${num(A[firstPair[0]] * A[firstPair[1]])}. Phải xét <b>mọi cặp</b>; hai vòng lặp thì tốn O(n²).`, `${plus(A[firstPair[0]], A[firstPair[1]], numE)} = ${numE(T)} has the right sum, but the product is only ${numE(A[firstPair[0]] * A[firstPair[1]])}. We must see <b>all pairs</b>; two loops cost O(n²).`] : ["Hai vòng lặp tốn <b>O(n²)</b>, và phần lớn các cặp sai tổng ngay từ đầu.", "Two loops cost <b>O(n²)</b>, and most pairs have the wrong sum anyway."], bad ? { a: firstPair, wrong: true } : none);
    push(1, ["Biết x là biết bạn của nó", "Knowing x fixes its partner"], [`Tổng đã cố định, nên bạn của x chỉ có thể là <b>${num(T)} − x</b>. Chỉ cần hỏi: số đó có trong mảng không, ở đâu?`, `The sum is fixed, so the partner of x can only be <b>${numE(T)} − x</b>. Just ask: is it in the array, and where?`], none);
    push(2, ["Ghi lại mỗi giá trị nằm ở đâu", "Note where each value is"], ["Bảng <b>first</b>: giá trị → chỉ số đầu tiên. Tra một lần là xong.", "The table <b>first</b>: value → its first index. One look-up is enough."], { ...none, map: true, lines: [0, 1, 2] });
    S.forEach(({ i, x, v, kind, best: b, a }) => push(2, { small: [x === v ? `x = ${num(x)}: bạn cũng là ${num(v)}, bỏ qua` : `x = ${num(x)} < ${num(v)}: bỏ qua`, x === v ? `x = ${numE(x)}: partner is ${numE(v)} too, skip` : `x = ${numE(x)} < ${numE(v)}: skip`], none: [`x = ${num(x)}: không có số ${num(v)}`, `x = ${numE(x)}: there is no ${numE(v)}`], up: [`x = ${num(x)}, bạn ${num(v)}: tích ${num(x * v)}, giữ lại`, `x = ${numE(x)}, partner ${numE(v)}: product ${numE(x * v)}, keep`], low: [`x = ${num(x)}, bạn ${num(v)}: tích ${num(x * v)}, không hơn`, `x = ${numE(x)}, partner ${numE(v)}: product ${numE(x * v)}, no better`] }[kind], { small: [x === v ? "x phải <b>lớn hơn hẳn</b> bạn của nó; bằng nhau không được." : "x phải là số lớn. Cặp này, nếu có, sẽ xét khi x là số kia.", x === v ? "x must be <b>strictly larger</b> than its partner; equal is not allowed." : "x must be the larger one. This pair, if it exists, is seen from the other number."], none: [`Bảng không có ${num(v)}, nên x không có bạn.`, `The table has no ${numE(v)}, so x has no partner.`], up: [`Bảng cho biết ${num(v)} ở chỉ số ${first.get(v)}. Cặp tốt nhất: <b>[${i}, ${first.get(v)}]</b>.`, `The table says ${numE(v)} is at index ${first.get(v)}. Best pair: <b>[${i}, ${first.get(v)}]</b>.`], low: [`Tích tốt nhất vẫn là ${num(b)}.`, `The best product is still ${numE(b)}.`] }[kind], { i, j: kind === "up" || kind === "low" ? first.get(v) : -1, q: v, kind, map: true, a, b: b === null ? null : num(b), lines: kind === "up" ? [4, 5, 6, 7] : [4, 5, 6] }));
    end(ok ? [`<b>[${answer.join(", ")}]</b>: ${mul(A[answer[0]], A[answer[1]], num)}.`, `<b>[${answer.join(", ")}]</b>: ${mul(A[answer[0]], A[answer[1]], numE)}.`] : ["<b>[−1, −1]</b>: không có cặp hợp lệ.", "<b>[−1, −1]</b>: no valid pair."], ["Hai lượt đi qua mảng, tra bảng O(1): thời gian <b>O(n)</b>, bộ nhớ <b>O(n)</b>.", "Two passes with O(1) look-ups: time <b>O(n)</b>, memory <b>O(n)</b>."], ["Tổng cố định thì <b>biết một số là biết số kia</b>: dùng bảng băm, giống bài 1 (Two Sum).", "With a fixed sum, <b>one number fixes the other</b>: use a hash table, as in problem 1 (Two Sum)."], { a: answer, map: true, b: ok ? num(best) : null, lines: [8] });
    return { answer, steps, V: A.map(num), M: [...first].map(([v, i]) => [num(v), i, v]), T: num(T), as: ok ? `[${answer.join(", ")}]` : "[−1, −1]" };
  },

  draw(st, g, { V, M, T, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("t", ["đích = " + T, "target = " + T], { size: 15, bold: true, c: "g3" });
    const act = st.i !== undefined;
    cells("a", V, (v, i) => (act ? (i === st.i ? "g1#" : i === st.j ? "g1!" : st.a.includes(i) ? "g2" : "g0") : st.a.includes(i) ? (st.wrong ? "red#" : "g2#") : "g0"), { max: 52 });
    y += 6;
    if (st.map) { note("m", ["first: giá trị → chỉ số", "first: value → index"], { size: 13.5 }); chips("k", M.map(([v, i]) => `${v} → ${i}`), (t, k) => (act && M[k][2] === st.q ? (st.kind === "small" ? "soft" : "g1!") : "g0"), { size: 14 }); }
    if (act) { const s = String(st.q).replace("-", "−"); note("q", [`bạn của x là ${T} − x = ${s}`, `partner of x: ${T} − x = ${s}`], { size: 14, bold: true, c: "g1" }); }
    if (act) note("b", st.b != null ? [`tích tốt nhất: ${st.b} (chỉ số ${st.a.join(", ")})`, `best product: ${st.b} (indexes ${st.a.join(", ")})`] : ["chưa có cặp nào", "no pair yet"], { size: 14, bold: true, c: st.b != null ? "g2" : "soft" });
    if (st.done) ans(as);
    g.text("floor", 0, y, "");
  },
};
