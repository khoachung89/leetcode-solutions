const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3523, Make Array Non-decreasing. A number smaller than something before it can never stand alone, so it must be swallowed by the block on its left. Every record, a value at least as large as all before it, opens a block. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 5, 3, 1, 5, 7, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 2, 5, 3, 5]] },
    ex1: { name: ["Giảm dần", "Falling"], input: [[5, 4, 3, 2, 1]] },
    ex2: { name: ["Bằng nhau hết", "All equal"], input: [[2, 2, 2, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 9), () => r(1, 9))];
  },
  code: [
    ["số khối = 0,   lớn nhất = 0", "blocks = 0,   largest = 0"],
    ["với mỗi số x từ trái sang:", "for each number x from the left:"],
    ["    nếu x ≥ lớn nhất:   mở khối mới,   số khối += 1,   lớn nhất = x", "    if x ≥ largest:   open a new block,   blocks += 1,   largest = x"],
    ["    ngược lại:   x bị nuốt vào khối bên trái", "    otherwise:   x is swallowed by the block on its left"],
    ["đáp án = số khối", "answer = blocks"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let b = 0, B = [], T = []; const n = A.length, sm = n <= 12; A.forEach((x, i) => { const ok = x >= b, o = b; if (ok) { b = x; B.push({ s: i, v: x }); } if (i < 14) T.push({ ok, o, b, k: B.length }); }); const answer = B.length;
    push(0, ["Gộp các đoạn để mảng không giảm", "Merge pieces until the array never falls"], ["Gộp một đoạn liên tiếp thì còn lại <b>một số: số lớn nhất</b> của đoạn.", "A merged piece becomes <b>one number: its largest</b>."], {});
    push(0, [`Giữ được nhiều nhất ${num(answer)} số`, `At most ${numE(answer)} number${es(answer)} can remain`], ["Muốn <b>càng nhiều khối càng tốt</b>.", "We want <b>as many blocks as possible</b>."], { t: n, res: true });
    push(1, ["Gặp chỗ giảm nào gộp chỗ đó?", "Merge at every fall, one by one?"], ["Mỗi lần gộp lại quét lại từ đầu thì tốn <b>O(n²)</b>.", "Rescanning after every merge costs <b>O(n²)</b>."], {});
    push(1, ["Chỉ so với số ngay trước?", "Compare only with the number just before?"], ["Chưa đủ. Một số tăng so với số trước vẫn có thể <b>nhỏ hơn một số xa hơn bên trái</b>.", "Not enough. A number may rise from its neighbor yet be <b>below one farther left</b>."], {});
    push(2, ["Ai được đứng riêng?", "Who may stand alone?"], ["Số nhỏ hơn một số đứng trước nó <b>không thể</b> mở khối riêng, vì dãy sẽ giảm.", "A number below an earlier one <b>cannot</b> open its own block; the row would fall."], { t: 0, lines: [0] });
    if (sm) T.forEach((t, i) => push(2, t.ok ? [`${num(A[i])}: mở khối ${t.k}`, `${numE(A[i])}: opens block ${t.k}`] : [`${num(A[i])}: bị nuốt`, `${numE(A[i])}: swallowed`], t.ok ? (i ? [`${num(A[i])} ≥ ${num(t.o)}, không nhỏ hơn ai trước nó. Mức lớn nhất là <b>${num(t.b)}</b>.`, `${numE(A[i])} ≥ ${numE(t.o)}, not below anyone before it. The largest is now <b>${numE(t.b)}</b>.`] : ["Số đầu tiên luôn mở khối.", "The first number always opens a block."]) : [`${num(A[i])} < ${num(t.b)}, nên nhập vào khối bên trái. Khối đó vẫn là <b>${num(t.b)}</b>.`, `${numE(A[i])} < ${numE(t.b)}, so it joins the block on its left, still worth <b>${numE(t.b)}</b>.`], { t: i + 1, cur: i, lines: [1, t.ok ? 2 : 3] }));
    end([`Mảng cuối dài nhất: <b>${num(answer)}</b>.`, `The longest final array: <b>${numE(answer)}</b>.`], ["Một lượt duyệt: <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "One pass: <b>O(n)</b>, memory <b>O(1)</b>."], ["Gộp lấy <b>số lớn nhất</b>? Hãy nghĩ tới các kỷ lục từ trái sang.", "Merging keeps the <b>largest</b>? Think of records from the left."], { t: n, res: true, lines: [4] });
    return { answer, steps, A, B: B.slice(0, 13), sm };
  },

  draw(st, g, { A, B, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const n = A.length, t = st.t ?? -1, co = ["g0", "g1", "g3", "g4"], bl = A.map((_, i) => B.filter((q) => q.s <= i).length - 1), big = A.some((v) => v > 9999); y += 14; const P = bars("a", A, 130, (v, i) => (i < t ? co[bl[i] % 4] + (st.cur === i ? "!" : B[bl[i]].s === i ? "" : "-") : ""), { idx: false, max: 46, size: big ? 8 : undefined }); const seen = B.filter((q) => q.s < t); seen.forEach((q, j) => { const e = Math.min(t, j + 1 < B.length ? B[j + 1].s : n) - 1, yy = P.Y(q.v) - 5; g.line("m" + j, P.X(q.s) - P.c * .46, yy, P.X(e) + P.c * .46, yy, { c: co[j % 4], w: 4, layer: 2 }); }); y += 6; note("n", t >= 0 ? ["vạch ngang: giá trị của khối sau khi gộp", "bar on top: the block's value after merging"] : ["chiều cao là giá trị", "height is the value"], { size: 13 }); if (t > 0) chips("z", seen.map((q) => q.v), (_, j) => co[j % 4] + (st.res ? "!" : ""), { size: 16, min: 34 }); }
    if (st.done) ans([`${answer} số`, `${answer} number${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
