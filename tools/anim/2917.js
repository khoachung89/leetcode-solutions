const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2917, Find the K-or of an Array. Each bit column votes on its own. A bit of the result is on when at least k numbers have it on, so count the columns one by one. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 3 to 6 numbers up to 31.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[22, 13, 7, 28, 5], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[7, 12, 9, 8, 9, 15], 4] },
    ex1: { name: ["Không bit nào đủ phiếu", "No bit gets enough votes"], input: [[2, 12, 1, 11, 4, 5], 6] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 6); return [arr(n, () => r(1, 31)), r(1, n)];
  },
  code: [
    "result = 0",
    "for bit in range(31):",
    "    count = sum((x >> bit) & 1 for x in nums)",
    "    if count >= k:",
    "        result |= 1 << bit",
    "return result",
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, L = Math.max(3, Math.max(...A).toString(2).length), C = []; let answer = 0; for (let b = 0; b < 31; b++) { let c = 0; for (const x of A) c += (x >> b) & 1; if (b < L) C.push(c); if (c >= k) answer += 2 ** b; }
    let plain = 0; for (let b = 0; b < 31; b++) if (A.filter((x) => Math.floor(x / 2 ** b) % 2 === 1).length >= k) plain += 2 ** b; if (plain !== answer) throw new Error("bit count differs from the arithmetic check");
    const or = A.reduce((a, b) => a | b), and = A.reduce((a, b) => a & b), on = C.map((c, b) => b).filter((b) => C[b] >= k), sum = (f) => [...on].reverse().map((b) => f(2 ** b)).slice(0, 8).join(" + ") + (on.length > 8 ? " + …" : ""), small = L <= 8;
    push(0, [`Bit nào có ít nhất ${k} số cùng bật?`, `Which bits are on in at least ${k} number${es(k)}?`], [`Viết các số ở dạng nhị phân, mỗi số một hàng. Một bit của kết quả là 1 khi có <b>từ ${k} số trở lên</b> có bit đó bằng 1.`, `Write the numbers in binary, one per row. A bit of the result is 1 when <b>${k} or more</b> number${k === 1 ? " has" : "s have"} a 1 there.`], { b: -1 });
    push(0, [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], on.length ? [on.length === 1 ? `Chỉ có bit giá trị <b>${sum(num)}</b> đủ phiếu.` : `Các bit đủ phiếu cộng lại: ${sum(num)} = <b>${num(answer)}</b>.`, on.length === 1 ? `Only the bit worth <b>${sum(numE)}</b> has enough votes.` : `The bits with enough votes add up: ${sum(numE)} = <b>${numE(answer)}</b>.`] : ["Không cột nào đủ phiếu nên mọi bit đều là 0.", "No column has enough votes, so every bit is 0."], { b: L, all: 1 });
    push(1, [`OR ra ${num(or)}, AND ra ${num(and)}`, `OR gives ${numE(or)}, AND gives ${numE(and)}`], [`OR chỉ cần <b>1</b> số bật, AND cần <b>cả ${n}</b> số. ${k > 1 && k < n ? `Ở đây cần <b>${k}</b>, nằm giữa hai phép đó, nên không dùng thẳng được phép nào.` : `Ở đây k = ${k} nên trùng với phép ${k === 1 ? "OR" : "AND"}, nhưng k bất kỳ thì không.`}`, `OR needs just <b>1</b> number, AND needs <b>all ${n}</b>. ${k > 1 && k < n ? `Here it takes <b>${k}</b>, in between, so neither one works directly.` : `Here k = ${k} matches ${k === 1 ? "OR" : "AND"}, but other values of k do not.`}`], { b: -1 });
    push(1, ["Mỗi cột bit là một cuộc bỏ phiếu", "Each bit column is its own vote"], [`Các cột <b>không ảnh hưởng nhau</b>. Đừng đi theo từng số, hãy đi theo <b>từng cột</b> và đếm số 1.`, `Columns <b>do not affect each other</b>. Instead of going number by number, go <b>column by column</b> and count the 1s.`], { b: -1 });
    if (small) C.forEach((c, b) => push(2, c >= k ? [`Cột ${2 ** b}: ${c} phiếu ≥ ${k}, bật`, `Column ${2 ** b}: ${c} vote${es(c)} ≥ ${k}, turn it on`] : [`Cột ${2 ** b}: ${c} phiếu < ${k}, để 0`, `Column ${2 ** b}: ${c} vote${es(c)} < ${k}, leave 0`], c >= k ? [`Cộng ${2 ** b} vào kết quả: <b>${on.filter((q) => q <= b).reduce((s, q) => s + 2 ** q, 0)}</b>.`, `Add ${2 ** b} to the result: <b>${on.filter((q) => q <= b).reduce((s, q) => s + 2 ** q, 0)}</b>.`] : [c ? `Còn thiếu ${k - c} phiếu.` : "Không số nào bật bit này.", c ? `${k - c} vote${es(k - c)} short.` : "No number has this bit on."], { b, lines: c >= k ? (b ? [1, 2, 3, 4] : [0, 1, 2, 3, 4]) : b ? [1, 2, 3] : [0, 1, 2, 3] })); else push(2, ["Đếm lần lượt từng cột", "Count the columns in turn"], [`${L} cột bit, mỗi cột ${n} số.`, `${L} bit columns with ${n} number${es(n)} each.`], { b: L, lines: [1, 2, 3, 4] });
    end([on.length ? `Kết quả: <b>${num(answer)}</b>.` : "Không bit nào đủ phiếu: <b>0</b>.", on.length ? `The result: <b>${numE(answer)}</b>.` : "No bit has enough votes: <b>0</b>."], ["Mỗi số xem đúng 31 bit: 31 × n phép, tức là <b>O(n)</b>.", "Each number has exactly 31 bits to read: 31 × n operations, which is <b>O(n)</b>."], ["Các bit độc lập với nhau? <b>Đi theo từng cột bit</b> rồi đếm, như bài 137 và bài 477.", "Are the bits independent? <b>Go bit by bit</b> and count, as in problems 137 and 477."], { b: L, all: 1, lines: [5] });
    return { answer, steps, A, k, n, L, C, small };
  },

  draw(st, g, { A, k, n, L, C, small, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!small || n > 10) note("big", ["(số quá dài để vẽ)", "(numbers too long to draw)"]); else { y += 6; const cols = Array.from({ length: L }, (_, j) => L - 1 - j), seen = (b) => b <= st.b, now = (b) => b === st.b && !st.all;
    const T = table("a", A.map((x) => cols.map((b) => (x >> b) & 1)), (v, i, j) => { const b = cols[j]; return now(b) ? (v ? "g1#" : "g1") : v ? "g0" : "line"; }, { max: 46, h: 32, sw: 44, side: A, top: cols.map((b) => 2 ** b) });
    y += 6; const at = y + 16, bt = y + 52, x0 = T.X(0) - T.c / 2 - 6; g.text("l1", x0, at, ["phiếu", "votes"], { size: 13, a: "end" }); g.text("l2", x0, bt, "k-or", { size: 13, a: "end" });
    cols.forEach((b, j) => { const s = seen(b), ok = s && C[b] >= k; g.box("c" + b, T.X(j), at, T.c - 3, 29, { t: s ? C[b] : "", size: 16, bold: true, r: 5, c: ok ? "g2" : s ? "red" : "line", fill: s ? "tint" : "pane", dash: !s, on: now(b), ink: "ink" }); g.box("r" + b, T.X(j), bt, T.c - 3, 29, { t: s ? (ok ? 1 : 0) : "", size: 16, bold: true, r: 5, c: ok ? "g2" : "line", fill: ok ? "solid" : "pane", dash: !s, ink: ok ? undefined : "ink" }); });
    y = bt + 24; note("k", [`cần ít nhất ${k} phiếu`, `at least ${k} vote${k === 1 ? "" : "s"} needed`], { size: 13.5, c: "soft" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
