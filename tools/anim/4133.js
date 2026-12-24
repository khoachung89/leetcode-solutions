const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4133, Longest Mirror Subsequence. A cut splits the array, each side marks every sum it can make with 1, 2 or 3 numbers, and marks that line up give the answer. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a knapsack visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, -5, 9, 2, 3, -4]] },
    even: { name: ["Dài chẵn", "Even length"], input: [[1, 2, 1, 2]] },
    none: { name: ["Không khớp", "No match"], input: [[1, 2, 3]] },
  },
  random() {
    return [Array.from({ length: 5 + Math.floor(Math.random() * 3) }, () => Math.floor(Math.random() * 13) - 6)];
  },
  code: [
    "def table(values):",
    ["    t[0][0] = {0}        # chưa chọn số nào", "    t[0][0] = {0}        # nothing picked yet"],
    "    for i, v in enumerate(values):",
    ["        # bỏ qua v, hoặc chọn thêm v", "        # skip v, or pick v as well"],
    "        t[i+1][m] = t[i][m] | {s + v for s in t[i][m-1]}",
    "pre, rev = table(nums), table(nums[::-1])",
    "best = 1",
    ["for b in range(1, n):             # cắt giữa hai số", "for b in range(1, n):             # cut between two numbers"],
    ["    m = largest m with pre[b][m] & rev[n-b][m]", "    m = largest m with pre[b][m] & rev[n-b][m]"],
    "    best = max(best, 2 * m)",
    ["for c in range(n):                # số c đứng giữa", "for c in range(n):                # number c in the middle"],
    ["    m = largest m with pre[c][m] & rev[n-1-c][m]", "    m = largest m with pre[c][m] & rev[n-1-c][m]"],
    "    best = max(best, 2 * m + 1)",
    "return best",
  ],

  record([nums]) {
    const n = nums.length, half = n >> 1, steps = [], es = (x) => (x === 1 ? "" : "s");
    // table[i][m]: every sum of m numbers among the first i, each with one way to pick them.
    const table = (order) => {
      const t = [Array.from({ length: half + 1 }, (_, m) => new Map(m ? [] : [[0, null]]))];
      order.forEach((at) => { const last = t[t.length - 1]; t.push(last.map((now, m) => { const next = new Map(now); if (m) for (const [s, way] of last[m - 1]) if (!next.has(s + nums[at])) next.set(s + nums[at], { at, way }); return next; })); });
      return t;
    };
    const order = nums.map((_, i) => i), pre = table(order), rev = table([...order].reverse()), way = (x) => { const out = []; for (; x; x = x.way) out.push(x.at); return out.sort((a, b) => a - b); };
    const match = (a, b) => { for (let m = half; m > 0; m--) for (const [s] of a[m]) if (b[m].has(s)) return { m, s, left: way(a[m].get(s)), right: way(b[m].get(s)) }; return { m: 0, left: [], right: [] }; };
    const dots = (t) => t.slice(1).map((x) => [...x.keys()]);
    let best = 1, pick = { left: [], right: [], mid: 0 };
    const cuts = [];
    for (let b = 1; b < n; b++) cuts.push({ b, ...match(pre[b], rev[n - b]) });
    for (let c = 0; c < n; c++) cuts.push({ c, ...match(pre[c], rev[n - 1 - c]) });
    for (const x of cuts) { const len = 2 * x.m + (x.c !== undefined ? 1 : 0); if (len > best) { best = len; pick = { left: x.left, right: x.right, mid: x.c }; } }
    if (n <= 10) {
      let slow = 1;
      for (let k = 1; k < 1 << n; k++) { const a = nums.filter((_, i) => k >> i & 1), h = a.length >> 1, sum = (x) => x.reduce((p, q) => p + q, 0); if (a.length > slow && sum(a.slice(0, h)) === sum(a.slice(a.length - h))) slow = a.length; }
      if (slow !== best) throw new Error("tables differ from trying every subsequence");
    }
    const answer = best, V = (list) => list.map((i) => nums[i]), plus = (list) => V(list).map((x, k) => k && x < 0 ? `− ${-x}` : k ? `+ ${x}` : `${x}`).join(" "), total = (list) => V(list).reduce((a, b) => a + b, 0);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });

    push(0, ["Hai nửa phải cùng tổng", "Both halves need the same sum"], ["Bỏ bớt vài số, giữ nguyên thứ tự. Dãy còn lại phải có tổng <b>nửa đầu bằng nửa sau</b>. Nếu dài lẻ thì số chính giữa không tính.", "Drop some numbers and keep the order. In what is left, the <b>first half and the second half</b> must have equal sums. With an odd length the middle number does not count."]);
    push(0, ["Giữ lại càng nhiều càng tốt", "Keep as many as possible"], pick.left.length ? [`Ở đây giữ được <b>${answer}</b> số: ${plus(pick.left)} = ${total(pick.left)} và ${plus(pick.right)} = ${total(pick.right)}${pick.mid !== undefined ? `, còn ${nums[pick.mid]} đứng giữa` : ""}.`, `Here we can keep <b>${answer}</b>: ${plus(pick.left)} = ${total(pick.left)} and ${plus(pick.right)} = ${total(pick.right)}${pick.mid !== undefined ? `, with ${nums[pick.mid]} in the middle` : ""}.`] : ["Ở đây không cặp nửa nào khớp nhau. Một số đứng một mình thì luôn hợp lệ, nên đáp án là <b>1</b>.", "No two halves match here. A single number is always fine, so the answer is <b>1</b>."], { pick });
    push(1, ["Thử mọi cách giữ, bỏ?", "Try every way to keep or drop?"], [`${n} số có ${2 ** n} cách, còn thử được. Với 50 số thì hơn <b>một triệu tỉ</b> cách. Không thể.`, `${n} number${es(n)} give ${2 ** n} ways, which is fine. With 50 numbers there are more than <b>a million billion</b>. Impossible.`]);
    push(2, ["Cắt mảng làm hai phần", "Cut the array in two"], ["Nửa đầu luôn nằm <b>trước</b> nửa sau, nên có một chỗ cắt ngăn đôi chúng. Khi đã chọn chỗ cắt, hai bên <b>không dính gì nhau</b>: mỗi bên chỉ cần biết mình tạo được những tổng nào.", "The first half is always <b>before</b> the second, so some cut separates them. Once the cut is fixed, the sides are <b>independent</b>: each only needs to know which sums it can make."], { cut: Math.max(0, half || 0) });
    for (let i = 1; i <= Math.min(3, n - 1); i++) push(2, i === 1 ? ["Đánh dấu các tổng tạo được", "Mark the sums we can make"] : [`Thêm số ${nums[i - 1]}`, `Add the number ${nums[i - 1]}`], i === 1 ? [`Mỗi hàng là số lượng số được chọn, mỗi chấm là một tổng. Mới có số ${nums[0]}: chọn 1 số thì được tổng <b>${nums[0]}</b>.`, `Each row is how many numbers we pick, each dot is a sum. With only ${nums[0]} so far, picking 1 gives the sum <b>${nums[0]}</b>.`] : [`Bỏ qua ${nums[i - 1]} thì các chấm cũ giữ nguyên. Chọn nó thì mỗi chấm <b>xuống một hàng</b> và dời ${nums[i - 1] < 0 ? `trái ${-nums[i - 1]}` : `phải ${nums[i - 1]}`}. Thêm một chấm ${nums[i - 1]} ở hàng đầu.`, `If we skip ${nums[i - 1]}, the old dots stay. If we pick it, each dot goes <b>one row down</b> and moves ${nums[i - 1] < 0 ? `left by ${-nums[i - 1]}` : `right by ${nums[i - 1]}`}. A dot at ${nums[i - 1]} joins the first row.`], { L: dots(pre[i]), upto: i, table: true, lines: i === 1 ? [0, 1, 2, 3, 4] : [2, 3, 4] });
    push(2, ["Bên phải cũng làm vậy", "The right side does the same"], ["Đi từ cuối mảng về, ta có các chấm của bên phải. Hai chấm <b>thẳng cột, cùng hàng</b> nghĩa là cùng số lượng và cùng tổng: khớp. Cùng tổng mà khác hàng thì không được.", "Walking back from the end gives the dots of the right side. Two dots <b>in the same column and row</b> have the same count and the same sum: a match. The same sum on different rows does not work."], n > 1 ? { L: dots(pre[half]), R: dots(rev[n - half]), b: half, table: true, lines: [5, 6] } : { lines: [5, 6] });

    let top = 1;
    if (n <= 12) for (const x of cuts) {
      const odd = x.c !== undefined, at = odd ? x.c : x.b, len = 2 * x.m + (odd ? 1 : 0), up = len > top, l = at, r = odd ? n - 1 - at : n - at;
      if (up) top = len;
      if (odd && (!l || !r)) continue;
      push(2, odd ? [`Số ${nums[at]} đứng giữa: dài ${len}`, `${nums[at]} in the middle: length ${len}`] : [`Cắt ${l} | ${r}: ${len ? `dài ${len}` : "không khớp"}`, `Cut ${l} | ${r}: ${len ? `length ${len}` : "no match"}`], x.m ? [`Khớp ở hàng <b>chọn ${x.m}</b>, tổng ${x.s}. ${odd ? `Hai bên ${x.m} số cộng số ở giữa: ${2 * x.m} + 1 = <b>${len}</b>.` : `Mỗi bên ${x.m} số: 2 × ${x.m} = <b>${len}</b>.`}${up ? " Dài nhất tới giờ." : ""}`, `A match on the row <b>pick ${x.m}</b>, sum ${x.s}. ${odd ? `${x.m} on each side plus the middle: ${2 * x.m} + 1 = <b>${len}</b>.` : `${x.m} on each side: 2 × ${x.m} = <b>${len}</b>.`}${up ? " The longest so far." : ""}`] : [`Không có hai chấm nào thẳng cột trên cùng một hàng.${odd ? " Chỉ còn số ở giữa: dài 1." : ""}`, `No two dots line up on the same row.${odd ? " Only the middle one remains: length 1." : ""}`], { L: dots(pre[at]), R: dots(rev[r]), b: odd ? undefined : at, c: x.c, m: x.m, s: x.s, sel: x, table: true, calc: [{ c: "g2", t: [`Dài nhất: <strong>${top}</strong>`, `Longest: <strong>${top}</strong>`] }], lines: odd ? [10, 11, 12] : [7, 8, 9] });
    }
    push(3, [`Dài nhất: ${answer}`, `Longest: ${answer}`], pick.left.length ? [`Giữ lại ${answer} số. Mỗi bên có tổng <b>${total(pick.left)}</b>.`, `Keep ${answer} numbers. Each side adds up to <b>${total(pick.left)}</b>.`] : ["Không cặp nửa nào khớp, nên chỉ giữ được <b>1</b> số.", "No halves match, so we keep only <b>1</b> number."], { pick, lines: [13] });
    push(3, ["Chi phí", "Cost"], ["Mỗi bảng có n tầng, mỗi tầng tối đa n/2 hàng và khoảng 1000 tổng. Thời gian và bộ nhớ <b>O(n²·S)</b>, với n = 50 là khoảng 1,3 triệu ô.", "Each table has n layers, with up to n/2 rows and about 1000 sums per layer. Time and memory are <b>O(n²·S)</b>, about 1.3 million cells for n = 50."], { pick });
    push(3, ["Điều nên nhớ", "What to remember"], ["Đáp án có hai phần nằm trước, sau nhau thì thử <b>từng chỗ cắt</b>. Mỗi bên lập sẵn bảng “chọn m số được những tổng nào”, rồi chỉ việc so hai bảng.", "When the answer has one part before another, try <b>every cut</b>. Let each side prepare “which sums can m numbers make”, then just compare the two tables."], { pick });
    const all = [0, ...cuts.flatMap((x) => { const at = x.c ?? x.b; return [...dots(pre[at]), ...dots(rev[x.c !== undefined ? n - 1 - at : n - at])].flat(); })];
    return { nums, n, half, answer, steps, lo: all.reduce((a, b) => Math.min(a, b)), hi: all.reduce((a, b) => Math.max(a, b)) };
  },

  draw(st, g, { nums, n, half, lo, hi }) {
    const { W } = g, side = W >= 640, c = Math.min(side ? 66 : 48, (W - 30) / n), y0 = 12 + c / 2, split = st.b ?? st.cut, gap = split ? 18 : 0, x0 = W / 2 - (n * c + gap) / 2, X = (i) => x0 + (i + .5) * c + (split && i >= split ? gap : 0);
    const sel = st.pick || st.sel, mid = st.pick ? st.pick.mid : st.c;
    nums.forEach((v, i) => {
      const l = sel?.left.includes(i), r = sel?.right.includes(i), m = mid === i, sideC = st.upto !== undefined ? (i < st.upto ? "g0" : "line") : split ? (i < split ? "g0" : "g1") : st.c !== undefined ? (i < st.c ? "g0" : "g1") : "line";
      g.box("n" + i, X(i), y0, c - 6, c - 6, { t: v, size: c * .42, c: m ? "g3" : l ? "g0" : r ? "g1" : sideC, fill: l || r || m ? "tint" : "pane", on: l || r || m, dim: st.pick && !l && !r && !m || st.upto !== undefined && i >= st.upto });
    });
    if (split) g.line("cut", X(split) - c / 2 - gap / 2, y0 - c / 2, X(split) - c / 2 - gap / 2, y0 + c / 2, { c: "red", w: 3, dash: true });
    const y1 = y0 + c / 2 + 34, rh = side ? 54 : 50, lab = side ? 90 : 58, wide = Math.min(W - lab - 16, 760), u = wide / Math.max(1, hi - lo), ax = (W - wide - lab) / 2 + lab, S = (s) => ax + (s - lo) * u, d = Math.max(6, Math.min(12, u * .8));
    if (st.table) for (let m = 1; m <= half; m++) {
      const y = y1 + (m - .5) * rh, win = st.m === m;
      g.text("lab" + m, ax - 12, y, [`chọn ${m}`, `pick ${m}`], { a: "end", size: 15, bold: win, c: win ? "g2" : "soft" });
      g.line("ax" + m, S(lo), y, S(hi), y, { c: "line", w: 1.5 });
      const L = st.L?.[m - 1] || [], R = st.R?.[m - 1] || [];
      for (const s of L) if (R.includes(s)) g.box(`hit${m}/${s}`, S(s), y, d + 6, 34, { layer: 0, c: "g2", fill: "tint", on: win && st.s === s, r: 5 });
      for (const s of L) g.box(`L${m}/${s}`, S(s), y - 9, d, d, { c: "g0", fill: "solid", r: d / 2 });
      for (const s of R) g.box(`R${m}/${s}`, S(s), y + 9, d, d, { c: "g1", fill: "solid", r: d / 2 });
    }
    const y2 = y1 + half * rh + 10;
    if (st.table) {
      g.text("lo", S(lo), y2, lo, { size: 14 }); g.text("hi", S(hi), y2, hi, { size: 14 });
      if (Math.min(S(0) - S(lo), S(hi) - S(0)) > 26) g.text("zero", S(0), y2, "0", { size: 14 });
      g.text("k1", W / 2 - 12, y2 + 24, ["trên: bên trái", "top: left side"], { a: "end", size: 14, c: "g0" });
      g.text("k2", W / 2 + 12, y2 + 24, ["dưới: bên phải", "bottom: right side"], { a: "start", size: 14, c: "g1" });
    }
    g.text("floor", 0, y2 + 26, "");
  },
};
