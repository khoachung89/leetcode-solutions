const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3678, Smallest Absent Positive Greater Than Average. Start at the first whole number strictly above the average, but at least 1, then walk up past every number that is in the array. A set answers each lookup at once. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 2, 5, 6, 1, 3]] },
    ex1: { name: ["Trung bình âm", "Negative average"], input: [[-5, -1, 1, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(-3, 9))];
  },
  code: [
    "present = set(nums)",
    "x = max(1, sum(nums) // len(nums) + 1)",
    "while x in present:",
    "    x += 1",
    "return x",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sum = A.reduce((a, v) => a + v, 0), fl = Math.floor(sum / n), whole = fl * n === sum, from = Math.max(1, fl + 1), P = new Set(A);
    let answer = 1; while (A.includes(answer) || answer * n <= sum) answer++;
    let mex = 1; while (P.has(mex)) mex++;
    const frac = [`${num(sum)} / ${n}`, `${numE(sum)} / ${n}`], av = whole ? [`${num(sum)} / ${n} = ${num(fl)}`, `${numE(sum)} / ${n} = ${numE(fl)}`] : frac;
    push(0, ["Số dương nhỏ nhất: vắng mặt và trên trung bình", "The smallest positive: absent and above average"], ["Tìm số nguyên dương nhỏ nhất <b>không có</b> trong mảng và <b>lớn hơn hẳn</b> trung bình cộng.", "Find the smallest positive whole number that is <b>not in</b> the array and <b>strictly greater</b> than the average."], { m: 0 });
    push(0, [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], [`Trung bình là ${av[0]}. Số <b>${num(answer)}</b> lớn hơn trung bình và không có trong mảng.`, `The average is ${av[1]}. The number <b>${numE(answer)}</b> is above it and not in the array.`], { m: 2, x: answer, ok: true });
    push(1, [`Lấy số dương vắng mặt nhỏ nhất: ${num(mex)}?`, `Take the smallest missing positive: ${numE(mex)}?`], mex === answer ? ["Ở đây trùng đáp án, vì trung bình quá thấp để loại được số nào. Trung bình cao hơn thì hỏng.", "Here it matches, because the average is too low to rule anything out. A higher average breaks it."] : [`${num(mex)} không có trong mảng, nhưng trung bình là ${av[0]}. ${mex * n === sum ? `Số ${num(mex)} chỉ <b>bằng</b> trung bình, không lớn hơn.` : `Số ${num(mex)} <b>nhỏ hơn</b> trung bình.`}`, `${numE(mex)} is not in the array, but the average is ${av[1]}. ${mex * n === sum ? `So ${numE(mex)} only <b>equals</b> the average, it is not greater.` : `So ${numE(mex)} is <b>below</b> the average.`}`], { m: 1, x: mex, bad: mex !== answer });
    push(1, ["Bắt đầu ngay trên trung bình", "Start just above the average"], ["Làm tròn trung bình <b>xuống</b> rồi cộng 1: đó là số nguyên đầu tiên lớn hơn hẳn. Nếu chưa dương thì bắt đầu từ 1.", "Round the average <b>down</b> and add 1: the first whole number strictly above it. If that is not positive, start from 1."], { m: 1 });
    push(2, ["Bỏ mảng vào tập hợp", "Put the array into a set"], ["Để hỏi “số này có trong mảng không” chỉ mất một bước.", "Then asking “is this number in the array” takes one step."], { m: 1, lines: [0] });
    push(2, [`Bắt đầu từ ${from}`, `Start from ${from}`], [`${frac[0]} làm tròn xuống là ${num(fl)}, cộng 1 được ${num(fl + 1)}.${fl + 1 < 1 ? " Chưa dương, nên lấy <b>1</b>." : ""}`, `${frac[1]} rounded down is ${numE(fl)}, plus 1 is ${numE(fl + 1)}.${fl + 1 < 1 ? " Not positive, so take <b>1</b>." : ""}`], { m: 2, x: from, lines: [1] });
    let x = from;
    while (P.has(x)) { push(2, [`${x} có trong mảng`, `${x} is in the array`], [`Bỏ qua, thử <b>${x + 1}</b>.`, `Skip it and try <b>${x + 1}</b>.`], { m: 2, x, hit: x, lines: [2, 3] }); x++; }
    push(2, [`${x} không có trong mảng`, `${x} is not in the array`], ["Dừng ở đây. Mọi số nhỏ hơn đều đã bị loại.", "Stop here. Every smaller number has been ruled out."], { m: 2, x, ok: true, lines: [2, 4] });
    if (x !== answer) throw new Error("recorded run differs from brute force");
    end([`Số cần tìm: <b>${answer}</b>.`, `The number is <b>${answer}</b>.`], ["Mảng có n số nên đi lên nhiều nhất n bước: <b>O(n)</b>. Tập hợp tốn O(n) bộ nhớ.", "The array has n numbers, so at most n steps up: <b>O(n)</b>. The set takes O(n) memory."], ["“Lớn hơn hẳn” một số không nguyên: <b>làm tròn xuống rồi cộng 1</b>. Tìm số vắng mặt: dùng <b>tập hợp</b>, như bài 41.", "“Strictly above” a fraction: <b>round down, then add 1</b>. To find a missing number, use a <b>set</b>, as in problem 41."], { m: 2, x, ok: true, lines: [4] });
    return { answer, steps, A, n, sum, fl, av };
  },

  draw(st, g, { A, n, sum, fl, av, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("h1", ["mảng", "array"], { size: 13.5 });
    cells("a", A.map((v) => String(v).replace("-", "−")), (v, i) => (st.hit === A[i] ? "g1#" : "g0"), { idx: false, max: 46 });
    y += 2;
    note("av", st.m ? [`trung bình = ${av[0]}`, `average = ${av[1]}`] : [" ", " "], { size: 15, bold: true, c: "g3" });
    y += 4;
    note("h2", ["các số nguyên dương", "positive whole numbers"], { size: 13.5 });
    const L = Array.from({ length: answer + 1 }, (_, i) => i + 1);
    cells("c", L, (v) => (v === st.x ? (st.ok ? "g2#" : st.bad ? "red#" : "g1#") : st.m > 0 && v * n <= sum ? "line-" : st.m > 1 && v < st.x ? "g0" : "line"), { idx: false, max: 40, h: 36 });
    note("k", st.m > 0 && sum >= n ? ["mờ: không lớn hơn trung bình", "faded: not above the average"] : [" ", " "], { size: 13 });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
