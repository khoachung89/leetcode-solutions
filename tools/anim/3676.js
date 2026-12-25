const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3676, Count Bowl Subarrays. Two bars form a bowl when they see each other over lower bars. A decreasing stack finds every such pair once: all bars popped by the new one, plus the taller bar left on top. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of distinct numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 2, 4, 1, 3, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 5, 3, 1, 4]] },
    ex1: { name: ["Tăng dần, không có bát", "Rising, no bowl"], input: [[1, 2, 3, 4, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(3, 8), S = new Set(); while (S.size < n) S.add(r(1, 12)); return [[...S]];
  },
  code: [
    ["ngăn xếp = rỗng,   đếm = 0", "stack = empty,   count = 0"],
    ["với mỗi vị trí r:", "for each place r:"],
    ["    khi đỉnh thấp hơn nums[r]:   lấy l = đỉnh ra,   nếu r − l ≥ 2:   đếm += 1", "    while the top is lower than nums[r]:   pop it as l,   if r − l ≥ 2:   count += 1"],
    ["    nếu còn đỉnh l   (cao hơn)   và r − l ≥ 2:   đếm += 1", "    if a top l remains   (taller)   and r − l ≥ 2:   count += 1"],
    ["    đẩy r vào ngăn xếp", "    push r"],
    ["return đếm", "return count"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = [], L = []; let c = 0, ex = null; const put = (x) => L.length < 40 && L.push({ ...x, c, S: S.slice(-9) }); for (let q = 0; q < n; q++) { let any = false; while (S.length && A[S.at(-1)] < A[q]) { const l = S.at(-1), ok = q - l >= 2; if (ok) { c++; if (!ex || q - l > ex[1] - ex[0]) ex = [l, q]; } any = true; put({ r: q, l, ok, pop: true }); S.pop(); } if (S.length) { const l = S.at(-1), ok = q - l >= 2; if (ok) { c++; if (!ex || q - l > ex[1] - ex[0]) ex = [l, q]; } put({ r: q, l, ok }); } S.push(q); if (!any && S.length === 1) put({ r: q, l: null }); } const answer = c;
    push(0, ["Cái bát: hai đầu cao hơn mọi thứ ở giữa", "A bowl: both ends above everything between"], ex ? [`Ví dụ từ ${ex[0]} đến ${ex[1]}: hai đầu ${num(A[ex[0]])} và ${num(A[ex[1]])}. Đoạn phải dài ít nhất 3.`, `For example ${ex[0]} to ${ex[1]}, with ends ${numE(A[ex[0]])} and ${numE(A[ex[1]])}. It needs at least 3 elements.`] : ["Đoạn phải dài ít nhất 3.", "It needs at least 3 elements."], { p: ex });
    push(0, [`Có ${num(answer)} cái bát`, `There ${answer === 1 ? "is 1 bowl" : `are ${numE(answer)} bowls`}`], ["Các số trong mảng <b>đôi một khác nhau</b>.", "All numbers in the array <b>are different</b>."], { p: ex });
    push(1, ["Thử mọi cặp hai đầu?", "Try every pair of ends?"], ["100.000 phần tử có <b>5 tỉ</b> cặp.", "100,000 elements make <b>5 billion</b> pairs."], {});
    push(1, ["Hình dung người đứng xếp hàng", "Picture people in a line"], ["Hai người tạo thành bát khi họ <b>nhìn thấy nhau</b> qua đầu những người thấp hơn ở giữa.", "Two people form a bowl when they <b>see each other</b> over the shorter ones between."], { p: ex });
    push(2, ["Ngăn xếp giảm dần", "A decreasing stack"], ["Giữ những người <b>chưa bị ai che khuất</b>, từ cao xuống thấp.", "Keep the people <b>not yet hidden</b>, from tall to short."], { S: [], c: 0, t: 0, lines: [0] });
    L.slice(0, 20).forEach((q) => push(2, q.l == null ? [`Vị trí ${q.r}: ngăn xếp trống`, `Place ${q.r}: the stack is empty`] : [`${num(A[q.l])} và ${num(A[q.r])} nhìn thấy nhau`, `${numE(A[q.l])} and ${numE(A[q.r])} see each other`], q.l == null ? [`Chỉ đẩy ${num(A[q.r])} vào.`, `Just push ${numE(A[q.r])}.`] : [`${q.ok ? "Có người ở giữa: <b>thêm một cái bát</b>" : "Đứng sát nhau nên <b>chưa phải bát</b>"}. ${q.pop ? `${num(A[q.l])} thấp hơn, bị che từ nay: <b>lấy ra</b>.` : `${num(A[q.l])} cao hơn, <b>chặn tầm nhìn</b> về phía trước.`}`, `${q.ok ? "Someone is between: <b>one more bowl</b>" : "They stand side by side, <b>not a bowl</b>"}. ${q.pop ? `${numE(A[q.l])} is lower and hidden from now on: <b>pop it</b>.` : `${numE(A[q.l])} is taller and <b>blocks the view</b> further left.`}`], { S: q.S, t: q.r + 1, r: q.r, p: q.l == null ? null : [q.l, q.r], ok: q.ok, pop: q.pop, c: num(q.c), lines: q.l == null ? [1, 4] : q.pop ? [1, 2] : [1, 3] }));
    end([`Có <b>${num(answer)}</b> cái bát.`, `<b>${numE(answer)}</b> bowl${es(answer)}.`], ["Mỗi vị trí vào và ra ngăn xếp <b>một lần</b>: thời gian tuyến tính.", "Each place enters and leaves the stack <b>once</b>: linear time."], ["Hỏi ai nhìn thấy ai? Dùng <b>ngăn xếp đơn điệu</b>.", "Who can see whom? Use a <b>monotonic stack</b>."], { p: ex, lines: [5] });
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
    const c = Math.min(48, (W - 8) / n), H = 104, mx = Math.max(...A), X = (i) => W / 2 + (i - (n - 1) / 2) * c, bs = y + H + 14, h = (v) => 8 + (H - 8) * v / mx, p = st.p, S = st.S ? new Set(st.S) : null;
    A.forEach((v, i) => { const e = p && p.includes(i), mid = p && i > p[0] && i < p[1]; g.box("b" + i, X(i), bs - h(v) / 2, c - 10, h(v), { r: 4, ...look(S && i >= st.t ? "-" : e ? (st.ok === false ? "g1!" : "g2!") : mid ? "soft" : S ? (S.has(i) || i === st.r ? "g0" : "") : "g0") }); g.text("v" + i, X(i), bs + 14, v, { size: 16, bold: true, c: "ink" }); });
    if (p) { const z = bs - Math.min(h(A[p[0]]), h(A[p[1]])) + 5; g.line("see", X(p[0]) + (c - 10) / 2, z, X(p[1]) - (c - 10) / 2, z, { c: st.ok === false ? "g1" : "g2", w: 2.5, dash: true, layer: 2 }); } y = bs + 26;
    note("n", p ? (st.ok === false ? ["cam: đứng sát nhau, chưa phải bát", "orange: side by side, not a bowl"] : ["xanh lá: hai đầu bát; nét đứt: tầm nhìn", "green: ends of the bowl; dashed: line of sight"]) : ["cột cao theo giá trị", "bar height = value"], { size: 13 });
    if (S) { note("sn", st.S.length ? ["ngăn xếp (đỉnh ở bên phải)", "stack (top on the right)"] : ["ngăn xếp rỗng", "the stack is empty"], { size: 13 }); if (st.S.length) chips("s", st.S.map((i) => A[i]), (v, i) => (p && st.S[i] === p[0] ? (st.pop ? "red~" : "g0!") : "g0"), { size: 15, min: 36, h: 28 }); chips("c", [[`đếm = ${st.c}`, `count = ${st.c}`]], () => "g2"); } if (st.done) ans([`${answer} cái bát`, `${answer} bowl${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
