const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2293, Min Max Game. Each round halves the array: slot i takes the min of a pair when i is even and the max when i is odd. Simulate it, writing over the front half. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 or 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 3, 1, 6, 4, 8, 7, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 5, 2, 4, 8, 2, 2]] },
    ex1: { name: ["Chỉ có một số", "Just one number"], input: [[3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(0, 2) ? 8 : 4, () => r(1, 20))];
  },
  code: [
    "n = len(nums)",
    "while n > 1:",
    "    for i in range(n // 2):",
    "        a, b = nums[2 * i], nums[2 * i + 1]",
    "        nums[i] = min(a, b) if i % 2 == 0 else max(a, b)",
    "    n = n // 2",
    "return nums[0]",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, solve = (a, b, i) => { if (b - a === 1) return A[a]; const m = (a + b) / 2, x = solve(a, m, 2 * i), z = solve(m, b, 2 * i + 1); return i % 2 ? Math.max(x, z) : Math.min(x, z); }, plain = solve(0, n, 0), low = Math.min(...A), sm = n <= 8, Lv = [[...A]], S = [];
    while (Lv.at(-1).length > 1) { const P = Lv.at(-1), Q = []; for (let i = 0; i < P.length / 2; i++) { const a = P[2 * i], b = P[2 * i + 1]; Q.push(i % 2 ? Math.max(a, b) : Math.min(a, b)); S.push([Lv.length, i, a, b, Q[i]]); } Lv.push(Q); }
    const answer = Lv.at(-1)[0], R = Lv.length - 1; if (answer !== plain) throw new Error("recorded run differs from the recursive answer");
    push(0, ["Gộp từng cặp cho tới khi còn một số", "Merge pairs until one number is left"], ["Mỗi vòng, từng cặp cạnh nhau gộp làm một. Ô mới số 0, 2, 4… lấy số <b>nhỏ</b>, ô mới số 1, 3, 5… lấy số <b>lớn</b>.", "In each round, every neighbouring pair becomes one number. New slots 0, 2, 4… take the <b>smaller</b>, new slots 1, 3, 5… take the <b>larger</b>."], { k: 0 });
    push(0, [`Số còn lại: ${num(answer)}`, `The last number: ${numE(answer)}`], R ? [`Sau ${R} vòng. Cùng xem nó sống sót thế nào.`, `After ${R} round${es(R)}. Let us see how it survives.`] : ["Mảng chỉ có một số nên không có vòng nào.", "The array has only one number, so there are no rounds."], { k: 0, win: A.indexOf(answer) });
    push(1, ["Cuối cùng lấy min, vậy là số nhỏ nhất?", "The last step is a min, so the smallest wins?"], low !== answer ? [`Số nhỏ nhất là <b>${num(low)}</b>, nhưng đáp án là <b>${num(answer)}</b>. Số ${num(low)} thua ở một ô lấy <b>max</b> giữa đường.`, `The smallest is <b>${numE(low)}</b>, but the answer is <b>${numE(answer)}</b>. The ${numE(low)} loses at a <b>max</b> slot on the way.`] : n > 1 ? ["Lần này trùng hợp là đúng. Nhưng số nhỏ nhất vẫn có thể thua ở một ô lấy <b>max</b> giữa đường.", "It happens to be right here. But the smallest can still lose at a <b>max</b> slot on the way."] : ["Chỉ có một số thì đúng. Mảng dài hơn thì số nhỏ nhất có thể thua ở một ô lấy <b>max</b>.", "With one number, yes. In a longer array the smallest can lose at a <b>max</b> slot."], { k: 0, bad: low !== answer ? A.indexOf(low) : -1 });
    push(1, ["Cứ làm đúng như luật chơi", "Just play the game as told"], ["Chẵn hay lẻ là nói về <b>vị trí ô mới</b>, không phải giá trị. Ô mới i lấy từ hai ô cũ 2i và 2i + 1.", "Even or odd is about the <b>new slot's position</b>, not the value. New slot i comes from old slots 2i and 2i + 1."], { k: 0 });
    push(2, [n > 1 ? `Vòng 1: ${n} số thành ${n / 2}` : "Còn đúng một số: không có vòng nào", n > 1 ? `Round 1: ${n} numbers become ${n / 2}` : "Only one number: no rounds at all"], n > 1 ? ["Ghi thẳng vào nửa đầu mảng cũng được, vì ô i không bao giờ vượt quá ô đang đọc.", "The results can go right into the front half, because slot i is never ahead of the slots being read."] : ["Trả về luôn số đó.", "Return it right away."], { k: 0, lines: n > 1 ? [0, 1] : [0, 1, 6] });
    if (sm) S.forEach(([l, i, a, b, v], j) => push(2, [`Vòng ${l}, ô ${i}: ${i % 2 ? "max" : "min"}(${num(a)}, ${num(b)}) = ${num(v)}`, `Round ${l}, slot ${i}: ${i % 2 ? "max" : "min"}(${numE(a)}, ${numE(b)}) = ${numE(v)}`], [`Ô ${i} là ô ${i % 2 ? "lẻ, lấy số <b>lớn</b>" : "chẵn, lấy số <b>nhỏ</b>"}.` + (i === Lv[l].length - 1 ? ` Xong vòng ${l}, còn ${Lv[l].length} số.` : ""), `Slot ${i} is ${i % 2 ? "odd, so take the <b>larger</b>" : "even, so take the <b>smaller</b>"}.` + (i === Lv[l].length - 1 ? ` Round ${l} is over, ${Lv[l].length} number${es(Lv[l].length)} left.` : "")], { k: j + 1, now: j, lines: [2, 3, 4, ...(i === Lv[l].length - 1 ? [5] : [])] })); else push(2, [`Làm hết ${R} vòng`, `Play all ${R} rounds`], ["Mỗi vòng còn một nửa.", "Each round leaves half."], { k: 0, lines: [2, 3, 4, 5] });
    end([`Số cuối cùng: <b>${num(answer)}</b>.`, `The last number: <b>${numE(answer)}</b>.`], ["Các vòng gộp n/2 + n/4 + … + 1 lần, chưa tới n: <b>O(n)</b>. Ghi đè tại chỗ thì không cần thêm bộ nhớ.", "The rounds make n/2 + n/4 + … + 1 merges, fewer than n: <b>O(n)</b>. Writing in place needs no extra memory."], ["Mỗi vòng còn <b>một nửa</b> thì tổng công chỉ là O(n), không phải O(n log n). Đề mô tả sẵn thì cứ <b>mô phỏng</b>.", "When each round leaves <b>half</b>, the total work is only O(n), not O(n log n). When the rules are given, just <b>simulate</b>."], { k: S.length, fin: true, lines: [6] });
    return { answer, steps, A, S, Lv, sm, as: [num(answer), numE(answer)] };
  },

  draw(st, g, { A, S, Lv, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng dài, không vẽ)", "(long array, not drawn)"]); else { const n = A.length, p = Math.min(54, (W - 8) / Math.max(n, 5)), s = Math.min(42, p - 5), dy = 70, X = (l, i) => W / 2 + ((i + .5) * 2 ** l - n / 2) * p, Y = (l) => 26 + l * dy, now = st.now === undefined ? null : S[st.now];
    const cell = (l, i, v) => { const used = S.findIndex((q) => q[0] === l + 1 && q[1] === i >> 1), src = now && now[0] === l + 1 && now[1] === i >> 1, me = now && now[0] === l && now[1] === i, past = used >= 0 && used < st.k; g.box("n" + l + "_" + i, X(l, i), Y(l), s, s * .9, { t: v, bold: true, size: Math.min(19, (s - 5) / String(v).length * 1.75), r: 7, c: st.fin && l === Lv.length - 1 ? "g2" : l === 0 && st.win === i ? "g2" : l === 0 && st.bad === i ? "red" : src ? (v === now[4] ? "g1" : "soft") : l ? (i % 2 ? "g3" : "g0") : "line", fill: (st.fin && l === Lv.length - 1) || (l === 0 && (st.win === i || st.bad === i)) ? "solid" : l ? "tint" : src ? "tint" : "pane", ink: (st.fin && l === Lv.length - 1) || (l === 0 && (st.win === i || st.bad === i)) ? undefined : "ink", on: !!me || !!src, dim: past && !src && !st.fin }); };
    A.forEach((v, i) => cell(0, i, v));
    S.slice(0, st.k).forEach(([l, i, a, b, v], j) => { cell(l, i, v); [0, 1].forEach((d) => g.line("e" + j + "_" + d, X(l - 1, 2 * i + d), Y(l - 1) + s * .45 + 2, X(l, i) + (d ? 1 : -1) * s * (l === 1 ? .47 : .36), Y(l) - s * .45 - 2, { c: j === st.now ? "g1" : "soft", w: j === st.now ? 3 : 2 })); g.text("o" + j, X(l, i), Y(l) - s * .45 - 23, i % 2 ? "max" : "min", { size: 13, bold: true, c: i % 2 ? "g3" : "g0" }); });
    y = Y(Lv.length - 1) + 32; if (st.k) note("lg", ["xanh dương: lấy min, tím: lấy max", "blue: takes the min, purple: takes the max"], { size: 13.5 }); }
    if (st.done) ans(as);
    g.text("floor", 0, y, "");
  },
};
