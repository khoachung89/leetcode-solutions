const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3477, Fruits Into Baskets II. The rule leaves no choice, each fruit goes into the leftmost free basket that is large enough. Scan the baskets from the left for every fruit and count the fruits that find none. Viewers play, pause, step or scrub, switch language, change speed and try random rows of 3 to 5 fruits and baskets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 6, 2, 5], [6, 4, 5, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 2, 5], [3, 5, 4]] },
    ex1: { name: ["Loại nào cũng có giỏ", "Every fruit fits"], input: [[3, 6, 1], [6, 4, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 5), f = () => r(1, 9); return [arr(n, f), arr(n, f)];
  },
  code: [
    "used = [False] * n",
    "unplaced = 0",
    "for f in fruits:",
    "    for j, cap in enumerate(baskets):",
    "        if not used[j] and cap >= f:",
    "            used[j] = True",
    "            break",
    "    else:",
    "        unplaced += 1",
    "return unplaced",
  ],

  record([F, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = F.length, S = [], inb = Array(n).fill(-1), left = []; F.forEach((f, i) => { let j = 0; for (; j < n; j++) { const why = inb[j] >= 0 ? "used" : B[j] < f ? "small" : "ok"; if (why === "ok") inb[j] = i; S.push({ i, j, why, inb: [...inb], left: [...left] }); if (why === "ok") break; } if (j === n) { left.push(i); S.push({ i, j: -1, why: "none", inb: [...inb], left: [...left] }); } });
    const answer = left.length, free = B.map((b) => b); let plain = 0; for (const f of F) { const j = free.findIndex((b) => b >= f); if (j < 0) plain++; else free[j] = 0; } if (plain !== answer) throw new Error("recorded run differs from the plain simulation");
    const fb = Array(n).fill(-1), bl = []; F.forEach((f, i) => { let b = -1; B.forEach((c, j) => { if (fb[j] < 0 && c >= f && (b < 0 || c < B[b])) b = j; }); if (b < 0) bl.push(i); else fb[b] = i; });
    const no = Array(n).fill(-1), z = { inb: no, left: [] }, fin = { inb: [...inb], left: [...left] }, fine = S.length <= 15;
    push(0, ["Xếp trái cây vào giỏ", "Put the fruits into baskets"], ["Xét từng loại từ trái sang. Mỗi loại vào giỏ <b>trống bên trái nhất</b> đủ sức chứa, mỗi giỏ một loại. Đếm số loại <b>không có giỏ</b>.", "Take the fruits from left to right. Each goes into the <b>leftmost free</b> basket with enough room, one fruit per basket. Count those <b>left without one</b>."], z);
    push(0, answer ? [`Đáp án: ${num(answer)} loại không có giỏ`, `Answer: ${numE(answer)} fruit${es(answer)} without a basket`] : ["Loại nào cũng có giỏ: 0", "Every fruit has a basket: 0"], answer ? [`Loại có lượng <b>${left.map((i) => F[i]).join(", ")}</b> bị bỏ lại.`, `Left over: <b>${left.map((i) => F[i]).join(", ")}</b>.`] : ["Không loại nào bị bỏ lại.", "Nothing is left over."], fin);
    push(1, ["Chọn giỏ vừa khít nhất cho đỡ phí?", "Choose the tightest basket to save room?"], bl.length < answer ? [`Khi đó ${bl.length ? `chỉ còn <b>${num(bl.length)}</b> loại` : "<b>không loại nào</b>"} bị bỏ lại, nhưng <b>sai luật</b>: đề bắt vào giỏ trái nhất, đáp án phải là ${num(answer)}.`, `${bl.length ? `That leaves only <b>${numE(bl.length)}</b> over` : "Then <b>nothing</b> is left over"}, but it <b>breaks the rule</b>: the leftmost basket is required, and the answer must be ${numE(answer)}.`] : ["Nghe hợp lý nhưng <b>sai luật</b>: đề bắt vào giỏ trái nhất, không cho chọn. Có ví dụ hai cách ra khác nhau.", "It sounds sensible but <b>breaks the rule</b>: the leftmost basket is required, there is no choice. On other inputs the counts differ."], { inb: fb, left: bl, bad: 1 });
    push(1, ["Không có gì để chọn, cứ làm đúng luật", "Nothing to choose, just follow the rule"], ["Với mỗi loại, dò giỏ từ trái sang: bỏ qua giỏ <b>đã dùng</b> hoặc <b>quá nhỏ</b>, dừng ở giỏ đầu tiên được.", "For each fruit scan the baskets from the left: skip those <b>in use</b> or <b>too small</b>, stop at the first that works."], z);
    push(2, ["Lúc đầu mọi giỏ đều trống", "At first every basket is free"], ["Chưa loại nào bị bỏ lại.", "Nothing is left over yet."], { ...z, lines: [0, 1] });
    S.forEach((q) => { const f = F[q.i], b = B[q.j]; if (!fine && q.why !== "ok" && q.why !== "none") return; push(2, q.why === "ok" ? [`${b} ≥ ${f}: xếp ${f} vào giỏ ${q.j}`, `${b} ≥ ${f}: put ${f} into basket ${q.j}`] : q.why === "used" ? [`Tìm giỏ cho ${f}: giỏ ${q.j} đã dùng`, `A basket for ${f}: basket ${q.j} is in use`] : q.why === "small" ? [`${b} < ${f}: giỏ ${q.j} quá nhỏ`, `${b} < ${f}: basket ${q.j} is too small`] : [`Hết giỏ: ${f} bị bỏ lại`, `No basket left to try: ${f} stays out`], q.why === "ok" ? ["Đây là giỏ trống đầu tiên đủ chỗ. Dừng dò.", "It is the first free basket with enough room. Stop scanning."] : q.why === "none" ? [`Số loại bị bỏ lại: <b>${q.left.length}</b>.`, `Left over so far: <b>${q.left.length}</b>.`] : ["Bỏ qua, sang giỏ kế tiếp.", "Skip it and move on to the next basket."], { inb: q.inb, left: q.left, i: q.i, j: q.j, why: q.why, lines: q.why === "ok" ? [4, 5, 6] : q.why === "none" ? [7, 8] : [3, 4] }); });
    end([`<b>${num(answer)}</b> loại không có giỏ.`, `<b>${numE(answer)}</b> fruit${es(answer)} without a basket.`], ["Mỗi loại dò tối đa n giỏ: <b>O(n²)</b>, với n ≤ 100 là quá nhanh.", "Each fruit scans at most n baskets: <b>O(n²)</b>, instant for n ≤ 100."], ["Đề đã quy định từng bước thì <b>mô phỏng đúng luật</b>, đừng tối ưu hộ. Khi n lớn, cây phân đoạn tìm giỏ nhanh hơn (bài 3479).", "When every step is prescribed, <b>simulate the rule</b> and do not improve on it. For large n a segment tree finds the basket faster (problem 3479)."], fin);
    return { answer, steps, F, B, as: num(answer) };
  },

  draw(st, g, { F, B, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4; note("h1", ["lượng trái cây", "fruit amounts"], { size: 13.5, c: "soft" });
    const R = cells("f", F, (v, i) => (st.left.includes(i) ? "red" : i === st.i && st.why !== "ok" ? "g1#" : st.inb.includes(i) ? (st.bad ? "g3-" : "g2-") : "g0"), { max: 56, h: 34, idx: false });
    y += 8; const H = 110, top = Math.max(...B, ...F), base = y + H, c = R.c, w = c - 12; B.forEach((b, j) => { const h = b / top * (H - 4), x = R.X(j), hot = j === st.j, k = st.inb[j]; g.box("b" + j, x, base - h / 2, w, h, { t: "", r: 5, c: hot ? (st.why === "ok" ? "g2" : "red") : "soft", on: hot, fill: "pane", layer: 0 }); if (k >= 0) { const q = Math.max(18, F[k] / top * (H - 4) - 6); g.box("in" + k, x, base - 3 - q / 2, w - 8, q, { t: F[k], size: 15, bold: true, r: 4, c: st.bad ? "g3" : "g2", fill: "solid", from: [R.X(k), R.y] }); } g.text("c" + j, x, base + 14, b, { size: 15, bold: true, c: "ink" }); g.text("ci" + j, x, base + 31, j, { size: 12.5 }); });
    y = base + 42; note("h2", ["sức chứa và số thứ tự của giỏ", "basket capacity and index"], { size: 13.5, c: "soft" });
    note("u", [`bị bỏ lại: ${st.left.length}`, `left over: ${st.left.length}`], { size: 15, bold: true, c: st.left.length ? "red" : "soft" });
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
