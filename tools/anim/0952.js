const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 952, Largest Component Size by Common Factor. Every number is tied to its prime factors, which act as meeting points, and the groups merge as numbers arrive. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a union-find visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 9, 22, 49, 26, 15, 35]] },
    bridge: { name: ["Một số nối tất cả", "One number joins all"], input: [[8, 27, 25, 14, 33, 30]] },
    alone: { name: ["Không ai chung", "Nothing shared"], input: [[1, 8, 9, 25, 7, 13]] },
  },
  random() {
    const R = (a) => Math.floor(Math.random() * a);
    for (;;) {
      const s = new Set();
      while (s.size < 6 + R(2)) s.add(2 + R(50));
      const a = [...s];
      if (new Set(a.flatMap((x) => [...new Set(split(x))])).size <= 7) return [a];
    }
  },
  code: [
    "parent = list(range(max(nums) + 1))",
    "for x in nums:",
    ["    for p in primes(x):          # chia thử tới căn bậc hai", "    for p in primes(x):          # trial division to sqrt"],
    ["        union(x, p)              # nối x với thừa số p", "        union(x, p)              # tie x to its factor p"],
    ["count = numbers per root         # đếm số trong mỗi cụm", "count = numbers per root         # numbers in each group"],
    "return max(count)",
  ],

  record([nums]) {
    const n = nums.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), fac = nums.map(split), own = fac.map((f) => [...new Set(f)]);
    const primes = [...new Set(own.flat())].sort((a, b) => a - b), gcd = (a, b) => b ? gcd(b, a % b) : a, arcs = [];
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (gcd(nums[i], nums[j]) > 1) arcs.push([i, j]);
    // groups: lists of { nums: indexes, primes }
    let groups = [];
    const copy = () => groups.map((c) => ({ nums: [...c.nums].sort((a, b) => a - b), primes: [...c.primes] }));
    const log = nums.map((x, i) => {
      const hit = groups.filter((c) => own[i].some((p) => c.primes.has(p)));
      groups = groups.filter((c) => !hit.includes(c));
      groups.push({ nums: [...hit.flatMap((c) => c.nums), i], primes: new Set([...hit.flatMap((c) => [...c.primes]), ...own[i]]) });
      return { i, hit: hit.map((c) => ({ nums: c.nums, primes: [...c.primes] })), groups: copy() };
    });
    const answer = Math.max(...groups.map((c) => c.nums.length));
    // Check with a plain walk over the pairs.
    const near = nums.map(() => []); for (const [a, b] of arcs) { near[a].push(b); near[b].push(a); }
    const seen = new Set(); let top = 0;
    for (let i = 0; i < n; i++) if (!seen.has(i)) { const q = [i]; seen.add(i); for (const u of q) for (const v of near[u]) if (!seen.has(v)) { seen.add(v); q.push(v); } top = Math.max(top, q.length); }
    if (top !== answer) throw new Error("pair walk disagrees");
    const [a, b] = arcs[0] || [0, Math.min(1, n - 1)], g0 = gcd(nums[a], nums[b]), big = copy().find((c) => c.nums.length === answer), L = (v) => v.join(", ");
    let far = null;
    for (const c of groups) for (const i of c.nums) for (const j of c.nums) if (!far && i < j && gcd(nums[i], nums[j]) === 1) { const via = c.nums.find((k) => k !== i && k !== j); far = [nums[i], nums[j], via]; }

    push(0, ["Vài con số khác nhau", "Some different numbers"], [`Mỗi số là một điểm: <b>${L(nums)}</b>.`, `Each number is a point: <b>${L(nums)}</b>.`]);
    push(0, ["Nối khi có ước chung", "Linked by a common factor"], arcs.length ? [`Hai số có <b>ước chung lớn hơn 1</b> thì nối với nhau. Ví dụ ${nums[a]} và ${nums[b]} cùng chia hết cho ${g0}.`, `Two numbers sharing a <b>factor above 1</b> are linked. For example ${nums[a]} and ${nums[b]} are both divisible by ${g0}.`] : ["Hai số có <b>ước chung lớn hơn 1</b> thì nối với nhau. Ở đây không cặp nào như vậy.", "Two numbers sharing a <b>factor above 1</b> are linked. Here no pair does."], { arcs: true, hot: arcs.length ? [a, b] : undefined });
    push(0, ["Tìm cụm đông nhất", "Find the largest group"], far ? [`Nối qua trung gian cũng cùng cụm: ${far[0]} và ${far[1]} không có ước chung nhưng <b>vẫn chung cụm</b>. Trả về số lượng của cụm đông nhất.`, `Links through others count too: ${far[0]} and ${far[1]} share nothing, yet they are <b>in the same group</b>. Return the size of the largest group.`] : ["Các số nối với nhau, kể cả <b>qua trung gian</b>, tạo thành cụm. Trả về số lượng của cụm đông nhất.", "Numbers linked to each other, even <b>through others</b>, form a group. Return the size of the largest one."], { arcs: true });
    push(1, ["So từng cặp?", "Compare every pair?"], [`${n} số đã có ${n * (n - 1) / 2} cặp phải tìm ước chung. Với 20.000 số là gần <b>200 triệu cặp</b>.`, `${n} number${n === 1 ? "" : "s"} already give${n === 1 ? "s" : ""} ${n * (n - 1) / 2} pair${n === 2 ? "" : "s"} to check. With 20,000 numbers there are almost <b>200 million</b>.`], { arcs: true });
    const pop = primes.map((p) => [p, own.filter((o) => o.includes(p)).length]).sort((x, y) => y[1] - x[1])[0];
    push(1, ["Chỉ đếm bội của một số?", "Just count multiples?"], pop ? pop[1] < answer ? [`Nhiều nhất là ${pop[1]} số cùng chia hết cho ${pop[0]}. Nhưng đáp án là ${answer}, vì một số có nhiều thừa số sẽ <b>bắc cầu</b> giữa các nhóm.`, `At most ${pop[1]} number${pop[1] === 1 ? "" : "s"} share the factor ${pop[0]}. Yet the answer is ${answer}, because a number with several factors <b>bridges</b> the groups.`] : [`Ở đây ${pop[1]} số chia hết cho ${pop[0]} là đúng đáp án. Nhưng nói chung một số có nhiều thừa số có thể <b>bắc cầu</b> giữa các nhóm.`, `Here the ${pop[1]} divisible by ${pop[0]} happen to be the answer. In general a number with several factors can <b>bridge</b> the groups.`] : ["Số 1 không có thừa số nào, nên nó <b>luôn đứng một mình</b>.", "The number 1 has no factors, so it <b>always stands alone</b>."], { arcs: true });
    push(2, ["Lấy số nguyên tố làm điểm hẹn", "Primes as meeting points"], ["Hai số có ước chung thì chắc chắn chung một <b>thừa số nguyên tố</b>. Vậy không cần so các số với nhau, chỉ cần nối mỗi số với thừa số của nó.", "Two numbers with a common factor surely share a <b>prime factor</b>. So never compare numbers, just tie each one to its own primes."], { hubs: true, groups: [], lines: [0] });
    log.forEach(({ i, hit, groups: gs }) => {
      const x = nums[i], f = own[i], eq = f.length ? `${x} = ${fac[i].join(" · ")}` : "", w = hit.map((c) => L(c.nums.map((k) => nums[k])));
      push(2, [f.length ? eq : `${x}`, f.length ? eq : `${x}`], !f.length ? ["Số 1 <b>không có thừa số nguyên tố</b>, nên đứng một mình.", "1 has <b>no prime factors</b>, so it stands alone."]
        : !hit.length ? [`Chưa số nào hẹn ở ${L(f)}, nên ${x} <b>mở cụm mới</b>.`, `No number has met at ${L(f)} yet, so ${x} <b>opens a new group</b>.`]
          : hit.length === 1 ? [`Gặp ${w[0]} qua điểm hẹn ${L(f.filter((p) => hit[0].primes.includes(p)))}, nên ${x} <b>vào cùng cụm</b>.`, `It meets ${w[0]} at ${L(f.filter((p) => hit[0].primes.includes(p)))}, so ${x} <b>joins that group</b>.`]
            : [`${x} chạm tới ${hit.length} cụm: ${w.map((t) => `{${t}}`).join(" và ")}. Các cụm đó <b>nhập làm một</b>.`, `${x} touches ${hit.length} groups: ${w.map((t) => `{${t}}`).join(" and ")}. They <b>merge into one</b>.`], { hubs: true, groups: gs, at: i, upto: i, lines: [1, 2, 3] });
    });
    const fin = { hubs: true, groups: copy(), upto: n - 1, count: true };
    push(2, ["Đếm số trong mỗi cụm", "Count each group"], ["Chỉ đếm các <b>số đã cho</b>, không đếm điểm hẹn. Dòng dưới cùng là các cụm và số lượng.", "Count only the <b>given numbers</b>, not the meeting points. The bottom line lists the groups with their sizes."], { ...fin, lines: [4] });
    const end = { ...fin, best: big.nums };
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], [`Cụm đông nhất là <b>${L(big.nums.map((i) => nums[i]))}</b>.`, `The largest group is <b>${L(big.nums.map((i) => nums[i]))}</b>.`], { ...end, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Phân tích mỗi số chỉ cần thử tới căn bậc hai: <b>O(n · √M)</b> với M là số lớn nhất. Bộ nhớ O(M).", "Factoring a number only tries divisors up to its square root: <b>O(n · √M)</b>, where M is the largest number. Memory O(M)."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi quan hệ là “có chung thứ gì đó”, hãy biến <b>thứ chung ấy thành một điểm</b>. So từng cặp trở thành nối từng số.", "When the relation is “share something”, turn <b>that something into a point</b>. Comparing pairs becomes tying single items."], end);
    return { answer, steps, nums, n, primes, own, arcs };
  },

  draw(st, g, { nums, n, primes, own, arcs }) {
    const { W } = g, bw = Math.min(W, 700), u = Math.min(88, bw / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, nw = Math.min(46, u - 6), y = st.arcs ? 118 : 26, m = primes.length, v = Math.min(92, bw / Math.max(1, m)), PX = (k) => W / 2 + (k - (m - 1) / 2) * v, py = 146, col = ["g0", "g1", "g3", "g2", "g4"];
    g.text("floor", 0, 246, "");
    const mine = (i) => st.groups?.find((c) => c.nums.includes(i)), at = (p) => st.groups?.find((c) => c.primes.includes(p)), crowd = (st.groups || []).filter((c) => c.nums.length > 1).map((c) => c.nums[0]).sort((a, b) => a - b);
    const tone = (c) => c && c.nums.length > 1 ? col[crowd.indexOf(c.nums[0]) % 5] : undefined;
    if (st.arcs) arcs.forEach(([a, b]) => { const hot = st.hot?.[0] === a && st.hot?.[1] === b; g.line(`a${a}_${b}`, X(a), y - 18, X(b), y - 18, { c: hot ? "red" : "soft", w: hot ? 3 : 1.8, bend: (10 + (b - a) * Math.min(12, u * .24)) }); });
    if (st.hubs) {
      nums.forEach((x, i) => own[i].forEach((p) => {
        const on = st.upto !== undefined && i <= st.upto, now = st.at === i;
        if (on) g.line(`l${i}_${p}`, X(i), y + 18, PX(primes.indexOf(p)), py - 18, { c: now ? "red" : tone(mine(i)) || "soft", w: now ? 3 : 2, dim: st.best && !st.best.includes(i) && .3 });
      }));
      primes.forEach((p, k) => { const c = at(p), off = st.best && !(c && c.nums.includes(st.best[0])); g.box("p" + p, PX(k), py, 36, 36, { t: String(p), size: 16, bold: true, r: 18, c: tone(c) || (c ? "ink" : "line"), fill: tone(c) ? "tint" : "pane", dim: off && .35 }); });
      g.text("pl", W / 2, py + 34, m ? ["Điểm hẹn: các số nguyên tố", "Meeting points: the primes"] : ["Không có thừa số nào", "No factors at all"], { size: 14 });
    }
    nums.forEach((x, i) => {
      const c = tone(mine(i)), hot = st.hot?.includes(i), wait = st.hubs && (st.upto === undefined || i > st.upto), off = st.best && !st.best.includes(i);
      g.box("n" + i, X(i), y, nw, 36, { t: String(x), size: String(x).length > 3 ? 13 : 18, bold: true, c: hot ? "red" : wait ? "line" : c || "ink", fill: hot || c ? "tint" : "pane", on: st.at === i || hot || !!st.best && !off, pop: st.at === i, r: 6, dim: off && .35 });
    });
    if (!st.count) return;
    const wide = (c) => c.nums.reduce((s, i) => s + String(nums[i]).length * 9 + 7, 11), list = [...st.groups].sort((a, b) => b.nums.length - a.nums.length || a.nums[0] - b.nums[0]), sum = list.reduce((s, c) => s + wide(c) + 6, -6);
    let x = W / 2 - sum / 2;
    list.forEach((c) => {
      const w = wide(c), win = st.best?.includes(c.nums[0]);
      g.box("c" + c.nums[0], x + w / 2, 208, w, 26, { t: c.nums.map((i) => nums[i]).join(" "), size: 15, c: tone(c) || "line", fill: tone(c) ? "tint" : "pane", on: win, dim: st.best && !win && .45, r: 6 });
      g.text("k" + c.nums[0], x + w / 2, 234, String(c.nums.length), { size: 17, bold: true, c: win ? "g2" : "ink" });
      x += w + 6;
    });
  },
};

function split(x) {
  const f = [];
  for (let p = 2; p * p <= x; p++) while (x % p === 0) { f.push(p); x /= p; }
  if (x > 1) f.push(x);
  return f;
}
