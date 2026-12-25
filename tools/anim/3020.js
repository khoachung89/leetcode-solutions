const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3020, Find the Maximum Number of Elements in Subset. The first value decides the whole hill: every level below the top needs two copies, the top needs one, and each level is the square of the last. Squares grow so fast that climbing takes only a few steps. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays of small numbers and their squares.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 4, 3, 2, 4, 16, 3, 9, 1, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 4, 1, 2, 2]] },
    ex1: { name: ["Toàn số 1", "Nothing but ones"], input: [[1, 1, 1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const o = [], p = [1, 2, 3, 2, 4, 9, 4, 16, 2]; for (let i = r(4, 10); i > 0; i--) o.push(p[r(0, 8)]); return [o];
  },
  code: [
    ["đếm mỗi giá trị", "count each value"],
    ["số 1:   dùng số lượng lẻ lớn nhất          (vì 1² = 1)", "ones:   use the largest odd number of them          (since 1² = 1)"],
    ["với mỗi giá trị x khác 1:", "for each other value x:"],
    ["    chừng nào x có ít nhất 2 bản:   dài += 2,   x = x²", "    while x has at least 2 copies:   length += 2,   x = x²"],
    ["    x có 1 bản:   dài += 1          (x làm đỉnh)", "    x has 1 copy:   length += 1          (x is the top)"],
    ["    không có x:   dài −= 1          (bậc ngay dưới làm đỉnh)", "    no x:   length −= 1          (the level below becomes the top)"],
    ["trả về độ dài lớn nhất", "return the largest length"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const C = new Map(); for (const v of A) C.set(v, (C.get(v) || 0) + 1); const K = [...C.keys()].sort((a, b) => a - b), sm = A.length <= 14 && K.length <= 9 && K.every((v) => v < 100000), T = []; let answer = 0, BH = []; const o1 = C.get(1) || 0; if (o1) { const l = o1 % 2 ? o1 : o1 - 1; answer = l; BH = Array(Math.min(12, (l + 1) / 2)).fill(1); if (sm) T.push({ x: 1, H: BH, one: true, l, m: answer }); } for (const s of K) { if (s === 1) continue; let l = 0, x = s; const H = []; while ((C.get(x) || 0) >= 2) { H.push(x); l += 2; x *= x; } const c = C.get(x) || 0; if (c) { H.push(x); l++; } else l--; if (l > answer) { answer = l; BH = H; } if (sm) T.push({ x: s, H, l, m: answer, top: x, has: c }); }
    const hill = (H) => [...H, ...H.slice(0, -1).reverse()].join(", ");
    push(0, ["Xếp thành ngọn đồi đối xứng", "Build a symmetric hill"], ["Dạng <b>x, x², x⁴, ..., đỉnh, ..., x⁴, x², x</b>. Dùng được nhiều số nhất là mấy?", "Shaped <b>x, x², x⁴, ..., top, ..., x⁴, x², x</b>. How many numbers can it use?"], {});
    push(0, [`Nhiều nhất ${num(answer)} số`, `At most ${numE(answer)} number${es(answer)}`], [`Đồi: <b>${answer > 12 ? BH[0] + ", ..." : hill(BH)}</b>.`, `The hill: <b>${answer > 12 ? BH[0] + ", ..." : hill(BH)}</b>.`], { H: BH, best: true });
    push(1, ["Thử mọi tập con?", "Try every subset?"], ["Quá nhiều. Nhưng chọn xong <b>chân đồi x</b> thì cả ngọn đồi <b>đã định sẵn</b>.", "Far too many. But once the <b>foot x</b> is chosen, the whole hill <b>is fixed</b>."], {});
    push(2, ["Mỗi bậc cần hai bản, đỉnh cần một", "Two copies per level, one on top"], ["Bình phương lớn rất nhanh: từ 2 chỉ leo được <b>5 bậc</b> là vượt một tỉ.", "Squares grow fast: from 2 only <b>5 levels</b> fit under a billion."], { CC: true, lines: [0] });
    T.forEach((t) => push(2, t.one ? [`Số 1: có ${o1} bản`, `Ones: ${o1} cop${o1 === 1 ? "y" : "ies"}`] : [`Chân đồi ${t.x}: dài ${t.l}`, `Foot ${t.x}: length ${t.l}`], t.one ? [`1² = 1, leo mãi. Chỉ cần <b>số lượng lẻ</b>: ${t.l}.`, `1² = 1 climbs forever. The count just has to be <b>odd</b>: ${t.l}.`] : t.has ? [`${t.H.length > 1 ? "Leo được. " : ""}<b>${t.top}</b> chỉ có 1 bản nên làm đỉnh.`, `${t.H.length > 1 ? "It climbs. " : ""}<b>${t.top}</b> has 1 copy, so it is the top.`] : [`Không có <b>${t.top}</b>, nên ${t.H.at(-1)} làm đỉnh, dư một bản.`, `There is no <b>${t.top}</b>, so ${t.H.at(-1)} is the top and one copy is spare.`], { ...t, CC: true, lines: t.one ? [1] : t.has ? [2, 3, 4] : [2, 3, 5] })); if (!sm) push(2, ["Thử từng giá trị làm chân", "Try each value as the foot"], ["Mỗi lần leo vài bậc là hết.", "Each climb ends after a few levels."], { lines: [1, 2, 3, 4, 5] });
    end([`Dài nhất: <b>${num(answer)}</b> số.`, `The longest: <b>${numE(answer)}</b> number${es(answer)}.`], ["Mỗi chân leo nhiều nhất khoảng 5 bậc: gần như <b>O(n)</b>.", "Each foot climbs about 5 levels at most: nearly <b>O(n)</b>."], ["Thứ lớn <b>rất nhanh</b> thì cứ mô phỏng: chỉ vài bước. Coi chừng số 1.", "What grows <b>very fast</b> can simply be simulated. Beware of 1."], { H: BH, best: true, lines: [6] });
    return { answer, steps, A, sm, K, CN: K.map((v) => C.get(v)), out: num(answer), outE: numE(answer), one: answer === 1, big: answer > 11 };
  },

  draw(st, g, { A, sm, K, CN, out, outE, one, big }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dãy quá lớn để vẽ)", "(array too large to draw)"]); else { const H = st.H, on = st.x != null; cells("a", A, (v) => (H ? (H.includes(v) ? (st.best ? "g2" : "g1") : "-") : ""), { max: 40, idx: false }); if (st.CC) { note("cn", ["số bản của mỗi giá trị:", "copies of each value:"], { size: 13 }); chips("c", K.map((v, i) => `${v}: ${CN[i]}`), (_, i) => (on ? (K[i] === st.x ? "g1!" : H.includes(K[i]) ? "g1" : "-") : "g0"), { size: 14, min: 42 }); } if (H && H.length && !big) { const L = H.length, s = [...H, ...H.slice(0, -1).reverse()], c = Math.min(56, (W - 14) / s.length), top = y + 6; s.forEach((v, i) => { const lv = Math.min(i, s.length - 1 - i), h = 26 + (st.one || H[0] === 1 ? 0 : lv * 22); g.box("h" + i, W / 2 + (i - (s.length - 1) / 2) * c, top + 26 + (H[0] === 1 ? 0 : (L - 1) * 22) - h / 2, c - 5, h, { t: v, size: 15, bold: true, r: 5, ...look((st.best ? "g2" : "g1") + (lv === L - 1 ? "!" : "")) }); }); y = top + 26 + (H[0] === 1 ? 0 : (L - 1) * 22) + 8; } if (st.m != null) chips("z", [[`dài nhất: ${st.m}`, `longest: ${st.m}`]], () => "g4", { size: 13 }); }
    if (st.done) ans([`${out} số`, `${outE} ${one ? "number" : "numbers"}`]);
    g.text("floor", 0, y, "");
  },
};
