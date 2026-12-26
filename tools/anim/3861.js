const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3861, Minimum Capacity Box. Skip every box that is too small, and among the rest keep the smallest capacity; replacing only on a strictly smaller one keeps the first index on a tie. Viewers play, pause, step or scrub, switch language, change speed and try random boxes and items.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 9, 3, 6, 8, 6], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 5, 3, 7], 3] },
    ex1: { name: ["Không hộp nào vừa", "No box fits"], input: [[2, 4, 1, 3], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(1, 12)), r(2, 10)];
  },
  code: [
    "best = -1",
    "for i, c in enumerate(capacity):",
    "    if c < itemSize: continue",
    "    if best == -1 or c < capacity[best]:",
    "        best = i",
    "return best",
  ],

  record([A, S]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, fit = A.filter((v) => v >= S), least = fit.length ? Math.min(...fit) : 0, right = fit.length ? A.indexOf(least) : -1, first = A.findIndex((v) => v >= S), mn = Math.min(...A), ties = A.filter((v) => v === least).length;
    push(0, [`Món đồ cỡ ${S} nên bỏ vào hộp nào?`, `Which box for an item of size ${S}?`], ["Hộp phải chứa vừa, tức là sức chứa <b>không nhỏ hơn</b> món đồ. Chọn hộp vừa <b>nhỏ nhất</b>, trả về vị trí của nó.", "A box fits when its capacity is <b>at least</b> the item size. Take the <b>smallest</b> box that fits and return its index."], { i: -1, b: -1 });
    push(0, [`Đáp án: ${String(right).replace("-", "−")}`, `The answer: ${String(right).replace("-", "−")}`], right < 0 ? ["Hộp lớn nhất vẫn quá nhỏ, nên trả về −1.", "Even the largest box is too small, so return −1."] : [`Hộp ở vị trí ${right} chứa được <b>${least}</b>${ties > 1 ? ". Có hộp khác bằng nó nhưng đứng sau." : ", vừa đủ và ít thừa nhất."}`, `The box at index ${right} holds <b>${least}</b>${ties > 1 ? ". Another box is equal but comes later." : ", enough with the least to spare."}`], { i: -1, b: right, show: 1 });
    if (first !== right) push(1, ["Lấy ngay hộp đầu tiên chứa vừa?", "Take the first box that fits?"], [`Đó là hộp ở vị trí ${first}, sức chứa <b>${A[first]}</b>. Nhưng còn hộp chỉ <b>${least}</b> mà vẫn vừa.`, `That is index ${first} with capacity <b>${A[first]}</b>. But a box of only <b>${least}</b> fits as well.`], { i: -1, b: -1, bad: first });
    else if (mn < S) push(1, ["Lấy hộp nhỏ nhất?", "Take the smallest box of all?"], [`Hộp nhỏ nhất chỉ chứa được <b>${mn}</b>, không bỏ vừa món đồ cỡ ${S}.`, `The smallest box holds only <b>${mn}</b>, too little for an item of size ${S}.`], { i: -1, b: -1, bad: A.indexOf(mn) });
    else push(1, ["Sắp xếp các hộp trước?", "Sort the boxes first?"], ["Sắp xếp tốn <b>O(n log n)</b> và làm mất vị trí ban đầu.", "Sorting costs <b>O(n log n)</b> and loses the original positions."], { i: -1, b: -1 });
    push(1, ["Vừa lọc, vừa tìm nhỏ nhất", "Filter and take the minimum together"], ["Hộp quá nhỏ thì bỏ qua. Hộp vừa thì chỉ thay hộp đang giữ khi nó <b>nhỏ hơn hẳn</b>. Bằng nhau thì giữ hộp gặp trước.", "Skip a box that is too small. A box that fits replaces the kept one only if it is <b>strictly smaller</b>. On a tie the earlier box stays."], { i: -1, b: -1 });
    push(2, ["Chưa giữ hộp nào", "No box kept yet"], ["Đi từ trái sang phải.", "Go from left to right."], { i: -1, b: -1, k: 0, lines: [0] });
    let b = -1;
    for (let i = 0; i < n; i++) { const c = A[i], o = b; if (c < S) { push(2, [`${c} < ${S}: quá nhỏ`, `${c} < ${S}: too small`], ["Bỏ qua hộp này.", "Skip this box."], { i, b, k: i + 1, no: 1, lines: [1, 2] }); continue; } const up = b < 0 || c < A[b]; if (up) b = i; push(2, up ? (o < 0 ? [`${c} ≥ ${S}: hộp vừa đầu tiên`, `${c} ≥ ${S}: the first that fits`] : [`${c} < ${A[o]}: đổi sang hộp này`, `${c} < ${A[o]}: switch to this box`]) : c === A[o] ? [`${c} = ${A[o]}: hòa, không đổi`, `${c} = ${A[o]}: a tie, no change`] : [`${c} > ${A[o]}: không đổi`, `${c} > ${A[o]}: no change`], up ? [`Giữ vị trí <b>${i}</b>.`, `Keep index <b>${i}</b>.`] : [`Vẫn giữ vị trí <b>${o}</b>.`, `Index <b>${o}</b> stays.`], { i, b, k: i + 1, lines: up ? [3, 4] : [3] }); }
    const answer = b; if (answer !== right) throw new Error("recorded run differs from filter and min");
    end(answer < 0 ? ["Không hộp nào vừa: <b>−1</b>.", "No box fits: <b>−1</b>."] : [`Hộp ở vị trí <b>${answer}</b>, sức chứa ${A[answer]}.`, `The box at index <b>${answer}</b>, capacity ${A[answer]}.`], ["Một lượt duyệt: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "One pass: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Tìm nhỏ nhất có điều kiện: lọc ngay trong lúc duyệt. Dấu <b>&lt;</b> giữ phần tử đầu khi hòa, dấu <b>≤</b> giữ phần tử cuối.", "A minimum with a condition: filter while you scan. <b>&lt;</b> keeps the first on a tie, <b>≤</b> keeps the last."], { i: -1, b: answer, k: n });
    return { answer, steps, A, S, n };
  },

  draw(st, g, { A, S, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 8;
    const top = Math.max(S, ...A), R = bars("a", A, 120, (v, i) => (i === st.bad ? "red!" : i === st.b ? (st.done || st.show ? "g2#" : "g2!") : i === st.i ? (st.no ? "red!" : "g1!") : i < st.k ? "soft-" : "g0"), { top, idx: true, max: 50 }), ly = R.Y(S), x1 = R.X(0) - R.c / 2, x2 = R.X(n - 1) + R.c / 2;
    g.line("sz", Math.max(2, x1 - 4), ly, Math.min(W - 2, x2 + 4), ly, { c: "g3", w: 2.4, dash: true, layer: 2 });
    note("sl", [`vạch tím: món đồ cỡ ${S}`, `purple line: item size ${S}`], { size: 13.5, c: "g3", bold: true });
    if (st.k >= 0) note("kp", st.b < 0 ? ["đang giữ: chưa có", "kept: none yet"] : [`đang giữ: vị trí ${st.b}, sức chứa ${A[st.b]}`, `kept: index ${st.b}, capacity ${A[st.b]}`], { size: 14.5, bold: true, c: "g2" });
    if (st.done) ans(String(answer).replace("-", "−"));
    g.text("floor", 0, y, "");
  },
};
