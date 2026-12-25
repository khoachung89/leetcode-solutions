const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2866, Beautiful Towers II. For a tower at full height, look left for the nearest lower one. Everything between is cut to this height, and further left is a problem already solved. Do the same from the right and add the halves. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays of tower limits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 6, 3, 5, 8, 5, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 3, 4, 1, 1]] },
    ex1: { name: ["Có hai đỉnh bằng nhau", "Two equal peaks"], input: [[3, 2, 5, 5, 2, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 8), () => r(1, 9))];
  },
  code: [
    ["với mỗi tháp i,     từ trái sang:", "for each tower i,     from the left:"],
    ["    j = tháp thấp hơn gần nhất bên trái          (ngăn xếp tăng dần)", "    j = nearest lower tower on the left          (increasing stack)"],
    ["    trái[i] = trái[j] + cao[i] × (i − j)", "    left[i] = left[j] + height[i] × (i − j)"],
    ["phải[i]   tính giống vậy từ phải sang", "right[i]   the same way, from the right"],
    ["trả về lớn nhất của   trái[i] + phải[i] − cao[i]", "return the largest   left[i] + right[i] − height[i]"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 9 && A.every((v) => v < 100), half = (B) => { const S = [], V = [], J = []; B.forEach((h, i) => { while (S.length && B[S.at(-1)] >= h) S.pop(); const j = S.length ? S.at(-1) : -1; J.push(j); V.push((j >= 0 ? V[j] : 0) + h * (i - j)); S.push(i); }); return [V, J]; }, [L, J] = half(A), Rr = half([...A].reverse())[0].reverse(); let b = 0; const V = A.map((h, i) => L[i] + Rr[i] - h); V.forEach((v, i) => { if (v > V[b]) b = i; }); const answer = V[b], sh = (p) => { const H = [...A]; for (let i = p - 1; i >= 0; i--) H[i] = Math.min(H[i], H[i + 1]); for (let i = p + 1; i < n; i++) H[i] = Math.min(H[i], H[i - 1]); return H; }, o = (x) => (sm ? x : {});
    push(0, ["Hạ tháp để thành hình ngọn núi", "Trim towers into one mountain"], ["Chiều cao không vượt giới hạn, <b>đi lên tới một đỉnh rồi đi xuống</b>. Tổng lớn nhất là bao nhiêu?", "Stay within the limits, <b>rise to one peak, then fall</b>. What is the largest total?"], {});
    push(0, [`Tổng lớn nhất là ${num(answer)}`, `The largest total is ${numE(answer)}`], [`Đỉnh là tháp cao <b>${num(A[b])}</b>.`, `The peak is the tower of height <b>${numE(A[b])}</b>.`], o({ H: sh(b), pk: b }));
    push(1, ["Thử từng đỉnh rồi hạ dần hai bên?", "Try each peak, trimming outward?"], ["Đúng nhưng <b>O(n²)</b>, quá chậm với 100.000 tháp.", "Correct but <b>O(n²)</b>, too slow for 100,000 towers."], {});
    push(2, ["Tách làm hai nửa", "Split into two halves"], ["Với tháp i giữ nguyên chiều cao, tính <b>tổng bên trái</b> và <b>tổng bên phải</b> riêng.", "With tower i at full height, find the <b>left total</b> and the <b>right total</b> separately."], { lines: [0] });
    if (sm) for (let i = 0; i < n; i++) { const j = J[i], w = i - j, H = sh(i); push(2, [`Tháp ${A[i]}: tổng trái ${L[i]}`, `Tower ${A[i]}: left total ${L[i]}`], j < 0 ? [w === 1 ? `Đứng đầu: chỉ có <b>${A[i]}</b>.` : `Bên trái không tháp nào thấp hơn: ${A[i]} × ${w} = <b>${L[i]}</b>.`, w === 1 ? `The first one: just <b>${A[i]}</b>.` : `No lower tower on the left: ${A[i]} × ${w} = <b>${L[i]}</b>.`] : [`Tháp thấp hơn gần nhất cao ${A[j]}: ${L[j]} + ${A[i]} × ${w} = <b>${L[i]}</b>.`, `The nearest lower tower is ${A[j]}: ${L[j]} + ${A[i]} × ${w} = <b>${L[i]}</b>.`], { H, i, j, L: L.map((v, q) => (q <= i ? v : "")), lines: [0, 1, 2] }); } else push(2, ["Tính tổng trái bằng ngăn xếp", "Left totals with a stack"], ["Tổng trái của tháp thấp hơn gần nhất dùng lại được.", "The total of the nearest lower tower is reused."], { lines: [0, 1, 2] });
    push(2, ["Làm y hệt từ bên phải", "Do the same from the right"], ["Mỗi tháp có thêm <b>tổng phải</b>.", "Each tower gets a <b>right total</b> too."], o({ L, R: Rr, lines: [3] }));
    push(2, ["Ghép hai nửa ở đỉnh", "Join the halves at the peak"], [`Đỉnh được tính hai lần nên trừ một lần: ${num(L[b])} + ${num(Rr[b])} − ${num(A[b])} = <b>${num(answer)}</b>.`, `The peak is counted twice, so subtract it once: ${numE(L[b])} + ${numE(Rr[b])} − ${numE(A[b])} = <b>${numE(answer)}</b>.`], o({ H: sh(b), pk: b, L, R: Rr, V, lines: [4] }));
    end([`Tổng lớn nhất: <b>${num(answer)}</b>.`, `The largest total: <b>${numE(answer)}</b>.`], ["Mỗi tháp vào ra ngăn xếp một lần: <b>O(n)</b>.", "Each tower enters and leaves the stack once: <b>O(n)</b>."], ["\"Nhỏ hơn gần nhất\" cho biết một phần tử <b>làm trần tới đâu</b>, phần còn lại dùng lại kết quả cũ.", "\"Nearest smaller\" tells how far an element <b>is the ceiling</b>; beyond it, reuse an old answer."], o({ H: sh(b), pk: b, lines: [4] }));
    return { answer, steps, A, sm, out: num(answer), outE: numE(answer), b };
  },

  draw(st, g, { A, sm, out, outE, b }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(input too large to draw)"]); else { const n = A.length, X0 = 62, c = Math.min(44, (W - X0 - 10) / n), x0 = X0 + (W - X0 - 10 - c * n) / 2, Hh = 116, top = Math.max(...A), Y = y + Hh, X = (i) => x0 + (i + 0.5) * c; A.forEach((v, i) => { const hh = (v / top) * Hh; g.box("m" + i, X(i), Y - hh / 2, c - 6, hh, { fill: "none", dash: true, r: 4, c: "soft", ink: "soft" }); if (st.H && (st.i == null || i <= st.i)) { const w = (st.H[i] / top) * Hh; g.box("h" + i, X(i), Y - w / 2, c - 6, w, { r: 4, ...look(st.pk != null ? (i === st.pk ? "g2!" : "g2") : i === st.i ? "g1!" : i > st.j ? "g1" : "g0") }); } else if (!st.H) g.box("h" + i, X(i), Y - hh / 2, c - 6, hh, { r: 4, ...look("") }); }); y = Y + 6; const row = (k, L, lab, f) => { g.text("s" + k, 8, y + 14, lab, { size: 12, a: "start", c: "soft" }); L.forEach((v, i) => g.box(k + i, X(i), y + 14, c - 4, 24, { t: String(v), size: 13, ...look(v === "" ? "~" : f(i)) })); y += 29; }; row("a", A, ["giới hạn", "limit"], (i) => (i === (st.pk ?? st.i) ? "ink" : "soft")); if (st.L) row("l", st.L, ["trái", "left"], (i) => (st.i != null ? (i === st.i ? "g1!" : i === st.j ? "g0!" : "") : i === st.pk ? "g1!" : "g1")); if (st.R) row("r", st.R, ["phải", "right"], (i) => (i === st.pk ? "g3!" : "g3")); if (st.V) row("v", st.V, ["tổng", "total"], (i) => (i === st.pk ? "g2#" : "g2")); y += 8; }
    if (st.done) ans([`tổng ${out}`, `total ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
