const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1641, Count Sorted Vowel Strings. A sorted word is fixed by how many of each vowel it has. Put n letters in a row with 4 dividers between the five vowels: every choice of places for the dividers is exactly one word. Viewers play, pause, step or scrub, switch language, change speed and try random lengths.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2] },
    ex1: { name: ["Chỉ một chữ", "Just one letter"], input: [1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 50)];
  },
  code: [
    ["xếp n chữ và 4 vạch ngăn     thành một hàng n + 4 chỗ", "place n letters and 4 dividers     in a row of n + 4 places"],
    ["mỗi cách chọn 4 chỗ cho vạch     = đúng một từ", "each choice of 4 places for dividers     = exactly one word"],
    ["trả về (n + 1)(n + 2)(n + 3)(n + 4) / 24", "return (n + 1)(n + 2)(n + 3)(n + 4) / 24"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const answer = ((n + 1) * (n + 2) * (n + 3) * (n + 4)) / 24, V = "aeiou", sm = n <= 7, mk = (w) => { const o = []; let q = 0; for (let v = 0; v < 5; v++) { while (q < w.length && w[q] === V[v]) o.push(w[q++]); if (v < 4) o.push("|"); } return o.join(""); }, rep = (c, k) => c.repeat(Math.max(0, k)), W0 = [rep("a", Math.ceil(n / 2)) + (n > 2 ? "i" : "") + rep("o", n - Math.ceil(n / 2) - (n > 2 ? 1 : 0)), rep("e", Math.floor(n / 2)) + rep("u", n - Math.floor(n / 2)), rep("i", n)], B = W0.map(mk), all5 = 5 ** n, big = n > 12, cs = (w) => [...V].map((c) => [...w].filter((z) => z === c).length);
    push(0, [`Từ ${num(n)} nguyên âm, xếp đúng thứ tự`, `${numE(n)}-letter vowel words in order`], ["Chỉ dùng a, e, i, o, u và các chữ phải <b>không lùi lại</b> trong bảng chữ cái, như aaio. Có bao nhiêu từ?", "Use only a, e, i, o, u, and letters may <b>never go back</b> in the alphabet, as in aaio. How many words?"], { w: W0[0] });
    push(0, [`Có ${num(answer)} từ`, `${numE(answer)} word${es(answer)}`], n <= 2 ? [n === 1 ? "a, e, i, o, u." : "5 + 4 + 3 + 2 + 1 = 15.", n === 1 ? "a, e, i, o, u." : "5 + 4 + 3 + 2 + 1 = 15."] : [`Với độ dài ${num(n)}.`, `For length ${numE(n)}.`], { w: W0[0] });
    push(1, ["Viết mọi từ rồi lọc?", "List every word, then filter?"], big ? [`Có 5^${num(n)} từ, nhiều hơn <b>1 tỉ</b>.`, `There are 5^${numE(n)} words, more than <b>1 billion</b>.`] : [`Có 5^${num(n)} = <b>${num(all5)}</b> từ. Đến n = 50 thì vô vọng.`, `There are 5^${numE(n)} = <b>${numE(all5)}</b> words. Hopeless by n = 50.`], { w: n > 1 ? "u" + rep("a", n - 1) : "u", bad: n > 1 });
    push(2, ["Chỉ cần biết mỗi chữ có mấy lần", "Only the counts matter"], ["Đã xếp thứ tự thì biết <b>số lần của từng nguyên âm</b> là biết cả từ. Đặt <b>4 vạch ngăn</b> giữa năm nhóm.", "In sorted order, knowing <b>how many of each vowel</b> fixes the word. Put <b>4 dividers</b> between the five groups."], { w: W0[0], b: B[0], lines: [0] });
    B.forEach((b, j) => push(2, [`Vạch đặt thế này: ${n <= 12 ? W0[j] : "một từ"}`, `These dividers: ${n <= 12 ? W0[j] : "one word"}`], [`a, e, i, o, u lần lượt ${cs(W0[j]).join(", ")} chữ. Hai vạch sát nhau nghĩa là nhóm đó <b>trống</b>.`, `a, e, i, o, u appear ${cs(W0[j]).join(", ")} times. Two dividers side by side mean an <b>empty</b> group.`], { w: W0[j], b, lines: [0, 1] }));
    push(2, [`Chọn 4 chỗ trong ${num(n + 4)}`, `Choose 4 of ${numE(n + 4)} places`], [`Mỗi cách chọn cho đúng một từ: ${num(n + 4)} × ${num(n + 3)} × ${num(n + 2)} × ${num(n + 1)} / 24 = <b>${num(answer)}</b>.`, `Each choice gives exactly one word: ${numE(n + 4)} × ${numE(n + 3)} × ${numE(n + 2)} × ${numE(n + 1)} / 24 = <b>${numE(answer)}</b>.`], { b: "*".repeat(n + 4), lines: [2] });
    end([`Có <b>${num(answer)}</b> từ.`, `<b>${numE(answer)}</b> words.`], ["Vài phép nhân: <b>O(1)</b>.", "A few multiplications: <b>O(1)</b>."], ["Chia n thứ giống nhau vào vài nhóm? Đếm cách <b>đặt vạch ngăn</b>.", "Splitting n equal things into groups? Count the ways to <b>place the dividers</b>."], { w: W0[0], b: B[0], lines: [2] });
    return { answer, steps, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(từ quá dài để vẽ)", "(word too long to draw)"]); else { const C = { a: "g0", e: "g1", i: "g2", o: "g3", u: "g4" }, u = Math.min(38, (W - 12) / (n + 4)), y0 = y + 24; if (st.w) { [...st.w].forEach((c, q) => g.box("w" + q, W / 2 + (q - (n - 1) / 2) * 38, y0, 33, 36, { t: c, size: 20, bold: true, r: 7, c: st.bad ? "red" : C[c], fill: "tint" })); if (st.bad) g.text("no", W / 2, y0 + 34, ["u rồi lại a: sai thứ tự", "u, then a: out of order"], { size: 14, bold: true, c: "red" }); } y = y0 + (st.w ? 26 : -20); if (st.b) { y += 34; const y1 = y; let k = 0; const gr = { a: [], e: [], i: [], o: [], u: [] }, nm = "aeiou"; [...st.b].forEach((c, q) => { const x = W / 2 + (q - (n + 3) / 2) * u, br = c === "|"; if (br) { g.box("s" + q, x, y1, 7, 44, { t: "", r: 3, c: "red", fill: "solid" }); k++; } else { g.box("s" + q, x, y1, u - 5, 34, { t: c === "*" ? "?" : c, size: 18, bold: true, r: 7, c: c === "*" ? "soft" : C[c], fill: c === "*" ? "pane" : "tint", dash: c === "*" }); if (c !== "*") gr[c].push(x); } }); y = y1 + 34; } }
    if (st.done) ans([`${out} từ`, `${outE} words`]);
    g.text("floor", 0, y, "");
  },
};
