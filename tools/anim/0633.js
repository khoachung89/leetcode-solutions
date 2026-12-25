const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 633, Sum of Square Numbers. The squares 0, 1, 4, 9 … are already in order, so this is the search for two numbers with a given sum. One finger starts at 0, the other at the largest square, and each step drops one square for good. Viewers play, pause, step or scrub, switch language, change speed and try random numbers up to 100.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [41] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5] },
    ex1: { name: ["Không được", "Impossible"], input: [21] },
    ex2: { name: ["Dùng một số hai lần", "The same number twice"], input: [18] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 100)];
  },
  code: [
    ["a = 0,     b = căn bậc hai của c, bỏ phần lẻ", "a = 0,     b = square root of c, rounded down"],
    ["khi a ≤ b:", "while a ≤ b:"],
    ["    a² + b² = c:     trả về true", "    a² + b² = c:     return true"],
    ["    a² + b² < c:     a += 1", "    a² + b² < c:     a += 1"],
    ["    a² + b² > c:     b −= 1", "    a² + b² > c:     b −= 1"],
    ["trả về false", "return false"],
  ],

  record([c]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let q = Math.floor(Math.sqrt(c)); while (q * q > c) q--; while ((q + 1) * (q + 1) <= c) q++; let a = 0, b = q, answer = false, ns = 0; const S = [], sm = q <= 12; while (a <= b) { const s = a * a + b * b; ns++; const t = s === c ? 0 : s < c ? -1 : 1; if (sm) S.push({ a, b, s, t }); if (!t) { answer = true; break; } if (t < 0) a++; else b--; } const pr = (q + 1) * (q + 2) / 2;
    push(0, [`${num(c)} có là tổng hai số bình phương?`, `Is ${numE(c)} a sum of two squares?`], ["Tìm hai số nguyên không âm a và b với <b>a² + b² = c</b>. Được phép dùng số 0, và a có thể bằng b.", "Find whole numbers a and b, not negative, with <b>a² + b² = c</b>. Zero is allowed, and a may equal b."], { k: -1 });
    push(0, answer ? [`Được: ${num(a)}² + ${num(b)}²`, `Yes: ${numE(a)}² + ${numE(b)}²`] : ["Không được", "No"], answer ? [`${num(a * a)} + ${num(b * b)} = ${num(c)}.`, `${numE(a * a)} + ${numE(b * b)} = ${numE(c)}.`] : ["Không cặp nào cho tổng đúng bằng nó.", "No pair gives exactly this sum."], { k: sm && answer ? S.length - 1 : -1, fi: 1 });
    push(1, ["Thử mọi cặp?", "Try every pair?"], [`Từ 0 tới ${num(q)} có <b>${num(pr)}</b> cặp. Với c khoảng 2 tỉ thì có hơn <b>một tỉ</b> cặp.`, `From 0 to ${numE(q)} there ${pr === 1 ? "is" : "are"} <b>${numE(pr)}</b> pair${es(pr)}. For c near 2 billion there are more than <b>a billion</b>.`], { k: -1 });
    push(2, ["Các số bình phương đã xếp sẵn", "The squares are in order already"], [`Đặt một ngón ở số nhỏ nhất, một ngón ở ${num(q)}² = ${num(q * q)}. Tổng <b>thiếu</b> thì chỉ có cách tăng số nhỏ, tổng <b>thừa</b> thì chỉ có cách giảm số lớn.`, `Put one finger on the smallest and one on ${numE(q)}² = ${numE(q * q)}. If the sum is <b>too small</b>, only the small one can grow; if <b>too large</b>, only the large one can shrink.`], { k: 0, st0: 1, lines: [0] });
    if (sm) S.forEach((t, k) => push(2, [`${t.a * t.a} + ${t.b * t.b} = ${t.s}: ${t.t ? (t.t < 0 ? "thiếu" : "thừa") : "đúng!"}`, `${t.a * t.a} + ${t.b * t.b} = ${t.s}: ${t.t ? (t.t < 0 ? "too small" : "too large") : "right!"}`], t.t < 0 ? [`Ngay cả số lớn nhất còn lại đi với ${t.a}² cũng chưa đủ, nên <b>bỏ hẳn ${t.a}</b>.`, `Even the largest left is not enough with ${t.a}², so <b>drop ${t.a}</b> for good.`] : t.t > 0 ? [`Ngay cả số nhỏ nhất còn lại đi với ${t.b}² cũng đã thừa, nên <b>bỏ hẳn ${t.b}</b>.`, `Even the smallest left is too much with ${t.b}², so <b>drop ${t.b}</b> for good.`] : [`${t.a}² + ${t.b}² = ${c}.`, `${t.a}² + ${t.b}² = ${c}.`], { k, cur: 1, lines: [1, t.t ? (t.t < 0 ? 3 : 4) : 2] })); else push(2, ["Hai ngón tiến lại gần nhau", "The two fingers move together"], [`Chỉ ${num(ns)} bước.`, `Just ${numE(ns)} step${es(ns)}.`], { k: 0, lines: [1, 3, 4] });
    if (!answer) push(2, ["Hai ngón đã đi qua nhau", "The fingers have passed each other"], ["Mọi số đều đã bị bỏ: <b>false</b>.", "Every number has been dropped: <b>false</b>."], { k: S.length, lines: [5] });
    end(answer ? [`Được: <b>${num(a)}² + ${num(b)}²</b>.`, `Yes: <b>${numE(a)}² + ${numE(b)}²</b>.`] : ["Không được: <b>false</b>.", "No: <b>false</b>."], ["Mỗi bước bỏ một số, có khoảng √c số: <b>O(√c)</b>.", "Each step drops one number, and there are about √c: <b>O(√c)</b>."], ["Tìm hai số có tổng cho trước trong dãy <b>đã xếp</b>: <b>hai ngón từ hai đầu</b>.", "Two numbers with a given sum in an <b>ordered</b> list: <b>two fingers from both ends</b>."], { k: sm && answer ? S.length - 1 : S.length, fi: 1 });
    return { answer, steps, c, q, S, sm, answer };
  },

  draw(st, g, { c, q, S, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều số bình phương để vẽ)", "(too many squares to draw)"]); else { const n = q + 1, cw = Math.min(44, (W - 12) / n), x0 = (W - n * cw) / 2, X = (i) => x0 + (i + 0.5) * cw, t = S[st.k], over = st.k >= S.length, t0 = y + 44, L = t && !st.st0 || t ? t.a : over ? n : 0, R = t ? t.b : over ? -1 : q; for (let i = 0; i < n; i++) { const isA = t && i === t.a, isB = t && i === t.b, dead = st.k >= 0 && !st.fi && (i < L || i > R), dd = st.fi && t && !isA && !isB; g.text("i" + i, X(i), t0 - 28, String(i), { size: 13, c: "soft", bold: isA || isB }); g.box("c" + i, X(i), t0, cw - 4, 32, { t: String(i * i), size: Math.max(11, Math.min(15, (cw - 6) / (String(i * i).length * 0.56))), bold: true, r: 6, c: isA && isB ? "g3" : isA ? "g1" : isB ? "g2" : dead || dd || (over && !st.fi) ? "line" : "g0", fill: isA || isB ? "solid" : dead ? "none" : "tint", dash: dead, on: isA || isB }); } y = t0 + 34; if (t) { g.text("pa", X(t.a), t0 + 27, t.a === t.b ? "a b" : "a", { size: 14, bold: true, c: "g1" }); if (t.a !== t.b) g.text("pb", X(t.b), t0 + 27, "b", { size: 14, bold: true, c: "g2" }); } const mx = Math.max(c, ...S.map((s) => s.s), 1), ww = Math.min(W - 40, 400), bx = (W - ww) / 2, V = (v) => (v / mx) * ww, yb = y + 40; g.box("bg", bx + V(c) / 2, yb, Math.max(4, V(c)), 26, { t: "", r: 4, c: "line", fill: "pane", layer: 0 }); if (t) { const A = V(t.a * t.a), B = V(t.b * t.b); if (B > 0) g.box("sb", bx + B / 2, yb, B, 22, { t: B > 24 && Math.abs(bx + B / 2 - bx - V(c)) > 14 ? String(t.b * t.b) : "", size: 13, bold: true, r: 4, c: "g2", fill: "tint" }); if (A > 0) g.box("sa", bx + B + A / 2, yb, A, 22, { t: A > 24 && Math.abs(B + A / 2 - V(c)) > 14 ? String(t.a * t.a) : "", size: 13, bold: true, r: 4, c: "g1", fill: "tint" }); } g.line("lc", bx + V(c), yb - 20, bx + V(c), yb + 20, { c: "red", w: 3, layer: 2 }); g.text("tc", Math.max(40, Math.min(W - 40, bx + V(c))), yb + 32, `c = ${c}`, { size: 13, bold: true, c: "red" }); y = yb + 48; }
    if (st.done) ans([String(answer), String(answer)]);
    g.text("floor", 0, y, "");
  },
};
