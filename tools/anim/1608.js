const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1608, Special Array With X Elements Greater Than or Equal X. x cannot exceed the number of elements. Count values with everything above n lumped together, then add up from the top until the count equals x. Viewers play, pause, step or scrub, switch language, change speed and try random 3 to 6 numbers from 0 to 9.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 5, 0, 7, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 5]] },
    ex1: { name: ["Không có đáp án", "No answer"], input: [[3, 6, 7, 7, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => r(0, 9))];
  },
  code: [
    "count = [0] * (n + 1)",
    "for v in nums: count[min(v, n)] += 1",
    "at_least = 0",
    "for x in range(n, -1, -1):",
    "    at_least += count[x]",
    "    if at_least == x: return x",
    "return -1",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, C = Array(n + 1).fill(0); A.forEach((v) => C[Math.min(v, n)]++); const S = []; let s = 0, answer = -1; for (let x = n; x >= 0; x--) { s += C[x]; S.push({ x, s }); if (s === x) { answer = x; break; } } const toy = n <= 8 && Math.max(...A) <= 14;
    { const f = []; for (let x = 0; x <= n; x++) if (A.filter((v) => v >= x).length === x) f.push(x); if ((f.length ? f[0] : -1) !== answer || f.length > 1) throw new Error("differs from trying every x"); }
    const miss = answer >= 0 && !A.includes(answer), ge = (x, i) => A[i] >= x, N = (v, f) => f(v).replace("-", "−");
    push(0, ["Tìm x sao cho có đúng x số ≥ x", "Find x with exactly x numbers ≥ x"], ["Mỗi cột là một số trong mảng. Nếu không có x nào như vậy thì trả về −1.", "Each bar is one number of the array. If no such x exists, return −1."], {});
    push(0, answer < 0 ? ["Không có x nào: −1", "There is none: −1"] : [`x = ${num(answer)}`, `x = ${numE(answer)}`], answer < 0 ? ["Không mức nào khớp.", "No level fits."] : [`Có đúng ${num(answer)} số chạm tới mức ${num(answer)}.`, `Exactly ${numE(answer)} number${es(answer)} reach level ${numE(answer)}.`], answer < 0 ? {} : { x: answer, hit: true });
    push(1, ["Chỉ thử các số có trong mảng?", "Try only the numbers in the array?"], miss ? [`Bỏ sót: đáp án <b>${num(answer)}</b> <b>không có trong mảng</b>. Còn thử mọi x tới số lớn nhất rồi đếm lại mỗi lần thì phí.`, `That misses it: the answer <b>${numE(answer)}</b> is <b>not in the array</b>. And trying every x up to the largest value, recounting each time, is wasteful.`] : ["Ở đây không sao, nhưng x <b>không nhất thiết có trong mảng</b>: với [3, 5] đáp án là 2.", "It does no harm here, but x <b>need not be in the array</b>: for [3, 5] the answer is 2."], miss ? { red: A.map((v, i) => i) } : {});
    push(1, [`x không thể vượt quá ${num(n)}`, `x can never exceed ${numE(n)}`], [`Chỉ có ${num(n)} số nên không thể có nhiều hơn ${num(n)} số ≥ x. Số nào lớn hơn ${num(n)} thì coi như <b>bằng ${num(n)}</b>.`, `There are only ${numE(n)} numbers, so at most ${numE(n)} can be ≥ x. Anything above ${numE(n)} may be treated <b>as ${numE(n)}</b>.`], {});
    if (toy) { push(2, ["Đếm mỗi giá trị xuất hiện mấy lần", "Count how often each value appears"], [`Ô ${num(n)} gộp mọi số từ ${num(n)} trở lên.`, `Cell ${numE(n)} holds everything from ${numE(n)} up.`], { cnt: true, lines: [0, 1] });
      S.forEach((e) => push(2, [`x = ${num(e.x)}: có ${num(e.s)} số ≥ ${num(e.x)}`, `x = ${numE(e.x)}: ${numE(e.s)} number${es(e.s)} ≥ ${numE(e.x)}`], e.s === e.x ? ["Vừa khớp: đây là đáp án.", "They match: this is the answer."] : [`Thêm ${num(C[e.x])} từ ô ${num(e.x)}. ${e.s < e.x ? "Còn ít hơn x" : "Đã nhiều hơn x"}, hạ x xuống.`, `Add ${numE(C[e.x])} from cell ${numE(e.x)}. ${e.s < e.x ? "Still fewer than x" : "Already more than x"}, so lower x.`], { cnt: true, x: e.x, s: e.s, hit: e.s === e.x, lines: e.x === n ? [2, 3, 4, 5] : [3, 4, 5] }));
      if (answer < 0) push(2, ["Hết x để thử", "No x is left"], ["Trả về −1.", "Return −1."], { cnt: true, lines: [6] }); }
    else push(2, ["Đếm rồi cộng dồn từ trên xuống", "Count, then add from the top"], [`${num(n)} số.`, `${numE(n)} numbers.`], { lines: [0, 1, 2, 3, 4, 5] });
    end([`<b>${N(answer, num)}</b>.`, `<b>${N(answer, numE)}</b>.`], ["Một lượt đếm, một lượt cộng dồn: <b>O(n)</b>.", "One pass to count, one to add up: <b>O(n)</b>."], ["Đáp án bị chặn bởi <b>số phần tử</b>? Dùng đếm thay cho sắp xếp. Bài 274 (H-Index) gần như y hệt.", "Is the answer bounded by the <b>number of elements</b>? Count instead of sorting. Problem 274 (H-Index) is nearly identical."], answer < 0 ? {} : { x: answer, hit: true });
    return { answer, steps, A, C, n, toy };
  },

  draw(st, g, { A, C, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(không tiện vẽ)", "(not practical to draw)"]); else {
      const c = Math.min(52, (W - 60) / n), X = (i) => W / 2 + 10 + (i - (n - 1) / 2) * c, top = Math.max(...A, n), H = 112, u = H / top, base = y + H + 24;
      A.forEach((v, i) => { const on = st.x !== undefined && v >= st.x; if (v) g.box("b" + i, X(i), base - v * u / 2, c - 12, v * u, { r: 4, ...look(st.red ? "red" : on ? (st.hit ? "g2#" : "g1") : "g0") }); g.text("v" + i, X(i), base - v * u - 11, v, { size: 14.5, bold: true, c: "ink" }); });
      g.line("ax", X(0) - c / 2, base + 1, X(n - 1) + c / 2, base + 1, { c: "soft", w: 2 });
      if (st.x !== undefined) { const Y = base - st.x * u; g.line("x", X(0) - c / 2 - 4, Y, X(n - 1) + c / 2, Y, { c: st.hit ? "g2" : "g1", w: 2.2, dash: true, layer: 0 }); g.text("xt", X(0) - c / 2 - 8, Y, "x = " + st.x, { size: 13.5, bold: true, a: "end", c: st.hit ? "g2" : "g1" }); }
      y = base + 12;
      if (st.cnt) { note("h", [`số lần xuất hiện (ô ${n}: từ ${n} trở lên)`, `how often (cell ${n}: ${n} or more)`], { size: 13 }); cells("c", C, (v, i) => (i === st.x ? "g1#" : st.x !== undefined && i > st.x ? "g1" : "g0"), { h: 30, max: 42 }); } else if (!st.done) y += 66;
      if (st.s !== undefined) note("s", [`số ≥ x: ${st.s}`, `numbers ≥ x: ${st.s}`], { size: 15, bold: true, c: st.hit ? "g2" : "g1" }); else if (!st.done) y += 24;
    }
    if (st.done) ans(String(answer).replace("-", "−"));
    g.text("floor", 0, y, "");
  },
};
