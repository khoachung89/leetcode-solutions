const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1590, Make Sum Divisible by P. The removed part must have the same remainder as the whole sum. Written with running sums, at each place you only ask whether one certain remainder was seen before, and how recently. Viewers play, pause, step or scrub, switch language, change speed and try random arrays and p.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 7, 1, 6, 3, 8], 10] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1, 4, 2], 6] },
    ex1: { name: ["Phải bỏ cả mảng", "Only the whole array works"], input: [[1, 2, 3], 7] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(1, 9)), r(2, 12)];
  },
  code: [
    ["cần = tổng mod p,     nếu cần = 0: trả về 0", "need = sum mod p,     if need = 0: return 0"],
    ["cuối = {0: −1},     dồn = 0,     ngắn nhất = n", "last = {0: −1},     running = 0,     shortest = n"],
    ["với mỗi vị trí i:", "for each position i:"],
    ["    dồn = (dồn + số[i]) mod p", "    running = (running + nums[i]) mod p"],
    ["    tìm = (dồn − cần) mod p", "    want = (running − need) mod p"],
    ["    tìm có trong cuối →     ngắn nhất = min(ngắn nhất, i − cuối[tìm])", "    want is in last →     shortest = min(shortest, i − last[want])"],
    ["    cuối[dồn] = i", "    last[running] = i"],
    ["trả về ngắn nhất,     hoặc −1 nếu vẫn bằng n", "return shortest,     or −1 if it is still n"],
  ],

  record([A, p]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sum = A.reduce((a, b) => a + b, 0), need = sum % p, L = new Map([[0, -1]]), F = [0], T = []; let run = 0, best = n, bs = null; if (need) A.forEach((x, i) => { run = (run + x) % p; const want = (((run - need) % p) + p) % p, j = L.has(want) ? L.get(want) : null, hit = j !== null, up = hit && i - j < best; if (up) { best = i - j; bs = [j + 1, i]; } L.set(run, i); F.push(run); if (n <= 9) T.push({ i, x, run, want, j, hit, up, best }); }); else A.forEach((x) => { run = (run + x) % p; F.push(run); }); const answer = need === 0 ? 0 : best < n ? best : -1, av = String(answer).replace("-", "−"), sm = n <= 9 && Math.max(...A) <= 99 && p <= 99, one = A.some((x) => x % p === need);
    push(0, [`Bỏ đoạn ngắn nhất để chia hết cho ${num(p)}`, `Remove the least to divide by ${numE(p)}`], [`Bỏ đi <b>một đoạn liền</b>, ngắn nhất có thể, để tổng phần còn lại chia hết cho <b>${num(p)}</b>. Không được bỏ cả mảng.`, `Remove <b>one consecutive stretch</b>, as short as possible, so the rest sums to a multiple of <b>${numE(p)}</b>. You may not remove everything.`], { k: 0 });
    push(0, answer < 0 ? ["Không thể: −1", "Impossible: −1"] : answer === 0 ? ["Không cần bỏ gì", "Nothing to remove"] : [`Bỏ ${num(answer)} số`, `Remove ${numE(answer)} number${es(answer)}`], answer < 0 ? ["Chỉ còn cách bỏ cả mảng, mà vậy là không được.", "Only removing everything would work, which is not allowed."] : answer === 0 ? [`Tổng ${num(sum)} đã chia hết.`, `The sum ${numE(sum)} already divides.`] : n <= 9 ? [`Bỏ ${A.slice(bs[0], bs[1] + 1).join(", ")}, còn ${num(sum - A.slice(bs[0], bs[1] + 1).reduce((a, b) => a + b, 0))}.`, `Remove ${A.slice(bs[0], bs[1] + 1).join(", ")}, leaving ${numE(sum - A.slice(bs[0], bs[1] + 1).reduce((a, b) => a + b, 0))}.`] : ["Đó là đoạn ngắn nhất.", "That is the shortest stretch."], { k: 0, cut: answer > 0 ? bs : null });
    push(1, ["Thử mọi đoạn?", "Try every stretch?"], [`Có ${num((n * (n + 1)) / 2)} đoạn. Với 100.000 số là <b>5 tỉ</b> đoạn.`, `There are ${numE((n * (n + 1)) / 2)} stretches. For 100,000 numbers, <b>5 billion</b>.`], { k: 0 });
    push(2, need ? [`Đoạn bỏ đi phải dư ${num(need)}`, `The removed part must leave ${numE(need)}`] : ["Tổng đã chia hết", "The sum already divides"], need ? [`Tổng là ${num(sum)}, chia ${num(p)} dư <b>${num(need)}</b>. Tính số dư của <b>tổng cộng dồn</b>. Ở chỗ có số dư r, tìm chỗ trước đó <b>gần nhất</b> có số dư r − ${num(need)}.`, `The sum is ${numE(sum)}, which leaves <b>${numE(need)}</b> modulo ${numE(p)}. Track remainders of the <b>running sum</b>. At remainder r, find the <b>latest</b> earlier spot with r − ${numE(need)}.`] : [`${num(sum)} chia hết cho ${num(p)}, trả về 0.`, `${numE(sum)} is a multiple of ${numE(p)}, so return 0.`], { k: need ? 1 : 0, lines: need ? [0, 1] : [0] });
    if (sm && need) T.forEach((t) => push(2, [`Dồn dư ${t.run}, tìm số dư ${t.want}`, `Remainder ${t.run}, look for ${t.want}`], !t.hit ? ["Chưa từng gặp.", "Never seen."] : t.i - t.j === n ? ["Có, nhưng phải bỏ cả mảng, không tính.", "Found, but it removes the whole array, so no."] : t.up ? [`Có! Bỏ ${t.i - t.j} số ở giữa hai chỗ đó. Ngắn nhất: <b>${t.best}</b>.`, `Found! Remove the ${t.i - t.j} between. Shortest: <b>${t.best}</b>.`] : [`Có, dài ${t.i - t.j}, không ngắn hơn ${t.best}.`, `Found, length ${t.i - t.j}, not shorter than ${t.best}.`], { k: t.i + 2, i: t.i, j: t.hit ? t.j : null, seg: t.hit ? [t.j + 1, t.i] : null, up: t.up, lines: t.up ? [2, 3, 4, 5, 6] : [2, 3, 4, 6] })); else if (need) push(2, ["Một lượt, có bảng tra", "One pass with a lookup table"], ["Bảng nhớ chỗ gần nhất của từng số dư.", "The table keeps the latest spot of each remainder."], { k: 0, lines: [2, 3, 4, 5, 6] });
    end(answer < 0 ? ["Không có đoạn nào: <b>−1</b>.", "No stretch works: <b>−1</b>."] : [`Đoạn ngắn nhất dài <b>${num(answer)}</b>.`, `The shortest stretch has length <b>${numE(answer)}</b>.`], ["Một lượt với bảng băm: <b>O(n)</b>.", "One pass with a hash map: <b>O(n)</b>."], ["Đoạn liền và <b>chia hết</b>? Số dư của tổng cộng dồn, rồi tra bảng.", "A stretch and <b>divisibility</b>? Remainders of running sums, then a lookup."], { k: need ? n + 1 : 0, cut: answer > 0 ? bs : null, lines: [need ? 7 : 0] });
    return { answer, steps, A: sm ? A : [], F: sm ? F : [], n, sm, av, answer };
  },

  draw(st, g, { A, F, n, sm, av, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const u = Math.min(46, (W - 40) / n), x0 = W / 2 - (n * u) / 2, X = (i) => x0 + (i + 0.5) * u, P = (j) => x0 + j * u, y0 = y + 24, y1 = y0 + 52, sg = st.cut || st.seg; A.forEach((v, i) => { const inn = sg && i >= sg[0] && i <= sg[1]; g.box("a" + i, X(i), y0, u - 5, 38, { t: String(v), size: 18, bold: true, r: 7, c: inn ? "red" : st.i === i ? "g1" : "line", fill: inn || st.i === i ? "tint" : "pane", dash: !!inn, on: inn || st.i === i }); }); if (st.k) { for (let j = 0; j <= n; j++) { const sh = j < st.k, a = st.i != null && j === st.i + 1, b = st.j != null && j === st.j + 1, z = Math.min(32, u - 5); g.box("f" + j, P(j), y1, z, 28, { t: sh ? String(F[j]) : "", size: 15, bold: true, r: 8, c: a ? "g1" : b ? "g2" : sh ? "g3" : "line", fill: sh ? "tint" : "pane", dash: !sh, on: a || b }); } y = y1 + 20; note("lg", ["số dư của tổng cộng dồn", "remainders of the running sum"], { size: 14 }); } else y = y0 + 26; }
    if (st.done) ans(answer <= 0 ? av : [`bỏ ${av} số`, `remove ${av}`]);
    g.text("floor", 0, y, "");
  },
};
