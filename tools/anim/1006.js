const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1006, Clumsy Factorial. The signs come in a cycle of four, and × and / bind tighter. So the long line falls apart into rows of four numbers, each worth one small product and one number to add. Viewers play, pause, step or scrub, switch language, change speed and try random small n.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [11] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [10] },
    ex1: { name: ["Một nhóm", "One group"], input: [4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 20)];
  },
  code: [
    ["k = n, dấu = +", "k = n, sign = +"],
    ["trong khi còn số:", "while numbers are left:"],
    ["    phần nhân chia = k × (k − 1) / (k − 2),     bỏ phần lẻ, thiếu số nào thì bỏ số đó", "    product part = k × (k − 1) / (k − 2),     rounded down, skipping missing numbers"],
    ["    tổng = tổng ± phần nhân chia", "    total = total ± product part"],
    ["    tổng = tổng + (k − 3) nếu có", "    total = total + (k − 3) if there"],
    ["    k − 4,     từ nhóm sau dấu là −", "    k − 4,     later groups get the sign −"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const op = ["×", "/", "+", "−"], G = []; let t = 0; for (let k = n; k >= 1; k -= 4) { let h = k; if (k >= 2) h *= k - 1; if (k >= 3) h = Math.floor(h / (k - 2)); const s = G.length ? -1 : 1, p = t; t += s * h; const q = k >= 4 ? k - 3 : 0; t += q; if (n <= 24) G.push({ k, h, s, q, p, t }); else G.length++; } const answer = t, sm = n <= 24, line = (f) => { let o = f(n); for (let i = n - 1, j = 0; i >= 1; i--, j++) o += ` ${op[j % 4]} ${f(i)}`; return o; }; let lr = n; for (let i = n - 1, j = 0; i >= 1; i--, j++) lr = j % 4 === 0 ? lr * i : j % 4 === 1 ? Math.trunc(lr / i) : j % 4 === 2 ? lr + i : lr - i; const gs = sm ? G.filter(Boolean) : [], md = (g) => [g.k, g.k - 1, g.k - 2].filter((x) => x >= 1).join(" × ").replace(/ × (\d+)$/, (m, a) => (g.k >= 3 ? ` / ${a}` : m));
    push(0, ["Giai thừa vụng về", "The clumsy factorial"], [sm ? `Thay vì nhân hết, chèn lần lượt <b>×, /, +, −</b>: ${line(String)}.` : `Các phép ×, /, +, − lặp lại giữa các số từ ${num(n)} về 1.`, sm ? `Instead of multiplying all, put in <b>×, /, +, −</b> in turn: ${line(String)}.` : `The signs ×, /, +, − repeat between the numbers from ${numE(n)} down to 1.`], { k: 0 });
    push(0, [`Kết quả là ${num(answer)}`, `The result is ${numE(answer)}`], ["Phép chia bỏ phần lẻ. Nhân và chia làm trước cộng và trừ.", "Division drops the fraction. Multiplying and dividing come before adding and subtracting."], { k: 9 });
    push(1, ["Cứ tính từ trái sang phải?", "Just go from left to right?"], lr !== answer ? [`Ra <b>${n <= 200 ? num(lr) : "một số khác"}</b>, sai: sau dấu − phải làm phép nhân chia <b>trước</b> rồi mới trừ.`, `That gives <b>${n <= 200 ? numE(lr) : "something else"}</b>, wrong: after a −, the product must be done <b>first</b> and then subtracted.`] : ["Với n nhỏ thế này thì không sao, vì chưa có dấu − nào. Dài hơn là sai: nhân chia phải làm trước.", "For so small an n it does no harm, as there is no − yet. Longer ones go wrong: products come first."], { k: 0 });
    push(2, ["Cứ bốn số là một nhóm", "Every four numbers form a group"], ["Mỗi nhóm có một phần <b>nhân chia</b> và một số <b>cộng thêm</b>. Nhóm đầu mang dấu +, các nhóm sau mang dấu −.", "Each group has one <b>product part</b> and one number <b>to add</b>. The first group gets +, all later ones −."], { k: 0, lines: [0] });
    if (sm) gs.forEach((g, i) => push(2, [`Nhóm ${i + 1}: ${num(g.p)} ${g.s < 0 ? "−" : "+"} ${g.h}${g.q ? ` + ${g.q}` : ""} = ${num(g.t)}`, `Group ${i + 1}: ${numE(g.p)} ${g.s < 0 ? "−" : "+"} ${g.h}${g.q ? ` + ${g.q}` : ""} = ${numE(g.t)}`], [`${md(g)} = ${g.h}${g.k >= 3 ? " (bỏ phần lẻ)" : ""}${g.q ? `, rồi cộng ${g.q}.` : ". Hết số để cộng."}`, `${md(g)} = ${g.h}${g.k >= 3 ? " (rounded down)" : ""}${g.q ? `, then add ${g.q}.` : ". No number left to add."}`], { k: i + 1, u: i, t: g.t, lines: g.q ? [2, 3, 4] : [2, 3] })); else push(2, ["Cộng dồn từng nhóm", "Add up group by group"], [`${num(Math.ceil(n / 4))} nhóm.`, `${numE(Math.ceil(n / 4))} groups.`], { k: 0, lines: [1, 2, 3, 4, 5] });
    end([`Kết quả: <b>${num(answer)}</b>.`, `The result: <b>${numE(answer)}</b>.`], ["Mỗi nhóm vài phép tính: <b>O(n)</b>.", "A few operations per group: <b>O(n)</b>."], ["Biểu thức dài mà có <b>nhịp lặp lại</b>? Cắt nó theo nhịp rồi tính từng nhóm.", "A long expression with <b>a repeating beat</b>? Cut it along the beat and work group by group."], { k: 9 });
    return { answer, steps, gs, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { gs, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(biểu thức quá dài để vẽ)", "(expression too long to draw)"]); else { const u = Math.min(40, (W - 30) / 8.4), x0 = W / 2 - 4.1 * u, X = (c) => x0 + c * u, h = 42; gs.forEach((q, i) => { const cy = y + 19 + i * h, on = i < st.k, cu = st.u === i, C = ["g0", "g1", "g3", "g4"][i % 4], nm = [q.k, q.k - 1, q.k - 2].filter((v) => v >= 1), op = ["×", "/"]; g.text("s" + i, X(0.1), cy, i ? "−" : "+", { size: 19, bold: true, c: i ? "red" : "g2" }); nm.forEach((v, j) => { g.box("n" + i + "." + j, X(0.95 + j * 1.35), cy, u * 0.92, 31, { t: String(v), size: Math.max(11, Math.min(16, u * 0.42)), bold: true, r: 6, c: C, fill: "tint", on: cu }); if (j) g.text("o" + i + "." + j, X(0.95 + j * 1.35 - 0.68), cy, op[j - 1], { size: 16, bold: true, c: "soft" }); }); if (on) { g.text("e" + i, X(4.35), cy, "=", { size: 16, bold: true, c: "soft" }); g.box("h" + i, X(5.15), cy, u, 31, { t: String(q.h), size: Math.max(11, Math.min(16, u * 0.42)), bold: true, r: 6, c: i ? "red" : "g2", fill: "tint", on: cu }); } if (q.q) { g.text("p" + i, X(6.3), cy, "+", { size: 17, bold: true, c: "g2" }); g.box("q" + i, X(7.1), cy, u * 0.92, 31, { t: String(q.q), size: Math.max(11, Math.min(16, u * 0.42)), bold: true, r: 6, c: "g2", fill: on ? "tint" : "pane", on: cu }); } }); y += gs.length * h + 4; if (st.t != null) note("tt", [`tổng: ${String(st.t).replace("-", "−")}`, `total: ${String(st.t).replace("-", "−")}`], { size: 15, bold: true, c: "g2" }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
