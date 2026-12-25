const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3309, Maximum Possible Number by Binary Concatenation. Count the possibilities before being clever. Three numbers can stand in only six orders, so glue the binary strings together in every order and keep the largest value. Viewers play, pause, step or scrub, switch language, change speed and try random triples of numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3]] },
    ex1: { name: ["Số lớn chưa chắc đứng trước", "The biggest need not lead"], input: [[2, 8, 16]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(3, () => r(1, 31))];
  },
  code: [
    ["tốt nhất = 0", "best = 0"],
    ["với mỗi thứ tự trong 6 thứ tự:", "for each of the 6 orders:"],
    ["    giá trị = 0", "    value = 0"],
    ["    với mỗi số x theo thứ tự đó:", "    for each number x in that order:"],
    ["        dịch giá trị sang trái đúng số bit của x,   rồi gắn x vào cuối", "        shift value left by the bit length of x,   then attach x"],
    ["    tốt nhất = max(tốt nhất, giá trị)", "    best = max(best, value)"],
    ["trả về tốt nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const b = A.map((v) => v.toString(2)), O = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]], V = O.map((o) => parseInt(o.map((i) => b[i]).join(""), 2)); let answer = 0, bi = 0; const T = O.map((o, q) => { const w = V[q] > answer; if (w) { answer = V[q]; bi = q; } return { q, w, bi, bs: answer }; }), mx = A.indexOf(Math.max(...A)), g0 = V.filter((_, q) => O[q][0] === mx).every((v) => v < answer);
    push(0, ["Nối ba chuỗi nhị phân", "Glue three binary strings"], ["Xếp ba số theo thứ tự nào đó, nối dạng nhị phân lại rồi đọc thành <b>một số</b>. Tìm số lớn nhất.", "Put the three numbers in some order, glue their binary forms and read <b>one number</b>. Find the largest."], {});
    push(0, [`Lớn nhất là ${num(answer)}`, `The largest is ${numE(answer)}`], [`Thứ tự <b>${O[bi].map((i) => A[i]).join(", ")}</b>.`, `The order <b>${O[bi].map((i) => A[i]).join(", ")}</b>.`], { k: 0, only: bi });
    push(1, ["Cho số lớn nhất đứng trước?", "Put the largest number first?"], g0 ? [`Không đúng: để ${num(A[mx])} đứng đầu thì <b>không đạt</b> ${num(answer)}.`, `Wrong: with ${numE(A[mx])} in front, <b>${numE(answer)} is out of reach</b>.`] : ["Không phải lúc nào cũng đúng. Ví dụ 16 = 10000 có <b>nhiều số 0</b>, đứng đầu lại thiệt.", "Not always. For instance 16 = 10000 carries <b>many zeros</b>, which hurts in front."], {});
    push(2, ["Chỉ có 6 thứ tự", "There are only 6 orders"], ["Ba số thì có <b>3 × 2 × 1 = 6</b> cách xếp. Thử hết là xong.", "Three numbers give <b>3 × 2 × 1 = 6</b> arrangements. Just try them all."], { k: 0, lines: [0, 1] });
    T.forEach((t) => { const o = O[t.q], s = o.map((i) => b[i]); push(2, [`${o.map((i) => A[i]).join(", ")}: được ${num(V[t.q])}`, `${o.map((i) => A[i]).join(", ")}: gives ${numE(V[t.q])}`], [`${s.join("·")} = <b>${num(V[t.q])}</b>. ${t.w ? "Lớn nhất tới giờ." : "Không hơn."}`, `${s.join("·")} = <b>${numE(V[t.q])}</b>. ${t.w ? "The largest so far." : "No better."}`], { k: t.q + 1, cur: t.q, bi: t.bi, bs: t.bs, lines: [1, 2, 3, 4, 5] }); });
    end([`Số lớn nhất: <b>${num(answer)}</b>.`, `The largest number: <b>${numE(answer)}</b>.`], ["6 thứ tự, mỗi thứ tự 3 lần nối: <b>O(1)</b>.", "6 orders, 3 joins each: <b>O(1)</b>."], ["Trước khi nghĩ mẹo, <b>đếm xem có bao nhiêu khả năng</b>.", "Before looking for a trick, <b>count the possibilities</b>."], { k: 6, bi, lines: [6] });
    return { answer, steps, A, b, O, V };
  },

  draw(st, g, { A, b, O, V, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const co = ["g0", "g1", "g3"]; note("h", ["ba số và dạng nhị phân:", "the numbers in binary:"], { size: 13 }); const u = Math.min(100, (W - 10) / 3); A.forEach((v, i) => { g.box("a" + i, W / 2 + (i - 1) * u, y + 20, u - 8, 40, { t: "", r: 7, ...look(co[i]) }); g.text("av" + i, W / 2 + (i - 1) * u, y + 12, v, { size: 16, bold: true }); g.text("ab" + i, W / 2 + (i - 1) * u, y + 30, b[i], { size: 14 }); }); y += 50;
    if (st.k != null) { const L = b.join("").length, cw = Math.min(13, (W - 90) / (L + 2)), rw = cw * L + 18, x0 = W / 2 - (rw + 74) / 2; O.forEach((o, q) => { if (st.only != null && st.only !== q) return; const on = st.only != null || q < st.k, cy = y + 14 + (st.only != null ? 0 : q * 31), bst = st.only === q || (st.k > 0 && st.bi === q); let x = x0; o.forEach((i) => { const w = b[i].length * cw + 6; g.box("r" + q + "_" + i, x + w / 2, cy, w - 1, 25, { t: b[i], size: Math.min(14, cw * 1.75), bold: true, r: 5, ...look(on ? co[i] + (q === st.cur ? "!" : "") : co[i] + "-") }); x += w; }); g.box("v" + q, x0 + rw + 40, cy, 66, 25, { t: on ? V[q] : "", size: 13.5, bold: true, r: 5, ...look(bst ? "g2#" : on ? "" : "-") }); }); y += st.only != null ? 34 : 6 * 31 + 4; }
    if (st.done) ans([`${answer}`, `${answer}`]);
    g.text("floor", 0, y, "");
  },
};
