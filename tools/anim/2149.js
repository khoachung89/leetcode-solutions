const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2149, Rearrange Array Elements by Sign. Every number's final place is known at once. The k-th positive goes to an even index, the k-th negative to an odd one, so two write positions that jump by two are enough. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with as many positives as negatives.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 6, -7, 9, -2, -5, -1, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1, -2, -5, 2, -4]] },
    ex1: { name: ["Âm đứng trước hết", "All negatives first"], input: [[-3, -2, -1, 1, 2, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const k = r(1, 5), q = arr(k, () => r(1, 9)).concat(arr(k, () => -r(1, 9))); for (let i = q.length - 1; i > 0; i--) { const j = r(0, i); [q[i], q[j]] = [q[j], q[i]]; } return [q];
  },
  code: [
    ["dương = 0,     âm = 1          (ô chẵn kế tiếp, ô lẻ kế tiếp)", "pos = 0,     neg = 1          (the next even cell, the next odd cell)"],
    ["với mỗi số x, theo thứ tự:", "for each number x, in order:"],
    ["    x > 0:     kết quả[dương] = x,     dương += 2", "    x > 0:     result[pos] = x,     pos += 2"],
    ["    x < 0:     kết quả[âm] = x,     âm += 2", "    x < 0:     result[neg] = x,     neg += 2"],
    ["trả về kết quả", "return result"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, answer = Array(n).fill(null), sm = n <= 10 && Math.max(...A.map(Math.abs)) < 1000, T = [], s = (v) => String(v).replace("-", "−"); let p = 0, q = 1; A.forEach((x, i) => { const at = x > 0 ? p : q; answer[at] = x; if (x > 0) p += 2; else q += 2; if (sm) T.push({ i, x, at, p, q, R: [...answer] }); }); const w = [...A]; if (n <= 2000) for (let i = 0; i < n; i++) if (i % 2 ? w[i] > 0 : w[i] < 0) { let j = i + 1; while (i % 2 ? w[j] > 0 : w[j] < 0) j++; [w[i], w[j]] = [w[j], w[i]]; } const mix = w.some((v, i) => v !== answer[i]), k = n / 2;
    push(0, ["Xếp dương âm xen kẽ", "Alternate positive and negative"], [`${num(k)} số dương, ${num(k)} số âm. Bắt đầu bằng <b>số dương</b>, và các số cùng dấu <b>giữ thứ tự ban đầu</b>.`, `${numE(k)} positive, ${numE(k)} negative. Start with a <b>positive</b>, and numbers of one sign <b>keep their order</b>.`], { R: null });
    push(0, ["Kết quả", "The result"], ["Dương ở ô chẵn, âm ở ô lẻ.", "Positives on even cells, negatives on odd cells."], { R: sm ? answer : null });
    push(1, ["Sai dấu thì đổi chỗ với số kế tiếp?", "Swap with the next one of the right sign?"], mix ? ["Dấu xen kẽ rồi, nhưng <b>thứ tự bị xáo trộn</b>.", "The signs alternate, but <b>the order is mixed up</b>."] : ["Lần này may mắn, nhưng đổi chỗ thường <b>xáo trộn thứ tự</b>.", "Lucky here, but swapping usually <b>mixes up the order</b>."], { R: sm ? w : null, bad: mix });
    push(2, ["Chỗ của mỗi số đã biết trước", "Every place is known in advance"], ["Số dương thứ k ở ô <b>2k</b>, số âm thứ k ở ô <b>2k + 1</b> (đếm từ 0). Chỉ cần hai vị trí ghi.", "The k-th positive goes to cell <b>2k</b>, the k-th negative to <b>2k + 1</b> (counting from 0). Two write positions do it."], { R: sm ? answer.map(() => null) : null, p: 0, q: 1, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`${s(t.x)} vào ô ${t.at}`, `${s(t.x)} goes to cell ${t.at}`], t.x > 0 ? [`Số dương: ô chẵn kế tiếp. Sau đó dương = ${t.p}.`, `Positive: the next even cell. Then pos = ${t.p}.`] : [`Số âm: ô lẻ kế tiếp. Sau đó âm = ${t.q}.`, `Negative: the next odd cell. Then neg = ${t.q}.`], { R: t.R, i: t.i, at: t.at, p: t.p, q: t.q, lines: [1, t.x > 0 ? 2 : 3] })); else push(2, ["Đi một lượt theo thứ tự gốc", "One pass in the original order"], ["Mỗi số ghi thẳng vào chỗ của nó.", "Each number is written straight to its place."], { lines: [1, 2, 3] });
    end(["Dấu xen kẽ, thứ tự được giữ.", "Signs alternate, the order is kept."], ["Một lượt duyệt: <b>O(n)</b>.", "One pass: <b>O(n)</b>."], ["Biết trước chỗ của từng phần tử? <b>Ghi thẳng</b>, đừng hoán đổi.", "Each item's place is known? <b>Write it there</b>, do not swap."], { R: sm ? answer : null, lines: [4] });
    return { answer, steps, A: sm ? A : [], sm, answer };
  },

  draw(st, g, { A, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const n = A.length, sw = 46, cw = Math.min(44, (W - sw - 6) / n), x0 = W / 2 - (sw + cw * n) / 2 + sw, X = (i) => x0 + (i + 0.5) * cw, ya = y + 24, yb = ya + 76, f = (v) => String(v).replace("-", "−"), sz = (v) => (Math.abs(v) > 99 ? 11.5 : 16); g.text("l0", x0 - sw / 2 - 2, ya, "nums", { size: 13, c: "soft" }); A.forEach((v, i) => g.box("a" + i, X(i), ya, cw - 5, 36, { t: f(v), size: sz(v), bold: true, r: 6, c: v > 0 ? "g0" : "g1", fill: st.i != null && i < st.i ? "pane" : "tint", on: st.i === i })); if (st.R) { g.text("l1", x0 - sw / 2 - 2, yb, ["kết quả", "result"], { size: 12, c: "soft" }); st.R.forEach((v, i) => { const nw = st.at === i, e = v == null; g.box("r" + i, X(i), yb, cw - 5, 36, { t: e ? "" : f(v), size: sz(v || 0), bold: true, r: 6, c: st.bad ? "red" : i % 2 ? "g1" : "g0", fill: e ? "none" : nw ? "solid" : "tint", dash: e, on: nw }); g.text("x" + i, X(i), yb + 27, String(i), { size: 12, c: "soft" }); }); if (st.at != null) g.line("ar", X(st.i), ya + 20, X(st.at), yb - 21, { c: A[st.i] > 0 ? "g0" : "g1", w: 2.6, arrow: true }); if (st.p != null) [["p", st.p, ["dương", "pos"], "g0"], ["q", st.q, ["âm", "neg"], "g1"]].forEach(([k, v, t, c]) => { if (v < n) g.text(k + "w", X(v), yb + 43, "▲", { size: 12, c }); if (v < n) g.text(k + "n", X(v), yb + 57, t, { size: 12, bold: true, c }); }); y = yb + (st.p != null ? 68 : 38); } else y = ya + 28; }
    if (st.done) ans(sm ? `[${answer.map((v) => String(v).replace("-", "−")).join(", ")}]` : ["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
