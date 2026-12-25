const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1201, Ugly Number III. Turn the question round: how many such numbers are there up to x? Adding and subtracting multiples answers that at once, and the count only grows, so halve the range. Viewers play, pause, step or scrub, switch language, change speed and try random small n, a, b, c.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [8, 3, 4, 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, 2, 3, 5] },
    ex1: { name: ["Các bội trùng nhau", "Overlapping multiples"], input: [7, 6, 10, 15] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 12), r(1, 9), r(1, 9), r(1, 9)];
  },
  code: [
    ["đếm(x) = x/a + x/b + x/c          (cộng bội của từng số)", "count(x) = x/a + x/b + x/c          (multiples of each)"],
    ["    − x/ab − x/ac − x/bc          (bội chung bị đếm hai lần)", "    − x/ab − x/ac − x/bc          (common multiples were counted twice)"],
    ["    + x/abc          (bội chung của cả ba bị trừ quá tay)", "    + x/abc          (multiples of all three were taken off too often)"],
    ["lặp khi thấp < cao:     giữa = (thấp + cao) / 2", "while low < high:     mid = (low + high) / 2"],
    ["    đếm(giữa) ≥ n:     cao = giữa;     không thì thấp = giữa + 1", "    count(mid) ≥ n:     high = mid;     otherwise low = mid + 1"],
    ["trả về thấp", "return low"],
  ],

  record([n, a, b, c]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const gcd = (x, y) => (y ? gcd(y, x % y) : x), lcm = (x, y) => (x / gcd(x, y)) * y, A = BigInt(a), B = BigInt(b), C = BigInt(c), ab = lcm(A, B), ac = lcm(A, C), bc = lcm(B, C), al = lcm(ab, C), P = (x) => { const X = BigInt(x); return [X / A, X / B, X / C, X / ab, X / ac, X / bc, X / al].map(Number); }, F = (x) => { const p = P(x); return p[0] + p[1] + p[2] - p[3] - p[4] - p[5] + p[6]; }, H = Math.min(2e9, n * Math.min(a, b, c)); let lo = 1, hi = H; const T = []; while (lo < hi) { const m = Math.floor((lo + hi) / 2), f = F(m), ok = f >= n; T.push({ m, f, ok, p: P(m), lo: ok ? lo : m + 1, hi: ok ? m : hi }); if (ok) hi = m; else lo = m + 1; } const answer = lo, sm = H <= 40, f0 = T.length ? T[0] : { m: H, p: P(H), f: F(H) }, W2 = f0.p[3] + f0.p[4] + f0.p[5], S3 = f0.p[0] + f0.p[1] + f0.p[2];
    push(0, [`Số thứ ${num(n)} chia hết cho ${num(a)}, ${num(b)} hoặc ${num(c)}`, `Number ${numE(n)} divisible by ${numE(a)}, ${numE(b)} or ${numE(c)}`], ["Đếm từ nhỏ tới lớn. Chỉ cần chia hết cho <b>ít nhất một</b> trong ba số.", "Counting upwards. Divisible by <b>at least one</b> of the three is enough."], { lo: 1, hi: H });
    push(0, [`Đó là ${num(answer)}`, `It is ${numE(answer)}`], [`Tới ${num(answer)} có vừa đủ ${num(F(answer))} số như vậy.`, `Up to ${numE(answer)} there are ${numE(F(answer))} of them.`], { lo: 1, hi: H, x: answer });
    push(1, ["Đếm từng số 1, 2, 3, …?", "Count 1, 2, 3, … one by one?"], [`Ở đây là ${num(answer)} bước, nhưng đáp án có thể tới <b>2 tỉ</b>.`, `${numE(answer)} step${es(answer)} here, but the answer may be as large as <b>2 billion</b>.`], { lo: 1, hi: H });
    push(2, ["Hỏi ngược lại: tới x có mấy số?", "Ask it backwards: how many up to x?"], [`Số bội của ${num(a)} không quá x là x / ${num(a)}, bỏ phần dư. <b>Không cần liệt kê</b>, và x càng lớn thì số đếm càng không giảm.`, `The multiples of ${numE(a)} up to x number x / ${numE(a)}, rounded down. <b>No listing needed</b>, and the count never drops as x grows.`], { lo: 1, hi: H, lines: [0] });
    push(2, [`Thử x = ${num(f0.m)}: cộng rồi trừ phần trùng`, `Try x = ${numE(f0.m)}: add, then take off overlaps`], [`${num(f0.p[0])} + ${num(f0.p[1])} + ${num(f0.p[2])} = ${num(S3)}. ${W2 ? `Bội chung bị đếm hai lần: trừ ${num(W2)}${f0.p[6] ? `, cộng lại ${num(f0.p[6])}` : ""}. Còn <b>${num(f0.f)}</b>.` : `Chưa có bội chung nào. Được <b>${num(f0.f)}</b>.`}`, `${numE(f0.p[0])} + ${numE(f0.p[1])} + ${numE(f0.p[2])} = ${numE(S3)}. ${W2 ? `Common multiples were counted twice: take off ${numE(W2)}${f0.p[6] ? `, give back ${numE(f0.p[6])}` : ""}. That leaves <b>${numE(f0.f)}</b>.` : `No common multiples yet. So <b>${numE(f0.f)}</b>.`}`], { lo: 1, hi: H, x: f0.m, f: f0.f, lines: [0, 1, 2] });
    if (T.length <= 8) T.forEach((t) => push(2, [`Tới ${num(t.m)} có ${num(t.f)} số ${t.ok ? "≥" : "<"} ${num(n)}`, `Up to ${numE(t.m)}: ${numE(t.f)} ${t.ok ? "≥" : "<"} ${numE(n)}`], t.ok ? [`Đủ rồi, thử nhỏ hơn: ${num(t.lo)}…${num(t.hi)}.`, `Enough, try smaller: ${numE(t.lo)}…${numE(t.hi)}.`] : [`Chưa đủ, phải lớn hơn: ${num(t.lo)}…${num(t.hi)}.`, `Not enough, go larger: ${numE(t.lo)}…${numE(t.hi)}.`], { lo: t.lo, hi: t.hi, x: t.m, f: t.f, ok: t.ok, lines: [3, 4] })); else push(2, ["Mỗi lần bỏ một nửa", "Drop half each time"], [`Chỉ ${num(T.length)} lần thử.`, `Only ${numE(T.length)} tries.`], { lo: answer, hi: answer, x: answer, f: F(answer), ok: true, lines: [3, 4] });
    push(2, [`Còn lại ${num(answer)}`, `${numE(answer)} is left`], [`Đây là x <b>nhỏ nhất</b> có đủ ${num(n)} số, nên chính nó phải chia hết.`, `It is the <b>smallest</b> x reaching ${numE(n)}, so it must be divisible itself.`], { lo: answer, hi: answer, x: answer, f: F(answer), ok: true, lines: [5] });
    end([`Số thứ ${num(n)}: <b>${num(answer)}</b>.`, `Number ${numE(n)}: <b>${numE(answer)}</b>.`], ["Khoảng 31 lần thử, mỗi lần 7 phép chia: <b>O(log đáp án)</b>.", "About 31 tries with 7 divisions each: <b>O(log answer)</b>."], ["\"Số thứ n\" khó tìm? Hãy tìm nhị phân trên câu hỏi dễ hơn: <b>tới x có mấy số</b>.", "Is \"the n-th\" hard to find? Binary search on the easier question: <b>how many up to x</b>."], { lo: answer, hi: answer, x: answer, f: F(answer), ok: true });
    return { answer, steps, V: [a, b, c], n, H, sm, out: num(answer), outE: numE(answer), nv: num(n), nE: numE(n), answer };
  },

  draw(st, g, { V, n, H, sm, out, outE, nv, nE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const cl = ["g0", "g1", "g3"]; if (!sm) chips("i", [["n = " + g.t([nv, nE])], ...V.map((v, i) => [["a", "b", "c"][i] + " = " + v])].map((v) => v[0]), (v, i) => (i ? cl[i - 1] : "g2"), { size: 13.5, h: 27 }); else { const per = H <= 24 ? 8 : 10, u = Math.min(38, (W - 12) / per), h = 37, rows = Math.ceil(H / per), y0 = y + 2; for (let i = 1; i <= H; i++) { const q = i - 1, x = W / 2 + ((q % per) - (per - 1) / 2) * u, cy = y0 + (Math.floor(q / per) + 0.5) * h, inr = i >= st.lo && i <= st.hi, dv = V.map((v) => i % v === 0), any = dv.some(Boolean), cur = i === st.x; g.box("c" + i, x, cy, u - 4, h - 4, { t: "", r: 6, c: cur ? (st.ok === false ? "red" : "g2") : st.x && i < st.x && any ? "g2" : "line", fill: cur || (st.f != null && i <= st.x && any) ? "tint" : "pane", on: cur, dim: !inr && !cur, layer: 0 }); g.text("n" + i, x, cy - 5, String(i), { size: 13.5, bold: any, c: inr || cur ? (any ? "ink" : "soft") : "line" }); const k = dv.filter(Boolean).length; let z = 0; dv.forEach((d, j) => { if (d) { g.box("d" + i + "_" + j, x + (z - (k - 1) / 2) * 8, cy + 9, 6, 6, { t: "", r: 3, c: cl[j], fill: "solid" }); z++; } }); } y = y0 + rows * h + 8; chips("lg", V.map((v) => g.t(["bội của ", "multiples of "]) + v), (v, i) => cl[i], { size: 12.5, h: 25 }); if (st.f != null) chips("ct", [g.t(["đếm được ", "count "]) + st.f + " / " + n], () => (st.ok === false ? "red" : "g2"), { size: 13.5, h: 26 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
