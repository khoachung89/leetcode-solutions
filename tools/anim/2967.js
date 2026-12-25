const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2967, Minimum Cost to Make Array Equalindromic. The total distance to y falls until the median and rises after it. So among palindromes only the nearest one on each side of the median can be best; try both. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays of numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[18, 25, 29, 31, 47]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[10, 12, 13, 14, 15]] },
    ex1: { name: ["Trung vị đã đối xứng", "The median is a palindrome"], input: [[22, 33, 22, 33, 22]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => r(9, 60))];
  },
  code: [
    ["xếp dãy tăng dần,     giữa = phần tử ở chính giữa", "sort the array,     mid = the element in the middle"],
    ["trái = số đối xứng gần nhất ≤ giữa", "left = nearest palindrome ≤ mid"],
    ["phải = số đối xứng gần nhất ≥ giữa", "right = nearest palindrome ≥ mid"],
    ["trả về min(tổng |x − trái|,   tổng |x − phải|)", "return min(sum of |x − left|,   sum of |x − right|)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [...A].sort((a, b) => a - b), n = S.length, md = S[Math.floor(n / 2)], pal = (v) => { const t = String(v); return t === [...t].reverse().join(""); }; let L = md, R = md; while (!pal(L)) L--; while (!pal(R)) R++; const f = (y) => S.reduce((t, x) => t + Math.abs(x - y), 0), fl = f(L), fr = f(R), answer = Math.min(fl, fr), best = fl <= fr ? L : R, lo = Math.min(S[0], L), hi = Math.max(S[n - 1], R), sm = hi - lo <= 90 && n <= 12, F = sm ? Array.from({ length: hi - lo + 1 }, (_, i) => f(lo + i)) : null, PL = []; if (sm) for (let v = lo; v <= hi; v++) if (pal(v)) PL.push(v);
    push(0, ["Đưa mọi số về một số đối xứng y", "Bring all numbers to one palindrome y"], ["Đổi x thành y tốn <b>|x − y|</b>. y phải đọc xuôi ngược như nhau. Rẻ nhất là bao nhiêu?", "Changing x to y costs <b>|x − y|</b>, and y must read the same both ways. What is the cheapest?"], {});
    push(0, [`Rẻ nhất là ${num(answer)}`, `The cheapest is ${numE(answer)}`], [`Chọn y = <b>${num(best)}</b>.`, `Choose y = <b>${numE(best)}</b>.`], { t: best, pl: true });
    push(1, ["Thử mọi số đối xứng?", "Try every palindrome?"], ["Có hơn <b>100.000</b> số đối xứng dưới một tỉ, mỗi số lại cộng cả dãy.", "There are over <b>100,000</b> palindromes below a billion, each needing a full sum."], { pl: true });
    push(2, ["Tổng khoảng cách có hình cái bát", "The total distance is bowl-shaped"], [`Thấp nhất ở số chính giữa: <b>${num(md)}</b>. Đi xa về phía nào cũng tốn thêm.`, `It is lowest at the middle number, <b>${numE(md)}</b>. Going away on either side costs more.`], { cv: true, md: true, lines: [0] });
    push(2, ["Chỉ hai số đối xứng đáng xét", "Only two palindromes matter"], [`Gần nhất bên trái: <b>${num(L)}</b>, gần nhất bên phải: <b>${num(R)}</b>. Xa hơn chỉ đắt hơn.`, `Nearest on the left: <b>${numE(L)}</b>, nearest on the right: <b>${numE(R)}</b>. Farther ones cost more.`], { cv: true, md: true, pl: true, two: true, lines: [1, 2] });
    push(2, [`y = ${num(L)}: tốn ${num(fl)}`, `y = ${numE(L)}: costs ${numE(fl)}`], sm ? [`${S.map((x) => Math.abs(x - L)).join(" + ")} = <b>${fl}</b>.`, `${S.map((x) => Math.abs(x - L)).join(" + ")} = <b>${fl}</b>.`] : ["Cộng mọi khoảng cách.", "Add all distances."], { cv: true, t: L, lines: [3] });
    if (L !== R) push(2, [`y = ${num(R)}: tốn ${num(fr)}`, `y = ${numE(R)}: costs ${numE(fr)}`], sm ? [`${S.map((x) => Math.abs(x - R)).join(" + ")} = <b>${fr}</b>.`, `${S.map((x) => Math.abs(x - R)).join(" + ")} = <b>${fr}</b>.`] : ["Cộng mọi khoảng cách.", "Add all distances."], { cv: true, t: R, lines: [3] });
    end([`Rẻ nhất: <b>${num(answer)}</b>, với y = ${num(best)}.`, `The cheapest: <b>${numE(answer)}</b>, with y = ${numE(best)}.`], ["Sắp xếp là tốn nhất: <b>O(n log n)</b>.", "Sorting dominates: <b>O(n log n)</b>."], ["Hàm hình <b>cái bát</b> và chỉ được chọn vài điểm: xét điểm gần đáy nhất mỗi bên.", "For a <b>bowl-shaped</b> cost with few allowed points, check the nearest on each side."], { cv: true, t: best, pl: true, lines: [3] });
    return { answer, steps, A, S, sm, F, PL, lo, hi, md, L, R, best, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, S, sm, F, PL, lo, hi, md, L, R, best, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) { note("b", ["(khoảng số quá rộng để vẽ)", "(range too wide to draw)"]); if (A.length <= 6) chips("a", A, () => "", { size: 14 }); chips("p", [[`giữa: ${md}`, `middle: ${md}`], [`trái: ${L}`, `left: ${L}`], [`phải: ${R}`, `right: ${R}`]], (_, i) => (i ? "g0" : "g1"), { size: 13 }); } else { cells("a", S, (v, i) => (st.md && i === Math.floor(S.length / 2) ? "g1!" : ""), { idx: false, max: 44, h: 32 }); const w = Math.min(520, W - 44), x0 = W / 2 - w / 2, X = (v) => x0 + (v - lo) / Math.max(1, hi - lo) * w, cnt = {}; let mh = 1; S.forEach((v) => { cnt[v] = (cnt[v] || 0) + 1; mh = Math.max(mh, cnt[v]); }); if (st.cv) { const mn = Math.min(...F), mx = Math.max(...F), H = 86, y1 = y + 20, Y = (c) => y1 + H - (mx === mn ? 0 : (c - mn) / (mx - mn) * H); for (let i = 0; i + 1 < F.length; i++) g.line("f" + i, X(lo + i), Y(F[i]), X(lo + i + 1), Y(F[i + 1]), { c: "g3", w: 2.4 }); const pt = (k, v, c) => g.box(k, X(v), Y(F[v - lo]), 11, 11, { t: "", r: 5.5, layer: 2, ...look(c) }); if (st.md) pt("pm", md, "g1#"); if (st.two) { if (L !== md) pt("p1", L, "g0#"); if (R !== md) pt("p2", R, "g0#"); } if (st.t != null) pt("pt", st.t, "g2#"); y = y1 + H + 12; note("fn", ["đường tím: tổng chi phí nếu chọn y", "purple line: total cost for each y"], { size: 12.5 }); } const base = y + mh * 14 + 6; S.forEach((v, i) => { const q = S.slice(0, i).filter((z) => z === v).length; g.box("d" + i, X(v), base - 9 - q * 13, 11, 11, { t: "", r: 5.5, layer: 2, ...look(st.md && v === md ? "g1#" : "ink#") }); }); g.line("ax", X(lo) - 8, base, X(hi) + 8, base, { c: "soft", w: 1.6 }); const show = new Set([lo, hi]); const lab = (v, c, b) => g.text("l" + v, X(v), base + 14, v, { size: 12.5, bold: b, c }); const marks = []; const add = (v, c, b) => { if (!marks.some((z) => Math.abs(X(z[0]) - X(v)) < 19)) marks.push([v, c, b]); }; if (st.t != null) add(st.t, "g2", true); if (st.md) add(md, "g1", true); if (st.two) { add(L, "g0", true); add(R, "g0", true); } if (st.pl) PL.forEach((v) => add(v, "g0", true)); [...show].forEach((v) => add(v, "soft", false)); marks.forEach(([v, c, b]) => lab(v, c, b)); if (st.pl) PL.forEach((v) => g.line("pk" + v, X(v), base - 5, X(v), base + 5, { c: "g0", w: 2.6 })); if (st.t != null) g.line("tk", X(st.t), base - 8, X(st.t), base + 7, { c: "g2", w: 4 }); y = base + 26; if (st.pl) note("pn", ["vạch xanh dương: các số đối xứng", "blue marks: palindromes"], { size: 12.5 }); }
    if (st.done) ans([`${out} (y = ${best})`, `${outE} (y = ${best})`]);
    g.text("floor", 0, y, "");
  },
};
