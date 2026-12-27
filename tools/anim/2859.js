const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2859, Sum of Values at Indices With K Set Bits. The condition is on the index, not on the value, so write each index in binary, count its ones and add the value when the count is exactly k. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 9 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 4, 9, 3, 8, 5, 2, 7], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 10, 1, 5, 2], 1] },
    ex1: { name: ["Không chỉ số nào hợp", "No index fits"], input: [[4, 3, 2], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => r(1, 15)), r(0, 3)];
  },
  code: [
    "total = 0",
    "for i, x in enumerate(nums):",
    "    if bin(i).count(\"1\") == k:",
    "        total += x",
    "return total",
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, pc = (v) => { let c = 0; while (v) { v &= v - 1; c++; } return c; }, bits = Math.max(1, (n - 1).toString(2).length), B = (i) => i.toString(2);
    let brute = 0, byVal = 0; A.forEach((x, i) => { if ([...B(i)].filter((d) => d === "1").length === k) brute += x; if (pc(x) === k) byVal += x; });
    const idx = A.map((_, i) => i).filter((i) => pc(i) === k), li = (F) => idx.slice(0, 10).map((i) => F(A[i])).join(" + "), vb = A.findIndex((x) => pc(x) === k), same = byVal === brute;
    push(0, [`Cộng các số ở chỉ số có đúng ${k} bit 1`, `Add the values whose index has exactly ${k} one${es(k)}`], ["Viết <b>chỉ số</b> (0, 1, 2, …) ở hệ nhị phân rồi đếm chữ số 1.", "Write each <b>index</b> (0, 1, 2, …) in binary and count the digit 1."], { i: -1 });
    push(0, [`Đáp án: ${num(brute)}`, `The answer: ${numE(brute)}`], idx.length ? [`Chỉ số hợp lệ: ${idx.slice(0, 10).join(", ")}. Tổng ${li(num)} = <b>${num(brute)}</b>.`, `Matching ind${idx.length === 1 ? "ex" : "ices"}: ${idx.slice(0, 10).join(", ")}. The sum is ${li(numE)} = <b>${numE(brute)}</b>.`] : [`Không chỉ số nào có đúng ${k} bit 1, nên tổng là 0.`, `No index has exactly ${k} ones, so the sum is 0.`], { i: n, res: 1 });
    push(1, ["Đếm bit của giá trị?", "Count the ones of the values?"], same ? [`Ở đây tình cờ cũng ra ${num(byVal)}, nhưng đó là đọc nhầm đề: điều kiện nằm ở <b>chỉ số</b>, không ở giá trị.`, `Here that also happens to give ${numE(byVal)}, but it misreads the task: the condition is on the <b>index</b>, not the value.`] : vb < 0 ? ["Không giá trị nào hợp nên ra <b>0</b>, sai. Điều kiện nằm ở <b>chỉ số</b>, không ở giá trị.", "No value fits, which gives <b>0</b>, wrong. The condition is on the <b>index</b>, not the value."] : [`Ví dụ giá trị ${num(A[vb])} = ${B(A[vb])}₂ có ${k} bit 1. Cộng kiểu này ra <b>${num(byVal)}</b>, sai. Điều kiện nằm ở <b>chỉ số</b>.`, `For example the value ${numE(A[vb])} = ${B(A[vb])}₂ has ${k} one${es(k)}. Adding this way gives <b>${numE(byVal)}</b>, wrong. The condition is on the <b>index</b>.`], { i: -1, val: A.map((x) => pc(x) === k) });
    push(1, ["Giá trị chỉ dùng để cộng", "The value is only there to be added"], ["Với mỗi hàng: nhìn chỉ số, đếm bit 1, nếu đúng <b>" + k + "</b> thì cộng giá trị.", "For each row: look at the index, count its ones, and add the value if there are exactly <b>" + k + "</b>."], { i: -1 });
    push(2, ["Tổng bắt đầu từ 0", "The total starts at 0"], ["Xét từng chỉ số từ trên xuống.", "Go through the indices from top to bottom."], { i: -1, sum: 0, lines: [0] });
    let answer = 0; A.forEach((x, i) => { const c = pc(i), ok = c === k; if (ok) answer += x; push(2, ok ? [`Chỉ số ${i} = ${B(i)}₂: cộng ${num(x)}`, `Index ${i} = ${B(i)}₂: add ${numE(x)}`] : [`Chỉ số ${i} = ${B(i)}₂: bỏ qua`, `Index ${i} = ${B(i)}₂: skip`], ok ? [`Có đúng ${k} bit 1. Tổng: ${num(answer - x)} + ${num(x)} = <b>${num(answer)}</b>.`, `It has exactly ${k} one${es(k)}. Total: ${numE(answer - x)} + ${numE(x)} = <b>${numE(answer)}</b>.`] : [`Có ${c} bit 1, cần ${k}.`, `It has ${c} one${es(c)}, we need ${k}.`], { i, sum: answer, lines: ok ? [1, 2, 3] : [1, 2] }); });
    if (answer !== brute) throw new Error("recorded run differs from counting binary digits");
    end(idx.length ? [`${li(num)} = <b>${num(answer)}</b>.`, `${li(numE)} = <b>${numE(answer)}</b>.`] : ["Không chỉ số nào hợp: <b>0</b>.", "No index fits: <b>0</b>."], ["n chỉ số, mỗi chỉ số nhiều nhất log n bit: <b>O(n log n)</b>.", "n indices with at most log n bits each: <b>O(n log n)</b>."], ["Phép <b>v &amp; (v − 1)</b> xóa bit 1 thấp nhất, nên lặp tới 0 là đếm được số bit 1. Bài 191 và 338 cũng đếm như vậy.", "The step <b>v &amp; (v − 1)</b> clears the lowest 1, so repeating it until 0 counts the ones. Problems 191 and 338 count the same way."], { i: n, res: 1, sum: answer, lines: [4] });
    return { answer, steps, A, k, n, bits, cnt: A.map((_, i) => pc(i)) };
  },

  draw(st, g, { A, k, n, bits, cnt, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const ww = Math.min(W - 8, 400), x0 = (W - ww) / 2, C = [.1, .4, .67, .89].map((q) => x0 + q * ww), h = 32, bw = 23;
    [["chỉ số", "index"], ["nhị phân", "binary"], ["số bit 1", "ones"], ["giá trị", "value"]].forEach((t, j) => g.text("h" + j, C[j], y + 12, t, { size: 13, bold: true, c: "ink" })); y += 24;
    A.forEach((x, i) => { const yy = y + h / 2 + i * h, on = i <= st.i, now = i === st.i, ok = on && cnt[i] === k, dim = on && !ok && !now; if (now) g.box("now", W / 2, yy, ww, h - 1, { t: "", c: "g1", fill: "none", on: true, r: 7, layer: 0 });
    g.text("i" + i, C[0], yy, String(i), { size: 16, bold: true, c: "ink", dim }); const s = i.toString(2).padStart(bits, "0"); [...s].forEach((d, j) => g.box("b" + i + "_" + j, C[1] + (j - (bits - 1) / 2) * bw, yy, bw - 3, 23, { t: d, size: 14, bold: true, r: 4, c: d === "1" ? "g3" : "line", ink: "ink", fill: d === "1" ? "tint" : "pane", dim }));
    g.text("c" + i, C[2], yy, on ? String(cnt[i]) : "", { size: 16, bold: true, c: ok ? "g2" : "soft" }); const bad = st.val && st.val[i]; g.box("v" + i, C[3], yy, 44, 25, { t: String(x), size: 15, bold: true, r: 6, c: bad ? "red" : ok ? "g2" : "g0", fill: bad || ok ? "solid" : "tint", ink: bad || ok ? undefined : "ink", dim }); });
    y += n * h + 8; note("s", st.sum === undefined ? [" ", " "] : [`tổng: ${st.sum}`, `total: ${st.sum}`], { size: 16, bold: true, c: "ink" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
