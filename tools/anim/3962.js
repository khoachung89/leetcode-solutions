const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3962, Maximum Subarray Sum After at Most K Swaps. For a fixed window only swaps across its border help; in sorted order a line marks the best numbers a window of that length could hold, so the ones on the wrong side trade places, up to k of them. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a sliding window order statistics visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, -4, 3, -6, 4, -5, 2], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, -1, 0, 2], 1] },
    none: { name: ["Không được đổi", "No swaps allowed"], input: [[3, -2, 4, -5, 1], 0] },
  },
  random() {
    const n = 5 + Math.floor(Math.random() * 3);
    return [Array.from({ length: n }, () => Math.floor(Math.random() * 16) - 7), Math.floor(Math.random() * 3)];
  },
  code: [
    ["rank = thứ hạng của mỗi số khi xếp tăng dần", "rank = position of each number in sorted order"],
    "for i in range(n):",
    ["    inside = cây Fenwick rỗng theo thứ hạng", "    inside = empty Fenwick tree over ranks"],
    "    for j in range(i, n):",
    "        inside.add(rank[j]); total += nums[j]; L = j - i + 1",
    ["        # số nằm trong đoạn mà không thuộc L số lớn nhất", "        # inside the window but not among the L largest"],
    "        t = min(k, inside.count(rank < n - L))",
    ["        gain = t số lớn nhất ngoài - t số nhỏ nhất trong", "        gain = t largest outside - t smallest inside"],
    "        best = max(best, total + gain)",
    "return best",
  ],

  record([nums, k]) {
    const n = nums.length, steps = [], N = (x) => x < 0 ? "−" + -x : "" + x, es = (x) => (x === 1 ? "" : "s"), order = nums.map((_, i) => i).sort((a, b) => nums[a] - nums[b] || a - b), rank = Array(n); order.forEach((i, r) => rank[i] = r);
    const look = (i, j) => { const L = j - i + 1, sum = nums.slice(i, j + 1).reduce((a, b) => a + b, 0), inn = order.filter((x) => x >= i && x <= j), out = order.filter((x) => x < i || x > j).reverse(), need = inn.filter((x) => rank[x] < n - L).length, t = Math.min(k, need), pairs = Array.from({ length: t }, (_, z) => [inn[z], out[z]]), gain = pairs.reduce((s, [a, b]) => s + nums[b] - nums[a], 0); return { i, j, L, sum, need, t, pairs, gain, val: sum + gain, extra: inn.slice(t, need) }; };
    let best = null; const rows = []; for (let i = 0; i < n; i++) { let top = null; for (let j = i; j < n; j++) { const w = look(i, j); if (!top || w.val > top.val) top = w; } rows.push(top); if (!best || top.val > best.val) best = top; } const answer = best.val;
    if (n <= 7 && k <= 2) { const kad = (a) => { let b = -Infinity, c = 0; for (const x of a) { c = Math.max(c, 0) + x; b = Math.max(b, c); } return b; }; let b = -Infinity; const go = (a, left) => { b = Math.max(b, kad(a)); if (left) for (let x = 0; x < n; x++) for (let y = x + 1; y < n; y++) { [a[x], a[y]] = [a[y], a[x]]; go(a, left - 1); [a[x], a[y]] = [a[y], a[x]]; } }; go([...nums], k); if (b !== answer) throw new Error("the window rule differs from trying every swap"); }
    const plain = (() => { let b = null; for (let i = 0; i < n; i++) for (let j = i, s = 0; j < n; j++) { s += nums[j]; if (!b || s > b.s) b = { s, i, j }; } return look(b.i, b.j); })(), push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); }, seg = (w) => nums.slice(w.i, w.j + 1).map(N).join(", "), chip = (v) => [{ c: "g2", t: [`Tốt nhất: <strong>${N(v)}</strong>`, `Best: <strong>${N(v)}</strong>`] }], swaps = (w, l) => w.pairs.map(([a, b]) => `${N(nums[a])} ↔ ${N(nums[b])}`).join(", ");

    push(0, ["Được đổi chỗ vài lần", "A few swaps allowed"], [`Được đổi chỗ hai số bất kỳ tối đa <b>${k}</b> lần. Sau đó tìm đoạn liền nhau có tổng lớn nhất.`, `Swap any two numbers at most <b>${k}</b> time${es(k)}. Then take the neighbouring stretch with the largest sum.`], {});
    push(0, [`Tổng lớn nhất: ${N(answer)}`, `Largest sum: ${N(answer)}`], best.t ? [`Lấy đoạn (${seg(best)}), đổi ${swaps(best, 0)}. Tổng từ ${N(best.sum)} thành <b>${N(answer)}</b>.`, `Take the stretch (${seg(best)}) and swap ${swaps(best, 1)}. The sum goes from ${N(best.sum)} to <b>${N(answer)}</b>.`] : [`Đoạn (${seg(best)}) có tổng <b>${N(answer)}</b>, không cần đổi gì.`, `The stretch (${seg(best)}) sums to <b>${N(answer)}</b> with no swap at all.`], { w: best });
    push(1, ["Tìm đoạn tốt nhất rồi mới đổi?", "Find the best stretch, then swap?"], plain.val < answer ? [`Đoạn tốt nhất lúc chưa đổi là (${seg(plain)}), đổi thêm cũng chỉ được <b>${N(plain.val)}</b>. Một đoạn ban đầu xấu có thể thành <b>${N(answer)}</b>. Phải xét <b>mọi đoạn</b>.`, `The best stretch before swapping is (${seg(plain)}), and swaps bring it only to <b>${N(plain.val)}</b>. A stretch that looks bad at first can reach <b>${N(answer)}</b>. We must look at <b>every stretch</b>.`] : ["Ở đây tình cờ đúng. Nhưng nói chung một đoạn ban đầu xấu có thể vượt lên sau khi đổi, nên phải xét <b>mọi đoạn</b>.", "Here it happens to work. But in general a stretch that looks bad at first can win after swaps, so we must look at <b>every stretch</b>."], { w: plain, bad: plain.val < answer });
    push(1, ["Xếp lại cho từng đoạn?", "Sort again for every stretch?"], ["1.500 số có hơn 1 triệu đoạn. Mỗi đoạn lại xếp 1.500 số thì thành <b>hàng chục tỉ</b> bước. Quá chậm.", "1,500 numbers have over a million stretches. Sorting 1,500 numbers for each means <b>tens of billions</b> of steps. Too slow."], {});
    push(2, ["Chỉ đổi trong với ngoài mới có ích", "Only inside for outside helps"], ["Cố định một đoạn. Đổi hai số cùng ở trong, hoặc cùng ở ngoài, không làm tổng thay đổi. Vậy mỗi lần đổi là đưa một số <b>nhỏ ở trong</b> ra, lấy một số <b>lớn ở ngoài</b> vào.", "Fix one stretch. Swapping two numbers that are both inside, or both outside, leaves the sum alone. So each swap sends a <b>small inside</b> number out and brings a <b>large outside</b> one in."], { w: best, lines: [1, 3] });
    push(2, ["Vạch chia trên dãy đã xếp", "A line across the sorted row"], [`Đoạn này dài ${best.L}, nên mơ ước là chứa đúng <b>${best.L} số lớn nhất</b>: phần bên phải vạch. Số trong đoạn mà nằm <b>bên trái vạch</b> là số cần đổi, ở đây có ${best.need}. Được đổi ${k} lần, nên t = ${best.t}.`, `This stretch has length ${best.L}, so its dream is to hold exactly the <b>${best.L} largest</b> numbers: those right of the line. Inside numbers <b>left of the line</b> need to go, ${best.need} of them here. With ${k} swap${es(k)} allowed, t = ${best.t}.`], { w: best, sorted: true, lines: [0, 5, 6, 7] });
    let top = -Infinity;
    if (n <= 12) for (let j = 0; j < n; j++) { const w = look(0, j); top = Math.max(top, w.val); push(2, [`Đoạn dài ${w.L} từ đầu: ${N(w.val)}`, `First ${w.L}: ${N(w.val)}`], [`Thêm ${N(nums[j])} vào cây. Tổng ${N(w.sum)}. ${w.need ? `Bên trái vạch có ${w.need} số trong đoạn${w.t < w.need ? `, chỉ được đổi ${w.t}` : ""}: ${w.t ? `đổi ${swaps(w, 0)}, thêm ${N(w.gain)}, được <b>${N(w.val)}</b>` : "không được đổi"}.` : "Đoạn đã chứa toàn số lớn nhất, không cần đổi."}`, `Add ${N(nums[j])} to the tree. Sum ${N(w.sum)}. ${w.need ? `Left of the line ${w.need === 1 ? "is" : "are"} ${w.need} inside number${es(w.need)}${w.t < w.need ? `, but only ${w.t} may be swapped` : ""}: ${w.t ? `swap ${swaps(w, 1)}, gaining ${N(w.gain)}, for <b>${N(w.val)}</b>` : "no swap allowed"}.` : "The stretch already holds the largest numbers, so nothing to swap."}`], { w, sorted: true, calc: chip(top), lines: [2, 3, 4, 5, 6, 7, 8] }); }
    if (n <= 12) for (let i = 1; i < n; i++) { const w = rows[i]; top = Math.max(top, w.val); push(2, [`Bắt đầu ở ${N(nums[i])}: tốt nhất ${N(w.val)}`, `Starting at ${N(nums[i])}: best ${N(w.val)}`], [`Làm lại từ đầu với cây rỗng. Đoạn tốt nhất bắt đầu ở đây là (${seg(w)})${w.t ? `, đổi ${swaps(w, 0)}` : ", không đổi"}: ${N(w.sum)}${w.t ? ` + ${N(w.gain)}` : ""} = <b>${N(w.val)}</b>.`, `Start again with an empty tree. The best stretch from here is (${seg(w)})${w.t ? `, swapping ${swaps(w, 1)}` : ", with no swap"}: ${N(w.sum)}${w.t ? ` + ${N(w.gain)}` : ""} = <b>${N(w.val)}</b>.`], { w, sorted: true, calc: chip(top), lines: [1, 2, 3, 4, 6, 7, 8] }); }
    push(3, [`Tổng lớn nhất: ${N(answer)}`, `Largest sum: ${N(answer)}`], [`Qua mọi đoạn, lớn nhất là <b>${N(answer)}</b>.`, `Over all stretches the largest is <b>${N(answer)}</b>.`], { w: best, sorted: true, calc: chip(answer), lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Mỗi đoạn chỉ thêm một số vào cây Fenwick rồi hỏi vài câu, mỗi câu O(log n): tổng <b>O(n² log n)</b>, bộ nhớ O(n).", "Each stretch adds one number to a Fenwick tree and asks a few O(log n) questions: <b>O(n² log n)</b> in total, O(n) memory."], { w: best });
    push(3, ["Điều nên nhớ", "What to remember"], ["Cố định đoạn trước, rồi hỏi <b>đoạn dài chừng này mơ ước chứa những số nào</b>. Số nằm sai bên vạch chính là số cần đổi, khỏi phải ghép từng cặp.", "Fix the stretch first, then ask <b>which numbers a stretch this long dreams of</b>. Those on the wrong side of the line are the ones to swap, with no pairing by hand."], { w: best });
    return { nums, n, k, order, rank, answer, steps };
  },

  draw(st, g, { nums, n, k, order, rank }) {
    const { W } = g, side = W >= 640, a = Math.min(side ? 72 : 52, (W - 8) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * a, B = Math.min(42, a - 6), N = (x) => x < 0 ? "−" + -x : "" + x, y1 = 84, y2 = 178, w = st.w, fs = (v) => Math.min(17, B * 1.6 / N(v).length), out = new Set((w?.pairs || []).map((p) => p[0])), inn = new Set((w?.pairs || []).map((p) => p[1])), over = new Set(w?.extra || []);
    if (w) g.box("win", (X(w.i) + X(w.j)) / 2, y1, w.L * a, 52, { c: st.bad ? "red" : "g1", fill: "tint", r: 10, layer: 0 });
    const look = (i) => { const isIn = w && i >= w.i && i <= w.j; return { c: out.has(i) ? "red" : inn.has(i) ? "g2" : isIn ? "g1" : "g0", fill: out.has(i) || inn.has(i) ? "solid" : "pane", dash: over.has(i) && !out.has(i), dim: w && !isIn && !inn.has(i) && .5 }; };
    nums.forEach((v, i) => g.box("n" + i, X(i), y1, B, 36, { t: N(v), size: fs(v), bold: true, r: 7, ...look(i) }));
    (w?.pairs || []).forEach(([p, q], z) => { const [l, r] = p < q ? [p, q] : [q, p]; g.line("s" + z, X(l), y1 - 27, X(r), y1 - 27, { c: "g2", w: 2.5, bend: 10 + Math.min(26, (r - l) * 6) , arrow: false }); });
    if (st.sorted) {
      g.text("sl", W / 2, y2 - 36, ["xếp từ nhỏ đến lớn", "from smallest to largest"], { size: side ? 14 : 13, c: "soft" });
      order.forEach((i, r) => g.box("r" + i, X(r), y2, B, 32, { t: N(nums[i]), size: fs(nums[i]), bold: true, r: 7, ...look(i) }));
      const x = X(n - w.L) - a / 2; g.line("cut", x, y2 - 25, x, y2 + 25, { c: "g3", w: 3.5 }); g.text("cl", Math.min(W - 70, Math.max(70, (x + X(n - 1) + a / 2) / 2)), y2 + 36, [`${w.L} số lớn nhất`, `the ${w.L} largest`], { size: 13, bold: true, c: "g3" });
    }
    g.text("cap", W / 2, st.sorted ? y2 + 58 : y1 + 48, w ? ["đỏ: đổi ra, xanh lá: đổi vào", "red: goes out, green: comes in"] : [`được đổi chỗ tối đa ${k} lần`, `at most ${k} swaps`], { size: side ? 14 : 13, c: "soft" });
    g.text("floor", 0, y2 + 62, "");
  },
};
