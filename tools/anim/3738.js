const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3738, Longest Non-Decreasing Subarray After Replacing at Most One Element. Precompute the rising run that ends at each place and the one that starts there. Replacing an element can always extend one of its side runs by one, and joins both when its neighbours already fit. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 4, 1, 5, 8, 3, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 1, 2]] },
    ex1: { name: ["Giảm suốt", "Always falling"], input: [[5, 4, 3, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(1, 9))];
  },
  code: [
    ["trái[i] = độ dài đoạn không giảm kết thúc ở i", "left[i] = length of the non-decreasing run ending at i"],
    ["phải[i] = độ dài đoạn không giảm bắt đầu ở i", "right[i] = length of the non-decreasing run starting at i"],
    ["tốt nhất = max(trái)", "best = max(left)"],
    ["với mỗi vị trí i được thay:", "for each replaced place i:"],
    ["    tốt nhất = max(tốt nhất,  trái[i − 1] + 1,  phải[i + 1] + 1)", "    best = max(best,  left[i − 1] + 1,  right[i + 1] + 1)"],
    ["    nếu nums[i − 1] ≤ nums[i + 1]:   tốt nhất = max(tốt nhất,  trái[i − 1] + 1 + phải[i + 1])", "    if nums[i − 1] ≤ nums[i + 1]:   best = max(best,  left[i − 1] + 1 + right[i + 1])"],
    ["return tốt nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, P = Array(n).fill(1), S = Array(n).fill(1); for (let i = 1; i < n; i++) if (A[i - 1] <= A[i]) P[i] = P[i - 1] + 1; for (let i = n - 2; i >= 0; i--) if (A[i] <= A[i + 1]) S[i] = S[i + 1] + 1; const m0 = Math.max(...P), e0 = P.indexOf(m0); let b = m0, bs = { a: e0 - m0 + 1, z: e0, i: null }; const L = []; for (let i = 0; i < n; i++) { const l = i ? P[i - 1] : 0, q = i < n - 1 ? S[i + 1] : 0, j = i > 0 && i < n - 1 && A[i - 1] <= A[i + 1], c = j ? l + 1 + q : Math.max(l, q) + 1, a = j || l >= q ? i - l : i, z = j || q > l ? i + q : i, up = c > b, v = i ? (a < i ? A[i - 1] : A[i + 1]) : A[1]; if (up) { b = c; bs = { a, z, i, v }; } L.push({ i, l, q, j, c, a, z, up, b, v: v === undefined ? A[i] : v }); } const answer = b, m = (v) => num(v).replace("-", "−"), e = (v) => numE(v).replace("-", "−");
    push(0, ["Đoạn không giảm dài nhất", "The longest non-decreasing stretch"], ["Được <b>ghi đè một phần tử</b> bằng số bất kỳ trước khi tìm.", "You may <b>overwrite one element</b> with any number first."], {});
    push(0, [`Dài nhất: ${answer}`, `The longest: ${answer}`], bs.i === null ? [`Không cần thay, đoạn sẵn có dài <b>${answer}</b>.`, `No change needed: a run of <b>${answer}</b> is there already.`] : [`Thay ${m(A[bs.i])} ở vị trí ${bs.i} thành <b>${m(bs.v)}</b>.`, `Turn ${e(A[bs.i])} at place ${bs.i} into <b>${e(bs.v)}</b>.`], { sg: [bs.a, bs.z], rp: bs.i, v: bs.v });
    push(1, ["Thử mọi vị trí và mọi giá trị?", "Try every place and value?"], ["Giá trị trải từ −10⁹ đến 10⁹. Mỗi lần thử lại phải <b>quét cả mảng</b>.", "Values run from −10⁹ to 10⁹, and every try <b>rescans the array</b>."], {});
    push(1, ["Luôn nối được hai bên?", "Can both sides always be joined?"], ["Không. Chỉ khi số bên trái <b>≤</b> số bên phải mới có giá trị chen vừa giữa.", "No. Only when the left neighbour is <b>≤</b> the right one does some value fit between."], {});
    push(2, ["Đoạn kết thúc ở mỗi vị trí", "The run ending at each place"], ["Đi từ trái: không giảm thì <b>dài thêm 1</b>, giảm thì về 1.", "Going right: no drop means <b>one longer</b>, a drop resets to 1."], { l: true, lines: [0] });
    push(2, ["Đoạn bắt đầu ở mỗi vị trí", "The run starting at each place"], ["Đi từ phải, làm tương tự.", "Going left, the same way."], { l: true, r: true, lines: [1] });
    push(2, [`Chưa thay gì: ${m0}`, `Without a change: ${m0}`], ["Đó là số lớn nhất trong hàng trên.", "That is the largest in the upper row."], { l: true, r: true, sg: [e0 - m0 + 1, e0], b: m0, lines: [2] });
    L.slice(0, 11).forEach((q) => push(2, [`Thay vị trí ${q.i}`, `Replace place ${q.i}`], n === 1 ? ["Chỉ có một phần tử, vẫn là <b>1</b>.", "Just one element, still <b>1</b>."] : q.j ? [`${m(A[q.i - 1])} ≤ ${m(A[q.i + 1])}: nối cả hai, ${q.l} + 1 + ${q.q} = <b>${q.c}</b>${q.up ? ", tốt nhất tới giờ" : ""}.`, `${e(A[q.i - 1])} ≤ ${e(A[q.i + 1])}: join both, ${q.l} + 1 + ${q.q} = <b>${q.c}</b>${q.up ? ", the best so far" : ""}.`] : [`${q.i && q.i < n - 1 ? `${m(A[q.i - 1])} > ${m(A[q.i + 1])}: không nối được cả hai. ` : ""}Nối bên ${q.l >= q.q ? "trái" : "phải"}: ${Math.max(q.l, q.q)} + 1 = <b>${q.c}</b>${q.up ? ", tốt nhất tới giờ" : ""}.`, `${q.i && q.i < n - 1 ? `${e(A[q.i - 1])} > ${e(A[q.i + 1])}: cannot join both. ` : ""}Extend the ${q.l >= q.q ? "left" : "right"}: ${Math.max(q.l, q.q)} + 1 = <b>${q.c}</b>${q.up ? ", the best so far" : ""}.`], { l: true, r: true, sg: [q.a, q.z], rp: q.i, v: q.v, b: q.b, lines: q.j ? [3, 5] : [3, 4] }));
    end([`Dài nhất: <b>${answer}</b>.`, `The longest: <b>${answer}</b>.`], ["Ba lượt duyệt: <b>thời gian tuyến tính</b>.", "Three passes: <b>linear time</b>."], ["Sửa một chỗ? Tính sẵn <b>phần tốt nhất hai bên</b> rồi xét chỗ nối.", "One fix allowed? Precompute <b>the best on both sides</b>, then try each joint."], { sg: [bs.a, bs.z], rp: bs.i, v: bs.v, lines: [6] });
    return { answer, steps, A, P, S, n, lo: Math.min(...A), hi: Math.max(...A) };
  },

  draw(st, g, { A, P, S, n, lo, hi, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const M = (v) => String(v).replace("-", "−"), c = Math.min(46, (W - 66) / n), x0 = 58 + (W - 62 - c * n) / 2, X = (i) => x0 + (i + 0.5) * c, H = 84, bs = y + H + 6, hh = (v) => 10 + (H - 10) * (hi === lo ? 0.6 : (v - lo) / (hi - lo)), sg = st.sg;
    A.forEach((o, i) => { const rp = i === st.rp, v = rp ? st.v : o, inn = sg && i >= sg[0] && i <= sg[1], h = hh(v); g.box("b" + i, X(i), bs - h / 2, c - 8, h, { r: 4, ...look(rp ? "g1!" : inn ? "g2" : sg ? "-" : "g0") }); g.text("v" + i, X(i), bs + 14, M(v), { size: 16, bold: true, c: rp ? "g1" : "ink" }); g.text("i" + i, X(i), bs + 31, i, { size: 12.5 }); }); y = bs + 42;
    if (st.rp != null) note("rn", ["cam: số đã thay; xanh lá: đoạn không giảm", "orange: replaced; green: the run"], { size: 13 });
    [["l", P, ["trái", "left"], "g3", -1], ["r", S, ["phải", "right"], "g4", 1]].forEach(([k, R, t, l, d]) => { if (!st[k]) return; const yy = y + 15; g.text("h" + k, x0 - 24, yy, t, { size: 13 }); R.forEach((v, i) => g.box(k + i, X(i), yy, c - 7, 26, { t: v, size: 15, bold: true, r: 5, ...look(st.rp != null ? (i === st.rp + d ? l + "!" : "-") : l) })); y += 31; });
    if (st.b != null) chips("s", [[`tốt nhất = ${st.b}`, `best = ${st.b}`]], () => "g2"); if (st.done) ans([`độ dài ${answer}`, `length ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
