const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 477, Total Hamming Distance. Do not look at pairs, look at columns of bits. In one column every 1 differs from every 0, so that column adds ones times zeros, and the columns simply add up. Viewers play, pause, step or scrub, switch language, change speed and try random three to six numbers below 32.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 14, 6, 1, 12]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 14, 2]] },
    ex1: { name: ["Giống hệt nhau", "All the same"], input: [[7, 7, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => r(0, 31))];
  },
  code: [
    ["tổng = 0", "total = 0"],
    ["với mỗi vị trí bit:", "for each bit position:"],
    ["    một = số các số có bit 1 ở đó", "    ones = how many numbers have a 1 there"],
    ["    tổng += một · (n − một)", "    total += ones · (n − ones)"],
    ["trả về tổng", "return total"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, bl = (x) => (x ? x.toString(2).length : 1), w = Math.max(...A.map(bl)), sm = n <= 8 && w <= 6, C = []; let answer = 0; for (let b = w - 1; b >= 0; b--) { const o = A.filter((x) => Math.floor(x / 2 ** b) % 2 === 1).length; C.push({ b, o, c: o * (n - o) }); answer += o * (n - o); } const pr = (n * (n - 1)) / 2, dist = (a, b) => { let c = 0; for (let k = 0; k < w; k++) if (Math.floor(a / 2 ** k) % 2 !== Math.floor(b / 2 ** k) % 2) c++; return c; }, d01 = n > 1 ? dist(A[0], A[1]) : 0;
    push(0, ["Tổng số bit khác nhau của mọi cặp", "Bits that differ, summed over all pairs"], [n > 1 ? `Khoảng cách Hamming của hai số là <b>số vị trí bit khác nhau</b>: ${num(A[0])} và ${num(A[1])} khác nhau ${d01} chỗ. Cộng lại cho mọi cặp.` : "Khoảng cách Hamming của hai số là <b>số vị trí bit khác nhau</b>. Cộng lại cho mọi cặp.", n > 1 ? `The Hamming distance of two numbers is <b>the number of bit places that differ</b>: ${numE(A[0])} and ${numE(A[1])} differ in ${d01}. Add this up over all pairs.` : "The Hamming distance of two numbers is <b>the number of bit places that differ</b>. Add this up over all pairs."], { k: 0, two: n > 1 ? 1 : 0 });
    push(0, [`Tổng là ${num(answer)}`, `The total is ${numE(answer)}`], [`Cộng trên ${num(pr)} cặp.`, `Summed over ${numE(pr)} pair${es(pr)}.`], { k: 0 });
    push(1, ["So từng cặp số?", "Compare every pair?"], [`Ở đây ${num(pr)} cặp thì được, nhưng 10.000 số là <b>50 triệu cặp</b>, mỗi cặp lại phải xem 30 bit.`, `${numE(pr)} pair${es(pr)} here ${pr === 1 ? "is" : "are"} fine, but 10,000 numbers make <b>50 million pairs</b>, with 30 bits to look at each.`], { k: 0 });
    push(2, ["Đừng nhìn cặp, hãy nhìn cột", "Do not look at pairs, look at columns"], ["Trong một cột bit, hai số khác nhau khi <b>một số có 1, số kia có 0</b>. Mỗi số 1 ghép với mỗi số 0, nên cột đó góp <b>số các 1 × số các 0</b>.", "Within one column of bits two numbers differ when <b>one has a 1 and the other a 0</b>. Every 1 pairs with every 0, so the column adds <b>ones × zeros</b>."], { k: 0, lines: [0] });
    let s = 0; if (sm) C.forEach((t, k) => { s += t.c; push(2, [`Cột ${2 ** t.b}: ${t.o} × ${n - t.o} = ${t.c}`, `Column ${2 ** t.b}: ${t.o} × ${n - t.o} = ${t.c}`], [`${t.o} số có bit 1, ${n - t.o} số có bit 0${t.c ? "" : ", không cặp nào khác nhau ở đây"}. Tổng tới giờ: <b>${s}</b>.`, `${t.o} with a 1, ${n - t.o} with a 0${t.c ? "" : ", so no pair differs here"}. Total so far: <b>${s}</b>.`], { k: k + 1, cur: k, lines: [1, 2, 3] }); }); else push(2, ["Làm từng cột", "Go through the columns"], [`${num(w)} cột, cộng lại được ${num(answer)}.`, `${numE(w)} column${es(w)}, together ${numE(answer)}.`], { k: w, lines: [1, 2, 3] });
    end([`Tổng: <b>${num(answer)}</b>.`, `The total: <b>${numE(answer)}</b>.`], ["Mỗi cột đọc n số, nhiều nhất 30 cột: <b>O(30 · n)</b>.", "Each column reads n numbers, at most 30 columns: <b>O(30 · n)</b>."], ["Tổng trên mọi cặp: <b>đổi thứ tự cộng</b>, tính xem mỗi vị trí góp bao nhiêu.", "Sums over all pairs: <b>swap the order of adding</b> and ask what each place contributes."], { k: w });
    return { answer, steps, A: sm ? A : [], C: sm ? C : [], n, w, sm, as: num(answer), answer };
  },

  draw(st, g, { A, C, n, w, sm, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều số hoặc bit để vẽ)", "(too many numbers or bits to draw)"]); else { const R = table("t", A.map((x) => C.map((c) => String(Math.floor(x / 2 ** c.b) % 2))), (v, i, j) => { const on = j === st.cur, two = st.two && i < 2; if (st.cur != null) return on ? (v === "1" ? "g1#" : "g0!") : j < st.k ? "-" : ""; if (two) { const o = Math.floor(A[1 - i] / 2 ** C[j].b) % 2; return String(o) !== v ? "g1!" : "g0"; } return v === "1" ? "g1" : "g0"; }, { top: C.map((c) => String(2 ** c.b)), side: A.map((x) => String(x)), sw: 26, max: 52, h: 34, size: 17 }); y += 14; C.forEach((c, j) => { const see = j < st.k; g.box("c" + j, R.X(j), y, Math.min(46, (w > 1 ? R.X(1) - R.X(0) : 52) - 6), 30, { t: see ? String(c.c) : "", size: 16, bold: true, r: 6, c: see ? "g2" : "line", fill: see ? "tint" : "none", on: j === st.cur }); }); y += 26; note("lg", st.k ? ["hàng dưới: phần góp của mỗi cột", "bottom row: what each column adds"] : ["đầu cột: giá trị của bit", "column heads: value of the bit"], { size: 13, c: "soft" }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
