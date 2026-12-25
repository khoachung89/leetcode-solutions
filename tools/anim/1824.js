const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1824, Minimum Sideway Jumps. At each point keep three numbers, the fewest side jumps to stand in each lane. Run straight for free, or jump in from the cheapest lane for one more. Viewers play, pause, step or scrub, switch language, change speed and try random roads with rocks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 2, 1, 1, 0, 3, 2, 0]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 1, 2, 3, 0]] },
    ex1: { name: ["Không cần nhảy", "No jump needed"], input: [[0, 1, 1, 3, 3, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [[0, ...arr(r(1, 8), () => r(0, 3)), 0]];
  },
  code: [
    ["c = [1, 0, 1]          (phí đứng ở làn 1, 2, 3)", "c = [1, 0, 1]          (cost to stand in lanes 1, 2, 3)"],
    ["với từng điểm tiếp theo:", "for each next point:"],
    ["    làn có đá:     c = ∞", "    lane with a rock:     c = ∞"],
    ["    m = số nhỏ nhất trong c", "    m = smallest of c"],
    ["    làn không có đá:     c = min(c,     m + 1)", "    lane without a rock:     c = min(c,     m + 1)"],
    ["trả về số nhỏ nhất trong c", "return the smallest of c"],
  ],

  record([O]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = O.length - 1, F = Infinity, sm = O.length <= 11; let c = [1, 0, 1]; const D = [c.slice()]; for (let i = 1; i <= n; i++) { if (O[i]) c[O[i] - 1] = F; const m = Math.min(...c); for (let l = 0; l < 3; l++) if (l !== O[i] - 1) c[l] = Math.min(c[l], m + 1); if (sm) D.push(c.slice()); } const answer = Math.min(...c); let path = []; if (sm) { let l = c.indexOf(answer), i = n; path = [[l, i]]; while (i > 0 || l !== 1) { if (i > 0 && D[i - 1][l] === D[i][l]) i--; else { l = [0, 1, 2].find((b) => D[i][b] === D[i][l] - 1); } path.push([l, i]); } path.reverse(); } let nl = 1, nj = 0; const np = [[1, 0]]; for (let i = 0; i < n; i++) { if (O[i + 1] === nl + 1) { nl = [0, 1, 2].find((b) => b !== nl && O[i] !== b + 1); nj++; if (sm) np.push([nl, i]); } if (sm) np.push([nl, i + 1]); } const f = (v) => (v === F ? "∞" : String(v)), V = D.map((d) => d.map(f));
    push(0, ["Ếch tránh đá trên ba làn", "A frog dodging rocks on three lanes"], ["Ếch xuất phát ở <b>làn giữa</b>. Chạy thẳng miễn phí, nhảy ngang tốn 1. Tới đích ít nhất mấy lần nhảy ngang?", "The frog starts in the <b>middle lane</b>. Running straight is free, a side jump costs 1. What is the fewest side jumps?"], {});
    push(0, [`Ít nhất ${num(answer)} lần nhảy ngang`, `At least ${numE(answer)} side jump${es(answer)}`], sm ? ["Đây là một đường đi như vậy.", "Here is one such route."] : ["Đường quá dài để vẽ.", "The road is too long to draw."], { path });
    push(1, ["Gặp đá thì nhảy đại sang làn trống?", "Blocked, so hop to any free lane?"], nj > answer ? [`Nhảy vội sang làn trống đầu tiên thì mất <b>${num(nj)}</b> lần, vì làn đó <b>lại sắp có đá</b>.`, `Hopping to the first free lane costs <b>${numE(nj)}</b> jumps, as that lane <b>is about to be blocked too</b>.`] : ["Ở đây may mắn vẫn đúng, nhưng làn vừa nhảy sang <b>có thể sắp có đá</b>.", "It works by luck here, but the new lane <b>may be about to be blocked</b>."], { path: np, bad: nj > answer });
    push(2, ["Mỗi điểm chỉ cần ba con số", "Three numbers per point are enough"], ["Số lần nhảy ít nhất để đứng ở <b>từng làn</b>. Lúc đầu ở làn giữa: 1, 0, 1.", "The fewest jumps to stand in <b>each lane</b>. Starting in the middle: 1, 0, 1."], { k: 0, lines: [0] });
    if (sm) for (let i = 1; i <= n; i++) { const m = Math.min(...D[i]), up = [0, 1, 2].filter((l) => D[i][l] !== D[i - 1][l] && D[i][l] !== F); push(2, O[i] ? [`Điểm ${i}: đá ở làn ${O[i]}`, `Point ${i}: rock in lane ${O[i]}`] : [`Điểm ${i}: không có đá`, `Point ${i}: no rock`], [`${O[i] ? `Làn ${O[i]} thành ∞. ` : ""}Rẻ nhất là ${m}, nên làn trống nào cũng <b>không quá ${m} + 1</b>${up.length ? `: làn ${up.map((l) => l + 1).join(", ")} được tính lại` : ", không có gì đổi"}.`, `${O[i] ? `Lane ${O[i]} becomes ∞. ` : ""}The cheapest is ${m}, so any free lane costs <b>at most ${m} + 1</b>${up.length ? `: lane ${up.map((l) => l + 1).join(", ")} is updated` : ", nothing changes"}.`], { k: i, up, lines: [1, 2, 3, 4] }); } else push(2, ["Quét từ trái sang phải", "Sweep from left to right"], ["Mỗi điểm chỉ cập nhật ba số.", "Each point updates just three numbers."], { lines: [1, 2, 3, 4] });
    end([`Ít nhất <b>${num(answer)}</b> lần nhảy ngang.`, `At least <b>${numE(answer)}</b> side jump${es(answer)}.`], ["Mỗi điểm ba phép tính: <b>O(n)</b>, nhớ <b>O(1)</b>.", "Three updates per point: <b>O(n)</b>, memory <b>O(1)</b>."], ["Đường chỉ đi tới? <b>Giữ phí tốt nhất cho từng trạng thái</b> ở cột hiện tại là đủ.", "Moving only forward? <b>Keep the best cost per state</b> of the current column."], { k: n, path, lines: [5] });
    return { answer, steps, O: sm ? O : [], V, sm, n, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { O, V, sm, n, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(đường quá dài để vẽ)", "(road too long to draw)"]); else { const sw = 46, u = Math.min(50, (W - sw - 10) / (n + 1)), h = 48, x0 = sw + (W - sw - 10 - u * (n + 1)) / 2, X = (i) => x0 + (i + 0.5) * u, Yl = (l) => y0 + (l + 0.5) * h, y0 = y + 6; for (let l = 0; l < 3; l++) { g.text("l" + l, x0 - 22, Yl(l), [`làn ${l + 1}`, `lane ${l + 1}`], { size: 13, c: l === 1 ? "ink" : "soft" }); for (let i = 0; i <= n; i++) { const rock = O[i] === l + 1, now = st.k === i && !st.done, seen = st.k != null && i <= st.k; g.box(`c${l}_${i}`, X(i), Yl(l), u - 3, h - 4, { t: seen && !rock ? V[i][l] : "", size: 17, bold: true, r: 6, c: rock ? "ink" : now ? (st.up && st.up.includes(l) ? "g1" : "g3") : seen ? "g0" : "line", fill: rock ? "tint" : now ? "tint" : "pane", on: now && !rock, layer: 0 }); if (rock) g.text(`r${l}_${i}`, X(i), Yl(l), "●", { size: 24, c: "ink" }); } } if (st.path) { const c = st.bad ? "red" : "g2", off = st.done ? 15 : 0; for (let j = 1; j < st.path.length; j++) { const [a, i] = st.path[j - 1], [b, k] = st.path[j]; g.line("p" + j, X(i), Yl(a) + off, X(k), Yl(b) + off, { c, w: 4, layer: 1 }); } const [a, i] = st.path[0]; g.box("f", X(i), Yl(a) + off, 14, 14, { t: "", r: 7, c, fill: "solid", layer: 2 }); } y = y0 + 3 * h; for (let i = 0; i <= n; i++) g.text("i" + i, X(i), y + 10, String(i), { size: 13, c: st.k === i && !st.done ? "g3" : "soft", bold: st.k === i && !st.done }); y += 28; }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
