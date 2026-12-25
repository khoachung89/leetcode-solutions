const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1536, Minimum Swaps to Arrange a Binary Grid. Turn each row into one number, its zeros at the right end. Fill the places from the top: take the nearest row that has enough of them and lift it up one swap at a time. Viewers play, pause, step or scrub, switch language, change speed and try random square grids of 0 and 1.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 0, 0, 1], [1, 1, 0, 0], [0, 1, 0, 0], [0, 0, 0, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 0, 1], [1, 1, 0], [1, 0, 0]]] },
    ex1: { name: ["Không xếp được", "Impossible"], input: [[[0, 1, 1, 0], [0, 1, 1, 0], [0, 1, 1, 0], [0, 1, 1, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return (() => { const n = r(1, 6); return [arr(n, () => { const z = r(0, n); return Array.from({ length: n }, (_, j) => (j >= n - z ? 0 : j === n - z - 1 ? 1 : r(0, 1))); })]; })();
  },
  code: [
    ["đuôi[h] = số số 0 liền nhau ở cuối hàng h", "tail[h] = how many 0s in a row end line h"],
    ["với mỗi vị trí i từ trên xuống:", "for each place i from the top:"],
    ["    cần = n − 1 − i", "    need = n − 1 − i"],
    ["    j = hàng gần nhất từ i trở xuống có đuôi ≥ cần", "    j = the nearest row from i down with tail ≥ need"],
    ["    không có:   trả về −1", "    none:   return −1"],
    ["    đổi chỗ dần để đưa hàng j lên i:     số lần + (j − i)", "    swap row j up to i, step by step:     swaps + (j − i)"],
    ["trả về số lần", "return swaps"],
  ],

  record([G0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = G0.length, tail = G0.map((w) => { let z = 0; while (z < n && w[n - 1 - z] === 0) z++; return z; }), run = (big) => { const o = tail.map((_, i) => i), H = []; let sum = 0; for (let i = 0; i < n; i++) { const need = n - 1 - i; let j = -1; for (let q = i; q < n; q++) if (tail[o[q]] >= need && (j < 0 || (big && tail[o[q]] > tail[o[j]]))) { j = q; if (!big) break; } if (j < 0) { H.push({ i, need, j, o: [...o], sum }); return { sum: -1, H }; } const [x] = o.splice(j, 1); o.splice(i, 0, x); sum += j - i; H.push({ i, need, j, z: tail[x], o: [...o], sum }); } return { sum, H }; };
    const R = run(0), B = run(1), answer = R.sum, sm = n <= 6, id = tail.map((_, i) => i), F = R.H[R.H.length - 1];
    push(0, ["Xếp hàng cho góc trên toàn số 0", "Order the rows, zeros above the diagonal"], ["Mỗi bước đổi chỗ <b>hai hàng kề nhau</b>. Ít nhất mấy bước để mọi ô <b>phía trên đường chéo</b> đều là 0?", "Each step swaps <b>two neighboring rows</b>. What is the fewest steps so that every cell <b>above the diagonal</b> is 0?"], { o: id });
    push(0, answer < 0 ? ["Không xếp được", "It cannot be done"] : answer ? [`Ít nhất ${num(answer)} bước`, `At least ${numE(answer)} step${es(answer)}`] : ["Không cần đổi gì", "No swap needed"], answer < 0 ? [`Không đủ hàng có ${F.need} số 0 ở cuối.`, `Too few rows end in ${F.need} zero${es(F.need)}.`] : ["Một thứ tự hàng đạt yêu cầu.", "One order of the rows that works."], { o: F.o, full: answer >= 0 });
    push(1, ["Cứ lấy hàng nhiều số 0 nhất?", "Always lift the row with the most zeros?"], answer >= 0 && B.sum > answer ? [`Lấy hàng có đuôi dài nhất tốn ${num(B.sum)} bước, còn ít nhất chỉ ${num(answer)}. Đủ dùng là được, <b>không cần dài nhất</b>.`, `Lifting the longest tail costs ${numE(B.sum)} steps, while ${numE(answer)} ${answer === 1 ? "is" : "are"} enough. A row only has to be <b>good enough</b>.`] : ["Hàng đó có thể ở <b>rất xa</b>, tốn thêm bước vô ích. Đủ dùng là được.", "That row may be <b>far away</b>, wasting steps. Good enough is all you need."], { o: id });
    push(2, ["Mỗi hàng chỉ là một con số", "Each row is just one number"], ["Đếm số 0 liền nhau <b>ở cuối hàng</b> (bên phải). Chỗ trên cùng cần <b>" + (n - 1) + "</b>, xuống mỗi hàng cần ít hơn 1.", "Count the zeros <b>ending each row</b> (on the right). The top place needs <b>" + (n - 1) + "</b>, each one below needs 1 less."], { o: id, sh: 1, done: 0, lines: [0] });
    if (sm) R.H.forEach((x) => { const f = { o: x.o, sh: 1, i: x.i, sum: x.sum }; if (x.j < 0) push(2, [`Chỗ ${x.i + 1} cần ${x.need}: không hàng nào đủ`, `Place ${x.i + 1} needs ${x.need}: no row has it`], ["Các hàng còn lại đều có đuôi quá ngắn. <b>Không xếp được</b>.", "All remaining tails are too short. <b>Impossible</b>."], { ...f, bad: 1, done: x.i, lines: [1, 2, 3, 4] }); else push(2, x.j === x.i ? [`Chỗ ${x.i + 1} cần ${x.need}: hàng ở đó có ${x.z}, đủ`, `Place ${x.i + 1} needs ${x.need}: its row has ${x.z}, fine`] : [`Chỗ ${x.i + 1} cần ${x.need}: kéo hàng có ${x.z} lên`, `Place ${x.i + 1} needs ${x.need}: lift the row with ${x.z}`], x.j === x.i ? ["Không tốn bước nào.", "No steps spent."] : [`Đó là hàng đủ điều kiện <b>gần nhất</b>, cách ${x.j - x.i} hàng: tốn ${x.j - x.i} bước. Các hàng bị vượt lùi xuống một chỗ.`, `It is the <b>nearest</b> good row, ${x.j - x.i} below: ${x.j - x.i} step${es(x.j - x.i)}. The rows it passes slide down by one.`], { ...f, done: x.i + 1, lines: [1, 2, 3, 5] }); }); else push(2, ["Làm từ trên xuống", "Work from the top"], ["Mỗi chỗ chọn hàng gần nhất đủ điều kiện.", "Each place takes the nearest good row."], { o: id, lines: [1, 2, 3, 5] });
    end(answer < 0 ? ["Không xếp được: <b>−1</b>.", "Impossible: <b>−1</b>."] : [`Ít nhất <b>${num(answer)}</b> bước.`, `At least <b>${numE(answer)}</b> step${es(answer)}.`], ["Mỗi chỗ tìm và kéo tối đa n hàng: <b>O(n²)</b>.", "Each place searches and lifts past at most n rows: <b>O(n²)</b>."], ["Rút mỗi hàng thành <b>một con số</b>, bài toán lưới thành bài toán dãy số.", "Shrink each row to <b>one number</b> and a grid problem becomes a list problem."], { o: F.o, sh: 1, done: answer < 0 ? F.i : n, bad: answer < 0 ? 1 : 0, i: answer < 0 ? F.i : null, lines: [answer < 0 ? 4 : 6] });
    return { answer, steps, M: sm ? G0 : [], tail: sm ? tail : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { M, tail, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(44, (W - 130) / n, 210 / n), x0 = W / 2 - (n * u) / 2, y0 = y + 24, X = (j) => x0 + (j + 0.5) * u, Y = (i) => y0 + (i + 0.5) * u; g.text("nd", x0 - 34, y0 - 6, ["cần", "need"], { size: 13.5, c: "soft", dim: !st.sh }); g.text("hv", x0 + n * u + 34, y0 - 6, ["đang có", "has"], { size: 13.5, c: "soft", dim: !st.sh }); st.o.forEach((h, i) => { const ok = st.done > i || st.full, cur = st.i === i, bad = cur && st.bad; M[h].forEach((v, j) => { const tl = j >= n - tail[h]; g.box("c" + h + "_" + j, X(j), Y(i), u - 5, u - 5, { t: String(v), size: Math.min(17, u * 0.45), bold: v === 1, r: 6, c: cur ? (bad ? "red" : "g1") : ok ? "g2" : tl && st.sh ? "g0" : "line", fill: tl && (st.sh || st.full) ? "tint" : "pane", on: cur }); }); if (st.sh) { g.text("nn" + i, x0 - 34, Y(i) + 5, "≥ " + (n - 1 - i), { size: 15, bold: cur, c: cur ? (bad ? "red" : "g1") : "soft" }); g.box("hh" + h, x0 + n * u + 34, Y(i), 32, Math.min(28, u - 6), { t: String(tail[h]), size: 15, bold: true, r: 8, c: cur ? (bad ? "red" : "g1") : ok ? "g2" : "g0", fill: "tint", on: cur }); } }); for (let i = 0; i < n - 1; i++) { g.line("h" + i, x0 + (i + 1) * u, y0 + (i + 1) * u, x0 + (i + 2) * u, y0 + (i + 1) * u, { c: "ink", w: 2, layer: 2 }); g.line("v" + i, x0 + (i + 1) * u, y0 + i * u, x0 + (i + 1) * u, y0 + (i + 1) * u, { c: "ink", w: 2, layer: 2 }); } y = y0 + n * u + 8; if (st.sum != null) chips("sc", [g.t(["số bước: ", "steps: "]) + st.sum], () => "g1", { size: 15.5, h: 32 }); }
    if (st.done && st.part === 3) ans(answer < 0 ? ["−1", "−1"] : [`${out} bước`, outE]);
    g.text("floor", 0, y, "");
  },
};
