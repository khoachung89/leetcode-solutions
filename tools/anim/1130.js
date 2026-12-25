const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1130, Minimum Cost Tree From Leaf Values. Joining two neighbours costs their product and leaves the larger one. So each number is removed once, best by its smaller nearest neighbour that is at least as large; a decreasing stack finds it. Viewers play, pause, step or scrub, switch language, change speed and try random short leaf lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 2, 5, 3, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[6, 2, 4]] },
    ex1: { name: ["Giảm dần", "Decreasing"], input: [[5, 4, 3, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 7), () => r(1, 15))];
  },
  code: [
    ["ngăn xếp giảm dần,     đáy là ∞", "a decreasing stack,     with ∞ at the bottom"],
    ["với mỗi lá a:", "for each leaf a:"],
    ["    khi đỉnh ≤ a:     lấy đỉnh ra (gọi là x),     tốn x × min(đỉnh mới, a)", "    while top ≤ a:     pop it (call it x),     cost x × min(new top, a)"],
    ["    đẩy a vào", "    push a"],
    ["còn hơn 1 số:     lấy đỉnh ra,     tốn đỉnh × số ngay dưới", "more than 1 left:     pop the top,     cost top × the one below"],
    ["trả về tổng chi phí", "return the total cost"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, ND = A.map((v, i) => ({ v, l: -1, r: -1, h: 0, x: i, c: 0 })), G = A.map((_, i) => i), SK = [], T = []; let cost = 0; const jn = (i, k, why, a) => { const [p, q] = i < k ? [G[i], G[k]] : [G[k], G[i]], c = A[i] * A[k]; ND.push({ v: c, l: p, r: q, h: Math.max(ND[p].h, ND[q].h) + 1, x: (ND[p].x + ND[q].x) / 2, c: 1 }); G[k] = ND.length - 1; cost += c; T.push({ t: why, i, k, c, tot: cost, nd: ND.length, sk: [...SK], a }); }; for (let i = 0; i < n; i++) { while (SK.length && A[SK[SK.length - 1]] <= A[i]) { const m = SK.pop(), b = SK.length ? A[SK[SK.length - 1]] : Infinity; jn(m, b < A[i] ? SK[SK.length - 1] : i, 1, i); } SK.push(i); T.push({ t: 0, i, nd: ND.length, tot: cost, sk: [...SK], a: i }); } while (SK.length > 1) { const m = SK.pop(); jn(m, SK[SK.length - 1], 2, null); } const answer = cost, sm = n <= 8 && T.length <= 18; let nv = 0, mx = A[0]; for (let i = 1; i < n; i++) { nv += mx * A[i]; mx = Math.max(mx, A[i]); } const MH = Math.max(...ND.map((t) => t.h));
    push(0, ["Dựng cây rẻ nhất từ các lá", "Build the cheapest tree from the leaves"], ["Mỗi nút trong nối hai phần kề nhau và tốn <b>(lá lớn nhất bên trái) × (lá lớn nhất bên phải)</b>. Giữ nguyên thứ tự lá, tổng nhỏ nhất là bao nhiêu?", "Each inner node joins two neighbouring parts and costs <b>(largest leaf on the left) × (largest leaf on the right)</b>. With the leaf order fixed, what is the least total?"], { nd: n });
    push(0, [`Rẻ nhất là ${num(answer)}`, `The least is ${numE(answer)}`], [`${num(n - 1)} nút trong.`, `${numE(n - 1)} inner node${es(n - 1)}.`], { nd: sm ? ND.length : n });
    push(1, ["Cứ nối lần lượt từ trái sang?", "Just join from left to right?"], nv > answer ? [`Tốn <b>${num(nv)}</b>, đắt hơn ${num(answer)}. Số lớn bị kéo vào quá sớm và phải <b>nhân đi nhân lại</b>.`, `That costs <b>${numE(nv)}</b>, more than ${numE(answer)}. A large number joins too early and is <b>multiplied again and again</b>.`] : ["Ở đây thì trúng, nhưng nói chung sai: số lớn vào quá sớm sẽ bị <b>nhân đi nhân lại</b>.", "Lucky here, but wrong in general: a large number that joins early is <b>multiplied again and again</b>."], { nd: n });
    push(2, ["Nối hai số thì số nhỏ biến mất", "When two join, the smaller disappears"], ["Tốn a × b, còn lại max(a, b). Số nào rồi cũng bị bỏ <b>đúng một lần</b>, nên hãy ghép nó với <b>hàng xóm nhỏ hơn</b> trong hai hàng xóm lớn hơn nó.", "It costs a × b and leaves max(a, b). Every number goes <b>exactly once</b>, so join it with the <b>smaller</b> of its two larger neighbours."], { nd: n, sk: [], lines: [0] });
    if (sm) T.forEach((t) => push(2, t.t === 0 ? [`Đẩy ${A[t.i]} vào ngăn xếp`, `Push ${A[t.i]}`] : [`Bỏ ${A[t.i]}: ${A[t.i]} × ${A[t.k]} = ${t.c}`, `Remove ${A[t.i]}: ${A[t.i]} × ${A[t.k]} = ${t.c}`], t.t === 0 ? [t.sk.length > 1 ? "Ngăn xếp vẫn giảm dần, chưa biết gì thêm." : "Ngăn xếp đang chỉ có nó.", t.sk.length > 1 ? "The stack still decreases; nothing is decided yet." : "It is alone on the stack."] : t.t === 1 ? [`${A[t.a]} tới, không nhỏ hơn ${A[t.i]}. Hàng xóm nhỏ hơn là <b>${A[t.k]}</b>. Tổng ${t.tot}.`, `${A[t.a]} arrives, not smaller than ${A[t.i]}. The smaller neighbour is <b>${A[t.k]}</b>. Total ${t.tot}.`] : [`Hết lá. Đỉnh ghép với số ngay dưới nó. Tổng ${t.tot}.`, `No more leaves. The top joins the one below it. Total ${t.tot}.`], { nd: t.nd, sk: t.sk, i: t.t ? t.i : -1, k: t.k, a: t.t === 0 ? t.i : t.a, tot: t.tot, lines: t.t === 0 ? [1, 3] : t.t === 1 ? [1, 2] : [4] })); else push(2, ["Mỗi số vào và ra ngăn xếp một lần", "Each number is pushed and popped once"], [`Tổng ${num(answer)}.`, `Total ${numE(answer)}.`], { nd: n, sk: [], lines: [1, 2, 3, 4] });
    end([`Tổng nhỏ nhất: <b>${num(answer)}</b>.`, `Smallest total: <b>${numE(answer)}</b>.`], ["Mỗi số vào và ra một lần: <b>O(n)</b>.", "Each number goes in and out once: <b>O(n)</b>."], ["Cần <b>số lớn hơn gần nhất</b> ở hai bên? Ngăn xếp giảm dần cho cả hai cùng lúc.", "Need the <b>nearest larger number</b> on both sides? A decreasing stack gives both at once."], { nd: sm ? ND.length : n, lines: [5] });
    return { answer, steps, A: sm ? A : [], ND, MH, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, ND, MH, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều lá để vẽ)", "(too many leaves to draw)"]); else { const u = Math.min(58, (W - 16) / n), X = (x) => W / 2 + (x - (n - 1) / 2) * u, vs = Math.min(44, 210 / Math.max(1, MH)), yb = y + 18 + MH * vs, Y = (h) => yb - h * vs, gone = new Set(); ND.slice(0, st.nd).forEach((t, i) => { if (t.c) { [t.l, t.r].forEach((q) => g.line("e" + i + "_" + q, X(t.x), Y(t.h), X(ND[q].x), Y(ND[q].h), { c: i === st.nd - 1 && st.i >= 0 && !st.done ? "g1" : "soft", w: i === st.nd - 1 && st.i >= 0 && !st.done ? 3 : 1.8 })); } }); ND.slice(0, st.nd).forEach((t, i) => { const last = i === st.nd - 1 && st.i >= 0 && !st.done; if (t.c) g.box("n" + i, X(t.x), Y(t.h), Math.max(32, String(t.v).length * 10 + 12), 26, { t: String(t.v), size: 14, bold: true, r: 8, c: last ? "g1" : "g3", fill: "tint", on: last }); else g.box("n" + i, X(t.x), Y(0), Math.min(36, u - 7), 32, { t: String(t.v), size: 16, bold: true, r: 8, c: st.i === i ? "red" : st.k === i && st.i >= 0 ? "g2" : "g0", fill: "tint", on: st.a === i && !st.done }); }); y = yb + 26; if (st.sk && !st.done) { g.text("sl", W / 2, y + 4, ["ngăn xếp (đỉnh ở bên phải)", "stack (top on the right)"], { size: 12.5, c: "soft" }); y += 18; chips("sk", ["∞", ...st.sk.map((i) => String(A[i]))], (v, i) => (!i ? "line" : i === st.sk.length ? "g3!" : "g3"), { size: 14.5, h: 27 }); if (st.tot != null) chips("tt", [g.t(["tổng ", "total "]) + st.tot], () => "g2", { size: 13.5, h: 26 }); } }
    if (st.done) ans([`tổng ${out}`, `total ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
