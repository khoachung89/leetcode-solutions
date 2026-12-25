const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1679, Max Number of K-Sum Pairs. The number x can only pair with k − x, so different pairs never compete. Pairing as soon as a partner is waiting is always safe. Viewers play, pause, step or scrub, switch language, change speed and try random arrays and k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 3, 4, 5, 6, 2], 8] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4], 5] },
    ex1: { name: ["Bạn ghép là chính nó", "The partner is the same value"], input: [[3, 1, 3, 4, 3], 6] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(1, 6)), r(2, 11)];
  },
  code: [
    ["đang chờ = { },     lần rút = 0", "waiting = { },     pulls = 0"],
    ["với mỗi số x:", "for each number x:"],
    ["    nếu k − x đang chờ:     ghép,     bớt một k − x,     lần rút + 1", "    if k − x is waiting:     pair,     one k − x fewer,     pulls + 1"],
    ["    ngược lại:     x vào chờ", "    else:     x starts waiting"],
    ["trả về lần rút", "return pulls"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, W0 = {}, T = [], P = []; let c = 0; A.forEach((x, i) => { const q = W0[k - x]; if (q && q.length) { const j = q.shift(); c++; P.push([j, i]); if (n <= 10) T.push({ i, j, x, c }); } else { (W0[x] = W0[x] || []).push(i); if (n <= 10) T.push({ i, j: -1, x, c }); } }); const answer = c, sm = n <= 10 && Math.max(...A) <= 999, nm = P.length, wt = (up) => { const u = new Set(P.filter((p) => p[1] <= up).flat()); return A.map((_, i) => i).filter((i) => i <= up && !u.has(i)); };
    push(0, [`Rút hai số có tổng ${num(k)}`, `Pull out two that sum to ${numE(k)}`], [`Mỗi lần lấy ra <b>hai số cộng lại bằng ${num(k)}</b>. Rút được nhiều nhất mấy lần?`, `Each time take out <b>two numbers that add up to ${numE(k)}</b>. How many times at most?`], { m: 0 });
    push(0, [`Nhiều nhất ${num(answer)} lần`, `At most ${numE(answer)} time${es(answer)}`], answer ? ["Các cặp được nối với nhau.", "The pairs are joined."] : [`Không cặp nào có tổng ${num(k)}.`, `No pair sums to ${numE(k)}.`], { m: nm });
    push(1, ["Lục cả mảng tìm bạn ghép?", "Scan the array for a partner?"], [`Mỗi số quét lại mảng: tới ${num((n * (n - 1)) / 2)} cặp phải thử. Và ghép vội có <b>làm lỡ</b> cách tốt hơn không?`, `Each number rescans the array: up to ${numE((n * (n - 1)) / 2)} pair${es((n * (n - 1)) / 2)}. And might pairing early <b>spoil</b> a better plan?`], { m: 0 });
    push(2, ["Mỗi số chỉ có một loại bạn", "Each number has one kind of partner"], [`Số x chỉ ghép được với <b>${num(k)} − x</b>. Các loại cặp không tranh nhau, nên <b>gặp bạn đang chờ là ghép ngay</b>.`, `x can only pair with <b>${numE(k)} − x</b>. Different kinds never compete, so <b>pair as soon as a partner is waiting</b>.`], { m: 0, w: [], lines: [0] });
    if (sm) T.forEach((t) => push(2, t.j >= 0 ? [`${t.x}: có ${k - t.x} đang chờ`, `${t.x}: ${k - t.x} is waiting`] : [`${t.x}: chưa có bạn, vào chờ`, `${t.x}: no partner, so wait`], t.j >= 0 ? [`${k - t.x} + ${t.x} = ${k}. Rút lần thứ <b>${t.c}</b>.`, `${k - t.x} + ${t.x} = ${k}. Pull number <b>${t.c}</b>.`] : [k - t.x > 0 ? `Cần ${k - t.x} mà không ai đang chờ.` : `Cần ${k - t.x} (số dương thì không có).`.replace("-", "−"), k - t.x > 0 ? `It needs ${k - t.x}, and none is waiting.` : `It needs ${k - t.x}, not a positive number.`.replace("-", "−")], { m: t.c, w: wt(t.i), i: t.i, j: t.j, lines: t.j >= 0 ? [1, 2] : [1, 3] })); else push(2, ["Một lượt, có bảng đếm", "One pass with a table of counts"], ["Tra xem bạn ghép có đang chờ không: tức thì.", "Checking whether a partner waits is instant."], { m: nm, lines: [1, 2, 3] });
    end([`Rút được <b>${num(answer)}</b> lần.`, `<b>${numE(answer)}</b> pull${es(answer)}.`], ["Mỗi số tra bảng một lần: <b>O(n)</b>.", "One lookup per number: <b>O(n)</b>."], ["Tìm hai số có tổng cho trước? Hỏi <b>phần còn thiếu đã từng gặp chưa</b>.", "Two numbers with a given sum? Ask <b>whether the missing part was seen already</b>."], { m: nm, lines: [4] });
    return { answer, steps, A: sm ? A : [], P: sm ? P : [], k, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, P, n, sm, answer, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { y += 60; const C = ["g0", "g2", "g3", "g4", "g1"], co = {}; P.slice(0, st.m).forEach((p, q) => { co[p[0]] = co[p[1]] = q; }); const c = cells("a", A, (v, i) => (i === st.i || i === st.j ? C[co[i] ?? 4] + "!" : co[i] != null ? C[co[i] % 5] : st.w && i <= (st.i ?? -1) ? "g1" : st.w ? "-" : ""), { idx: false, max: 44, h: 40, size: 18 }); P.slice(0, st.m).forEach((p, q) => g.line("p" + q, c.X(p[0]), c.y - 21, c.X(p[1]), c.y - 21, { c: C[q % 5], w: 2.4, bend: 14 + Math.min(40, (p[1] - p[0]) * 8) })); if (st.w) { y += 4; const L = st.w; if (L.length) { note("wl", ["Đang chờ:", "Waiting:"], { size: 14 }); chips("w", L.map((i) => String(A[i])), (v, q) => (L[q] === st.i ? "g1!" : "g1"), { size: 16, h: 30, min: 34 }); } else note("wl", ["Đang chờ: chưa có ai", "Waiting: nobody"], { size: 14 }); } }
    if (st.done) ans([`${out} lần`, `${outE} pull` + (answer === 1 ? "" : "s")]);
    g.text("floor", 0, y, "");
  },
};
