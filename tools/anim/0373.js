const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 373, Find K Pairs with Smallest Sums. Every row of the sum table is already sorted. Keep only the next unused sum of each row, take the smallest of them, and let its right neighbour step in. Viewers play, pause, step or scrub, switch language, change speed and try random lists of two to four numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 4, 6], [2, 3, 9], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 7, 11], [2, 4, 6], 3] },
    ex1: { name: ["Một mảng chỉ có một số", "One list has a single number"], input: [[1, 2], [3], 3] },
  },
  expected: (c) => (c.accept ? undefined : c.output),
  raw: (x) => x,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    let A, B; const g = (n) => arr(n, () => r(-3, 30)).sort((a, b) => a - b); do { A = g(r(2, 4)); B = g(r(2, 4)); } while (new Set(A.flatMap((a) => B.map((b) => a + b))).size < A.length * B.length); return [A, B, r(2, A.length * B.length)];
  },
  code: [
    ["đống = ô đầu của min(k, số hàng) hàng đầu tiên", "heap = the first cell of the first min(k, rows) rows"],
    ["lặp tới khi đủ k cặp hoặc đống rỗng:", "repeat until there are k pairs or the heap is empty:"],
    ["    lấy ô có tổng nhỏ nhất ra khỏi đống,     ghi cặp của nó", "    take the cell with the smallest sum out of the heap,     write down its pair"],
    ["    ô bên phải nó (nếu có) vào đống", "    its right neighbour (if any) joins the heap"],
    ["trả về các cặp", "return the pairs"],
  ],

  record([A, B, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = A.length, n = B.length, H = [], S = [], answer = [], sm = m <= 6 && n <= 6; for (let i = 0; i < Math.min(k, m); i++) H.push([A[i] + B[0], i, 0]); const cp = () => H.map((x) => [x[1], x[2]]), H0 = cp(); while (H.length && answer.length < k) { let b = 0; H.forEach((x, q) => { const y0 = H[b]; if (x[0] < y0[0] || (x[0] === y0[0] && (x[1] < y0[1] || (x[1] === y0[1] && x[2] < y0[2])))) b = q; }); const [s, i, j] = H.splice(b, 1)[0], had = H.length + 1; answer.push([A[i], B[j]]); if (j + 1 < n) H.push([A[i] + B[j + 1], i, j + 1]); S.push({ s, i, j, had, nx: j + 1 < n, h: cp() }); } const pr = (f) => answer.slice(0, 7).map(([a, b]) => `[${f(a)}, ${f(b)}]`).join(", ") + (answer.length > 7 ? ", …" : "");
    push(0, [`${num(k)} cặp có tổng nhỏ nhất`, `The ${numE(k)} pair${es(k)} with the smallest sums`], ["Mỗi cặp gồm một số của mảng thứ nhất và một số của mảng thứ hai. Hai mảng đều <b>đã xếp tăng dần</b>.", "A pair takes one number from each list. Both lists are <b>already sorted</b>."], { k: 0 });
    push(0, [k > m * n ? `Chỉ có ${num(m * n)} cặp, lấy hết` : "Các cặp cần tìm", k > m * n ? `There are only ${numE(m * n)}; take them all` : "The pairs"], [`<b>${pr(num)}</b>`, `<b>${pr(numE)}</b>`], { k: S.length, fi: 1 });
    push(1, ["Tính hết các tổng rồi sắp xếp?", "Compute all sums and sort them?"], [`Ở đây có ${num(m * n)} cặp. Hai mảng 100.000 số thì tới <b>10 tỉ</b> cặp, mà ta chỉ cần vài cặp đầu.`, `Here there are ${numE(m * n)} pairs. Two lists of 100,000 give <b>10 billion</b>, while we only want the first few.`], { k: 0 });
    push(2, ["Hàng nào cũng tăng dần sẵn", "Every row is already sorted"], ["Tổng nhỏ nhất còn lại chắc chắn là <b>ô chưa lấy đầu tiên</b> của một hàng nào đó. Vậy chỉ cho các ô ấy vào <b>đống nhỏ nhất</b>.", "The smallest remaining sum must be the <b>first unused cell</b> of some row. So only those cells go into the <b>min-heap</b>."], { k: 0, h: H0, lines: [0] });
    if (sm) S.forEach((t, q) => push(2, [`Lấy ${num(A[t.i])} + ${num(B[t.j])} = ${num(t.s)}`.replace("+ −", "+ −"), `Take ${numE(A[t.i])} + ${numE(B[t.j])} = ${numE(t.s)}`], [`${t.had > 1 ? `Nhỏ nhất trong ${t.had} ô của đống.` : "Đống chỉ có một ô."} ${t.nx ? `Ô bên phải, tổng <b>${num(A[t.i] + B[t.j + 1])}</b>, vào thay.` : "Hàng này đã hết."}`, `${t.had > 1 ? `The smallest of ${t.had} cells in the heap.` : "The heap holds a single cell."} ${t.nx ? `Its right neighbour, sum <b>${numE(A[t.i] + B[t.j + 1])}</b>, steps in.` : "This row is used up."}`], { k: q + 1, h: t.h, lines: t.nx ? [1, 2, 3] : [1, 2] })); else push(2, ["Lấy ra và thay thế", "Take one, let another in"], [`${num(answer.length)} lần.`, `${numE(answer.length)} time${es(answer.length)}.`], { k: 0, lines: [1, 2, 3] });
    push(2, S.length < k ? ["Đống đã rỗng", "The heap is empty"] : [`Đủ ${num(k)} cặp thì dừng`, `${numE(k)} pair${es(k)} found, stop`], ["Các ô còn lại không cần tính tới.", "The remaining cells never matter."].map((x, i) => (S.length < k ? ["Mọi cặp đều đã lấy.", "Every pair has been taken."][i] : x)), { k: S.length, h: S.length ? S.at(-1).h : [], fi: 1, lines: [4] });
    end([`Được <b>${num(answer.length)}</b> cặp.`, `<b>${numE(answer.length)}</b> pair${es(answer.length)} found.`], ["Mỗi lần lấy và cho vào đống: <b>O(k log min(k, m))</b>.", "Each take and replace costs a heap step: <b>O(k log min(k, m))</b>."], ["Nhiều dãy đã xếp, cần vài số nhỏ nhất: <b>trộn bằng đống</b>, mỗi dãy góp một phần tử.", "Many sorted lists, only the smallest few wanted: <b>merge with a heap</b>, one element per list."], { k: S.length, fi: 1 });
    return { answer, steps, A: sm ? A : [], B: sm ? B : [], O: S.map((t) => [t.i, t.j]), sm, answer };
  },

  draw(st, g, { A, B, O, sm }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const mi = (v) => String(v).replace("-", "−"); if (!sm) note("b", ["(bảng quá lớn để vẽ)", "(table too large to draw)"]); else { const m = A.length, n = B.length, cw = Math.min(64, (W - 60) / n), rh = 46, x0 = (W + 44 - n * cw) / 2, y0 = y + 42, X = (j) => x0 + (j + 0.5) * cw, Y = (i) => y0 + (i + 0.5) * rh; B.forEach((v, j) => g.box("h" + j, X(j), y0 - 20, cw - 8, 28, { t: mi(v), size: 16, bold: true, r: 6, c: "g3", fill: "tint" })); A.forEach((v, i) => g.box("s" + i, x0 - 26, Y(i), 40, 30, { t: mi(v), size: 16, bold: true, r: 6, c: "g3", fill: "tint" })); g.text("pl", x0 - 26, y0 - 20, "+", { size: 18, bold: true, c: "soft" }); const od = new Map(O.slice(0, st.k).map((c, q) => [c.join(), q])), hp = new Set((st.fi ? [] : st.h || []).map((c) => c.join())); A.forEach((a, i) => B.forEach((b, j) => { const key = i + "," + j, q = od.get(key), tk = q != null, cur = tk && q === st.k - 1 && !st.fi, h = hp.has(key); g.box("c" + key, X(j), Y(i), cw - 6, rh - 7, { t: mi(a + b), size: 17, bold: true, r: 6, c: tk ? "g2" : h ? "g1" : "soft", fill: cur ? "solid" : tk || h ? "tint" : "pane", on: h }); if (tk) g.text("q" + key, X(j) + cw / 2 - 11, Y(i) - rh / 2 + 12, String(q + 1), { size: 11, bold: true, c: cur ? "pane" : "g2" }); })); y = y0 + m * rh + 10; note("lg", ["cam: đang trong đống, lục: đã lấy (thứ tự ở góc)", "orange: in the heap, green: taken (order in the corner)"], { size: 12.5 }); }
    g.text("floor", 0, y, "");
  },
};
