const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3852, Smallest Pair With Different Frequencies. Count every value, sort the distinct values and walk through pairs in order; the first pair with different counts is the smallest one. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 5 to 9 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 1, 3, 1, 2, 4, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 2, 2, 3, 4]] },
    ex1: { name: ["Số lần đều bằng nhau", "All counts equal"], input: [[2, 2, 1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(5, 9), m = r(3, 5); return [arr(n, () => r(1, m))];
  },
  code: [
    "freq = Counter(nums)",
    "values = sorted(freq)",
    "for i, x in enumerate(values):",
    "    for y in values[i + 1:]:",
    "        if freq[x] != freq[y]:",
    "            return [x, y]",
    "return [-1, -1]",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const C = {}; for (const v of A) C[v] = (C[v] || 0) + 1; const V = Object.keys(C).map(Number).sort((a, b) => a - b), F = V.map((v) => C[v]), m = V.length; let right = [-1, -1]; for (let x = 100; x > 0; x--) for (let y = 100; y > x; y--) if (C[x] && C[y] && C[x] !== C[y]) right = [x, y];
    const none = right[0] < 0, times = (k) => (k === 1 ? "once" : k === 2 ? "twice" : `${k} times`), ix = [V.indexOf(right[0]), V.indexOf(right[1])];
    push(0, ["Cặp số nhỏ nhất có số lần khác nhau", "The smallest pair with different counts"], ["Tìm hai giá trị <b>x < y</b> có số lần xuất hiện khác nhau. Ưu tiên x nhỏ nhất, rồi y nhỏ nhất.", "Find two values <b>x < y</b> that appear a different number of times. Prefer the smallest x, then the smallest y."], { p: [] });
    push(0, none ? ["Đáp án: [−1, −1]", "The answer: [−1, −1]"] : [`Đáp án: [${right.join(", ")}]`, `The answer: [${right.join(", ")}]`], none ? ["Không có hai giá trị nào có số lần khác nhau.", "No two values have different counts."] : [`Số ${right[0]} có <b>${C[right[0]]}</b> lần, số ${right[1]} có <b>${C[right[1]]}</b> lần.`, `${right[0]} appears <b>${times(C[right[0]])}</b>, ${right[1]} appears <b>${times(C[right[1]])}</b>.`], { p: [], win: none ? 0 : right });
    if (m > 1 && F[0] === F[1]) push(1, ["Lấy hai giá trị nhỏ nhất?", "Take the two smallest values?"], [`Là ${V[0]} và ${V[1]}, nhưng cả hai đều có <b>${F[0]}</b> lần. Không hợp lệ.`, `Those are ${V[0]} and ${V[1]}, but both appear <b>${times(F[0])}</b>. Not allowed.`], { p: [], badv: [V[0], V[1]] });
    else push(1, ["Xét mọi cặp ô trong mảng?", "Look at every pair of cells?"], [`${A.length} ô có ${A.length * (A.length - 1) / 2} cặp, lại phải đếm lại cho từng cặp. Nhiều cặp trùng giá trị nhau.`, `${A.length} cell${es(A.length)} make ${A.length * (A.length - 1) / 2} pair${es(A.length * (A.length - 1) / 2)}, each needing a recount, and many repeat the same values.`], { p: [] });
    push(1, ["Đếm trước, rồi xét theo thứ tự tăng", "Count first, then go in order"], ["Xét x từ nhỏ tới lớn, với mỗi x xét y từ nhỏ tới lớn. <b>Cặp hợp lệ đầu tiên</b> chính là cặp nhỏ nhất.", "Take x from small to large, and for each x take y from small to large. <b>The first valid pair</b> is the smallest one."], { p: [] });
    push(2, ["Đếm từng giá trị", "Count each value"], [`Có <b>${m}</b> giá trị khác nhau, xếp từ nhỏ tới lớn. Mỗi ô vuông là một lần xuất hiện.`, `There ${m === 1 ? "is" : "are"} <b>${m}</b> distinct value${es(m)}, sorted. Each square is one appearance.`], { p: [], f: 1, lines: [0, 1] });
    let answer = [-1, -1];
    for (let j = 1; j < m && answer[0] < 0; j++) { const ok = F[0] !== F[j]; if (ok) answer = [V[0], V[j]]; push(2, ok ? [`x = ${V[0]}, y = ${V[j]}: ${F[0]} ≠ ${F[j]}`, `x = ${V[0]}, y = ${V[j]}: ${F[0]} ≠ ${F[j]}`] : [`x = ${V[0]}, y = ${V[j]}: cùng ${F[0]} lần`, `x = ${V[0]}, y = ${V[j]}: both ${times(F[0])}`], ok ? ["Số lần khác nhau. Đây là cặp hợp lệ đầu tiên nên trả về ngay.", "The counts differ. It is the first valid pair, so return it."] : ["Không hợp lệ. Thử y lớn hơn.", "Not valid. Try a larger y."], { p: [0, j], ok, f: 1, lines: ok ? [4, 5] : [3, 4] }); }
    if (answer[0] < 0) push(2, m === 1 ? ["Chỉ có một giá trị", "There is only one value"] : [`Mọi giá trị đều có ${F[0]} lần`, `Every value appears ${times(F[0])}`], [m === 1 ? "Không ghép được cặp nào. Trả về [−1, −1]." : `Đã giống hết số ${V[0]} thì cũng giống nhau, nên đổi x khác cũng vô ích. Trả về [−1, −1].`, m === 1 ? "No pair can be made. Return [−1, −1]." : `All equal to ${V[0]} means all equal to each other, so another x cannot help. Return [−1, −1].`], { p: [], f: 1, lines: [6] });
    if (answer.join() !== right.join()) throw new Error("recorded run differs from all pairs");
    end(none ? ["Không có cặp nào: <b>[−1, −1]</b>.", "There is no pair: <b>[−1, −1]</b>."] : [`Cặp nhỏ nhất: <b>[${answer.join(", ")}]</b>.`, `The smallest pair: <b>[${answer.join(", ")}]</b>.`], ["Đếm <b>O(n)</b>, sắp xếp k giá trị khác nhau <b>O(k log k)</b>. Vòng lặp đôi nhiều nhất <b>O(k²)</b>.", "Counting is <b>O(n)</b>, sorting k distinct values <b>O(k log k)</b>. The double loop is at most <b>O(k²)</b>."], ["\"Nhỏ nhất, hòa thì nhỏ nhất\" là <b>thứ tự từ điển</b>: duyệt theo đúng thứ tự đó, cặp đầu tiên đạt là đáp án.", "\"Smallest, then smallest\" is <b>dictionary order</b>: walk in that order and the first valid pair is the answer."], { p: none ? [] : ix, ok: true, f: 1 });
    return { answer, steps, A, V, F, m };
  },

  draw(st, g, { A, V, F, m, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 2;
    const T = st.win || st.badv || [];
    cells("a", A, (v) => (T.includes(v) ? (st.win ? (v === st.win[0] ? "g0#" : "g3#") : "red!") : "line"), { max: 46, idx: false });
    if (st.win) note("wn", [`x = ${st.win[0]} màu xanh, y = ${st.win[1]} màu tím`, `x = ${st.win[0]} is blue, y = ${st.win[1]} is purple`], { size: 13.5 });
    y += 10;
    if (st.f) { const mx = Math.max(...F), u = Math.min(22, 100 / mx), c = Math.min(62, (W - 80) / m), X = (i) => W / 2 + 30 + (i - (m - 1) / 2) * c, H = mx * u, base = y + 12 + H, k = (i) => (st.p.includes(i) ? (st.ok ? "g2" : "g1") : "soft"); g.line("bs", X(0) - c / 2, base + 3, X(m - 1) + c / 2, base + 3, { c: "line" }); V.forEach((v, i) => { if (mx <= 12) for (let q = 0; q < F[i]; q++) g.box("s" + i + "_" + q, X(i), base - (q + .5) * u, Math.min(26, c - 8), u - 3, { t: "", r: 4, c: k(i), fill: "tint" }); else g.box("s" + i, X(i), base - F[i] * u / 2, Math.min(26, c - 8), F[i] * u, { t: "", r: 4, c: k(i), fill: "tint" }); g.box("v" + i, X(i), base + 22, Math.min(36, c - 5), 28, { t: v, size: 15, bold: true, r: 6, c: k(i), fill: st.p.includes(i) ? "solid" : "pane" }); g.text("f" + i, X(i), base + 52, F[i], { size: 15.5, bold: true, c: st.p.includes(i) ? k(i) : "ink" }); if (i === st.p[0]) g.text("xy" + i, X(i), base + 72, "x", { size: 15, bold: true, c: k(i) }); if (i === st.p[1]) g.text("xy" + i, X(i), base + 72, "y", { size: 15, bold: true, c: k(i) }); }); const lx = Math.max(30, X(0) - c / 2 - 36); g.text("l1", lx, base + 22, ["giá trị", "value"], { size: 13 }); g.text("l2", lx, base + 52, ["số lần", "count"], { size: 13 }); y = base + 86; }
    if (st.done) ans("[" + answer.join(", ").replace(/-/g, "−") + "]");
    g.text("floor", 0, y, "");
  },
};
