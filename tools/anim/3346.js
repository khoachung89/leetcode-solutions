const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3346, Maximum Frequency of an Element After Performing Operations I. Fix the target value first. Numbers already there are free, numbers within k cost one operation each, and everything else is out of reach. Only targets from the array, or one crowded window, need checking. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 4, 4, 6, 7, 9, 9, 10], 2, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 11, 20, 20], 5, 1] },
    ex1: { name: ["Đích không có trong mảng", "A target not in the array"], input: [[1, 2, 6, 7], 3, 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => r(1, 12)), r(0, 3), r(1, 4)];
  },
  code: [
    ["sắp xếp mảng", "sort the array"],
    ["với mỗi giá trị v có trong mảng:", "for each value v in the array:"],
    ["    với tới = số phần tử trong [v − k,  v + k]", "    reach = how many lie in [v − k,  v + k]"],
    ["    tốt nhất = max(tốt nhất,   min(với tới,   số bản của v + số lượt))", "    best = max(best,   min(reach,   copies of v + operations))"],
    ["đích không có trong mảng:   tìm cửa sổ rộng 2k đông nhất", "target not in the array:   find the fullest window of width 2k"],
    ["    tốt nhất = max(tốt nhất,   min(đông nhất,   số lượt))", "    best = max(best,   min(fullest,   operations))"],
    ["trả về tốt nhất", "return best"],
  ],

  record([A0, k, op]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const A = [...A0].sort((a, b) => a - b), n = A.length, sm = A[n - 1] - A[0] <= 16 && n <= 10, T = [], C = new Map(); A.forEach((v) => C.set(v, (C.get(v) || 0) + 1)); const lb = (x) => { let a = 0, b = n; while (a < b) { const m = (a + b) >> 1; if (A[m] < x) a = m + 1; else b = m; } return a; }; let answer = 0, bt = null; for (const [v, f] of C) { const rc = lb(v + k + 1) - lb(v - k), g1 = Math.min(rc, f + op), w = g1 > answer; if (w) { answer = g1; bt = v; } if (sm) T.push({ v, f, rc, g1, w, b: answer }); }
    let l = 0, bw = 0, wl = 0; for (let i = 0; i < n; i++) { while (A[i] - A[l] > 2 * k) l++; if (i - l + 1 > bw) { bw = i - l + 1; wl = l; } } const c2 = Math.min(bw, op), mid = A[wl] + Math.floor((A[wl + bw - 1] - A[wl]) / 2), win2 = c2 > answer; if (win2) { answer = c2; bt = mid; }
    push(0, ["Một giá trị xuất hiện nhiều nhất mấy lần?", "How often can one value appear?"], [`Tối đa <b>${num(op)}</b> lượt, mỗi lượt đổi <b>một phần tử khác nhau</b> một lượng từ −${num(k)} tới ${num(k)}.`, `Up to <b>${numE(op)}</b> operation${es(op)}, each changing <b>a different element</b> by −${numE(k)} to ${numE(k)}.`], {});
    push(0, [`Nhiều nhất ${num(answer)} lần`, `At most ${numE(answer)} time${es(answer)}`], [`Chẳng hạn đưa về giá trị <b>${num(bt)}</b>.`, `For example, gather on the value <b>${numE(bt)}</b>.`], { v: bt, fin: true });
    push(1, ["Thử mọi cách cộng trừ?", "Try every way to add?"], ["Quá nhiều. Hãy <b>chọn đích trước</b>, rồi xem ai tới được.", "Far too many. <b>Choose the target first</b>, then see who can get there."], {});
    push(1, ["Thử mọi đích có thể?", "Try every possible target?"], ["Khoảng giá trị rất rộng, mỗi đích lại đếm cả mảng: quá chậm.", "The range is wide, and each target recounts the array: too slow."], {});
    push(2, ["Ba loại phần tử với đích x", "Three kinds of elements for a target x"], ["Đã bằng x: <b>miễn phí</b>. Cách không quá k: <b>một lượt</b>. Xa hơn: chịu.", "Already x: <b>free</b>. Within k: <b>one operation</b>. Farther: impossible."], { lines: [0] });
    T.forEach((t) => push(2, [`Đích ${num(t.v)}: ${num(t.g1)} lần`, `Target ${numE(t.v)}: ${numE(t.g1)} time${es(t.g1)}`], [`Với tới ${num(t.rc)}; có sẵn ${num(t.f)} + ${num(op)} lượt. Lấy số nhỏ hơn: <b>${num(t.g1)}</b>.`, `Reach ${numE(t.rc)}; ${numE(t.f)} there + ${numE(op)} operation${es(op)}. Take the smaller: <b>${numE(t.g1)}</b>.`], { v: t.v, w: t.w, bs: t.b, lines: [1, 2, 3] })); if (!sm) push(2, ["Mỗi đích hai lần tìm nhị phân", "Two binary searches per target"], ["Chỉ xét các giá trị có trong mảng.", "Only values in the array are tried."], { lines: [1, 2, 3] });
    push(2, ["Đích không có trong mảng", "A target not in the array"], [`Không ai miễn phí. Cửa sổ rộng ${num(2 * k)} đông nhất có ${num(bw)}, chỉ ${num(op)} lượt: <b>${num(c2)}</b>${win2 ? ", tốt hơn!" : ", không hơn."}`, `Nobody is free. The fullest window of width ${numE(2 * k)} has ${numE(bw)}, with ${numE(op)} operation${es(op)}: <b>${numE(c2)}</b>${win2 ? ", better!" : ", no better."}`], { win: [A[wl], A[wl] + 2 * k], bs: answer, w: win2, lines: [4, 5] });
    end([`Nhiều nhất <b>${num(answer)}</b> lần.`, `At most <b>${numE(answer)}</b> time${es(answer)}.`], ["Sắp xếp rồi tìm nhị phân: <b>O(n log n)</b>.", "Sort, then binary search: <b>O(n log n)</b>."], ["Muốn nhiều phần tử bằng nhau? <b>Cố định đích</b> rồi đếm người tới được.", "Want many elements equal? <b>Fix the target</b> and count who can reach it."], { v: bt, fin: true, lines: [6] });
    return { answer, steps, A, k, op, sm };
  },

  draw(st, g, { A, k, op, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(các giá trị quá xa nhau để vẽ)", "(values too far apart to draw)"]); else { const lo = A[0] - 1, hi = A.at(-1) + 1, u = Math.min(30, (W - 16) / (hi - lo + 1)), X = (v) => W / 2 + (v - (lo + hi) / 2) * u, rr = Math.min(20, u - 3), ct = new Map(), mx = Math.max(...A.map((v) => A.filter((z) => z === v).length)), base = y + 12 + mx * (rr + 3) + 6, s = st.win || (st.v != null ? [st.v - k, st.v + k] : null);
    if (s) { const a = Math.max(lo - .45, s[0] - .5), b = Math.min(hi + .45, s[1] + .5); g.box("w", (X(a) + X(b)) / 2, (base + y + 2) / 2, X(b) - X(a), base - y + 2, { t: "", r: 6, ...look("g4") }); } let left = op; const near = s ? A.map((v, i) => i).filter((i) => A[i] >= s[0] && A[i] <= s[1]) : [], chg = new Set(near.filter((i) => A[i] !== st.v).slice(0, op));
    A.forEach((v, i) => { const h = ct.get(v) || 0; ct.set(v, h + 1); g.box("p" + i, X(v), base - 4 - rr / 2 - h * (rr + 3), rr, rr, { t: "", r: rr / 2, ...look(!s ? "g0#" : v === st.v ? "g2#" : chg.has(i) ? "g1#" : "soft-") }); }); g.line("ax", X(lo) - u / 2, base + 2, X(hi) + u / 2, base + 2, { c: "soft", w: 1.5 }); for (let v = lo + 1; v < hi; v++) g.text("t" + v, X(v), base + 14, v, { size: 12.5, bold: v === st.v, c: v === st.v ? "g2" : "soft" }); y = base + 28;
    note("n", s ? ["xanh lá: có sẵn; cam: tốn một lượt", "green: already there; orange: one operation"] : ["mỗi chấm là một phần tử", "each dot is one element"], { size: 13 }); if (st.bs != null) chips("z", [[`tốt nhất: ${st.bs}`, `best: ${st.bs}`]], () => (st.w ? "g2#" : "g2")); }
    if (st.done) ans([`${answer} lần`, `${answer} time${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
