const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 227, Basic Calculator II. The expression is a sum of terms, and each term is a run of times and divide. Only the term being built can still change, so one variable holds it and another holds the sum of all that is settled. Viewers play, pause, step or scrub, switch language, change speed and try random expressions with two to six numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1-2*3+8/3"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["3+2*2"] },
    ex1: { name: ["Có dấu cách", "With spaces"], input: [" 3+5 / 2 "] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 6); let s = "" + r(0, 12); for (let i = 1; i < n; i++) { const o = "+-*/"[r(0, 3)]; s += (r(0, 4) ? "" : " ") + o + (o === "/" ? r(1, 9) : r(0, 12)); } return [s];
  },
  code: [
    ["tổng = 0,     hạng = 0,     phép = +          (phép đứng TRƯỚC số)", "total = 0,     term = 0,     op = +          (the operator BEFORE the number)"],
    ["với mỗi số x:", "for each number x:"],
    ["    phép là + hay −:     tổng += hạng,     hạng = +x hay −x", "    op is + or −:     total += term,     term = +x or −x"],
    ["    phép là ×:     hạng = hạng × x", "    op is ×:     term = term × x"],
    ["    phép là ÷:     hạng = hạng ÷ x,     bỏ phần lẻ          (về phía 0)", "    op is ÷:     term = term ÷ x,     dropping the fraction          (towards 0)"],
    ["    phép = dấu đứng sau x", "    op = the sign after x"],
    ["trả về tổng + hạng", "return total + term"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const K = s.match(/\d+|[-+*/]/g), T = K.map((t) => ({ "*": "×", "/": "÷", "-": "−" })[t] || t), S = [], tm = []; let tot = 0, hg = 0, ps = 0; const z = (v) => v + 0 || 0; for (let i = 0; i < K.length; i += 2) { const x = +K[i], o = i ? K[i - 1] : "+", h0 = hg, t0 = tot; if (o === "+" || o === "-") { tot += hg; hg = o === "+" ? x : z(-x); tm.push({ a: i, b: i, v: hg }); ps++; } else { hg = z(o === "*" ? hg * x : Math.trunc(hg / x)); tm.at(-1).b = i; tm.at(-1).v = hg; } S.push({ i, x, o, h0, t0, hg, tot, k: tm.length, tm: tm.map((q) => ({ ...q })) }); } const answer = tot + hg, sm = T.length <= 13 && T.every((t) => t.length <= 3); let lr = +K[0]; for (let i = 2; i < K.length; i += 2) { const x = +K[i], o = K[i - 1]; lr = o === "+" ? lr + x : o === "-" ? lr - x : o === "*" ? lr * x : x ? Math.trunc(lr / x) : lr; } lr = z(lr); const ex = T.length <= 15 ? T.join(" ") : T.slice(0, 13).join(" ") + " …", pr = (v, f) => (v < 0 ? `(${f(v)})` : f(v));
    push(0, ["Tính biểu thức có + − × ÷", "Evaluate an expression with + − × ÷"], [`<b>${ex}</b>. Nhân chia làm trước, cộng trừ làm sau, phép chia <b>bỏ phần lẻ</b>. Không có ngoặc.`, `<b>${ex}</b>. Times and divide come first, plus and minus after, and division <b>drops the fraction</b>. No brackets.`], {});
    push(0, [`Kết quả là ${num(answer)}`, `The value is ${numE(answer)}`], [tm.length > 1 ? `Cộng ${num(tm.length)} số hạng: ${tm.slice(0, 7).map((q) => pr(q.v, num)).join(" + ")}${tm.length > 7 ? " + …" : ""}.` : "Chỉ có một số hạng.", tm.length > 1 ? `Adding ${numE(tm.length)} terms: ${tm.slice(0, 7).map((q) => pr(q.v, numE)).join(" + ")}${tm.length > 7 ? " + …" : ""}.` : "There is just one term."], { tm });
    push(1, ["Cứ tính từ trái sang phải?", "Just go from left to right?"], lr !== answer ? [`Ra <b>${num(lr)}</b>, sai: dấu cộng hay trừ <b>chưa được làm vội</b>, vì phép nhân chia phía sau có thể giành lấy số đó.`, `That gives <b>${numE(lr)}</b>, wrong: a plus or minus <b>must not be done yet</b>, since a times or divide behind it may claim the number.`] : ["Ở đây tình cờ đúng, nhưng 3 + 2 × 2 sẽ ra 10 thay vì <b>7</b>: phép nhân phía sau giành lấy số 2.", "It happens to work here, but 3 + 2 × 2 would give 10 instead of <b>7</b>: the times behind claims the 2."], {});
    push(2, ["Biểu thức là tổng các số hạng", "The expression is a sum of terms"], ["Mỗi số hạng là một chuỗi nhân chia liền nhau, mang dấu của nó. Chỉ <b>số hạng đang dựng</b> còn thay đổi; mọi thứ trước đó <b>gộp vào một tổng</b>.", "Each term is a run of times and divide with its sign. Only <b>the term being built</b> can still change; everything before it <b>goes into one total</b>."], { bx: 1, tot: 0, hg: 0, tm: [], lines: [0] });
    if (sm) S.forEach((q) => { const pm = q.o === "+" || q.o === "-"; push(2, pm ? (q.i ? [`Gặp ${q.o === "+" ? "+" : "−"} ${q.x}: chốt số hạng cũ`, `${q.o === "+" ? "+" : "−"} ${q.x}: settle the old term`] : [`Bắt đầu với ${q.x}`, `Start with ${q.x}`]) : [`Gặp ${q.o === "*" ? "×" : "÷"} ${q.x}: sửa số hạng đang dựng`, `${q.o === "*" ? "×" : "÷"} ${q.x}: change the term being built`], pm ? (q.i ? [`Tổng: ${num(q.t0)} + ${pr(q.h0, num)} = <b>${num(q.tot)}</b>. Số hạng mới: <b>${num(q.hg)}</b>.`, `Total: ${numE(q.t0)} + ${pr(q.h0, numE)} = <b>${numE(q.tot)}</b>. New term: <b>${numE(q.hg)}</b>.`] : ["Chưa cộng vội, xem phía sau là phép gì.", "Do not add it yet; see what comes next."]) : [`${num(q.h0)} ${q.o === "*" ? "×" : "÷"} ${q.x} = <b>${num(q.hg)}</b>${q.o === "/" && q.h0 % q.x ? ", bỏ phần lẻ" : ""}.`, `${numE(q.h0)} ${q.o === "*" ? "×" : "÷"} ${q.x} = <b>${numE(q.hg)}</b>${q.o === "/" && q.h0 % q.x ? ", fraction dropped" : ""}.`], { bx: 1, i: q.i, tot: q.tot, hg: q.hg, tm: q.tm, lines: [1, pm ? 2 : q.o === "*" ? 3 : 4, 5] }); }); else push(2, ["Đi qua từng số", "Go through the numbers"], [`${num(tm.length)} số hạng.`, `${numE(tm.length)} term${es(tm.length)}.`], { lines: [1, 2, 3, 4, 5] });
    push(2, ["Hết chuỗi: cộng nốt số hạng cuối", "End of string: add the last term"], [`${num(tot)} + ${pr(hg, num)} = <b>${num(answer)}</b>.`, `${numE(tot)} + ${pr(hg, numE)} = <b>${numE(answer)}</b>.`], { bx: 1, i: 99, tot: answer, hg: null, tm, lines: [6] });
    end([`<b>${num(answer)}</b>.`, `<b>${numE(answer)}</b>.`], ["Một lượt đi, vài biến: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "One pass, a few variables: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Phép nào chưa chắc thì <b>hoãn lại</b>; phần nào không đổi được nữa thì gộp ngay.", "<b>Put off</b> what is not certain yet; fold in at once what can no longer change."], { bx: 1, i: 99, tot: answer, hg: null, tm });
    return { answer, steps, T: sm ? T : [], sm, as: num(answer), answer };
  },

  draw(st, g, { T, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(biểu thức quá dài để vẽ)", "(expression too long to draw)"]); else { const mi = (v) => String(v).replace("-", "−"), w = T.map((t, i) => (i % 2 ? 26 : Math.max(30, 14 + t.length * 11))), tw = w.reduce((a, b) => a + b, 0), f = Math.min(1.25, (W - 8) / tw), xs = []; let x = (W - tw * f) / 2; w.forEach((v) => { xs.push(x + (v * f) / 2); x += v * f; }); const y1 = y + 20, M = st.tm || [], at = {}; M.forEach((q, k) => { for (let i = q.a; i <= q.b; i++) at[i] = k; if (q.a) at[q.a - 1] = k; }); const cur = st.hg != null ? M.length - 1 : -1; T.forEach((t, i) => { const k = at[i], c = k == null ? "soft" : k === cur ? "g1" : "g0"; if (i % 2) g.text("t" + i, xs[i], y1, t, { size: 19, bold: true, c: k == null ? "soft" : c }); else g.box("t" + i, xs[i], y1, w[i] * f - 3, 34, { t, size: Math.max(12, Math.min(17, ((w[i] * f - 5) / t.length) * 1.4)), bold: true, r: 6, c, fill: st.i === i ? "solid" : "tint" }); }); M.forEach((q, k) => { const a = q.a ? xs[q.a - 1] - w[q.a - 1] * f * 0.35 : xs[0] - (w[0] * f) / 2 + 2, b = xs[q.b] + (w[q.b] * f) / 2 - 3, c = k === cur ? "g1" : "g0"; g.line("u" + k, a, y1 + 25, b, y1 + 25, { c, w: 3 }); g.text("v" + k, Math.max(14, (a + b) / 2), y1 + 40, mi(q.v), { size: 14.5, bold: true, c }); }); y = y1 + 60; if (st.bx) { const bw = Math.min(140, (W - 24) / 2), yy = y + 34; [[["tổng đã chốt", "settled total"], st.tot, "g0"], [["số hạng đang dựng", "term being built"], st.hg, "g1"]].forEach(([t, v, c], k) => { const xc = W / 2 + (k ? 1 : -1) * (bw / 2 + 8); g.text("bt" + k, xc, y + 6, g.t(t), { size: 13, c, bold: true }); g.box("bx" + k, xc, yy, bw, 36, { t: v == null ? "" : mi(v), size: 18, bold: true, r: 7, c: st.i === 99 && !k ? "g2" : v == null ? "line" : c, fill: v == null ? "none" : st.i === 99 && !k ? "solid" : "tint" }); }); } y += 60; }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
