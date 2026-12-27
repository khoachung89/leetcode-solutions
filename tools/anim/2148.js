const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2148, Count Elements With Strictly Smaller and Greater Elements. An element has something smaller and something larger exactly when it is neither the minimum nor the maximum, so two numbers are enough to decide. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 7, -3, 15, 7, 15, -3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[11, 7, 2, 15]] },
    ex1: { name: ["Mọi số bằng nhau", "All equal"], input: [[4, 4, 4, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(-6, 12))];
  },
  code: [
    "lo, hi = min(nums), max(nums)",
    "count = 0",
    "for x in nums:",
    "    if lo < x < hi:",
    "        count += 1",
    "return count",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, lo = Math.min(...A), hi = Math.max(...A), ok = A.map((x) => x > lo && x < hi), nl = A.filter((x) => x === lo).length, nh = A.filter((x) => x === hi).length, flat = lo === hi;
    let answer = 0; const plain = A.filter((x) => A.some((v) => v < x) && A.some((v) => v > x)).length;
    push(0, ["Đếm số vừa có số nhỏ hơn, vừa có số lớn hơn", "Count numbers with a smaller and a larger one"], ["Trong mảng phải có ít nhất một số <b>nhỏ hơn hẳn</b> nó và một số <b>lớn hơn hẳn</b> nó. Bằng nhau thì không tính.", "The array must hold a <b>strictly smaller</b> and a <b>strictly larger</b> number. Equal does not count."], { m: 0 });
    push(0, [`Đáp án: ${plain}`, `The answer: ${plain}`], plain ? ["Các cột màu xanh ngọc là những số được đếm.", "The teal bars are the numbers that count."] : ["Không số nào thỏa cả hai điều kiện.", "No number meets both conditions."], { m: n });
    push(1, ["Lấy độ dài trừ 2?", "Just take the length minus 2?"], Math.max(0, n - 2) !== plain ? [flat ? `Bỏ một số nhỏ nhất và một số lớn nhất thì còn ${n - 2}, <b>sai</b>: cả ${n} số đều vừa nhỏ nhất vừa lớn nhất.` : `Được ${n - 2}, nhưng đáp án là ${plain}. <b>Sai</b> vì số nhỏ nhất ${num(lo)} có ${nl} bản, số lớn nhất ${num(hi)} có ${nh} bản.`, flat ? `Dropping one minimum and one maximum leaves ${n - 2}, which is <b>wrong</b>: all ${n} numbers are both the smallest and the largest.` : `That gives ${n - 2}, but the answer is ${plain}. <b>Wrong</b>: the minimum ${numE(lo)} has ${nl} cop${nl === 1 ? "y" : "ies"}, the maximum ${numE(hi)} has ${nh}.`] : ["Ở đây thì đúng, vì số nhỏ nhất và số lớn nhất chỉ có một bản. Có bản trùng là <b>sai</b>.", "It works here, because the minimum and the maximum appear once each. With repeats it is <b>wrong</b>."], { m: 0, ext: true });
    push(1, ["Chỉ số nhỏ nhất và lớn nhất bị loại", "Only the minimum and the maximum fail"], ["Không ai nhỏ hơn số <b>nhỏ nhất</b>, không ai lớn hơn số <b>lớn nhất</b>. Mọi số nằm giữa đều được, khỏi phải tìm trong mảng cho từng số.", "Nothing is below the <b>minimum</b>, nothing is above the <b>maximum</b>. Everything in between works, with no search for each number."], { m: 0 });
    push(2, flat ? [`Nhỏ nhất và lớn nhất đều là ${num(lo)}`, `Minimum and maximum are both ${numE(lo)}`] : [`Nhỏ nhất ${num(lo)}, lớn nhất ${num(hi)}`, `Minimum ${numE(lo)}, maximum ${numE(hi)}`], [flat ? "Hai vạch trùng nhau, không còn chỗ nào ở giữa." : "Đi qua mảng một lượt. Số được đếm phải nằm <b>hẳn giữa</b> hai vạch này.", flat ? "The two lines coincide, with no room in between." : "One pass finds both. A number counts only if it lies <b>strictly between</b> the two lines."], { m: 0, ln: true, cnt: 0, lines: [0, 1] });
    A.forEach((x, i) => { if (ok[i]) answer++; push(2, ok[i] ? [`${num(lo)} < ${num(x)} < ${num(hi)}: đếm, được ${answer}`, `${numE(lo)} < ${numE(x)} < ${numE(hi)}: count it, now ${answer}`] : [`${num(x)} là số ${flat ? "nhỏ nhất và lớn nhất" : x === lo ? "nhỏ nhất" : "lớn nhất"}: bỏ`, `${numE(x)} is the ${flat ? "minimum and maximum" : x === lo ? "minimum" : "maximum"}: skip`], ok[i] ? ["Có số nhỏ hơn và có số lớn hơn.", "Something is smaller and something is larger."] : x === lo ? ["Không số nào nhỏ hơn nó.", "Nothing is smaller."] : ["Không số nào lớn hơn nó.", "Nothing is larger."], { m: i + 1, now: i, ln: true, cnt: answer, lines: ok[i] ? [2, 3, 4] : [2, 3] }); });
    if (answer !== plain) throw new Error("recorded run differs from searching for each element");
    end([`Có <b>${answer}</b> số nằm hẳn ở giữa.`, `<b>${answer}</b> number${es(answer)} lie${answer === 1 ? "s" : ""} strictly in between.`], ["Một lượt tìm hai đầu, một lượt đếm: <b>O(n)</b>, bộ nhớ <b>O(1)</b>. Dò riêng cho từng số thì mất O(n²).", "One pass for the two ends, one to count: <b>O(n)</b> time, <b>O(1)</b> memory. Searching for each number costs O(n²)."], ["“Có ai nhỏ hơn không?” Chỉ cần so với <b>số nhỏ nhất</b>. Khỏi phải sắp xếp.", "“Is anything smaller?” Compare with <b>the minimum</b> alone. No sorting needed."], { m: n, ln: true, lines: [5] });
    return { answer, steps, A, lo, hi, ok, L: A.map(num) };
  },

  draw(st, g, { A, lo, hi, ok, L, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const n = A.length, c = Math.min(50, (W - 46) / n), x0 = (W - 40 - n * c) / 2 + c / 2 + 2, X = (i) => x0 + i * c, H = 116, top = 16, base = top + H, hh = (v) => (hi === lo ? H * .6 : 16 + (v - lo) / (hi - lo) * (H - 16));
    A.forEach((v, i) => { const h = hh(v), done = i < st.m, s = st.ext ? (v === lo || v === hi ? "red#" : "g0") : st.now === i ? (ok[i] ? "g2#!" : "red#!") : done ? (ok[i] ? "g2#" : "soft") : "g0"; g.box("b" + i, X(i), base - h / 2, c - 8, h, { t: "", r: 4, ...look(s) }); g.text("v" + i, X(i), base + 15, L[i], { size: Math.min(17, c * .42), bold: true, c: st.now === i ? (ok[i] ? "g2" : "red") : "ink" }); });
    if (st.ln) { const xe = X(n - 1) + c / 2 + 2; [[lo, "min", 0], [hi, "max", 1]].forEach(([v, t, q]) => { if (q && lo === hi) { g.text("t1", xe + 4, base - hh(v) + 15, "max", { size: 14, bold: true, a: "start", c: "g1" }); return; } const yy = base - hh(v); g.line("l" + q, X(0) - c / 2, yy, xe, yy, { c: "g1", w: 2, dash: true, layer: 2 }); g.text("t" + q, xe + 4, yy, t, { size: 14, bold: true, a: "start", c: "g1" }); }); }
    y = base + 30;
    if (st.cnt !== undefined) note("n", [`đếm được: ${st.cnt}`, `count: ${st.cnt}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
