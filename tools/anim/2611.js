const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2611, Mice and Cheese. Let the second mouse eat everything, then hand over exactly k pieces. Each hand-over changes the total by the difference of the two rewards, whatever else happens, so take the k largest differences. Viewers play, pause, step or scrub, switch language, change speed and try random two short reward rows.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 6, 5, 3, 4], [9, 2, 4, 1, 7], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 3, 4], [4, 4, 1, 1], 2] },
    ex1: { name: ["Buộc phải chịu lỗ", "Forced to take a loss"], input: [[5], [9], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 7); return [arr(n, () => r(1, 9)), arr(n, () => r(1, 9)), r(0, n)];
  },
  code: [
    ["tổng = tổng điểm nếu chuột 2 ăn hết", "total = the reward if mouse 2 eats everything"],
    ["lời[i] = điểm chuột 1 − điểm chuột 2          (khi chuyển miếng i)", "gain[i] = mouse 1's reward − mouse 2's          (moving piece i)"],
    ["sắp lời giảm dần", "sort the gains in decreasing order"],
    ["cộng k số lời đầu tiên vào tổng          (kể cả số âm)", "add the first k gains to the total          (even negative ones)"],
    ["trả về tổng", "return total"],
  ],

  record([A, B, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 8 && A.every((v) => v < 1000), D = A.map((v, i) => v - B[i]), base = B.reduce((x, v) => x + v, 0), od = D.map((_, i) => i).sort((a, b) => D[b] - D[a] || a - b), T = []; let answer = base; for (let q = 0; q < k; q++) { answer += D[od[q]]; if (sm) T.push({ i: od[q], q, tot: answer }); } const top = A.map((_, i) => i).sort((a, b) => A[b] - A[a] || a - b).slice(0, k), nv = base + top.reduce((s, i) => s + D[i], 0), all = od.slice(0, k);
    push(0, ["Hai con chuột chia phô mai", "Two mice share the cheese"], [`Mỗi miếng do một con ăn, điểm hai con khác nhau. Chuột 1 ăn <b>đúng ${num(k)} miếng</b>. Tìm tổng điểm lớn nhất.`, `One mouse eats each piece, for different rewards. Mouse 1 eats <b>exactly ${numE(k)}</b>. Find the largest total.`], {});
    push(0, [`Lớn nhất là ${num(answer)}`, `The largest is ${numE(answer)}`], ["Ô xanh lá là con được ăn miếng đó.", "Green shows who eats each piece."], { S: sm ? all : [], pick: true });
    push(1, ["Chuột 1 chọn miếng ngon nhất?", "Mouse 1 takes its favourites?"], nv < answer ? [`Được <b>${num(nv)}</b>, thua ${num(answer)}: có miếng chuột 2 còn thích hơn.`, `That gives <b>${numE(nv)}</b>, less than ${numE(answer)}: mouse 2 may like it even more.`] : [`Ở đây cũng được ${num(nv)}, nhưng quên mất <b>chuột 2 mất gì</b>.`, `It also gives ${numE(nv)} here, but it ignores <b>what mouse 2 loses</b>.`], { S: sm ? top : [], pick: true, bad: true });
    push(2, ["Chuột 2 ăn hết trước", "Let mouse 2 eat it all first"], [`Được <b>${num(base)}</b>. Chuyển miếng i sang chuột 1 thì tổng đổi đúng <b>điểm 1 − điểm 2</b>.`, `That is <b>${numE(base)}</b>. Moving piece i to mouse 1 changes it by exactly <b>reward 1 − reward 2</b>.`], { S: [], pick: true, D: true, tot: base, lines: [0, 1] });
    T.forEach((t) => push(2, [`Chuyển miếng ${t.i}: ${D[t.i] < 0 ? "−" : "+"}${Math.abs(D[t.i])}`, `Move piece ${t.i}: ${D[t.i] < 0 ? "−" : "+"}${Math.abs(D[t.i])}`], D[t.i] < 0 ? [`Lỗ, nhưng phải đủ ${k} miếng. Đây là <b>lỗ ít nhất</b>. Tổng ${t.tot}.`, `A loss, but ${k} are required. It is <b>the smallest loss</b>. Total ${t.tot}.`] : [`Số lời lớn nhất còn lại. Tổng <b>${t.tot}</b>.`, `The largest gain left. Total <b>${t.tot}</b>.`], { S: od.slice(0, t.q + 1), pick: true, D: true, cur: t.i, tot: t.tot, lines: [2, 3] })); if (!T.length) push(2, k ? ["Lấy k số lời lớn nhất", "Take the k largest gains"] : ["Không phải chuyển miếng nào", "Nothing to move"], k ? ["Các miếng không ảnh hưởng nhau.", "Pieces do not affect each other."] : ["k = 0: chuột 2 ăn hết.", "k = 0: mouse 2 eats everything."], { S: [], pick: true, D: true, tot: base, lines: [2, 3] });
    end([`Tổng điểm lớn nhất: <b>${num(answer)}</b>.`, `The largest total: <b>${numE(answer)}</b>.`], ["Sắp xếp n số lời: <b>O(n log n)</b>.", "Sort n gains: <b>O(n log n)</b>."], ["Chia đồ cho hai bên? Đặt <b>một mốc</b>, rồi xếp theo <b>phần chênh</b>.", "Splitting between two? Fix <b>a baseline</b>, then rank by <b>the difference</b>."], { S: sm ? all : [], pick: true, D: true, tot: answer, lines: [4] });
    return { answer, steps, A, B, D, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, B, D, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(too much data to draw)"]); else { const S = st.S || [], f = (v) => (v > 0 ? "+" : "") + String(v).replace("-", "−"); table("t", [A, B], (v, i, j) => (!st.pick ? (i ? "g3" : "g0") : (i === 0) === S.includes(j) ? (st.bad && i === 0 ? "red!" : j === st.cur ? "g2!" : "g2") : "-"), { top: A.map((_, i) => String(i)), side: [["chuột 1", "mouse 1"], ["chuột 2", "mouse 2"]].map((q) => g.t(q)), sw: 60, max: 44, h: 34, size: 16 }); if (st.D) { table("d", [D.map(f)], (v, _, j) => (j === st.cur ? (D[j] < 0 ? "red!" : "g1!") : S.includes(j) ? "g1" : ""), { side: [g.t(["số lời", "gain"])], sw: 60, max: 44, h: 30, size: 14 }); chips("z", [[`tổng: ${st.tot}`, `total: ${st.tot}`]], () => "g2", { size: 13 }); } else note("n", ["mỗi cột: một miếng phô mai", "each column: one piece of cheese"], { size: 12.5 }); }
    if (st.done) ans([`${out} điểm`, `total ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
