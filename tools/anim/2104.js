const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2104, Sum of Subarray Ranges. The sum of max minus min is the sum of all maxima minus the sum of all minima. Ask of every number how many subarrays it rules, which is the starts to its left times the ends to its right. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 4, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3]] },
    ex1: { name: ["Có số âm", "With negative numbers"], input: [[4, -2, -3, 4, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 7), () => r(-3, 9))];
  },
  code: [
    ["đáp án = tổng mọi số lớn nhất − tổng mọi số nhỏ nhất", "answer = sum of all maxima − sum of all minima"],
    ["với mỗi số nums[j],   dùng ngăn xếp đơn điệu tìm:", "for each nums[j],   a monotonic stack finds:"],
    ["    trái = số lớn hơn gần nhất bên trái,     phải = số lớn hơn hoặc bằng gần nhất bên phải", "    left = nearest larger on the left,     right = nearest larger or equal on the right"],
    ["    nó là lớn nhất của (j − trái) × (phải − j) đoạn", "    it is the maximum of (j − left) × (right − j) subarrays"],
    ["làm tương tự với số nhỏ nhất", "do the same for the minima"],
    ["trả về tổng số × (số đoạn làm lớn nhất − số đoạn làm nhỏ nhất)", "return the sum of number × (times maximum − times minimum)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 7 && Math.max(...A.map(Math.abs)) <= 99, go = (big) => { const L = Array(n), R = Array(n), s = []; for (let i = 0; i <= n; i++) { while (s.length && (i === n || (big ? A[s[s.length - 1]] <= A[i] : A[s[s.length - 1]] >= A[i]))) { const j = s.pop(); R[j] = i; L[j] = s.length ? s[s.length - 1] : -1; } s.push(i); } return A.map((_, j) => [L[j], R[j], (j - L[j]) * (R[j] - j)]); }, X1 = go(true), N1 = go(false), sx = A.reduce((a, v, j) => a + v * X1[j][2], 0), sn = A.reduce((a, v, j) => a + v * N1[j][2], 0), answer = sx - sn, tot = n * (n + 1) / 2, s = (v) => String(v).replace("-", "−"), K1 = X1.map((v) => v[2]), K2 = N1.map((v) => v[2]);
    push(0, ["Tổng biên độ của mọi đoạn", "The sum of all ranges"], ["Biên độ của một đoạn liền nhau = số <b>lớn nhất</b> trừ số <b>nhỏ nhất</b>. Cộng biên độ của tất cả các đoạn.", "The range of a stretch is its <b>largest</b> minus its <b>smallest</b> number. Add up the ranges of all stretches."], {});
    push(0, [`Tổng là ${num(answer)}`, `The sum is ${numE(answer)}`], [`Có ${num(tot)} đoạn.`, `There ${tot === 1 ? "is 1 stretch" : `are ${numE(tot)} stretches`}.`], {});
    push(1, ["Xét từng đoạn?", "Go through every stretch?"], [`Kéo dài từng đoạn và cập nhật lớn nhất, nhỏ nhất: <b>O(n²)</b>, đủ cho n = ` + num(1000) + ` nhưng còn cách nhanh hơn.`, "Extend each stretch, updating both extremes: <b>O(n²)</b>. Fine for n = 1,000, but there is a faster way."], {});
    push(2, ["Tách thành hai tổng", "Split into two sums"], ["Tổng (lớn nhất − nhỏ nhất) = <b>tổng các số lớn nhất − tổng các số nhỏ nhất</b>. Rồi hỏi: mỗi số đứng đầu bao nhiêu đoạn?", "Sum of (max − min) = <b>sum of maxima − sum of minima</b>. Then ask: how many stretches does each number rule?"], { k1: 0, k2: 0, lines: [0] });
    if (sm) { X1.forEach(([l, q, c], j) => push(2, [`${s(A[j])} là lớn nhất của ${c} đoạn`, `${s(A[j])} is the maximum of ${c}`], [`${j - l} cách chọn đầu × ${q - j} cách chọn cuối, trong vùng ${l + 1} tới ${q - 1}.`, `${j - l} start${es(j - l)} × ${q - j} end${es(q - j)}, inside ${l + 1} to ${q - 1}.`], { j, l, q, k1: j + 1, k2: 0, big: true, lines: [1, 2, 3] })); N1.forEach(([l, q, c], j) => push(2, [`${s(A[j])} là nhỏ nhất của ${c} đoạn`, `${s(A[j])} is the minimum of ${c}`], [`${j - l} cách chọn đầu × ${q - j} cách chọn cuối, trong vùng ${l + 1} tới ${q - 1}.`, `${j - l} start${es(j - l)} × ${q - j} end${es(q - j)}, inside ${l + 1} to ${q - 1}.`], { j, l, q, k1: n, k2: j + 1, lines: [4] })); } else push(2, ["Ngăn xếp đơn điệu tìm hai biên", "A monotonic stack finds both borders"], ["Mỗi số vào và ra ngăn xếp một lần.", "Each number enters and leaves once."], { lines: [1, 2, 3, 4] });
    push(2, ["Cộng lại", "Add it up"], [`Tổng lớn nhất ${num(sx)}, tổng nhỏ nhất ${num(sn)}: hiệu là <b>${num(answer)}</b>.`, `Maxima ${numE(sx)}, minima ${numE(sn)}: the difference is <b>${numE(answer)}</b>.`], { k1: n, k2: n, lines: [5] });
    end([`Tổng biên độ là <b>${num(answer)}</b>.`, `The sum of ranges is <b>${numE(answer)}</b>.`], ["Hai lượt ngăn xếp: <b>O(n)</b>.", "Two stack passes: <b>O(n)</b>."], ["Tổng trên mọi đoạn con? Tính <b>phần góp của từng số</b>. Số bằng nhau: một bên ngặt, một bên không.", "A sum over all subarrays? Take <b>each number's share</b>. For ties, strict on one side only."], { k1: n, k2: n, lines: [5] });
    return { answer, steps, A: sm ? A : [], K1, K2, n, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, K1, K2, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const sw = 62, cw = Math.min(50, (W - sw - 8) / n), x0 = W / 2 - (sw + cw * n) / 2 + sw, X = (i) => x0 + (i + 0.5) * cw, hi = Math.max(1, ...A), lo = Math.min(0, ...A), u = 120 / (hi - lo), yt = y + 22, Y = (v) => yt + (hi - v) * u, f = (v) => String(v).replace("-", "−"), yb = Y(lo) + (lo < 0 ? 18 : 0); if (st.j != null) { const a = X(st.l + 1) - cw / 2, b = X(st.q - 1) + cw / 2; g.box("wn", (a + b) / 2, (yt - 18 + yb + 4) / 2, b - a, yb - yt + 22, { t: "", r: 6, c: st.big ? "g1" : "g3", fill: "tint", layer: 0 }); } g.line("ax", x0 - 4, Y(0), x0 + cw * n + 4, Y(0), { c: "soft", w: 1.6 }); A.forEach((v, i) => { const cur = st.j === i, c = cur ? (st.big ? "g1" : "g3") : "g0", h = Math.max(2, Math.abs(v) * u); g.box("a" + i, X(i), v >= 0 ? Y(0) - h / 2 : Y(0) + h / 2, cw - 14, h, { t: "", r: 3, c, fill: cur ? "solid" : st.j != null ? "pane" : "solid" }); g.text("v" + i, X(i), v >= 0 ? Y(v) - 10 : Y(v) + 10, f(v), { size: 14, bold: true, c: cur ? c : "ink" }); }); y = yb + 10; if (st.k1 != null) { [["làm lớn nhất", "as max", K1, st.k1, "g1", true], ["làm nhỏ nhất", "as min", K2, st.k2, "g3", false]].forEach(([a, b, K, k, c, bg], z) => { const Yr = y + 14 + z * 34; g.text("l" + z, x0 - sw / 2 - 2, Yr, [a, b], { size: 11, c }); K.forEach((v, i) => { const on = i < k; g.box(`k${z}_${i}`, X(i), Yr, cw - 8, 28, { t: on ? String(v) : "", size: 15, bold: true, r: 5, c: on ? c : "line", fill: on ? "tint" : "none", dash: !on, on: st.j === i && !!st.big === bg }); }); }); y += 72; } }
    if (st.done) ans([`tổng ${out}`, `sum ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
