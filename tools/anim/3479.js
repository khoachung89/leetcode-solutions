const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3479, Fruits Into Baskets III. Leftmost basket that is big enough, then remove it. A tree of maximums answers both: walk down, going left whenever the left side still has a large enough basket. Viewers play, pause, step or scrub, switch language, change speed and try random fruits and baskets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 7, 3, 5], [3, 5, 4, 7, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 2, 5], [3, 5, 4]] },
    ex1: { name: ["Ai cũng có giỏ", "Everyone placed"], input: [[3, 6, 1], [6, 4, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 8); return [arr(n, () => r(1, 9)), arr(n, () => r(1, 9))];
  },
  code: [
    ["dựng cây:   lá = sức chứa các giỏ,   mỗi nút = max của hai con", "build a tree:   leaves = basket sizes,   each node = max of its two children"],
    ["với mỗi loại trái cây f:", "for each fruit f:"],
    ["    nếu gốc < f:   không có giỏ nào đủ,   đếm += 1", "    if root < f:   no basket is big enough,   count += 1"],
    ["    ngược lại đi từ gốc xuống:   con trái ≥ f thì sang trái,   không thì sang phải", "    otherwise walk down:   left child ≥ f → go left,   else go right"],
    ["    giỏ tìm được = 0,   cập nhật max trên đường trở lên gốc", "    set that basket to 0,   refresh the maximums on the way back up"],
    ["trả về đếm", "return count"],
  ],

  record([F, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = B.length; let z = 1; while (z < n) z *= 2; const T = Array(2 * z).fill(0); B.forEach((v, i) => (T[z + i] = v)); for (let v = z - 1; v; v--) T[v] = Math.max(T[2 * v], T[2 * v + 1]); const T0 = [...T], sm = z <= 8, lg = [], own = Array(n).fill(-1); let answer = 0; F.forEach((f, q) => { const b4 = sm ? [...T] : null; if (T[1] < f) { answer++; if (sm) lg.push({ q, f, T: b4, fail: true, own: [...own], c: answer }); return; } const W = [1]; let v = 1; while (v < z) { v = T[2 * v] >= f ? 2 * v : 2 * v + 1; W.push(v); } const cap = T[v]; T[v] = 0; const lf = v; for (v >>= 1; v; v >>= 1) T[v] = Math.max(T[2 * v], T[2 * v + 1]); own[lf - z] = q; if (sm) lg.push({ q, f, T: b4, W, lf: lf - z, cap, own: [...own], T2: [...T], c: answer }); }); const nope = Array(n).fill(-1);
    push(0, ["Mỗi loại trái cây tìm một giỏ", "Each fruit looks for a basket"], ["Lấy giỏ trống <b>bên trái nhất</b> có sức chứa đủ. Mỗi giỏ chỉ dùng một lần.", "It takes the <b>leftmost</b> free basket that is big enough. Each basket is used once."], { own: nope, c: 0 });
    push(0, [`${num(answer)} loại không có giỏ`, `${numE(answer)} fruit${es(answer)} left without a basket`], ["Phải làm <b>đúng thứ tự</b>, không được chọn giỏ khéo hơn.", "Go <b>strictly in order</b>; no clever choosing."], { own: sm ? [...own] : null, q: 99, c: answer });
    push(1, ["Mỗi loại quét lại các giỏ?", "Rescan the baskets for each fruit?"], ["Với n = 100.000 là <b>10 tỉ</b> bước.", "For n = 100,000 that is <b>10 billion</b> steps."], { own: nope, c: 0 });
    push(1, ["Sắp xếp giỏ theo sức chứa?", "Sort the baskets by size?"], ["Không được: luật đòi giỏ <b>trái nhất</b>, không phải giỏ vừa nhất.", "No: the rule wants the <b>leftmost</b>, not the tightest fit."], { own: nope, c: 0 });
    push(2, ["Cây các số lớn nhất", "A tree of maximums"], ["Mỗi ô ở trên cho biết <b>giỏ lớn nhất</b> trong phần nằm dưới nó.", "Each box above tells the <b>largest basket</b> in the part below it."], { T: sm ? T0 : null, own: nope, c: 0, lines: [0] });
    lg.forEach((l, i) => { if (l.fail) push(2, [`Trái cây cỡ ${num(l.f)}: không có giỏ`, `Fruit of size ${numE(l.f)}: no basket`], [`Gốc chỉ là ${num(l.T[1])} < ${num(l.f)}. Biết ngay là <b>không giỏ nào đủ</b>.`, `The root is only ${numE(l.T[1])} < ${numE(l.f)}, so <b>no basket fits</b>.`], { T: l.T, own: l.own, q: l.q, bad: true, c: l.c, lines: [1, 2] }); else { push(2, [`Trái cây cỡ ${num(l.f)}: vào giỏ ${l.lf}`, `Fruit of size ${numE(l.f)}: basket ${l.lf}`], [`Đi xuống, <b>ưu tiên bên trái</b> nếu ở đó còn giỏ ≥ ${num(l.f)}. Tới giỏ ${num(l.cap)}.`, `Walk down, <b>left first</b> if a basket ≥ ${numE(l.f)} is there. Reach size ${numE(l.cap)}.`], { T: l.T, W: l.W, own: l.own, q: l.q, c: l.c, lines: [1, 3] }); if (!i) push(2, ["Giỏ đã dùng thành 0", "The used basket becomes 0"], ["Tính lại số lớn nhất <b>trên đường trở lên</b>. Các ô khác giữ nguyên.", "Recompute the maximums <b>on the way up</b>. Other boxes stay."], { T: l.T2, up: l.W, own: l.own, q: l.q, c: l.c, lines: [4] }); } });
    end([`Không có giỏ: <b>${num(answer)}</b> loại.`, `Without a basket: <b>${numE(answer)}</b>.`], ["Mỗi loại một lần xuống, một lần lên: <b>O(n log n)</b>.", "One walk down and one back up per fruit: <b>O(n log n)</b>."], ["Tìm <b>phần tử trái nhất ≥ f</b> trong mảng thay đổi? Dùng cây lưu max.", "Need the <b>leftmost element ≥ f</b> in a changing array? Use a max tree."], { T: sm ? [...T] : null, own: sm ? [...own] : null, q: 99, c: answer, lines: [5] });
    return { answer, steps, F, B, z, sm };
  },

  draw(st, g, { F, B, z, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều giỏ để vẽ)", "(too many baskets to draw)"]); else { const co = ["g0", "g1", "g2", "g3", "g4"], n = B.length, own = st.own; note("fn", ["trái cây:", "fruits:"], { size: 13 }); cells("f", F, (v, i) => (st.bad && i === st.q ? "red!" : i === st.q ? co[i % 5] + "!" : own.includes(i) ? co[i % 5] : st.q > i ? "red" : ""), { idx: false, max: 38, h: 32 });
    note("tn", ["cây max của các giỏ còn trống:", "max tree of the free baskets:"], { size: 13 }); const c = Math.min(38, (W - 6) / z), x0 = W / 2 - z * c / 2, lv = Math.log2(z), h = 30, wy = new Set(st.W || []), up = new Set(st.up || []); for (let d = 0; d <= lv; d++) { const k = 1 << d, w = z / k; for (let i = 0; i < k; i++) { const v = k + i, leaf = d === lv, em = leaf && i >= n; if (em) continue; g.box("t" + v, x0 + (i + .5) * w * c, y + 15 + d * h, w * c - 4, h - 4, { t: st.T ? st.T[v] : leaf ? B[i] : "", size: 15, bold: true, r: 6, ...look(st.bad && v === 1 ? "red!" : wy.has(v) ? "g1!" : up.has(v) ? "g3!" : !st.T && !leaf ? "-~" : st.T && !st.T[v] ? "-" : leaf ? "g0" : "") }); } } y += (lv + 1) * h + 4;
    note("bn", ["giỏ và cỡ trái cây bên trong:", "baskets and the fruit inside:"], { size: 13 }); B.forEach((v, i) => { const o = own[i], x = x0 + (i + .5) * c; g.box("b" + i, x, y + 16, c - 4, 32, { t: o >= 0 ? F[o] : "", size: 16, bold: true, r: 7, ...look(o >= 0 ? co[o % 5] + (o === st.q ? "!" : "") : "~") }); g.text("bi" + i, x, y + 42, i, { size: 12 }); }); y += 54; if (!st.done) chips("z", [[`không có giỏ: ${st.c}`, `without a basket: ${st.c}`]], () => (st.c ? "red" : "g4"), { size: 14 }); }
    if (st.done) ans([`${answer} loại`, `${answer} fruit${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
