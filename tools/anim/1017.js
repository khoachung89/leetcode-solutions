const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1017, Convert to Base -2. Same recipe as for any base: take the last digit, divide, repeat. In base −2 the last digit is just odd or even, and taking it away first makes the division by −2 exact. Viewers play, pause, step or scrub, switch language, change speed and try random small whole numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [13] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2] },
    ex1: { name: ["Số lớn hơn", "A larger number"], input: [100] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 60)];
  },
  code: [
    ["n = 0:     trả về \"0\"", "n = 0:     return \"0\""],
    ["trong khi n ≠ 0:", "while n ≠ 0:"],
    ["    chữ số = n chẵn thì 0, lẻ thì 1", "    digit = 0 when n is even, 1 when odd"],
    ["    n = (n − chữ số) / (−2)", "    n = (n − digit) / (−2)"],
    ["trả về các chữ số, viết ngược lại", "return the digits, reversed"],
  ],

  record([x]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const T = []; let n = x; while (n !== 0) { const d = Math.abs(n) % 2, q = (n - d) / -2 + 0; T.push({ n, d, q }); n = q; } const w = T.length, answer = w ? T.map((t) => t.d).reverse().join("") : "0", sm = w <= 9, P = T.map((t, k) => (-2) ** k), pt = T.map((t, k) => (t.d ? P[k] : null)).filter((v) => v !== null).reverse(), ex = (f) => pt.map((v, i) => (v < 0 ? (i ? " − " : "−") : i ? " + " : "") + f(Math.abs(v))).join(""), no = T.find((t) => t.n < 0 && t.d), pn = (v) => (v < 0 ? `(${num(v)})` : num(v)), pe = (v) => (v < 0 ? `(${numE(v)})` : numE(v));
    push(0, [`Viết ${num(x)} trong cơ số −2`, `Write ${numE(x)} in base −2`], ["Từ phải sang, các cột có trọng số <b>1, −2, 4, −8, 16, …</b> Mỗi chữ số là 0 hoặc 1.", "From the right the columns weigh <b>1, −2, 4, −8, 16, …</b> Every digit is 0 or 1."], { k: 0 });
    push(0, w <= 12 ? [`${num(x)} thành ${answer}`, `${numE(x)} becomes ${answer}`] : [`${num(x)} cần ${w} chữ số`, `${numE(x)} needs ${w} digits`], [w && w <= 12 ? `${ex(num)} = ${num(x)}.` : w ? "Xem các bước sau." : "Số 0 viết là 0.", w && w <= 12 ? `${ex(numE)} = ${numE(x)}.` : w ? "See the next steps." : "Zero is written 0."], { k: w, ct: 1 });
    push(1, ["Dùng phép chia lấy dư của máy?", "Use the machine's remainder?"], [`Với số âm, nhiều ngôn ngữ cho <b>số dư âm</b>: ${no ? num(no.n) : "−3"} chia −2 có thể dư <b>−1</b>, không phải là chữ số.`, `For negative numbers many languages give a <b>negative remainder</b>: ${no ? numE(no.n) : "−3"} by −2 may leave <b>−1</b>, which is no digit.`], { k: 0 });
    push(2, ["Chữ số cuối là chẵn hay lẻ", "The last digit is odd or even"], ["Mọi trọng số khác đều chẵn, nên chỉ chữ số cuối quyết định chẵn lẻ. <b>Trừ nó đi trước</b> thì số còn lại chẵn, chia cho −2 vừa khít.", "All other weights are even, so only the last digit decides odd or even. <b>Take it away first</b>: what is left is even, and dividing by −2 is exact."], { k: 0, lines: w ? [1] : [0] });
    if (sm) T.forEach((t, k) => push(2, [`${num(t.n)} ${t.d ? "lẻ" : "chẵn"}: viết ${t.d}`, `${numE(t.n)} is ${t.d ? "odd" : "even"}: write ${t.d}`], [`(${num(t.n)} − ${t.d}) / (−2) = <b>${num(t.q)}</b>.${t.q ? "" : " Hết, dừng lại."}`, `(${numE(t.n)} − ${t.d}) / (−2) = <b>${numE(t.q)}</b>.${t.q ? "" : " Nothing is left, stop."}`], { k: k + 1, u: k, lines: [2, 3] })); else push(2, ["Lặp lại tới khi n = 0", "Repeat until n = 0"], [`${w} chữ số.`, `${w} digits.`], { k: 0, lines: [1, 2, 3] });
    if (w) push(2, ["Đọc từ trái sang và thử lại", "Read from the left and check"], w <= 12 ? [`${ex(num)} = <b>${num(x)}</b>. Đúng.`, `${ex(numE)} = <b>${numE(x)}</b>. Right.`] : ["Các chữ số ra từ phải sang trái.", "The digits came out from right to left."], { k: w, ct: 1, lines: [4] });
    end([w <= 14 ? `<b>"${answer}"</b>` : `Chuỗi dài <b>${w}</b> chữ số.`, w <= 14 ? `<b>"${answer}"</b>` : `A string of <b>${w}</b> digits.`], ["Mỗi bước n còn khoảng một nửa: <b>O(log n)</b>.", "Each step halves n, roughly: <b>O(log n)</b>."], ["Đổi cơ số lạ? Vẫn là <b>lấy chữ số cuối, chia, lặp lại</b>. Chỉ cần giữ chữ số không âm.", "A strange base? Still <b>last digit, divide, repeat</b>. Just keep the digit from going negative."], { k: w, ct: 1 });
    return { answer, steps, T: sm ? T : [], P: P.slice(0, 9), w, sm, x, tx: w <= 20 ? answer : "✓", answer };
  },

  draw(st, g, { T, P, w, sm, x, tx }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(số quá dài để vẽ)", "(number too long to draw)"]); else if (!w) cells("z0", ["0"], () => "g2", { idx: false }); else { const mn = (v) => String(v).replace("-", "−"), R = [...T.keys()].reverse(); const rows = [R.map((k) => mn(P[k])), R.map((k) => (k <= st.k && (st.k || !k) ? mn(T[k].n) : "")), R.map((k) => (k < st.k ? String(T[k].d) : ""))], top = [["trọng số", "weight"], ["n còn lại", "n left"], ["chữ số", "digit"]]; if (st.ct) rows.push(R.map((k) => (T[k].d ? mn(P[k]) : "0"))), top.push(["đóng góp", "adds"]); table("tb", rows, (v, i, c) => { const k = R[c], u = st.u === k ? "!" : ""; if (i === 0) return (k % 2 ? "g1" : "g0") + u; if (v === "") return "line"; if (i === 1) return u ? "g3!" : "g3"; if (i === 2) return "g2" + u; return T[k].d ? (k % 2 ? "g1" : "g0") : "soft-"; }, { side: top, sw: 68, max: 50, h: 36, size: 17 }); y += 2; if (st.u != null && !st.done) note("nx", T[st.u].q ? [`n tiếp theo: ${mn(T[st.u].q)}`, `next n: ${mn(T[st.u].q)}`] : ["n = 0, dừng", "n = 0, stop"], { size: 14, bold: true, c: "g3" }); }
    if (st.done) ans([tx, tx]);
    g.text("floor", 0, y, "");
  },
};
