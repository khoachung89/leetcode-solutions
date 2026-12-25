const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3741, Minimum Distance Between Three Equal Elements II. The three distances always add up to twice the outer span, whatever the middle does. So for each place only the second-to-last earlier copy of its value matters: remember two places per value. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 4, 1, 2, 4, 2, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 2, 3, 2, 1, 2]] },
    ex1: { name: ["Không số nào có đủ ba bản", "No value appears three times"], input: [[5, 5, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 9), m = Math.min(n, r(2, 3)); return [arr(n, () => r(1, m))];
  },
  code: [
    ["gần = bảng băm rỗng   (giá trị → hai vị trí gần nhất)", "last = empty hash map   (value → two latest places)"],
    ["tốt nhất = ∞", "best = ∞"],
    ["với mỗi vị trí k,  x = nums[k]:", "for each place k,  x = nums[k]:"],
    ["    nếu x đã có hai vị trí i < j:   tốt nhất = min(tốt nhất, 2 · (k − i))", "    if x already has two places i < j:   best = min(best, 2 · (k − i))"],
    ["    gần[x] = (vị trí gần nhất cũ, k)", "    last[x] = (previous latest place, k)"],
    ["return tốt nhất,  hoặc −1", "return best,  or −1"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, M = new Map(), L = []; let b = Infinity, bt = null; for (let k = 0; k < n; k++) { const p = M.get(A[k]) || []; let tr = null, up = false; if (p.length === 2) { tr = [p[0], p[1], k]; const d = 2 * (k - p[0]); if (d < b) { b = d; bt = tr; up = true; } } M.set(A[k], [...p, k].slice(-2)); L.length < 20 && L.push({ k, p, tr, up, b, m: [...M].map(([v, q]) => [v, q]) }); } const answer = b === Infinity ? -1 : b, sm = (t) => `${t[1] - t[0]} + ${t[2] - t[1]} + ${t[2] - t[0]} = <b>${2 * (t[2] - t[0])}</b>`;
    push(0, ["Ba bản của cùng một số", "Three copies of one value"], ["Chọn ba vị trí có giá trị bằng nhau, cộng <b>khoảng cách của cả ba cặp</b>. Tìm tổng nhỏ nhất.", "Pick three places with equal values and add <b>the distances of all three pairs</b>. Find the smallest sum."], { tr: bt });
    push(0, answer < 0 ? ["Không có bộ ba: −1", "No triple: −1"] : [`Nhỏ nhất: ${num(answer)}`, `The smallest: ${numE(answer)}`], answer < 0 ? ["Không giá trị nào xuất hiện đủ ba lần.", "No value appears three times."] : [`Vị trí ${bt.join(", ")}: ${sm(bt)}.`, `Places ${bt.join(", ")}: ${sm(bt)}.`], { tr: bt });
    push(1, ["Thử mọi bộ ba?", "Try every triple?"], ["100.000 vị trí có hơn <b>166 nghìn tỉ</b> bộ ba.", "100,000 places make over <b>166 trillion</b> triples."], {});
    push(1, ["Phải chọn khéo vị trí giữa?", "Must the middle place be chosen well?"], ["Không. Hai cạnh nhỏ cộng lại <b>đúng bằng</b> cạnh lớn, nên tổng luôn là <b>2 · (phải − trái)</b>.", "No. The two short spans add up to <b>exactly</b> the long one: the sum is always <b>2 · (right − left)</b>."], { tr: bt });
    push(2, ["Đứng ở đầu phải k", "Stand at the right end k"], ["Đầu trái gần nhất mà vẫn chừa chỗ cho vị trí giữa là <b>bản gần thứ hai</b> phía trước. Nên chỉ nhớ hai vị trí.", "The nearest left end that leaves room for a middle is the <b>second latest</b> earlier copy. So keep two places."], { m: [], t: 0, lines: [0, 1] });
    L.slice(0, 14).forEach((q) => { const x = num(A[q.k]), xe = numE(A[q.k]); push(2, q.tr ? [`Số ${x}: đã có vị trí ${q.p.join(" và ")}`, `Value ${xe}: places ${q.p.join(" and ")} known`] : [`Số ${x}: mới có ${q.p.length} vị trí trước`, `Value ${xe}: ${q.p.length} earlier place${es(q.p.length)}`], q.tr ? [`2 · (${q.k} − ${q.tr[0]}) = <b>${2 * (q.k - q.tr[0])}</b>${q.up ? ", tốt nhất tới giờ" : `, không hơn ${q.b}`}. Bỏ ${q.p[0]}, thêm ${q.k}.`, `2 · (${q.k} − ${q.tr[0]}) = <b>${2 * (q.k - q.tr[0])}</b>${q.up ? ", the best so far" : `, no better than ${q.b}`}. Drop ${q.p[0]}, add ${q.k}.`] : [`Chưa đủ ba bản. <b>Nhớ vị trí ${q.k}</b>.`, `Not three copies yet. <b>Remember place ${q.k}</b>.`], { t: q.k, at: q.k, tr: q.tr, m: q.m, b: q.b === Infinity ? "∞" : q.b, lines: q.tr ? [2, 3, 4] : [2, 4] }); });
    end(answer < 0 ? ["Không có bộ ba: <b>−1</b>.", "No triple: <b>−1</b>."] : [`Tổng nhỏ nhất: <b>${num(answer)}</b>.`, `The smallest sum: <b>${numE(answer)}</b>.`], ["Một lượt duyệt, nhớ <b>hai vị trí</b> cho mỗi giá trị.", "One pass, remembering <b>two places</b> per value."], ["Công thức nhiều phần? <b>Rút gọn</b> trước, có khi một biến biến mất.", "A formula of many parts? <b>Simplify</b> it first; a variable may vanish."], { tr: bt, lines: [5] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(48, (W - 8) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, t = st.tr, y0 = y + 42;
    if (t) { g.line("a0", X(t[0]), y0 - 19, X(t[1]), y0 - 19, { c: "g0", w: 2, bend: 9 }); g.line("a1", X(t[1]), y0 - 19, X(t[2]), y0 - 19, { c: "g1", w: 2, bend: 9 }); g.line("a2", X(t[0]), y0 - 19, X(t[2]), y0 - 19, { c: "g2", w: 2.5, bend: 24 }); }
    A.forEach((v, i) => { g.box("a_" + i, X(i), y0, c - 5, 36, { t: v, size: Math.min(17, (c - 9) / String(v).length * 1.75), bold: true, r: 6, ...look(t && t.includes(i) ? "g2!" : i === st.at ? "g1!" : st.m ? (i < st.t ? "g0" : "-") : "") }); g.text("i" + i, X(i), y0 + 28, i, { size: 12.5 }); }); y = y0 + 42;
    if (st.m) { note("mn", st.m.length ? ["giá trị: hai vị trí gần nhất", "value: its two latest places"] : ["bảng đang rỗng", "the map is empty"], { size: 13 }); if (st.m.length) chips("m", st.m.map(([v, p]) => `${v}: ${p.join(", ")}`), (v, i) => (st.m[i][0] === A[st.at] ? "g1!" : "g0"), { size: 14, min: 62 }); } if (st.b != null) chips("s", [[`tốt nhất = ${st.b}`, `best = ${st.b}`]], () => "g2");
    if (st.done) { const s = String(answer).replace("-", "−"); ans([`đáp án ${s}`, `answer ${s}`]); }
    g.text("floor", 0, y, "");
  },
};
