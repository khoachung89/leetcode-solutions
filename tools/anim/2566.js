const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2566, Maximum Difference by Remapping a Digit. For the largest number, turn the first digit that is not 9 into 9. For the smallest, turn the leading digit into 0. Every copy of the chosen digit changes. Viewers play, pause, step or scrub, switch language, change speed and try random numbers with 2 to 6 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [91891] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [11891] },
    ex1: { name: ["Toàn số 9", "All nines"], input: [999] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const D = arr(r(2, 6), (i) => [9, 1, r(1, 9), r(0, 9)][r(0, 3)]); return [+D.join("") || 1];
  },
  code: [
    "s = str(num)",
    "hi = s",
    "for c in s:",
    "    if c != \"9\":",
    "        hi = s.replace(c, \"9\")",
    "        break",
    "lo = s.replace(s[0], \"0\")",
    "return int(hi) - int(lo)",
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const s = String(N), n = s.length, p = [...s].findIndex((c) => c !== "9"), hi = p < 0 ? s : s.replaceAll(s[p], "9"), lo = s.replaceAll(s[0], "0"), answer = +hi - +lo; let mx = -1, mn = Infinity;
    for (let a = 0; a < 10; a++) for (let b = 0; b < 10; b++) { const v = +s.replaceAll(String(a), String(b)); mx = Math.max(mx, v); mn = Math.min(mn, v); } if (mx - mn !== answer) throw new Error("recorded run differs from all 100 remappings");
    const cp = (c) => [...s].filter((x) => x === c).length, one = p < 0 ? N : +(s.slice(0, p) + "9" + s.slice(p + 1)), many = p >= 0 && cp(s[p]) > 1;
    push(0, [`Thay một chữ số của ${num(N)}`, `Remap one digit of ${numE(N)}`], ["Chọn một chữ số rồi đổi <b>mọi bản sao</b> của nó thành một chữ số khác. Làm một lần để được số lớn nhất, một lần để được số nhỏ nhất. Hai số đó cách nhau bao nhiêu?", "Pick a digit and change <b>every copy</b> of it into another digit. Do it once for the largest number and once for the smallest. How far apart are the two?"], {});
    push(0, [`Chênh lệch: ${num(answer)}`, `The difference: ${numE(answer)}`], [`Lớn nhất ${num(+hi)}, nhỏ nhất ${num(+lo)}.`, `The largest is ${numE(+hi)}, the smallest is ${numE(+lo)}.`], { hi: 2, lo: 2, df: 1 });
    push(1, ["Cứ đổi chữ số đầu thành 9?", "Always turn the first digit into 9?"], s[0] === "9" && p > 0 ? [`Chữ số đầu <b>đã là 9</b>, đổi cũng như không. Chênh lệch chỉ được ${num(N - +lo)}, chưa phải ${num(answer)}.`, `The first digit is <b>already 9</b>, so nothing changes. The difference would be only ${numE(N - +lo)}, not ${numE(answer)}.`] : p < 0 ? ["Ở đây mọi chữ số <b>đã là 9</b>. Số này không thể lớn hơn nữa.", "Here every digit is <b>already 9</b>. This number cannot get any larger."] : ["Ở đây thì được. Nhưng với số như 91891, chữ số đầu <b>đã là 9</b>, đổi cũng như không.", "Here it works. But in a number like 91891 the first digit is <b>already 9</b>, so nothing would change."], { ask: 0 });
    push(1, ["Vị trí bên trái quyết định", "The leftmost places decide"], ["Tăng một chữ số ở vị trí cao luôn hơn mọi thay đổi phía sau cộng lại. Nên tìm từ trái chữ số đầu tiên <b>còn tăng được</b>.", "Raising a digit in a high place beats all changes behind it put together. So look from the left for the first digit that <b>can still go up</b>."], {});
    push(2, ["Tìm số lớn nhất trước", "Find the largest first"], ["Đi từ trái, tìm chữ số đầu tiên khác 9.", "Go from the left to the first digit that is not 9."], { hi: 1, lines: [0, 1] });
    for (let i = 0; i < (p < 0 ? n : p); i++) push(2, [`Vị trí ${i} đã là 9: bỏ qua`, `Position ${i} is already 9: skip it`], [p < 0 && i === n - 1 ? "Hết số. Không đổi gì cả, số gốc đã lớn nhất." : "Không thể tăng thêm.", p < 0 && i === n - 1 ? "That was the last digit. Nothing changes: the number is already the largest." : "It cannot go any higher."], { hi: 1, at: i, lines: [2, 3] });
    if (p >= 0) {
      push(2, [`${s[p]} khác 9: chọn nó`, `${s[p]} is not 9: choose it`], [many ? `Số ${s[p]} có ${cp(s[p])} bản sao, tất cả cùng đổi.` : `Số ${s[p]} chỉ có một bản.`, many ? `There are ${cp(s[p])} copies of ${s[p]}, and they all change.` : `There is only one ${s[p]}.`], { hi: 1, at: p, ch: s[p], lines: [2, 3] });
      push(2, [`Lớn nhất: ${num(+hi)}`, `The largest: ${numE(+hi)}`], [`Mọi số ${s[p]} thành 9.${many ? ` Chỉ đổi một chỗ thì được ${num(one)}, trái luật.` : ""}`, `Every ${s[p]} becomes 9.${many ? ` Changing just one place would give ${numE(one)}, which breaks the rule.` : ""}`], { hi: 2, ch: s[p], lines: [4, 5] });
    }
    push(2, [`Số nhỏ nhất: đổi chữ số đầu, ${s[0]}`, `The smallest: change the first digit, ${s[0]}`], ["Chữ số đầu không bao giờ là 0, nên nó <b>luôn giảm được</b>. Quay lại từ số gốc, không dùng số vừa đổi.", "The first digit is never 0, so it <b>can always go down</b>. Start again from the original number, not the changed one."], { hi: 2, lo: 1, at: 0, ch: s[0], lines: [6] });
    push(2, [`Nhỏ nhất: ${num(+lo)}`, `The smallest: ${numE(+lo)}`], [`Mọi số ${s[0]} thành 0. Có số 0 đứng đầu cũng không sao.`, `Every ${s[0]} becomes 0. Leading zeros are fine.`], { hi: 2, lo: 2, ch: s[0], lines: [6] });
    push(2, ["Trừ hai số", "Subtract"], [`${num(+hi)} − ${num(+lo)} = <b>${num(answer)}</b>.`, `${numE(+hi)} − ${numE(+lo)} = <b>${numE(answer)}</b>.`], { hi: 2, lo: 2, df: 1, lines: [7] });
    end([`Chênh lệch lớn nhất là <b>${num(answer)}</b>.`, `The largest difference is <b>${numE(answer)}</b>.`], ["Đọc các chữ số vài lần: <b>O(d)</b>, với d là số chữ số.", "A few passes over the digits: <b>O(d)</b>, where d is the number of digits."], ["Muốn số lớn hay nhỏ nhất, sửa ở vị trí <b>cao nhất còn sửa được</b>. Bài 1323 và 1432 cũng vậy.", "For the largest or smallest number, change the <b>highest place that can improve</b>. Problems 1323 and 1432 are alike."], { hi: 2, lo: 2, df: 1, lines: [7] });
    return { answer, steps, s, n, hi, lo, as: num(answer) };
  },

  draw(st, g, { s, n, hi, lo, answer, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const E = Array(n).fill(""), df = [...String(answer).padStart(n, " ")].map((c) => c.trim());
    table("t", [[...s], st.hi === 2 ? [...hi] : E, st.lo === 2 ? [...lo] : E, st.df ? df : E], (v, i, j) => {
      if (!v) return "line-";
      if (i === 0) return st.at === j ? "g1#" : st.ch === v ? "g1" : st.ask === j ? "red" : "g0";
      if (i === 3) return "g2#";
      return (i === 1 ? hi : lo)[j] !== s[j] ? (i === 1 ? "g3!" : "g4!") : "line";
    }, { side: [["số gốc", "original"], ["lớn nhất", "largest"], ["nhỏ nhất", "smallest"], ["hiệu", "difference"]], sw: 78, h: 42, max: 46, size: 20 });
    note("lg", ["viền dày: chữ số đã đổi", "thick border: a changed digit"], { size: 13 });
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
