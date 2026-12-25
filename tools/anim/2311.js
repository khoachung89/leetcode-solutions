const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2311, Longest Binary Subsequence Less Than or Equal to K. Go from right to left. A zero makes the piece longer for free, and a one is cheapest when as few kept digits as possible stand to its right. So keep every zero, and keep a one while the value still fits. Viewers play, pause, step or scrub, switch language, change speed and try random short binary strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1010110", 10] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["1001010", 5] },
    ex1: { name: ["Toàn số 1", "All ones"], input: ["1111", 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 10), () => r(0, 1)).join(""), r(1, 40)];
  },
  code: [
    ["dài = 0,     giá = 0", "length = 0,     value = 0"],
    ["với mỗi chữ số c, từ phải sang trái:", "for each digit c, right to left:"],
    ["    c = 0:     dài += 1          (không tốn gì)", "    c = 0:     length += 1          (it is free)"],
    ["    c = 1 và giá + 2^dài ≤ k:     giá += 2^dài,     dài += 1", "    c = 1 and value + 2^length ≤ k:     value += 2^length,     length += 1"],
    ["trả về dài", "return length"],
  ],

  record([s, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, w = Array(n).fill(null), T = [], sm = n <= 12; let L = 0, V = 0; for (let i = n - 1; i >= 0; i--) { let ok = true; const c = L < 31 ? 2 ** L : Infinity, V0 = V, L0 = L; if (s[i] === "0") { w[i] = 0; L++; } else if (V + c <= k) { V += c; w[i] = c; L++; } else ok = false; if (sm) T.push({ i, d: s[i], c, ok, V0, V, L, L0 }); } const answer = L; let gl = 0, gv = 0; const gk = []; for (let i = 0; i < n; i++) { const q = gv * 2 + +s[i]; if (q <= k) { gv = q; gl++; gk.push(i); } } const kept = [...s].filter((_, i) => w[i] != null).join("");
    push(0, ["Giữ được nhiều chữ số nhất", "Keep as many digits as possible"], [`Bỏ bớt vài chữ số, giữ nguyên thứ tự, sao cho giá trị nhị phân <b>không quá ${num(k)}</b>. Số 0 ở đầu vẫn tính.`, `Drop some digits, keep the order, so that the binary value is <b>at most ${numE(k)}</b>. Leading zeros count.`], {});
    push(0, [`Giữ được ${num(answer)} chữ số`, `${numE(answer)} digit${es(answer)} can stay`], sm ? [`Đó là <b>${kept || "chuỗi rỗng"}</b>, giá trị ${num(V)}.`, `Namely <b>${kept || "the empty string"}</b>, with value ${numE(V)}.`] : ["Giữ mọi số 0 và vài số 1 bên phải.", "All zeros and a few ones on the right stay."], { from: 0, all: true });
    push(1, ["Lấy từ trái sang khi còn vừa?", "Take from the left while it fits?"], gl < answer ? [`Chỉ được <b>${num(gl)}</b>. Số 1 bên trái bị đẩy lên cao, tốn hết ngân sách.`, `That keeps only <b>${numE(gl)}</b>. A 1 on the left is pushed up and eats the whole budget.`] : ["Lần này đủ, nhưng số 1 bên trái thường bị <b>đẩy lên rất cao</b>.", "It works here, but a 1 on the left is often <b>pushed very high</b>."], { gk });
    push(2, ["Đi từ phải sang trái", "Go from right to left"], ["Số 1 có p chữ số được giữ ở bên phải thì đáng giá <b>2 mũ p</b>. Càng về bên phải càng rẻ. Số 0 thì <b>miễn phí</b>.", "A 1 with p kept digits on its right is worth <b>2 to the p</b>. Farther right is cheaper. A 0 is <b>free</b>."], { from: n, L: 0, V: [0, 0], lines: [0] });
    if (sm) T.forEach((t) => push(2, t.d === "0" ? ["Số 0: giữ luôn", "A 0: keep it"] : t.ok ? [`Số 1, giá ${num(t.c)}: giữ`, `A 1 worth ${numE(t.c)}: keep it`] : [`Số 1, giá ${num(t.c)}: bỏ`, `A 1 worth ${numE(t.c)}: drop it`], t.d === "0" ? [`Dài thêm mà giá trị vẫn là ${num(t.V)}. Độ dài: <b>${t.L}</b>.`, `Longer, and the value stays ${numE(t.V)}. Length: <b>${t.L}</b>.`] : t.ok ? [`${num(t.V0)} + ${num(t.c)} = ${num(t.V)} ≤ ${num(k)}. Độ dài: <b>${t.L}</b>.`, `${numE(t.V0)} + ${numE(t.c)} = ${numE(t.V)} ≤ ${numE(k)}. Length: <b>${t.L}</b>.`] : [`${num(t.V0)} + ${num(t.c)} = ${num(t.V0 + t.c)} vượt quá ${num(k)}.`, `${numE(t.V0)} + ${numE(t.c)} = ${numE(t.V0 + t.c)} is more than ${numE(k)}.`], { from: t.i, i: t.i, L: t.L, V: [num(t.V), numE(t.V)], lines: t.d === "0" ? [1, 2] : [1, 3] })); else push(2, ["Mỗi chữ số quyết định một lần", "One decision per digit"], ["Số 0 luôn giữ, số 1 giữ khi còn vừa.", "Zeros always stay, ones stay while they fit."], { lines: [1, 2, 3] });
    end([`Dài nhất <b>${num(answer)}</b> chữ số.`, `The longest has <b>${numE(answer)}</b> digit${es(answer)}.`], ["Quét một lượt: <b>O(n)</b>.", "One pass: <b>O(n)</b>."], ["Tham lam: lấy thứ <b>rẻ nhất</b> trước.", "Greedy: take the <b>cheapest</b> first."], { from: 0, all: true, lines: [4] });
    return { answer, steps, s: sm ? s : "", w, wS: w.map((v) => (v ? [num(v), numE(v)] : null)), n, sm, k0: num(k), k0E: numE(k), out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, w, wS, n, sm, k0, k0E, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const sw = 48, cw = Math.min(42, (W - sw - 8) / n), x0 = W / 2 - (sw + cw * n) / 2 + sw, X = (i) => x0 + (i + 0.5) * cw, yc = y + 40, yw = yc + 36; if (st.i != null) g.line("ar", X(st.i), y + 4, X(st.i), yc - 20, { c: "g1", w: 2.4, arrow: true }); g.text("l1", x0 - sw / 2, yc, ["chữ số", "digit"], { size: 12.5, c: "soft" }); g.text("l2", x0 - sw / 2, yw, ["giá", "worth"], { size: 12.5, c: "soft" }); for (let i = 0; i < n; i++) { const seen = st.from != null && i >= st.from, kp = w[i] != null, gg = st.gk, c = gg ? (gg.includes(i) ? "red" : "soft") : !seen ? "" : kp ? (s[i] === "1" ? "g1" : "g2") : "soft"; g.box("s" + i, X(i), yc, cw - 5, 34, { t: s[i], size: Math.min(17, cw * 0.55), bold: true, r: 6, c, fill: gg ? (gg.includes(i) ? "tint" : "none") : seen && !kp ? "none" : c ? "tint" : "pane", dash: (seen && !kp) || (!!gg && !gg.includes(i)), ink: (seen && !kp) || (!!gg && !gg.includes(i)) ? "soft" : undefined, on: st.i === i }); if (seen) g.text("w" + i, X(i), yw, kp ? (w[i] ? wS[i] : "0") : "✗", { size: w[i] > 99 ? 12 : 14, bold: true, c: kp ? (w[i] ? "g1" : "g2") : "red" }); } y = yw + 20; if (st.L != null && !st.done) chips("c", [[`dài: ${st.L}`, `length: ${st.L}`], [`giá trị: ${st.V[0]} (tối đa ${k0})`, `value: ${st.V[1]} (limit ${k0E})`]], (_, i) => (i ? "g1" : "g2"), { size: 13.5, h: 27 }); }
    if (st.done) ans([`${out} chữ số`, `${outE} digit${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
