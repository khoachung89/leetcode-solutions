const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3301, Maximize the Total Height of Unique Towers. Let the tower with the highest limit choose first. Each later tower only has to step one below the previous height or stop at its own limit, and it never blocks anyone after it. Viewers play, pause, step or scrub, switch language, change speed and try random tower limits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 7, 5, 7, 4, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 4, 3]] },
    ex1: { name: ["Không đủ chiều cao", "Not enough heights"], input: [[2, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => r(1, 9))];
  },
  code: [
    ["sắp xếp giới hạn giảm dần,   trần = ∞,   tổng = 0", "sort the limits downward,   ceiling = ∞,   total = 0"],
    ["với mỗi giới hạn h:", "for each limit h:"],
    ["    cao = min(h, trần)", "    height = min(h, ceiling)"],
    ["    cao ≤ 0:   trả về −1", "    height ≤ 0:   return −1"],
    ["    tổng += cao,     trần = cao − 1", "    total += height,     ceiling = height − 1"],
    ["trả về tổng", "return total"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [...A].sort((a, b) => b - a), n = S.length, sm = n <= 9 && S[0] <= 60, H = [], T = []; let cap = Infinity, answer = 0; for (let i = 0; i < n; i++) { const c = Math.min(S[i], cap), o = cap; if (c <= 0) { if (sm) T.push({ i, bad: true, H: [...H], c: answer }); answer = -1; break; } answer += c; cap = c - 1; if (sm) { H.push(c); T.push({ i, h: c, o, H: [...H], c: answer }); } }
    push(0, ["Mỗi tòa tháp một chiều cao khác nhau", "Give every tower a different height"], ["Chiều cao là số nguyên dương, <b>không vượt giới hạn</b> của tòa. Tìm tổng lớn nhất.", "Heights are positive whole numbers, <b>within each tower's limit</b>. Find the largest total."], {});
    push(0, answer < 0 ? ["Không xếp được", "It cannot be done"] : [`Tổng lớn nhất là ${num(answer)}`, `The largest total is ${numE(answer)}`], answer < 0 ? ["Có nhiều tòa hơn số chiều cao dùng được. Trả về −1.", "There are more towers than usable heights. Return −1."] : ["Phần nét đứt là chiều cao phải bỏ bớt.", "The dashed parts are height given up."], answer < 0 ? {} : { H: [...H], so: true });
    push(1, ["Gặp trùng thì hạ xuống từng bậc?", "On a tie, step down one at a time?"], ["Nhiều tòa trùng nhau thì mỗi tòa phải hạ rất nhiều bậc: tới <b>O(n²)</b>.", "With many ties each tower steps down many times: up to <b>O(n²)</b>."], {});
    push(2, ["Tòa giới hạn cao nhất chọn trước", "The highest limit chooses first"], ["Các tòa sau có giới hạn không lớn hơn, nên <b>chỉ cần thấp hơn tòa ngay trước</b>.", "Later towers have limits no larger, so each just needs <b>to be lower than the one before</b>."], { H: [], so: true, i: -1, lines: [0] });
    T.forEach((t) => push(2, t.bad ? [`Giới hạn ${num(S[t.i])}: hết chỗ`, `Limit ${numE(S[t.i])}: no room left`] : [`Giới hạn ${num(S[t.i])}: xây cao ${num(t.h)}`, `Limit ${numE(S[t.i])}: build ${numE(t.h)}`], t.bad ? ["Tòa trước đã cao 1, không còn số dương nào. <b>Trả về −1</b>.", "The previous tower is 1 high; no positive number remains. <b>Return −1</b>."] : t.o === Infinity ? ["Tòa đầu tiên lấy đúng giới hạn của nó.", "The first tower takes its full limit."] : t.o < S[t.i] ? [`Phải dưới ${num(t.o + 1)}, nên lấy <b>${num(t.o)}</b>.`, `It must stay below ${numE(t.o + 1)}, so take <b>${numE(t.o)}</b>.`] : ["Giới hạn đã thấp hơn tòa trước, lấy trọn.", "Its limit is already below the previous one; take it all."], { ...t, so: true, lines: t.bad ? [1, 2, 3] : [1, 2, 4] })); if (!sm) push(2, ["Lần lượt từ giới hạn cao tới thấp", "From high limits to low"], ["Mỗi tòa lấy số lớn nhất còn được phép.", "Each tower takes the largest height still allowed."], { lines: [1, 2, 3, 4] });
    end(answer < 0 ? ["Không xếp được: <b>−1</b>.", "Impossible: <b>−1</b>."] : [`Tổng lớn nhất: <b>${num(answer)}</b>.`, `The largest total: <b>${numE(answer)}</b>.`], ["Sắp xếp rồi đi một lượt: <b>O(n log n)</b>.", "Sort, then one pass: <b>O(n log n)</b>."], ["Nhiều người tranh chỗ có giới hạn? Cho <b>người rộng cửa nhất chọn trước</b>.", "Competing under limits? Let <b>the one with the most room go first</b>."], answer < 0 ? { lines: [3] } : { H: [...H], so: true, lines: [5] });
    return { answer, steps, A, S, sm };
  },

  draw(st, g, { A, S, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều tòa hoặc quá cao để vẽ)", "(too many or too tall to draw)"]); else { const L = st.so ? S : A, H = st.H || [], L2 = L.map((v, i) => H[i] ?? v), B = bars("a", L2, 150, (_, i) => (i === st.i ? (st.bad ? "red!" : "g1!") : i < H.length ? "g2" : ""), { max: 46, top: S[0] }); H.forEach((h, i) => { if (h < L[i]) g.box("o" + i, B.X(i), (B.Y(h) + B.Y(L[i])) / 2, B.c - 6, B.Y(h) - B.Y(L[i]), { t: "", r: 3, ...look("soft-~") }); }); note("n", st.so ? ["nét đứt: phần phải bỏ dưới giới hạn", "dashed: height given up below the limit"] : ["mỗi cột: giới hạn của một tòa", "each bar: one tower's limit"], { size: 13 }); if (st.c != null) chips("z", [[`tổng: ${st.c}`, `total: ${st.c}`]], () => "g4"); }
    if (st.done) ans(answer < 0 ? "−1" : [`${answer}`, `${answer}`]);
    g.text("floor", 0, y, "");
  },
};
