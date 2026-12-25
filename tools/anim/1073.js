const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1073, Adding Two Negabinary Numbers. Add column by column as at school, but the next column weighs −2 times as much. So a 2 that is carried becomes −1, and a missing 1 is borrowed as +1. Viewers play, pause, step or scrub, switch language, change speed and try random short numbers in base −2.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 1, 0, 1], [1, 0, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 1, 1, 1], [1, 0, 1]] },
    ex1: { name: ["Tổng bằng 0", "The sum is zero"], input: [[1], [1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const f = () => { const n = r(1, 6); return n === 1 ? [r(0, 1)] : [1, ...arr(n - 1, () => r(0, 1))]; }; return [f(), f()];
  },
  code: [
    ["nhớ = 0", "carry = 0"],
    ["từ cột phải nhất sang trái,     tới khi hết chữ số và nhớ = 0:", "from the rightmost column to the left,     until no digits and carry = 0:"],
    ["    s = chữ số trên + chữ số dưới + nhớ", "    s = upper digit + lower digit + carry"],
    ["    viết s mod 2          (0 hoặc 1)", "    write s mod 2          (0 or 1)"],
    ["    nhớ = −(s − chữ số vừa viết) / 2", "    carry = −(s − digit written) / 2"],
    ["cắt các số 0 thừa ở đầu", "cut the extra zeros in front"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const T = []; let i = A.length - 1, j = B.length - 1, c = 0; while (i >= 0 || j >= 0 || c) { const a = i >= 0 ? A[i] : 0, b = j >= 0 ? B[j] : 0, s = a + b + c, d = s & 1, nc = -(s >> 1); T.push({ a: i >= 0 ? A[i] : null, b: j >= 0 ? B[j] : null, c, s, d, n: nc + 0 }); c = nc; i--; j--; } const w = T.length, answer = T.map((t) => t.d).reverse(); while (answer.length > 1 && !answer[0]) answer.shift(); const cut = w - answer.length, sm = w <= 8, val = (x) => x.reduce((v, d) => -2 * v + d, 0), va = sm ? val(A) : 0, vb = sm ? val(B) : 0, vc = va + vb, pm = (x) => (x < 0 ? `(${num(x)})` : num(x)), pe = (x) => (x < 0 ? `(${numE(x)})` : numE(x));
    push(0, ["Cộng hai số viết trong cơ số −2", "Add two numbers written in base −2"], ["Các cột từ phải sang có trọng số <b>1, −2, 4, −8, 16, …</b> Trả về tổng, cũng viết trong cơ số −2.", "From the right the columns weigh <b>1, −2, 4, −8, 16, …</b> Return the sum, also in base −2."], { k: 0 });
    push(0, sm ? [`${num(va)} + ${pm(vb)} = ${num(vc)}`, `${numE(va)} + ${pe(vb)} = ${numE(vc)}`] : ["Hai số rất dài", "Two very long numbers"], [answer.length <= 14 ? `Viết trong cơ số −2: <b>${answer.join("")}</b>.` : `Tổng có ${num(answer.length)} chữ số.`, answer.length <= 14 ? `In base −2: <b>${answer.join("")}</b>.` : `The sum has ${numE(answer.length)} digits.`], { k: w, ct: 1 });
    push(1, ["Nhớ 1 như cộng nhị phân thường?", "Carry 1 as in ordinary binary?"], ["1 + 1 = 2. Viết 0, nhớ 1 sang cột bên trái thì cột đó nặng −2, thành <b>−2 chứ không phải 2</b>. Đổi ra số thường rồi cộng thì số dài 1.000 chữ số sẽ tràn.", "1 + 1 = 2. Write 0 and carry 1: the next column weighs −2, so that makes <b>−2, not 2</b>. Converting to ordinary numbers overflows with 1,000 digits."], { k: 0 });
    push(2, ["Nhớ phải đổi dấu", "The carry changes its sign"], ["Cột bên trái nặng gấp −2 lần, nên dư 2 ở cột này là <b>−1</b> ở cột kia. Cần s = chữ số + (−2) × nhớ.", "The next column weighs −2 times as much, so 2 too many here is <b>−1</b> there. We need s = digit + (−2) × carry."], { k: 0, lines: [0] });
    if (sm) T.forEach((t, k) => push(2, [`Cột ${num((-2) ** k)}: s = ${num(t.s)}, viết ${t.d}, nhớ ${num(t.n)}`, `Column ${numE((-2) ** k)}: s = ${numE(t.s)}, write ${t.d}, carry ${numE(t.n)}`], [`${t.a ?? 0} + ${t.b ?? 0}${t.c ? ` ${t.c < 0 ? "−" : "+"} 1` : ""} = ${num(t.s)} = <b>${t.d}</b> + (−2) × <b>${pm(t.n)}</b>.`, `${t.a ?? 0} + ${t.b ?? 0}${t.c ? ` ${t.c < 0 ? "−" : "+"} 1` : ""} = ${numE(t.s)} = <b>${t.d}</b> + (−2) × <b>${pe(t.n)}</b>.`], { k: k + 1, u: k, lines: [2, 3, 4] })); else push(2, ["Cộng từng cột", "Column by column"], [`${num(w)} cột. Số nhớ chỉ là −1, 0 hoặc 1.`, `${numE(w)} columns. The carry is only −1, 0 or 1.`], { k: 0, lines: [1, 2, 3, 4] });
    push(2, cut ? [`Cắt ${cut} số 0 thừa`, `Cut ${cut} extra zero${es(cut)}`] : ["Không có số 0 thừa", "No extra zeros"], ["Số nhớ −1 có thể triệt tiêu chữ số đầu. Vẫn giữ lại ít nhất một chữ số.", "A carry of −1 may cancel the leading digits. At least one digit is kept."], { k: w, ct: 1, lines: [5] });
    end([answer.length <= 14 ? `<b>[${answer.join(", ")}]</b>` : `Tổng có <b>${num(answer.length)}</b> chữ số.`, answer.length <= 14 ? `<b>[${answer.join(", ")}]</b>` : `The sum has <b>${numE(answer.length)}</b> digits.`], ["Mỗi cột một phép tính nhỏ: <b>O(n + m)</b>.", "One tiny sum per column: <b>O(n + m)</b>."], ["Cơ số lạ thì vẫn cộng theo cột. Chỉ cần hỏi: <b>một đơn vị ở cột kia bằng mấy ở cột này?</b>", "In an odd base, still add by columns. Just ask: <b>what is one unit of the next column worth here?</b>"], { k: w, ct: 1 });
    return { answer, steps, T: sm ? T : [], w, cut, sm, vs: sm ? [va, vb, vc].map(num) : [], ve: sm ? [va, vb, vc].map(numE) : [], tx: answer.length <= 14 ? answer.join("") : num(answer.length) + "…", answer };
  },

  draw(st, g, { T, w, cut, sm, vs, ve, tx }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(số quá dài để vẽ)", "(numbers too long to draw)"]); else { const mn = (v) => String(v).replace("-", "−"), R = [...T.keys()].reverse(); const rows = [R.map((k) => mn((-2) ** k)), R.map((k) => (T[k].a === null ? "" : String(T[k].a))), R.map((k) => (T[k].b === null ? "" : String(T[k].b))), R.map((k) => (k <= st.k && k && st.k ? mn(T[k].c) : "")), R.map((k) => (k < st.k ? String(T[k].d) : ""))]; table("tb", rows, (v, i, c) => { const k = R[c], u = st.u === k, x = u ? "!" : ""; if (i === 0) return (k % 2 ? "g1" : "g0") + x; if (i === 1 || i === 2) return v === "" ? "line" : "soft" + x; if (i === 3) return v === "" ? "line" : (T[k].c < 0 ? "red" : T[k].c > 0 ? "g3" : "") + (u || st.u === k - 1 ? "!" : ""); return v === "" ? "line" : st.ct && k >= w - cut ? "soft~-" : "g2" + x; }, { side: [["trọng số", "weight"], ["số trên", "upper"], ["số dưới", "lower"], ["nhớ", "carry"], ["kết quả", "result"]], sw: 66, max: 46, h: 34, size: 17 }); y += 4; if (st.ct) note("vv", [`${vs[0]} + ${vs[1].startsWith("−") ? "(" + vs[1] + ")" : vs[1]} = ${vs[2]}`, `${ve[0]} + ${ve[1].startsWith("−") ? "(" + ve[1] + ")" : ve[1]} = ${ve[2]}`], { size: 14.5, bold: true, c: "g2" }); }
    if (st.done) ans([tx, tx]);
    g.text("floor", 0, y, "");
  },
};
