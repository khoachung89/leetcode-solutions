const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2033, Minimum Operations to Make a Uni-Value Grid. Adding or subtracting x never changes a remainder, so all remainders must agree. Then only distances count, and moving the target towards the side with more values always helps, which ends at the median. Viewers play, pause, step or scrub, switch language, change speed and try random small grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 26, 4], [8, 6, 6]], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[2, 4], [6, 8]], 2] },
    ex1: { name: ["Không thể", "Impossible"], input: [[[1, 2], [3, 4]], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const x = r(1, 3), b = r(1, 3), m = r(1, 3), n = r(1, 3), bad = r(0, 5) === 0; const G = arr(m, () => arr(n, () => b + x * r(0, 7))); if (bad) G[0][0] += 1; return [G, x];
  },
  code: [
    ["v = mọi số trong lưới,   sắp tăng dần", "v = all numbers of the grid,   sorted"],
    ["nếu có hai số khác số dư khi chia x:     trả về −1", "if two numbers differ in remainder modulo x:     return −1"],
    ["t = số đứng giữa của v          (trung vị)", "t = the middle number of v          (the median)"],
    ["trả về tổng  |số − t| / x", "return the sum of  |number − t| / x"],
  ],

  record([G, x]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const v = G.flat().sort((a, b) => a - b), n = v.length, r0 = v[0] % x, bd = v.find((a) => a % x !== r0), t = v[n >> 1], cost = (q) => v.reduce((a, b) => a + Math.abs(b - q), 0) / x, answer = bd !== undefined ? -1 : cost(t), sm = n <= 9 && G.length <= 4 && v[n - 1] - v[0] <= 60 && v[n - 1] <= 999, mean = v.reduce((a, b) => a + b, 0) / n; let mt = r0; for (let q = v[0]; q <= v[n - 1]; q += x) if (Math.abs(q - mean) < Math.abs(mt - mean)) mt = q; const cm = cost(mt);
    push(0, ["Làm mọi ô bằng nhau", "Make all squares equal"], [`Mỗi thao tác cộng hoặc trừ <b>đúng ${num(x)}</b> vào một ô. Ít nhất bao nhiêu thao tác?`, `Each operation adds or subtracts <b>exactly ${numE(x)}</b> in one square. What is the fewest?`], {});
    push(0, answer < 0 ? ["Không thể: −1", "Impossible: −1"] : [`Ít nhất ${num(answer)} thao tác`, `At least ${numE(answer)}`], answer < 0 ? [`${num(v[0])} và ${num(bd)} không bao giờ gặp nhau.`, `${numE(v[0])} and ${numE(bd)} can never meet.`] : [`Đưa tất cả về <b>${num(t)}</b>.`, `Bring everything to <b>${numE(t)}</b>.`], {});
    push(1, ["Đưa về trung bình?", "Aim for the average?"], answer >= 0 && cm > answer ? [`Trung bình khoảng ${num(mt)}: tốn <b>${num(cm)}</b> thao tác thay vì ${num(answer)}. Một số quá lớn kéo lệch đích.`, `Near the average, ${numE(mt)}, it costs <b>${numE(cm)}</b> instead of ${numE(answer)}. One huge number drags the target away.`] : ["Trung bình bị một số quá lớn hay quá nhỏ kéo lệch, nên thường <b>không phải</b> đích rẻ nhất.", "One huge or tiny number drags the average, so it is usually <b>not</b> the cheapest target."], answer >= 0 && cm > answer ? { t: mt, bad: true } : {});
    push(2, [`Số dư khi chia ${num(x)}`, `The remainder modulo ${numE(x)}`], answer < 0 ? [`${num(v[0])} dư ${num(r0)} còn ${num(bd)} dư ${num(bd % x)}. Cộng trừ ${num(x)} không đổi số dư: <b>không thể</b>.`, `${numE(v[0])} leaves ${numE(r0)} but ${numE(bd)} leaves ${numE(bd % x)}. Steps of ${numE(x)} never change it: <b>impossible</b>.`] : [`Mọi số đều dư ${num(r0)}, nên gặp nhau được.`, `All leave ${numE(r0)}, so they can meet.`], { rm: true, lines: [0, 1] });
    if (answer >= 0) { if (sm) { const ds = [...new Set(v)].filter((q) => q <= t); ds.forEach((q, i) => { const l = v.filter((a) => a < q).length, h = v.filter((a) => a > q).length; push(2, [`Thử đích ${q}: ${cost(q)} thao tác`, `Target ${q}: ${cost(q)}`], q === t ? [`${l} số bên trái, ${h} số bên phải: dịch bên nào cũng <b>không bớt được</b>. Đây là số đứng giữa.`, `${l} to the left, ${h} to the right: moving either way <b>saves nothing</b>. This is the middle number.`] : [`${l} số bên trái, ${h} số bên phải: dịch sang phải thì <b>nhiều số lại gần hơn</b>.`, `${l} to the left, ${h} to the right: moving right brings <b>more numbers closer</b>.`], { t: q, c: cost(q), md: q === t, lines: q === t ? [2, 3] : [3] }); }); } else push(2, ["Lấy số đứng giữa", "Take the middle number"], [`Trung vị là ${num(t)}.`, `The median is ${numE(t)}.`], { lines: [2, 3] }); }
    end(answer < 0 ? ["Không thể: <b>−1</b>.", "Impossible: <b>−1</b>."] : [`Ít nhất <b>${num(answer)}</b> thao tác.`, `At least <b>${numE(answer)}</b> operation${es(answer)}.`], ["Sắp xếp mọi số: <b>O(mn log mn)</b>.", "Sort all numbers: <b>O(mn log mn)</b>."], ["Tổng <b>khoảng cách</b> nhỏ nhất? Đích là <b>trung vị</b>, không phải trung bình.", "Smallest total <b>distance</b>? Aim for the <b>median</b>, not the average."], { t: answer < 0 ? null : t, md: true, rm: answer < 0, lines: [answer < 0 ? 1 : 3] });
    return { answer, steps, G: sm ? G : [], v: sm ? v : [], x, r0, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { G, v, x, r0, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const m = G.length, n = G[0].length, s = 34; const td = (q) => st.t != null && q === st.t; G.forEach((row, i) => row.forEach((q, j) => { const odd = st.rm && q % x !== r0; g.box(`g${i}_${j}`, W / 2 + (j - (n - 1) / 2) * s, y + 18 + i * s, s - 4, s - 4, { t: String(q), size: 14, bold: true, r: 5, c: odd ? "red" : st.rm ? "g2" : td(q) ? "g2" : "line", fill: odd || st.rm || td(q) ? "tint" : "pane" }); })); y += m * s + 12; const lo = v[0], hi = v[v.length - 1], lw = 34, u = (W - 2 * lw - 14) / Math.max(1, hi - lo), X = (q) => (hi === lo ? W / 2 : lw + 7 + (q - lo) * u), k = v.length, rh = 21, y0 = y + 8; const on = st.t != null; if (on) { g.line("tg", X(st.t), y0 - 4, X(st.t), y0 + k * rh + 2, { c: st.bad ? "red" : "g2", w: 3, layer: 0 }); g.text("tt", X(st.t), y0 + k * rh + 13, String(st.t), { size: 15, bold: true, c: st.bad ? "red" : "g2" }); } v.forEach((q, i) => { const Yr = y0 + i * rh + rh / 2, d = on ? Math.abs(q - st.t) : 0, left = on && q < st.t, c = !on || !d ? (on ? "g2" : "g0") : left ? "g0" : "g1"; if (d) g.line("d" + i, X(q), Yr, X(st.t), Yr, { c, w: 4, layer: 0 }); g.box("p" + i, X(q), Yr, 13, 13, { t: "", r: 6.5, c, fill: "solid" }); const lft = !on || left || (!d && X(q) > 40); g.text("v" + i, X(q) + (lft ? -20 : 20), Yr, String(q), { size: 12.5, c }); if (d) g.box("n" + i, (X(q) + X(st.t)) / 2, Yr, String(d / x).length * 8 + 8, 15, { t: String(d / x), size: 11.5, bold: true, r: 4, c, fill: "pane", layer: 2 }); }); y = y0 + k * rh + 26; if (st.c != null) chips("c", [[`tổng: ${st.c}`, `total: ${st.c}`]], () => "g2" + (st.md ? "!" : ""), { size: 14, h: 27 }); }
    if (st.done) ans(answer < 0 ? "−1" : [`${out} thao tác`, `${outE} operation${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
