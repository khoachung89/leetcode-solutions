const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 991, Broken Calculator. Forwards one never knows whether to double or to subtract first. Backwards there is no choice: an odd number can only come from subtracting, and an even one is best halved. Viewers play, pause, step or scrub, switch language, change speed and try random two small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, 22] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, 10] },
    ex1: { name: ["Đích nhỏ hơn", "The target is smaller"], input: [10, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 12), r(1, 60)];
  },
  code: [
    ["số phép = 0,     đi ngược từ đích", "steps = 0,     go backwards from the target"],
    ["trong khi đích > số đầu:", "while target > start:"],
    ["    đích chẵn:     đích / 2          (ngược của × 2)", "    target even:     target / 2          (undoes × 2)"],
    ["    đích lẻ:     đích + 1          (ngược của − 1)", "    target odd:     target + 1          (undoes − 1)"],
    ["    số phép + 1", "    steps + 1"],
    ["trả về số phép + (số đầu − đích)          (chỉ còn trừ 1)", "return steps + (start − target)          (only − 1 is left)"],
  ],

  record([a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const P = [b], E = []; let t = b, c = 0; while (t > a) { const ev = t % 2 === 0; t = ev ? t / 2 : t + 1; c++; P.unshift(t); E.unshift(ev ? "×2" : "−1"); } const gap = a - t; if (gap) { P.unshift(a); E.unshift(`−${gap}`); } const answer = c + gap, n = P.length, sm = n <= 12 && b < 100000 && a < 100000; let g0 = a, gs = 0; while (g0 < b) { g0 *= 2; gs++; } const gr = gs + g0 - b, fw = n <= 9 ? P.map(num).join(" → ") : "…", fe = n <= 9 ? P.map(numE).join(" → ") : "…";
    push(0, [`Từ ${num(a)} tới ${num(b)}, chỉ có × 2 và − 1`, `From ${numE(a)} to ${numE(b)} with only × 2 and − 1`], ["Máy tính hỏng chỉ còn <b>nhân đôi</b> và <b>trừ 1</b>. Cần ít nhất mấy phép?", "The broken calculator can only <b>double</b> and <b>subtract 1</b>. How few operations are needed?"], { k: 0 });
    push(0, [`Ít nhất ${num(answer)} phép`, `At least ${numE(answer)} operation${es(answer)}`], [n > 1 ? `${fw}.` : "Đã bằng nhau rồi.", n > 1 ? `${fe}.` : "They are equal already."], { k: n });
    push(1, ["Nhân đôi tới khi vượt rồi trừ dần?", "Double until past it, then subtract?"], gr > answer ? [`${num(a)} lên tới ${num(g0)}, rồi trừ ${num(g0 - b)} lần: <b>${num(gr)} phép</b>. Trừ <b>trước</b> khi nhân đôi thì lợi hơn nhiều.`, `${numE(a)} goes up to ${numE(g0)}, then ${numE(g0 - b)} subtraction${es(g0 - b)}: <b>${numE(gr)} operations</b>. Subtracting <b>before</b> doubling is worth far more.`] : [`Lần này cũng ${num(gr)} phép, nhưng thường trừ trước khi nhân đôi mới lợi. Đi xuôi thì khó biết lúc nào.`, `It takes ${numE(gr)} here too, but often it pays to subtract before doubling. Going forwards, it is hard to know when.`], { k: 0 });
    push(2, ["Đi ngược từ đích", "Go backwards from the target"], ["Hai phép ngược: <b>chia đôi</b> (chỉ khi chẵn) và <b>cộng 1</b>. Số lẻ thì buộc phải cộng 1. Số chẵn thì chia đôi ngay là nhanh nhất.", "The undo steps are <b>halving</b> (only when even) and <b>adding 1</b>. An odd number must add 1. An even one is fastest halved at once."], { k: 1, lines: [0] });
    if (sm) { let x = b, k = 1; while (x > a) { const ev = x % 2 === 0, z = ev ? x / 2 : x + 1; k++; push(2, ev ? [`${num(x)} chẵn: chia đôi còn ${num(z)}`, `${numE(x)} is even: halve it to ${numE(z)}`] : [`${num(x)} lẻ: cộng 1 thành ${num(z)}`, `${numE(x)} is odd: add 1 to get ${numE(z)}`], ev ? [`Đi xuôi là ${num(z)} × 2 = ${num(x)}.`, `Forwards this is ${numE(z)} × 2 = ${numE(x)}.`] : [`Đi xuôi là ${num(z)} − 1 = ${num(x)}. Số lẻ không thể do nhân đôi mà ra.`, `Forwards this is ${numE(z)} − 1 = ${numE(x)}. An odd number never comes from doubling.`], { k, s: k - 1, lines: ev ? [1, 2, 4] : [1, 3, 4] }); x = z; } if (gap) push(2, [`${num(x)} đã dưới ${num(a)}: còn trừ ${num(gap)} lần`, `${numE(x)} is below ${numE(a)}: ${numE(gap)} subtraction${es(gap)} left`], ["Từ số đầu chỉ cần trừ 1 cho tới khi bằng nó.", "From the start just subtract 1 until it is reached."], { k: n, s: answer, lines: [5] }); else push(2, [`Đã gặp số đầu ${num(a)}`, `The start ${numE(a)} is reached`], ["Không cần thêm phép nào.", "Nothing more is needed."], { k: n, s: answer, lines: [5] }); } else push(2, ["Lặp lại tới khi không lớn hơn số đầu", "Repeat until not above the start"], [`${num(c)} bước ngược, rồi trừ ${num(gap)} lần.`, `${numE(c)} steps back, then ${numE(gap)} subtraction${es(gap)}.`], { k: 0, lines: [1, 2, 3, 4, 5] });
    end([`Ít nhất <b>${num(answer)}</b> phép.`, `At least <b>${numE(answer)}</b> operation${es(answer)}.`], ["Cứ hai bước thì chia đôi ít nhất một lần: <b>O(log đích)</b>.", "At least one halving in every two steps: <b>O(log target)</b>."], ["Đi xuôi phải đoán? <b>Thử đi ngược</b>: nhiều khi mỗi bước chỉ còn một lựa chọn.", "Going forwards means guessing? <b>Try backwards</b>: often each step has just one choice."], { k: n });
    return { answer, steps, P: sm ? P : [], E, n, sm, a, b, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { P, E, n, sm, a, b, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(đường đi quá dài để vẽ)", "(path too long to draw)"]); else { const bw = Math.max(38, ...P.map((v) => String(v).length * 10 + 14)), cw = bw + 40, per = Math.max(2, Math.min(n, Math.floor((W - 12 + 40) / cw))), rows = Math.ceil(n / per); P.forEach((v, i) => { const r = Math.floor(i / per), c = i % per, cnt = Math.min(n, per), x0 = W / 2 - (cnt * cw - 40) / 2 + bw / 2, x = x0 + c * cw, cy = y + 26 + r * 70, on = i >= n - st.k || i === 0 || i === n - 1; if (i) { const h = i > n - st.k; if (c || r) { const xa = c ? x - cw + bw / 2 + 4 : x - bw / 2 - 3, xb = x - bw / 2 - 4; if (c) { g.line("e" + i, xa, cy, xb, cy, { c: h ? (E[i - 1] === "×2" ? "g0" : "g1") : "line", w: h ? 2.6 : 1.4, arrow: true }); g.text("o" + i, (xa + xb) / 2, cy - 13, h ? E[i - 1] : "", { size: 13.5, bold: true, c: E[i - 1] === "×2" ? "g0" : "g1" }); } else { const py = cy - 70, xe = x0 + (per - 1) * cw; g.line("e" + i, xe, py + 18, x, cy - 18, { c: h ? (E[i - 1] === "×2" ? "g0" : "g1") : "line", w: h ? 2.2 : 1.2, arrow: true }); g.text("o" + i, (xe + x) / 2, cy - 45, h ? E[i - 1] : "", { size: 13.5, bold: true, c: E[i - 1] === "×2" ? "g0" : "g1" }); } } } const last = st.part === 2 && i === n - st.k; g.box("p" + i, x, cy, bw, 34, { t: on ? String(v) : "", size: 16.5, bold: true, r: 8, c: i === 0 ? "g3" : i === n - 1 ? "g2" : on ? "g0" : "line", fill: on ? "tint" : "pane", dash: !on, on: last }); }); y += 26 + (rows - 1) * 70 + 26; if (st.s != null && !st.done) note("ss", [`đã dùng ${st.s} phép`, `${st.s} operation${st.s === 1 ? "" : "s"} so far`], { size: 14, bold: true, c: "g2" }); else if (!st.done) note("lg", ["tím: số đầu; xanh lá: đích", "purple: start; green: target"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`${out} phép`, `${outE} operation${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
