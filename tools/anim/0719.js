const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 719, Find K-th Smallest Pair Distance. Numbers sit as dots on a line, a ruler of length d slides over them to count close pairs, and a binary search picks the next ruler. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a binary search on the answer visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[9, 1, 4, 7, 3, 12], 6] },
    twins: { name: ["Nhiều số trùng", "Equal numbers"], input: [[2, 2, 2, 8, 8], 7] },
    book: { name: ["Ví dụ của đề", "LeetCode example"], input: [[1, 3, 1], 1] },
  },
  random() {
    const n = 4 + Math.floor(Math.random() * 3);
    return [Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 12)), 1 + Math.floor(Math.random() * n * (n - 1) / 2)];
  },
  code: [
    "nums = sorted(nums)",
    "def count_at_most(d):",
    "    count = left = 0",
    "    for right in range(n):",
    "        while nums[right] - nums[left] > d: left += 1",
    ["        count += right - left      # số cặp có right là đầu lớn", "        count += right - left      # pairs whose larger end is right"],
    "    return count",
    "lo, hi = 0, nums[-1] - nums[0]",
    "while lo < hi:",
    "    mid = (lo + hi) // 2",
    "    if count_at_most(mid) >= k: hi = mid",
    "    else: lo = mid + 1",
    "return lo",
  ],

  record([nums, k]) {
    const a = [...nums].sort((x, y) => x - y), n = a.length, total = n * (n - 1) / 2, top = a[n - 1] - a[0], steps = [];
    const dist = [];
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) dist.push(a[j] - a[i]);
    dist.sort((x, y) => x - y);
    const answer = dist[k - 1], count = (d) => dist.filter((x) => x <= d).length;
    const seen = {};
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, arcs: [], seen: { ...seen }, calc: [], ...extra });
    const pairs = (d, r) => { const out = []; for (let j = 0; j < n; j++) for (let i = 0; i < j; i++) if (a[j] - a[i] <= d && (r === undefined || j === r)) out.push([i, j]); return out; };
    const at = pairs(answer).filter(([i, j]) => a[j] - a[i] === answer)[0], th = (x) => x + (x % 10 === 1 && x % 100 !== 11 ? "st" : x % 10 === 2 && x % 100 !== 12 ? "nd" : x % 10 === 3 && x % 100 !== 13 ? "rd" : "th"), P = (x) => x === 1 ? "pair" : "pairs";

    push(0, ["Khoảng cách của từng cặp", "The distance of every pair"], [`${n} số nằm trên một trục. Cặp nào cũng có khoảng cách là <b>hiệu của hai số</b>. Ví dụ ${a[0]} và ${a[1]} cách nhau ${a[1] - a[0]}.`, `${n} numbers sit on a line. Every pair has a distance, <b>the difference of the two</b>. For example ${a[0]} and ${a[1]} are ${a[1] - a[0]} apart.`], { arcs: [[0, 1]], plain: true });
    push(0, [`Tất cả có ${total} cặp`, total === 1 ? "There is 1 pair" : `There are ${total} pairs`], [`Xếp các khoảng cách từ nhỏ tới lớn. Khoảng cách trùng nhau vẫn <b>đếm riêng từng cặp</b>.`, `Line up the distances from small to large. Equal distances still <b>count once per pair</b>.`], { arcs: pairs(top), plain: true, list: true });
    push(0, [`Cần khoảng cách nhỏ thứ ${k}`, `We want the ${th(k)} smallest`], [`Đứng thứ ${k} trong hàng là <b>${answer}</b>, chẳng hạn cặp ${a[at[0]]} và ${a[at[1]]}.`, `Number ${k} in the row is <b>${answer}</b>, for instance the pair ${a[at[0]]} and ${a[at[1]]}.`], { arcs: [at], list: true, pick: k - 1 });

    push(1, ["Liệt kê hết rồi sắp xếp?", "List them all and sort?"], [`Ở đây chỉ ${total} cặp. Nhưng với 10 000 số thì có tới <b>49 995 000 cặp</b>. Vừa tốn bộ nhớ vừa tốn thời gian sắp xếp.`, `Here there ${total === 1 ? "is" : "are"} only ${total}. But 10,000 numbers make <b>49,995,000 pairs</b>: too much to store and to sort.`], { arcs: pairs(top), plain: true, list: true });
    push(1, ["Đổi câu hỏi: đếm thay vì liệt kê", "Turn it around: count, do not list"], [`Hỏi ngược lại: <b>có bao nhiêu cặp cách nhau không quá d?</b> Với d = ${answer} là ${count(answer)} cặp, đủ ${k}. Nhưng thử từng d từ 0 lên thì có thể tới 1 000 000 lần đếm.`, `Ask the reverse: <b>how many pairs are at most d apart?</b> For d = ${answer} it is ${count(answer)}, enough for ${k}. But trying d = 0, 1, 2, … could take 1,000,000 counts.`], { arcs: pairs(answer), d: answer, list: true, upto: count(answer) });

    push(2, ["Thước càng dài, đếm càng nhiều", "A longer ruler never counts fewer"], [`Khi d tăng, số cặp chỉ <b>tăng hoặc giữ nguyên</b>. Vậy tìm nhị phân được: tìm d <b>nhỏ nhất</b> có ít nhất ${k} cặp, trong khoảng 0 đến ${top}.`, `As d grows, the count only <b>rises or stays</b>. So binary search works: find the <b>smallest</b> d with at least ${k} ${P(k)}, between 0 and ${top}.`], { lo: 0, hi: top, lines: [0, 7] });
    let lo = 0, hi = top, round = 0;
    while (lo < hi) {
      const mid = lo + hi >> 1, C = count(mid);
      const base = { lo, hi, mid, d: mid };
      push(2, [`Thử d = ${mid}`, `Try d = ${mid}`], [`${mid} ở giữa ${lo} và ${hi}. ${round ? "Lại trượt thước" : "Lấy một cái thước"} dài ${mid} để đếm các cặp nằm lọt trong thước.`, `${mid} is halfway between ${lo} and ${hi}. ${round ? "Slide the ruler again, now" : "Take a ruler"} ${mid} long, and count the pairs that fit inside it.`], { ...base, lines: [8, 9] });
      let sum = 0, left = 0;
      const parts = [];
      for (let right = 0; right < n; right++) {
        const was = left;
        while (a[right] - a[left] > mid) left++;
        sum += right - left; parts.push(right - left);
        if (round || !right) continue;                    // later rounds go in one step
        push(2, right === left ? [`right ở ${a[right]}: không có cặp`, `right at ${a[right]}: no pair`] : [`right ở ${a[right]}: thêm ${right - left} cặp`, `right at ${a[right]}: ${right - left} more ${P(right - left)}`], [`${left > was ? `Thước không với tới ${[...new Set(a.slice(was, left))].join(", ")}, nên <b>left tiến lên</b>. ` : "left đứng yên. "}${right === left ? "Trong thước chỉ có mình nó." : `Trong thước có ${right - left} số khác, mỗi số ghép với ${a[right]} thành một cặp.`}`, `${left > was ? `The ruler no longer reaches ${[...new Set(a.slice(was, left))].join(", ")}, so <b>left moves up</b>. ` : "left stays. "}${right === left ? "It is alone inside the ruler." : `The ruler holds ${right - left} other number${right - left === 1 ? ", which makes" : "s, each making"} a pair with ${a[right]}.`}`], { ...base, left, right, arcs: pairs(mid, right), old: pairs(mid).filter((p) => p[1] < right), calc: [{ c: "g0", t: [`đếm = <strong>${sum}</strong>`, `count = <strong>${sum}</strong>`] }], lines: [3, 4, 5] });
      }
      if (sum !== C) throw new Error("sliding window count differs from the list of distances");
      seen[mid] = C;
      const ok = C >= k, tally = [{ c: "g0", t: [`đếm = ${parts.join(" + ")} = <strong>${C}</strong>`, `count = ${parts.join(" + ")} = <strong>${C}</strong>`] }];
      if (ok) hi = mid; else lo = mid + 1;
      const rest = lo === hi ? [`Chỉ còn d = ${lo}.`, `Only d = ${lo} is left.`] : [`Còn ${lo} đến ${hi}.`, `Left: ${lo} to ${hi}.`];
      push(2, ok ? [`${C} ≥ ${k}: đủ rồi, thử ngắn hơn`, `${C} ≥ ${k}: enough, try shorter`] : [`${C} < ${k}: chưa đủ, cần dài hơn`, `${C} < ${k}: too few, go longer`], [`${round ? "Đếm nhanh cả lượt: " : ""}d = ${mid} được ${C} cặp. ${ok ? `Đáp án là ${mid} <b>hoặc nhỏ hơn</b>, nên hi = ${mid}.` : `Đáp án <b>phải lớn hơn</b> ${mid}, nên lo = ${mid + 1}.`} ${rest[0]}`, `${round ? "The whole pass at once: " : ""}d = ${mid} gives ${C} ${P(C)}. ${ok ? `The answer is ${mid} <b>or smaller</b>, so hi = ${mid}.` : `The answer <b>must be larger</b> than ${mid}, so lo = ${mid + 1}.`} ${rest[1]}`], { d: mid, mid, lo, hi, arcs: pairs(mid), calc: tally, lines: ok ? [10] : [11] });
      round++;
    }
    if (lo !== answer) throw new Error("binary search differs from sorting every distance");
    push(2, [`lo = hi = ${lo}: dừng`, `lo = hi = ${lo}: stop`], [`${lo ? `d = ${lo - 1} chưa đủ ${k} cặp, d = ${lo} thì đủ. Vậy ở mức ${lo} có <b>cặp mới xuất hiện</b>, nên ${lo} đúng là một khoảng cách có thật.` : `Ngay d = 0 đã đủ ${k} cặp, tức là có số trùng nhau. Không thể nhỏ hơn 0.`}`, `${lo ? `d = ${lo - 1} gives fewer than ${k}, d = ${lo} gives enough. So <b>new pairs appear</b> at ${lo}, which means ${lo} really is a distance.` : `Even d = 0 gives ${k} ${P(k)}, so some numbers are equal. Nothing is below 0.`}`], { d: lo, lo, hi, arcs: pairs(lo).filter(([i, j]) => a[j] - a[i] === lo), lines: [12] });

    push(3, [`Đáp án: ${answer}`, `The answer: ${answer}`], [`Khoảng cách nhỏ thứ ${k} là <b>${answer}</b>. Nhìn lại hàng đã xếp: đúng vị trí thứ ${k}.`, `The ${th(k)} smallest distance is <b>${answer}</b>. Check the sorted row: it stands at place ${k}.`], { arcs: [at], list: true, pick: k - 1 });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp <b>O(n log n)</b>. Mỗi lần đếm chỉ một lượt trượt thước, và có khoảng log W lần thử: <b>O(n log W)</b>, với W là hiệu lớn nhất. Bộ nhớ O(n).", "Sorting is <b>O(n log n)</b>. Each count is a single slide of the ruler, and there are about log W tries: <b>O(n log W)</b>, where W is the largest gap. O(n) memory."], { arcs: [at], list: true, pick: k - 1 });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khó tìm “phần tử thứ k”? Thử <b>đoán đáp án rồi đếm</b>. Nếu số đếm chỉ tăng theo đáp án đoán, tìm nhị phân sẽ dẫn thẳng tới đích.", "Hard to find the “k-th” directly? <b>Guess the answer and count</b>. If the count only grows with the guess, binary search leads you straight there."], { arcs: [at], list: true, pick: k - 1 });
    return { a, n, k, top, dist, answer, steps };
  },

  draw(st, g, { a, n, k, top, dist }) {
    const { W } = g, side = W >= 640, r = side ? 18 : 13, unit = Math.min(74, (W - 2 * r - 6) / Math.max(top, 1)), x0 = (W - top * unit) / 2, X = (v) => x0 + (v - a[0]) * unit;
    // Dots; equal (or very close) numbers are stacked.
    const lift = [];
    a.forEach((v, i) => { let q = 0; while (lift.some((l, j) => l === q && Math.abs(X(a[j]) - X(v)) < 2 * r)) q++; lift[i] = q; });
    const pile = Math.max(...lift), room = side ? 96 : 84, y = room + pile * (2 * r + 2) + r, Y = (i) => y - lift[i] * (2 * r + 2);
    g.line("axis", Math.max(2, X(a[0]) - r - 4), y + r + 3, Math.min(W - 2, X(a[n - 1]) + r + 4), y + r + 3, { c: "soft", w: 1.5 });
    if (st.d !== undefined) {
      // The ruler lies under the axis and ends at `right` (or shows its length at the left end).
      const to = st.right === undefined ? a[0] + st.d : a[st.right], from = Math.max(x0 - r, X(to - st.d)), end = Math.max(X(to), from + 3);
      g.box("ruler", (from + end) / 2, y + r + 11, Math.max(5, end - from), 10, { c: "red", fill: "solid", r: 2 });
    }
    const arc = (i, j, o) => {
      const same = X(a[i]) === X(a[j]);
      if (same) { const e = X(a[i]) > W / 2 ? -1 : 1; return g.line(`a${i}-${j}`, X(a[i]) + e * (r + 1), Y(i), X(a[j]) + e * (r + 1), Y(j), { bend: -e * 9 * (j - i), ...o }); }
      const len = X(a[j]) - X(a[i]);
      g.line(`a${i}-${j}`, X(a[i]), Y(i) - r - 1, X(a[j]), Y(j) - r - 1, { bend: Math.min(room - 14, 10 + len * .22), ...o });
    };
    (st.old || []).forEach(([i, j]) => arc(i, j, { c: "g0", w: 1.5, dim: true }));
    const near = {};
    st.arcs.forEach(([i, j]) => { near[i] = near[j] = true; arc(i, j, { c: "g0", w: st.plain ? 1.8 : 3 }); });
    a.forEach((v, i) => { const now = st.right === i; g.box("n" + i, X(v), Y(i), 2 * r, 2 * r, { t: String(v), r, size: side ? 18 : 15, c: now ? "red" : near[i] ? "g0" : "soft", fill: now || near[i] && !st.plain ? "tint" : "pane", on: now, edge: 1.5 }); });
    const yt = y + r + 34;
    if (st.right !== undefined) {
      const xl = X(a[st.left]), xr = X(a[st.right]), clash = xr - xl < 44;
      if (st.left === st.right) g.text("pr", Math.max(36, Math.min(W - 36, xr)), yt, "left = right", { size: 14, c: "red", bold: true });
      else { const lx = Math.max(14, clash ? Math.min(xl, xr - 42) : xl); g.text("pl", lx, yt, "left", { size: 14, c: "g3", bold: true }); g.text("pr", Math.max(lx + 40, Math.min(W - 17, xr)), yt, "right", { size: 14, c: "red", bold: true }); }
    } else if (st.d !== undefined) g.text("rl", Math.max(56, X(a[0]) - r + 40), yt, [`thước d = ${st.d}`, `ruler d = ${st.d}`], { size: 14, c: "red", bold: true });

    const t0 = yt + 40;
    if (st.list) {
      // Every distance in order.
      const m = dist.length, cw = Math.min(side ? 52 : 40, (W - 2) / m), xl = (W - m * cw) / 2;
      g.text("lt", W / 2, t0 - 4, ["mọi khoảng cách, từ nhỏ tới lớn", "every distance, small to large"], { size: 14 });
      dist.forEach((v, i) => { const hit = st.pick === i, inside = st.upto > i; g.box("d" + i, xl + (i + .5) * cw, t0 + 26, cw - 3, 32, { t: String(v), size: Math.min(17, cw * .68), c: hit ? "red" : inside ? "g0" : "line", fill: hit || inside ? "tint" : "pane", on: hit }); });
      if (st.pick !== undefined || st.upto) g.text("dk", Math.max(30, Math.min(W - 30, xl + (k - .5) * cw)), t0 + 56, [`thứ ${k}`, `no. ${k}`], { size: 14, c: "red", bold: true });
    } else if (st.lo !== undefined) {
      // The candidates for d.
      const m = top + 1, cw = Math.min(side ? 62 : 44, (W - 2) / m), xl = (W - m * cw) / 2, C = (d) => xl + (d + .5) * cw;
      g.text("lt", W / 2, t0 - 4, ["các độ dài d có thể, và số cặp đã đếm", "possible lengths d, and pairs counted"], { size: 14 });
      for (let d = 0; d < m; d++) {
        const out = d < st.lo || d > st.hi, mid = st.mid === d;
        g.box("c" + d, C(d), t0 + 26, cw - 3, 32, { t: String(d), size: Math.min(17, cw * .6), c: mid ? "red" : out ? "line" : "g2", fill: out && !mid ? "none" : "tint", on: mid, dim: out && !mid });
        if (d in st.seen) g.text("s" + d, C(d), t0 + 54, String(st.seen[d]), { size: 14, c: "g0", bold: true });
      }
      if (st.lo === st.hi) g.text("tlo", Math.max(30, Math.min(W - 30, C(st.lo))), t0 + 76, "lo = hi", { size: 14, c: "g2", bold: true });
      else { g.text("tlo", Math.max(10, C(st.lo)), t0 + 76, "lo", { size: 14, c: "g2", bold: true }); g.text("thi", Math.min(W - 10, C(st.hi)), t0 + 76, "hi", { size: 14, c: "g2", bold: true }); }
    }
    g.text("floor", 0, t0 + 76, "");
  },
};
