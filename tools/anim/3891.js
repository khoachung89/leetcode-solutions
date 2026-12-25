const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3891, Minimum Increase to Maximize Special Indices. Reaching the maximum number of peaks leaves almost no freedom: odd places first, then one shift to even places. Try every shift point with running sums. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 5, 2, 3, 4, 3, 2, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 1, 1, 3]] },
    ex1: { name: ["Độ dài lẻ: chỉ một cách", "Odd length: only one way"], input: [[5, 2, 1, 4, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 9), () => r(1, 9))];
  },
  code: [
    ["giá(i) = max(0, max(nums[i − 1], nums[i + 1]) + 1 − nums[i])", "cost(i) = max(0, max(nums[i − 1], nums[i + 1]) + 1 − nums[i])"],
    ["n lẻ:   return giá(1) + giá(3) + … + giá(n − 2)", "n odd:   return cost(1) + cost(3) + … + cost(n − 2)"],
    ["n chẵn: tổng = giá(2) + giá(4) + … + giá(n − 2)", "n even:  total = cost(2) + cost(4) + … + cost(n − 2)"],
    ["    với t = 1 → (n − 2) / 2:   tổng += giá(2t − 1) − giá(2t)", "    for t = 1 → (n − 2) / 2:   total += cost(2t − 1) − cost(2t)"],
    ["        tốt nhất = min(tốt nhất, tổng)", "        best = min(best, total)"],
    ["return tốt nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, C = A.map((v, i) => (i && i < n - 1 ? Math.max(0, Math.max(A[i - 1], A[i + 1]) + 1 - v) : null)), m = Math.floor((n - 1) / 2), W2 = []; if (n % 2) W2.push(Array.from({ length: m }, (_, i) => 2 * i + 1)); else for (let t = 0; t <= m; t++) W2.push(Array.from({ length: m }, (_, i) => (i < t ? 2 * i + 1 : 2 * i + 2)));
    const cost = W2.map((w) => w.reduce((s, i) => s + C[i], 0)), answer = Math.min(...cost), bi = cost.indexOf(answer), pk = W2[bi], up = (w) => A.map((v, i) => (w.includes(i) ? v + C[i] : v)), e = pk.find((i) => C[i]) ?? pk[0];
    push(0, ["Chỉ số đặc biệt là một đỉnh", "A special index is a peak"], ["Giá trị ở đó <b>lớn hơn hẳn</b> cả hai bên. Ta chỉ được cộng thêm vào các cột.", "Its value is <b>strictly larger</b> than both neighbours. We may only add to columns."], { B: A });
    push(0, [`Nhiều đỉnh nhất, rồi mới rẻ nhất`, "Most peaks first, then cheapest"], [`Ở đây được tối đa <b>${m}</b> đỉnh, tốn ít nhất <b>${answer}</b>.`, `Here at most <b>${m}</b> peak${es(m)} fit${m === 1 ? "s" : ""}, costing at least <b>${answer}</b>.`], { B: up(pk), pk });
    push(1, ["Thử mọi bộ chỉ số?", "Try every set of places?"], ["Số bộ không kề nhau tăng theo <b>lũy thừa</b> của n.", "The number of non-adjacent sets grows <b>exponentially</b> with n."], { B: A });
    push(1, ["Có nên nâng cả hàng xóm?", "Raise a neighbour too?"], ["Không bao giờ. Hàng xóm cao lên chỉ làm đỉnh <b>phải cao hơn nữa</b>.", "Never. A taller neighbour only forces the peak <b>to be taller still</b>."], { B: A });
    push(2, ["Giá để biến i thành đỉnh", "The price of making i a peak"], [`Phải hơn hàng xóm cao nhất ít nhất 1. Vị trí ${e}: ${Math.max(A[e - 1], A[e + 1])} + 1 − ${A[e]}${Math.max(A[e - 1], A[e + 1]) + 1 - A[e] < 0 ? " < 0, vậy" : ","} tốn <b>${C[e]}</b>.`, `It must beat the taller neighbour by at least 1. Place ${e}: ${Math.max(A[e - 1], A[e + 1])} + 1 − ${A[e]}${Math.max(A[e - 1], A[e + 1]) + 1 - A[e] < 0 ? " < 0, so" : ","} cost <b>${C[e]}</b>.`], { B: A, C: true, at: e, lines: [0] });
    if (n % 2) push(2, ["Độ dài lẻ: chỉ một cách chọn", "Odd length: a single choice"], [`Muốn đủ ${m} đỉnh thì phải lấy <b>mọi vị trí lẻ</b>. Tốn ${W2[0].map((i) => C[i]).join(" + ")}${m > 1 ? ` = <b>${answer}</b>` : ""}.`, `To fit ${m} peak${es(m)} we must take <b>all odd places</b>. Cost ${W2[0].map((i) => C[i]).join(" + ")}${m > 1 ? ` = <b>${answer}</b>` : ""}.`], { B: up(W2[0]), C: true, pk: W2[0], L: 1, lines: [1] });
    else { push(2, ["Độ dài chẵn: dư đúng một chỗ", "Even length: exactly one spare gap"], ["Bắt đầu ở các vị trí lẻ, tới một lúc thì <b>nhảy sang vị trí chẵn</b> và đi tiếp tới hết.", "Start on odd places, at some point <b>shift to even places</b>, and stay there to the end."], { B: A, C: true, lines: [2] });
    W2.slice(0, 7).forEach((w, t) => push(2, [`Lấy ${t} vị trí lẻ đầu: tốn ${cost[t]}`, `First ${t} odd place${es(t)}: cost ${cost[t]}`], [`Các đỉnh ở ${w.join(", ")}. ${t ? `Bỏ ${2 * t}, thêm ${2 * t - 1}: ` : ""}${w.map((i) => C[i]).join(" + ")}${w.length > 1 ? ` = <b>${cost[t]}</b>` : ""}.`, `Peaks at ${w.join(", ")}. ${t ? `Drop ${2 * t}, add ${2 * t - 1}: ` : ""}${w.map((i) => C[i]).join(" + ")}${w.length > 1 ? ` = <b>${cost[t]}</b>` : ""}.`], { B: up(w), C: true, pk: w, L: t + 1, lines: t ? [3, 4] : [2] })); }
    end([n % 2 ? `Tốn <b>${answer}</b>.` : `Rẻ nhất trong ${W2.length} cách: <b>${answer}</b>.`, n % 2 ? `The cost is <b>${answer}</b>.` : `The cheapest of ${W2.length} ways: <b>${answer}</b>.`], ["Một lượt tính giá, một lượt dời điểm nhảy: <b>thời gian tuyến tính</b>.", "One pass for prices, one to slide the shift point: <b>linear time</b>."], ["Khi phải lấy <b>nhiều nhất có thể</b>, hãy đếm xem còn lại bao nhiêu tự do. Thường rất ít.", "When you must take <b>as many as possible</b>, count how much freedom is left. Often very little."], { B: up(pk), C: true, pk, L: W2.length, lines: [n % 2 ? 1 : 5] });
    return { answer, steps, A, C, cost, answer, top: Math.max(...A.map((v, i) => v + (C[i] || 0))) };
  },

  draw(st, g, { A, C, cost, answer, top }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y = 6; const b = bars("a", st.B, 120, (v, i) => (st.pk && st.pk.includes(i) ? "g2!" : i === st.at ? "g3!" : "g0"), { top, idx: true, max: 48 });
    st.B.forEach((v, i) => { if (v > A[i]) { const h = b.Y(A[i]) - b.Y(v); g.box("u" + i, b.X(i), b.Y(v) + h / 2, b.c - (b.c > 24 ? 8 : 3), h, { r: 3, c: "g1", fill: "solid", layer: 2 }); } });
    if (st.C) { note("cn", ["giá để thành đỉnh", "price of becoming a peak"], { size: 13 }); cells("c", C.map((v) => (v === null ? "·" : v)), (v, i) => (v === "·" ? "-" : i === st.at ? "g3!" : st.pk && st.pk.includes(i) ? "g1!" : ""), { max: 48, h: 28, idx: false }); }
    if (st.L) { note("ln", ["tổng giá của từng cách", "total price of each way"], { size: 13 }); chips("l", cost.slice(0, st.L), (v, i) => (st.done && v === answer ? "g2!" : i === st.L - 1 && !st.done ? "g3!" : "g3")); } if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
