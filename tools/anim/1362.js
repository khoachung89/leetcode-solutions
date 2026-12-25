const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1362, Closest Divisors. The two factors sit on either side of the square root, and the nearer to it the closer they are. So walk down from the root and stop at the first divisor of either number. Viewers play, pause, step or scrub, switch language, change speed and try random whole numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [51] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [123] },
    ex1: { name: ["Thành hình vuông", "A perfect square"], input: [8] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 160)];
  },
  code: [
    ["với d từ ⌊√(num + 2)⌋ xuống 1:", "for d from ⌊√(num + 2)⌋ down to 1:"],
    ["    d chia hết num + 1     →     trả về [d, (num + 1) / d]", "    d divides num + 1     →     return [d, (num + 1) / d]"],
    ["    d chia hết num + 2     →     trả về [d, (num + 2) / d]", "    d divides num + 2     →     return [d, (num + 2) / d]"],
  ],

  record([K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const a = K + 1, b = K + 2, s = Math.floor(Math.sqrt(b)), T = []; let answer = [], N = 0; for (let d = s; d > 0; d--) { const ra = a % d, rb = b % d; T.push({ d, ra, rb }); if (!ra || !rb) { N = ra ? b : a; answer = [d, N / d]; break; } } const [p, q] = answer, m = T.length, sm = m <= 12, D = T.map((t) => t.d), al = []; for (let d = 1; d * d <= N; d++) if (N % d === 0) al.push([d, N / d]);
    push(0, ["Hai số nào gần nhau nhất?", "Which two factors are closest?"], [`Tích của chúng phải bằng <b>${num(a)}</b> hoặc <b>${num(b)}</b> (num + 1 hoặc num + 2). Chọn cặp có <b>hiệu nhỏ nhất</b>.`, `Their product must be <b>${numE(a)}</b> or <b>${numE(b)}</b> (num + 1 or num + 2). Pick the pair with the <b>smallest difference</b>.`], { k: 0 });
    push(0, [`${num(p)} và ${num(q)}`, `${numE(p)} and ${numE(q)}`], [`${num(p)} · ${num(q)} = ${num(N)}, chênh nhau ${num(q - p)}.`, `${numE(p)} · ${numE(q)} = ${numE(N)}, a difference of ${numE(q - p)}.`], { k: 0, re: 1 });
    push(1, ["Thử mọi ước từ 1 trở lên?", "Try all divisors from 1 up?"], [al.length > 1 ? `Sẽ gặp ${al.slice(0, 3).map((x) => `${num(x[0])} · ${num(x[1])}`).join(", ")}… và phải nhớ cặp tốt nhất. Cặp hay lại <b>nằm cuối cùng</b>.` : "Số có thể tới 1 tỉ. Mà cặp gần nhau nhất lại <b>nằm cuối cùng</b>.", al.length > 1 ? `We meet ${al.slice(0, 3).map((x) => `${numE(x[0])} · ${numE(x[1])}`).join(", ")}… and must remember the best. Yet the good pair <b>comes last</b>.` : "The number may reach 1 billion. And the closest pair <b>comes last</b>."], { k: 0 });
    push(2, ["Càng gần căn bậc hai càng tốt", "The nearer the square root, the better"], [`Một số ở dưới căn, một số ở trên. Số dưới <b>càng lớn</b> thì hai số càng gần nhau. Vậy đi từ ⌊√${num(b)}⌋ = <b>${num(s)}</b> xuống, trúng đầu tiên là đáp án.`, `One factor is below the root, the other above. The <b>larger</b> the lower one, the closer they are. So go down from ⌊√${numE(b)}⌋ = <b>${numE(s)}</b>; the first hit is the answer.`], { k: 0, lines: [0] });
    if (sm) T.forEach((t, i) => push(2, !t.ra || !t.rb ? [`d = ${num(t.d)}: trúng`, `d = ${numE(t.d)}: a hit`] : [`d = ${num(t.d)}: không chia hết`, `d = ${numE(t.d)}: no`], !t.ra ? [`${num(t.d)} chia hết ${num(a)}: ${num(t.d)} · ${num(q)}. Dừng.`, `${numE(t.d)} divides ${numE(a)}: ${numE(t.d)} · ${numE(q)}. Stop.`] : !t.rb ? [`${num(t.d)} chia hết ${num(b)}: ${num(t.d)} · ${num(q)}. Dừng.`, `${numE(t.d)} divides ${numE(b)}: ${numE(t.d)} · ${numE(q)}. Stop.`] : [`Dư ${num(t.ra)} và dư ${num(t.rb)}. Xuống một.`, `Remainders ${numE(t.ra)} and ${numE(t.rb)}. One lower.`], { k: i + 1, i, re: !t.ra || !t.rb ? 1 : 0, lines: !t.ra ? [1] : !t.rb ? [1, 2] : [0, 1, 2] })); else push(2, [`Trúng ở d = ${num(p)}`, `A hit at d = ${numE(p)}`], [`Sau ${num(m)} lần thử.`, `After ${numE(m)} tries.`], { k: 0, re: 1, lines: [1, 2] });
    end([`<b>${num(p)}</b> và <b>${num(q)}</b>.`, `<b>${numE(p)}</b> and <b>${numE(q)}</b>.`], ["Nhiều nhất √num lần thử: <b>O(√num)</b>, chưa tới 32.000.", "At most √num tries: <b>O(√num)</b>, under 32,000."], ["Biết đáp án tốt nằm ở đâu thì <b>bắt đầu từ đó</b>, trúng là dừng.", "If you know where the good answer lies, <b>start there</b> and stop at the first hit."], { k: sm ? m : 0, re: 1, lines: [] });
    return { answer, steps, T: sm ? T : [], a, b, p, q, N, sm, L1: num(a), L1e: numE(a), L2: num(b), L2e: numE(b), pv: num(p), qv: num(q), pe: numE(p), qe: numE(q), answer };
  },

  draw(st, g, { T, a, b, p, q, N, sm, L1, L1e, L2, L2e, pv, qv, pe, qe }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (sm) { const n = T.length, sw = 70, u = Math.min(50, (W - sw - 8) / n), x0 = Math.max(sw, W / 2 - (n * u) / 2 + sw / 2 - 6), X = (i) => x0 + (i + 0.5) * u; [["d", "d"], [`${L1} dư`, `${L1e} rem.`], [`${L2} dư`, `${L2e} rem.`]].forEach((nm, r) => g.text("l" + r, x0 - 8, y + 18 + r * 36, nm, { size: 13, c: "soft", a: "end" })); T.forEach((t, i) => { const on = st.i === i, sh = i < st.k, hit = !t.ra || !t.rb; g.box("d" + i, X(i), y + 18, u - 5, 31, { t: String(t.d), size: 16, bold: true, r: 7, c: sh && hit ? "g2" : on ? "g1" : sh ? "soft" : "g0", fill: "tint", on }); [t.ra, t.rb].forEach((v, r) => { const z = sh && v === 0 && (r === 0 || t.ra !== 0); g.box("r" + r + "_" + i, X(i), y + 18 + (r + 1) * 36, u - 5, 29, { t: sh ? String(v) : "", size: 14.5, bold: z, r: 7, c: z ? "g2" : "line", fill: z ? "tint" : "pane", dash: !sh, on: z && on }); }); }); y += 116; } else note("w", ["(quá nhiều lần thử để vẽ)", "(too many tries to draw)"]);
    const k = Math.min((W - 90) / q, 70 / p, 12), w = Math.max(q * k, 26), h = Math.max(p * k, 12), cy = y + 40; if (st.re) { g.box("re", W / 2 + 12, cy, w, h, { t: "", r: 3, c: "g2", fill: "tint" }); if (p <= 12 && q <= 40 && k >= 5) { for (let i = 1; i < q; i++) g.line("gx" + i, W / 2 + 12 - w / 2 + i * k, cy - h / 2, W / 2 + 12 - w / 2 + i * k, cy + h / 2, { c: "g2", w: 0.6 }); for (let i = 1; i < p; i++) g.line("gy" + i, W / 2 + 12 - w / 2, cy - h / 2 + i * k, W / 2 + 12 + w / 2, cy - h / 2 + i * k, { c: "g2", w: 0.6 }); } g.text("sp", W / 2 + 12 - w / 2 - 8, cy, [pv, pe], { size: 14.5, bold: true, c: "g2", a: "end" }); g.text("sq", W / 2 + 12, cy + h / 2 + 12, [qv, qe], { size: 14.5, bold: true, c: "g2" }); } y = cy + 64;
    if (st.done) ans([`${pv} và ${qv}`, `${pe} and ${qe}`]);
    g.text("floor", 0, y, "");
  },
};
