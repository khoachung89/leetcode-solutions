const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1945, Sum of Digits of String After Convert. The first transform only needs the digits of each letter's position, so add them while reading the string; the remaining transforms are plain digit sums of a small number. Viewers play, pause, step or scrub, switch language, change speed and try random words of 4 to 8 letters with k from 1 to 3.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["leetcode", 2] },
    ex1: { name: ["Chỉ biến đổi một lần", "One transform only"], input: ["iiii", 1] },
    ex2: { name: ["Đã còn một chữ số", "Already one digit"], input: ["zz", 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => String.fromCharCode(97 + r(0, 25))).join(""), r(1, 3)];
  },
  code: [
    "total = 0",
    "for ch in s:",
    "    v = ord(ch) - 96",
    "    total += v // 10 + v % 10",
    "for _ in range(k - 1):",
    "    total = sum(int(c) for c in str(total))",
    "return total",
  ],

  record([s, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, V = [...s].map((c) => c.charCodeAt(0) - 96), ds = (x) => [...String(x)].reduce((a, c) => a + +c, 0), G = V.map(ds), acc = []; let t = 0; for (const x of G) acc.push(t += x); const T = [t]; for (let i = 1; i < K; i++) T.push(t = ds(t)); const answer = t;
    let big = V.join(""), pl = 0; for (let i = 0; i < K; i++) { pl = [...big].reduce((a, c) => a + +c, 0); big = String(pl); } if (pl !== answer) throw new Error("recorded run differs from building the digit string");
    const sumV = V.reduce((a, x) => a + x, 0); let w = sumV; const wl = [w]; for (let i = 1; i < K; i++) wl.push(w = ds(w)); const sh = n > 12 ? s.slice(0, 12) + "…" : s, dg = (x) => [...String(x)].join(" + "), long = V.join(""), ls = long.length > 24 ? long.slice(0, 24) + "…" : long, z = { k: 0, r: 0, i: -1 }, all = { k: n, r: K, i: -1 };
    push(0, ["Đổi chữ thành số rồi cộng chữ số", "Turn letters into digits, then add them"], [`a thành 1, b thành 2, …, z thành 26, ghép lại thành một dãy chữ số. Rồi <b>${num(K)} lần</b> thay số bằng tổng các chữ số của nó.`, `a becomes 1, b becomes 2, …, z becomes 26, joined into one row of digits. Then replace the number by its digit sum <b>${numE(K)} time${es(K)}</b>.`], z);
    push(0, [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], [`"${sh}" thành ${ls}, rồi: <b>${T.map(num).join(" → ")}</b>.`, `"${sh}" becomes ${ls}, and then: <b>${T.map(numE).join(" → ")}</b>.`], { ...z, vis: 1 });
    push(1, w !== answer ? [`Cộng thẳng các số thứ tự: ${num(w)}, sai`, `Add the positions themselves: ${numE(w)}, wrong`] : ["Ghép thành một số thật lớn?", "Build one huge number?"], [(w !== answer ? `${V.length > 8 ? "Tổng các số thứ tự" : V.join(" + ")} = ${wl.map(num).join(" → ")}, nhưng phải cộng <b>từng chữ số</b>. ` : "") + (w !== answer ? "Còn ghép" : "Ghép") + " cả chuỗi thành một số thì có thể dài tới <b>200 chữ số</b>, tràn kiểu số nguyên.", (w !== answer ? `${V.length > 8 ? "The positions" : V.join(" + ")} = ${wl.map(numE).join(" → ")}, but we must add <b>single digits</b>. ` : "") + (w !== answer ? "And joining" : "Joining") + " everything into one number can give <b>200 digits</b>, which overflows an integer."], { ...z, vis: 1, bad: w !== answer ? 1 : 0 });
    push(1, ["Làm luôn lần đầu trong lúc đọc", "Do the first transform while reading"], ["Mỗi chữ góp đúng <b>tổng chữ số của số thứ tự</b> của nó. Ví dụ t là 20, góp 2 + 0 = 2. Không cần ghép dãy dài.", "Each letter adds exactly the <b>digit sum of its position</b>. For example t is 20 and adds 2 + 0 = 2. The long row is never built."], { ...z, vis: 1 });
    for (let i = 0; i < n; i++) push(2, [`${s[i]} là ${V[i]}: góp ${G[i]}`, `${s[i]} is ${V[i]}: adds ${G[i]}`], [(V[i] > 9 ? `${dg(V[i])} = ${G[i]}. ` : "") + `Tổng: <b>${num(acc[i])}</b>.` + (i === n - 1 ? " Xong lần biến đổi thứ nhất." : ""), (V[i] > 9 ? `${dg(V[i])} = ${G[i]}. ` : "") + `Total: <b>${numE(acc[i])}</b>.` + (i === n - 1 ? " The first transform is done." : "")], { k: i + 1, r: i === n - 1 ? 1 : 0, i, vis: 1, tot: acc[i], lines: i ? [1, 2, 3] : [0, 1, 2, 3] });
    for (let j = 1; j < K; j++) push(2, [`Lần ${j + 1}: ${num(T[j - 1])} → ${num(T[j])}`, `Transform ${j + 1}: ${numE(T[j - 1])} → ${numE(T[j])}`], T[j - 1] > 9 ? [`${dg(T[j - 1])} = <b>${num(T[j])}</b>.`, `${dg(T[j - 1])} = <b>${numE(T[j])}</b>.`] : ["Chỉ còn một chữ số nên không đổi nữa.", "Only one digit is left, so nothing changes any more."], { k: n, r: j + 1, i: -1, vis: 1, lines: [4, 5] });
    end([`Sau ${num(K)} lần: <b>${num(answer)}</b>.`, `After ${numE(K)} transform${es(K)}: <b>${numE(answer)}</b>.`], ["Đọc chuỗi một lượt: <b>O(n + k)</b> thời gian, <b>O(1)</b> bộ nhớ.", "One pass over the string: <b>O(n + k)</b> time, <b>O(1)</b> memory."], ["Số quá dài để lưu? Tổng chữ số của nó tính được <b>từng mảnh một</b>, không cần dựng cả số.", "Is the number too long to store? Its digit sum can be taken <b>piece by piece</b>, without building the number."], { ...all, vis: 1, lines: [6] });
    return { answer, steps, s, K, n, V, G, T, w, as: [num(answer), numE(answer)] };
  },

  draw(st, g, { s, K, n, V, G, T, w, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 2; table("t", [[...s], V.map((v) => (st.vis ? String(v) : "")), G.map((v, i) => (i < st.k ? String(v) : ""))], (v, i, j) => (st.bad && i === 1 ? "red" : j === st.i ? (i ? "g1" : "g1#") : i === 0 ? "g0" : i === 1 ? (st.vis ? "g0" : "line-") : j < st.k ? "g2" : "line-"), { side: [["chữ", "letter"], ["số", "number"], ["góp", "adds"]], sw: 56, h: 38 });
    y += 4; note("tot", st.tot ? [`tổng: ${st.tot}`, `total: ${st.tot}`] : [" ", " "], { size: 15, bold: true, c: "g1" });
    note("l", [`${K} lần biến đổi`, `${K} transform${K === 1 ? "" : "s"}`], { size: 13.5 }); const c = Math.min(72, (W - 10) / K), X = (i) => W / 2 + (i - (K - 1) / 2) * c, yy = y + 20;
    T.forEach((v, i) => { const on = i < st.r; g.box("T" + i, X(i), yy, c - 22, 36, { t: on ? String(v) : "", size: 18, bold: true, r: 8, ...look(!on ? "line~" : st.done && i === K - 1 ? "g2#" : i === st.r - 1 ? "g1" : "g0") }); if (i) g.line("ar" + i, X(i - 1) + c / 2 - 9, yy, X(i) - c / 2 + 9, yy, { c: on ? "ink" : "line", w: 2, arrow: true }); }); y = yy + 26;
    if (st.done) ans(as);
    g.text("floor", 0, y, "");
  },
};
