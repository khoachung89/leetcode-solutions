const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3670, Maximum Product of Two Integers With No Common Bits. A partner of x may only use bits that x leaves free. So for every set of allowed bits precompute the largest number living inside it, spreading values one bit at a time, and then each x needs one lookup. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 6, 9, 4, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5, 6, 7]] },
    ex1: { name: ["Cặp nào cũng chung bit", "Every pair shares a bit"], input: [[5, 6, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 7), () => r(1, 15))];
  },
  code: [
    ["đủ = mặt nạ có mọi bit;   lớn[mặt nạ] = 0", "full = mask with every bit;   best[mask] = 0"],
    ["với mỗi x:   lớn[x] = x", "for each x:   best[x] = x"],
    ["với mỗi bit b,   với mỗi mặt nạ có bit b:", "for each bit b,   for each mask containing b:"],
    ["    lớn[mặt nạ] = max(lớn[mặt nạ],  lớn[mặt nạ bỏ bit b])", "    best[mask] = max(best[mask],  best[mask without b])"],
    ["với mỗi x:   đáp án = max(đáp án,  x · lớn[đủ − x])", "for each x:   answer = max(answer,  x · best[full − x])"],
    ["return đáp án", "return answer"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, B = 32 - Math.clz32(Math.max(...A)), N = 1 << B, fl = N - 1, b0 = new Array(N).fill(0); for (const x of A) b0[x] = x; const sm = B <= 4, T = [sm ? [...b0] : null], b = b0; for (let q = 0; q < B; q++) { for (let m = 0; m < N; m++) if ((m >> q) & 1 && b[m ^ (1 << q)] > b[m]) b[m] = b[m ^ (1 << q)]; T.push(sm ? [...b] : null); } let answer = 0, pr = null; const L = []; for (const x of A) { const v = b[fl ^ x], p = x * v, up = p > answer; if (up) { answer = p; pr = [x, v]; } if (L.length < 9) L.push({ x, v, p, up, a: answer }); } const bi = (v) => v.toString(2).padStart(B, "0"), bs = (v) => (B <= 8 ? ` = ${bi(v)}` : "");
    push(0, ["Hai số không có bit 1 chung", "Two numbers sharing no 1 bit"], pr ? [`${num(pr[0])}${bs(pr[0])} và ${num(pr[1])}${bs(pr[1])}: không cột nào cùng có 1. Tìm cặp có <b>tích lớn nhất</b>.`, `${numE(pr[0])}${bs(pr[0])} and ${numE(pr[1])}${bs(pr[1])}: no column has two ones. Find the pair with <b>the largest product</b>.`] : ["Không cột bit nào được cùng có 1. Tìm cặp có <b>tích lớn nhất</b>.", "No bit column may hold two ones. Find the pair with <b>the largest product</b>."], { pr });
    push(0, [`Đáp án: ${num(answer)}`, `Answer: ${numE(answer)}`], pr ? [`${num(pr[0])} · ${num(pr[1])} = <b>${num(answer)}</b>.`, `${numE(pr[0])} · ${numE(pr[1])} = <b>${numE(answer)}</b>.`] : ["Không có cặp nào, trả về <b>0</b>.", "No such pair: return <b>0</b>."], { pr });
    push(1, ["Thử mọi cặp?", "Try every pair?"], ["100.000 số có <b>5 tỉ</b> cặp.", "100,000 numbers make <b>5 billion</b> pairs."], { pr: null });
    push(1, ["Lấy hai số lớn nhất?", "Take the two largest?"], ["Số lớn thường có nhiều bit 1 nên <b>dễ đụng nhau</b>.", "Large numbers tend to have many ones, so they <b>often clash</b>."], { pr: null });
    push(2, ["Đổi câu hỏi", "Rephrase the question"], [`Với mỗi x: số lớn nhất <b>chỉ dùng các bit x để trống</b> là bao nhiêu? Giá trị nhỏ hơn 2²⁰ nên có thể tính sẵn cho mọi tập bit.`, "For each x: what is the largest number <b>using only bits x leaves free</b>? Values are below 2²⁰, so every bit set can be precomputed."], { pr: null, lines: [0] });
    if (sm) { push(2, ["Đặt mỗi số vào ô của nó", "Put each number in its own cell"], [`Mỗi ô là một tập bit được phép dùng, từ ${bi(0)} đến ${bi(fl)}.`, `Each cell is a set of allowed bits, ${bi(0)} to ${bi(fl)}.`], { T: T[0], lines: [1] });
    for (let q = 0; q < B; q++) { let ch = 0; for (let m = 0; m < N; m++) if (T[q + 1][m] !== T[q][m]) ch++; push(2, [`Lan theo bit ${q}`, `Spread along bit ${q}`], [`Ô có bit ${q} nhìn sang ô <b>giống hệt nhưng thiếu bit đó</b>, lấy số lớn hơn. ${ch} ô thay đổi.`, `A cell with bit ${q} looks at <b>its twin without that bit</b> and keeps the larger. ${ch} cell${es(ch)} change${ch === 1 ? "s" : ""}.`], { T: T[q + 1], O: T[q], q, lines: [2, 3] }); }
    L.forEach((l) => push(2, [`x = ${l.x}: tra ô ${bi(fl ^ l.x)}`, `x = ${l.x}: look up ${bi(fl ^ l.x)}`], l.v ? [`${l.x} = ${bi(l.x)}, bit trống là ${bi(fl ^ l.x)}: số lớn nhất là ${l.v}. Tích <b>${l.p}</b>${l.up ? ", tốt nhất tới giờ" : ""}.`, `${l.x} = ${bi(l.x)}, free bits ${bi(fl ^ l.x)}: the largest is ${l.v}. Product <b>${l.p}</b>${l.up ? ", the best so far" : ""}.`] : [`${l.x} = ${bi(l.x)}: <b>không số nào</b> nằm gọn trong các bit trống.`, `${l.x} = ${bi(l.x)}: <b>no number</b> fits in the free bits.`], { T: T[B], lk: fl ^ l.x, x: l.x, a: l.a, lines: [4] })); }
    else push(2, ["Lan theo từng bit rồi tra", "Spread bit by bit, then look up"], [`${B} bit, bảng có ${num(N)} ô.`, `${B} bits, a table of ${numE(N)} cells.`], { pr: null, lines: [1, 2, 3, 4] });
    end([`Tích lớn nhất: <b>${num(answer)}</b>.`, `The largest product: <b>${numE(answer)}</b>.`], ["20 bit, mỗi bit quét bảng một lần: khoảng <b>20 triệu</b> bước.", "20 bits, one table sweep each: about <b>20 million</b> steps."], ["Hỏi trên mọi tập con của các bit? <b>Lan từng bit một</b>.", "A question over all subsets of bits? <b>Spread one bit at a time</b>."], { pr, lines: [5] });
    return { answer, steps, A, B, N };
  },

  draw(st, g, { A, B, N, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const bi = (v) => v.toString(2).padStart(B, "0"), pp = st.pr ? [...st.pr] : null; note("an", ["mảng nums", "nums"], { size: 13 }); cells("a", A.slice(0, 9), (v) => { if (pp) { const j = pp.indexOf(v); if (j >= 0) { pp.splice(j, 1); return "g2!"; } return ""; } return v === st.x ? "g1!" : "g0"; }, { max: 44, h: 34, idx: false });
    if (!st.T && B <= 8) { const c = Math.min(32, (W - 80) / B), R = A.slice(0, 7), x0 = W / 2 - (B * c) / 2 + 20; R.forEach((v, i) => { const yy = y + 14 + i * 28, on = st.pr && st.pr.includes(v); g.text("rl" + i, x0 - 24, yy, v, { size: 15, bold: true, c: on ? "g2" : undefined }); [...bi(v)].forEach((b, j) => g.box(`r${i}_${j}`, x0 + (j + 0.5) * c, yy, c - 4, 24, { t: b, size: 14, bold: b === "1", r: 4, ...look(b === "1" ? (on ? "g2!" : "g0") : on ? "" : "-") })); }); y += R.length * 28 + 6; }
    if (st.T) { const lb = Math.min(2, B), C = 1 << lb, R = N / C, c = Math.min(72, (W - 8) / C), X = (m) => W / 2 + ((m % C) - (C - 1) / 2) * c, y0 = y + 26, dh = 56, Y = (m) => y0 + Math.floor(m / C) * dh; for (let m = 0; m < N; m++) { const ch = st.O && st.O[m] !== st.T[m]; g.text("ml" + m, X(m), Y(m) - 21, bi(m), { size: 12.5 }); g.box("m" + m, X(m), Y(m), c - 26, 28, { t: st.T[m] || "·", size: 15, bold: true, r: 6, ...look(m === st.lk ? "g2#" : st.q != null ? ((m >> st.q) & 1 ? (ch ? "g1!" : "g1") : "g0") : st.T[m] ? "g0" : "") }); }
    if (st.q != null) for (let m = 0; m < N; m++) if ((m >> st.q) & 1) { const f = m ^ (1 << st.q), d = Math.abs(m - f), hz = Y(m) === Y(f); if (hz) g.line("sp" + m, X(f) + (c - 26) / 2, Y(f) + (d > 1 ? 9 : 0), X(m) - (c - 26) / 2 - 2, Y(m) + (d > 1 ? 9 : 0), { c: "g1", w: 2, arrow: true, bend: d > 1 ? -16 : 0, layer: 2 }); else { const far = d > C ? 1 : 0; g.line("sp" + m, X(f) + (far ? (c - 26) / 2 : 0), Y(f) + (far ? 4 : 14), X(m) + (far ? (c - 26) / 2 + 2 : 0), Y(m) - (far ? 4 : 30), { c: "g1", w: 2, arrow: true, bend: far ? 12 : 0, layer: 2 }); } } y = y0 + (R - 1) * dh + 24; }
    if (st.a != null) chips("z", [[`đáp án tới giờ: ${st.a}`, `answer so far: ${st.a}`]], () => "g2"); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
