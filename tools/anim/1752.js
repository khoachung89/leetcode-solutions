const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1752, Check if Array Is Sorted and Rotated. Bend the array into a circle. Rotating only changes where the reading starts, and a sorted circle goes down at most once, so count the drops all the way round, the step from last to first included. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 1, 3, 5, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 4, 5, 1, 2]] },
    ex1: { name: ["Tất cả bằng nhau", "All equal"], input: [[2, 2, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 8), A = arr(n, () => r(1, 9)); if (r(0, 2)) { A.sort((a, b) => a - b); const k = r(0, n - 1); A.push(...A.splice(0, k)); } return [A];
  },
  code: [
    "n = len(nums)",
    "drops = 0",
    "for i in range(n):",
    "    if nums[i] > nums[(i + 1) % n]:",
    "        drops += 1",
    "return drops <= 1",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, bad = A.map((v, i) => v > A[(i + 1) % n]), drops = bad.filter(Boolean).length, answer = drops <= 1;
    let plain = false; for (let k = 0; k < n; k++) { const B = [...A.slice(k), ...A.slice(0, k)]; if (B.every((v, i) => !i || B[i - 1] <= v)) plain = true; }
    if (plain !== answer) throw new Error("drops differ from trying every rotation");
    const inLine = drops - (bad[n - 1] ? 1 : 0), at = bad.indexOf(true), start = at < 0 ? 0 : (at + 1) % n, read = [...A.slice(start), ...A.slice(0, start)].slice(0, 9).join(", ") + (n > 9 ? ", …" : "");
    push(0, ["Có phải dãy tăng dần bị xoay?", "Is it a sorted array, rotated?"], ["Xoay là lấy một khúc đầu dời ra cuối. Hai số bằng nhau đứng cạnh nhau vẫn được.", "Rotating moves a front part to the back. Equal neighbours are allowed."], { row: 1 });
    push(0, answer ? ["Đáp án: đúng", "The answer: true"] : ["Đáp án: sai", "The answer: false"], answer ? [`Bắt đầu đọc từ ô xanh ngọc: ${read}. Không lần nào giảm.`, `Read from the teal cell: ${read}. It never goes down.`] : ["Bắt đầu đọc từ ô nào cũng gặp chỗ giảm.", "Wherever the reading starts, it goes down somewhere."], { row: 1, start: answer ? start : -1 });
    push(1, ["Đếm chỗ giảm từ trái sang phải?", "Count the drops from left to right?"], !answer && inLine === 1 ? [`Chỉ thấy <b>1</b> chỗ giảm, dễ kết luận là đúng. Nhưng số cuối ${num(A[n - 1])} lại <b>lớn hơn</b> số đầu ${num(A[0])}, nên nối lại là hỏng.`, `There is just <b>1</b> drop, which looks fine. But the last number ${numE(A[n - 1])} is <b>greater</b> than the first, ${numE(A[0])}, so joining them breaks it.`] : [`Được ${num(inLine)}, nhưng còn thiếu bước từ <b>số cuối về số đầu</b>. Với 2, 1, 3, 4 thì thiếu bước đó là trả lời sai.`, `That gives ${numE(inLine)}, but it skips the step from the <b>last to the first</b>. For 2, 1, 3, 4 skipping it gives a wrong answer.`], { row: 1, line: 1 });
    push(1, ["Uốn mảng thành vòng tròn", "Bend the array into a circle"], ["Xoay chỉ đổi <b>chỗ bắt đầu đọc</b>, vòng tròn vẫn vậy. Dãy tăng dần đi hết một vòng chỉ giảm <b>nhiều nhất một lần</b>.", "Rotating only changes <b>where the reading starts</b>; the circle stays the same. A sorted one goes down <b>at most once</b> per lap."], { k: 0 });
    push(2, ["Đi một vòng, đếm chỗ giảm", "Go round once and count the drops"], ["Bắt đầu với 0 chỗ giảm.", "Start with 0 drops."], { k: 0, d: 0, lines: [0, 1] });
    let d = 0;
    for (let i = 0; i < n; i++) { const x = A[i], z = A[(i + 1) % n], last = i === n - 1; if (bad[i]) d++; push(2, bad[i] ? [`${num(x)} > ${num(z)}: chỗ giảm thứ ${d}`, `${numE(x)} > ${numE(z)}: drop number ${d}`] : [`${num(x)} ≤ ${num(z)}: không giảm`, `${numE(x)} ≤ ${numE(z)}: no drop`], last ? ["Đây là bước từ <b>số cuối về số đầu</b>, khép kín vòng.", "This is the step from the <b>last to the first</b>, closing the circle."] : bad[i] ? (d === 1 ? ["Một chỗ giảm thì vẫn được: đó có thể là chỗ nối.", "One drop is still fine: it may be the seam."] : ["Quá một chỗ rồi.", "That is more than one."]) : [`Vẫn ${d} chỗ giảm.`, `Still ${d} drop${es(d)}.`], { k: i + 1, i, d, lines: bad[i] ? [2, 3, 4] : [2, 3] }); }
    end(answer ? [`${drops ? "1 chỗ giảm" : "Không chỗ nào giảm"}: <b>đúng</b>. Đọc từ ô xanh ngọc là được dãy tăng dần.`, `${drops ? "1 drop" : "No drops"}: <b>true</b>. Read from the teal cell to get the sorted array.`] : [`${num(drops)} chỗ giảm, quá một: <b>sai</b>.`, `${numE(drops)} drops, more than one: <b>false</b>.`], ["Đi một vòng: <b>O(n)</b>. Thử từng cách xoay thì mất O(n²).", "One lap: <b>O(n)</b>. Trying every rotation takes O(n²)."], ["Thấy chữ \"xoay\", hãy nghĩ tới <b>vòng tròn</b> và chỉ số <b>(i + 1) % n</b>.", "When you see \"rotated\", think of a <b>circle</b> and the index <b>(i + 1) % n</b>."], { k: n, d: drops, start: answer ? start : -1, lines: [5] });
    return { answer, steps, A, n, bad, start };
  },

  draw(st, g, { A, n, bad, start, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ring = (k, list, f = () => "", o = {}) => { const n = list.length, R = o.R || 84, r = o.r || Math.min(18, Math.PI * R / n * .82), cy = y + R + r + 4, at = (i, q = R) => { const a = -Math.PI / 2 + (i + .5 * (o.half || 0)) * 2 * Math.PI / n; return [(o.x || W / 2) + Math.cos(a) * q, cy + Math.sin(a) * q]; }; list.forEach((v, i) => { const [a, b] = at(i); g.box(k + i, a, b, 2 * r, 2 * r, { t: v, size: Math.min(16, sizeOf([v], 2 * r - 6, 16)), bold: true, r, ...look(f(v, i)) }); }); y = cy + R + r + 8; return { at, cy, r, R }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (st.row) {
      y += 6;
      const R = cells("a", A, (v, i) => (i === st.start ? "g2#" : "g0"), { max: 50 });
      if (st.line) { y += 6; for (let i = 0; i < n - 1; i++) g.text("s" + i, (R.X(i) + R.X(i + 1)) / 2, y + 8, bad[i] ? ">" : "≤", { size: 17, bold: true, c: bad[i] ? "red" : "g2" }); y += 24; if (bad[n - 1]) { const b = y + 6; g.line("w1", R.X(n - 1), y - 26, R.X(n - 1), b + 8, { c: "red", w: 2.2, dash: true }); g.line("w2", R.X(n - 1), b + 8, R.X(0), b + 8, { c: "red", w: 2.2, dash: true }); g.line("w3", R.X(0), b + 8, R.X(0), y - 26, { c: "red", w: 2.2, dash: true, arrow: true }); g.text("wt", W / 2, b + 24, [`${A[n - 1]} > ${A[0]}: bị bỏ sót`, `${A[n - 1]} > ${A[0]}: overlooked`], { size: 14, bold: true, c: "red" }); y += 40; } }
    } else {
      y += 20;
      const R = ring("r", A, (v, i) => (st.done ? (i === st.start ? "g2#" : "g0") : i === st.i || (st.i !== undefined && i === (st.i + 1) % n) ? "g1!" : "g0"), { R: 86, r: Math.min(20, 220 / n) });
      if (n > 1) for (let i = 0; i < n; i++) { const [a, b] = R.at(i), [c, e] = R.at((i + 1) % n), L = Math.hypot(c - a, e - b) || 1, t = (R.r + 5) / L, seen = i < st.k, now = i === st.i; g.line("e" + i, a + (c - a) * t, b + (e - b) * t, c - (c - a) * t, e - (e - b) * t, { arrow: true, w: now ? 3.6 : 2.2, c: seen ? (bad[i] ? "red" : "g2") : "line", bend: n === 2 ? 14 : 0 }); }
      const [tx, ty] = R.at(0, R.R + R.r + 13); g.text("first", tx, ty, ["đầu mảng", "array start"], { size: 13, c: "ink" });
      if (st.d !== undefined) { g.text("dn", W / 2, R.cy - 13, String(st.d), { size: 26, bold: true, c: st.d > 1 ? "red" : "g2" }); g.text("dt", W / 2, R.cy + 18, g.t(["chỗ giảm", st.d === 1 ? "drop" : "drops"]), { size: 13.5, c: "ink" }); }
    }
    if (st.done) ans(answer ? ["đúng", "true"] : ["sai", "false"]);
    g.text("floor", 0, y, "");
  },
};
