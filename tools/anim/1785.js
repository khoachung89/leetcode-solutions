const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1785, Minimum Elements to Add to Form a Given Sum. Only the current sum matters. Each new number moves it by at most the limit, so divide the gap by the limit and round up. Viewers play, pause, step or scrub, switch language, change speed and try random arrays, limits and goals.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, -3, 5, 1], 5, -8] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, -1, 1], 3, -4] },
    ex1: { name: ["Đã đúng tổng rồi", "The sum is already right"], input: [[2, 2], 5, 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const l = r(1, 6); return [arr(r(1, 6), () => r(-l, l)), l, r(-15, 15)];
  },
  code: [
    ["tổng = cộng mọi số trong mảng", "sum = add up the array"],
    ["thiếu = |đích − tổng|", "gap = |goal − sum|"],
    ["trả về ⌈thiếu / giới hạn⌉          (làm tròn lên)", "return ⌈gap / limit⌉          (rounded up)"],
  ],

  record([A, L, G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const s = A.reduce((a, b) => a + b, 0), d = Math.abs(G - s), answer = Math.ceil(d / L), sg = G < s ? -1 : 1, J = [s], sm = A.length <= 10 && answer <= 8 && d <= 40 && Math.abs(s) <= 999 && Math.abs(G) <= 999; if (sm) for (let i = 1; i <= answer; i++) J.push(i === answer ? G : s + sg * L * i); const st1 = sm ? J.slice(1).map((v, i) => v - J[i]) : [], fl = Math.floor(d / L), ps = (v) => (v > 0 ? "+" : "") + num(v), pe = (v) => (v > 0 ? "+" : "") + numE(v);
    push(0, ["Thêm ít nhất bao nhiêu số?", "How few numbers to add?"], [`Mọi số, cũ và mới, nằm trong đoạn <b>−${num(L)} tới ${num(L)}</b>. Thêm ít nhất mấy số để tổng bằng đúng <b>${num(G)}</b>?`, `All numbers, old and new, lie between <b>−${numE(L)} and ${numE(L)}</b>. How few must be added so the sum is exactly <b>${numE(G)}</b>?`], { k: 0 });
    push(0, [`Thêm ${num(answer)} số`, `Add ${numE(answer)} number${es(answer)}`], sm && answer ? [`Ví dụ thêm ${st1.map(ps).join(", ")}.`, `For example ${st1.map(pe).join(", ")}.`] : [answer ? "Chỉ cần một phép chia." : "Tổng đã đúng, không cần thêm.", answer ? "One division is enough." : "The sum is right already, nothing to add."], { k: answer });
    push(1, ["Chia rồi làm tròn xuống?", "Divide and round down?"], fl < answer ? [`${num(d)} chia ${num(L)} được ${num(fl)} lần đầy, <b>còn hở ${num(d - fl * L)}</b>. Phải thêm một số nữa để lấp phần dư.`, `${numE(d)} over ${numE(L)} gives ${numE(fl)} full step${es(fl)}, <b>leaving ${numE(d - fl * L)}</b>. One more number must cover the rest.`] : ["Ở đây chia hết nên không sao, nhưng nếu còn dư thì phải <b>thêm một số nữa</b>.", "It divides evenly here, but any remainder needs <b>one more number</b>."], { k: fl, bad: fl < answer });
    push(2, ["Mảng cũ chỉ góp một con số: tổng", "The array matters only by its sum"], sm ? [`Tổng là ${A.map((v) => (v < 0 ? `(${num(v)})` : v)).join(" + ")} = <b>${num(s)}</b>.`, `The sum is ${A.map((v) => (v < 0 ? `(${numE(v)})` : v)).join(" + ")} = <b>${numE(s)}</b>.`] : [`Tổng là <b>${num(s)}</b>.`, `The sum is <b>${numE(s)}</b>.`], { k: 0, lines: [0] });
    push(2, [`Còn thiếu ${num(d)}`, `The gap is ${numE(d)}`], [`Từ ${num(s)} tới ${num(G)} là <b>|${num(G)} − ${s < 0 ? `(${num(s)})` : num(s)}| = ${num(d)}</b>.`, `From ${numE(s)} to ${numE(G)} it is <b>|${numE(G)} − ${s < 0 ? `(${numE(s)})` : numE(s)}| = ${numE(d)}</b>.`], { k: 0, gap: true, lines: [1] });
    if (sm) for (let i = 1; i <= answer; i++) push(2, [`Thêm ${ps(st1[i - 1])}: tổng thành ${num(J[i])}`, `Add ${pe(st1[i - 1])}: the sum becomes ${numE(J[i])}`], i < answer || Math.abs(st1[i - 1]) === L ? [`Bước dài nhất có thể là ${num(L)}. Còn thiếu ${num(Math.abs(G - J[i]))}.`, `The longest possible step is ${numE(L)}. Still ${numE(Math.abs(G - J[i]))} to go.`] : ["Số cuối chỉ cần bằng <b>phần dư</b>, luôn nằm trong giới hạn.", "The last number just covers <b>the remainder</b>, always within the limit."], { k: i, lines: [2] }); else push(2, ["Bước dài nhất có thể", "The longest steps possible"], [`⌈${num(d)} / ${num(L)}⌉ = <b>${num(answer)}</b>.`, `⌈${numE(d)} / ${numE(L)}⌉ = <b>${numE(answer)}</b>.`], { k: answer, lines: [2] });
    end([`Cần thêm ít nhất <b>${num(answer)}</b> số.`, `At least <b>${numE(answer)}</b> number${es(answer)} must be added.`], ["Cộng mảng một lượt: <b>O(n)</b>.", "One pass to sum: <b>O(n)</b>."], ["Có <b>cận dưới</b>, rồi chỉ ra <b>một cách đạt được</b> nó: thế là xong chứng minh.", "Find <b>a lower bound</b>, then show <b>a way to reach it</b>: that completes the proof."], { k: answer, lines: [2] });
    return { answer, steps, A: sm ? A : [], L, G, s, J, st1, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, L, G, s, J, st1, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(các số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const neg = (v) => String(v).replace("-", "−"), pl = (v) => (v > 0 ? "+" : "") + neg(v); cells("a", [...A, ...st1.map((v, i) => (i < st.k ? v : ""))].map((v) => (v === "" ? "" : neg(v))), (v, i) => (i < A.length ? "g0" : v === "" ? "line~" : st.bad ? "red" : "g1"), { idx: false, max: 36, size: 16 }); const lo = Math.min(s, G) - 1, hi = Math.max(s, G) + 1, k = (W - 44) / (hi - lo), X = (v) => 22 + (v - lo) * k, yb = y + 78; g.line("ax", X(lo), yb, X(hi), yb, { c: "soft", w: 1.8 }); for (let v = lo; v <= hi; v++) g.line("k" + v, X(v), yb - (v === 0 ? 7 : 4), X(v), yb + (v === 0 ? 7 : 4), { c: "soft", w: v === 0 ? 2.4 : 1 }); if (s !== G) { g.line("gp", X(s), yb, X(G), yb, { c: st.bad ? "red" : st.gap ? "g1" : "line", w: 5, dash: !st.gap }); } for (let i = 0; i < Math.min(st.k, J.length - 1); i++) { const a = Math.min(J[i], J[i + 1]), b = Math.max(J[i], J[i + 1]), wd = (b - a) * k; g.line("j" + i, X(a), yb - 6, X(b), yb - 6, { c: st.bad ? "red" : "g1", w: 3, bend: Math.min(34, 10 + wd / 4) }); if (wd > 20) g.text("jt" + i, X((a + b) / 2), yb - 6 - Math.min(34, 10 + wd / 4) - 11, pl(st1[i]), { size: 15, bold: true, c: st.bad ? "red" : "g1" }); } const near = Math.abs(X(s) - X(G)) < 76; g.box("s", X(s), yb, 15, 15, { t: "", r: 7.5, c: "g0", fill: "solid", layer: 2 }); g.text("sl", Math.max(40, Math.min(W - 40, X(s))), yb + 21, [`tổng ${neg(s)}`, `sum ${neg(s)}`], { size: 14, bold: true, c: "g0" }); if (s !== G) g.box("t", X(G), yb, 15, 15, { t: "", r: 7.5, c: "g2", fill: "solid", layer: 2 }); g.text("gl", Math.max(40, Math.min(W - 40, X(G))), yb + (near ? 39 : 21), [`đích ${neg(G)}`, `goal ${neg(G)}`], { size: 14, bold: true, c: "g2" }); y = yb + (near ? 56 : 40); }
    if (st.done) ans([`${out} số`, outE]);
    g.text("floor", 0, y, "");
  },
};
