const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2256, Minimum Average Difference. An average is a sum over a count. The counts are known, the left sum grows by one number each time, and the right sum is the total minus the left. Mind the last cut, where the right part is empty. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 2, 6, 1, 7, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 5, 3, 9, 5, 3]] },
    ex1: { name: ["Phần sau rỗng lại tốt nhất", "The empty right part wins"], input: [[4, 2, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(0, 9))];
  },
  code: [
    ["tổng = tổng cả mảng,     trái = 0", "total = sum of the array,     left = 0"],
    ["với mỗi vị trí i:", "for each position i:"],
    ["    trái += nums[i]", "    left += nums[i]"],
    ["    a = trái / (i + 1),     b = (tổng − trái) / (n − i − 1)          (làm tròn xuống;   phần sau rỗng thì b = 0)", "    a = left / (i + 1),     b = (total − left) / (n − i − 1)          (rounded down;   b = 0 if the right part is empty)"],
    ["    |a − b| nhỏ hơn hẳn kỷ lục:   nhớ i", "    |a − b| strictly smaller than the record:   remember i"],
    ["trả về vị trí đã nhớ", "return the remembered position"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, tot = A.reduce((a, b) => a + b, 0), T = [], df = [], sm = n <= 10 && Math.max(...A) < 1000; let l = 0, bs = Infinity, bi = 0; A.forEach((v, i) => { l += v; const a = Math.floor(l / (i + 1)), rc = n - i - 1, b = rc ? Math.floor((tot - l) / rc) : 0, d = Math.abs(a - b), up = d < bs; if (up) { bs = d; bi = i; } df.push(d); if (sm) T.push({ i, l, a, r: tot - l, rc, b, d, up, bs, bi }); }); const answer = bi, md = Math.floor((n - 1) / 2);
    push(0, ["Cắt sao cho hai trung bình gần nhau", "Cut so that the two averages are close"], ["Cắt sau vị trí i. So trung bình hai phần, đều <b>làm tròn xuống</b>. Tìm chỗ cắt chênh nhau ít nhất, hoà thì lấy chỗ sớm nhất.", "Cut after position i. Compare both averages, <b>rounded down</b>. Find the smallest gap, the earliest on a tie."], { k: 0 });
    push(0, [`Cắt sau vị trí ${num(answer)}`, `Cut after position ${numE(answer)}`], [`Hai trung bình chênh nhau <b>${num(bs)}</b>.`, `The averages differ by <b>${numE(bs)}</b>.`], { k: n, w: answer });
    push(1, ["Cắt ở giữa mảng?", "Cut in the middle?"], df[md] > bs ? [`Cắt sau vị trí ${num(md)} thì chênh <b>${num(df[md])}</b>, chưa phải ít nhất. Phải xem mọi chỗ cắt.`, `Cutting after ${numE(md)} gives a gap of <b>${numE(df[md])}</b>, not the smallest. Check every cut.`] : ["Lần này trùng, nhưng giá trị các số mới quyết định. Phải xem mọi chỗ cắt.", "It agrees here, but the values decide. Check every cut."], { k: 0 });
    push(2, ["Trung bình = tổng / số lượng", "Average = sum / count"], [`Số lượng biết ngay. Tổng phải = <b>${num(tot)} − tổng trái</b>. Mỗi chỗ cắt chỉ cộng thêm một số.`, `The counts are known. The right sum is <b>${numE(tot)} − the left sum</b>. Each cut adds just one number.`], { k: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Cắt sau vị trí ${t.i}: chênh ${t.d}`, `Cut after ${t.i}: gap ${t.d}`], [`Trái ${t.l} / ${t.i + 1} → <b>${t.a}</b>. ${t.rc ? `Phải ${t.r} / ${t.rc} → <b>${t.b}</b>.` : "Phần phải rỗng: <b>0</b>."} ${t.up ? "Kỷ lục mới." : t.d === t.bs ? "Hoà: giữ chỗ sớm hơn." : "Không hơn."}`, `Left ${t.l} / ${t.i + 1} → <b>${t.a}</b>. ${t.rc ? `Right ${t.r} / ${t.rc} → <b>${t.b}</b>.` : "The right part is empty: <b>0</b>."} ${t.up ? "A new record." : t.d === t.bs ? "A tie: keep the earlier." : "Not better."}`], { k: t.i + 1, i: t.i, w: t.bi, S: [t.a, t.b], up: t.up, lines: [1, 2, 3, 4] })); else push(2, ["Đi một lượt từ trái sang", "One pass from the left"], ["Mỗi chỗ cắt tính trong O(1).", "Each cut takes O(1)."], { lines: [1, 2, 3, 4] });
    end([`Cắt sau vị trí <b>${num(answer)}</b>.`, `Cut after position <b>${numE(answer)}</b>.`], ["Hai lượt duyệt: <b>O(n)</b>.", "Two passes: <b>O(n)</b>."], ["Cần trung bình nhiều đoạn? Chỉ cần <b>tổng dồn</b>.", "Averages of many ranges? <b>Running sums</b> are enough."], { k: n, w: answer, lines: [5] });
    return { answer, steps, A: sm ? A : [], df: sm ? df : [], sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, df, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const n = A.length, sw = 48, cw = Math.min(44, (W - sw - 8) / n), x0 = W / 2 - (sw + cw * n) / 2 + sw, X = (i) => x0 + (i + 0.5) * cw, yi = y + 8, yc = yi + 28, yd = yc + 42; g.text("l0", x0 - sw / 2, yi, ["vị trí", "index"], { size: 12, c: "soft" }); g.text("l1", x0 - sw / 2, yc, ["số", "number"], { size: 12, c: "soft" }); g.text("l2", x0 - sw / 2, yd, ["chênh", "gap"], { size: 12, c: "soft" }); A.forEach((v, i) => { const c = st.i == null ? "g0" : i <= st.i ? "g1" : "g3", on = i < st.k, w = st.w === i; g.text("i" + i, X(i), yi, String(i), { size: 12.5, c: w ? "g2" : "soft", bold: w }); g.box("a" + i, X(i), yc, cw - 8, 32, { t: String(v), size: v > 99 ? 12 : 16, bold: true, r: 6, c, fill: "tint" }); g.box("d" + i, X(i), yd, cw - 8, 26, { t: on ? String(df[i]) : "", size: v > 99 ? 12 : 15, bold: true, r: 5, c: on ? (w ? "g2" : "soft") : "line", fill: on ? (w ? "tint" : "pane") : "none", dash: !on, on: w || st.i === i }); }); if (st.i != null) { const x = X(st.i) + cw / 2; g.line("cut", x, yc - 21, x, yc + 21, { c: "red", w: 3.4 }); } y = yd + 22; if (st.S) chips("s", [[`trái: ${st.S[0]}`, `left: ${st.S[0]}`], [`phải: ${st.S[1]}`, `right: ${st.S[1]}`]], (_, i) => (i ? "g3" : "g1"), { size: 14, h: 28 }); }
    if (st.done) ans([`vị trí ${out}`, `position ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
