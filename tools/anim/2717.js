const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2717, Semi-Ordered Permutation. 1 needs i swaps to reach the front and n needs n − 1 − j swaps to reach the back; when they cross, one swap serves both. Viewers play, pause, step or scrub, switch language, change speed and try random permutations of 4 to 6 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 3, 1, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 1, 4, 3]] },
    ex1: { name: ["Đã đúng sẵn", "Already in place"], input: [[1, 3, 4, 2, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 6), A = arr(n, (i) => i + 1); for (let i = n - 1; i > 0; i--) { const j = r(0, i); [A[i], A[j]] = [A[j], A[i]]; } return [A];
  },
  code: [
    "n = len(nums)",
    "i = nums.index(1)",
    "j = nums.index(n)",
    "moves = i + (n - 1 - j)",
    "if i > j:",
    "    moves -= 1",
    "return moves",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, i = A.indexOf(1), j = A.indexOf(n), raw = i + n - 1 - j, cross = i > j, answer = raw - (cross ? 1 : 0), B = [...A], play = [];
    for (let k = i; k > 0; k--) { play.push({ o: B[k - 1], big: 0 }); [B[k - 1], B[k]] = [B[k], B[k - 1]]; play.at(-1).B = [...B]; }
    for (let k = B.indexOf(n); k < n - 1; k++) { play.push({ o: B[k + 1], big: 1 }); [B[k + 1], B[k]] = [B[k], B[k + 1]]; play.at(-1).B = [...B]; }
    if (play.length !== answer || B[0] !== 1 || B[n - 1] !== n) throw new Error("swapping for real differs from the formula");
    push(0, [`Đưa 1 về đầu, ${n} về cuối`, `Bring 1 to the front, ${n} to the back`], ["Mỗi lượt chỉ được đổi chỗ <b>hai số cạnh nhau</b>. Các số khác đứng đâu cũng được. Cần ít nhất mấy lượt?", "Each move swaps <b>two neighbours</b>. The other numbers may end up anywhere. What is the fewest moves?"], { B: A });
    push(0, answer ? [`Ít nhất ${answer} lượt`, `The fewest: ${answer} move${es(answer)}`] : ["Không cần lượt nào", "No moves needed"], answer ? [n <= 10 ? `Chẳng hạn thành ${B.join(", ")}.` : "Hai số đã về đúng chỗ.", n <= 10 ? `For example, we end with ${B.join(", ")}.` : "Both numbers are in place."] : [`1 đã ở đầu và ${n} đã ở cuối.`, `1 is already in front and ${n} already at the back.`], { B, fin: 1 });
    push(1, ["Cộng hai quãng đường lại?", "Just add the two distances?"], cross ? [`1 đi ${i} bước, ${n} đi ${n - 1 - j} bước, cộng lại là <b>${raw}</b>. <b>Thừa một</b>: hai số đi ngược chiều và có lúc đổi chỗ cho nhau.`, `1 walks ${i} step${es(i)} and ${n} walks ${n - 1 - j}, so <b>${raw}</b>. <b>One too many</b>: they walk towards each other and at some point swap places.`] : [`1 đi ${i} bước, ${n} đi ${n - 1 - j} bước, cộng lại là ${raw}: ở đây thì đúng. Nhưng nếu ${n} đứng <b>trước</b> 1 thì cộng như vậy bị thừa.`, `1 walks ${i} step${es(i)} and ${n} walks ${n - 1 - j}, so ${raw}: right here. But if ${n} stood <b>before</b> 1, that sum would be too large.`], { B: A, arcs: 1 });
    push(1, ["Gặp nhau thì một lượt lợi cả hai", "When they meet, one swap serves both"], [`Đổi chỗ ${n} và 1 đang cạnh nhau: 1 sang trái một ô, ${n} sang phải một ô. Chỉ xảy ra khi ${n} đứng trước 1, và <b>đúng một lần</b>.`, `Swap ${n} and 1 side by side: 1 moves left and ${n} moves right. It happens only if ${n} stands before 1, and <b>exactly once</b>.`], { B: A });
    push(2, [`Số 1 ở vị trí ${i}`, `1 is at index ${i}`], i ? [`Cần <b>${i}</b> bước sang trái.`, `It needs <b>${i}</b> step${es(i)} to the left.`] : ["Đã ở đầu, cần <b>0</b> bước.", "Already in front: <b>0</b> steps."], { B: A, one: 1, f: [i, null, null], lines: [0, 1] });
    push(2, [`Số ${n} ở vị trí ${j}`, `${n} is at index ${j}`], [`Cần ${n} − 1 − ${j} = <b>${n - 1 - j}</b> bước sang phải.`, `It needs ${n} − 1 − ${j} = <b>${n - 1 - j}</b> step${es(n - 1 - j)} to the right.`], { B: A, two: 1, f: [i, n - 1 - j, null], lines: [2, 3] });
    push(2, cross ? [`${i} > ${j}: hai số sẽ gặp nhau, trừ 1`, `${i} > ${j}: they will meet, subtract 1`] : [`${i} < ${j}: không gặp nhau`, `${i} < ${j}: they never meet`], cross ? [`${raw} − 1 = <b>${answer}</b> lượt.`, `${raw} − 1 = <b>${answer}</b> move${es(answer)}.`] : [`Không trừ gì: <b>${answer}</b> lượt.`, `Nothing to subtract: <b>${answer}</b> move${es(answer)}.`], { B: A, f: [i, n - 1 - j, cross ? 1 : 0], lines: [4, 5] });
    play.forEach((q, k) => { const meet = !q.big && q.o === n, a = q.big ? n : 1; push(2, [`Lượt ${k + 1}: đổi ${a} với ${q.o}`, `Move ${k + 1}: swap ${a} and ${q.o}`], meet ? ["<b>Lượt chung</b>: cả hai cùng tiến một bước.", "<b>The shared swap</b>: both take a step."] : q.big ? [`${n} sang phải một ô.`, `${n} moves one place right.`] : ["1 sang trái một ô.", "1 moves one place left."], { B: q.B, sw: [a, q.o], meet, k: k + 1, f: [i, n - 1 - j, cross ? 1 : 0], lines: [3, 4, 5] }); });
    end([`Ít nhất <b>${answer}</b> lượt.`, `The fewest is <b>${answer}</b> move${es(answer)}.`], ["Chỉ cần tìm hai vị trí: <b>O(n)</b>, không phải đổi chỗ thật.", "Only two positions to find: <b>O(n)</b>, with no real swapping."], ["Tính từng phần rồi cộng? Luôn hỏi: có <b>bước nào được đếm hai lần</b> không?", "Adding up separate parts? Always ask whether <b>some step is counted twice</b>."], { B, fin: 1, f: [i, n - 1 - j, cross ? 1 : 0], lines: [6] });
    return { answer, steps, A, n, i, j };
  },

  draw(st, g, { A, n, i, j, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const p = Math.min(58, (W - 14) / n), s = p - Math.min(8, p * .16), X = (k) => W / 2 + (k - (n - 1) / 2) * p, ay = 44 + s / 2;
    st.B.forEach((v, k) => { const e = v === 1 || v === n, on = st.sw && st.sw.includes(v); g.box("v" + v, X(k), ay, s, s, { t: v, size: Math.min(21, s * .5), bold: true, r: 7, c: st.fin && e ? "g2" : v === 1 ? "g0" : v === n ? "g1" : "soft", fill: e ? "solid" : "tint", ink: e ? undefined : "ink", on, dim: false }); });
    for (let k = 0; k < n; k++) g.text("i" + k, X(k), ay + s / 2 + 13, k, { size: 13 });
    if ((st.arcs || st.one) && i) g.line("a1", X(i), ay - s / 2 - 4, X(0), ay - s / 2 - 4, { c: "g0", w: 2.6, arrow: true, bend: -18 });
    if ((st.arcs || st.two) && j < n - 1) g.line("a2", X(j), ay + s / 2 + 28, X(n - 1), ay + s / 2 + 28, { c: "g1", w: 2.6, arrow: true, bend: -16 });
    y = ay + s / 2 + 54;
    note("mt", st.meet ? ["lượt này tính cho cả hai số", "this swap counts for both"] : st.k ? [`đã đổi ${st.k} lượt`, `${st.k} move${st.k === 1 ? "" : "s"} made`] : [" ", " "], { size: 14.5, bold: true, c: st.meet ? "g2" : "ink" });
    if (st.f) { const F = [["số 1", "for 1"], [`số ${n}`, `for ${n}`], ["lượt chung", "shared"]], cw = Math.min(100, (W - 16) / 3); F.forEach((w, k) => { const x = W / 2 + (k - 1) * cw, v = st.f[k]; g.text("fl" + k, x, y + 8, g.t(w), { size: 13.5, bold: true, c: ["g0", "g1", "g2"][k] }); g.box("fb" + k, x, y + 34, cw - 12, 30, { t: v === null ? "?" : k === 2 ? "−" + v : k ? "+" + v : v, size: 16, bold: true, r: 6, c: v === null ? "line" : ["g0", "g1", "g2"][k], fill: v === null ? "pane" : "tint", ink: "ink" }); }); y += 58; }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
