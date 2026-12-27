const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1800, Maximum Ascending Subarray Sum. Every place where the numbers stop rising cuts the array, and because all numbers are positive each whole rising run beats any part of it, so one running sum is enough. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 9, 6, 40, 38, 3, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[10, 20, 30, 5, 10, 50]] },
    ex1: { name: ["Không tăng lần nào", "It never rises"], input: [[5, 5, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(1, 60))];
  },
  code: [
    "best = cur = nums[0]",
    "for i in range(1, len(nums)):",
    "    if nums[i] > nums[i - 1]:",
    "        cur += nums[i]",
    "    else:",
    "        cur = nums[i]",
    "    best = max(best, cur)",
    "return best",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = []; let cur = A[0], best = A[0], from = 0, bw = [0, 0];
    for (let i = 1; i < n; i++) { const up = A[i] > A[i - 1]; if (up) cur += A[i]; else { cur = A[i]; from = i; } const nw = cur > best; if (nw) { best = cur; bw = [from, i]; } S.push({ i, up, cur, best, from, nw, bw: [...bw] }); }
    const answer = best; let plain = 0; for (let a = 0; a < n; a++) { let t = 0; for (let b = a; b < n; b++) { if (b > a && A[b] <= A[b - 1]) break; t += A[b]; plain = Math.max(plain, t); } } if (answer !== plain) throw new Error("recorded run differs from trying every stretch");
    const runs = []; A.forEach((v, i) => { if (i && v > A[i - 1]) { runs.at(-1)[1] = i; runs.at(-1)[2] += v; } else runs.push([i, i, v]); });
    const long = runs.reduce((m, x) => (x[1] - x[0] > m[1] - m[0] ? x : m)), len = (x) => x[1] - x[0] + 1, sum = (x) => { const L = A.slice(x[0], x[1] + 1); return L.length > 1 ? L.slice(0, 8).join(" + ") + (L.length > 8 ? " + …" : "") + " = " : ""; };
    push(0, ["Đoạn tăng nào có tổng lớn nhất?", "Which rising stretch has the largest sum?"], ["Đoạn phải liền nhau và <b>tăng hẳn</b>: số sau lớn hơn số trước, bằng nhau cũng không được. Mọi số đều dương.", "The stretch must be contiguous and <b>strictly rising</b>: each number larger than the last, equal is not allowed. All numbers are positive."]);
    push(0, [`Tổng lớn nhất: ${num(answer)}`, `The largest sum: ${numE(answer)}`], bw[0] === bw[1] ? [`Đoạn tốt nhất chỉ gồm một số: <b>${num(answer)}</b>.`, `The best stretch is a single number: <b>${numE(answer)}</b>.`] : [`${sum(bw)}<b>${answer}</b>.`, `${sum(bw)}<b>${answer}</b>.`], { bw, show: 1 });
    push(1, ["Lấy đoạn tăng dài nhất?", "Take the longest rising stretch?"], long[2] !== answer && len(long) === len(bw) ? [`Có nhiều đoạn cùng dài ${len(bw)} số: đoạn gặp trước tổng ${long[2]}, đoạn sau tới <b>${answer}</b>. Chỉ nhìn độ dài thì <b>không biết</b> chọn đoạn nào.`, `Several stretches have ${len(bw)} number${es(len(bw))}: the first sums to ${long[2]}, a later one to <b>${answer}</b>. Length alone <b>cannot tell</b> which to pick.`] : long[2] !== answer ? [`Đoạn dài nhất có ${len(long)} số, tổng chỉ ${long[2]}. Đoạn ${len(bw)} số kia được tới <b>${answer}</b>. Dài nhất chưa chắc có tổng lớn nhất, nên cách này <b>sai</b>.`, `The longest one has ${len(long)} number${es(len(long))} and a sum of only ${long[2]}. The one with ${len(bw)} number${es(len(bw))} reaches <b>${answer}</b>. The longest need not have the largest sum, so this is <b>wrong</b>.`] : ["Ở ví dụ này thì vẫn ra đúng. Nhưng với 1, 2, 3, 2, 90: đoạn dài nhất có tổng 6, còn 2 + 90 = <b>92</b>. Phải so <b>tổng</b>, không so độ dài.", "It works on this example. But take 1, 2, 3, 2, 90: the longest one sums to 6, while 2 + 90 = <b>92</b>. Compare <b>sums</b>, not lengths."], { long });
    push(1, ["Cắt mảng ở chỗ thôi tăng", "Cut where the rise stops"], ["Mảng tách thành các khúc rời nhau. Mọi số đều dương, nên lấy <b>cả khúc</b> luôn hơn lấy một phần. Chỉ cần so tổng của từng khúc.", "The array falls apart into separate runs. All numbers are positive, so a <b>whole run</b> always beats a part of it. Just compare the sums of the runs."], { runs });
    push(2, [`Bắt đầu từ ${A[0]}`, `Start with ${A[0]}`], ["Khúc đang cộng và kết quả tốt nhất đều là số đầu tiên.", "The current run and the best sum are both the first number."], { i: 0, from: 0, cur: A[0], best: A[0], lines: [0] });
    S.forEach((q) => { const x = A[q.i], p = A[q.i - 1]; push(2, q.up ? [`${x} > ${p}: cộng tiếp, được ${q.cur}`, `${x} > ${p}: keep adding, now ${q.cur}`] : [`${x} ${x === p ? "=" : "<"} ${p}: cắt, bắt đầu lại từ ${x}`, `${x} ${x === p ? "=" : "<"} ${p}: cut, start again from ${x}`], [(q.up ? "Khúc còn tăng. " : "Khúc cũ kết thúc ở đây. ") + (q.nw ? `Tốt nhất tới giờ: <b>${q.best}</b>.` : `Chưa hơn ${q.best}.`), (q.up ? "The run is still rising. " : "The old run ends here. ") + (q.nw ? `The best so far: <b>${q.best}</b>.` : `This does not beat ${q.best}.`)], { i: q.i, from: q.from, cur: q.cur, best: q.best, lines: q.up ? [1, 2, 3, 6] : [1, 4, 5, 6] }); });
    end([`Tổng lớn nhất là <b>${answer}</b>.`, `The largest sum is <b>${answer}</b>.`], ["Đi qua mảng một lần: <b>O(n)</b>. Chỉ nhớ hai số.", "One pass over the array: <b>O(n)</b>. Only two numbers are kept."], ["Đoạn liền nhau bị cắt bởi một điều kiện: giữ <b>giá trị của khúc đang mở</b> và <b>kỷ lục</b>. Có số âm thì cần thuật toán Kadane (bài 53).", "A stretch that a condition can cut: keep the <b>value of the open run</b> and the <b>record</b>. With negatives, use Kadane's algorithm (problem 53)."], { bw, lines: [7] });
    return { answer, steps, A };
  },

  draw(st, g, { A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4; const inn = (w, i) => w && i >= w[0] && i <= w[1], runOf = (i) => st.runs.findIndex((w) => inn(w, i));
    const B = bars("b", A, 130, (v, i) => (st.bw ? (inn(st.bw, i) ? "g2#" : "line") : st.long ? (inn(st.long, i) ? "red#" : "line") : st.runs ? (runOf(i) % 2 ? "g3#" : "g0#") : st.i === undefined ? "g0" : i > st.i ? "line" : i >= st.from ? (i === st.i ? "g1#" : "g1") : "g0"));
    if (st.runs) { st.runs.forEach((w, k) => { const a = B.X(w[0]) - B.c / 2 + 3, b = B.X(w[1]) + B.c / 2 - 3; g.line("rl" + k, a, y + 2, b, y + 2, { c: k % 2 ? "g3" : "g0", w: 3 }); g.text("rs" + k, (a + b) / 2, y + 17, w[2], { size: Math.min(15, B.c * .5), bold: true, c: k % 2 ? "g3" : "g0" }); }); y += 30; note("rn", ["số dưới gạch: tổng của khúc", "below each line: sum of the run"], { size: 13 }); }
    if (st.long) note("ln", [`đỏ: đoạn dài nhất gặp trước, tổng ${st.long[2]}`, `red: the first longest one, sum ${st.long[2]}`], { size: 14, c: "red" });
    if (st.cur !== undefined) { note("cu", [`khúc đang cộng: ${st.cur}`, `current run: ${st.cur}`], { size: 15, bold: true, c: "g1" }); note("be", [`tốt nhất: ${st.best}`, `best: ${st.best}`], { size: 15, bold: true, c: "g2" }); }
    if (st.done || st.show) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
