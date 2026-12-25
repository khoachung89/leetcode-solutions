const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2567, Minimum Score by Changing Two Elements. The two changed numbers can copy one that is kept, so the smallest gap becomes 0 and only the width of the kept ones counts. Only the ends are worth changing, which leaves three choices. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[9, 2, 14, 8, 10, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 4, 7, 8, 5]] },
    ex1: { name: ["Chỉ có ba số", "Only three numbers"], input: [[1, 4, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 8), () => r(1, 20))];
  },
  code: [
    ["sắp A tăng dần", "sort A"],
    ["bỏ hai số lớn nhất:     A[n − 3] − A[0]", "drop the two largest:     A[n − 3] − A[0]"],
    ["bỏ mỗi đầu một số:     A[n − 2] − A[1]", "drop one at each end:     A[n − 2] − A[1]"],
    ["bỏ hai số nhỏ nhất:     A[n − 1] − A[2]", "drop the two smallest:     A[n − 1] − A[2]"],
    ["trả về số nhỏ nhất trong ba", "return the smallest of the three"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [...A].sort((a, b) => a - b), n = S.length, V = [S[n - 3] - S[0], S[n - 2] - S[1], S[n - 1] - S[2]], answer = Math.min(...V), bi = V.indexOf(answer), sm = n <= 10 && S[n - 1] < 1000; let md = Infinity; for (let i = 1; i < n; i++) md = Math.min(md, S[i] - S[i - 1]); const nm = [["bỏ hai số lớn nhất", "drop the two largest"], ["bỏ mỗi đầu một số", "drop one at each end"], ["bỏ hai số nhỏ nhất", "drop the two smallest"]];
    push(0, ["Đổi hai số để điểm nhỏ nhất", "Change two numbers for the lowest score"], ["Điểm = <b>khoảng cách lớn nhất</b> + <b>khoảng cách nhỏ nhất</b> giữa hai số trong mảng.", "Score = <b>largest gap</b> + <b>smallest gap</b> between two numbers of the array."], { raw: true });
    push(0, [`Nhỏ nhất là ${num(answer)}`, `The lowest is ${numE(answer)}`], [`Lúc đầu điểm là ${num(S[n - 1] - S[0])} + ${num(md)} = ${num(S[n - 1] - S[0] + md)}.`, `At first the score is ${numE(S[n - 1] - S[0])} + ${numE(md)} = ${numE(S[n - 1] - S[0] + md)}.`], { w: bi, ok: true });
    push(1, ["Thử mọi cặp và mọi giá trị mới?", "Try all pairs and new values?"], ["Có <b>quá nhiều</b> giá trị mới. Hãy xem số bị đổi nên thành số nào.", "There are <b>far too many</b> new values. Think about what a changed number should become."], { raw: true });
    push(2, ["Cho nó bằng một số được giữ", "Copy a number that stays"], ["Khoảng cách nhỏ nhất thành <b>0</b>. Điểm chỉ còn là <b>độ rộng</b> của các số được giữ.", "The smallest gap becomes <b>0</b>. The score is just <b>the width</b> of the numbers kept."], { lines: [0] });
    let b = Infinity; V.forEach((v, i) => { const up = v < b; if (up) b = v; push(2, [`${nm[i][0][0].toUpperCase() + nm[i][0].slice(1)}: ${num(v)}`, `${nm[i][1][0].toUpperCase() + nm[i][1].slice(1)}: ${numE(v)}`], [`Còn từ ${num(S[i])} đến ${num(S[n - 3 + i])}: rộng <b>${num(v)}</b>.${up ? " Nhỏ nhất đến giờ." : ""}`, `From ${numE(S[i])} to ${numE(S[n - 3 + i])}: width <b>${numE(v)}</b>.${up ? " The smallest so far." : ""}`], { w: i, ok: up, k: i + 1, lines: [i + 1] }); });
    push(2, ["Vì sao chỉ có ba cách?", "Why only three choices?"], ["Đổi số ở giữa <b>không làm hẹp</b> khoảng. Chỉ bỏ các số ở hai đầu mới có ích.", "Changing a middle number <b>does not narrow</b> the range. Only the ends help."], { w: bi, ok: true, k: 3, lines: [4] });
    end([`Điểm nhỏ nhất: <b>${num(answer)}</b>.`, `The lowest score: <b>${numE(answer)}</b>.`], ["Sắp xếp: <b>O(n log n)</b>. Tìm ba số mỗi đầu thì O(n).", "Sorting: <b>O(n log n)</b>. Finding three at each end: O(n)."], ["Được đổi vài số? Nghĩ là <b>bỏ hẳn</b> chúng ở hai đầu dãy đã sắp.", "May change a few? Think of <b>dropping</b> them from the ends of the sorted list."], { w: bi, ok: true, k: 3, lines: [4] });
    return { answer, steps, A, S, V, n, sm, bi, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, S, V, n, sm, bi, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const w = st.w, inn = (i) => w == null || (i >= w && i <= n - 3 + w), C = cells("a", st.raw ? A : S, (_, i) => (w == null ? "" : inn(i) ? (st.ok ? "g2" : "g1") + (i === w || i === n - 3 + w ? "!" : "") : "red-"), { max: 44, idx: false }); if (!st.raw) { const x0 = 26, x1 = W - 26, X = (v) => x0 + (v - S[0]) / Math.max(1, S[n - 1] - S[0]) * (x1 - x0), yy = y + 14; g.line("ax", x0, yy, x1, yy, { c: "soft", w: 1.6 }); if (w != null) g.line("rg", X(S[w]), yy, X(S[n - 3 + w]), yy, { c: st.ok ? "g2" : "g1", w: 6 }); S.forEach((v, i) => g.box("d" + i, X(v), yy, 11, 11, { r: 5, c: w == null ? "g0" : inn(i) ? (st.ok ? "g2" : "g1") : "red", fill: "solid" })); g.text("lo", x0, yy + 17, String(S[0]), { size: 12, c: "soft" }); if (S[n - 1] !== S[0]) g.text("hi", x1, yy + 17, String(S[n - 1]), { size: 12, c: "soft" }); y = yy + 30; } if (st.k) chips("v", V.map((v, i) => (i < st.k ? v : "?")), (_, i) => (i >= st.k ? "~" : i === w ? (st.ok ? "g2!" : "g1!") : ""), { size: 15, h: 28, min: 40 }); }
    if (st.done) ans([`điểm ${out}`, `score ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
