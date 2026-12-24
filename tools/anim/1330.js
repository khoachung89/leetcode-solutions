const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1330, Reverse Subarray To Maximize Array Value. Reversing a piece changes only the two pairs at its ends, and each pair is drawn as an interval on a number line. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like an array and interval visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 12, 5, 0, 2, 9]] },
    edge: { name: ["Đảo sát mép thì lợi hơn", "An end piece wins"], input: [[1, 2, 3, 4, 5]] },
    none: { name: ["Đảo cũng không lợi", "No gain possible"], input: [[1, 9, 1, 9]] },
  },
  random() { const n = 4 + Math.floor(Math.random() * 4); return [Array.from({ length: n }, () => Math.floor(Math.random() * 13))]; },
  code: [
    ["base = tổng |a - b| của các cặp kề nhau", "base = sum of |a - b| over neighbouring pairs"],
    ["for mỗi cặp kề nhau (a, b):", "for each neighbouring pair (a, b):"],
    "    gain = max(gain, |nums[0] - b| - |a - b|)",
    "    gain = max(gain, |a - nums[n-1]| - |a - b|)",
    "    max_of_mins = max(max_of_mins, min(a, b))",
    "    min_of_maxs = min(min_of_maxs, max(a, b))",
    "gain = max(gain, 2 * (max_of_mins - min_of_maxs))",
    "return base + gain",
  ],

  record([nums]) {
    const n = nums.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), m = (x) => String(x).replace("-", "−"), val = (z) => z.slice(1).reduce((t, x, i) => t + Math.abs(x - z[i]), 0), rev = (l, r) => [...nums.slice(0, l), ...nums.slice(l, r + 1).reverse(), ...nums.slice(r + 1)];
    const base = val(nums), pairs = nums.slice(1).map((b, i) => [Math.min(nums[i], b), Math.max(nums[i], b)]); let eg = 0, er = null, lo = 0, hi = 0;
    for (let i = 0; i < n - 1; i++) { const [a, b] = [nums[i], nums[i + 1]], d = Math.abs(a - b), p = Math.abs(nums[0] - b) - d, q = Math.abs(a - nums[n - 1]) - d; if (p > eg) { eg = p; er = [0, i]; } if (q > eg) { eg = q; er = [i + 1, n - 1]; } if (pairs[i][0] > pairs[lo][0]) lo = i; if (pairs[i][1] < pairs[hi][1]) hi = i; }
    const M = n > 1 ? pairs[lo][0] : 0, m2 = n > 1 ? pairs[hi][1] : 0, ig = n > 1 ? 2 * (M - m2) : 0, gain = Math.max(0, eg, ig), ans = base + gain, ir = [Math.min(lo, hi) + 1, Math.max(lo, hi)], best = gain === 0 ? null : ig >= eg ? ir : er;
    if (n <= 40) { let b = base; for (let l = 0; l < n; l++) for (let r = l; r < n; r++) b = Math.max(b, val(rev(l, r))); if (b !== ans || (best && val(rev(...best)) !== ans)) throw new Error(`trying every piece gives ${b}, not ${ans}`); }
    const show = n >= 2 && n <= 9;

    push(0, ["Đảo một đoạn", "Reverse one piece"], ["Giá trị của mảng là <b>tổng độ lệch giữa các số kề nhau</b>. Được đảo ngược <b>một đoạn</b> (hoặc thôi), giá trị lớn nhất là bao nhiêu?", "The value is <b>the sum of differences between neighbours</b>. You may reverse <b>one piece</b> (or none). How large can it get?"], { arr: nums, calc: n > 1 && n <= 9 ? [{ t: `${nums.slice(1).map((x, i) => Math.abs(x - nums[i])).join(" + ")} = ${base}`, c: "g0" }] : [{ t: m(base), c: "g0" }], lines: [0] });
    push(1, ["Thử mọi đoạn?", "Try every piece?"], [`Có <b>${(n * (n - 1)) / 2} đoạn</b> từ hai số trở lên ở đây. Với 30 000 số thì có khoảng <b>450 triệu đoạn</b>, quá nhiều.`, `There ${(n * (n - 1)) / 2 === 1 ? "is" : "are"} <b>${(n * (n - 1)) / 2} ${(n * (n - 1)) / 2 === 1 ? "piece" : "pieces"}</b> of two or more numbers here. With 30,000 numbers it is about <b>450 million</b>, far too many.`], { arr: nums });
    const ex = show && n >= 4 ? (gain && ig >= eg && ir[1] > ir[0] ? ir : [1, n - 2]) : null;
    if (ex) { const z = rev(...ex); push(2, ["Chỉ hai chỗ nối thay đổi", "Only two joints change"], [`Đảo đoạn từ ${m(nums[ex[0]])} đến ${m(nums[ex[1]])}: độ lệch <b>bên trong giữ nguyên</b>, chỉ đọc ngược lại. Chỉ <b>hai mép</b> đổi.`, `Reverse the piece from ${m(nums[ex[0]])} to ${m(nums[ex[1]])}: differences <b>inside stay</b>, just read backwards. Only <b>the two edges</b> change.`], { arr: z, piece: ex, joint: [ex[0] - 1, ex[1]], calc: [{ t: `${base} → ${val(z)}`, c: "g1" }] }); }
    else push(2, ["Chỉ hai chỗ nối thay đổi", "Only two joints change"], ["Đảo một đoạn thì độ lệch <b>bên trong giữ nguyên</b>. Chỉ <b>hai mép</b> của đoạn đổi.", "Reversing a piece keeps the differences <b>inside</b>. Only <b>its two edges</b> change."], { arr: nums });
    if (show) { push(2, ["Mỗi cặp là một khoảng", "Each pair is an interval"], ["Vẽ mỗi cặp kề nhau thành <b>một thanh trên trục số</b>. Thanh càng dài thì độ lệch càng lớn.", "Draw each neighbouring pair as <b>a bar on a number line</b>. A longer bar is a larger difference."], { arr: nums, bars: true, lines: [1] });
      if (ig > 0) push(2, ["Hai thanh rời nhau thì lợi", "Two separate bars gain"], [`Nối lại hai thanh rời nhau thì <b>khoảng trống giữa chúng</b> được tính thêm <b>hai lần</b>. Trống rộng nhất: từ ${m(m2)} đến ${m(M)}.`, `Rejoining two separate bars adds <b>the space between them twice</b>. The widest space runs from ${m(m2)} to ${m(M)}.`], { arr: nums, bars: true, gap: [hi, lo], calc: [{ t: `2 × (${m(M)} − ${M < 0 || m2 < 0 ? `(${m(m2)})` : m(m2)}) = ${ig}`, c: "g2" }], lines: [4, 5, 6] });
      else push(2, ["Thanh nào cũng chạm nhau", "All bars touch"], [`Đầu trái xa nhất là ${m(M)}, đầu phải gần nhất là ${m(m2)}: <b>không có khoảng trống</b>, đảo ở giữa không lợi.`, `The furthest left end is ${m(M)} and the nearest right end ${m(m2)}: <b>there is no space</b>, so inner pieces gain nothing.`], { arr: nums, bars: true, touch: true, lines: [4, 5, 6] });
      if (eg > 0) { const z = rev(...er), pre = er[0] === 0, jt = pre ? er[1] : er[0] - 1; push(2, ["Đoạn sát mép thì sao?", "Pieces at an end?"], [`Khi đó chỉ <b>một chỗ nối</b> đổi, nên thử hết ${2 * (n - 1)} cách. Tốt nhất là đảo ${pre ? "đoạn đầu" : "đoạn cuối"}, được <b>thêm ${eg}</b>.`, `Only <b>one joint</b> changes, so try all ${2 * (n - 1)} ways. The best reverses the ${pre ? "front" : "back"} part and <b>adds ${eg}</b>.`], { arr: z, piece: er, joint: [jt], bars: true, calc: [{ t: `${base} → ${val(z)}`, c: "g1" }], lines: [1, 2, 3] }); }
      else push(2, ["Đoạn sát mép thì sao?", "Pieces at an end?"], [`Khi đó chỉ <b>một chỗ nối</b> đổi, nên thử hết ${2 * (n - 1)} cách. Ở đây <b>không cách nào lợi</b>.`, `Only <b>one joint</b> changes, so try all ${2 * (n - 1)} ways. Here <b>none of them gains</b>.`], { arr: nums, bars: true, lines: [1, 2, 3] }); }
    const E = { arr: best ? rev(...best) : nums, piece: best, end: true, bars: show };
    push(3, [`Kết quả: ${ans}`, `Result: ${ans}`], gain ? [`Lấy cách lợi nhất: ${base} + ${gain} = <b>${ans}</b>. Đây là mảng sau khi đảo đoạn tô màu.`, `Take the best gain: ${base} + ${gain} = <b>${ans}</b>. This is the array after reversing the coloured piece.`] : [`Đảo kiểu gì cũng không hơn, nên <b>để nguyên</b>: ${ans}.`, `No reversal does better, so <b>leave it as it is</b>: ${ans}.`], { ...E, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Đi qua các cặp <b>một lượt</b>, chỉ nhớ vài con số: <b>n bước</b>.", "<b>One pass</b> over the pairs, remembering a few numbers: <b>n steps</b>."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Trước khi thử mọi cách, hỏi xem thao tác <b>thật sự thay đổi chỗ nào</b>. Ở đây chỉ là <b>hai mép</b>.", "Before trying everything, ask <b>what the operation really changes</b>. Here it is only <b>the two edges</b>."], E);
    return { answer: ans, steps, nums, n, pairs };
  },

  draw(st, g, { n, pairs, nums }) {
    const { W } = g, side = W > 640, N = Math.min(n, 9), w = Math.min(side ? 84 : 56, (W - 2) / N), X = (k) => W / 2 + (k - (N - 1) / 2) * w, bw = Math.min(40, w - 12), m = (x) => String(x).replace("-", "−"), inp = (k) => st.piece && k >= st.piece[0] && k <= st.piece[1];
    const act = st.gap ? new Set(st.gap) : null;
    for (let k = 0; k < N; k++) g.box("a" + k, X(k), 26, bw, 38, { t: m(st.arr[k]), size: String(st.arr[k]).length > 3 ? 13 : 19, bold: true, c: inp(k) ? "g3" : "g0", fill: inp(k) ? "tint" : "pane", r: 5 });
    for (let k = 0; k + 1 < N; k++) { const j = st.joint?.includes(k), h = act?.has(k), v = Math.abs(st.arr[k] - st.arr[k + 1]); g.line("j" + k, X(k) + 4, 52, X(k + 1) - 4, 52, { c: j ? "g1" : h ? "g2" : "soft", w: j || h ? 3 : 1.5 }); g.text("d" + k, X(k) + w / 2, 68, String(v), { size: 17, bold: true, c: j ? "g1" : h ? "g2" : "ink" }); }
    const rh = Math.min(28, 170 / Math.max(1, N - 1)), top = 104, L = side ? W / 2 - 230 : 62, R = side ? W / 2 + 260 : W - 16, mn = Math.min(...nums), mx = Math.max(...nums), S = (v) => (mx === mn ? (L + R) / 2 : L + ((v - mn) / (mx - mn)) * (R - L)), bot = top + (N - 1) * rh;
    if (st.bars) { if (st.gap) { const [h, l] = st.gap, a = S(pairs[h][1]), b = S(pairs[l][0]); g.box("gap", (a + b) / 2, (top + bot) / 2, b - a, bot - top + 6, { t: "", c: "g2", fill: "tint", r: 2, layer: 0 }); }
      st.arr.slice(1, N).map((b, i) => [Math.min(st.arr[i], b), Math.max(st.arr[i], b)]).forEach(([a, b], i) => { const y = top + (i + 0.5) * rh, j = st.joint?.includes(i) || (st.end && st.piece && (i === st.piece[0] - 1 || i === st.piece[1])), h = act?.has(i) || j; g.text("r" + i, L - 14, y, `${m(st.arr[i])}, ${m(st.arr[i + 1])}`, { size: 15, a: "end", bold: h, dim: !!act && !h }); g.box("p" + i, (S(a) + S(b)) / 2, y, Math.max(8, S(b) - S(a)), rh - 12, { t: "", c: j ? "g1" : h ? "g2" : "g0", fill: "solid", dim: !!act && !h, r: 3, layer: 1 }); });
      g.line("ax", L, bot + 8, R, bot + 8, { c: "soft", w: 1.5 }); const tk = [...new Set(nums)].sort((a, b) => a - b); let last = -99; tk.forEach((v) => { const x = S(v); if (x - last < 24) return; last = x; g.text("t" + v, x, bot + 22, m(v), { size: 14 }); }); }
    g.text("floor", 0, bot + 30, "");
  },
};
