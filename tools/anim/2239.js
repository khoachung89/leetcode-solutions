const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2239, Find Closest Number to Zero. Keep the best number so far; a closer one replaces it, and on a tie the positive one wins. Viewers play, pause, step or scrub, switch language, change speed and try random 4 to 7 different numbers from −9 to 9.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, -2, 7, -6, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[-4, -2, 1, 4, 8]] },
    ex1: { name: ["Toàn số âm", "All negative"], input: [[-7, -2, -9]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const p = arr(19, (i) => i - 9).filter((x) => x || r(0, 4) === 0); for (let i = p.length - 1; i > 0; i--) { const j = r(0, i); [p[i], p[j]] = [p[j], p[i]]; } const A = p.slice(0, r(4, 7)); if (r(0, 1)) { const m = A.reduce((a, b) => (Math.abs(b) < Math.abs(a) ? b : a)); if (m && !A.includes(-m)) A.push(-m); } return [A];
  },
  code: [
    "best = nums[0]",
    "for x in nums:",
    "    if abs(x) < abs(best):",
    "        best = x",
    "    elif abs(x) == abs(best) and x > best:",
    "        best = x",
    "return best",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, ab = Math.abs, Q = []; let best = A[0], naive = A[0]; for (let i = 1; i < n; i++) { const x = A[i], was = best, kind = ab(x) < ab(best) ? "near" : ab(x) === ab(best) ? (x > best ? "tie" : "same") : "far"; if (kind === "near" || kind === "tie") best = x; if (ab(x) < ab(naive)) naive = x; Q.push({ i, x, was, best, kind }); }
    const answer = best, p = A.slice().sort((a, b) => ab(a) - ab(b) || b - a)[0]; if (p !== answer) throw new Error("differs from sorting");
    const tie = A.includes(-answer) && answer !== 0, low = Math.min(...A);
    push(0, ["Số nào gần 0 nhất?", "Which number is closest to 0?"], ["Khoảng cách tới 0 là giá trị khi <b>bỏ dấu trừ</b>. Nếu hai số cách đều thì lấy số <b>dương</b>.", "The distance to 0 is the value <b>without its minus sign</b>. If two numbers are equally close, take the <b>positive</b> one."], { i: -1 });
    push(0, [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], tie ? [`${num(-answer)} và ${num(answer)} cùng cách 0 là ${num(ab(answer))}. Lấy số dương.`, `${numE(-answer)} and ${numE(answer)} are both ${numE(ab(answer))} away from 0. Take the positive one.`] : answer === 0 ? ["Chính số 0 có trong mảng.", "The array has 0 itself."] : [`Nó chỉ cách 0 là ${num(ab(answer))}.`, `It is only ${numE(ab(answer))} away from 0.`], { i: -1, b: answer });
    push(1, naive !== answer ? ["Chỉ đổi khi gần hơn hẳn?", "Replace only when strictly closer?"] : ["Lấy số nhỏ nhất?", "Take the smallest number?"], naive !== answer ? [`Như vậy ${num(naive)} đến trước sẽ được giữ, còn ${num(answer)} cách đều nên bị bỏ qua. Kết quả <b>${num(naive)}</b> là sai.`, `Then ${numE(naive)}, which comes first, is kept, and ${numE(answer)} is ignored because it is just as close. The result <b>${numE(naive)}</b> is wrong.`] : low !== answer ? [`Số nhỏ nhất là <b>${num(low)}</b>, cách 0 tới ${num(ab(low))}. Nhỏ không có nghĩa là <b>gần 0</b>.`, `The smallest is <b>${numE(low)}</b>, which is ${numE(ab(low))} away from 0. Small does not mean <b>close to 0</b>.`] : ["Ở đây thì trúng, nhưng có số âm là sai ngay: −9 nhỏ hơn 1 mà lại xa 0 hơn.", "It works here, but fails with negatives: −9 is smaller than 1 and yet farther from 0."], { i: -1, w: naive !== answer ? naive : low !== answer ? low : undefined });
    push(1, ["So khoảng cách trước, bằng nhau mới so giá trị", "Compare distances first, values only on a tie"], ["Giữ một số tốt nhất. Dải tô màu là vùng cách 0 không quá số đó: ai nằm <b>bên trong</b> thì thay thế, nằm đúng <b>mép</b> thì số dương thắng.", "Keep one best number. The shaded band is everything no farther from 0 than it: a number <b>inside</b> replaces it, and on the <b>edge</b> the positive one wins."], { i: -1, b: n > 1 ? A[0] : answer, band: 1 });
    push(2, [`Bắt đầu với ${num(A[0])}`, `Start with ${numE(A[0])}`], [`Khoảng cách: ${num(ab(A[0]))}.`, `Distance: ${numE(ab(A[0]))}.`], { i: 0, b: A[0], band: 1, lines: [0] });
    Q.forEach((q) => { const a = ab(q.x), b = ab(q.was); push(2, q.kind === "near" ? [`${num(q.x)} gần hơn: thay`, `${numE(q.x)} is closer: replace`] : q.kind === "tie" ? [`${num(q.x)} cách đều, lại là số dương: thay`, `${numE(q.x)} ties and is positive: replace`] : q.kind === "same" ? [q.x === q.was ? `${num(q.x)} giống hệt: giữ nguyên` : `${num(q.x)} cách đều nhưng là số âm: giữ ${num(q.was)}`, q.x === q.was ? `${numE(q.x)} is the same: keep it` : `${numE(q.x)} ties but is negative: keep ${numE(q.was)}`] : [`${num(q.x)} xa hơn: bỏ qua`, `${numE(q.x)} is farther: skip`], [`Khoảng cách ${num(a)} ${a < b ? "<" : a > b ? ">" : "="} ${num(b)}.`, `Distance ${numE(a)} ${a < b ? "<" : a > b ? ">" : "="} ${numE(b)}.`], { i: q.i, b: q.best, band: 1, no: q.best !== q.x || q.kind === "same", lines: q.kind === "near" ? [1, 2, 3] : q.kind === "tie" ? [1, 2, 4, 5] : [1, 2, 4] }); });
    end([`Gần 0 nhất: <b>${num(answer)}</b>.`, `Closest to 0: <b>${numE(answer)}</b>.`], ["Xem mỗi số một lần: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ. Không cần sắp xếp.", "Each number is seen once: <b>O(n)</b> time, <b>O(1)</b> memory. No sorting is needed."], ["Tìm “tốt nhất” mà có luật phụ thì viết rõ cả hai tầng: <b>hơn hẳn</b>, và <b>hoà thì ai thắng</b>. Hãy thử một ví dụ có hoà.", "When “best” has a tie rule, write both levels: <b>strictly better</b>, and <b>who wins a tie</b>. Test an example with a tie."], { i: -1, b: answer, band: 1, lines: [6] });
    return { answer, steps, A, L: A.map(num), as: [num(answer), numE(answer)] };
  },

  draw(st, g, { A, L, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6; const n = A.length, M = Math.max(4, ...A.map(Math.abs)), u = (W / 2 - 18) / M, X = (v) => W / 2 + v * u;
    cells("a", L, (v, i) => (i === st.i ? (st.no ? "red#" : "g2#") : A[i] === st.w ? "red#" : A[i] === st.b ? "g2" : st.i > i ? "line" : "g0"), { idx: false, max: 50, h: 38 });
    y += 16; const Y = y + 34;
    if (st.band) { const d = Math.max(4, Math.abs(st.b) * u); g.box("bd", W / 2, Y - 12, 2 * d, 42, { t: "", r: 4, c: "g2", fill: "tint", layer: 0 }); }
    g.line("ax", 6, Y + 10, W - 6, Y + 10, { c: "soft", w: 2 }); g.line("z", W / 2, Y - 32, W / 2, Y + 18, { c: "ink", w: 2 });
    A.forEach((v, i) => { const on = i === st.i, b = v === st.b, w = v === st.w, c = on ? (st.no ? "red" : "g2") : w ? "red" : b ? "g2" : "g0"; g.box("p" + i, X(v), Y - 6, on || b || w ? 18 : 12, on || b || w ? 18 : 12, { t: "", r: 9, c, fill: "solid" }); });
    [...new Set([0, ...A])].forEach((v) => g.text("t" + v, X(v), Y + 27, v ? L[A.indexOf(v)] : "0", { size: 13, bold: true, c: v === st.b ? "g2" : v === st.w ? "red" : "ink" }));
    y = Y + 42;
    if (st.band && !st.done) note("bs", [`tốt nhất tới giờ: ${L[A.indexOf(st.b)]}, cách 0 là ${Math.abs(st.b)}`, `best so far: ${L[A.indexOf(st.b)]}, distance ${Math.abs(st.b)}`], { size: 14.5, bold: true, c: "g2" });
    if (st.done) ans(as);
    g.text("floor", 0, y, "");
  },
};
