const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3574, Maximize Subarray GCD Score. Doubling can only double the gcd of a window, and only when every number with the fewest factors of two gets doubled. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a gcd window visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[25, 10, 20, 30, 5, 15], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 5, 7], 2] },
    same: { name: ["Thiếu một lần nhân", "One doubling short"], input: [[5, 5, 5], 1] },
  },
  random() {
    const n = 5 + Math.floor(Math.random() * 2), b = [1, 3, 5, 6][Math.floor(Math.random() * 4)];
    return [Array.from({ length: n }, () => (Math.random() < .75 ? b : 1) * (1 + Math.floor(Math.random() * 8))), 1 + Math.floor(Math.random() * 3)];
  },
  code: [
    ["twos[i] = nums[i] chia hết cho 2 mấy lần", "twos[i] = how often 2 divides nums[i]"],
    ["for l in 0..n-1:            # đầu trái", "for l in 0..n-1:            # left end"],
    ["    for r in l..n-1:        # đầu phải", "    for r in l..n-1:        # right end"],
    "        g = gcd(g, nums[r])",
    ["        low, cnt = twos nhỏ nhất, và có mấy số như vậy", "        low, cnt = smallest twos, and how many have it"],
    "        score = (r-l+1) * g * (2 if cnt <= k else 1)",
    "        best = max(best, score)",
  ],

  record([nums, k]) {
    const n = nums.length, steps = [], num = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, "."), numE = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ","), es = (x) => (x === 1 ? "" : "s"), gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; }, push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); };
    const twos = nums.map((x) => { let t = 0; while (x % 2 === 0) { x /= 2; t++; } return t; }), rows = []; let best = 0, bw = null, base = 0, gw = null; for (let l = 0; l < n; l++) { let g = 0, low = 99, cnt = 0; const row = []; for (let r = l; r < n; r++) { g = gcd(g, nums[r]); if (twos[r] < low) { low = twos[r]; cnt = 1; } else if (twos[r] === low) cnt++; const dbl = cnt <= k, score = (r - l + 1) * g * (dbl ? 2 : 1), e = { l, r, g, low, cnt, dbl, score, len: r - l + 1 }; row.push(e); if (score > best) { best = score; bw = e; } if (e.len * g > base) { base = e.len * g; gw = e; } } rows.push({ row, top: row.reduce((a, b) => (b.score > a.score ? b : a)), best, bw }); } const answer = best;
    if (n <= 7) { let m = 0; for (let s = 0; s < 1 << n; s++) { const a = nums.map((x, i) => (s >> i & 1 ? 2 * x : x)); if ([...Array(n).keys()].filter((i) => s >> i & 1).length > k) continue; for (let l = 0; l < n; l++) { let g = 0; for (let r = l; r < n; r++) { g = gcd(g, a[r]); m = Math.max(m, (r - l + 1) * g); } } } if (m !== answer) throw new Error("the doubling rule differs from trying every choice"); }
    const pic = n <= 8 && Math.max(...nums) < 1000, bad = gw.score !== answer, W2 = (e) => ({ win: [e.l, e.r], low: e.low, dbl: e.dbl }), seg = (e) => nums.slice(e.l, e.r + 1).join(", ");

    push(0, ["Độ dài nhân ước chung lớn nhất", "Length times gcd"], [pic ? `Điểm của một đoạn liền nhau là <b>độ dài × ước chung lớn nhất</b> (gcd). Ví dụ đoạn ${seg(gw)}: ${gw.len} × ${gw.g} = <b>${num(base)}</b>.` : "Điểm của một đoạn liền nhau là <b>độ dài × ước chung lớn nhất</b> (gcd).", pic ? `The score of a subarray is <b>length × greatest common divisor</b> (gcd). For instance ${seg(gw)}: ${gw.len} × ${gw.g} = <b>${numE(base)}</b>.` : "The score of a subarray is <b>length × greatest common divisor</b> (gcd)."], { win: [gw.l, gw.r] });
    push(0, ["Được nhân đôi vài số trước", "Double a few numbers first"], [`Trước đó được nhân đôi nhiều nhất <b>${num(k)}</b> số, mỗi số một lần. Điểm lớn nhất ở đây: <b>${num(answer)}</b>.`, `Beforehand we may double at most <b>${numE(k)}</b> number${es(k)}, each once. The largest score here: <b>${numE(answer)}</b>.`], { ...W2(bw), show: bw });
    push(1, ["Lấy đoạn tốt nhất rồi mới nhân đôi?", "Take the best subarray, then double?"], bad ? [`Đoạn tốt nhất khi chưa nhân được <b>${num(base)}</b>, thử nhân đôi cũng chỉ <b>${num(gw.score)}</b>. Đáp án là <b>${num(answer)}</b>, ở một đoạn khác.`, `The best subarray before doubling scores <b>${numE(base)}</b>, and doubling there gives just <b>${numE(gw.score)}</b>. The answer is <b>${numE(answer)}</b>, in another subarray.`] : ["Ở đây tình cờ đúng. Nhưng đoạn tốt nhất trước khi nhân có thể có <b>quá nhiều số</b> cần nhân đôi.", "It happens to work here. But the best subarray before doubling may have <b>too many numbers</b> that need doubling."], bad ? { ...W2(gw), show: gw, bad } : {});
    push(1, ["Thử mọi cách chọn số để nhân đôi?", "Try every choice of numbers to double?"], ["Với 1.500 số, chỉ riêng chọn 10 số đã có hơn <b>10<sup>25</sup></b> cách. Không thể.", "With 1,500 numbers, picking just 10 of them already has over <b>10<sup>25</sup></b> ways. Impossible."], {});
    push(2, ["Nhân đôi chỉ thêm một thừa số 2", "Doubling adds one factor of 2"], ["Đếm mỗi số chia hết cho 2 <b>mấy lần</b> (hàng “mũ 2”). Nhân đôi làm con số đó tăng 1, không đổi gì khác.", "Count how many times 2 divides each number (row “twos”). Doubling raises that count by 1 and changes nothing else."], { lines: [0] });
    push(2, ["Số ít thừa số 2 nhất quyết định", "The fewest twos decide"], ["gcd của một đoạn mang <b>mũ 2 nhỏ nhất</b> trong đoạn. Muốn gcd gấp đôi phải nhân đôi <b>tất cả</b> số có mũ nhỏ nhất đó. Mỗi số chỉ nhân một lần, nên gcd tăng nhiều nhất <b>gấp đôi</b>.", "The gcd of a subarray carries its <b>smallest count of twos</b>. To double the gcd we must double <b>all</b> numbers with that smallest count. Each number is doubled once, so the gcd can only <b>double</b>."], { ...W2(bw), lines: [4, 5] });
    if (pic) rows.forEach((o, l) => { const e = o.top, f = `${e.len} × ${e.g}${e.dbl ? " × 2" : ""}`; push(2, [`Đoạn bắt đầu ở vị trí ${l}`, `Subarrays starting at position ${l}`], [`Kéo dần sang phải, cập nhật gcd và đếm số có mũ nhỏ nhất. Tốt nhất: đoạn ${seg(e)}, ${e.dbl ? `chỉ ${e.cnt} số cần nhân đôi` : `cần nhân đôi ${e.cnt} số, quá ${k}`}: ${f} = <b>${num(e.score)}</b>.`, `Extend to the right, updating the gcd and the count of numbers with the fewest twos. Best: ${seg(e)}, ${e.dbl ? `only ${e.cnt} to double` : `${e.cnt} would need doubling, more than ${k}`}: ${f} = <b>${numE(e.score)}</b>.`], { ...W2(e), row: o.row, l, top: e.r, best: o.best, lines: [1, 2, 3, 4, 5, 6] }); }); else push(2, ["Thử mọi đoạn", "Try every subarray"], [`Với mỗi đầu trái, kéo đầu phải dần sang phải.`, `For each left end, move the right end step by step.`], { lines: [1, 2, 3, 4, 5, 6] });
    const end = { ...W2(bw), show: bw, final: true }; push(3, ["Đáp án", "Answer"], pic ? [`Đoạn <b>${seg(bw)}</b>${bw.dbl ? `, nhân đôi ${bw.cnt} số có mũ 2 nhỏ nhất` : ""}: ${bw.len} × ${bw.dbl ? 2 * bw.g : bw.g} = <b>${num(answer)}</b>.`, `Subarray <b>${seg(bw)}</b>${bw.dbl ? `, doubling the ${bw.cnt} with the fewest twos` : ""}: ${bw.len} × ${bw.dbl ? 2 * bw.g : bw.g} = <b>${numE(answer)}</b>.`] : [`Điểm lớn nhất: <b>${num(answer)}</b>.`, `The largest score: <b>${numE(answer)}</b>.`], { ...end, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Duyệt mọi đoạn, mỗi lần kéo dài tính một phép gcd: <b>O(n² log V)</b>, với n = 1.500 là hơn một triệu đoạn.", "Visit every subarray, one gcd per extension: <b>O(n² log V)</b>, just over a million subarrays for n = 1,500."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hỏi <b>một thao tác thật sự đổi được gì</b>. Nhân đôi chỉ chạm vào thừa số 2, nên khỏi phải thử cách chọn.", "Ask <b>what an operation can really change</b>. Doubling touches just the factors of 2, so there is no choice left to try."], end);
    return { nums, k, twos, n, pic, answer, steps };
  },

  draw(st, g, { nums, k, twos, n, pic }) {
    const { W } = g, side = W >= 640; if (!pic) { g.text("big", W / 2, 60, [`${n} số`, `${n} numbers`], { size: 16, c: "soft" }); g.text("floor", 0, 120, ""); return; }
    const lab = { a: "end", size: side ? 14 : 12.5, c: "soft" }, a = Math.min(66, (W - 66) / n), b = Math.min(52, a - 5), x0 = (W - n * a) / 2 + 27, X = (i) => x0 + (i + .5) * a, L = x0 - 6, y0 = 22, y1 = 58, y2 = 100, y3 = 158, dy = 34, F = 306, [l, r] = st.win || [0, -1], In = (i) => i >= l && i <= r;
    g.text("ln", L, y1, ["số", "nums"], lab); g.text("lt", L, y2, ["mũ 2", "twos"], lab);
    if (st.win) g.box("win", (X(l) + X(r)) / 2, (y1 + y2) / 2, (r - l) * a + b + 8, y2 - y1 + 48, { r: 11, dash: true, c: st.bad ? "red" : "g0", fill: "none", layer: 0 });
    for (let i = 0; i < n; i++) { const m = In(i) && st.low !== undefined && twos[i] === st.low, two = m && st.dbl; g.box("n" + i, X(i), y1, b, 34, { t: nums[i], size: Math.min(17, (b - 6) * 1.65 / String(nums[i]).length), bold: true, r: 8, c: m ? "g1" : In(i) ? "g0" : "ink", fill: m || In(i) ? "tint" : "pane", dim: st.win && !In(i) ? .5 : 0, layer: 1 }); g.box("t" + i, X(i), y2, Math.min(b, 34), 24, { t: twos[i], size: 14, bold: m, r: 12, c: m ? "g1" : "soft", fill: m ? "solid" : "pane", dim: st.win && !In(i) ? .5 : 0, layer: 1 }); g.text("x" + i, X(i), y0, two ? "×2" : "", { size: 15, bold: true, c: "g1" }); }
    if (st.row) {
      [["gcd", "gcd"], ["cần ×2", "to ×2"], ["điểm", "score"]].forEach((t, j) => g.text("h" + j, L, y3 + j * dy, t, lab));
      st.row.forEach((e) => { const top = e.r === st.top, v = [e.g, e.cnt, e.score]; v.forEach((t, j) => g.box(`c${j}_${e.r}`, X(e.r), y3 + j * dy, b, 26, { t, size: Math.min(15, (b - 6) * 1.65 / String(t).length), bold: j === 2 || top, r: 6, c: j === 2 ? (top ? "g2" : "ink") : j === 1 ? (e.dbl ? "g2" : "red") : "soft", fill: j === 2 && top ? "solid" : j === 1 ? "tint" : "pane" })); });
      g.text("k", W / 2, y3 + 3 * dy + 2, [`xanh: từ ${k} trở xuống, gcd được gấp đôi · đỏ: quá ${k}`, `green: at most ${k}, the gcd doubles · red: over ${k}`], { size: side ? 14 : 12, c: "soft" });
      g.text("b", W / 2, y3 + 3 * dy + 28, [`lớn nhất tới giờ: ${st.best}`, `best so far: ${st.best}`], { size: 15, bold: true, c: "g2" });
    }
    if (st.show) { const e = st.show, T = [e.len, e.dbl ? 2 * e.g : e.g, e.score], cap = [["độ dài", "length"], ["gcd", "gcd"], ["điểm", "score"]]; T.forEach((t, j) => { const x = W / 2 + (j - 1) * 96; g.box("f" + j, x, y3 + 40, 64, 40, { t, size: 19, bold: true, r: 10, c: j === 2 ? (st.bad ? "red" : "g2") : "ink", fill: j === 2 ? "solid" : "pane" }); g.text("fc" + j, x, y3 + 76, cap[j], { size: 13.5, c: "soft" }); if (j) g.text("fo" + j, x - 48, y3 + 40, j === 1 ? "×" : "=", { size: 19, bold: true, c: "soft" }); }); }
    g.text("floor", 0, F, "");
  },
};
