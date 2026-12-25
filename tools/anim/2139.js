const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2139, Minimum Moves to Reach Target Score. Walk backwards from the target. Halving skips the most when the number is largest, so halve as soon as it is even, and once the doublings run out the rest is a single subtraction. Viewers play, pause, step or scrub, switch language, change speed and try random random targets and doublings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [23, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [19, 2] },
    ex1: { name: ["Không được nhân đôi", "No doubling allowed"], input: [5, 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 60), r(0, 5)];
  },
  code: [
    ["bước = 0", "moves = 0"],
    ["khi target > 1 và còn lượt nhân đôi:", "while target > 1 and doublings remain:"],
    ["    lẻ:   target −= 1", "    odd:   target −= 1"],
    ["    chẵn:   target = target / 2,     bớt một lượt nhân đôi", "    even:   target = target / 2,     one doubling fewer"],
    ["    bước += 1", "    moves += 1"],
    ["trả về bước + target − 1          (còn lại chỉ có trừ 1)", "return moves + target − 1          (only subtractions remain)"],
  ],

  record([N, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let t = N, k = K, mv = 0; const T = [], sm = N <= 30; while (t > 1 && k > 0) { const a = t; const od = t % 2 === 1; if (od) t--; else { t /= 2; k--; } mv++; if (T.length < 20) T.push({ a, b: t, od, k, mv }); } const rest = t - 1, answer = mv + rest; let w = 1, wk = 0; const WJ = []; while (wk < K && w * 2 <= N) { WJ.push([w, w * 2]); w *= 2; wk++; } const wv = wk + N - w, J = T.map((x) => [x.a, x.b, x.od ? 0 : 1]), JR = [...J]; if (sm) for (let v = t; v > 1; v--) JR.push([v, v - 1, 0]); const WR = [...WJ.map(([a, b]) => [b, a, 1])]; if (sm) for (let v = N; v > w; v--) WR.push([v, v - 1, 0]);
    push(0, [`Từ 1 tới ${num(N)} ít bước nhất`, `From 1 to ${numE(N)} in the fewest moves`], [`Mỗi bước <b>cộng 1</b> hoặc <b>nhân đôi</b>, nhưng chỉ được nhân đôi tối đa ${num(K)} lần.`, `Each move <b>adds 1</b> or <b>doubles</b>, but doubling is allowed at most ${numE(K)} time${es(K)}.`], { J: [] });
    push(0, [`Cần ${num(answer)} bước`, `${numE(answer)} move${es(answer)}`], ["Cung dài là nhân đôi, cung ngắn là cộng 1.", "Long arcs double, short ones add 1."], { J: sm ? JR : [], f: true });
    push(1, ["Nhân đôi ngay từ đầu?", "Double right at the start?"], wv > answer ? [`Lúc còn nhỏ, nhân đôi chẳng được bao nhiêu. Tốn <b>${num(wv)}</b> bước, trong khi ${num(answer)} là đủ.`, `Doubling small numbers gains little. That takes <b>${numE(wv)}</b> moves, and ${numE(answer)} would do.`] : ["Lần này không thua, nhưng nhân đôi số nhỏ thì được ít. Nên để dành cho <b>số lớn</b>.", "No loss here, but doubling small numbers gains little. Save it for <b>large ones</b>."], { J: sm ? WR : [], f: true, bad: wv > answer });
    push(2, ["Đi ngược từ đích về 1", "Go backwards from the target"], ["Ngược lại chỉ có trừ 1 hoặc chia đôi. Số lẻ <b>buộc phải trừ 1</b>. Số chẵn thì chia đôi ngay, vì lúc này số đang lớn nhất.", "Backwards means subtract 1 or halve. Odd numbers <b>must subtract</b>. Halve even ones right away, while the number is largest."], { J: [], k: [num(K), numE(K)], at: N, lines: [0] });
    T.slice(0, 12).forEach((x, i) => push(2, x.od ? [`${num(x.a)} lẻ: trừ 1`, `${numE(x.a)} is odd: subtract 1`] : [`${num(x.a)} chẵn: chia đôi`, `${numE(x.a)} is even: halve`], [`Còn <b>${num(x.b)}</b>, đã đi ${num(x.mv)} bước.${x.od ? "" : ` Một lần chia thay cho ${num(x.b)} lần trừ.`}`, `Now <b>${numE(x.b)}</b> after ${numE(x.mv)} move${es(x.mv)}.${x.od ? "" : ` One halving replaces ${numE(x.b)} subtraction${es(x.b)}.`}`], { J: J.slice(0, i + 1), hot: i, k: [num(x.k), numE(x.k)], at: x.b, lines: [1, x.od ? 2 : 3, 4] }));
    if (rest) push(2, k ? ["Còn lại trừ 1", "Subtract the rest"] : ["Hết lượt nhân đôi", "No doublings left"], [`Từ ${num(t)} về 1 cần đúng <b>${num(rest)}</b> lần trừ. Tính thẳng, không cần lặp.`, `From ${numE(t)} down to 1 takes exactly <b>${numE(rest)}</b> subtraction${es(rest)}. Compute it, no loop.`], { J: sm ? JR : J, k: [num(k), numE(k)], at: 1, lines: [5] });
    end([`Cần <b>${num(answer)}</b> bước.`, `<b>${numE(answer)}</b> move${es(answer)}.`], ["Mỗi lần chia đôi kèm tối đa một lần trừ: <b>O(log target)</b>.", "Each halving with at most one subtraction: <b>O(log target)</b>."], ["Đi xuôi nhiều ngả? Thử <b>đi ngược</b>, lựa chọn thường bị ép buộc.", "Many ways forward? Try <b>going backwards</b>, the choices are often forced."], { J: sm ? JR : J, f: true, lines: [5] });
    return { answer, steps, N, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { N, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (sm) { const u = Math.min(30, (W - 30) / Math.max(1, N - 1)), X = (v) => W / 2 + (v - (N + 1) / 2) * u, mb = Math.min(84, Math.max(20, N * u * 0.24)), yl = y + mb + 14; g.line("ax", X(1), yl, X(N), yl, { c: "soft", w: 2 }); const on = new Set([st.at]); st.J.forEach(([a, b, d], i) => { on.add(a); on.add(b); const hot = st.hot === i, c = st.bad ? "red" : hot ? "g1" : d ? "g2" : "g0", f = st.f; g.line("j" + a, X(b), yl - 5, X(a), yl - 5, { c, w: hot ? 3.4 : 2.4, bend: d ? Math.max(12, Math.min(mb, (a - b) * u * 0.45)) : Math.min(10, u * 0.7) }); }); const se = u < 17 ? 1 : 0; for (let v = 1; v <= N; v++) { const h = on.has(v), cur = st.at === v; g.box("p" + v, X(v), yl, cur ? 13 : h ? 9 : 6, cur ? 13 : h ? 9 : 6, { t: "", r: 7, c: cur ? "red" : h ? "g0" : "soft", fill: "solid" }); const lb = u >= 17 || v === 1 || v === N || cur || (N <= 30 && v % 5 === 0); const far = [1, N, st.at].every((q) => q == null || q === v || Math.abs(q - v) * u >= 17) || cur || ((v === 1 || v === N) && (st.at == null || Math.abs(st.at - v) * u >= 17)); if (lb && far) g.text("t" + v, X(v), yl + 18, String(v), { size: 12.5, bold: h, c: cur ? "red" : h ? "ink" : "soft" }); } y = yl + 32; } else note("b", ["(số quá lớn để vẽ trục)", "(too large to draw a number line)"]);
    if (st.k) chips("k", [[`đang ở ${st.at > 9999 ? "…" : st.at}`, `at ${st.at > 9999 ? "…" : st.at}`], [`còn ${st.k[0]} lượt nhân đôi`, `${st.k[1]} doubling${st.k[1] === "1" ? "" : "s"} left`]], (_, i) => (i ? "g2" : "red"), { size: 14, h: 27 });
    if (st.done) ans([`${out} bước`, `${outE} move${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
