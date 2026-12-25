const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3652, Best Time to Buy and Sell Stock using Strategy. Changing a block leaves everything outside untouched, so only its gain matters: the prices in its second half minus what the block earned before. Prefix sums give each block at once. Viewers play, pause, step or scrub, switch language, change speed and try random prices and actions.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 3, 8, 6, 9, 2], [1, -1, -1, 0, -1, 1], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 2, 8], [-1, 0, 1], 2] },
    ex1: { name: ["Không nên sửa", "Better left alone"], input: [[5, 4, 3], [1, 1, 0], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 8); return [arr(n, () => r(1, 9)), arr(n, () => r(-1, 1)), 2 * r(1, Math.floor(n / 2))];
  },
  code: [
    ["G = tổng tiền tố của giá,   S = tổng tiền tố của hành động · giá", "G = prefix sums of price,   S = prefix sums of action · price"],
    ["gốc = tổng cả S,   tốt nhất = 0      (0: không sửa)", "base = total of S,   best = 0      (0: change nothing)"],
    ["với mỗi khối k ngày bắt đầu ở l:", "for each block of k days starting at l:"],
    ["    mới = tổng giá của nửa sau khối", "    new = sum of prices in its second half"],
    ["    cũ = tổng hành động · giá trong khối", "    old = sum of action · price in the block"],
    ["    tốt nhất = max(tốt nhất,   mới − cũ)", "    best = max(best,   new − old)"],
    ["return gốc + tốt nhất", "return base + best"],
  ],

  record([P, S, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, e = P.map((p, i) => p * S[i] || 0), base = e.reduce((a, b) => a + b, 0), h = k / 2, sm = (a, i, j) => a.slice(i, j).reduce((x, y) => x + y, 0); let best = 0, bl = -1; const T = []; for (let l = 0; l + k <= n; l++) { const nw = sm(P, l + h, l + k), old = sm(e, l, l + k), gain = nw - old, up = gain > best; if (up) { best = gain; bl = l; } T.push({ l, nw, old, gain, up, best }); } const answer = base + best;
    push(0, ["Mỗi ngày mua, giữ hoặc bán", "Each day: buy, hold or sell"], ["Mua thì <b>trừ</b> giá, bán thì <b>cộng</b> giá, giữ thì 0.", "Buying <b>subtracts</b> the price, selling <b>adds</b> it, holding is 0."], { sum: base });
    push(0, [`Được sửa một khối ${k} ngày`, `You may rewrite one block of ${k} days`], [`Nửa đầu thành <b>giữ</b>, nửa sau thành <b>bán</b>. Lợi nhuận lớn nhất: <b>${num(answer)}</b>.`, `First half becomes <b>hold</b>, second half <b>sell</b>. The best profit: <b>${numE(answer)}</b>.`], { l: Math.max(bl, 0), sum: bl < 0 ? null : answer });
    push(1, ["Tính lại từ đầu cho mỗi khối?", "Recompute everything per block?"], ["Phần lớn các ngày <b>không đổi</b>, cộng lại chúng là thừa.", "Most days <b>do not change</b>, so adding them again is waste."], { l: 0 });
    push(1, ["Luôn phải sửa à?", "Must you change something?"], ["Không. Nếu khối nào cũng làm <b>giảm</b> lợi nhuận thì để nguyên.", "No. If every block <b>lowers</b> the profit, leave things alone."], { sum: base });
    push(2, ["Lợi nhuận khi chưa sửa", "Profit before any change"], [`Cộng hết: <b>${num(base)}</b>.`, `Add it all: <b>${numE(base)}</b>.`], { sum: base, lines: [0, 1] });
    T.slice(0, 10).forEach((t) => push(2, [`Khối bắt đầu ở ngày ${t.l}: ${t.gain > 0 ? "+" : ""}${num(t.gain)}`, `Block from day ${t.l}: ${t.gain > 0 ? "+" : ""}${numE(t.gain)}`], [`Mới ${num(t.nw)}, cũ ${num(t.old)}. Thay đổi: ${num(t.nw)} − ${t.old < 0 ? "(" + num(t.old) + ")" : num(t.old)} = <b>${num(t.gain)}</b>.${t.up ? " Tốt nhất tới giờ." : ""}`, `New ${numE(t.nw)}, old ${numE(t.old)}. Change: ${numE(t.nw)} − ${t.old < 0 ? "(" + numE(t.old) + ")" : numE(t.old)} = <b>${numE(t.gain)}</b>.${t.up ? " Best so far." : ""}`], { l: t.l, best: num(t.best), lines: [2, 3, 4, 5] }));
    end([`${num(base)} + ${num(best)} = <b>${num(answer)}</b>.`, `${numE(base)} + ${numE(best)} = <b>${numE(answer)}</b>.`], ["Mỗi khối tính ngay nhờ tổng tiền tố: <b>O(n)</b>.", "Prefix sums price each block at once: <b>O(n)</b>."], ["Sửa một đoạn? Chỉ tính <b>phần thay đổi</b>, bên ngoài giữ nguyên.", "Editing one block? Compute only <b>the change</b>; the outside stays."], { l: bl < 0 ? null : bl, sum: answer, lines: [6] });
    return { answer, steps, P, S, k, n, e, shown: num(answer) };
  },

  draw(st, g, { P, S, k, n, e, shown, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mc = Math.min(52, (W - 10) / n), on = st.l != null, inn = (i) => on && i >= st.l && i < st.l + k, sec = (i) => inn(i) && i >= st.l + k / 2, act = (i) => (inn(i) ? (sec(i) ? 1 : 0) : S[i]), lk = (a) => (a > 0 ? "g2" : a < 0 ? "g1" : ""), nm = (a) => (a > 0 ? ["bán", "sell"] : a < 0 ? ["mua", "buy"] : ["giữ", "hold"]), vv = P.map((p, i) => p * act(i) || 0), sg = (v) => (v > 0 ? "+" + v : v < 0 ? "−" + -v : "0"), sz = Math.max(...P) > 999 ? 11 : 16, op = st.sum == null || on;
    const b = bars("b", P, 80, (v, i) => lk(act(i)) + (inn(i) ? "!" : ""), { max: mc }); 
    note("n1", ["cũ", "before"], { size: 13 }); cells("o", S.map(nm), (v, i) => lk(S[i]) + (inn(i) ? "~" : ""), { idx: false, max: mc, h: 26, size: 13 });
    if (on) { note("n2", [`sau khi sửa ${k} ngày`, `after rewriting ${k} days`], { size: 13 }); cells("w", P.map((_, i) => nm(act(i))), (v, i) => lk(act(i)) + (inn(i) ? "!" : "-"), { idx: false, max: mc, h: 26, size: 13 }); }
    note("n3", ["tiền mỗi ngày", "money per day"], { size: 13 }); cells("m", vv.map(sg), (v, i) => lk(vv[i]) + (inn(i) ? "!" : ""), { idx: false, max: mc, h: 28, size: sz });
    if (st.best != null) chips("z", [[`thay đổi tốt nhất: ${st.best}`, `best change: ${st.best}`]], () => "g4"); else if (st.sum != null && !st.done) chips("z", [[`tổng: ${sg(st.sum)}`, `total: ${sg(st.sum)}`]], () => "g4"); if (st.done) ans([`lợi nhuận ${shown}`, `profit ${sg(answer).replace("+", "")}`]);
    g.text("floor", 0, y, "");
  },
};
