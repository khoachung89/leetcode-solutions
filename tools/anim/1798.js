const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1798, Maximum Number of Consecutive Values You Can Make. If every value below r can be made, one more coin c makes everything from c to c + r − 1 as well. Take coins from small to large and stop when c jumps past r. Viewers play, pause, step or scrub, switch language, change speed and try random coins.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 1, 11, 1, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 1, 4]] },
    ex1: { name: ["Thiếu ngay số 1", "Even 1 is missing"], input: [[2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(1, r(0, 2) ? 5 : 15))];
  },
  code: [
    ["sắp xếp đồng xu tăng dần,     r = 1          (tạo được mọi giá trị từ 0 tới r − 1)", "sort the coins,     r = 1          (every value from 0 to r − 1 can be made)"],
    ["với từng đồng c:", "for each coin c:"],
    ["    c > r:     dừng          (không cách nào tạo được r)", "    c > r:     stop          (nothing can make r)"],
    ["    r = r + c", "    r = r + c"],
    ["trả về r", "return r"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = A.slice().sort((a, b) => a - b), n = S.length, T = []; let v = 1; for (let i = 0; i < n; i++) { if (S[i] > v) { T.push({ i, c: S[i], v, stop: true }); break; } if (n <= 10) T.push({ i, c: S[i], v, w: v + S[i] }); v += S[i]; } const answer = v, last = T.length ? T[T.length - 1] : {}, L = last.stop ? last.c + Math.min(v, 6) : v + 1, sm = n <= 10 && L <= 46;
    push(0, ["Tạo được bao nhiêu số liên tiếp?", "How many values in a row?"], ["Mỗi đồng xu dùng nhiều nhất một lần. Tính từ <b>0</b> (không lấy đồng nào), tạo được bao nhiêu giá trị <b>liên tiếp không sót</b>?", "Each coin is used at most once. Starting from <b>0</b> (no coins), how many values can be made <b>without a gap</b>?"], { all: true });
    push(0, [`${num(answer)} giá trị: từ 0 tới ${num(answer - 1)}`, `${numE(answer)} value${es(answer)}: 0 to ${numE(answer - 1)}`], [`Số ${num(answer)} thì không tạo được.`, `The value ${numE(answer)} cannot be made.`], { all: true, r: answer });
    push(1, ["Liệt kê mọi tổng?", "List every sum?"], [`Có tới 2 mũ ${num(n)} cách chọn. Dùng bảng cái túi thì tổng có thể <b>hơn 1 tỉ</b>. Đều quá lớn.`, `There are 2 to the ${numE(n)} choices. A knapsack table may need sums <b>beyond 1 billion</b>. Both too big.`], { all: true });
    push(2, ["Có 0 tới r − 1, thêm đồng c", "Having 0 to r − 1, add a coin c"], ["Cộng c vào mọi giá trị cũ được đoạn <b>từ c tới c + r − 1</b>. Nếu <b>c ≤ r</b> thì hai đoạn nối liền thành 0 tới r + c − 1.", "Adding c to every old value gives <b>c to c + r − 1</b>. If <b>c ≤ r</b> the two join into 0 to r + c − 1."], { r: 1, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.stop ? [`Đồng ${t.c} > ${t.v}: hở, dừng`, `Coin ${t.c} > ${t.v}: a gap, stop`] : [`Đồng ${t.c} ≤ ${t.v}: tới ${t.w - 1}`, `Coin ${t.c} ≤ ${t.v}: up to ${t.w - 1}`], t.stop ? [`Đoạn mới bắt đầu từ ${t.c}, <b>số ${t.v} vẫn thiếu</b>. Các đồng sau còn lớn hơn.`, `The new stretch starts at ${t.c}, so <b>${t.v} is still missing</b>. Later coins are even larger.`] : [`Thêm được ${t.c} tới ${t.c + t.v - 1}. Gộp lại: <b>r = ${t.v} + ${t.c} = ${t.w}</b>.`, `This adds ${t.c} to ${t.c + t.v - 1}. Together: <b>r = ${t.v} + ${t.c} = ${t.w}</b>.`], { i: t.i, r: t.v, c: t.c, stop: t.stop, w: t.w, lines: t.stop ? [1, 2] : [1, 3] })); else push(2, ["Từ nhỏ tới lớn", "From small to large"], ["Mỗi đồng chỉ cần một phép so và một phép cộng.", "Each coin needs one comparison and one addition."], { lines: [1, 2, 3] });
    end([`Tạo được <b>${num(answer)}</b> giá trị liên tiếp.`, `<b>${numE(answer)}</b> value${es(answer)} in a row.`], ["Sắp xếp là phần tốn nhất: <b>O(n log n)</b>.", "Sorting dominates: <b>O(n log n)</b>."], ["Không cần biết từng tổng tạo ra sao, chỉ cần giữ <b>đoạn liền tới đâu</b>.", "No need to know how each sum is made, only <b>how far the stretch goes</b>."], { r: answer, lines: [4] });
    return { answer, steps, S: sm ? S : [], A: sm ? A : [], L, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { S, A, L, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều giá trị để vẽ)", "(too many values to draw)"]); else { cells("s", st.all ? A : S, (v, i) => (st.i === i ? (st.stop ? "red!" : "g1!") : st.i != null && i < st.i ? "g0" : st.i != null && i > st.i ? "-" : "g3"), { idx: false, max: 42, size: 17 }); const x0 = 14, k = (W - 28) / L, X = (v) => x0 + v * k, bar = (key, a, b, yy, c, t, on) => g.box(key, X((a + b) / 2), yy, (b - a) * k - 2, 26, { t: "", r: 5, c, fill: "tint", on }), rh = 46, lab = (key, a, b, yy, t, c) => { g.text(key, Math.max(x0 + 40, Math.min(W - x0 - 40, X((a + b) / 2))), yy, t, { size: 13, bold: true, c }); }; const y0 = y + 14; const rg = (a, b) => (b - a === 1 ? String(a) : `${a} … ${b - 1}`); if (st.r != null) { lab("l0", 0, st.r, y0, rg(0, st.r), "g0"); bar("b0", 0, st.r, y0 + 22, "g0"); } if (st.c != null) { const e = Math.min(L, st.c + st.r); g.box("b1", X((st.c + e) / 2), y0 + rh + 22, (e - st.c) * k - 2, 26, { t: "", r: 5, c: st.stop ? "red" : "g1", fill: "tint" }); lab("l1", st.c, e, y0 + rh, st.stop && st.c + st.r > L ? `${st.c} …` : rg(st.c, st.c + st.r), st.stop ? "red" : "g1"); } if (st.w) { bar("b2", 0, st.w, y0 + 2 * rh + 22, "g2", null, true); lab("l2", 0, st.w, y0 + 2 * rh, rg(0, st.w), "g2"); } if (st.stop) { g.box("gp", X((st.r + st.c) / 2), y0 + 22, (st.c - st.r) * k - 2, 26, { t: "", r: 5, c: "red", fill: "none", dash: true }); } const ya = y0 + 3 * rh; g.line("ax", X(0), ya, X(L), ya, { c: "soft", w: 1.6 }); const sp = Math.ceil(L / 14); for (let v = 0; v <= L; v += 1) { g.line("k" + v, X(v), ya - 4, X(v), ya, { c: "soft", w: 1 }); if (v < L && v % sp === 0) g.text("t" + v, X(v + 0.5), ya + 12, String(v), { size: 12, c: "soft" }); } y = ya + 30; }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
