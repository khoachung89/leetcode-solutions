const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4033, Valid K-Unique Subarrays I. Lamps show which values were seen an odd number of times; equal lamp columns at both ends mean every count inside is even, and marks at latest occurrences count the distinct values. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like an XOR prefix and offline query visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 2, 1, 3, 3, 1, 1], 2, [[0, 3], [0, 1], [3, 6], [2, 5], [0, 5]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 2, 1], 2, [[0, 1], [0, 3], [1, 2]]] },
    three: { name: ["Ba số giống nhau", "Three of a kind"], input: [[3, 3, 3], 1, [[1, 2], [0, 2]]] },
  },
  random() {
    const nums = []; while (nums.length < 6) { const v = 1 + Math.floor(Math.random() * 3); nums.push(v); if (Math.random() < .75) nums.push(v); }
    const n = nums.length, qs = []; for (let t = 0; t < 50 && qs.length < 4; t++) { const l = Math.floor(Math.random() * (n - 1)), r = l + 1 + Math.floor(Math.random() * (n - 1 - l)); if (((r - l) % 2 || Math.random() < .2) && !qs.some((q) => q[0] === l && q[1] === r)) qs.push([l, r]); }
    return [nums, 1 + Math.floor(Math.random() * 2), qs];
  },
  code: [
    ["label = {x: số 64 bit ngẫu nhiên}", "label = {x: random 64-bit number}"],
    "for i, x in enumerate(nums):",
    ["    pref[i + 1] = pref[i] ^ label[x]     # hai lần thì mất", "    pref[i + 1] = pref[i] ^ label[x]     # twice cancels"],
    ["for l, r, q in queries, by r:            # quét r sang phải", "for l, r, q in queries, by r:            # sweep r right"],
    ["    for each new i up to r:", "    for each new i up to r:"],
    ["        tree.add(last[x], -1); tree.add(i, +1); last[x] = i", "        tree.add(last[x], -1); tree.add(i, +1); last[x] = i"],
    "    even = pref[l] == pref[r + 1]",
    "    ans[q] = even and tree.sum(l, r) == k",
    "return ans",
  ],

  record([nums, k, queries]) {
    const n = nums.length, steps = [], es = (x) => (x === 1 ? "" : "s"), vals = [...new Set(nums)].sort((a, b) => a - b), cols = [vals.map(() => 0)], names = new Map(), name = (c) => { const s = c.join(""); if (!names.has(s)) names.set(s, names.size); const x = names.get(s); return x < 26 ? String.fromCharCode(65 + x) : "A" + x; };
    if (vals.length <= 400 && n <= 400) for (const x of nums) { const c = [...cols[cols.length - 1]]; c[vals.indexOf(x)] ^= 1; cols.push(c); }
    const letter = cols.map(name), marksAt = (r) => { const s = new Set(), out = []; for (let i = r; i >= 0; i--) if (!s.has(nums[i])) { s.add(nums[i]); out.push(i); } return out; };
    const res = queries.map(([l, r]) => { const cnt = new Map(); for (let i = l; i <= r; i++) cnt.set(nums[i], (cnt.get(nums[i]) || 0) + 1); const even = [...cnt.values()].every((c) => c % 2 === 0), marks = marksAt(r).filter((i) => i >= l).length; if (marks !== cnt.size || (letter.length > n && even !== (letter[l] === letter[r + 1]))) throw new Error("lamps or marks differ from counting the range"); return { l, r, cnt, even, kinds: cnt.size, ok: even && cnt.size === k }; });
    const answer = res.map((x) => x.ok), push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); }, all = queries.map((_, i) => i), yes = res.find((x) => x.ok), show = yes || res[0], odd = (x) => [...x.cnt].filter((e) => e[1] % 2).map((e) => e[0]), id = (x) => res.indexOf(x), seg = (x) => nums.slice(x.l, x.r + 1).join(", ");

    push(0, ["Hai điều kiện cho một đoạn", "Two conditions on a range"], [`Mỗi câu hỏi là một đoạn từ vị trí l đến r. Đoạn tốt khi có <b>đúng ${k}</b> giá trị khác nhau và <b>mỗi giá trị xuất hiện một số chẵn lần</b>.`, `Each question is a range from position l to r. It is good when it has <b>exactly ${k}</b> different value${es(k)} and <b>each value appears an even number of times</b>.`], { done: [] });
    push(0, [`Đoạn ${show.l} đến ${show.r}: ${show.ok ? "đúng" : "sai"}`, `Range ${show.l} to ${show.r}: ${show.ok ? "yes" : "no"}`], [`Đoạn này gồm ${seg(show)}: ${show.kinds} giá trị khác nhau, ${show.even ? "số nào cũng xuất hiện chẵn lần" : `số ${odd(show).join(", ")} xuất hiện lẻ lần`}. Trả lời <b>${show.ok ? "đúng" : "sai"}</b>.`, `It holds ${seg(show)}: ${show.kinds} different value${es(show.kinds)}, ${show.even ? "each an even number of times" : `with ${odd(show).join(", ")} appearing an odd number of times`}. The answer is <b>${show.ok ? "yes" : "no"}</b>.`], { q: id(show), done: [id(show)] });
    const fool = res.find((x) => (x.r - x.l) % 2 && x.kinds === k && !x.even);
    push(1, ["Độ dài chẵn là đủ?", "Is an even length enough?"], fool ? [`Đoạn ${fool.l} đến ${fool.r} dài ${fool.r - fool.l + 1}, có đúng ${k} giá trị khác nhau, nhưng <b>${odd(fool).join(", ")}</b> xuất hiện lẻ lần. Hai số lẻ cộng lại vẫn thành chẵn, nên phải xét <b>từng giá trị</b>.`, `The range ${fool.l} to ${fool.r} has length ${fool.r - fool.l + 1} and exactly ${k} different value${es(k)}, but <b>${odd(fool).join(", ")}</b> appear an odd number of times. Odd plus odd is even, so we must check <b>each value</b>.`] : ["Với các câu hỏi ở đây thì tình cờ đủ. Nhưng đoạn 1, 2 dài 2 mà mỗi số chỉ xuất hiện một lần: phải xét <b>từng giá trị</b>.", "For the questions here it happens to be enough. But the range 1, 2 has length 2 while each number appears once: we must check <b>each value</b>."], fool ? { q: id(fool), done: [], bad: true } : { done: [] });
    push(1, ["Đếm lại cho từng câu hỏi?", "Recount for every question?"], ["100.000 câu hỏi, mỗi câu dài tới 100.000 số: <b>10 tỉ</b> bước. Quá chậm.", "100,000 questions over up to 100,000 numbers each: <b>10 billion</b> steps. Too slow."], { done: [] });
    push(2, ["Mỗi giá trị một bóng đèn", "One lamp per value"], ["Đi từ trái sang phải. Gặp số nào thì <b>bật hoặc tắt</b> đèn của số đó. Đèn sáng nghĩa là tới đây số ấy đã xuất hiện <b>lẻ lần</b>.", "Walk left to right. Each number <b>flips</b> its own lamp. A lit lamp means that so far the value has appeared an <b>odd number of times</b>."], { done: [], lamps: true, lines: [1, 2] });
    const ev = res.find((x) => x.even) || res[0];
    push(2, ["So hai cột đèn ở hai đầu", "Compare the columns at both ends"], [`Đoạn ${ev.l} đến ${ev.r}: cột đèn trước đoạn và sau đoạn ${ev.even ? "<b>giống hệt</b>, nên trong đoạn mỗi đèn bị bấm chẵn lần" : "<b>khác nhau</b>, nên có đèn bị bấm lẻ lần"}. Đó chính là điều kiện “chẵn”.`, `Range ${ev.l} to ${ev.r}: the columns before and after it are ${ev.even ? "<b>identical</b>, so inside the range every lamp was flipped an even number of times" : "<b>different</b>, so some lamp was flipped an odd number of times"}. That is the “even” condition.`], { q: id(ev), done: [], lamps: true, lines: [6] });
    push(2, ["Gộp cả cột thành một nhãn", "Shrink a column to one label"], ["Có tới 100.000 đèn thì không chép cả cột. Mỗi giá trị nhận một số 64 bit ngẫu nhiên, bật tắt bằng <b>XOR</b>: cột giống nhau thì ra cùng nhãn, cột khác gần như chắc chắn khác nhãn. Hình ghi nhãn bằng chữ cái.", "With up to 100,000 lamps we cannot copy columns. Give each value a random 64-bit number and flip with <b>XOR</b>: equal columns give equal labels, and different ones almost surely differ. The picture writes labels as letters."], { done: [], lamps: true, letters: true, lines: [0, 1, 2] });
    const far = Math.max(...queries.map((q) => q[1]));
    push(2, ["Đánh dấu lần gặp mới nhất", "Mark the latest sighting"], [`Để đếm giá trị khác nhau, khi quét tới r chỉ giữ dấu ở <b>lần gặp gần nhất</b> của mỗi giá trị. Số dấu nằm trong đoạn chính là số giá trị khác nhau. Hình: dấu khi r = ${far}.`, `To count different values, as r sweeps right keep a mark only at each value's <b>latest sighting</b>. The marks inside the range count its different values. Shown: marks when r = ${far}.`], { done: [], marks: marksAt(far), lines: [3, 4, 5] });
    const done = [];
    for (const i of [...all].sort((a, b) => queries[a][1] - queries[b][1] || a - b)) {
      const x = res[i]; done.push(i);
      if (steps.length >= 60) break;
      push(2, [`Đoạn ${x.l} đến ${x.r}: ${x.ok ? "đúng" : "sai"}`, `Range ${x.l} to ${x.r}: ${x.ok ? "yes" : "no"}`], [`Quét tới r = ${x.r}. Nhãn hai đầu ${letter[x.l]} và ${letter[x.r + 1]} ${x.even ? "<b>giống nhau</b>" : "<b>khác nhau</b>"}. Trong đoạn có <b>${x.kinds}</b> dấu, cần ${k}.`, `Sweep to r = ${x.r}. The end labels ${letter[x.l]} and ${letter[x.r + 1]} are ${x.even ? "<b>the same</b>" : "<b>different</b>"}. There ${x.kinds === 1 ? "is" : "are"} <b>${x.kinds}</b> mark${es(x.kinds)} inside, and we need ${k}.`], { q: i, done: [...done], lamps: true, letters: true, marks: marksAt(x.r), calc: [{ c: x.even ? "g2" : "red", t: x.even ? ["Chẵn: <strong>có</strong>", "Even: <strong>yes</strong>"] : ["Chẵn: <strong>không</strong>", "Even: <strong>no</strong>"] }, { c: x.kinds === k ? "g2" : "red", t: [`Khác nhau: <strong>${x.kinds}</strong>`, `Different: <strong>${x.kinds}</strong>`] }], lines: [3, 4, 5, 6, 7] });
    }
    const good = answer.filter(Boolean).length;
    push(3, [`${good} trong ${queries.length} câu đúng`, `${good} of ${queries.length} are yes`], ["Trả lời theo <b>thứ tự ban đầu</b> của các câu hỏi, không theo thứ tự đã quét.", "The answers are given in the questions' <b>original order</b>, not in the order we swept them."], { done: all, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["So nhãn mất O(1). Đếm dấu bằng cây Fenwick mất O(log n). Tổng cộng <b>O((n + q) log n)</b>, bộ nhớ O(n + q).", "Comparing labels is O(1). Counting marks with a Fenwick tree is O(log n). In total <b>O((n + q) log n)</b>, with O(n + q) memory."], { done: all });
    push(3, ["Điều nên nhớ", "What to remember"], ["Hỏi về <b>chẵn lẻ</b> thì nghĩ tới XOR với nhãn ngẫu nhiên. Đếm <b>giá trị khác nhau</b> thì quét theo đầu phải và chỉ giữ lần gặp mới nhất.", "For questions about <b>even or odd</b>, think of XOR with random labels. To count <b>different values</b>, sweep by right end and keep only the latest sighting."], { done: all });
    return { nums, k, queries, res, n, vals, cols, letter, answer, steps };
  },

  draw(st, g, { nums, n, vals, cols, letter, queries, res }) {
    const { W } = g, side = W >= 640, a = Math.min(side ? 64 : 48, (W - 48) / n), x0 = W / 2 - n * a / 2 + 7, X = (i) => x0 + (i + .5) * a, B = (p) => x0 + p * a, q = st.q === undefined ? null : res[st.q], inside = (i) => q && i >= q.l && i <= q.r, u = Math.min(25, 100 / vals.length), top = 112, end = top + vals.length * u, H = end + 84;
    if (q) g.box("range", (B(q.l) + B(q.r + 1)) / 2, 57, (q.r - q.l + 1) * a - 2, 46, { c: st.bad ? "red" : "g1", fill: "tint", r: 8, layer: 0 });
    nums.forEach((v, i) => {
      g.box("n" + i, X(i), 57, a - 8, 34, { t: v, size: Math.min(17, a * .5), bold: true, r: 7, c: st.bad && inside(i) && res[st.q].cnt.get(v) % 2 ? "red" : inside(i) ? "g1" : "g0", fill: "pane", dim: q && !inside(i) && .45 });
      g.text("i" + i, X(i), 89, i, { size: Math.min(12, a * .4), c: "soft" });
      if (st.marks?.includes(i)) g.box("m" + i, X(i), 20, 18, 18, { t: "", r: 9, c: "g3", fill: inside(i) || !q ? "solid" : "pane" });
    });
    if (st.marks) g.text("mk", q || st.lamps ? 0 : W / 2, q || st.lamps ? 20 : top + 20, q || st.lamps ? "" : ["chấm tím: lần gặp mới nhất", "purple dot: the latest sighting"], { size: 13, c: "g3" });
    if (st.lamps) {
      const r = Math.min(8, u * .36, a * .3);
      vals.forEach((v, j) => { g.text("v" + j, B(0) - 20, top + (j + .5) * u, v, { a: "end", size: 12, c: "soft" }); if (n <= 40) cols.forEach((c, p) => { const on = q && (p === q.l || p === q.r + 1); g.box(`l${p}-${j}`, B(p), top + (j + .5) * u, r * 2, r * 2, { t: "", r, c: c[j] ? "g4" : "line", fill: c[j] ? "solid" : "pane", dim: q && !on && .3 }); }); });
      if (q) [q.l, q.r + 1].forEach((p, t) => g.box("e" + t, B(p), (top + end) / 2 + (st.letters ? 11 : 0), Math.min(30, a - 4), end - top + (st.letters ? 28 : 6), { t: "", c: q.even ? "g2" : "red", fill: "none", on: true, r: 7, layer: 0 }));
      if (st.letters) letter.forEach((c, p) => { const on = q && (p === q.l || p === q.r + 1); g.text("c" + p, B(p), end + 12, c, { size: 14, bold: true, c: on ? q.even ? "g2" : "red" : "ink", dim: q && !on && .35 }); });
      else g.text("cap", W / 2, end + 14, ["đèn sáng: đã gặp lẻ lần", "lit: seen an odd number of times"], { size: 13, c: "g4" });
    }
    const m = queries.length, b = Math.min(side ? 84 : 66, (W - 4) / m);
    queries.forEach(([l, r], i) => { const d = st.done.includes(i), ok = res[i].ok; g.box("q" + i, W / 2 + (i - (m - 1) / 2) * b, H - 22, b - 6, 32, { t: `${l}–${r} ${d ? ok ? "✓" : "✗" : "?"}`, size: Math.min(15, b * .24), bold: d, r: 7, c: d ? ok ? "g2" : "red" : "g0", fill: d ? ok ? "solid" : "tint" : "pane", on: st.q === i && !d }); });
    g.text("floor", 0, H, "");
  },
};
