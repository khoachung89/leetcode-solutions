const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2425, Bitwise XOR of All Pairings. In the table of all pairs, a number of the first array fills one whole row and a number of the second one whole column. An even number of copies cancels under XOR, so only the parity of the two lengths matters. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 7], [4, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 1, 3], [10, 2, 5, 0]] },
    ex1: { name: ["Triệt tiêu sạch", "Everything cancels"], input: [[1, 2], [3, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 5), () => r(0, 15)), arr(r(1, 5), () => r(0, 15))];
  },
  code: [
    ["kết quả = 0", "result = 0"],
    ["độ dài B lẻ:   kết quả XOR với mọi số của A          (mỗi số có mặt |B| lần)", "length of B is odd:   XOR every number of A into result          (each appears |B| times)"],
    ["độ dài A lẻ:   kết quả XOR với mọi số của B          (mỗi số có mặt |A| lần)", "length of A is odd:   XOR every number of B into result          (each appears |A| times)"],
    ["trả về kết quả", "return result"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = A.length, n = B.length, xs = (q) => q.reduce((a, b) => (a ^ b) >>> 0, 0), oa = n % 2 === 1, ob = m % 2 === 1, answer = ((oa ? xs(A) : 0) ^ (ob ? xs(B) : 0)) >>> 0, sm = m <= 6 && n <= 7 && [...A, ...B].every((v) => v < 512), keep = [...(oa ? A : []), ...(ob ? B : [])];
    push(0, ["XOR mọi cặp rồi XOR tất cả lại", "XOR every pair, then XOR it all"], ["Mỗi số của A ghép với <b>mọi số</b> của B, tính a XOR b, rồi gộp hết bằng XOR.", "Every number of A meets <b>every number</b> of B: take a XOR b, then XOR all results together."], {});
    push(0, [`Kết quả là ${num(answer)}`, `The result is ${numE(answer)}`], [`Có ${num(m)} × ${num(n)} = <b>${num(m * n)}</b> cặp.`, `There ${m * n === 1 ? "is" : "are"} ${numE(m)} × ${numE(n)} = <b>${numE(m * n)}</b> pair${es(m * n)}.`], { v: true });
    push(1, ["Tính từng cặp?", "Compute every pair?"], ["Hai mảng 100.000 số thì có <b>10 tỉ</b> cặp.", "Two arrays of 100,000 give <b>10 billion</b> pairs."], { v: true, bad: true });
    push(2, ["Bỏ ngoặc, đếm xem mỗi số có mặt mấy lần", "Drop the brackets, count the copies"], ["XOR đổi chỗ tuỳ ý. Có mặt <b>số chẵn lần thì mất</b>, số lẻ lần thì còn đúng một bản.", "XOR can be reordered freely. An <b>even</b> count vanishes; an odd count leaves one copy."], { p: true, lines: [0] });
    if (sm) { A.forEach((a, i) => { if (i < 3) push(2, [`Số ${a} của A có mặt ${n} lần`, `${a} from A appears ${n} time${es(n)}`], oa ? ["Lẻ lần: <b>còn lại một bản</b>.", "An odd count: <b>one copy stays</b>."] : ["Chẵn lần: <b>triệt tiêu hết</b>.", "An even count: <b>it all cancels</b>."], { p: true, r: i, ok: oa, lines: [1] }); }); B.forEach((b, j) => { if (j < 3) push(2, [`Số ${b} của B có mặt ${m} lần`, `${b} from B appears ${m} time${es(m)}`], ob ? ["Lẻ lần: <b>còn lại một bản</b>.", "An odd count: <b>one copy stays</b>."] : ["Chẵn lần: <b>triệt tiêu hết</b>.", "An even count: <b>it all cancels</b>."], { p: true, c: j, ok: ob, lines: [2] }); }); } else push(2, [`A có ${num(m)} số, B có ${num(n)} số`, `A has ${numE(m)}, B has ${numE(n)}`], [`Số của A ${oa ? "còn lại" : "mất hết"}, số của B ${ob ? "còn lại" : "mất hết"}.`, `The numbers of A ${oa ? "stay" : "cancel"}, those of B ${ob ? "stay" : "cancel"}.`], { lines: [1, 2] });
    end(keep.length && keep.length <= 8 && sm ? [`Còn lại ${keep.join(" XOR ")} = <b>${num(answer)}</b>.`, `What stays: ${keep.join(" XOR ")} = <b>${numE(answer)}</b>.`] : keep.length ? [`Kết quả: <b>${num(answer)}</b>.`, `The result: <b>${numE(answer)}</b>.`] : ["Không còn gì: <b>0</b>.", "Nothing stays: <b>0</b>."], ["Đi qua mỗi mảng nhiều nhất một lần: <b>O(m + n)</b>.", "At most one pass per array: <b>O(m + n)</b>."], ["XOR trên mọi cặp? Hãy <b>đếm chẵn lẻ</b> số lần mỗi số có mặt.", "XOR over all pairs? <b>Count the parity</b> of each number's copies."], { p: true, fin: true, lines: [3] });
    return { answer, steps, A, B, m, n, sm, oa, ob, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, B, m, n, sm, oa, ob, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(hai mảng quá lớn để vẽ)", "(arrays too large to draw)"]); else { const cw = Math.min(62, (W - 50) / n), h = 34, x0 = W / 2 + 18 - (cw * n) / 2, y0 = y + 14, X = (j) => x0 + (j + 0.5) * cw, Y = (i) => y0 + 34 + i * h; B.forEach((b, j) => { const on = st.c === j, sty = st.fin ? ob : on ? st.ok : true; g.box("b" + j, X(j), y0, Math.min(cw - 6, 40), 26, { t: String(b), size: 15, bold: true, r: 5, c: "g1", fill: st.fin && ob ? "solid" : "tint", on, dim: st.fin && !ob }); }); A.forEach((a, i) => g.box("a" + i, x0 - 24, Y(i), 34, 26, { t: String(a), size: 15, bold: true, r: 5, c: "g0", fill: st.fin && oa ? "solid" : "tint", on: st.r === i, dim: st.fin && !oa })); A.forEach((a, i) => B.forEach((b, j) => { const hit = st.r === i || st.c === j; g.box(`f${i}_${j}`, X(j), Y(i), cw - 4, h - 5, { t: st.p ? "" : st.v ? String(a ^ b) : "", size: 15, bold: true, r: 5, c: st.bad ? "red" : hit ? (st.ok ? "g2" : "red") : "soft", fill: st.bad || hit ? "tint" : "pane", on: hit, dash: !st.v && !st.p }); if (st.p) { const fs = Math.min(15, cw * 0.27), s = String(a).length + String(b).length > 4 ? 0.26 : 0.24; g.text(`p${i}_${j}`, X(j) - cw * s, Y(i), String(a), { size: Math.max(11, fs), bold: true, c: st.fin && !oa ? "soft" : "g0", dim: st.fin && !oa }); g.text(`q${i}_${j}`, X(j) + cw * s, Y(i), String(b), { size: Math.max(11, fs), bold: true, c: st.fin && !ob ? "soft" : "g1", dim: st.fin && !ob }); } })); y = Y(m - 1) + h / 2 + 4; note("lg", ["xanh: số của A, cam: số của B", "blue: from A, orange: from B"], { size: 12.5 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
