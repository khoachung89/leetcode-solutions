const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 554, Brick Wall. Do not count the bricks that are cut, count the rows that are not. A row is spared exactly when the line runs through one of its gaps, so find the place where the most gaps line up. Viewers play, pause, step or scrub, switch language, change speed and try random walls of up to six rows.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[3, 5], [2, 1, 3, 2], [4, 4], [3, 3, 2], [1, 2, 5]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2, 2, 1], [3, 1, 2], [1, 3, 2], [2, 4], [3, 1, 2], [1, 3, 1, 1]]] },
    ex1: { name: ["Không có khe nào", "No gap at all"], input: [[[1], [1], [1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = r(1, 9); return [arr(r(1, 6), () => { const o = []; let q = w; while (q) { const b = r(1, Math.min(q, 5)); o.push(b); q -= b; } return o; })];
  },
  code: [
    ["đếm = {} (vị trí khe → số hàng)", "count = {} (place of a gap → rows)"],
    ["với mỗi hàng gạch:", "for each row of bricks:"],
    ["    cộng dồn chiều dài,     bỏ viên cuối (đó là mép tường)", "    add up the widths,     without the last brick (that is the wall's edge)"],
    ["        đếm[vị trí] += 1", "        count[place] += 1"],
    ["trả về số hàng − số đếm lớn nhất", "return rows − largest count"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, C = new Map(), S = []; let best = 0, at = -1; const wd = G[0].reduce((a, b) => a + b, 0), sm = m <= 8 && wd <= 16; G.forEach((R, i) => { let p = 0; const q = []; for (let j = 0; j + 1 < R.length; j++) { p += R[j]; const c = (C.get(p) || 0) + 1; C.set(p, c); if (sm) q.push(p); if (c > best) { best = c; at = p; } } if (sm) S.push({ q, c: [...C.entries()], best }); }); const answer = m - best;
    push(0, ["Kẻ đường dọc cắt ít gạch nhất", "A vertical line cutting the fewest bricks"], ["Đường thẳng đi từ trên xuống dưới, <b>không được trùng hai mép tường</b>. Đi đúng vào khe giữa hai viên thì hàng đó không bị cắt.", "The line runs from top to bottom and <b>may not lie on the wall's two edges</b>. Where it runs through a gap between two bricks, that row is not cut."], { k: -1 });
    push(0, [`Ít nhất ${num(answer)} viên`, `At least ${numE(answer)} brick${es(answer)}`], best ? [`Kẻ ở vị trí ${num(at)}: đi qua khe của ${num(best)} hàng.`, `Draw it at ${numE(at)}: it uses the gaps of ${numE(best)} row${es(best)}.`] : ["Không hàng nào có khe, hàng nào cũng bị cắt.", "No row has a gap, so every row is cut."], { k: -1, at: best ? at : wd / 2, cut: 1 });
    push(1, ["Thử mọi vị trí rồi đếm viên bị cắt?", "Try every place and count the cuts?"], [`Tường ở đây rộng ${num(wd)}, nhưng đề cho rộng tới <b>hàng tỉ</b>. Mà chỗ không có khe nào thì cắt hết mọi hàng, chẳng cần thử.`, `This wall is ${numE(wd)} wide, but it may be <b>billions</b>. And a place without gaps cuts every row, so there is no point in trying it.`], { k: -1 });
    push(2, ["Đếm hàng không bị cắt", "Count the rows not cut"], ["Hỏi ngược lại: vị trí nào có <b>nhiều khe trùng nhau nhất</b>? Khe nằm ở tổng chiều dài các viên bên trái nó. Mép tường <b>không tính</b>.", "Ask the other way round: where do <b>the most gaps line up</b>? A gap lies at the total width of the bricks on its left. The wall's edge <b>does not count</b>."], { k: -1, lines: [0] });
    if (sm) S.forEach((t, i) => push(2, t.q.length ? [`Hàng ${i + 1}: khe ở ${t.q.join(", ")}`, `Row ${i + 1}: gap${es(t.q.length)} at ${t.q.join(", ")}`] : [`Hàng ${i + 1}: không có khe`, `Row ${i + 1}: no gap`], [t.q.length ? `Thêm 1 vào mỗi vị trí đó. Nhiều nhất tới giờ: <b>${t.best}</b>.` : "Chỉ một viên dài hết tường: chắc chắn bị cắt.", t.q.length ? `Add 1 at ${t.q.length === 1 ? "that place" : "each of them"}. The most so far: <b>${t.best}</b>.` : "One brick across the whole wall: surely cut."], { k: i, lines: t.q.length ? [1, 2, 3] : [1] })); else push(2, ["Đếm khe ở từng hàng", "Count gaps row by row"], [`${num(C.size)} vị trí khác nhau.`, `${numE(C.size)} different places.`], { k: -1, lines: [1, 2, 3] });
    push(2, best ? [`Vị trí ${num(at)} có ${num(best)} khe`, `Place ${numE(at)} has ${numE(best)} gap${es(best)}`] : ["Không có khe nào", "There are no gaps"], [`${num(m)} − ${num(best)} = <b>${num(answer)}</b> viên bị cắt.`, `${numE(m)} − ${numE(best)} = <b>${numE(answer)}</b> brick${es(answer)} cut.`], { k: m - 1, at: best ? at : wd / 2, cut: 1, lines: [4] });
    end([`Cắt ít nhất <b>${num(answer)}</b> viên.`, `At least <b>${numE(answer)}</b> brick${es(answer)} cut.`], ["Mỗi viên gạch xem một lần: <b>O(số viên)</b>.", "Every brick is seen once: <b>O(bricks)</b>."], ["Ít nhất cái này = tất cả trừ <b>nhiều nhất cái kia</b>: đếm bằng <b>bảng băm</b>.", "Fewest of one = all minus <b>most of the other</b>: count with a <b>hash table</b>."], { k: m - 1, at: best ? at : wd / 2, cut: 1 });
    return { answer, steps, G: sm ? G : [], S: sm ? S : [], wd, m, sm, best, as: num(answer), answer };
  },

  draw(st, g, { G, S, wd, m, sm, best, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(tường quá rộng để vẽ)", "(wall too wide to draw)"]); else { const u = Math.min(46, (W - 24) / wd), x0 = (W - wd * u) / 2, X = (v) => x0 + v * u, h = 32, t0 = y + 22, Y = (i) => t0 + i * h, t = S[st.k]; G.forEach((R, i) => { let p = 0; R.forEach((b, j) => { const a = p; p += b; const cut = st.cut && st.at > a && st.at < p; g.box("b" + i + "_" + j, X(a) + (b * u) / 2, Y(i), b * u - 3, h - 4, { t: String(b), size: 13.5, bold: true, r: 4, c: cut ? "red" : i === st.k && !st.cut ? "g1" : "g0", fill: "tint", on: cut, layer: 0 }); }); }); const cn = new Map(t ? t.c : []), yb = t0 + m * h + 6; if (st.k >= 0) { for (const [p, c] of cn) { const mx = c === t.best; g.box("c" + p, X(p), yb, Math.min(28, u - 3), 26, { t: String(c), size: 14, bold: true, r: 6, c: mx ? "g2" : "soft", fill: "tint", on: mx }); g.text("p" + p, X(p), yb + 24, String(p), { size: 12, c: "soft" }); } } if (st.at != null) { g.line("ln", X(st.at), t0 - h / 2 - 8, X(st.at), t0 + (m - 1) * h + h / 2 + 2, { c: "g2", w: 3.5, layer: 2 }); } y = yb + 38; note("lg", st.k >= 0 ? ["dưới tường: số khe ở mỗi vị trí", "below: number of gaps at each place"] : [" ", " "], { size: 12.5, c: "soft" }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
