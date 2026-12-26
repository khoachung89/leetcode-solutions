const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 241, Different Ways to Add Parentheses. Some operator is always carried out last, and it cuts the expression into two independent halves. Every value of the left half meets every value of the right half, from short pieces up to the whole. Viewers play, pause, step or scrub, switch language, change speed and try random expressions with two to four numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["5-2*3-1"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["2*3-4*5"] },
    ex1: { name: ["Hai phép trừ", "Two minus signs"], input: ["2-1-1"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 4); let s = "" + r(0, 9); for (let i = 1; i < n; i++) s += "+-*"[r(0, 2)] + r(0, 9); return [s];
  },
  code: [
    ["giá_trị(đoạn):          (nhớ lại kết quả đã tính)", "values(piece):          (remember finished pieces)"],
    ["    chỉ có một số:     trả về [số đó]", "    a single number:     return [that number]"],
    ["    với mỗi phép toán trong đoạn, coi nó là phép CUỐI CÙNG:", "    for each operator in the piece, taken as the LAST one:"],
    ["        với mỗi a ∈ giá_trị(bên trái),     mỗi b ∈ giá_trị(bên phải):", "        for each a ∈ values(left),     each b ∈ values(right):"],
    ["            ghi thêm   a (phép) b", "            add   a (operator) b"],
    ["trả về giá_trị(cả biểu thức)", "return values(the whole expression)"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const T = s.match(/\d+|[-+*]/g), N = T.filter((_, i) => i % 2 === 0).map(Number), O = T.filter((_, i) => i % 2), n = N.length, V = {}, S = [], sm = n <= 4 && N.every((v) => v <= 99), sy = { "+": "+", "-": "−", "*": "×" }, neg = (x) => (x < 0 ? `(${String(x).replace("-", "−")})` : String(x)), f1 = (a, o, b) => (o === "+" ? a + b : o === "-" ? a - b : a * b); for (let i = 0; i < n; i++) V[i + "_" + i] = [{ v: N[i], e: String(N[i]) }]; for (let L = 2; L <= n; L++) for (let i = 0; i + L <= n; i++) { const j = i + L - 1, R = []; for (let k = i; k < j; k++) { const nw = []; for (const a of V[i + "_" + k]) for (const b of V[k + 1 + "_" + j]) { const v = f1(a.v, O[k], b.v) + 0; nw.push({ v, e: `${k > i ? `(${a.e})` : a.e} ${sy[O[k]]} ${j > k + 1 ? `(${b.e})` : b.e}`, a: a.v, b: b.v }); } R.push(...nw); if (sm) S.push({ i, j, k, nw, up: R.map((x) => x.v) }); } V[i + "_" + j] = R; } const E = V["0_" + (n - 1)], answer = E.map((x) => x.v), m = n - 1; let fa = 1; for (let q = 2; q <= m; q++) fa *= q; const ty = s.replace(/\*/g, "×").replace(/-/g, "−"), sT = T.map((t) => sy[t] || t), F = (l, f) => l.slice(0, 8).map(f).join(", ") + (l.length > 8 ? ", …" : "");
    push(0, ["Mọi cách đặt ngoặc", "Every way to put in brackets"], [`Đặt ngoặc khác nhau thì <b>${ty}</b> cho kết quả khác nhau. Liệt kê kết quả của <b>mọi cách</b>, trùng cũng giữ.`, `Different brackets give <b>${ty}</b> different values. List the value of <b>every way</b>, repeats included.`], { d: 0 });
    push(0, [`Có ${num(answer.length)} cách`, `There ${answer.length === 1 ? "is" : "are"} ${numE(answer.length)} way${es(answer.length)}`], [`${E.slice(0, 5).map((x) => `${x.e}${n > 1 ? ` = <b>${num(x.v)}</b>` : ""}`).join(", ")}${E.length > 5 ? "…" : ""}.`, `${E.slice(0, 5).map((x) => `${x.e}${n > 1 ? ` = <b>${numE(x.v)}</b>` : ""}`).join(", ")}${E.length > 5 ? "…" : ""}.`], { d: 0, fi: 1 });
    push(1, ["Thử mọi thứ tự làm các phép tính?", "Try every order of the operations?"], fa > answer.length ? [`${num(m)} phép có <b>${num(fa)}</b> thứ tự nhưng chỉ có <b>${num(answer.length)}</b> cách đặt ngoặc: làm bên trái trước hay bên phải trước thì vẫn là <b>một cách</b>.`, `${numE(m)} operations have <b>${numE(fa)}</b> orders but only <b>${numE(answer.length)}</b> bracketings: doing the left or the right part first is <b>the same way</b>.`] : ["Từ 3 phép trở lên sẽ <b>đếm trùng</b>: 3 phép có 6 thứ tự nhưng chỉ có 5 cách đặt ngoặc.", "From 3 operations on this <b>counts twice</b>: 3 operations have 6 orders but only 5 bracketings."], { d: 0 });
    push(2, ["Phép nào được làm cuối cùng?", "Which operation comes last?"], ["Luôn có đúng <b>một phép cuối</b>. Nó chia biểu thức thành hai nửa <b>độc lập</b>. Biết mọi giá trị của hai nửa là ghép được. Đoạn chỉ có một số thì có một giá trị.", "There is always exactly <b>one last operation</b>. It cuts the expression into two <b>independent</b> halves. Know all values of both and combine them. A single number has one value."], { d: 0, tb: 1, lines: [0, 1, 2] });
    if (sm) S.forEach((q, z) => push(2, [`${T.slice(2 * q.i, 2 * q.j + 1).map((t) => sy[t] || t).join(" ")}: phép ${sy[O[q.k]]} thứ ${q.k + 1} làm cuối`, `${T.slice(2 * q.i, 2 * q.j + 1).map((t) => sy[t] || t).join(" ")}: operator ${q.k + 1}, ${sy[O[q.k]]}, goes last`], [`${q.nw.slice(0, 4).map((x) => `${neg(x.a)} ${sy[O[q.k]]} ${neg(x.b)} = <b>${num(x.v)}</b>`).join(", ")}.`, `${q.nw.slice(0, 4).map((x) => `${neg(x.a)} ${sy[O[q.k]]} ${neg(x.b)} = <b>${numE(x.v)}</b>`).join(", ")}.`], { d: z + 1, tb: 1, q: z, lines: [2, 3, 4] })); else push(2, ["Làm từ đoạn ngắn tới đoạn dài", "From short pieces to long ones"], [`Cả biểu thức có ${num(answer.length)} giá trị: ${F(answer, num)}.`, `The whole expression has ${numE(answer.length)} values: ${F(answer, numE)}.`], { d: 0, lines: [2, 3, 4] });
    end([`<b>${F(answer, num)}</b>.`, `<b>${F(answer, numE)}</b>.`], ["Mỗi đoạn chỉ tính một lần. Số kết quả tăng rất nhanh: 1, 2, 5, 14, 42…", "Each piece is worked out once. The number of results grows fast: 1, 2, 5, 14, 42…"], ["Cấu trúc lồng nhau? Hỏi <b>bước cuối cùng là gì</b>, rồi giải hai nửa riêng.", "Nested structure? Ask <b>what the last step is</b>, then solve the two halves on their own."], { d: S.length, tb: 1, fi: 1, lines: [5] });
    return { answer, steps, sT: sm ? sT : [], N, S: S.map((q) => ({ i: q.i, j: q.j, k: q.k, up: q.up })), n, sm, as: F(answer, num), answer };
  },

  draw(st, g, { sT, N, S, n, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(biểu thức quá dài để vẽ)", "(expression too long to draw)"]); else { const mi = (v) => String(v).replace("-", "−"), q = st.q != null ? S[st.q] : null, sg = (W - 8) / n, uw = Math.min(110, sg), x0 = (W - n * uw) / 2, XN = (i) => x0 + (i + 0.5) * uw, y1 = y + 20; sT.forEach((t, z) => { const i = z >> 1, op = z % 2, x = op ? XN(i) + uw / 2 : XN(i), inn = q && i >= q.i && (op ? i < q.j : i <= q.j), last = q && op && i === q.k, c = !inn ? (q ? "soft" : op ? "soft" : "ink") : last ? "g1" : i <= q.k && (!op || i < q.k) ? "g0" : "g3"; g.box("t" + z, x, y1, op ? 26 : Math.min(40, uw - 32), op ? 26 : 36, { t, size: op ? 18 : 18, bold: true, r: op ? 13 : 6, c, fill: last ? "solid" : op && !inn ? "none" : "tint" }); }); const val = {}; for (let i = 0; i < n; i++) val[i + "_" + i] = [N[i]]; for (let z = 0; z < st.d; z++) val[S[z].i + "_" + S[z].j] = S[z].up; const rh = 40, t0 = y1 + 48; if (st.tb) for (let L = 1; L <= n; L++) for (let i = 0; i + L <= n; i++) { const j = i + L - 1, bw = (n * uw) / (n - L + 1), key = i + "_" + j, v = val[key], me = q && q.i === i && q.j === j, le = q && q.i === i && q.k === j, ri = q && q.k + 1 === i && q.j === j, t = v ? v.map(mi).join(", ") : ""; g.box("v" + key, x0 + (i + 0.5) * bw, t0 + (L - 1) * rh, bw - 6, rh - 8, { t, size: Math.max(11, Math.min(16, ((bw - 12) / Math.max(1, t.length)) * 1.85)), bold: true, r: 6, c: st.fi && L === n ? "g2" : me ? "g1" : le ? "g0" : ri ? "g3" : v ? "soft" : "line", fill: v ? (le || ri || (st.fi && L === n) ? "solid" : "tint") : "none", on: me }); } y = t0 + (n - 1) * rh + 24; note("lg", st.tb ? ["mỗi ô: mọi giá trị của một đoạn, ngắn ở trên", "each box: all values of one piece, short ones on top"] : [" ", " "], { size: 12.5 }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
