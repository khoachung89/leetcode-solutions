const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3151, Special Array I. Only neighbours matter, so walk over the n − 1 neighbouring pairs and stop at the first pair whose two numbers are both even or both odd. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 8, 3, 7, 4]] },
    ex1: { name: ["Xen kẽ trọn vẹn", "Alternating all the way"], input: [[7, 2, 9, 4, 1]] },
    ex2: { name: ["Một phần tử", "A single number"], input: [[6]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    let v = r(1, 40); const A = arr(r(3, 8), () => (v = r(0, 9) ? (v % 2 ? 2 * r(1, 20) : 2 * r(1, 20) - 1) : r(1, 40))); return [A];
  },
  code: [
    "def isArraySpecial(self, nums):",
    "    for i in range(len(nums) - 1):",
    "        if nums[i] % 2 == nums[i + 1] % 2:",
    "            return False",
    "    return True",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, w = (v) => (v % 2 ? ["lẻ", "odd"] : ["chẵn", "even"]);
    let bad = -1;
    for (let i = 0; i + 1 < n && bad < 0; i++) if (A[i] % 2 === A[i + 1] % 2) bad = i;
    const answer = bad < 0;
    if (answer !== A.every((v, i) => (v + i + A[0]) % 2 === 0)) throw new Error("recorded run differs from the alternating pattern");
    const ev = A.filter((v) => v % 2 === 0).length, od = n - ev, last = answer ? n - 1 : bad + 1;
    push(0, ["Hai số cạnh nhau phải khác tính chẵn lẻ", "Neighbours must differ in parity"], ["Mảng <b>đặc biệt</b> khi mọi cặp đứng cạnh nhau gồm một số chẵn và một số lẻ. Mảng này có đặc biệt không?", "An array is <b>special</b> when every two neighbours are one even and one odd number. Is this array special?"], { k: -1 });
    push(0, answer ? ["Đáp án: có", "The answer: yes"] : [`Đáp án: không, vì ${A[bad]} và ${A[bad + 1]}`, `The answer: no, because of ${A[bad]} and ${A[bad + 1]}`], answer ? [n > 1 ? "Chẵn và lẻ <b>xen kẽ</b> từ đầu tới cuối." : "Chỉ có một số nên <b>không có cặp nào</b> để vi phạm.", n > 1 ? "Even and odd <b>alternate</b> from start to end." : "With a single number there is <b>no pair</b> to break the rule."] : [`Hai số này đứng cạnh nhau mà cùng là số ${w(A[bad])[0]}.`, `They are neighbours, and both are ${w(A[bad])[1]}.`], { k: -1, show: true, pair: bad });
    push(1, ["Đếm số chẵn và số lẻ là đủ?", "Is counting evens and odds enough?"], [`Có <b>${ev}</b> số chẵn và <b>${od}</b> số lẻ. ${ev === od && !answer ? "Bằng nhau, nghe rất ổn, nhưng mảng vẫn <b>không</b> đặc biệt." : "Nhưng hai con số ấy không cho biết <b>số nào đứng cạnh số nào</b>."}`, `There ${ev === 1 ? "is" : "are"} <b>${ev}</b> even number${es(ev)} and <b>${od}</b> odd number${es(od)}. ${ev === od && !answer ? "Equal counts look fine, yet the array is <b>not</b> special." : "But the counts do not say <b>who stands next to whom</b>."}`], { k: -1, show: true });
    push(1, n < 2 ? ["Không có cặp nào để xét", "No pairs to check"] : [`Chỉ cần xét ${n - 1} cặp kề nhau`, `Only ${n - 1} neighbouring pair${es(n - 1)} to check`], ["Đề chỉ nói về các cặp <b>cạnh nhau</b>. So phần dư khi chia cho 2: <b>giống nhau</b> là hỏng, dừng ngay.", "The rule is only about <b>neighbours</b>. Compare the remainders after dividing by 2: if they are <b>the same</b>, stop."], { k: -1, show: true });
    push(2, n > 1 ? ["Bắt đầu từ cặp đầu tiên", "Start with the first pair"] : ["Vòng lặp không chạy", "The loop does not run"], [n > 1 ? "Đi từ trái sang phải, mỗi lần nhìn hai ô liền nhau." : "Không có cặp nào, đi thẳng tới dòng cuối.", n > 1 ? "Go from left to right, looking at two adjacent boxes at a time." : "There is no pair, so we go straight to the last line."], { k: 0, show: true, lines: [1] });
    for (let i = 0; i < last; i++) {
      const ok = i !== bad;
      push(2, ok ? [`${A[i]} và ${A[i + 1]}: khác nhau, ổn`, `${A[i]} and ${A[i + 1]}: different, fine`] : [`${A[i]} và ${A[i + 1]}: cùng ${w(A[i])[0]}, dừng`, `${A[i]} and ${A[i + 1]}: both ${w(A[i])[1]}, stop`], ok ? [`${A[i]} ${w(A[i])[0]}, ${A[i + 1]} ${w(A[i + 1])[0]}. Đi tiếp.`, `${A[i]} is ${w(A[i])[1]}, ${A[i + 1]} is ${w(A[i + 1])[1]}. Move on.`] : [i + 2 < n ? "Một cặp hỏng là đủ kết luận, <b>không cần xem phần còn lại</b>." : "Một cặp hỏng là đủ kết luận.", i + 2 < n ? "One bad pair settles it, <b>no need to look at the rest</b>." : "One bad pair settles it."], { k: i + 1, now: i, show: true, lines: ok ? [1, 2] : [2, 3] });
    }
    end(answer ? ["Không có cặp nào hỏng: <b>true</b>.", "No pair breaks the rule: <b>true</b>."] : [`${A[bad]} và ${A[bad + 1]} cùng ${w(A[bad])[0]}: <b>false</b>.`, `${A[bad]} and ${A[bad + 1]} are both ${w(A[bad])[1]}: <b>false</b>.`], ["Nhiều nhất n − 1 lần so sánh: <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "At most n − 1 comparisons: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Điều kiện chỉ nói về <b>các phần tử kề nhau</b>? Một lượt duyệt qua các cặp là đủ.", "Is the condition only about <b>neighbours</b>? One pass over the pairs is enough."], { k: last, show: true, pair: bad, lines: answer ? [4] : [3] });
    return { answer, steps, A, bad };
  },

  draw(st, g, { A, bad, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const hot = (i) => st.now !== undefined && (i === st.now || i === st.now + 1), wrong = (i) => (st.pair >= 0 && (i === st.pair || i === st.pair + 1)) || (hot(i) && st.now === bad);
    const R = cells("a", A, (v, i) => (wrong(i) ? "red#" : hot(i) ? "g1#" : "g0"), { max: 56 });
    if (st.show) {
      y += 4;
      cells("p", A.map((v) => (v % 2 ? ["lẻ", "odd"] : ["chẵn", "even"])), (v, i) => (A[i] % 2 ? "g3" : "g4"), { max: 56, h: 30, size: 15, idx: false });
      y += 4;
      for (let i = 0; i < st.k && i + 1 < A.length; i++) g.text("m" + i, (R.X(i) + R.X(i + 1)) / 2, y + 8, i === bad ? "=" : "≠", { size: 20, bold: true, c: i === bad ? "red" : "g2" });
      y += 28;
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
