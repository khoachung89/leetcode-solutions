const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4079, Prime Subset Selection I. Choose as many primes up to n as fit in a budget. The cheapest primes always win, so sieve, then take 2, 3, 5 and so on until the next one would overflow. Viewers play, pause, step or scrub, switch language, change speed and try random budgets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [20, 45] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [15, 15] },
    ex1: { name: ["Hết số nguyên tố", "All primes fit"], input: [7, 20] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(2, 30), r(1, 90)];
  },
  code: [
    ["sàng số nguyên tố tới n", "sieve the primes up to n"],
    ["tổng = 0, chọn = []", "sum = 0, chosen = []"],
    ["với mỗi số nguyên tố p, từ nhỏ tới lớn:", "for each prime p, smallest first:"],
    ["    nếu tổng + p > s: dừng", "    if sum + p > s: stop"],
    ["    lấy p, tổng += p", "    take p, sum += p"],
    ["return chọn", "return chosen"],
  ],

  record([n, s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const comp = new Uint8Array(n + 1), P = []; for (let i = 2; i <= n; i++) if (!comp[i]) { P.push(i); for (let j = i * i; j <= n; j += i) comp[j] = 1; } const answer = []; let sum = 0; for (const p of P) { if (sum + p > s) break; sum += p; answer.push(p); }
    const k = answer.length, next = P[k], big = []; let bs = 0; for (const p of [...P].reverse()) if (bs + p <= s && big.length < 30) { bs += p; big.push(p); } const W1 = k ? [`Nhiều nhất <b>${num(k)}</b> số${k < 12 ? `: ${answer.join(", ")}` : ""}.`, `At most <b>${numE(k)}</b>${k < 12 ? `: ${answer.join(", ")}` : ""}.`] : ["Không lấy được số nào: danh sách <b>rỗng</b>.", "None fits: the list is <b>empty</b>."];
    push(0, ["Nhiều số nguyên tố nhất có thể", "As many primes as possible"], [`Chọn các số nguyên tố khác nhau không quá <b>${num(n)}</b>, tổng không quá <b>${num(s)}</b>. Muốn được <b>nhiều số</b> nhất.`, `Choose different primes up to <b>${numE(n)}</b> with a sum of at most <b>${numE(s)}</b>. We want <b>the most numbers</b>.`], { sv: 0 });
    push(0, ["Lấy được mấy số?", "How many fit?"], W1, { sv: 9, t: k });
    push(1, ["Lấy số lớn trước cho đầy?", "Fill up with large ones first?"], big.length < k ? [`Lấy ${big.join(", ")} chỉ được <b>${big.length}</b> số. Số lớn ăn hết ngân sách.`, `Taking ${big.join(", ")} gives only <b>${big.length}</b>. Large primes eat the budget.`] : ["Ở đây tình cờ không thua, nhưng số lớn <b>ăn ngân sách nhanh hơn</b>.", "It happens not to lose here, but large primes <b>eat the budget faster</b>."], { sv: 9, big });
    push(1, ["Thử mọi cách chọn?", "Try every choice?"], [`Có ${num(P.length)} số nguyên tố, tức 2^${num(P.length)} cách chọn.`, `There ${P.length === 1 ? "is" : "are"} ${numE(P.length)} prime${es(P.length)}, so 2^${numE(P.length)} choices.`], { sv: 9 });
    push(2, ["Sàng: gạch các bội số", "Sieve: cross out multiples"], ["Lần lượt giữ 2, 3, 5… và gạch mọi bội của chúng. Số còn lại là số nguyên tố.", "Keep 2, 3, 5… in turn and cross out all their multiples. What remains is prime."], { sv: 0, lines: [0] });
    for (const p of P.slice(0, 4)) if (p * p <= Math.min(n, 60)) push(2, [`Giữ ${p}, gạch bội của ${p}`, `Keep ${p}, cross out its multiples`], [`Bắt đầu gạch từ ${p} × ${p} = ${p * p}, vì các bội nhỏ hơn đã bị gạch trước đó.`, `Start at ${p} × ${p} = ${p * p}: smaller multiples are already gone.`], { sv: p, lines: [0] });
    push(2, ["Số rẻ nhất trước", "The cheapest first"], ["Nếu chọn được k số bất kỳ thì k số <b>nhỏ nhất</b> cũng vừa, vì từng số một không lớn hơn. Vậy cứ lấy từ nhỏ tới lớn.", "If any k primes fit, the k <b>smallest</b> fit too, since each is no larger. So take them from small to large."], { sv: 9, t: 0, lines: [1, 2] });
    let a = 0; answer.slice(0, 14).forEach((p, i) => { a += p; push(2, [`Lấy ${p}: tổng ${a}`, `Take ${p}: sum ${a}`], [`${a - p} + ${p} = ${a} ≤ ${num(s)}, vừa.`, `${a - p} + ${p} = ${a} ≤ ${numE(s)}, it fits.`], { sv: 9, t: i + 1, sum: a, lines: [2, 4] }); });
    push(2, next === undefined ? ["Hết số nguyên tố", "No primes left"] : [`Số kế tiếp ${num(next)} thì tràn`, `The next one, ${numE(next)}, overflows`], next === undefined ? [`Đã lấy mọi số nguyên tố tới ${num(n)}.`, `Every prime up to ${numE(n)} is taken.`] : [`${num(sum)} + ${num(next)} = ${num(sum + next)} > ${num(s)}. Các số sau còn lớn hơn, nên dừng.`, `${numE(sum)} + ${numE(next)} = ${numE(sum + next)} > ${numE(s)}. Later ones are larger still, so stop.`], { sv: 9, t: k, sum, over: next, lines: [3] });
    end(W1, ["Sàng tới một triệu: vài triệu phép gạch, <b>O(n log log n)</b>.", "Sieving to a million: a few million strikes, <b>O(n log log n)</b>."], ["Muốn <b>nhiều món nhất</b> với một ngân sách: lấy món rẻ nhất trước.", "For the <b>most items</b> within a budget: buy the cheapest first."], { sv: 9, t: k, sum, lines: [5] });
    return { answer, steps, n, s };
  },

  draw(st, g, { n, s, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const m = Math.min(n, 30), prime = (v) => { if (v < 2) return false; for (let d = 2; d * d <= v; d++) if (v % d === 0) return false; return true; }, cols = 10, rows = []; for (let v = 1; v <= m; v++) { if ((v - 1) % cols === 0) rows.push([]); rows.at(-1).push(v); }
    const gone = (v) => v === 1 || [2, 3, 5, 7].some((p) => p <= st.sv && v > p && v % p === 0), taken = st.big || (st.t !== undefined ? answer.slice(0, st.t) : []);
    table("g", rows, (v) => (taken.includes(v) ? (st.big ? "red!" : "g2!") : v === st.over ? "red!" : gone(v) ? "-" : st.sv === v ? "g0!" : st.sv === 9 && prime(v) ? "g0" : ""), { max: 44, h: 36, size: 16 });
    if (st.t !== undefined || st.big) { const sum = taken.reduce((a, b) => a + b, 0), w = Math.min(W - 20, 440), base = y + 24, u = w / Math.max(s, sum), x0 = W / 2 - w / 2; g.text("bt", W / 2, y + 6, [`tổng ${sum} / ngân sách ${s}`, `sum ${sum} / budget ${s}`], { size: 14 }); g.box("bb", x0 + s * u / 2, base + 8, s * u, 28, { r: 6, layer: 0 }); let a = 0; taken.forEach((p) => { g.box("b" + p, x0 + (a + p / 2) * u, base + 8, Math.max(3, p * u - 2), 24, { t: p * u > 16 ? p : "", size: 13, bold: true, r: 4, ...look(st.big ? "red" : "g2") }); a += p; }); y = base + 32; }
    if (st.done) ans([`${answer.length} số`, `${answer.length} number${answer.length === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
