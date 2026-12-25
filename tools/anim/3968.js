const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3968, Maximum Manhattan Distance After All Moves. The order of the moves never matters, so walk the fixed ones first; then each free move can always add exactly 1 to the distance by pushing further the same way. Viewers play, pause, step or scrub, switch language, change speed and try random walks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["R_ULU_R"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["L_D_"] },
    ex1: { name: ["Đi rồi lại về", "There and back"], input: ["UUDD__"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => "UDLR__"[r(0, 5)]).join("")];
  },
  code: [
    ["ngang = |số R − số L|", "across = |count of R − count of L|"],
    ["dọc = |số U − số D|", "along = |count of U − count of D|"],
    ["tự_do = số dấu _", "free = count of _"],
    ["return ngang + dọc + tự_do", "return across + along + free"],
  ],

  record([S]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const V = { U: [0, 1], D: [0, -1], L: [-1, 0], R: [1, 0] }, fix = [...S].filter((c) => c !== "_"), f = S.length - fix.length, P = [[0, 0]]; fix.forEach((c) => { const [a, b] = P.at(-1); P.push([a + V[c][0], b + V[c][1]]); }); const nf = fix.length, [a0, b0] = P[nf], ds = Math.abs(a0) + Math.abs(b0), Q = [];
    for (let i = 0; i < Math.min(f, 12); i++) { const [a, b] = P.at(-1), c = a ? (a > 0 ? "R" : "L") : b ? (b > 0 ? "U" : "D") : "R"; Q.push(c); P.push([a + V[c][0], b + V[c][1]]); }
    const answer = ds + f, N = { U: ["lên", "up"], D: ["xuống", "down"], L: ["trái", "left"], R: ["phải", "right"] }, cnt = (c) => fix.filter((x) => x === c).length, pt = (p) => `(${p[0]}, ${p[1]})`.replace(/-/g, "−"), dist = (p) => Math.abs(p[0]) + Math.abs(p[1]);
    push(0, ["Đi từng bước từ gốc tọa độ", "Walk step by step from the origin"], [`U lên, D xuống, L trái, R phải. Dấu <b>_</b> thì được tự chọn hướng. Ở đây có <b>${f}</b> dấu _.`, `U up, D down, L left, R right. A <b>_</b> lets us choose the direction. Here there ${f === 1 ? "is" : "are"} <b>${f}</b>.`], { to: 0 });
    push(0, ["Kết thúc xa gốc nhất", "End as far away as possible"], [`Khoảng cách tính theo số bước ngang cộng dọc. Xa nhất là <b>${answer}</b>.`, `Distance counts steps across plus steps along. The farthest is <b>${answer}</b>.`], { to: f < 13 ? nf + f : nf });
    push(1, ["Thử mọi hướng cho dấu _?", "Try every direction for each _?"], [`Mỗi dấu có 4 hướng, ${f} dấu là 4^${f} cách. Với 100.000 dấu thì <b>không thể</b>.`, `Each has 4 directions, so ${f} of them make 4^${f} ways. With 100,000 it is <b>hopeless</b>.`], { to: 0 });
    push(1, ["Phải giữ đúng thứ tự?", "Must we keep the order?"], ["Không cần: điểm cuối chỉ là <b>tổng các bước</b>, đảo thứ tự vẫn tới đúng chỗ đó. Vậy cứ đi các bước cố định trước.", "No: the end point is just <b>the sum of the steps</b>, whatever their order. So walk the fixed ones first."], { to: 0, sorted: true });
    if (nf) push(2, ["Bắt đầu với các bước cố định", "Start with the fixed moves"], ["Bước ngược hướng <b>triệt tiêu nhau</b>: U với D, L với R.", "Opposite moves <b>cancel out</b>: U with D, L with R."], { to: 0, sorted: true, lines: [0, 1] });
    fix.slice(0, 7).forEach((c, i) => push(2, [`Bước ${c}: tới ${pt(P[i + 1])}`, `Move ${c}: to ${pt(P[i + 1])}`], [`Đi ${N[c][0]} một ô. Khoảng cách <b>${dist(P[i + 1])}</b>.`, `One step ${N[c][1]}. Distance <b>${dist(P[i + 1])}</b>.`], { to: i + 1, sorted: true, cur: i, lines: [c === "L" || c === "R" ? 0 : 1] }));
    if (fix.length > 7) push(2, [`Các bước còn lại: tới ${pt(P[nf])}`, `The other moves: to ${pt(P[nf])}`], [`Khoảng cách <b>${ds}</b>.`, `Distance <b>${ds}</b>.`], { to: nf, sorted: true, cur: nf - 1, lines: [0, 1] });
    Q.slice(0, 5).forEach((c, i) => { const p = P[nf + i], e = P[nf + i + 1]; push(2, [`Dấu _ thứ ${i + 1}: chọn ${c}`, `Free move ${i + 1}: choose ${c}`], [p[0] || p[1] ? `Đang lệch về phía ${N[c][0]}, <b>đi tiếp phía đó</b>: khoảng cách ${dist(p)} thành <b>${dist(e)}</b>.` : `Đang ở gốc, hướng nào cũng thêm 1: khoảng cách thành <b>${dist(e)}</b>.`, p[0] || p[1] ? `We already lean ${N[c][1]}, so <b>push further</b>: distance ${dist(p)} becomes <b>${dist(e)}</b>.` : `At the origin any direction adds 1: distance becomes <b>${dist(e)}</b>.`], { to: nf + i + 1, sorted: true, cur: nf + i, lines: [2] }); });
    push(2, ["Không thể tốt hơn", "It cannot be better"], [`Một bước đổi khoảng cách <b>nhiều nhất 1</b>, và dấu _ nào cũng đạt được. Vậy ${ds} + ${f} = <b>${answer}</b>.`, `One step changes the distance by <b>at most 1</b>, and each _ achieves it. So ${ds} + ${f} = <b>${answer}</b>.`], { to: f < 13 ? nf + f : nf, sorted: true, sum: true, lines: [3] });
    end([`Xa nhất là <b>${answer}</b>.`, `The farthest is <b>${answer}</b>.`], ["Đếm chữ <b>một lượt</b>.", "Count the letters in <b>one pass</b>."], ["Chỉ ra <b>không thể hơn X</b>, rồi chỉ ra một cách đạt đúng X.", "Show that <b>nothing beats X</b>, then show one way to reach X."], { to: f < 13 ? nf + f : nf, sorted: true, sum: true, lines: [3] });
    return { answer, steps, S, fix, Q, P, nf, f, ds };
  },

  draw(st, g, { S, fix, Q, P, nf, f, ds, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const L = st.sorted ? [...fix, ...Array(f).fill("_")] : [...S]; chips("s", L.map((c, i) => (st.sorted && i >= nf && i < st.to ? Q[i - nf] : c)), (v, i) => (i === st.cur ? (i >= nf ? "g1!" : "g0!") : st.sorted ? (i < st.to ? (i >= nf ? "g1" : "g0") : i >= nf ? "g1~" : "") : L[i] === "_" ? "g1~" : ""), { size: 16, min: 32 });
    const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), x0 = Math.min(-1, ...xs), x1 = Math.max(1, ...xs), y0 = Math.min(-1, ...ys), y1 = Math.max(1, ...ys), c = Math.min(38, (W - 40) / (x1 - x0 + .5), 190 / (y1 - y0)), top = y + 14, X = (a) => W / 2 + (a - (x0 + x1) / 2) * c, Y = (b) => top + (y1 - b) * c;
    for (let a = x0; a <= x1; a++) g.line("v" + a, X(a), Y(y1), X(a), Y(y0), { c: a ? "line" : "soft", w: a ? 1 : 1.8 }); for (let b = y0; b <= y1; b++) g.line("h" + b, X(x0), Y(b), X(x1), Y(b), { c: b ? "line" : "soft", w: b ? 1 : 1.8 });
    const seen = {}; P.slice(1, st.to + 1).forEach((p, i) => { const q = P[i], id = [q, p].map(String).sort().join("|"), k = (seen[id] = (seen[id] || 0) + 1) - 1, o = k * 5, dx = q[1] !== p[1] ? o : 0, dy = q[0] !== p[0] ? o : 0; g.line("p" + i, X(q[0]) + dx, Y(q[1]) + dy, X(p[0]) + dx, Y(p[1]) + dy, { c: i >= nf ? "g1" : "g0", w: 4, arrow: i === st.to - 1 }); });
    g.box("o", X(0), Y(0), 13, 13, { r: 7, c: "soft", fill: "solid" }); if (st.to) g.box("e", X(P[st.to][0]), Y(P[st.to][1]), 15, 15, { r: 8, c: "g2", fill: "solid" });
    y = Y(y0) + 14; const e = P[st.to]; if (st.to) chips("d", [[`khoảng cách ${Math.abs(e[0]) + Math.abs(e[1])}`, `distance ${Math.abs(e[0]) + Math.abs(e[1])}`]], () => (Math.abs(e[0]) + Math.abs(e[1]) === answer ? "g2" : "")); note("n", ["xanh: bước cố định; cam: dấu _ tự chọn", "blue: fixed moves; orange: free moves"], { size: 13 });
    if (st.sum) chips("f", [`${ds} + ${f} = ${answer}`], () => "g3"); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
