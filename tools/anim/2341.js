const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2341, Maximum Number of Pairs in Array. Only equal numbers can pair up, so each value is counted on its own: c copies give c // 2 pairs and leave c mod 2. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 5 to 9 small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 1, 3, 2, 1, 3, 2]] },
    ex1: { name: ["Không có cặp nào", "No pair at all"], input: [[1, 2, 3, 4]] },
    ex2: { name: ["Một giá trị, số lẻ lần", "One value, an odd count"], input: [[5, 5, 5, 5, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 9), () => r(1, 4))];
  },
  code: [
    "count = {}",
    "for x in nums:",
    "    count[x] = count.get(x, 0) + 1",
    "pairs = sum(c // 2 for c in count.values())",
    "return [pairs, len(nums) - 2 * pairs]",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, vals = [...new Set(A)], cnt = new Map(), rank = A.map((v) => { const c = cnt.get(v) || 0; cnt.set(v, c + 1); return c; });
    const pairs = [...cnt.values()].reduce((s, c) => s + Math.floor(c / 2), 0), left = n - 2 * pairs, answer = [pairs, left];
    let cmp = 0, slow = 0; const L = [...A];
    for (;;) { let hit = null; for (let i = 0; i < L.length && !hit; i++) for (let j = i + 1; j < L.length && !hit; j++) { cmp++; if (L[i] === L[j]) hit = [i, j]; } if (!hit) break; L.splice(hit[1], 1); L.splice(hit[0], 1); slow++; }
    if (slow !== pairs || L.length !== left) throw new Error("recorded run differs from removing pairs one by one");
    push(0, ["Rút từng cặp số bằng nhau", "Take out equal numbers, two at a time"], ["Mỗi lần rút hai số <b>bằng nhau</b> ra khỏi mảng, tới khi hết cách. Rút được mấy cặp, còn thừa mấy số?", "Each time, take two <b>equal</b> numbers out of the array, until none are left to take. How many pairs, and how many numbers are left over?"], { k: 0 });
    push(0, [`Đáp án: ${pairs} cặp, thừa ${left}`, `Answer: ${pairs} pair${es(pairs)}, ${left} left over`], ["Ô xanh ngọc có bạn cùng cặp, ô đỏ thì không.", "Teal numbers have a partner, red ones do not."], { k: 0, show: true });
    push(1, ["Dò tìm từng cặp, xóa, rồi dò lại?", "Search for a pair, delete it, search again?"], cmp <= n ? [`Lần này chỉ cần ${cmp} lần so sánh. Nhưng gặp mảng có nhiều số khác nhau thì phải dò đi dò lại rất lâu.`, `This time ${cmp} comparison${es(cmp)} ${cmp === 1 ? "is" : "are"} enough. But with many different values the search has to start over and over.`] : [`Mỗi lần xóa xong lại dò từ đầu. Chỉ ${n} số mà đã phải so sánh <b>${cmp} lần</b>, mảng dài thì rất chậm.`, `Every deletion restarts the search. Just ${n} numbers already take <b>${cmp} comparison${es(cmp)}</b>, and long arrays are very slow.`], { k: 0 });
    push(1, ["Mỗi giá trị là một chuyện riêng", "Each value is its own story"], ["Số 1 chỉ ghép với số 1, không dính gì tới số 2. Vậy khỏi tìm cặp: chỉ cần <b>đếm</b> mỗi giá trị có mấy số.".replaceAll("số 1", `số ${vals[0]}`).replaceAll("Số 1", `Số ${vals[0]}`).replace("số 2", vals.length > 1 ? `số ${vals[1]}` : "số khác"), `A ${vals[0]} only pairs with another ${vals[0]}, never with ${vals.length > 1 ? "a " + vals[1] : "anything else"}. So do not search for pairs: just <b>count</b> how many of each value there are.`], { k: 0 });
    push(2, ["Mỗi giá trị một chồng", "One pile for each value"], ["Đi qua mảng một lượt, đặt từng số lên chồng của nó.", "Walk through the array once and put each number on its own pile."], { k: 0, pile: true, lines: [0] });
    A.forEach((v, i) => { const c = rank[i] + 1, two = c % 2 === 0; push(2, two ? [`Thêm một số ${v}: đủ cặp`, `Another ${v}: that makes a pair`] : [`Số ${v}: ${c === 1 ? "chồng mới" : "chưa có bạn"}`, `${v}: ${c === 1 ? "a new pile" : "no partner yet"}`], [`Chồng ${v} giờ có <b>${c}</b> số${two ? `, tức ${c / 2} cặp` : c === 1 ? "" : `: ${(c - 1) / 2} cặp và 1 số lẻ`}.`, `Pile ${v} now has <b>${c}</b> number${es(c)}${two ? `, which is ${c / 2} pair${es(c / 2)}` : c === 1 ? "" : `: ${(c - 1) / 2} pair${es((c - 1) / 2)} and 1 on its own`}.`], { k: i + 1, now: i, pile: true, lines: [1, 2] }); });
    const cs = [...cnt.values()];
    push(2, [`Cộng số cặp của các chồng: ${pairs}`, `Add up the pairs of all piles: ${pairs}`], [`Chồng có c số cho c // 2 cặp: ${cs.map((c) => Math.floor(c / 2)).join(" + ")} = <b>${pairs}</b>.`, `A pile of c numbers gives c // 2 pairs: ${cs.map((c) => Math.floor(c / 2)).join(" + ")} = <b>${pairs}</b>.`].map((s) => (cs.length > 1 ? s : s.replace(/: \d+ = /, ": "))), { k: n, pile: true, lines: [3] });
    push(2, [`Còn thừa: ${n} − 2 × ${pairs} = ${left}`, `Left over: ${n} − 2 × ${pairs} = ${left}`], ["Mỗi cặp lấy đi 2 số, phần còn lại là số thừa. Không cần đếm riêng.", "Each pair takes away 2 numbers, and the rest is left over. No separate count is needed."], { k: n, pile: true, lines: [4] });
    end([`<b>${pairs}</b> cặp, còn thừa <b>${left}</b> số.`, `<b>${pairs}</b> pair${es(pairs)}, with <b>${left}</b> number${es(left)} left over.`], ["Đi qua mảng một lượt: <b>O(n)</b> thời gian. Bộ nhớ là số giá trị khác nhau.", "One walk through the array: <b>O(n)</b> time. The memory is the number of different values."], ["Thứ tự không quan trọng, chỉ các số <b>bằng nhau</b> mới gặp nhau? Hãy nghĩ tới việc <b>đếm</b>.", "When order does not matter and only <b>equal</b> items meet, think of <b>counting</b>."], { k: n, pile: true });
    return { answer, steps, A, vals, rank, cnt };
  },

  draw(st, g, { A, vals, rank, cnt, answer }) {
    const { W } = g;
    let y = 0;
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const n = A.length, p = Math.min(52, (W - 12) / Math.max(n, 5)), RX = (i) => W / 2 + (i - (n - 1) / 2) * p, most = Math.max(...cnt.values()), m = vals.length, q = Math.min(70, (W - 12) / m), PX = (v) => W / 2 + (vals.indexOf(v) - (m - 1) / 2) * q, base = 62 + most * 28 + 10;
    const seen = new Map(); A.slice(0, st.k).forEach((v) => seen.set(v, (seen.get(v) || 0) + 1));
    A.forEach((v, i) => { const put = i < st.k, all = st.show ? cnt.get(v) : seen.get(v) || 0, paired = rank[i] < all - all % 2, end = st.show || st.done || (st.k === n && st.now === undefined); const c = put || st.show ? (paired ? "g2" : end ? "red" : "g1") : "g0"; if (put) g.box("slot" + i, RX(i), 24, p - 7, 34, { t: "", c: "line", dash: true, fill: "none", layer: 0, r: 7 }); g.box("a" + i, put ? PX(v) : RX(i), put ? base - 14 - rank[i] * 28 : 24, put ? Math.min(46, q - 10) : p - 7, put ? 25 : 34, { t: v, c, fill: paired && (put || st.show) ? "solid" : "tint", ink: paired && (put || st.show) ? undefined : "ink", bold: true, on: i === st.now, size: put ? 15 : 18, r: 6 }); });
    y = 50;
    if (st.pile) { vals.forEach((v) => { const c = seen.get(v) || 0; if (!c) return; g.line("bs" + v, PX(v) - Math.min(28, q / 2 - 3), base + 2, PX(v) + Math.min(28, q / 2 - 3), base + 2, { c: "soft", w: 2 }); g.text("ct" + v, PX(v), base + 16, g.t([`${c} số`, `×${c}`]), { size: 14, bold: true, c: "ink" }); }); y = base + 34; }
    if (st.done) ans([`${answer[0]} cặp, thừa ${answer[1]}`, `[${answer[0]}, ${answer[1]}]`]);
    g.text("floor", 0, y, "");
  },
};
