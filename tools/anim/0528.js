const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 528, Random Pick with Weight. Lay the weights end to end on a line and throw a ticket at it. Longer pieces catch more tickets, and binary search on the running sums tells which piece caught this one. Viewers play, pause, step or scrub, switch language, change speed and try random two to five weights, with random tickets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 4, 2], [5, 3, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3], [2, 0]] },
    ex1: { name: ["Trọng số bằng nhau", "Equal weights"], input: [[2, 2, 2], [4, 1]] },
  },
  input: ([ops, args]) => [args[0][0], [0]],
  expected: (c) => (c.output[1] && c.output[1]["$distribution"] ? c.output[1]["$distribution"] : undefined),
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = arr(r(2, 5), () => r(1, 5)), s = w.reduce((a, b) => a + b, 0); return [w, [r(0, s - 1), r(0, s - 1)]];
  },
  code: [
    ["khởi tạo:     P[i] = w[0] + … + w[i]", "constructor:     P[i] = w[0] + … + w[i]"],
    ["pickIndex():", "pickIndex():"],
    ["    vé = số ngẫu nhiên đều trong 0 … tổng − 1", "    ticket = uniform random in 0 … total − 1"],
    ["    lo = 0, hi = n − 1;     khi lo < hi:", "    lo = 0, hi = n − 1;     while lo < hi:"],
    ["        P[mid] > vé:     hi = mid", "        P[mid] > ticket:     hi = mid"],
    ["        không thì:     lo = mid + 1", "        otherwise:     lo = mid + 1"],
    ["    trả về lo", "    return lo"],
  ],

  record([w, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = w.length, P = []; w.reduce((a, b) => (P.push(a + b), a + b), 0); const s = P[n - 1], find = (t, log) => { let lo = 0, hi = n - 1; while (lo < hi) { const m = (lo + hi) >> 1, a = lo, b = hi, big = P[m] > t; if (big) hi = m; else lo = m + 1; if (log) log.push({ a, b, m, big, lo, hi }); } return lo; }, cnt = Array(n).fill(0); for (let t = 0; t < s; t++) cnt[find(t)]++; const answer = cnt.map((c, i) => [i, c]), sm = s <= 16 && n <= 6, own = (i) => (i ? P[i - 1] : 0);
    push(0, ["Chọn ngẫu nhiên, nhưng có trọng số", "Pick at random, but with weights"], [`<b>pickIndex()</b> trả về chỉ số i với khả năng <b>w[i] / tổng</b>. Ở đây tổng là ${num(s)}.`, `<b>pickIndex()</b> returns index i with chance <b>w[i] / total</b>. The total here is ${numE(s)}.`], {});
    push(0, [n <= 6 ? w.map((v) => `${v}/${s}`).join(", ") : "Nặng hơn thì hay được chọn hơn", n <= 6 ? w.map((v) => `${v}/${s}`).join(", ") : "Heavier means picked more often"], ["Đó là khả năng của từng chỉ số. Từng lần thì ngẫu nhiên, gọi nhiều lần thì tỉ lệ hiện ra.", "Those are the chances of each index. One call is random; over many calls the shares appear."], { sg: 1 });
    push(1, ["Chép chỉ số i ra w[i] lần rồi bốc một?", "Write index i w[i] times and draw one?"], [`Đúng, ở đây chỉ ${num(s)} ô. Nhưng tổng có thể tới <b>1 tỉ</b> ô. Đi cộng dồn từ đầu thì đỡ bộ nhớ, nhưng mỗi lần gọi mất O(n).`, `Correct, and only ${numE(s)} cells here. But the total may reach <b>1 billion</b> cells. Adding up from the start saves memory, yet costs O(n) per call.`], { sg: 1, own: 1 });
    push(2, ["Chỉ cần nhớ ranh giới", "Just remember the borders"], ["Xếp các trọng số <b>nối đuôi nhau</b>. Khúc i dài đúng w[i], hết ở <b>tổng cộng dồn P[i]</b>.", "Lay the weights <b>end to end</b>. Piece i is exactly w[i] long and ends at the <b>running sum P[i]</b>."], { sg: 1, P: 1, lines: [0] });
    if (sm) K.forEach((t, z) => { const lg = []; const e = find(t, lg); push(2, [`Rút được vé ${t}`, `The ticket is ${t}`], [z ? "Tìm khúc đầu tiên có <b>P[i] &gt; vé</b>." : `Mọi vé từ 0 tới ${s - 1} đều có khả năng như nhau. Tìm khúc đầu tiên có <b>P[i] &gt; vé</b>. P tăng dần nên <b>tìm nhị phân</b> được.`, z ? "Find the first piece with <b>P[i] &gt; ticket</b>." : `Every ticket from 0 to ${s - 1} is equally likely. Find the first piece with <b>P[i] &gt; ticket</b>. P rises, so <b>binary search</b> works.`], { sg: 1, P: 1, t, lo: 0, hi: n - 1, lines: [1, 2, 3] }); lg.forEach((l) => push(2, l.big ? [`P[${l.m}] = ${P[l.m]} > ${t}`, `P[${l.m}] = ${P[l.m]} > ${t}`] : [`P[${l.m}] = ${P[l.m]} ≤ ${t}`, `P[${l.m}] = ${P[l.m]} ≤ ${t}`], l.big ? [`Khúc ${l.m} hoặc khúc trước nó: hi = ${l.hi}.`, `Piece ${l.m} or an earlier one: hi = ${l.hi}.`] : [P[l.m] === t ? `Vé ${t} nằm <b>ngay sau</b> khúc ${l.m}, nên phải so bằng <b>&gt;</b> chứ không phải ≥: lo = ${l.lo}.` : `Khúc ${l.m} đã kết thúc trước vé: lo = ${l.lo}.`, P[l.m] === t ? `Ticket ${t} comes <b>right after</b> piece ${l.m}, so compare with <b>&gt;</b>, not ≥: lo = ${l.lo}.` : `Piece ${l.m} ends before the ticket: lo = ${l.lo}.`], { sg: 1, P: 1, t, lo: l.lo, hi: l.hi, m: l.m, big: l.big, lines: [l.big ? 4 : 5] })); push(2, [`Trả về ${e}`, `Return ${e}`], [w[e] === 1 ? `Khúc ${e} chỉ giữ một vé: ${own(e)}.` : `Khúc ${e} giữ các vé từ ${own(e)} tới ${P[e] - 1}.`, w[e] === 1 ? `Piece ${e} holds just one ticket: ${own(e)}.` : `Piece ${e} holds tickets ${own(e)} to ${P[e] - 1}.`], { sg: 1, P: 1, t, e, lines: [6] }); }); else push(2, ["Rút vé rồi tìm nhị phân", "Draw a ticket, then binary search"], ["Khúc đầu tiên có <b>P[i] &gt; vé</b>.", "The first piece with <b>P[i] &gt; ticket</b>."], { sg: 1, P: 1, lines: [1, 2, 3, 4, 5, 6] });
    end([`Thử cả ${num(s)} vé: mỗi chỉ số i nhận <b>đúng w[i] vé</b>.`, `Trying ${s === 1 ? "the only ticket" : `all ${numE(s)} tickets`}: index i gets <b>exactly w[i]</b> of them.`], ["Khởi tạo <b>O(n)</b>, mỗi lần chọn <b>O(log n)</b>.", "Set up in <b>O(n)</b>, each pick in <b>O(log n)</b>."], ["Chọn theo trọng số = <b>ném vé lên đoạn thẳng</b>, tổng cộng dồn, tìm nhị phân.", "Weighted picking = <b>throw a ticket on a line</b>, running sums, binary search."], { sg: 1, P: 1, own: 1 });
    return { answer, steps, w, P: P.slice(0, 24), n, s, sm, answer };
  },

  draw(st, g, { w, P, n, s, sm }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const pal = ["g0", "g1", "g2", "g3", "g4"], L = Math.min(W - 16, 460), x0 = (W - L) / 2, X = (v) => x0 + (v / s) * L; const big = n > 24; if (big) note("b", ["(quá nhiều trọng số để vẽ)", "(too many weights to draw)"]); else { y += 30; const yc = y + 14; if (st.t != null) g.text("tk", X(st.t + 0.5), yc - 27, "▼", { size: 17, c: "ink" }); if (sm) { w.forEach((v, i) => { const a = i ? P[i - 1] : 0; for (let t = a; t < P[i]; t++) g.box("c" + t, X(t + 0.5), yc, L / s - 2, 32, { t: String(t), size: Math.min(15, (L / s) * 0.6), bold: t === st.t, r: 4, c: st.sg ? pal[i % 5] : "soft", fill: t === st.t ? "solid" : st.sg ? "tint" : "none", dim: st.e != null && st.e !== i }); }); } else w.forEach((v, i) => { const a = i ? P[i - 1] : 0; g.box("c" + i, (X(a) + X(P[i])) / 2, yc, Math.max(1, X(P[i]) - X(a) - 1), 32, { t: "", r: 2, c: pal[i % 5], fill: st.sg ? "tint" : "none" }); }); y = yc + 28; g.text("tl", W / 2, y + 2, g.t(sm ? [`các vé 0 … ${s - 1}`, `tickets 0 … ${s - 1}`] : [`tổng ${s}`, `total ${s}`]), { size: 12.5, c: "soft" }); y += 18;
    if (n <= 6) { const R = table("tb", [w.map(String), w.map((_, i) => (st.P ? String(P[i]) : ""))], (v, a, i) => { const inn = st.lo == null || (i >= st.lo && i <= st.hi); if (a === 0) return st.sg ? pal[i % 5] : ""; if (!st.P) return "line"; if (i === st.e) return pal[i % 5] + "#"; if (st.e != null) return "-"; if (i === st.m) return "ink!"; return inn ? "" : "-"; }, { top: w.map((_, i) => String(i)), side: ["w", "P"], sw: 24, max: 54, h: 34, size: 16 }); } note("lh", st.lo != null ? [`lo = ${st.lo}, hi = ${st.hi}`, `lo = ${st.lo}, hi = ${st.hi}`] : [" ", " "], { size: 14, bold: true }); }
    g.text("floor", 0, y, "");
  },
};
