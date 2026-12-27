const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1929, Concatenation of Array. Position i and position i + n of the result both hold nums[i], so one loop over the array fills both halves. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 6 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 7, 2, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 1]] },
    ex1: { name: ["Chỉ một số", "A single number"], input: [[7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => r(1, 20))];
  },
  code: [
    "n = len(nums)",
    "ans = [0] * (2 * n)",
    "for i in range(n):",
    "    ans[i] = nums[i]",
    "    ans[i + n] = nums[i]",
    "return ans    # same as nums + nums",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, answer = Array(2 * n).fill(0); for (let i = 0; i < n; i++) { answer[i] = A[i]; answer[i + n] = A[i]; } if (JSON.stringify(answer) !== JSON.stringify(A.concat(A))) throw new Error("recorded run differs from concat");
    const ls = (f) => answer.slice(0, 12).map(f).join(", ") + (n > 6 ? ", …" : "");
    push(0, ["Viết mảng hai lần liền nhau", "Write the array twice in a row"], [`Mảng có ${num(n)} số. Tạo mảng dài gấp đôi: cả mảng, rồi <b>lại cả mảng</b> lần nữa.`, `The array has ${numE(n)} number${es(n)}. Make one twice as long: the whole array, then <b>the whole array again</b>.`], { k: 0, i: -1 });
    push(0, ["Đáp án: hai bản nối nhau", "The answer: two copies joined"], [`<b>[${ls(num)}]</b>.`, `<b>[${ls(numE)}]</b>.`], { k: n, i: -1, show: 1 });
    push(1, ["Vừa đọc vừa thêm vào chính nó: không dừng", "Append to it while reading it: endless"], [`Đọc xong ${num(n)} số thì mảng đã dài ${num(2 * n)}, vẫn còn ${num(n)} số chưa đọc. Đọc tiếp lại thêm tiếp, <b>mãi không hết</b>.`, `After reading ${numE(n)} number${es(n)} the array has ${numE(2 * n)}, so ${numE(n)} ${n === 1 ? "is" : "are"} still unread. Reading on adds more, <b>forever</b>.`], { k: 0, i: -1, trap: 1 });
    push(1, ["Mỗi số có hai chỗ: i và i + n", "Each number has two places: i and i + n"], [`Bản thứ hai bắt đầu sau đúng ${num(n)} ô. Tạo sẵn ${num(2 * n)} ô rồi điền, <b>không đụng mảng gốc</b>.`, `The second copy starts exactly ${numE(n)} place${es(n)} later. Make ${numE(2 * n)} boxes first and fill them, <b>leaving the original alone</b>.`], { k: 0, i: -1 });
    push(2, [`Tạo ${num(2 * n)} ô trống`, `Create ${numE(2 * n)} empty boxes`], ["Cấp chỗ một lần, sau đó chỉ việc điền.", "The space is set aside once, then only filled."], { k: 0, i: -1, lines: [0, 1] });
    for (let i = 0; i < n; i++) push(2, [`Số ${num(A[i])} vào ô ${i} và ô ${i + n}`, `${numE(A[i])} goes to places ${i} and ${i + n}`], [`${i} + ${n} = <b>${i + n}</b>.` + (i === n - 1 ? " Cả hai nửa đã đầy." : ""), `${i} + ${n} = <b>${i + n}</b>.` + (i === n - 1 ? " Both halves are full." : "")], { k: i + 1, i, lines: [2, 3, 4] });
    end([`<b>[${ls(num)}]</b>.`, `<b>[${ls(numE)}]</b>.`], [`Điền ${num(2 * n)} ô: <b>O(n)</b> thời gian và bộ nhớ.`, `Filling ${numE(2 * n)} boxes: <b>O(n)</b> time and memory.`], ["Mảng nối hai lần giúp biến <b>vòng tròn thành đường thẳng</b>: ô i và i + n là cùng một số. Đừng sửa mảng trong lúc duyệt nó.", "A doubled array turns a <b>circle into a line</b>: places i and i + n are the same number. And never grow an array while looping over it."], { k: n, i: -1, lines: [5] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    if (st.trap) { note("h", ["mảng gốc, đang bị nối thêm", "the original, still growing"], { size: 13.5 }); const R = cells("tr", [...A, ...A].map(String), (v, i) => (i < n ? "g0-" : "red"), { max: 46 }); y += 18; g.line("rd", R.X(n), y + 6, R.X(n), y - 16, { c: "g1", w: 3, arrow: true }); g.text("rt", Math.max(56, Math.min(W - 56, R.X(n))), y + 16, g.t(["đọc tới đây", "reading here"]), { size: 14, bold: true, c: "g1" }); y += 28; note("lg", ["đỏ: các số vừa bị thêm vào", "red: the numbers just added"], { size: 13.5 }); }
    else { note("h", ["nums", "nums"], { size: 13.5 }); y += 2; const c = Math.min(46, (W - 14) / (2 * n)), yn = y + 40, Xn = (i) => W / 2 + (i - (n - 1) / 2) * c, two = st.i >= 0; A.forEach((v, i) => { g.text("ni" + i, Xn(i), y + 8, i, { size: 12.5 }); g.box("n" + i, Xn(i), yn, c - 4, 38, { t: String(v), size: Math.min(18, (c - 7) / String(v).length * 1.7), bold: true, r: 7, ...look(i === st.i ? "g1#" : "g0") }); }); y = yn + 62; const R = cells("a", [...A, ...A].map((v, i) => (i % n < st.k ? String(v) : "")), (v, i) => (i % n >= st.k ? "line~" : i % n === st.i ? "g1#" : i < n ? "g2" : "g3"), { max: 46 });
    if (two) for (const q of [st.i, st.i + n]) g.line("l" + (q >= n ? 1 : 0), Xn(st.i), yn + 22, R.X(q), R.y - 22, { c: "g1", w: 2.6, arrow: true }); y += 2; note("h2", !st.k ? [`ans: ${2 * n} ô còn trống`, `ans: ${2 * n} boxes, still empty`] : ["ans: xanh ngọc là bản một, tím là bản hai", "ans: teal is copy one, purple is copy two"], { size: 13.5 }); }
    g.text("floor", 0, y, "");
  },
};
