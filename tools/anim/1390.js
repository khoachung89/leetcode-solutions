const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1390, Four Divisors. Divisors come in pairs d and n divided by d, and one of the two never exceeds the square root. So try d only up to the root, count a square root once, and stop as soon as there are more than four. Viewers play, pause, step or scrub, switch language, change speed and try random small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[21, 16, 8, 12]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[21, 4, 7]] },
    ex1: { name: ["Hai số giống nhau", "The same number twice"], input: [[10, 10]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 5), () => r(1, 60))];
  },
  code: [
    ["tổng = 0,     với mỗi số n:", "total = 0,     for each number n:"],
    ["    với d = 1, 2, …  khi d · d ≤ n,     d chia hết n:", "    for d = 1, 2, …  while d · d ≤ n,     if d divides n:"],
    ["        đếm d và n / d          (trùng nhau thì chỉ đếm một)", "        count d and n / d          (once only if they are equal)"],
    ["        đã hơn 4 ước     →     bỏ số này ngay", "        more than 4 divisors     →     drop this number now"],
    ["    đúng 4 ước:     tổng + các ước đó", "    exactly 4 divisors:     total + those divisors"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const T = []; let answer = 0; A.forEach((n, i) => { const P = []; let c = 0, s = 0, d = 1; for (; d * d <= n; d++) if (n % d === 0) { const o = n / d; P.push([d, o]); c += o === d ? 1 : 2; s += o === d ? d : d + o; if (c > 4) break; } const ok = c === 4; if (ok) answer += s; T.push({ i, n, P, c, s, ok, q: Math.floor(Math.sqrt(n)), cut: c > 4, t: answer }); }); const n0 = A.length, sm = n0 <= 7 && Math.max(...A) < 1000, gd = T.filter((t) => t.ok), sq = T.find((t) => t.P.some((p) => p[0] === p[1]) && t.n > 1);
    push(0, ["Cộng ước của những số có đúng bốn ước", "Add the divisors of numbers with exactly four"], ["Ước của n là số chia hết n. Số nào có <b>đúng 4 ước</b> thì cộng cả bốn ước đó vào tổng.", "A divisor of n divides it evenly. For every number with <b>exactly 4 divisors</b>, add all four to the total."], {});
    push(0, [`Tổng là ${num(answer)}`, `The total is ${numE(answer)}`], gd.length ? [`Có ${num(gd.length)} số đạt${sm ? `: <b>${gd.map((t) => t.n).join(", ")}</b>` : ""}.`, `${numE(gd.length)} number${es(gd.length)} qualif${gd.length === 1 ? "ies" : "y"}${sm ? `: <b>${gd.map((t) => t.n).join(", ")}</b>` : ""}.`] : ["Không số nào có đúng 4 ước.", "No number has exactly 4 divisors."], { k: n0 });
    push(1, ["Thử chia cho mọi số từ 1 tới n?", "Try every divisor from 1 to n?"], ["10.000 số, mỗi số tới 100.000: <b>1 tỉ phép chia</b>, quá chậm.", "10,000 numbers up to 100,000 each: <b>1 billion divisions</b>, too slow."], {});
    push(2, ["Ước luôn đi theo cặp", "Divisors come in pairs"], ["Nếu d chia hết n thì n / d cũng vậy, và một trong hai số <b>không quá √n</b>. Vậy chỉ thử d tới √n, tối đa 316 lần.", "If d divides n, so does n / d, and one of the two is <b>at most √n</b>. So try d only up to √n, at most 316 times."], { lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, [`${t.n}: ${t.cut ? "hơn 4" : t.c} ước${t.ok ? ", lấy" : ", bỏ"}`, `${t.n}: ${t.cut ? "more than 4" : t.c} divisor${es(t.c)}, ${t.ok ? "keep" : "drop"}`], [`Thử d từ 1 tới ${t.cut ? t.P[t.P.length - 1][0] : t.q}: ${t.P.map((p) => (p[0] === p[1] ? `${p[0]} · ${p[0]} (đếm một lần)` : `${p[0]} · ${p[1]}`)).join(", ")}. ${t.ok ? `Cộng <b>${t.s}</b>.` : t.cut ? "Đã quá 4, dừng ngay." : "Chưa đủ 4."}`, `Try d from 1 to ${t.cut ? t.P[t.P.length - 1][0] : t.q}: ${t.P.map((p) => (p[0] === p[1] ? `${p[0]} · ${p[0]} (counted once)` : `${p[0]} · ${p[1]}`)).join(", ")}. ${t.ok ? `Add <b>${t.s}</b>.` : t.cut ? "Over 4 already, stop." : "Fewer than 4."}`], { k: t.i + 1, i: t.i, lines: t.ok ? [1, 2, 4] : t.cut ? [2, 3] : [1, 2] })); else push(2, ["Lần lượt từng số", "One number at a time"], ["Dừng ngay khi quá 4 ước.", "Stop once there are more than 4."], { lines: [1, 2, 3, 4] });
    end([`<b>${num(answer)}</b>.`, `<b>${numE(answer)}</b>.`], ["Mỗi số thử tối đa √n lần: <b>O(m · √n)</b>.", "At most √n tries per number: <b>O(m · √n)</b>."], ["Tìm ước thì chỉ cần đi <b>tới căn bậc hai</b>. Coi chừng số chính phương.", "To find divisors, go only <b>up to the square root</b>. Beware of perfect squares."], { k: n0, lines: [] });
    return { answer, steps, A: sm ? A : [], T: sm ? T : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, T, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá nhiều hoặc quá lớn để vẽ)", "(too many or too large to draw)"]); else { cells("a", A, (v, i) => (i === st.i ? "g1!" : i < st.k ? (T[i].ok ? "g2" : "soft") : "g0"), { idx: false, max: 58 }); y += 6; if (st.i != null) { const t = T[st.i], wb = 46, gp = 14, n = t.P.length, tw = n * (2 * wb + gp) - gp, k = Math.min(1, (W - 12) / tw), x0 = W / 2 - (tw * k) / 2; t.P.forEach((p, j) => { const xm = x0 + (j * (2 * wb + gp) + wb) * k, c = t.ok ? "g2" : t.cut ? "red" : "g3"; g.box("f" + j, xm, y + 26, 2 * wb * k, 46, { t: "", r: 9, c: "line", fill: "pane", layer: 0 }); if (p[0] === p[1]) g.box("p" + j, xm, y + 26, 34, 32, { t: String(p[0]), size: 16, bold: true, r: 7, c, fill: "tint" }); else { const o = 22 * k; g.box("p" + j, xm - o, y + 26, 40 * k, 32, { t: String(p[0]), size: 16, bold: true, r: 7, c, fill: "tint" }); g.box("q" + j, xm + o, y + 26, 40 * k, 32, { t: String(p[1]), size: 16, bold: true, r: 7, c, fill: "tint" }); } }); y += 56; note("w", t.cut ? ["quá 4 ước", "more than 4 divisors"] : t.ok ? [`đúng 4 ước, cộng ${t.s}`, `exactly 4 divisors, add ${t.s}`] : [`mới có ${t.c} ước`, `only ${t.c} divisor${t.c === 1 ? "" : "s"}`], { c: t.ok ? "g2" : "soft", size: 14.5, bold: true }); chips("s", [g.t(["tổng: ", "total: "]) + t.t], () => "g2", { size: 15, h: 28 }); } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
