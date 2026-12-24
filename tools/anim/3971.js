const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3971, Maximum Total Value. Every index is a falling ladder of gains and we want the m largest rungs overall; counting the rungs above a line takes one division per ladder, so binary search finds the line and arithmetic sums do the rest. Viewers play, pause, step or scrub, switch language, change speed and try random ladders. It reads like a binary search on the answer visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[9, 8, 6, 7], [2, 3, 1, 4], 7] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[6, 5, 4], [2, 1, 1], 4] },
    all: { name: ["Lấy hết cũng chưa đủ m", "Fewer gains than m"], input: [[4, 3], [5, 4], 5] },
  },
  random() {
    const n = 3 + Math.floor(Math.random() * 2);
    return [Array.from({ length: n }, () => 3 + Math.floor(Math.random() * 7)), Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 4)), 3 + Math.floor(Math.random() * 7)];
  },
  code: [
    ["def count(t):                    # bao nhiêu lần chọn được >= t", "def count(t):                    # how many gains are >= t"],
    "    return sum((v - t) // d + 1 for v, d if v >= t)",
    "if count(1) <= m: return sum of all positive gains",
    ["lo, hi = 1, max(value)           # tìm mức T lớn nhất còn đủ m", "lo, hi = 1, max(value)           # largest T with at least m"],
    "while lo < hi:",
    "    mid = (lo + hi + 1) // 2",
    "    if count(mid) >= m: lo = mid",
    "    else: hi = mid - 1",
    ["s, c = tổng và số lần chọn > T   # tổng cấp số cộng", "s, c = sum and count of gains > T   # arithmetic sums"],
    "return (s + (m - c) * T) % MOD",
  ],

  record([value, decay, m]) {
    const n = value.length, steps = [], es = (x) => (x === 1 ? "" : "s"), MOD = 1000000007n, one = (i, t) => value[i] >= t ? Math.floor((value[i] - t) / decay[i]) + 1 : 0, count = (t) => value.reduce((s, _, i) => s + one(i, t), 0), sumAt = (t) => value.reduce((s, v, i) => { const c = BigInt(one(i, t)); return s + c * BigInt(v) - BigInt(decay[i]) * c * (c - 1n) / 2n; }, 0n), every = count(1), log = [];
    let T = 1, total, over = 0; if (every <= m) total = sumAt(1); else { let lo = 1, hi = Math.max(...value); while (lo < hi) { const mid = Math.floor((lo + hi + 1) / 2), c = count(mid); log.push({ lo, hi, mid, c, ok: c >= m }); if (c >= m) lo = mid; else hi = mid - 1; } T = lo; over = count(T + 1); total = sumAt(T + 1) + BigInt(m - over) * BigInt(T); }
    const answer = Number(total % MOD), small = every <= 120 && Math.max(...value) <= 40 && n <= 8, rungs = small ? value.map((v, i) => Array.from({ length: one(i, 1) }, (_, k) => v - k * decay[i])) : [], flat = rungs.flatMap((r, i) => r.map((v, k) => ({ v, i, k }))).sort((a, b) => b.v - a.v || a.i - b.i), take = flat.slice(0, m), key = (e) => `${e.i}-${e.k}`, picked = take.map(key);
    if (small && take.reduce((s, e) => s + e.v, 0) !== Number(total)) throw new Error("the threshold differs from sorting every gain");
    const big = value.indexOf(Math.max(...value)), stub = small ? rungs[big].slice(0, m) : [], ss = stub.reduce((s, x) => s + x, 0), push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); }, chip = [{ c: "g2", t: [`Tổng: <strong>${total}</strong>`, `Total: <strong>${total}</strong>`] }], used = take.length, i0 = 0, rg = (a, b, l) => a === b ? [`chỉ còn ${a}`, `only ${a} remains`][l] : [`tìm trong ${a} đến ${b}`, `search ${a} to ${b}`][l];

    push(0, ["Chọn hoài một chỗ thì càng ít điểm", "The same pick keeps paying less"], [`Mỗi cột là một chỉ số: lần chọn đầu được số trên cùng, mỗi lần sau <b>giảm đi một nấc cố định</b>. Được chọn tối đa <b>${m}</b> lần, chỗ nào cũng được.`, `Each column is an index: the first pick pays the top number, and each later one <b>drops by a fixed step</b>. We may pick at most <b>${m}</b> time${es(m)}, anywhere.`], {});
    push(0, [`Tổng lớn nhất: ${total}`, `Largest total: ${total}`], small ? [`${take.map((e) => e.v).join(" + ")} = <b>${total}</b>.${used < m ? ` Chỉ có ${used} lần chọn cho điểm dương nên dừng ở đó.` : ""}`, `${take.map((e) => e.v).join(" + ")} = <b>${total}</b>.${used < m ? ` Only ${used} pick${es(used)} pay anything, so stop there.` : ""}`] : [`Tổng là <b>${total}</b>.`, `The total is <b>${total}</b>.`], { on: picked });
    push(1, ["Cứ chọn chỗ có số lớn nhất?", "Stay with the largest value?"], ss < Number(total) ? [`Bám mãi cột ${value[big]} thì chỉ được <b>${ss}</b>, trong khi có thể được <b>${total}</b>: sau vài lần, nó thua các cột khác.`, `Sticking with the column of ${value[big]} gives only <b>${ss}</b> when <b>${total}</b> is possible: after a few picks it falls behind the others.`] : [`Ở đây bám mãi cột ${value[big]} tình cờ đã là tốt nhất. Nhưng nói chung sau vài lần chọn nó sẽ thua các cột khác.`, `Here sticking with the column of ${value[big]} happens to be best. But in general it falls behind the others after a few picks.`], { on: stub.map((_, k) => `${big}-${k}`), bad: ss < Number(total) });
    push(1, ["Mỗi lần chọn số lớn nhất còn lại?", "Take the largest left, one by one?"], ["Đúng, nhưng m có thể tới <b>1 tỉ</b> lần. Dùng hàng đợi ưu tiên cũng quá chậm.", "This is correct, but m can be <b>1 billion</b>. Even with a priority queue it is too slow."], {});
    push(2, [`Lấy ${m} số lớn nhất trong mọi cột`, `Take the ${m} largest across all columns`], ["Trong một cột, số sau luôn nhỏ hơn số trước. Vì vậy cứ chọn các số lớn nhất trong <b>tất cả các cột</b> là luôn hợp lệ: không bao giờ phải nhảy qua số nào.", "Within a column, later numbers are always smaller. So choosing the largest numbers across <b>all columns</b> is always allowed: we never have to skip one."], { on: picked });
    const t0 = log.length ? log[0].mid : 1, c0 = one(i0, t0);
    push(2, ["Đếm thật nhanh trên một mức", "Count above a line fast"], [`Có bao nhiêu số từ ${t0} trở lên? Mỗi cột chỉ cần <b>một phép chia</b>. Ví dụ cột ${value[i0]}, giảm ${decay[i0]}: ${c0 ? `(${value[i0]} − ${t0}) chia ${decay[i0]} rồi cộng 1 = <b>${c0}</b>` : "chưa tới mức nên <b>0</b>"}. Khỏi phải đi từng nấc.`, `How many numbers are ${t0} or more? Each column needs just <b>one division</b>. For the column of ${value[i0]} with step ${decay[i0]}: ${c0 ? `(${value[i0]} − ${t0}) divided by ${decay[i0]}, plus 1 = <b>${c0}</b>` : "it does not reach the line, so <b>0</b>"}. No walking rung by rung.`], { line: t0, cnt: value.map((_, i) => one(i, t0)), lines: [0, 1] });
    if (every <= m) push(2, ["Lấy hết", "Take everything"], [`Cả thảy chỉ có <b>${every}</b> số dương, không quá m = ${m}. Lấy hết, và không chọn thêm vì số sau không còn dương.`, `There are only <b>${every}</b> positive numbers, no more than m = ${m}. Take them all, and stop, since later ones are not positive.`], { on: picked, line: 1, cnt: value.map((_, i) => one(i, 1)), calc: chip, lines: [2] });
    else {
      for (const e of log.slice(0, 32)) push(2, [`Mức ${e.mid}: có ${e.c} số`, `Line ${e.mid}: ${e.c} number${es(e.c)}`], e.ok ? [`Có <b>${e.c}</b> số từ ${e.mid} trở lên, đủ ${m}. ${e.mid === e.hi ? "Không còn mức cao hơn để thử" : "Mức có thể còn <b>cao hơn</b>"}: ${rg(e.mid, e.hi, 0)}.`, `<b>${e.c}</b> number${es(e.c)} at ${e.mid} or more, enough for ${m}. ${e.mid === e.hi ? "No higher line is left to try" : "The line may go <b>higher</b>"}: ${rg(e.mid, e.hi, 1)}.`] : [`Chỉ có <b>${e.c}</b> số từ ${e.mid} trở lên, chưa đủ ${m}. Phải <b>hạ mức</b>: ${rg(e.lo, e.mid - 1, 0)}.`, `Only <b>${e.c}</b> number${es(e.c)} at ${e.mid} or more, short of ${m}. The line must go <b>lower</b>: ${rg(e.lo, e.mid - 1, 1)}.`], { line: e.mid, range: [e.lo, e.hi], cnt: value.map((_, i) => one(i, e.mid)), lines: [3, 4, 5, e.ok ? 6 : 7] });
      push(2, [`Mức cần tìm: T = ${T}`, `The line we need: T = ${T}`], [`T lớn nhất mà vẫn có ít nhất ${m} số là <b>${T}</b>. Lấy hết <b>${over}</b> số lớn hơn ${T}: mỗi cột là một dãy cách đều nên cộng bằng công thức, được ${total - BigInt(m - over) * BigInt(T)}.`, `The largest T that still has at least ${m} numbers is <b>${T}</b>. Take all <b>${over}</b> number${es(over)} above ${T}: each column is evenly spaced, so a formula adds them up to ${total - BigInt(m - over) * BigInt(T)}.`], { line: T + 1, on: small ? flat.filter((e) => e.v > T).map(key) : [], cnt: value.map((_, i) => one(i, T + 1)), lines: [8] });
      push(2, [`Lấp ${m - over} lần còn lại bằng ${T}`, `Fill the last ${m - over} with ${T}`], [`Còn ${m - over} lần chọn, lấy các số đúng bằng ${T}: thêm ${m - over} × ${T}. Tổng <b>${total}</b>. Có dư số ${T} cũng không sao, chỉ lấy vừa đủ.`, `${m - over} pick${es(m - over)} left, so take numbers equal to ${T}: add ${m - over} × ${T}. Total <b>${total}</b>. Extra copies of ${T} do no harm; take only what is needed.`], { line: T, on: picked, last: small ? take.filter((e) => e.v === T).map(key) : [], calc: chip, lines: [9] });
    }
    push(3, [`Tổng lớn nhất: ${total}`, `Largest total: ${total}`], [`Đáp án là <b>${answer}</b>${BigInt(answer) === total ? "" : ", tức phần dư khi chia cho 10⁹ + 7"}.`, `The answer is <b>${answer}</b>${BigInt(answer) === total ? "" : ", the remainder by 10⁹ + 7"}.`], { on: picked, calc: chip, lines: [every <= m ? 2 : 9] });
    push(3, ["Chi phí", "Cost"], ["Tìm nhị phân khoảng 30 lần, mỗi lần quét mọi cột một lượt: <b>O(n log V)</b>. Bộ nhớ O(1). m lớn cỡ nào cũng không ảnh hưởng.", "Binary search takes about 30 rounds, each one pass over the columns: <b>O(n log V)</b>. Memory is O(1). The size of m does not matter."], { on: picked });
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần “m số lớn nhất” trong một đống quá lớn để liệt kê? Hãy <b>tìm mức</b> bằng nhị phân, miễn là đếm được nhanh có bao nhiêu số vượt mức.", "Need “the m largest” from a pile too big to list? <b>Search for the line</b> by binary search, as long as counting what lies above it is fast."], { on: picked });
    return { value, decay, n, m, rungs, top: Math.max(...value), answer, steps, small };
  },

  draw(st, g, { value, decay, n, m, rungs, top, small }) {
    const { W } = g, side = W >= 640; if (!small) { g.text("cap", W / 2, 60, ["số quá lớn để vẽ", "too large to draw"], { size: 15, c: "soft" }); g.text("floor", 0, 120, ""); return; }
    const lab = 46, a = Math.min(side ? 100 : 68, (W - lab - 12) / n), x0 = W / 2 - (lab + n * a) / 2 + lab, X = (i) => x0 + (i + .5) * a, u = Math.min(24, 222 / top), y0 = 36, Y = (v) => y0 + (top - v + .5) * u, bot = y0 + top * u, on = new Set(st.on || []), last = new Set(st.last || []);
    value.forEach((v, i) => { g.text("d" + i, X(i), 12, [`giảm ${decay[i]}`, `step ${decay[i]}`], { size: 13, c: "soft" }); g.line("rail" + i, X(i), Y(v), X(i), bot, { c: "line", w: 2, layer: 0 }); });
    if (st.range) { g.box("range", x0 - 10, (Y(st.range[0]) + Y(st.range[1])) / 2, 12, Y(st.range[0]) - Y(st.range[1]) + u - 2, { c: "g3", fill: "tint", r: 5, layer: 0 }); }
    if (st.line) { const y = Y(st.line) + u / 2; g.box("above", x0 + n * a / 2, (y0 - 6 + y) / 2, n * a, y - y0 + 6, { c: "g1", fill: "tint", r: 7, layer: 0, dim: .5 }); g.line("line", x0 - 4, y, x0 + n * a, y, { c: "g1", w: 3, layer: 1 }); g.text("lt", x0 - 20, y, `≥ ${st.line}`, { a: "end", size: 13, bold: true, c: "g1" }); }
    rungs.forEach((r, i) => r.forEach((v, k) => { const key = `${i}-${k}`, pick = on.has(key), hit = st.line && !st.on && v >= st.line; g.box("r" + key, X(i), Y(v), Math.min(46, a - 14), Math.min(20, u - 2), { t: v, size: Math.min(14, u * .66), bold: true, r: 5, c: st.bad && pick ? "red" : last.has(key) ? "g1" : pick ? "g2" : hit ? "g1" : "g0", fill: pick ? "solid" : hit ? "tint" : "pane", dim: st.on && !pick && .5, layer: 2 }); }));
    if (st.cnt) { value.forEach((_, i) => g.box("c" + i, X(i), bot + 18, 32, 22, { t: st.cnt[i], size: 14, bold: true, r: 6, c: "g3", fill: "tint" })); g.text("cs", x0 - 10, bot + 18, ["đếm", "count"], { a: "end", size: 13, c: "g3" }); }
    g.text("cap", W / 2, bot + 44, st.cnt ? st.range ? ["cột tím bên trái: khoảng đang tìm", "purple bar at left: range being searched"] : ["dưới mỗi cột: có mấy số trên mức", "under each column: numbers above the line"] : [`được chọn tối đa ${m} lần`, `at most ${m} picks`], { size: side ? 14 : 13, c: "soft" });
    g.text("floor", 0, bot + 48, "");
  },
};
