const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3498, Reverse Degree of a String. Give each letter its reversed alphabet value, 26 for a down to 1 for z, multiply it by its position counted from 1, and add everything up. Viewers play, pause, step or scrub, switch language, change speed and try random words of 3 to 6 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["code"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abc"] },
    ex1: { name: ["Đầu và cuối bảng chữ cái", "Both ends of the alphabet"], input: ["zaza"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => "abcdefghijklmnopqrstuvwxyz"[r(0, 25)]).join("")];
  },
  code: [
    "total = 0",
    "for i, c in enumerate(s):",
    "    value = 26 - (ord(c) - ord(\"a\"))",
    "    total += value * (i + 1)",
    "return total",
  ],

  record([S]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, V = [...S].map((c) => 26 - (c.charCodeAt(0) - 97)), M = V.map((v, i) => v * (i + 1)); let answer = 0; const back = "zyxwvutsrqponmlkjihgfedcba"; for (let i = 0; i < n; i++) for (let k = 0; k <= i; k++) answer += back.indexOf(S[i]) + 1; if (M.reduce((a, b) => a + b, 0) !== answer) throw new Error("formula differs from looking letters up");
    const sm = n <= 8, off = answer - V.reduce((a, b) => a + b, 0), q = (c) => `“${c}”`;
    push(0, ["Bảng chữ cái đếm ngược", "The alphabet counted backwards"], ["Ở đây a = 26, b = 25, …, z = 1. Nhân giá trị mỗi chữ với <b>vị trí</b> của nó (đếm từ 1) rồi cộng lại.", "Here a = 26, b = 25, …, z = 1. Multiply each letter’s value by its <b>position</b>, counted from 1, and add it all up."], { i: -1 });
    push(0, [`Kết quả: ${num(answer)}`, `The result: ${numE(answer)}`], sm ? [`${M.join(" + ")} = <b>${num(answer)}</b>.`, `${M.join(" + ")} = <b>${numE(answer)}</b>.`] : [`Cộng ${num(n)} tích.`, `Adding ${numE(n)} products.`], { i: -1 });
    push(1, ["Nhân luôn với chỉ số i?", "Multiply by the index i?"], [`Trong code chỉ số đếm từ 0, nên chữ đầu tiên bị nhân với 0 và mất hẳn. Kết quả là <b>${num(off)}</b>, không phải ${num(answer)}.`, `In code the index starts at 0, so the first letter is multiplied by 0 and vanishes. The result is <b>${numE(off)}</b>, not ${numE(answer)}.`], { i: n, bad: 1 });
    push(1, ["Hai công thức nhỏ", "Two small formulas"], ["Giá trị là <b>26 − (khoảng cách từ a)</b>. Vị trí là <b>i + 1</b>.", "The value is <b>26 − (distance from a)</b>. The position is <b>i + 1</b>."], { i: -1 });
    push(2, ["Tổng bắt đầu từ 0", "The total starts at 0"], ["Đi từng chữ, từ trái sang phải.", "Go letter by letter, from left to right."], { i: -1, m: 1, tot: 0, lines: [0] });
    let t = 0; if (sm) [...S].forEach((c, i) => { const o = t; t += M[i]; push(2, [`${q(c)}: ${V[i]} × ${i + 1} = ${M[i]}`, `${q(c)}: ${V[i]} × ${i + 1} = ${M[i]}`], [`${q(c)} cách a ${26 - V[i]} chữ: 26 − ${26 - V[i]} = <b>${V[i]}</b>. Tổng ${o} + ${M[i]} = <b>${t}</b>.`, `${q(c)} is ${26 - V[i]} letter${es(26 - V[i])} after a: 26 − ${26 - V[i]} = <b>${V[i]}</b>. Total ${o} + ${M[i]} = <b>${t}</b>.`], { i, m: 1, tot: t, lines: [1, 2, 3] }); }); else push(2, ["Cộng dồn hết chuỗi", "Add up the whole string"], [`${num(n)} chữ.`, `${numE(n)} letters.`], { i: n, lines: [1, 2, 3] });
    end([`Tổng là <b>${num(answer)}</b>.`, `The total is <b>${numE(answer)}</b>.`], ["Một lượt qua chuỗi: <b>O(n)</b>.", "One pass over the string: <b>O(n)</b>."], ["Đề đếm từ 1 còn code đếm từ 0: luôn thử tay <b>phần tử đầu tiên</b>. Đổi chữ thành số bằng cách trừ mã của “a”.", "The problem counts from 1 and code from 0: always try the <b>first element</b> by hand. Turn letters into numbers by subtracting the code of “a”."], { i: n, m: 1, tot: answer });
    return { answer, steps, S, V, M, sm };
  },

  draw(st, g, { S, V, M, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi không tiện vẽ)", "(string not practical to draw)"]); else { const n = S.length, sh = (j) => j <= st.i, f = (F) => V.map((v, j) => (sh(j) ? F(v, j) : ""));
    table("t", [[...S], f((v) => v), V.map((_, j) => (st.bad ? j : j + 1)), f((v, j) => (st.bad ? v * j : M[j]))], (v, i, j) => (i === 0 ? (j === st.i ? "g1!" : "g0") : i === 2 ? (st.bad ? "red" : j === st.i ? "g1" : "g3") : !sh(j) ? "line~" : i === 3 ? (st.bad ? "red" : j === st.i ? "g2!" : "g2") : j === st.i ? "g1" : "g0"), { side: [["chữ", "letter"], ["giá trị", "value"], st.bad ? ["× chỉ số", "× index"] : ["× vị trí", "× position"], ["= tích", "= product"]], sw: 76, max: 54, h: 38, size: 19 });
    y += 4; if (st.m && !st.done) note("s", [`tổng: ${st.tot}`, `total: ${st.tot}`], { size: 16, bold: true, c: "g2" }); }
    const an = String(answer); if (st.done) ans([an.replace(/\B(?=(\d{3})+(?!\d))/g, "."), an.replace(/\B(?=(\d{3})+(?!\d))/g, ",")]);
    g.text("floor", 0, y, "");
  },
};
