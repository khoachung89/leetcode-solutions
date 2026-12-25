const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3634, Minimum Removals to Balance Array. Only the smallest and largest kept values matter, so keeping everything between them is free. After sorting, the best set to keep is the longest window whose end is at most k times its start. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[12, 1, 2, 30, 15, 7, 5], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 6, 2, 9], 3] },
    ex1: { name: ["Đã cân bằng", "Already balanced"], input: [[4, 6], 2] },
    ex2: { name: ["k bằng 1", "k is one"], input: [[1, 2, 3, 4], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => r(1, 20)), r(1, 4)];
  },
  code: [
    ["sắp nums tăng dần,   tốt nhất = 0,   r = 0", "sort nums,   best = 0,   r = 0"],
    ["với l = 0 … n − 1:      (nums[l] là số nhỏ nhất giữ lại)", "for l = 0 … n − 1:      (nums[l] is the smallest kept)"],
    ["    khi r < n và nums[r] ≤ k · nums[l]:   r += 1", "    while r < n and nums[r] ≤ k · nums[l]:   r += 1"],
    ["    tốt nhất = max(tốt nhất,   r − l)", "    best = max(best,   r − l)"],
    ["return n − tốt nhất", "return n − best"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, B = [...A].sort((a, b) => a - b), T = []; let R = 0, best = 0, bl = 0; for (let l = 0; l < n; l++) { while (R < n && B[R] <= B[l] * k) R++; const up = R - l > best; if (up) { best = R - l; bl = l; } T.push({ l, r: R, up, best, cap: B[l] * k }); } const answer = n - best, ok = B[n - 1] <= k * B[0], sh = T.findIndex((t) => t.r === n);
    push(0, [`Lớn nhất không quá ${num(k)} lần nhỏ nhất`, `Largest at most ${numE(k)} time${es(k)} the smallest`], ok ? ["Mảng này <b>đã cân bằng</b>, không cần xóa gì.", "This array is <b>already balanced</b>; delete nothing."] : [`${num(B[n - 1])} > ${num(k)} · ${num(B[0])}: chưa cân bằng, phải <b>xóa bớt</b>.`, `${numE(B[n - 1])} > ${numE(k)} · ${numE(B[0])}: not balanced, so <b>delete some</b>.`], { raw: true });
    push(0, [`Xóa ít nhất ${num(answer)} số`, `Delete at least ${numE(answer)}`], ["Xóa ít nhất cũng là <b>giữ nhiều nhất</b>.", "Deleting the fewest means <b>keeping the most</b>."], { raw: true, kl: B[bl], kh: B[bl + best - 1] });
    push(1, ["Cứ xóa số lớn nhất?", "Just delete the largest?"], ["Có khi xóa <b>số nhỏ nhất</b> mới lợi, vì nó kéo giới hạn xuống thấp.", "Sometimes dropping <b>the smallest</b> is better, since it holds the cap down."], { raw: true });
    push(1, ["Thử mọi tập con?", "Try every subset?"], ["Có <b>2ⁿ</b> tập con. Quá nhiều.", "There are <b>2ⁿ</b> subsets. Far too many."], { raw: true });
    push(2, ["Sắp xếp trước", "Sort first"], ["Chỉ số nhỏ nhất và lớn nhất là quan trọng, số ở giữa giữ được <b>miễn phí</b>. Vậy cần giữ <b>một đoạn liền</b>.", "Only the smallest and largest matter; values between are kept <b>for free</b>. So keep <b>one window</b>."], { lines: [0] });
    T.slice(0, 14).forEach((t) => push(2, [`Nhỏ nhất là ${num(B[t.l])}: giữ được ${t.r - t.l} số`, `Smallest ${numE(B[t.l])}: keep ${t.r - t.l}`], [`Giới hạn ${num(k)} · ${num(B[t.l])} = <b>${num(t.cap)}</b>.${t.up ? " Tốt nhất tới giờ." : ` Tốt nhất vẫn là ${t.best}.`}`, `The cap is ${numE(k)} · ${numE(B[t.l])} = <b>${numE(t.cap)}</b>.${t.up ? " Best so far." : ` The best is still ${t.best}.`}`], { l: t.l, r: t.r, cap: t.cap, best: t.best, lines: [1, 2, 3] }));
    end([`${num(n)} − ${num(best)} = <b>${num(answer)}</b> số phải xóa.`, `${numE(n)} − ${numE(best)} = <b>${numE(answer)}</b> to delete.`], ["Sắp xếp rồi hai con trỏ chỉ tiến: <b>O(n log n)</b>.", "Sort, then two pointers that only advance: <b>O(n log n)</b>."], ["Điều kiện chỉ phụ thuộc <b>nhỏ nhất và lớn nhất</b>? Sắp xếp rồi trượt cửa sổ.", "Does it depend only on <b>min and max</b>? Sort and slide a window."], { l: bl, r: bl + best, best, fin: true, lines: [4] });
    return { answer, steps, A, B, k, n };
  },

  draw(st, g, { A, B, k, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mc = Math.min(52, (W - 10) / n), big = Math.max(...A) > 99999, L = st.raw ? A : B, Mx = Math.max(...A), on = st.l != null, kept = (v) => st.kl == null || (v >= st.kl && v <= st.kh); y += 20;
    const q = bars("b", L, 140, (v, i) => (on ? (i >= st.l && i < st.r ? (i === st.l ? "g1!" : "g2!") : st.fin ? "red~" : i < st.l ? "-" : "") : st.kl != null ? (kept(v) ? "g2" : "red~") : ""), { max: mc, size: big ? 10 : undefined });
    if (on && st.cap) { const ov = st.cap >= Mx, yy = ov ? q.Y(Mx) - 8 : q.Y(st.cap); g.line("cap", q.X(st.l) - mc / 2, yy, q.X(n - 1) + mc / 2, yy, { c: "g1", w: 2.5, dash: true, layer: 2 }); note("cn", ov ? [`giới hạn ${st.cap}: không vướng ai`, `cap ${st.cap}: above everything`] : [`vạch đứt: giới hạn ${k} · ${B[st.l]} = ${st.cap}`, `dashed: the cap ${k} · ${B[st.l]} = ${st.cap}`], { size: 13 }); chips("z", [[`giữ nhiều nhất: ${st.best}`, `most kept: ${st.best}`]], () => "g4"); }
    else if (st.fin || st.kl != null) note("dn", ["xanh, cam: giữ lại; đỏ: xóa", "green, orange: kept; red: deleted"], { size: 13 }); else if (!st.raw) note("so", ["đã sắp xếp", "sorted"], { size: 13 });
    if (st.done) ans([`xóa ${answer}`, `delete ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
