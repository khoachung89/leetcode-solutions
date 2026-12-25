const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2971, Find Polygon With the Largest Perimeter. Fix the longest side. Every shorter side only helps, so take them all; the shape closes when they add up to more than the longest. After sorting one running sum answers each case. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays of side lengths.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 30, 3, 6, 2, 12]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 12, 1, 2, 5, 50, 3]] },
    ex1: { name: ["Không khép được", "It never closes"], input: [[5, 5, 50]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 8), () => r(1, 5) === 1 ? r(10, 40) : r(1, 9))];
  },
  code: [
    ["xếp các cạnh tăng dần,     tổng = 0,     tốt = −1", "sort the sides,     sum = 0,     best = −1"],
    ["với mỗi cạnh x theo thứ tự          (x là cạnh dài nhất):", "for each side x in order          (x is the longest):"],
    ["    tổng > x và đã có ít nhất 2 cạnh trước nó:   tốt = tổng + x", "    sum > x and at least 2 sides came before:   best = sum + x"],
    ["    tổng += x", "    sum += x"],
    ["trả về tốt          (x hợp lệ cuối cùng cho chu vi lớn nhất)", "return best          (the last valid x gives the largest perimeter)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [...A].sort((a, b) => a - b), n = S.length, sm = n <= 9 && S[n - 1] < 1000, T = []; let p = 0, answer = -1, bi = -1; for (let i = 0; i < n; i++) { const x = S[i], ok = i >= 2 && p > x; if (ok) { answer = p + x; bi = i; } if (sm && i >= 2) T.push({ i, x, p, ok, m: answer }); p += x; }
    push(0, ["Ghép các cạnh thành một đa giác", "Join sides into a polygon"], ["Cần ít nhất 3 cạnh, cạnh dài nhất phải <b>ngắn hơn tổng</b> các cạnh còn lại. Muốn <b>chu vi lớn nhất</b>.", "Use at least 3 sides; the longest must be <b>shorter than the sum</b> of the others. Get the <b>largest perimeter</b>."], {});
    push(0, answer < 0 ? ["Không ghép được", "It cannot be done"] : [`Chu vi lớn nhất là ${num(answer)}`, `The largest perimeter is ${numE(answer)}`], answer < 0 ? ["Đáp án là <b>−1</b>.", "The answer is <b>−1</b>."] : [`Dùng <b>${num(bi + 1)}</b> cạnh ngắn nhất.`, `It uses the <b>${numE(bi + 1)}</b> shortest sides.`], { sr: true, bi });
    push(1, ["Thử mọi nhóm cạnh?", "Try every group of sides?"], [`Có <b>2 mũ ${num(n)}</b> nhóm.`, `There are <b>2 to the ${numE(n)}</b> groups.`], {});
    push(2, ["Cố định cạnh dài nhất", "Fix the longest side"], ["Thêm cạnh ngắn hơn <b>chỉ có lợi</b>: chu vi tăng mà lại dễ khép hơn. Vậy lấy hết.", "Adding a shorter side <b>only helps</b>: more perimeter and easier to close. So take them all."], { sr: true, lines: [0, 1] });
    T.forEach((t) => push(2, [`Cạnh dài nhất ${t.x}: ${t.ok ? "khép được" : "không khép"}`, `Longest side ${t.x}: ${t.ok ? "it closes" : "no"}`], t.ok ? [`${t.p} > ${t.x}: chu vi ${t.p} + ${t.x} = <b>${t.p + t.x}</b>.`, `${t.p} > ${t.x}: perimeter ${t.p} + ${t.x} = <b>${t.p + t.x}</b>.`] : [`Các cạnh kia cộng lại chỉ được <b>${t.p}</b>, không hơn ${t.x}.`, `The others add up to only <b>${t.p}</b>, not above ${t.x}.`], { sr: true, ...t, lines: t.ok ? [1, 2, 3] : [1, 3] })); if (!sm) push(2, ["Một tổng dồn chạy dọc dãy", "One running sum along the array"], ["So tổng các cạnh trước với cạnh hiện tại.", "Compare the sum before with the current side."], { lines: [1, 2, 3] });
    end(answer < 0 ? ["Không ghép được: <b>−1</b>.", "Impossible: <b>−1</b>."] : [`Chu vi lớn nhất: <b>${num(answer)}</b>.`, `The largest perimeter: <b>${numE(answer)}</b>.`], ["Sắp xếp rồi đi một lượt: <b>O(n log n)</b>.", "Sort, then one pass: <b>O(n log n)</b>."], ["Điều kiện chỉ dính tới <b>phần tử lớn nhất</b>? Cố định nó, lấy tham lam phần còn lại.", "The rule only concerns the <b>largest</b>? Fix it and be greedy with the rest."], { sr: true, bi, lines: [4] });
    return { answer, steps, A, S, sm, bi, answer, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, S, sm, bi, answer, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dãy quá lớn để vẽ)", "(array too large to draw)"]); else { cells("a", st.sr ? S : A, (_, i) => (!st.sr ? "" : st.i != null ? (i === st.i ? "g1!" : i < st.i ? "g0" : "-") : st.bi != null ? (st.bi < 0 ? "" : i === st.bi ? "g1!" : i < st.bi ? "g0" : "-") : ""), { idx: false, max: 48 }); const q = st.i != null ? st.i : st.bi != null && st.bi >= 0 ? st.bi : -1; if (q >= 0) { const L = S.slice(0, q), p = L.reduce((a, b) => a + b, 0), x = S[q], u = Math.min(460, W - 16) / Math.max(p, x), x0 = W / 2 - Math.min(460, W - 16) / 2; note("sn", ["các cạnh ngắn hơn, nối lại:", "the shorter sides, end to end:"], { size: 13 }); let at = x0; L.forEach((v, i) => { const w = v * u; g.box("s" + i, at + w / 2, y + 16, Math.max(2, w - 2), 28, { t: w > 16 ? v : "", size: w > 24 ? 14 : 12, bold: true, r: 3, ...look("g0") }); at += w; }); y += 36; note("xn", ["cạnh dài nhất:", "the longest side:"], { size: 13 }); g.box("x", x0 + x * u / 2, y + 16, x * u - 2, 28, { t: x, size: 14, bold: true, r: 3, ...look(p > x ? "g1" : "red!") }); y += 40; } if (st.m != null) chips("z", [[`chu vi tốt nhất: ${st.m < 0 ? "chưa có" : st.m}`, `best perimeter: ${st.m < 0 ? "none" : st.m}`]], () => "g2", { size: 13 }); }
    if (st.done) ans(answer < 0 ? "−1" : [`chu vi ${out}`, `perimeter ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
