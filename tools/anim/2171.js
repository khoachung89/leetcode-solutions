const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2171, Removing Minimum Number of Magic Beans. Removing the fewest means keeping the most. With the bags sorted, keeping level L leaves a rectangle, L high and as wide as the number of bags with at least L beans, so look for the largest one. Viewers play, pause, step or scrub, switch language, change speed and try random a few bags of beans.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 9, 1, 6, 7, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 1, 6, 5]] },
    ex1: { name: ["Đã bằng nhau sẵn", "Already equal"], input: [[3, 3, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(1, 12))];
  },
  code: [
    ["sắp xếp các túi tăng dần,     tổng = tổng số hạt", "sort the bags ascending,     total = all beans"],
    ["với mỗi túi i:", "for each bag i:"],
    ["    giữ = túi[i] × (n − i)          (mọi túi từ i trở đi còn đúng túi[i] hạt)", "    keep = bag[i] × (n − i)          (every bag from i on keeps bag[i] beans)"],
    ["    giữ được nhiều hơn thì ghi lại", "    remember the largest keep"],
    ["trả về tổng − giữ nhiều nhất", "return total − largest keep"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, a = [...A].sort((x, y) => x - y), S = a.reduce((x, y) => x + y, 0), sm = n <= 9 && a[n - 1] <= 60, T = []; let kp = 0, bi = 0; a.forEach((v, i) => { const q = v * (n - i), up = q > kp; if (up) { kp = q; bi = i; } if (sm) T.push({ i, v, q, up, kp, bi }); }); const answer = S - kp, r0 = S - a[0] * n;
    push(0, ["Bớt đậu cho các túi bằng nhau", "Remove beans until bags are equal"], ["Chỉ được <b>bớt</b>. Túi nào còn đậu thì phải <b>bằng nhau</b>, túi rỗng thì không sao. Bớt ít nhất bao nhiêu hạt?", "Only <b>removing</b> is allowed. Bags that still hold beans must be <b>equal</b>, empty ones are fine. How few to remove?"], { un: true });
    push(0, [`Bớt ${num(answer)} hạt`, `Remove ${numE(answer)} bean${es(answer)}`], [`Mỗi túi còn lại giữ ${num(a[bi])} hạt.`, `Every bag that stays keeps ${numE(a[bi])}.`], { i: bi, ok: true });
    push(1, ["Hạ mọi túi bằng túi nhỏ nhất?", "Lower all to the smallest bag?"], r0 > answer ? [`Phải bớt <b>${num(r0)}</b> hạt, trong khi ${num(answer)} là đủ. Đổ bỏ vài túi nhỏ <b>lại rẻ hơn</b>.`, `That removes <b>${numE(r0)}</b>, but ${numE(answer)} will do. Emptying a few small bags <b>is cheaper</b>.`] : ["Lần này đúng, nhưng đổ bỏ túi nhỏ thường <b>rẻ hơn</b>.", "Right this time, but emptying small bags is often <b>cheaper</b>."], { i: 0, bad: r0 > answer });
    push(2, ["Bớt ít nhất = giữ nhiều nhất", "Removing least = keeping most"], ["Sắp xếp rồi chọn mức L. Túi thấp hơn L <b>đổ hết</b>, túi cao hơn <b>cắt xuống L</b>. Phần giữ là một hình chữ nhật.", "Sort, then pick a level L. Lower bags are <b>emptied</b>, higher ones are <b>cut to L</b>. What stays is a rectangle."], { lines: [0] });
    if (sm) T.forEach((t) => { push(2, [`Mức ${t.v}: giữ ${t.v} × ${n - t.i} = ${t.q}`, `Level ${t.v}: keep ${t.v} × ${n - t.i} = ${t.q}`], t.up ? [`Bớt ${S} − ${t.q} = ${S - t.q}. <b>Tốt nhất</b> tới giờ.`, `Remove ${S} − ${t.q} = ${S - t.q}. <b>Best</b> so far.`] : [`Không hơn ${t.kp}.`, `Not more than ${t.kp}.`], { i: t.i, kp: t.kp, up: t.up, lines: [1, 2, 3] }); }); else push(2, ["Thử mỗi túi làm mức", "Try every bag as the level"], ["Mỗi lần thử một phép nhân.", "One multiplication each."], { lines: [1, 2, 3] });
    push(2, ["Mức nằm giữa hai túi?", "A level between two bags?"], ["Không cần thử. Nâng lên bằng <b>túi kế tiếp</b> vẫn giữ các túi đó mà được nhiều hạt hơn.", "No need. Raising it to <b>the next bag</b> keeps the same bags with more beans."], { i: bi, ok: true, lines: [4] });
    end([`Bớt ít nhất <b>${num(answer)}</b> hạt.`, `At least <b>${numE(answer)}</b> bean${es(answer)}.`], ["Sắp xếp là chính: <b>O(n log n)</b>.", "Mostly sorting: <b>O(n log n)</b>."], ["Bỏ ít nhất? Hãy tìm cách <b>giữ nhiều nhất</b>.", "Remove the least? Look for <b>keeping the most</b>."], { i: bi, ok: true, lines: [4] });
    return { answer, steps, A: sm ? A : [], a: sm ? a : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, a, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều đậu để vẽ)", "(too many beans to draw)"]); else { const n = a.length, V = st.un ? A : a, mx = a[n - 1], cw = Math.min(46, (W - 24) / n), H = 170, u = H / mx, yb = y + 24 + H, X = (i) => W / 2 + (i - (n - 1) / 2) * cw, i0 = st.i, L = i0 != null ? a[i0] : null, bw = cw - 8; g.line("ax", X(0) - cw / 2, yb, X(n - 1) + cw / 2, yb, { c: "soft", w: 1.8 }); V.forEach((v, i) => { const k = L == null ? v : i >= i0 ? L : 0, c = L == null ? "g0" : st.bad ? "g1" : "g2"; if (k) g.box("k" + i, X(i), yb - (k * u) / 2, bw, k * u, { t: "", r: 3, c, fill: "solid" }); if (v > k) g.box("r" + i, X(i), yb - ((v + k) / 2) * u, bw, (v - k) * u, { t: (v - k) * u > 15 ? "−" + (v - k) : "", size: 13, bold: true, r: 3, c: "red", fill: "tint", dash: true }); g.text("t" + i, X(i), yb - v * u - 10, String(v), { size: 14, bold: true, c: "ink" }); }); if (L != null) g.line("lv", X(i0) - cw / 2, yb - L * u, X(n - 1) + cw / 2, yb - L * u, { c: st.bad ? "g1" : "g2", w: 3, layer: 2 }); y = yb + 12; if (st.kp != null) chips("best", [[`giữ nhiều nhất: ${st.kp}`, `most kept: ${st.kp}`]], () => "g2" + (st.up ? "!" : ""), { size: 14, h: 27 }); }
    if (st.done) ans([`bớt ${out} hạt`, `remove ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
