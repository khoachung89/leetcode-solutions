const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3514, Number of Unique XOR Triplets II. Every XOR stays below 2,048, so a set of results is just a row of switches. First switch on all pairs, then XOR each lit pair with a third number, instead of trying all triples. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 9, 12]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[6, 7, 8, 9]] },
    ex1: { name: ["Hai số", "Two numbers"], input: [[1, 3]] },
    ex2: { name: ["Lũy thừa của 2", "Powers of two"], input: [[1, 2, 4, 8]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => r(1, 15))];
  },
  code: [
    ["giá trị = các số khác nhau", "values = the distinct numbers"],
    ["với mọi cặp a, b trong giá trị (được trùng):   bật cặp[a xor b]", "for every a, b in values (may repeat):   switch on pair[a xor b]"],
    ["với mỗi p có cặp[p] đang bật:", "for each p with pair[p] on:"],
    ["    với mỗi c trong giá trị:   bật ba[p xor c]", "    for each c in values:   switch on triple[p xor c]"],
    ["đáp án = số ô đang bật trong ba", "answer = switches on in triple"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const U = [...new Set(A)].sort((a, b) => a - b), m = U.length; let z = 1; while (z <= U.at(-1)) z *= 2; const P = Array(z).fill(false), R = Array(z).fill(false), sm = z <= 16 && m <= 8, T1 = [], T2 = []; U.forEach((a, i) => { const nw = []; U.slice(i).forEach((b) => { P[a ^ b] = true; nw.push(a ^ b); }); if (sm) T1.push({ a, nw, P: [...P] }); }); U.forEach((c) => { const nw = []; P.forEach((on, p) => { if (on) { if (!R[p ^ c]) nw.push(p ^ c); R[p ^ c] = true; } }); if (sm) T2.push({ c, nw, R: [...R] }); }); const answer = R.filter((v) => v).length, n = A.length, pc = P.filter((v) => v).length, x3 = U[Math.min(2, m - 1)], x2 = U[Math.min(1, m - 1)], x1 = U[0], c3 = m * m * m;
    push(0, ["Lấy ba số rồi xor với nhau", "Take three numbers and XOR them"], [`Được lấy trùng. Ví dụ ${num(x1)} xor ${num(x2)} xor ${num(x3)} = <b>${num(x1 ^ x2 ^ x3)}</b>.`, `Repeats are allowed. For example ${numE(x1)} xor ${numE(x2)} xor ${numE(x3)} = <b>${numE(x1 ^ x2 ^ x3)}</b>.`], {});
    push(0, [`Có ${num(answer)} kết quả khác nhau`, `${numE(answer)} different result${es(answer)}`], ["Đếm <b>giá trị khác nhau</b>, không đếm số bộ ba.", "Count <b>distinct values</b>, not triples."], { R: sm ? [...R] : null });
    push(1, ["Thử mọi bộ ba?", "Try every triple?"], ["Với 1.500 số có khoảng <b>560 triệu</b> bộ ba.", "With 1,500 numbers there are about <b>560 million</b> triples."], {});
    push(1, ["Số trùng có cần giữ không?", "Do duplicates matter?"], ["Không. Vì được chọn lại cùng một số, <b>chỉ cần tập giá trị khác nhau</b>.", "No. Since a number may be reused, <b>the set of distinct values is enough</b>."], {});
    push(2, [`Mọi kết quả đều nhỏ hơn ${num(z)}`, `Every result is below ${numE(z)}`], ["Vậy tập kết quả chỉ là <b>một dãy công tắc</b>. Bật bao nhiêu lần cũng thế.", "So a set of results is <b>a row of switches</b>. Switching twice changes nothing."], { lines: [0] });
    T1.forEach((t, i) => push(2, [`Cặp bắt đầu bằng ${num(t.a)}`, `Pairs starting with ${numE(t.a)}`], i ? [`${num(t.a)} xor với chính nó và các số lớn hơn: bật <b>${t.nw.map((v) => num(v)).join("; ")}</b>.`, `${numE(t.a)} XOR itself and larger ones: switch on <b>${t.nw.map((v) => numE(v)).join("; ")}</b>.`] : [`Xor với chính nó là 0. Bật <b>${t.nw.map((v) => num(v)).join("; ")}</b>.`, `XOR with itself is 0. Switch on <b>${t.nw.map((v) => numE(v)).join("; ")}</b>.`], { P: t.P, np: t.nw, a: t.a, lines: [1] }));
    T2.forEach((t) => push(2, [`Thêm số thứ ba: ${num(t.c)}`, `Add a third number: ${numE(t.c)}`], t.nw.length ? [`Lấy từng cặp đang bật xor ${num(t.c)}. Bật thêm <b>${num(t.nw.length)}</b> ô.`, `XOR each lit pair with ${numE(t.c)}. That lights <b>${numE(t.nw.length)}</b> more.`] : ["Mọi ô bật ra đều <b>đã sáng rồi</b>.", "Everything it hits is <b>already lit</b>."], { P: sm ? [...P] : null, R: t.R, nr: t.nw, a: t.c, lines: [2, 3] }));
    end([`Có <b>${num(answer)}</b> giá trị khác nhau.`, `<b>${numE(answer)}</b> distinct value${es(answer)}.`], [`Chỉ ${num(pc)} · ${num(m)} phép xor ở bước hai thay vì xét ba vòng lặp: <b>O(m² + 2048 · m)</b>.`, `Only ${numE(pc)} · ${numE(m)} XORs in step two, not three nested loops: <b>O(m² + 2048 · m)</b>.`], ["Miền giá trị trung gian <b>nhỏ</b>? Gộp thành tập rồi mới ghép tiếp.", "Intermediate values in a <b>small range</b>? Collapse them into a set, then combine."], { P: sm ? [...P] : null, R: sm ? [...R] : null, lines: [4] });
    return { answer, steps, A, U, z, sm };
  },

  draw(st, g, { A, U, z, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { cells("a", A, (v, i) => (A.indexOf(v) < i ? "-~" : v === st.a ? "g3!" : "g3"), { idx: false, max: 42, h: 34 }); const strip = (key, w, S, nw, col) => { y += 4; note(key + "h", w, { size: 13 }); const k = Math.min(8, z); for (let q = 0; q < z; q += k) cells(key + q, Array.from({ length: k }, (_, i) => q + i), (_, i) => (S && S[q + i] ? col + (nw && nw.includes(q + i) ? "!" : "") : "-"), { idx: false, max: 38, h: 30, size: 15 }); }; strip("p", ["xor của hai số:", "XOR of two numbers:"], st.P, st.np, "g0"); strip("t", ["xor của ba số:", "XOR of three numbers:"], st.R, st.nr, "g2"); if (st.R && !st.done) { const c = st.R.filter((v) => v).length; chips("z", [[`đang sáng: ${c}`, `lit: ${c}`]], () => "g4"); } }
    if (st.done) ans([`${answer} giá trị`, `${answer} value${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
