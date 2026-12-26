const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 152, Maximum Product Subarray. A negative number turns the smallest product into the largest. So keep both the largest and the smallest product of a stretch ending at each place. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 6 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, -2, 4, -1]] },
    ex1: { name: ["Có số 0 ở giữa", "A zero in the middle"], input: [[-1, -2, -3, 0, -4, -5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[-2, 0, -1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => r(-3, 4))];
  },
  code: [
    "best = cur_max = cur_min = nums[0]",
    "for x in nums[1:]:",
    "    if x < 0: cur_max, cur_min = cur_min, cur_max",
    "    cur_max = max(x, cur_max * x)",
    "    cur_min = min(x, cur_min * x)",
    "    best = max(best, cur_max)",
    "return best",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, toy = n <= 8, hi = [A[0]], lo = [A[0]], bs = [A[0]], kad = [A[0]];
    for (let i = 1; i < n; i++) { const x = A[i], a = hi[i - 1] * x + 0, b = lo[i - 1] * x + 0; hi.push(Math.max(x, a, b)); lo.push(Math.min(x, a, b)); bs.push(Math.max(bs[i - 1], hi[i])); kad.push(Math.max(x, kad[i - 1] * x + 0)); }
    const answer = bs[n - 1], only = Math.max(...kad), P = (x) => (x < 0 ? `(${num(x)})` : num(x));
    // Independent check: every stretch.
    let plain = -Infinity, at = [0, 0]; for (let i = 0; i < n; i++) { let p = 1; for (let j = i; j < n; j++) { p = p * A[j] + 0; if (p > plain) { plain = p; at = [i, j]; } } } if (plain !== answer) throw new Error("differs from every stretch");
    const prod = A.slice(at[0], at[1] + 1).slice(0, 8).map(P).join(" · "), one = at[0] === at[1], t = { hi: [], lo: [], bs: [] };
    push(0, ["Đoạn liền nhau có tích lớn nhất", "The stretch with the largest product"], ["Chọn các số <b>đứng cạnh nhau</b>, ít nhất một số. Có thể có số âm và số 0.", "Choose numbers <b>next to each other</b>, at least one. Negatives and zeros are allowed."], t);
    push(0, [`Lớn nhất: ${num(answer)}`, `The largest is ${numE(answer)}`], one ? [`Chỉ lấy một số: <b>${num(answer)}</b>.`, `Take a single number: <b>${numE(answer)}</b>.`] : [`${prod} = <b>${num(answer)}</b>.`, `${prod} = <b>${numE(answer)}</b>.`], { ...t, at });
    push(1, ["Chỉ giữ tích lớn nhất, như bài 53?", "Keep only the largest, as in problem 53?"], only !== answer ? [`Ra <b>${num(only)}</b>, sai. Gặp số âm, nó bắt đầu lại và vứt mất tích âm. Tích âm đó gặp số âm nữa sẽ thành <b>rất lớn</b>.`, `It gives <b>${numE(only)}</b>, wrong. At a negative it starts afresh and throws the negative product away. One more negative would make it <b>very large</b>.`] : ["Ở đây tình cờ đúng. Với 2, −1, −3 thì hỏng: ra 3 thay vì <b>6</b>, vì đã vứt mất tích âm −2.", "It happens to work here. With 2, −1, −3 it fails: 3 instead of <b>6</b>, because the negative product −2 was thrown away."], { ...t, kad: true });
    push(1, ["Giữ cả lớn nhất lẫn nhỏ nhất", "Keep both the largest and the smallest"], ["Nhân với số âm thì <b>nhỏ nhất thành lớn nhất</b> và ngược lại. Nhớ cả hai là đủ.", "Times a negative, the <b>smallest becomes the largest</b> and the other way round. Remembering both is enough."], t);
    if (toy) { const upto = (i) => ({ hi: hi.slice(0, i + 1), lo: lo.slice(0, i + 1), bs: bs.slice(0, i + 1), i });
    push(2, [`Bắt đầu với ${num(A[0])}`, `Start with ${numE(A[0])}`], ["Mới có một số: lớn nhất, nhỏ nhất và kỷ lục đều là nó.", "With one number, the largest, the smallest and the best are all that number."], { ...upto(0), lines: [0] });
    for (let i = 1; i < n; i++) { const x = A[i], up = bs[i] > bs[i - 1]; push(2, [`Gặp ${num(x)}: lớn nhất ${num(hi[i])}, nhỏ nhất ${num(lo[i])}`, `At ${numE(x)}: largest ${numE(hi[i])}, smallest ${numE(lo[i])}`], [(x < 0 ? "Số âm nên hai vai <b>đổi chỗ</b>. " : x === 0 ? "Số 0 xóa hết, coi như làm lại từ đầu. " : "") + (up ? `Kỷ lục mới: <b>${num(bs[i])}</b>.` : `Kỷ lục vẫn là ${num(bs[i])}.`), (x < 0 ? "A negative <b>swaps</b> the two roles. " : x === 0 ? "Zero wipes everything, a fresh start. " : "") + (up ? `New best: <b>${numE(bs[i])}</b>.` : `The best is still ${numE(bs[i])}.`)], { ...upto(i), cand: [x, hi[i - 1] * x + 0, lo[i - 1] * x + 0], lines: x < 0 ? [1, 2, 3, 4, 5] : [1, 3, 4, 5] }); } }
    else push(2, ["Đi hết mảng", "Walk through the array"], [`${num(n)} số.`, `${numE(n)} numbers.`], { ...t, lines: [1, 2, 3, 4, 5] });
    end([`Tích lớn nhất: <b>${num(answer)}</b>.`, `The largest product: <b>${numE(answer)}</b>.`], ["Đi một lượt, nhớ ba số: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "One pass, three numbers to remember: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Phép toán có thể <b>lật ngược thứ tự</b>? Giữ cả hai đầu, lớn nhất và nhỏ nhất. Bài 53 là bản cộng, chỉ cần một đầu.", "Can the operation <b>turn the order around</b>? Keep both ends, largest and smallest. Problem 53 is the sum version, where one end is enough."], { hi: toy ? hi : [], lo: toy ? lo : [], bs: toy ? bs : [], at });
    return { answer, steps, A, n, toy, kad: toy ? kad : [], only };
  },

  draw(st, g, { A, n, toy, kad, only, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const neg = (v) => String(v).replace("-", "−");
    if (!toy) note("b", ["(mảng không tiện vẽ)", "(array not practical to draw)"]); else {
      y += 6;
      const side = [["số", "number"], ["lớn nhất", "largest"], ["nhỏ nhất", "smallest"], ["kỷ lục", "best"]].map((q) => g.t(q)), row = (q) => A.map((_, i) => (q[i] === undefined ? "" : neg(q[i])));
      const rows = st.kad ? [A.map(neg), row(kad)] : [A.map(neg), row(st.hi), row(st.lo), row(st.bs)];
      const T = table("t", rows, (v, i, j) => { const now = j === st.i, prev = st.cand && j === st.i - 1; if (!i) return st.at && j >= st.at[0] && j <= st.at[1] ? "g2#" : now ? "g1#" : "g0"; if (v === "") return "line-"; if (st.kad) return "red"; if (i === 1) return now ? "g2#" : prev ? "g2!" : "g2"; if (i === 2) return now ? "g3#" : prev ? "g3!" : "g3"; return now ? "g1" : "line"; }, { side, sw: 66, max: 52, h: 38, size: 14.5 });
      y += 8;
      if (st.kad) note("kd", [`chỉ giữ lớn nhất: ${neg(only)}    đáp án đúng: ${neg(answer)}`, `largest only: ${neg(only)}    right answer: ${neg(answer)}`], { size: 14, bold: true, c: only === answer ? "g2" : "red" });
      if (st.cand) { const c = st.cand, mx = Math.max(...c), mn = Math.min(...c), names = [["chỉ lấy x", "x alone"], ["lớn cũ · x", "old largest · x"], ["nhỏ cũ · x", "old smallest · x"]], q = Math.min(124, (W - 8) / 3); c.forEach((v, i) => { const x = W / 2 + (i - 1) * q; g.text("cn" + i, x, y + 8, names[i], { size: 12.5 }); g.box("cv" + i, x, y + 34, q - 12, 30, { t: neg(v), size: 16, bold: true, r: 7, c: v === mx ? "g2" : v === mn ? "g3" : "line", ink: "ink", fill: v === mx || v === mn ? "tint" : "pane" }); }); y += 56; note("cl", ["xanh ngọc: lớn nhất    tím: nhỏ nhất", "teal: largest    purple: smallest"], { size: 13 }); }
    }
    if (st.done) ans(neg(answer));
    g.text("floor", 0, y, "");
  },
};
