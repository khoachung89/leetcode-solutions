const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1521, Find a Value of a Mysterious Function Closest to Target. For each right end, the few different AND values are kept and compared with the target. Viewers play, pause, step or scrub, switch language, change speed and try random lists. It reads like a bitwise AND of subarrays visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[31, 31, 13, 25, 23, 29], 10] },
    lc: { name: ["Năm số", "Five numbers"], input: [[9, 12, 3, 7, 15], 5] },
    zero: { name: ["Đích bằng 0", "Target 0"], input: [[1, 2, 4, 8, 16], 0] },
  },
  random() { return [Array.from({ length: 6 }, () => (1 + Math.floor(Math.random() * 31)) | (Math.random() < 0.6 ? 20 : 9)), Math.floor(Math.random() * 28)]; },
  code: [
    ["best = vô cùng", "best = infinity"],
    ["ends = {}        # AND của các đoạn kết thúc ở đây", "ends = {}        # ANDs of ranges ending here"],
    "for x in arr:",
    ["    ends = {v & x for v in ends} + {x}", "    ends = {v & x for v in ends} + {x}"],
    ["    for v in ends:     # chỉ vài giá trị", "    for v in ends:     # only a few values"],
    "        best = min(best, abs(v - target))",
    "return best",
  ],

  record([arr, target]) {
    const n = arr.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), B = Math.max(...arr, 1).toString(2).length, small = n <= 7 && B <= 6; let ends = [], best = Infinity, bw = null; const tr = [];
    arr.forEach((x, i) => { const m = new Map([[x, i]]); for (const [v, at] of ends) m.set(v & x, at); ends = [...m].map(([v]) => { let j = i, a = x; let lo = i; while (j >= 0) { a &= arr[j]; if (a === v) lo = j; if (a < v && a !== v) break; j--; if (i - j > 64) break; } return [v, lo]; }).sort((p, q) => q[0] - p[0]); const old = best, before = ends; for (const [v, lo] of before) if (Math.abs(v - target) < best) { best = Math.abs(v - target); bw = [lo, i, v]; } if (small) tr.push({ i, x, ends: ends.map((e) => e.slice()), old, best, bw }); });
    if (n <= 300) { let z = Infinity; for (let i = 0; i < n; i++) { let a = arr[i]; for (let j = i; j < n; j++) { a &= arr[j]; z = Math.min(z, Math.abs(a - target)); } } if (z !== best) throw new Error(`checking every range gives ${z}, not ${best}`); }
    const nv = (x) => `${x} ${x === 1 ? "value" : "values"}`;

    push(0, ["AND của một đoạn, gần đích nhất", "The AND of a range, nearest the target"], [`Chọn một đoạn liền nhau rồi lấy <b>AND</b> của mọi số trong đoạn. Làm sao để kết quả <b>gần ${target} nhất</b>?`, `Choose a contiguous range and take the <b>AND</b> of all its numbers. How <b>close to ${target}</b> can the result get?`], {});
    push(1, ["Thử mọi đoạn?", "Try every range?"], ["100 000 số có gần <b>năm tỉ đoạn</b>. Quá nhiều, dù tính mỗi đoạn chỉ một phép AND.", "100,000 numbers have almost <b>five billion ranges</b>. Too many, even at one AND each."], {});
    push(2, ["Kéo dài thì chỉ mất bit", "Longer ranges only lose bits"], ["Giữ đầu phải, kéo đầu trái ra xa: bit 1 có thể <b>tắt đi</b>, không bao giờ bật lại. Vậy chỉ có <b>vài giá trị khác nhau</b> cho mỗi đầu phải.", "Fix the right end and move the left end away: a 1 bit may <b>switch off</b> but never back on. So each right end has only <b>a few different values</b>."], { lines: [0, 1] });
    if (small) tr.forEach((r) => { const { i, x, ends: e, old, best: b, bw: w } = r, up = b < old; push(2, [`Đầu phải ở số ${x}`, `Right end at ${x}`], [`${i ? `Có ${i + 1} đoạn kết thúc ở đây` : "Chỉ có một đoạn"}${i ? ` nhưng chỉ <b>${e.length} giá trị</b> khác nhau` : ""}. ${up ? `Gần nhất là <b>${w[2]}</b>, cách ${target} đúng ${b}.` : `Không giá trị nào gần hơn ${b}.`}`, `${i ? `${i + 1} ranges end here but give only <b>${nv(e.length)}</b>` : "Only one range"}. ${up ? `The nearest is <b>${w[2]}</b>, ${b} away from ${target}.` : `None is nearer than ${b}.`}`], { r, up, lines: [2, 3, 4, 5] }); });
    else push(2, ["Mang theo tập giá trị", "Carry the set of values"], ["Tới số mới x: AND từng giá trị cũ với x, thêm chính x, rồi so với đích.", "At each new x: AND every old value with x, add x itself, and compare with the target."], { lines: [2, 3, 4, 5] });
    const E = { win: bw };
    push(3, [`Kết quả: ${best}`, `Result: ${best}`], small ? [`Đoạn ${arr.slice(bw[0], bw[1] + 1).join(", ")} có AND là ${bw[2]}, cách ${target} đúng <b>${best}</b>.`, `The range ${arr.slice(bw[0], bw[1] + 1).join(", ")} has AND ${bw[2]}, <b>${best}</b> away from ${target}.`] : [`Khoảng cách nhỏ nhất là <b>${best}</b>.`, `The smallest distance is <b>${best}</b>.`], { ...E, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi đầu phải có nhiều nhất <b>khoảng 21 giá trị</b> với số tới một triệu: tổng là <b>n × số bit</b>.", "Each right end has at most <b>about 21 values</b> for numbers up to a million: <b>n × bits</b> in all."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["AND (hay OR) khi kéo dài đoạn chỉ đổi <b>một chiều</b>, nên mỗi đầu phải có rất ít giá trị. <b>Mang theo cả tập</b> là đủ.", "As a range grows, AND (or OR) changes <b>one way only</b>, so each right end has very few values. <b>Carry the whole set</b> along."], E);
    return { answer: best, steps, arr, target, n, B, small };
  },

  draw(st, g, { arr, target, n, B, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`${n} số`, `${n} ${n === 1 ? "number" : "numbers"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(56, (W - 10) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, r = st.r, w = st.win; arr.forEach((v, i) => { const cur = r?.i === i, inw = w && i >= w[0] && i <= w[1]; g.box("a" + i, X(i), 26, u - 6, 36, { t: String(v), size: 18, bold: true, c: cur ? "g1" : inw ? "g2" : "soft", fill: cur || inw ? "tint" : "pane", on: cur, dim: r && i > r.i, r: 6 }); }); g.text("tg", W / 2, 62, [`đích: ${target}`, `target: ${target}`], { size: 15, bold: true, c: "g3" });
    const rows = r ? r.ends : w ? [[w[2], w[0]]] : [], b = side ? 30 : Math.min(26, 130 / B), x0 = W / 2 - (side ? 190 : 155); if (rows.length) { const L = x0 + (side ? 120 : 78); g.text("h1", x0, 92, ["đoạn", "range"], { size: 14, a: "start" }); g.text("h2", L + (B * b) / 2, 92, "AND", { size: 14 }); g.text("h3", L + B * b + 24, 92, ["số", "value"], { size: 14 }); g.text("h4", L + B * b + (side ? 78 : 70), 92, ["cách đích", "off by"], { size: 14 });
      rows.forEach(([v, lo], q) => { const y = 120 + q * 32, hi = r ? r.i : w[1], bst = r ? st.up && r.bw[2] === v : true; g.text("s" + q, x0, y, lo === hi ? [`số ${hi + 1}`, `no. ${hi + 1}`] : [`số ${lo + 1}–${hi + 1}`, `no. ${lo + 1}–${hi + 1}`], { size: 14, a: "start" }); const p = q ? rows[q - 1][0] : (r ? arr[r.i] : v); for (let j = 0; j < B; j++) { const on = (v >> (B - 1 - j)) & 1, lost = !on && ((p >> (B - 1 - j)) & 1); g.box(`b${q}-${j}`, L + (j + 0.5) * b, y, b - 4, 26, { t: String(on), size: 15, bold: !!on, c: lost ? "red" : on ? "g0" : "soft", fill: on || lost ? "tint" : "pane", r: 4 }); } g.text("v" + q, L + B * b + 24, y, String(v), { size: 17, bold: true, c: "ink" }); g.box("d" + q, L + B * b + (side ? 78 : 70), y, 40, 26, { t: String(Math.abs(v - target)), size: 16, bold: bst, c: bst ? "g2" : "soft", fill: bst ? "tint" : "pane", on: bst, r: 5 }); }); }
    if (r) g.text("best", W / 2, 282, [`gần nhất tới giờ: ${r.best}`, `nearest so far: ${r.best}`], { size: 15, bold: true, c: "g2" }); g.text("floor", 0, 296, "");
  },
};
