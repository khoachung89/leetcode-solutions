const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4097, Minimum Value of Merged Integers. The pairs are fixed by position, so write each pair side by side as one number and keep the smallest. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 2, 4 or 6 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[12, 3, 2, 150, 9, 20]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[23, 55, 42, 21]] },
    ex1: { name: ["Một cặp", "A single pair"], input: [[9, 20]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(2 * r(1, 3), () => r(1, r(0, 1) ? 9 : 200))];
  },
  code: [
    "best = infinity",
    "for i in range(0, n, 2):",
    "    a, b = nums[i], nums[i+1]",
    "    merged = int(str(a) + str(b))",
    "    best = min(best, merged)",
    "return best",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 8, P = []; for (let i = 0; i < n; i += 2) P.push({ a: A[i], b: A[i + 1], v: +(String(A[i]) + A[i + 1]) }); const answer = P.reduce((m, p) => Math.min(m, p.v), Infinity), w = P.findIndex((p) => p.v === answer);
    if (Math.min(...P.map((p) => { let t = 1; while (t <= p.b) t *= 10; return p.a * t + p.b; })) !== answer) throw new Error("recorded run differs from the arithmetic merge");
    const s = P.reduce((m, p, i) => (p.a < P[m].a ? i : m), 0), bad = P[s].v !== answer;
    push(0, ["Ghép từng cặp thành một số", "Merge each pair into one number"], ["Cặp đã cố định: vị trí 0 với 1, 2 với 3, … Viết chữ số của số đầu rồi <b>viết tiếp số sau</b>. Tìm số ghép <b>nhỏ nhất</b>.", "The pairs are fixed: positions 0 and 1, 2 and 3, … Write the first number, <b>then the second right after it</b>. Find the <b>smallest</b> result."], { f: 0 });
    push(0, [`Nhỏ nhất là ${answer}`, `The smallest is ${answer}`], [`Ghép ${P[w].a} với ${P[w].b} được <b>${answer}</b>.`, `Merging ${P[w].a} and ${P[w].b} gives <b>${answer}</b>.`], { f: P.length, best: w });
    push(1, bad ? [`Chọn cặp có số đầu nhỏ nhất: ${P[s].v}, sai`, `Taking the smallest first number: ${P[s].v}, wrong`] : ["Số đầu nhỏ chưa chắc cho số ghép nhỏ", "A small first number is no guarantee"], bad ? [`${P[s].a} là số đầu nhỏ nhất, nhưng ${P[s].b} đứng sau làm số ghép <b>dài thêm</b>. Số chữ số của số sau cũng quan trọng.`, `${P[s].a} is the smallest first number, but the ${P[s].b} behind it makes the result <b>longer</b>. The second number’s digit count matters too.`] : ["Ví dụ 2 ghép 150 là 2150, lớn hơn 12 ghép 3 là 123. <b>Số chữ số</b> của số sau cũng quan trọng.", "For example, 2 and 150 give 2150, more than 12 and 3, which give 123. The second number’s <b>digit count</b> matters too."], bad ? { f: 0, trap: s } : { f: 0 });
    push(1, ["Không có gì để chọn, cứ ghép rồi so", "Nothing to choose: merge and compare"], ["Ghép bằng cách <b>nối hai chuỗi</b> rồi đổi về số. Cách khác: <b>a × 10^k + b</b>, với k là số chữ số của b.", "Merge by <b>joining the two strings</b> and turning them back into a number. Or use <b>a × 10^k + b</b>, where k is the digit count of b."], { f: 0, lines: [0] });
    let m = -1; P.slice(0, sm ? n : 6).forEach((p, i) => { const up = m < 0 || p.v < P[m].v, old = m < 0 ? 0 : P[m].v; if (up) m = i; const t = 10 ** String(p.b).length; push(2, [`${p.a} và ${p.b} → ${p.v}`, `${p.a} and ${p.b} → ${p.v}`], [`${p.a} × ${num(t)} + ${p.b}. ` + (i === 0 ? "Cặp đầu tiên, tạm giữ." : up ? `Nhỏ hơn ${old}, <b>giữ số này</b>.` : `Không nhỏ hơn ${old}, bỏ qua.`), `${p.a} × ${numE(t)} + ${p.b}. ` + (i === 0 ? "The first pair, so keep it for now." : up ? `Smaller than ${old}, so <b>keep this one</b>.` : `Not smaller than ${old}, so skip it.`)], { now: i, f: i + 1, best: m, lines: [1, 2, 3, 4] }); });
    end([`Số ghép nhỏ nhất là <b>${answer}</b>.`, `The smallest merged number is <b>${answer}</b>.`], ["Mỗi cặp ghép một lần: <b>O(n)</b>. Số ghép dài nhất có 8 chữ số, vừa kiểu int.", "Each pair is merged once: <b>O(n)</b>. A result has at most 8 digits, so it fits an int."], ["Viết b ngay sau a chính là <b>a × 10^(số chữ số của b) + b</b>.", "Writing b right after a is <b>a × 10^(digits of b) + b</b>."], { f: P.length, best: w, lines: [5] });
    return { answer, steps, A, P, sm };
  },

  draw(st, g, { A, P, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng dài, không vẽ)", "(array too long to draw)"]); else {
    y += 6; const pc = (i) => i >> 1, R = cells("a", A.map(String), (v, i) => (pc(i) === st.now ? (i % 2 ? "g3#" : "g1#") : i % 2 ? "g3" : "g1"), { max: 62, h: 40 }); y += 34;
    P.forEach((p, i) => { const x = (R.X(2 * i) + R.X(2 * i + 1)) / 2, yy = y + 20, w = 2 * R.c - 10, show = i < st.f || st.trap === i, c = st.trap === i ? "red" : st.best === i ? "g2" : i === st.now ? "red" : "soft"; g.line("l" + i, R.X(2 * i), R.y + 43, x - 9, yy - 23, { c: show ? "g1" : "line", arrow: show }); g.line("r" + i, R.X(2 * i + 1), R.y + 43, x + 9, yy - 23, { c: show ? "g3" : "line", arrow: show });
    g.box("m" + i, x, yy, w, 40, { t: show ? String(p.v) : "", size: Math.min(20, (w - 8) / String(p.v).length * 1.7), bold: true, r: 8, c: show ? c : "line", fill: show && (st.best === i || st.trap === i) ? "solid" : show ? "tint" : "pane" }); }); y += 48;
    note("lg", st.best !== undefined && !st.done ? ["xanh: nhỏ nhất", "green: the smallest"] : [" ", " "], { size: 13.5 }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
