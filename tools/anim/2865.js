const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2865, Beautiful Towers I. Fix the peak. Walking away from it, each tower may be no taller than its own limit and no taller than the one just before, so a running minimum gives the best heights. Try every peak. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays of tower limits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 6, 2, 5, 3, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 3, 4, 1, 1]] },
    ex1: { name: ["Đỉnh ở đầu dãy", "The peak comes first"], input: [[5, 4, 3, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 8), () => r(1, 9))];
  },
  code: [
    ["với mỗi vị trí đỉnh p:", "for each peak place p:"],
    ["    trần = giới hạn[p],     tổng = trần", "    cap = limit[p],     total = cap"],
    ["    đi từ p sang trái, rồi từ p sang phải:", "    walk left from p, then right from p:"],
    ["        trần = min(trần, giới hạn[i]),     tổng += trần", "        cap = min(cap, limit[i]),     total += cap"],
    ["    tốt = max(tốt, tổng)", "    best = max(best, total)"],
    ["trả về tốt", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 9 && A.every((v) => v < 100), sh = (p) => { const H = [...A]; for (let i = p - 1; i >= 0; i--) H[i] = Math.min(H[i], H[i + 1]); for (let i = p + 1; i < n; i++) H[i] = Math.min(H[i], H[i - 1]); return H; }, V = A.map((_, p) => sh(p).reduce((a, x) => a + x, 0)); let b = 0; V.forEach((v, i) => { if (v > V[b]) b = i; }); const answer = V[b], o = (x) => (sm ? x : {});
    push(0, ["Hạ tháp để thành hình ngọn núi", "Trim towers into one mountain"], ["Mỗi tháp cao không quá giới hạn, dãy <b>đi lên tới một đỉnh rồi đi xuống</b>. Tổng lớn nhất là bao nhiêu?", "No tower exceeds its limit; heights <b>rise to one peak, then fall</b>. What is the largest total?"], {});
    push(0, [`Tổng lớn nhất là ${num(answer)}`, `The largest total is ${numE(answer)}`], [`Đỉnh là tháp cao <b>${num(A[b])}</b>.`, `The peak is the tower of height <b>${numE(A[b])}</b>.`], o({ H: sh(b), pk: b }));
    const mx = A.indexOf(Math.max(...A)); push(1, ["Đỉnh cứ là tháp cao nhất?", "Is the tallest tower always the peak?"], V[mx] < answer ? [`Chọn tháp ${num(A[mx])} chỉ được <b>${num(V[mx])}</b>, kém ${num(answer)}.`, `Choosing tower ${numE(A[mx])} gives only <b>${numE(V[mx])}</b>, less than ${numE(answer)}.`] : ["Ở đây thì đúng, nhưng tháp cao có thể đứng cạnh tháp <b>rất thấp</b> và làm hỏng tổng.", "True here, but a tall tower may stand by a <b>very low</b> one and spoil the total."], o({ H: sh(mx), pk: mx }));
    push(2, ["Biết đỉnh thì mọi tháp đã rõ", "Knowing the peak settles the rest"], ["Đi ra xa đỉnh, mỗi tháp cao bằng <b>số nhỏ nhất</b> trong các giới hạn từ đỉnh tới nó.", "Walking away from the peak, each tower is the <b>smallest</b> limit between the peak and itself."], { lines: [0, 1] });
    if (sm) { let bb = 0; for (let p = 0; p < n; p++) { const up = !p || V[p] > V[bb]; if (up) bb = p; push(2, [`Đỉnh ở tháp ${A[p]}: tổng ${V[p]}`, `Peak at tower ${A[p]}: total ${V[p]}`], up ? [`${sh(p).join(" + ")} = <b>${V[p]}</b>, tốt nhất đến giờ.`, `${sh(p).join(" + ")} = <b>${V[p]}</b>, the best so far.`] : [`${sh(p).join(" + ")} = ${V[p]}, không hơn ${V[bb]}.`, `${sh(p).join(" + ")} = ${V[p]}, no better than ${V[bb]}.`], { H: sh(p), pk: p, V: V.map((v, i) => (i <= p ? v : "")), b0: bb, lines: [0, 1, 2, 3, 4] }); } } else push(2, ["Thử mọi đỉnh", "Try every peak"], ["Giữ tổng lớn nhất.", "Keep the largest total."], { lines: [0, 1, 2, 3, 4] });
    end([`Tổng lớn nhất: <b>${num(answer)}</b>.`, `The largest total: <b>${numE(answer)}</b>.`], ["n đỉnh, mỗi đỉnh đi hết dãy: <b>O(n²)</b>, đủ cho 1.000 tháp.", "n peaks, one walk each: <b>O(n²)</b>, fine for 1,000 towers."], ["Quá nhiều lựa chọn? <b>Cố định một thứ</b> (đỉnh), phần còn lại tự quyết.", "Too many choices? <b>Fix one thing</b> (the peak) and the rest decides itself."], o({ H: sh(b), pk: b, lines: [5] }));
    return { answer, steps, A, sm, out: num(answer), outE: numE(answer), b };
  },

  draw(st, g, { A, sm, out, outE, b }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(input too large to draw)"]); else { const n = A.length, X0 = 62, c = Math.min(44, (W - X0 - 10) / n), x0 = X0 + (W - X0 - 10 - c * n) / 2, Hh = 116, top = Math.max(...A), Y = y + Hh, X = (i) => x0 + (i + 0.5) * c; A.forEach((v, i) => { const hh = (v / top) * Hh; g.box("m" + i, X(i), Y - hh / 2, c - 6, hh, { fill: "none", dash: true, r: 4, c: "soft", ink: "soft" }); if (st.H) { const w = (st.H[i] / top) * Hh; g.box("h" + i, X(i), Y - w / 2, c - 6, w, { r: 4, ...look(st.pk != null ? (i === st.pk ? "g2!" : "g2") : "g1") }); } else if (!st.H) g.box("h" + i, X(i), Y - hh / 2, c - 6, hh, { r: 4, ...look("") }); }); y = Y + 6; const row = (k, L, lab, f) => { g.text("s" + k, 8, y + 14, lab, { size: 12, a: "start", c: "soft" }); L.forEach((v, i) => g.box(k + i, X(i), y + 14, c - 4, 24, { t: String(v), size: 13, ...look(v === "" ? "~" : f(i)) })); y += 29; }; row("a", A, ["giới hạn", "limit"], (i) => (i === (st.pk ?? st.i) ? "ink" : "soft")); if (st.H) row("q", st.H, ["xây", "built"], (i) => (i === st.pk ? "g2!" : "g2")); if (st.V) row("v", st.V, ["tổng", "total"], (i) => (st.b0 === i ? "g3!" : i === st.pk ? "g3" : "")); y += 8; }
    if (st.done) ans([`tổng ${out}`, `total ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
