const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3576, Transform Array to All Equal Elements. Fix a target and walk from the left. Once everything before i is right, only the pair (i, i + 1) can still repair i, so each move is forced and the count is the minimum. Viewers play, pause, step or scrub, switch language, change speed and try random rows of 1 and −1.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-1, 1, 1, -1, 1, 1], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, -1, 1, -1, 1], 3] },
    ex1: { name: ["Không thể", "Impossible"], input: [[-1, -1, -1, 1, 1, 1], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 9); return [arr(n, () => (r(0, 1) ? 1 : -1)), r(1, Math.ceil(n / 2))];
  },
  code: [
    ["với đích = 1,   rồi đích = −1:", "for target = 1,   then target = −1:"],
    ["    a = bản sao của nums,   số lần = 0", "    a = copy of nums,   ops = 0"],
    ["    với i = 0 … n − 2:", "    for i = 0 … n − 2:"],
    ["        nếu a[i] ≠ đích:   đổi dấu a[i] và a[i + 1],   số lần += 1", "        if a[i] ≠ target:   flip a[i] and a[i + 1],   ops += 1"],
    ["    nếu a[n − 1] = đích và số lần ≤ k:   return đúng", "    if a[n − 1] = target and ops ≤ k:   return true"],
    ["return sai", "return false"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, R = []; let answer = false; for (const t of [1, -1]) { const a = [...A], S = []; let o = 0; for (let i = 0; i < n - 1; i++) { const f = a[i] !== t; if (f) { a[i] = -a[i]; a[i + 1] = -a[i + 1]; o++; } if (S.length < 10 && n < 16) S.push({ i, f, a: [...a], o }); } const ok = a[n - 1] === t; R.push({ t, S, o, ok, a: n < 16 ? a : [], yes: ok && o <= k }); if (ok && o <= k) { answer = true; break; } } const nm = (t) => (t > 0 ? "1" : "−1"), w = R.find((q) => q.yes);
    push(0, ["Làm mọi số bằng nhau", "Make all the numbers equal"], [`Mỗi lần đổi dấu <b>hai số kề nhau</b>. Được nhiều nhất <b>${num(k)}</b> lần.`, `Each move flips the signs of <b>two neighbors</b>. At most <b>${numE(k)}</b> move${es(k)}.`], { a: A });
    push(0, answer ? ["Ở đây làm được", "Here it can be done"] : ["Ở đây không làm được", "Here it cannot be done"], answer ? [`Thành toàn ${nm(w.t)} sau ${num(w.o)} lần.`, `All become ${nm(w.t)} after ${numE(w.o)} move${es(w.o)}.`] : ["Cả hai đích đều không đạt trong số lần cho phép.", "Neither target is reached within the limit."], { a: A });
    push(1, ["Thử mọi chuỗi thao tác?", "Try every series of moves?"], ["Bùng nổ. Mà đổi cùng một cặp hai lần thì <b>như chưa đổi</b>.", "They explode. And flipping one pair twice <b>does nothing</b>."], { a: A });
    push(1, ["Chỉ thử đích nào có nhiều hơn?", "Only try the more common value?"], ["Chưa chắc! Mỗi lần đổi hai số nên có đích <b>không bao giờ đạt được</b>. Phải thử cả hai.", "Not safe! Moves change two at a time, so a target may be <b>unreachable</b>. Try both."], { a: A });
    push(2, ["Đi từ trái, bị ép từng bước", "From the left, every step is forced"], ["Các số trước i đã đúng. Muốn sửa số i mà không phá chúng, chỉ còn <b>cặp (i, i + 1)</b>.", "Everything before i is right. To repair i without harm, only <b>the pair (i, i + 1)</b> is left."], { a: A, t: 1, o: 0, i: -1, lines: [0, 1] });
    R.forEach((q, qi) => { if (qi) push(2, [`Thử đích ${nm(q.t)}`, `Try target ${nm(q.t)}`], ["Bắt đầu lại từ mảng gốc.", "Start again from the original array."], { a: A, t: q.t, o: 0, i: -1, lines: [0, 1] }); q.S.forEach((s) => push(2, s.f ? [`Vị trí ${s.i} sai: đổi cặp`, `Position ${s.i} is wrong: flip the pair`] : [`Vị trí ${s.i} đã đúng`, `Position ${s.i} is right`], s.f ? [`Đổi dấu vị trí ${s.i} và ${s.i + 1}. Đã dùng <b>${s.o}</b> lần.`, `Flip positions ${s.i} and ${s.i + 1}. <b>${s.o}</b> used.`] : ["Bỏ qua, sang số tiếp theo.", "Move on to the next."], { a: s.a, t: q.t, o: s.o, i: s.i, f: s.f, lines: [2, 3] })); push(2, q.yes ? [`Đích ${nm(q.t)}: được`, `Target ${nm(q.t)}: yes`] : [`Đích ${nm(q.t)}: không được`, `Target ${nm(q.t)}: no`], !q.ok ? ["Số cuối <b>vẫn sai</b> và không còn cặp nào để đổi.", "The last number is <b>still wrong</b> with no pair left."] : q.yes ? [`Số cuối đúng, dùng ${num(q.o)} ≤ ${num(k)} lần.`, `The last one is right, with ${numE(q.o)} ≤ ${numE(k)}.`] : [`Số cuối đúng nhưng cần ${num(q.o)} > ${num(k)} lần.`, `The last one is right but it takes ${numE(q.o)} > ${numE(k)}.`], { a: q.a, t: q.t, o: q.o, i: n - 1, v: q.yes ? 1 : -1, lines: [4] }); });
    end([answer ? "<b>Làm được</b>." : "<b>Không làm được</b>.", answer ? "<b>Possible</b>." : "<b>Impossible</b>."], ["Hai lượt duyệt: <b>O(n)</b>.", "Two passes: <b>O(n)</b>."], ["Đi từ một đầu, xem mỗi bước có <b>bị ép</b> không. Bị ép thì tham lam là đúng.", "Start at one end and ask if each step is <b>forced</b>. If so, greedy is right."], { a: R.at(-1).a, t: R.at(-1).t, o: R.at(-1).o, i: n, lines: [answer ? 4 : 5] });
    return { answer, steps, A, k, n };
  },

  draw(st, g, { A, k, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 15) note("b", ["(mảng quá dài để vẽ)", "(too long to draw)"]); else { const sg = (v) => (v > 0 ? "1" : "−1"), mc = Math.min(50, (W - 10) / n); if (st.t != null) { note("n0", ["mảng gốc", "original"], { size: 13 }); cells("o", A.map(sg), (v, i) => (A[i] > 0 ? "g0" : "g1") + "-", { max: mc, h: 30, idx: false, size: 14 }); note("n1", ["đang có", "now"], { size: 13 }); } const q = cells("a", st.a.map(sg), (v, i) => (st.a[i] > 0 ? "g0" : "g1") + (st.f && (i === st.i || i === st.i + 1) ? "!" : !st.f && i === st.i ? "!" : ""), { max: mc, h: 42, size: 18 }); if (st.t != null) { const c2 = Math.min(mc, (W - 14) / n); if (st.f) g.box("fr", (q.X(st.i) + q.X(st.i + 1)) / 2, q.y, 2 * c2 + 1, 50, { r: 9, fill: "none", c: "g2", on: true, layer: 2 }); st.a.forEach((v, i) => { if (i <= st.i) g.text("k" + i, q.X(i), y + 4, v === st.t ? "✓" : "✗", { size: 14, bold: true, c: v === st.t ? "g2" : "red" }); }); y += 16; if (!st.done) chips("z", [[`đích: ${sg(st.t)}`, `target: ${sg(st.t)}`], [`đã đổi: ${st.o} / ${k}`, `flips: ${st.o} / ${k}`]], (_, i) => (i ? (st.o > k ? "red" : "g4") : st.t > 0 ? "g0" : "g1")); } else note("n", ["xanh: 1; cam: −1", "blue: 1; orange: −1"], { size: 13 }); }
    if (st.done) ans(answer ? ["Được", "true"] : ["Không được", "false"]);
    g.text("floor", 0, y, "");
  },
};
