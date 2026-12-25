const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1011, Capacity To Ship Packages Within D Days. A bigger ship never needs more days. So guess a capacity, load the ship day by day, and halve the range of guesses until one is left. Viewers play, pause, step or scrub, switch language, change speed and try random short lists of packages.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 5, 1, 3, 6, 2], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 2, 2, 4, 1, 4], 3] },
    ex1: { name: ["Một ngày duy nhất", "One single day"], input: [[1, 2, 3, 4], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 8); return [arr(n, () => r(1, 9)), r(1, n)];
  },
  code: [
    ["thấp = kiện nặng nhất,     cao = tổng khối lượng", "low = heaviest package,     high = total weight"],
    ["trong khi thấp < cao:", "while low < high:"],
    ["    giữa = (thấp + cao) / 2 (bỏ lẻ)", "    mid = (low + high) / 2 (rounded down)"],
    ["    chất hàng theo thứ tự với sức chở giữa,     quá tải thì sang ngày mới", "    load in order with capacity mid,     start a new day when it would overflow"],
    ["    đủ ngày: cao = giữa", "    days suffice: high = mid"],
    ["    không đủ: thấp = giữa + 1", "    not enough: low = mid + 1"],
    ["trả về thấp", "return low"],
  ],

  record([A, D]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, tot = A.reduce((a, b) => a + b, 0), mxw = Math.max(...A), pl = (c) => { const r = [[]]; let l = 0; A.forEach((w, i) => { if (l + w > c) { r.push([]); l = 0; } l += w; r.at(-1).push(i); }); return r; }; let lo = mxw, hi = tot; const S = []; while (lo < hi) { const m = (lo + hi) >> 1, r = pl(m), ok = r.length <= D; S.push({ lo, hi, m, ok, d: r.length }); if (ok) hi = m; else lo = m + 1; } const answer = lo, av = Math.max(mxw, Math.ceil(tot / D)), ra = pl(av).length, sm = n <= 9 && tot < 1000, mc = Math.max(...S.map((s) => s.m), av, answer);
    push(0, [`Chở hết trong ${num(D)} ngày với tàu nhỏ nhất`, `Ship everything in ${numE(D)} day${es(D)}, smallest ship`], ["Các kiện phải đi <b>đúng thứ tự</b>. Mỗi ngày chở vài kiện liền nhau, tổng không quá sức chở. Sức chở nhỏ nhất là bao nhiêu?", "The packages must go <b>in order</b>. Each day carries some neighbours, with no more than the capacity. What is the smallest capacity?"], {});
    push(0, [`Sức chở nhỏ nhất: ${num(answer)}`, `The smallest capacity: ${numE(answer)}`], [`Khi đó cần ${num(pl(answer).length)} ngày.`, `It then takes ${numE(pl(answer).length)} day${es(pl(answer).length)}.`], { c: answer });
    push(1, ["Chia đều tổng cho số ngày?", "Divide the total by the days?"], ra > D ? [`${num(tot)} / ${num(D)} làm tròn lên${Math.ceil(tot / D) < mxw ? " (ít nhất bằng kiện nặng nhất)" : ""} là ${num(av)}, nhưng khi đó cần <b>${num(ra)} ngày</b>: các kiện không cắt nhỏ được.`, `${numE(tot)} / ${numE(D)} rounded up${Math.ceil(tot / D) < mxw ? " (at least the heaviest package)" : ""} is ${numE(av)}, but that takes <b>${numE(ra)} days</b>: packages cannot be cut.`] : [`Ở đây ${num(av)} vừa đủ, nhưng thường thì không: các kiện không cắt nhỏ được.`, `Here ${numE(av)} is enough, but often it is not: packages cannot be cut.`], { c: av, bad: ra > D });
    push(2, ["Tàu to hơn không bao giờ chậm hơn", "A bigger ship is never slower"], [`Vậy có một ranh giới: dưới nó <b>không đủ</b>, từ nó trở lên <b>đều đủ</b>. Tìm nó bằng cách chia đôi từ ${num(mxw)} tới ${num(tot)}.`, `So there is one border: below it <b>too small</b>, from it on <b>always enough</b>. Find it by halving between ${numE(mxw)} and ${numE(tot)}.`], { lo: mxw, hi: tot, lines: [0] });
    if (sm) S.forEach((s) => push(2, [`Thử ${num(s.m)}: cần ${num(s.d)} ngày, ${s.ok ? "đủ" : "không đủ"}`, `Try ${numE(s.m)}: ${numE(s.d)} day${es(s.d)}, ${s.ok ? "enough" : "too small"}`], s.ok ? [`Không quá ${num(D)} ngày. Đáp án là ${num(s.m)} <b>hoặc nhỏ hơn</b>.`, `No more than ${numE(D)} days. The answer is ${numE(s.m)} <b>or less</b>.`] : [`Quá ${num(D)} ngày. Đáp án phải <b>lớn hơn ${num(s.m)}</b>.`, `More than ${numE(D)} days. The answer must be <b>above ${numE(s.m)}</b>.`], { c: s.m, bad: !s.ok, lo: s.ok ? s.lo : s.m + 1, hi: s.ok ? s.m : s.hi, lines: s.ok ? [2, 3, 4] : [2, 3, 5] })); else push(2, ["Chia đôi nhiều lần", "Halve again and again"], [`${num(S.length)} lần thử.`, `${numE(S.length)} tries.`], { lines: [1, 2, 3, 4, 5] });
    end([`Sức chở nhỏ nhất: <b>${num(answer)}</b>.`, `The smallest capacity: <b>${numE(answer)}</b>.`], ["log(tổng) lần thử, mỗi lần chất hàng một lượt: <b>O(n log tổng)</b>.", "log(total) tries, each loading once: <b>O(n log total)</b>."], ["Hỏi số nhỏ nhất, mà <b>kiểm tra một số thì dễ</b>? Tìm nhị phân trên đáp án.", "Asked for the smallest value, while <b>checking one is easy</b>? Binary search on the answer."], { c: answer });
    return { answer, steps, A: sm ? A : [], D, mc, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, D, mc, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều kiện để vẽ)", "(too many packages to draw)"]); else { const C = ["g0", "g1", "g3", "g4"], n = A.length, T = A.reduce((a, b) => a + b, 0), sw = 60; if (!st.c) { const u = (W - 14) / T, x0 = 7; let x = x0; const cy = y + 20; A.forEach((w, i) => { g.box("p" + i, x + (w * u) / 2, cy, w * u - 3, 30, { t: String(w), size: Math.max(11, Math.min(15, w * u * 0.55)), bold: true, r: 5, c: "g0", fill: "tint" }); x += w * u; }); y = cy + 26; } else { const u = (W - sw - 12) / mc, rows = [[]]; let l = 0; A.forEach((w, i) => { if (l + w > st.c) { rows.push([]); l = 0; } l += w; rows.at(-1).push(i); }); const h = 32, y0 = y + 8; g.line("cp", sw + st.c * u, y0 - 4, sw + st.c * u, y0 + rows.length * h + 1, { c: "g1", w: 2.4, dash: true, layer: 2 }); rows.forEach((q, r) => { const cy = y0 + r * h + 14, ov = r >= D; g.text("d" + r, sw - 6, cy, [`ngày ${r + 1}`, `day ${r + 1}`], { size: 13, bold: ov, c: ov ? "red" : "soft", a: "end" }); let x = sw; q.forEach((i) => { const w = A[i]; g.box("p" + i, x + (w * u) / 2, cy, w * u - 3, 26, { t: String(w), size: Math.max(11, Math.min(15, w * u * 0.55)), bold: true, r: 5, c: ov ? "red" : C[r % 4], fill: "tint" }); x += w * u; }); }); y = y0 + rows.length * h + 6; if (!st.done && st.lo == null) note("lg", [`vạch: sức chở ${st.c}; được ${D} ngày`, `line: capacity ${st.c}; ${D} day${D === 1 ? "" : "s"} allowed`], { size: 12.5, c: "g1" }); } if (st.lo != null) chips("rg", [g.t(["thấp: ", "low: "]) + st.lo, g.t(["cao: ", "high: "]) + st.hi, g.t(["được ", "allowed: "]) + D + g.t([" ngày", ""])], (v, i) => (i < 2 ? (st.lo === st.hi ? "g2!" : "g3") : "soft"), { size: 13.5, h: 27 }); }
    if (st.done) ans([`sức chở ${out}`, `capacity ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
