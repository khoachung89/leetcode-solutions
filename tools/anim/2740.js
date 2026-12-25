const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2740, Find the Value of the Partition. The value of a split is always the distance between two numbers of the array, so it cannot beat the smallest distance of all. On the sorted number line that is a gap between neighbours, and cutting there reaches it. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[14, 3, 20, 7, 9, 26]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 2, 4]] },
    ex1: { name: ["Có hai số bằng nhau", "Two equal numbers"], input: [[2, 9, 2, 24]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => r(1, 30))];
  },
  code: [
    ["sắp nums tăng dần", "sort nums"],
    ["với mỗi cặp kề nhau:", "for each neighbouring pair:"],
    ["    tốt = min(tốt,   nums[i + 1] − nums[i])          (cắt ngay giữa hai số đó)", "    best = min(best,   nums[i + 1] − nums[i])          (cut right between them)"],
    ["trả về tốt", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = [...A].sort((a, b) => a - b), sm = n <= 9 && S[n - 1] - S[0] <= 60, T = []; let answer = Infinity, w = 0; for (let i = 0; i + 1 < n; i++) { const d = S[i + 1] - S[i], up = d < answer; if (up) { answer = d; w = i; } if (sm) T.push({ i, d, up, b: answer }); } const h = Math.floor(n / 2), g1 = A.slice(0, h), g2 = A.slice(h), bad = Math.abs(Math.max(...g1) - Math.min(...g2));
    push(0, ["Chia hai nhóm thật khéo", "Split into two groups cleverly"], ["Giá trị là khoảng cách giữa <b>số lớn nhất nhóm 1</b> và <b>số nhỏ nhất nhóm 2</b>. Làm nó nhỏ nhất.", "The value is the distance between <b>the largest of group 1</b> and <b>the smallest of group 2</b>. Make it small."], {});
    push(0, [`Nhỏ nhất là ${num(answer)}`, `The smallest is ${numE(answer)}`], [`Giữa <b>${num(S[w])}</b> và <b>${num(S[w + 1])}</b>.`, `Between <b>${numE(S[w])}</b> and <b>${numE(S[w + 1])}</b>.`], { ln: true, cut: w });
    push(1, ["Chia đôi theo thứ tự có sẵn?", "Halve it as it stands?"], sm ? [`Lớn nhất nhóm 1 là ${Math.max(...g1)}, nhỏ nhất nhóm 2 là ${Math.min(...g2)}: được <b>${bad}</b>${bad > answer ? `, không phải ${answer}` : ""}. Thử hết thì có 2ⁿ cách.`, `Largest of group 1 is ${Math.max(...g1)}, smallest of group 2 is ${Math.min(...g2)}: <b>${bad}</b>${bad > answer ? `, not ${answer}` : ""}. Trying all means 2ⁿ ways.`] : ["Thử hết thì có <b>2ⁿ</b> cách.", "Trying all means <b>2ⁿ</b> ways."], { half: h });
    push(2, ["Luôn là khoảng cách giữa hai số", "It is always a distance of two numbers"], ["Nên không thể nhỏ hơn khoảng cách nhỏ nhất, vốn nằm giữa <b>hai số kề nhau khi đã sắp</b>.", "So it cannot beat the smallest distance, which lies between <b>sorted neighbours</b>."], { ln: true, lines: [0] });
    T.forEach((t) => push(2, [`Cắt giữa ${S[t.i]} và ${S[t.i + 1]}: ${t.d}`, `Cut between ${S[t.i]} and ${S[t.i + 1]}: ${t.d}`], t.up ? ["Bên trái là nhóm 1, bên phải là nhóm 2. <b>Nhỏ nhất đến giờ</b>.", "Left is group 1, right is group 2. <b>The smallest so far</b>."] : [`Không nhỏ hơn ${t.b}.`, `Not below ${t.b}.`], { ln: true, cut: t.i, up: t.up, b: t.b, on: true, lines: [1, 2] })); if (!sm) push(2, ["Quét các cặp kề nhau", "Scan the neighbours"], ["Giữ hiệu nhỏ nhất.", "Keep the smallest difference."], { lines: [1, 2] });
    end([`Giá trị nhỏ nhất: <b>${num(answer)}</b>.`, `The smallest value: <b>${numE(answer)}</b>.`], ["Sắp xếp là nặng nhất: <b>O(n log n)</b>.", "Sorting dominates: <b>O(n log n)</b>."], ["Tìm <b>chặn dưới</b> trước, rồi chỉ ra một cách đạt đúng nó.", "Find a <b>lower bound</b> first, then show a way to reach it."], { ln: true, cut: w, lines: [3] });
    return { answer, steps, A, S, sm, n, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, S, sm, n, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { cells("a", A, (_, i) => (st.half ? (i < st.half ? "g0" : "g1") : ""), { max: 44, idx: false }); if (st.ln) { const lo = S[0], hi = Math.max(S[n - 1], lo + 1), X = (v) => 24 + ((v - lo) / (hi - lo)) * (W - 48), Y = y + 62; g.line("ax", 10, Y, W - 10, Y, { c: "soft", w: 1.6 }); const lv = {}; S.forEach((v, i) => { const x = X(v); g.line("t" + i, x, Y - 5, x, Y + 5, { c: "soft", w: 1.6 }); lv[i] = [x]; }); let px = -99; S.forEach((v, i) => { const x = Math.max(lv[i][0], px + 24); px = x; lv[i][0] = x; }); let ov = Math.max(0, px - (W - 14)); for (let i = n - 1; i >= 0 && ov > 0; i--) { const lim = i === n - 1 ? W - 14 : lv[i + 1][0] - 24; lv[i][0] = Math.min(lv[i][0], lim); } S.forEach((v, i) => g.box("s" + i, lv[i][0], Y - 20, 22, 22, { t: String(v), size: 12, bold: true, r: 11, ...look(st.cut != null ? (i <= st.cut ? "g0" : "g1") + (i === st.cut || i === st.cut + 1 ? "!" : "") : "") })); if (st.cut != null) { const a = X(S[st.cut]), b = X(S[st.cut + 1]); g.line("g", a, Y + 12, b === a ? a + 1 : b, Y + 12, { c: "g2", w: 5 }); g.text("gt", Math.max(16, Math.min(W - 16, (a + b) / 2)), Y + 28, String(S[st.cut + 1] - S[st.cut]), { size: 14, bold: true, c: "g2" }); } y = Y + 44; note("nn", st.cut != null ? ["xanh: nhóm 1; cam: nhóm 2", "blue: group 1; orange: group 2"] : ["các số trên trục, từ nhỏ tới lớn", "the numbers in order on a line"], { size: 12.5 }); } else if (st.half) note("nn", ["xanh: nhóm 1; cam: nhóm 2", "blue: group 1; orange: group 2"], { size: 12.5 }); if (st.on) chips("z", [[`tốt nhất: ${st.b}`, `best: ${st.b}`]], () => (st.up ? "g3!" : "g3"), { size: 13 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
