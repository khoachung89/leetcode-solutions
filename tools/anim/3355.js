const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3355, Zero Array Transformation I. Positions do not affect one another, so each just needs to be covered often enough. Marking only where a range starts and where it stops lets one running total count the cover everywhere. Viewers play, pause, step or scrub, switch language, change speed and try random arrays and ranges.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 2, 0, 2], [[0, 2], [1, 4], [1, 2], [3, 4]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 3, 2, 1], [[1, 3], [0, 2]]] },
    ex1: { name: ["Chọn bớt vị trí", "Skipping a position"], input: [[1, 0, 1], [[0, 2]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 6), Q = arr(r(2, 5), () => { const a = r(0, n - 1); return [a, r(a, n - 1)]; }), c = Array(n).fill(0); Q.forEach(([a, b]) => { for (let i = a; i <= b; i++) c[i]++; }); const x = c.map((v) => Math.max(0, v - r(0, 1))); if (r(0, 2) === 0) x[r(0, n - 1)] += 2; return [x, Q];
  },
  code: [
    ["hiệu = n + 1 số 0", "diff = n + 1 zeros"],
    ["với mỗi đoạn [l, r]:", "for each range [l, r]:"],
    ["    hiệu[l] += 1,     hiệu[r + 1] −= 1", "    diff[l] += 1,     diff[r + 1] −= 1"],
    ["phủ = 0", "cover = 0"],
    ["với i đi từ trái sang phải:", "for i from left to right:"],
    ["    phủ += hiệu[i]", "    cover += diff[i]"],
    ["    phủ < A[i]:   trả về sai", "    cover < A[i]:   return false"],
    ["trả về đúng", "return true"],
  ],

  record([A, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, m = Q.length, sm = n <= 7 && m <= 7, D = Array(n + 1).fill(0), T = []; Q.forEach(([l, r], e) => { D[l]++; D[r + 1]--; if (sm) T.push({ e, D: [...D] }); }); let answer = true, cv = 0, bi = -1; const C = []; for (let i = 0; i < n; i++) { cv += D[i]; if (sm) { C.push(cv); T.push({ i, D: [...D], C: [...C], bad: cv < A[i] }); } if (cv < A[i]) { answer = false; bi = i; break; } } const bc = cv;
    push(0, ["Có đưa được cả mảng về 0 không?", "Can the whole array reach 0?"], ["Mỗi đoạn cho phép chọn <b>tùy ý</b> các vị trí trong nó và giảm mỗi chỗ đi 1.", "Each range lets us pick <b>any</b> positions inside it and lower each by 1."], {});
    push(0, answer ? ["Đưa được", "Yes, it can"] : ["Không được", "No, it cannot"], answer ? ["Mọi vị trí đều được phủ đủ số lần.", "Every position is covered often enough."] : [`Vị trí ${num(bi)} cần giảm ${num(A[bi])} mà chỉ có ${num(bc)} đoạn phủ.`, `Position ${numE(bi)} must drop ${numE(A[bi])}, but only ${numE(bc)} range${es(bc)} cover${bc === 1 ? "s" : ""} it.`], answer ? {} : { i: bi, bad: true });
    push(1, ["Với mỗi đoạn, cộng 1 cho mọi vị trí?", "Add 1 to every position of each range?"], ["Đoạn dài thì tốn: <b>O(n × q)</b>, tới 10¹⁰ phép.", "Long ranges are costly: <b>O(n × q)</b>, up to 10¹⁰ steps."], {});
    push(2, ["Mỗi vị trí tự lo cho mình", "Each position stands alone"], ["Không cần thì không chọn, nên chỉ cần: <b>số đoạn phủ i ≥ A[i]</b>.", "A position may be skipped, so all we need is <b>ranges covering i ≥ A[i]</b>."], {});
    push(2, ["Chỉ ghi chỗ bắt đầu và chỗ hết", "Mark only where it starts and stops"], ["Vào đoạn thì +1, vừa ra khỏi đoạn thì −1.", "+1 on entering a range, −1 just after leaving it."], { D: sm ? Array(n + 1).fill(0) : null, e: -1, lines: [0] });
    T.forEach((t) => { if (t.e != null) { const [l, r] = Q[t.e]; push(2, [`Đoạn ${l}–${r}: +1 ở ${l}, −1 ở ${r + 1}`, `Range ${l}–${r}: +1 at ${l}, −1 at ${r + 1}`], ["Chỉ sửa hai ô, dù đoạn dài bao nhiêu.", "Just two cells change, however long the range."], { ...t, hi: [l, r + 1], lines: [1, 2] }); } else { const c = t.C.at(-1), d = t.D[t.i]; push(2, [`Vị trí ${t.i}: phủ ${num(c)}, cần ${num(A[t.i])}`, `Position ${t.i}: cover ${numE(c)}, needs ${numE(A[t.i])}`], [`${num(c - d)} ${d < 0 ? "−" : "+"} ${num(Math.abs(d))} = <b>${num(c)}</b>. ${t.bad ? "<b>Thiếu</b>, trả về sai." : "Đủ."}`, `${numE(c - d)} ${d < 0 ? "−" : "+"} ${numE(Math.abs(d))} = <b>${numE(c)}</b>. ${t.bad ? "<b>Short</b>, so return false." : "Enough."}`], { ...t, e: m, lines: t.bad ? [4, 5, 6] : [4, 5] }); } }); if (!sm) push(2, ["Đánh dấu rồi cộng dồn", "Mark, then add up"], ["Tổng chạy tới i chính là số đoạn phủ i.", "The running total at i is how many ranges cover i."], { lines: [1, 2, 3, 4, 5, 6] });
    end(answer ? ["Mọi vị trí đều đủ: <b>đúng</b>.", "Every position has enough: <b>true</b>."] : ["Có vị trí bị thiếu: <b>sai</b>.", "Some position is short: <b>false</b>."], ["Mỗi đoạn hai phép, rồi một lượt quét: <b>O(n + q)</b>.", "Two steps per range, then one sweep: <b>O(n + q)</b>."], ["Cộng trên nhiều đoạn? Dùng <b>mảng hiệu</b>: ghi hai đầu, cộng dồn sau.", "Many range additions? Use <b>a difference array</b>: mark the ends, add up later."], { D: sm ? [...D] : null, C, e: m, ...(answer ? {} : { i: bi, bad: true }), lines: [answer ? 7 : 6] });
    return { answer, steps, A, Q, n, sm };
  },

  draw(st, g, { A, Q, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều đoạn để vẽ)", "(too many ranges to draw)"]); else { const c = Math.min(42, (W - 34) / (n + 1) - 4), d = c + 4, X = (i) => W / 2 + 8 + (i - n / 2) * d, M = (v) => (v > 0 ? "+" + v : String(v).replace("-", "−")), lb = (k, t) => note(k, t, { size: 13 }); A.forEach((v, i) => { g.box("a" + i, X(i), y + 18, c, 34, { t: v, size: 17, bold: true, r: 6, ...look(st.i === i ? (st.bad ? "red!" : "g2!") : "") }); g.text("ai" + i, X(i), y + 44, i, { size: 12.5 }); }); y += 56;
    Q.forEach(([a, b], e) => { const x1 = X(a) - c / 2, x2 = X(b) + c / 2; g.box("q" + e, (x1 + x2) / 2, y + 11, x2 - x1, 18, { t: `${a}–${b}`, size: 12, bold: true, r: 5, ...look(st.e == null || st.i != null ? (st.i != null && a <= st.i && st.i <= b ? "g0!" : "g0") : e === st.e ? "g1!" : e < st.e ? "g0" : "-") }); y += 22; }); y += 4;
    if (st.D) { lb("dn", ["mảng hiệu:", "the difference array:"]); st.D.forEach((v, i) => g.box("d" + i, X(i), y + 15, c, 28, { t: M(v), size: 15, bold: true, r: 5, ...look((v > 0 ? "g2" : v < 0 ? "red" : "") + (st.hi && st.hi.includes(i) || (st.i === i && !st.done) ? "!" : "")) })); y += 34; if (st.C && st.C.length) { lb("cn", ["cộng dồn = số đoạn phủ:", "running total = cover:"]); A.forEach((v, i) => g.box("c" + i, X(i), y + 15, c, 28, { t: st.C[i] ?? "", size: 15, bold: true, r: 5, ...look(st.C[i] == null ? "-" : st.C[i] < v ? "red!" : i === st.i ? "g2!" : "g4") })); y += 34; } } }
    if (st.done) ans(answer ? ["đúng", "true"] : ["sai", "false"]);
    g.text("floor", 0, y, "");
  },
};
