const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 470, Implement Rand10() Using Rand7(). Two rolls pick one cell of a seven by seven table, and all 49 cells are equally likely. Forty of them share out evenly over ten numbers, and the nine left over are not wasted, they save one roll next time. Viewers play, pause, step or scrub, switch language, change speed and try random sequences of rolls from 1 to 7.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 7, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 5]] },
    ex1: { name: ["Bị loại hai lần", "Rejected twice"], input: [[7, 7, 6, 4]] },
  },
  input: (args) => [[3, 5]],
  expected: (c) => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 6), () => r(1, 7))];
  },
  code: [
    ["a = (rand7() − 1) · 7 + rand7()          (đều trong 1 … 49)", "a = (rand7() − 1) · 7 + rand7()          (even over 1 … 49)"],
    ["a ≤ 40:     trả về 1 + (a − 1) mod 10", "a ≤ 40:     return 1 + (a − 1) mod 10"],
    ["a = (a − 41) · 7 + rand7()          (đều trong 1 … 63)", "a = (a − 41) · 7 + rand7()          (even over 1 … 63)"],
    ["a ≤ 60:     trả về 1 + (a − 1) mod 10", "a ≤ 60:     return 1 + (a − 1) mod 10"],
    ["a = (a − 61) · 7 + rand7()          (đều trong 1 … 21)", "a = (a − 61) · 7 + rand7()          (even over 1 … 21)"],
    ["a ≤ 20:     trả về 1 + (a − 1) mod 10;     không thì làm lại từ đầu", "a ≤ 20:     return 1 + (a − 1) mod 10;     otherwise start over"],
  ],

  record([Z]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    for (const [t, k] of [[49, 40], [63, 60], [21, 20]]) { const c = Array(11).fill(0); for (let a = 1; a <= k; a++) c[1 + ((a - 1) % 10)]++; if (c.slice(1).some((v) => v !== k / 10) || k > t) throw new Error("not even"); } let q = 0; const roll = () => (q < Z.length ? Z[q++] : (q++, 1)), S = []; let answer = 0, rnd = 0; const at = (o) => S.push({ ...o, u: q }); while (!answer) { let i = roll(), j = roll(), a = (i - 1) * 7 + j; at({ g: 0, i, j, a, rnd }); if (a <= 40) { answer = 1 + ((a - 1) % 10); break; } i = a - 40; j = roll(); a = (i - 1) * 7 + j; at({ g: 1, i, j, a, pv: i + 40 }); if (a <= 60) { answer = 1 + ((a - 1) % 10); break; } i = a - 60; j = roll(); a = (i - 1) * 7 + j; at({ g: 2, i, j, a, pv: i + 60 }); if (a <= 20) { answer = 1 + ((a - 1) % 10); break; } rnd++; } const R = [...Z]; while (R.length < q) R.push(1);
    push(0, ["Từ xúc xắc 7 mặt, làm ra số từ 1 tới 10", "From a 7-sided die, make 1 to 10"], ["Chỉ có <b>rand7()</b>, cho số đều từ 1 tới 7. Viết <b>rand10()</b>: mỗi số từ 1 tới 10 phải có khả năng <b>đúng 1/10</b>.", "All you have is <b>rand7()</b>, even over 1 to 7. Write <b>rand10()</b>: each number from 1 to 10 must have a chance of <b>exactly 1/10</b>."], { m: "", u: 0 });
    push(0, [`Ví dụ tung ${R.slice(0, q).join(", ")} thì ra ${answer}`, `For example rolls ${R.slice(0, q).join(", ")} give ${answer}`], [`Ở đây cần ${q} lần tung.`, `That took ${q} rolls.`], { m: "", u: q });
    push(1, ["Cộng hai lần tung lại?", "Add two rolls?"], ["<b>Không đều</b>: tổng 8 có tới 7 ô, tổng 2 chỉ có 1 ô. Cộng, nhân hay lấy dư trực tiếp đều làm lệch như vậy.", "<b>Not even</b>: a sum of 8 has 7 cells, a sum of 2 just one. Adding, multiplying or taking remainders directly all skew the result."], { m: "sum", u: 0 });
    push(2, ["Hai lần tung chọn một ô trong bảng", "Two rolls pick one cell"], ["Lần đầu chọn hàng, lần sau chọn cột. 49 ô đánh số 1 tới 49, <b>ô nào cũng như ô nào</b>.", "The first roll picks the row, the second the column. The cells are numbered 1 to 49 and <b>all are equally likely</b>."], { m: "idx", u: 0, lines: [0] });
    push(2, ["Giữ 40 ô, chia đều cho 10 số", "Keep 40 cells, share them over 10 numbers"], ["Mỗi số từ 1 tới 10 được <b>đúng 4 ô</b>. Chín ô đỏ thì không chia đều được, rơi vào đó phải tung tiếp.", "Each number from 1 to 10 gets <b>exactly 4 cells</b>. The nine red ones cannot be shared evenly; landing there means rolling on."], { m: "g0", u: 0, lines: [1] });
    S.forEach((t) => { const lim = [40, 60, 20][t.g], ok = t.a <= lim, res = 1 + ((t.a - 1) % 10); if (t.g === 0) push(2, [`Tung ${t.i} và ${t.j}: ô ${t.a}`, `Rolls ${t.i} and ${t.j}: cell ${t.a}`], [`(${t.i} − 1) · 7 + ${t.j} = <b>${t.a}</b>. ${ok ? `Không quá 40: trả về <b>${res}</b>.` : "Quá 40: <b>bị loại</b>."}`, `(${t.i} − 1) · 7 + ${t.j} = <b>${t.a}</b>. ${ok ? `At most 40: return <b>${res}</b>.` : "Above 40: <b>rejected</b>."}`], { m: "g0", u: t.u, i: t.i, j: t.j, ok, lines: [0, 1] }); else push(2, [`Dùng lại phần bị loại, tung thêm ${t.j}`, `Reuse the leftover, roll ${t.j}`], [`${t.pv} là ô bị loại <b>thứ ${t.i}</b>, trong ${t.g === 1 ? 9 : 3} ô đều nhau. Ghép với lần tung mới thành bảng ${t.g === 1 ? "9 × 7 = 63" : "3 × 7 = 21"} ô: được ô <b>${t.a}</b>. ${ok ? `Trả về <b>${res}</b>.` : "Lại bị loại."}`, `${t.pv} is leftover cell <b>number ${t.i}</b> out of ${t.g === 1 ? 9 : 3} equal ones. With a new roll that makes a table of ${t.g === 1 ? "9 × 7 = 63" : "3 × 7 = 21"} cells: cell <b>${t.a}</b>. ${ok ? `Return <b>${res}</b>.` : "Rejected again."}`], { m: "g" + t.g, u: t.u, i: t.i, j: t.j, ok, lines: t.g === 1 ? [2, 3] : [4, 5] }); });
    { const f = S[S.length - 1]; end([`Lần này ra <b>${answer}</b>, sau ${q} lần tung.`, `This time it is <b>${answer}</b>, after ${q} rolls.`], ["Trung bình khoảng <b>2,19</b> lần tung; nếu vứt phần bị loại thì 2,45 lần.", "On average about <b>2.19</b> rolls; throwing the leftovers away it would be 2.45."], ["Dựng một khoảng <b>đều và đủ lớn</b>, giữ phần chia hết, <b>loại phần dư</b>.", "Build a range that is <b>even and large enough</b>, keep the divisible part, <b>reject the rest</b>."], { m: "g" + f.g, u: q, i: f.i, j: f.j, ok: true }); }
    return { answer, steps, R, q, answer };
  },

  draw(st, g, { R, q, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const m = st.m, rows = m === "g1" ? 9 : m === "g2" ? 3 : 7, lim = m === "g1" ? 60 : m === "g2" ? 20 : 40, pal = ["g0", "g1", "g2", "g3", "g4"]; chips("r", R.slice(0, Math.max(q, 1)).map((v, i) => (i < st.u ? String(v) : "?")), (v, i) => (i < st.u ? "g3" : "soft"), { size: 15, h: 28, min: 30 }); y += 2; const T = Array.from({ length: rows }, (_, i) => Array.from({ length: 7 }, (_, j) => { const a = i * 7 + j + 1; return m === "" ? "" : m === "sum" ? String(i + j + 2) : m === "idx" ? String(a) : a <= lim ? String(((a - 1) % 10) + 1) : "✗"; })); table("t", T, (v, i, j) => { const on = st.i === i + 1 && st.j === j + 1; if (m === "") return "line"; if (m === "sum") return v === "8" ? "red!" : v === "2" ? "g0!" : ""; if (m === "idx") return "g0"; if (v === "✗") return "red" + (on ? "#" : ""); const c = pal[(+v - 1) % 5]; return on ? "g2#" : st.i ? (on ? c : c + "-") : c; }, { top: ["1", "2", "3", "4", "5", "6", "7"], side: Array.from({ length: rows }, (_, i) => (m === "g1" ? String(41 + i) : m === "g2" ? String(61 + i) : String(i + 1))), sw: 24, max: 42, h: m === "g1" ? 26 : 32, size: 15 });
    if (st.done) ans([String(answer), String(answer)]);
    g.text("floor", 0, y, "");
  },
};
