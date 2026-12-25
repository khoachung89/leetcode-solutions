const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3254, Find the Power of K-Size Subarrays I. Rechecking each window looks at the same neighboring pairs again and again. Count instead how long the current plus-one streak is; a window is good when the streak covers it. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, 5, 6, 7, 8, 2, 3], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 3, 2, 5], 3] },
    ex1: { name: ["Đứng yên không tính", "Staying flat does not count"], input: [[2, 2, 2, 3, 4], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(5, 9), a = [r(1, 5)]; while (a.length < n) a.push(r(0, 3) ? a.at(-1) + 1 : r(1, 8)); return [a, r(2, 3)];
  },
  code: [
    ["chuỗi = 0          (độ dài đoạn tăng đúng 1 kết thúc tại đây)", "run = 0          (length of the plus-one run ending here)"],
    ["với mỗi vị trí i:", "for each position i:"],
    ["    A[i] = A[i − 1] + 1:   chuỗi += 1,     ngược lại:   chuỗi = 1", "    A[i] = A[i − 1] + 1:   run += 1,     otherwise:   run = 1"],
    ["    cửa sổ đã đủ k số   (i ≥ k − 1):", "    the window has k numbers   (i ≥ k − 1):"],
    ["        ghi A[i] nếu chuỗi ≥ k,     ngược lại ghi −1", "        write A[i] if run ≥ k,     otherwise −1"],
    ["trả về các số đã ghi", "return the written numbers"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 10 && A.every((v) => v < 1000), answer = [], T = []; let u = 0; A.forEach((x, i) => { const up = i > 0 && x === A[i - 1] + 1; u = up ? u + 1 : 1; if (i >= k - 1) answer.push(u >= k ? x : -1); if (sm) T.push({ i, up, u, k: answer.length, a: i >= k - 1 ? answer.at(-1) : null }); }); const sh = (t) => (t.length > 10 ? num(t.length) + "…" : t.map((v) => num(v)).join(", ")), f = answer.findIndex((v) => v > 0);
    push(0, [`Mỗi cửa sổ ${num(k)} số cho một kết quả`, `Every window of ${numE(k)} gives one result`], ["Nếu các số trong cửa sổ <b>tăng đúng 1 mỗi bước</b> thì ghi số lớn nhất, không thì ghi −1.", "If its numbers <b>rise by exactly 1 each step</b>, write the largest; otherwise write −1."], {});
    push(0, ["Kết quả của mọi cửa sổ", "The result of every window"], [`[${sh(answer)}].${f >= 0 && k > 1 && sm ? ` Ví dụ ${A.slice(f, f + k).join(", ")} được ${num(answer[f])}.` : ""}`, `[${sh(answer)}].${f >= 0 && k > 1 && sm ? ` For example ${A.slice(f, f + k).join(", ")} gives ${numE(answer[f])}.` : ""}`], f >= 0 ? { w: [f, f + k - 1], r: answer.length } : { r: answer.length });
    push(1, ["Kiểm tra lại từng cửa sổ?", "Check every window afresh?"], ["Mảng ngắn nên <b>vẫn kịp</b>, nhưng mỗi cặp kề nhau bị xem lại tới k lần.", "The array is short, so <b>it is fast enough</b>, but each neighboring pair is looked at up to k times."], {});
    push(2, ["Chỉ cần nhớ một con số", "One number is enough"], ["Đoạn <b>tăng đúng 1</b> kết thúc tại đây dài bao nhiêu? Dài ít nhất k là cửa sổ đạt.", "How long is the <b>plus-one run</b> ending here? At least k means the window is good."], { r: 0, uu: 0, lines: [0] });
    T.forEach((t) => push(2, [`Vị trí ${t.i}, số ${num(A[t.i])}: chuỗi dài ${num(t.u)}`, `Position ${t.i}, number ${numE(A[t.i])}: run of ${numE(t.u)}`], [`${t.i ? (t.up ? `${num(A[t.i])} = ${num(A[t.i - 1])} + 1, nối tiếp.` : `${num(A[t.i])} ≠ ${num(A[t.i - 1])} + 1, bắt đầu lại.`) : "Bắt đầu."} ${t.a == null ? "Chưa đủ một cửa sổ." : t.a > 0 ? `Đủ ${num(k)}: ghi <b>${num(t.a)}</b>.` : `Chưa tới ${num(k)}: ghi <b>−1</b>.`}`, `${t.i ? (t.up ? `${numE(A[t.i])} = ${numE(A[t.i - 1])} + 1, so it continues.` : `${numE(A[t.i])} ≠ ${numE(A[t.i - 1])} + 1, so it restarts.`) : "The start."} ${t.a == null ? "No full window yet." : t.a > 0 ? `At least ${numE(k)}: write <b>${numE(t.a)}</b>.` : `Under ${numE(k)}: write <b>−1</b>.`}`], { i: t.i, u: t.u, uu: t.i + 1, r: t.k, ok: t.a > 0, fw: t.a != null, lines: t.a == null ? [1, 2] : [1, 2, 3, 4] })); if (!sm) push(2, ["Đi một lượt qua mảng", "One pass over the array"], ["Chỉ cần một biến đếm.", "A single counter does it."], { lines: [1, 2, 3, 4] });
    end([`Kết quả: <b>[${sh(answer)}]</b>.`, `The result: <b>[${sh(answer)}]</b>.`], ["Một lượt, một biến đếm: <b>O(n)</b>.", "One pass, one counter: <b>O(n)</b>."], ["Điều kiện chỉ xét từng cặp kề nhau? <b>Nén cả cửa sổ thành một con số</b>.", "The rule only looks at neighbors? <b>Squeeze the window into one number</b>."], { r: answer.length, uu: n, lines: [5] });
    return { answer, steps, A, k, n, sm };
  },

  draw(st, g, { A, k, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const run = (i) => st.i != null && i <= st.i && i > st.i - st.u, wn = (i) => (st.w ? i >= st.w[0] && i <= st.w[1] : st.fw && i <= st.i && i > st.i - k), R = [], B = bars("a", A, 104, (_, i) => (st.w ? (wn(i) ? "g2!" : "") : st.i == null ? "" : run(i) ? (st.ok && wn(i) ? "g2!" : "g1") + (i === st.i && !st.ok ? "!" : "") : i < st.i ? "g0" : "-"), { max: 42 }); let u0 = 0; A.forEach((x, i) => R.push(u0 = i && x === A[i - 1] + 1 ? u0 + 1 : 1)); if (st.fw || st.w) { const a = st.w ? st.w[0] : st.i - k + 1, b = a + k - 1; g.line("wl", B.X(a) - B.c / 2 + 2, y + 1, B.X(b) + B.c / 2 - 2, y + 1, { c: st.w || st.ok ? "g2" : "red", w: 4 }); } y += 9;
    const rw = (key, w, L, lk) => { note(key + "n", w, { size: 13 }); L.forEach((v, i) => { if (v != null) g.box(key + i, B.X(i), y + 13, B.c - 4, 25, { t: v, size: 14.5, bold: true, r: 5, ...look(lk(i)) }); }); y += 30; }; if (st.uu != null) rw("u", ["chuỗi tăng đúng 1 dài bao nhiêu:", "length of the plus-one run:"], R.map((v, i) => (i < st.uu ? v : "")), (i) => (i >= st.uu ? "-" : (R[i] >= k ? "g2" : "g1") + (i === st.i ? "!" : ""))); if (st.r != null) rw("r", ["kết quả, ghi dưới số cuối cửa sổ:", "results, under each window's end:"], A.map((_, i) => (i < k - 1 ? null : i - k + 1 < st.r ? String(answer[i - k + 1]).replace("-", "−") : "")), (i) => (i - k + 1 >= st.r ? "-" : (answer[i - k + 1] > 0 ? "g2" : "red") + (i === st.i ? "!" : ""))); }
    if (st.done) ans(answer.length > 9 ? ["xong", "done"] : `[${answer.join(", ").replace(/-/g, "−")}]`);
    g.text("floor", 0, y, "");
  },
};
