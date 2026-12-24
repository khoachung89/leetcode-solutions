const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 996, Number of Squareful Arrays. Numbers whose sum is a perfect square are joined by a line, and backtracking walks those lines while skipping equal copies. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a permutation backtracking visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 9, 2, 7]] },
    distinct: { name: ["Không có số trùng", "All different"], input: [[1, 3, 6, 10]] },
    none: { name: ["Không xếp được", "No order works"], input: [[1, 8, 2, 5]] },
  },
  random() {
    const R = (a) => Math.floor(Math.random() * a), n = 4 + R(2), a = [1 + R(9)];
    while (a.length < n) { const v = a[R(a.length)], q = [4, 9, 16, 25].filter((x) => x > v); a.push(R(4) && q.length ? q[R(q.length)] - v : 1 + R(9)); }
    return [a.sort(() => Math.random() - .5)];
  },
  code: [
    "nums.sort()",
    "def build(prev, placed):",
    "    if placed == n: return 1",
    "    for i in range(n):",
    "        if used[i]: continue",
    "        if i and nums[i] == nums[i-1] and not used[i-1]:",
    ["            continue              # bản sao, bỏ qua", "            continue              # equal copy, skip"],
    "        if placed and not is_square(prev + nums[i]):",
    "            continue",
    "        used[i] = True; total += build(nums[i], placed + 1)",
    "        used[i] = False",
  ],

  record([input]) {
    const a = [...input].sort((x, y) => x - y), n = a.length, small = n <= 6, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`;
    const sq = (v) => Math.round(Math.sqrt(v)) ** 2 === v, edges = []; a.forEach((x, i) => { for (let j = i + 1; j < n; j++) if (sq(x + a[j])) edges.push([i, j]); });
    const events = [], good = [], path = [], used = Array(n).fill(false); let answer = 0;
    (function build() {
      if (path.length === n) { answer++; if (good.length < 6) good.push([...path]); if (small) events.push({ kind: "ok", p: [...path], found: answer }); return; }
      let went = 0;
      for (let i = 0; i < n; i++) {
        if (used[i]) continue;
        if (i && a[i] === a[i - 1] && !used[i - 1]) { if (small && !path.length) events.push({ kind: "skip", p: [], i, found: answer }); continue; }
        if (path.length && !sq(a[path.at(-1)] + a[i])) continue;
        went++; used[i] = true; path.push(i); build(); path.pop(); used[i] = false;
      }
      if (!went && small) events.push({ kind: "stuck", p: [...path], left: a.filter((_, i) => !used[i]), found: answer });
    })();
    // Check with a table over (set of used cells, last cell), then divide by the orders of equal copies.
    let f = new Map(a.map((_, i) => [`${1 << i},${i}`, 1])); for (let t = 1; t < n; t++) { const g = new Map(); for (const [key, w] of f) { const [m, l] = key.split(",").map(Number); for (let j = 0; j < n; j++) if (!(m >> j & 1) && sq(a[l] + a[j])) { const q = `${m | 1 << j},${j}`; g.set(q, (g.get(q) || 0) + w); } } f = g; }
    let ways = 0; for (const w of f.values()) ways += w; for (const v of new Set(a)) for (let c = a.filter((x) => x === v).length; c > 1; c--) ways /= c; if (ways !== answer) throw new Error("table says " + ways);
    const val = (p) => p.map((i) => a[i]).join(", "), dup = a.findIndex((v, i) => i && v === a[i - 1]), fact = (k) => k < 2 ? 1 : k * fact(k - 1), e0 = edges[0];

    push(0, ["Một nhóm số", "A group of numbers"], [`Ta có <b>${n} số</b> và muốn xếp chúng thành một hàng.`, `We have <b>${s(n, "number", "numbers")}</b> to put in a row.`], { bare: true });
    push(0, ["Hai số cạnh nhau cộng lại là số chính phương", "Neighbours must add to a perfect square"], good.length ? [`Ví dụ <b>${val(good[0])}</b>: ${good[0].slice(1).map((j, k) => a[good[0][k]] + a[j]).join(", ") || "một số thì luôn đúng"}${n > 1 ? " đều là số chính phương" : ""}. Đếm các <b>cách xếp khác nhau</b>.`, `For example <b>${val(good[0])}</b>: ${n > 1 ? `the sums ${good[0].slice(1).map((j, k) => a[good[0][k]] + a[j]).join(", ")} are all perfect squares` : "one number is always fine"}. Count the <b>different orders</b>.`] : ["Ví dụ 4, 9, 16, 25 là số chính phương. Đếm các <b>cách xếp khác nhau</b> mà mọi cặp cạnh nhau đều đạt.", "Perfect squares are 4, 9, 16, 25 and so on. Count the <b>different orders</b> in which every neighbouring pair fits."], good.length ? { p: good[0], kind: "ok" } : { bare: true });
    push(1, ["Xếp hết mọi cách rồi kiểm tra?", "Try all orders, then check?"], [`${n} số có ${fact(Math.min(n, 12))} cách xếp. Với 12 số là <b>479 triệu</b>, mà đa số đã sai ngay từ cặp đầu.`, `${s(n, "number has", "numbers have")} ${s(fact(Math.min(n, 12)), "order", "orders")}. With 12 it is <b>479 million</b>, and most fail at the very first pair.`], { bare: true });
    push(1, ["Số trùng bị đếm lặp", "Equal numbers get counted twice"], dup > 0 ? [`Có hai số ${a[dup]}. Đổi chỗ chúng cho nhau vẫn ra <b>cùng một hàng</b>, nhưng thử ngây thơ sẽ đếm hai lần.`, `There are two ${a[dup]}s. Swapping them gives <b>the same row</b>, yet a naive search counts it twice.`] : ["Ở đây không có số trùng. Nếu có, đổi chỗ hai số bằng nhau vẫn ra <b>cùng một hàng</b> mà bị đếm hai lần.", "No repeats here. If there were, swapping two equal numbers gives <b>the same row</b> but would count twice."], dup > 0 ? { bare: true, mark: [dup - 1, dup] } : { bare: true });
    push(2, ["Nối các cặp hợp nhau", "Join the pairs that fit"], e0 ? [`Sắp tăng dần rồi nối hai số nếu <b>tổng là số chính phương</b>, như ${a[e0[0]]} + ${a[e0[1]]} = ${a[e0[0]] + a[e0[1]]}. Có ${edges.length} đường nối.`, `Sort them and join two numbers when their <b>sum is a perfect square</b>, like ${a[e0[0]]} + ${a[e0[1]]} = ${a[e0[0]] + a[e0[1]]}. That makes ${s(edges.length, "line", "lines")}.`] : ["Sắp tăng dần rồi nối hai số nếu <b>tổng là số chính phương</b>. Ở đây không có cặp nào.", "Sort them and join two numbers when their <b>sum is a perfect square</b>. No pair does here."], { p: [], hot: true, lines: [0] });
    push(2, ["Đi qua mọi số theo đường nối", "Walk the lines through every number"], ["Một cách xếp đúng là một đường đi <b>qua mỗi số đúng một lần</b>. Đi tới đâu kẹt thì <b>lùi lại</b> thử lối khác.", "A valid order is a walk that <b>visits each number exactly once</b>. When stuck, <b>back up</b> and try another line."], { p: [], found: 0, lines: [1, 2] });
    const KEEP = 13; let prev = [];
    events.slice(0, KEEP).forEach(({ kind, p, i, left, found }) => {
      if (kind === "skip") { push(2, [`Bỏ qua số ${a[i]} thứ hai`, `Skip the second ${a[i]}`], [`Số ${a[i]} giống hệt đứng trước nó chưa được dùng, nên bắt đầu từ đây chỉ <b>lặp lại các hàng đã đếm</b>.`, `An identical ${a[i]} before it is still unused, so starting here would only <b>repeat rows we counted</b>.`], { p: [], mark: [i], found, lines: [5, 6] }); return; }
      let m = 0; while (m < p.length && prev[m] === p[m]) m++; prev = p;
      const go = m ? [`Giữ ${val(p.slice(0, m))} rồi rẽ lối khác. `, `Keep ${val(p.slice(0, m))} and turn elsewhere. `] : [`Bắt đầu từ ${a[p[0]]}. `, `Start from ${a[p[0]]}. `], calc = p.slice(1).map((j, k) => ({ t: `${a[p[k]]} + ${a[j]} = ${a[p[k]] + a[j]}`, c: "g0" }));
      push(2, kind === "ok" ? [`Đủ ${n} số: đếm 1`, `All ${n} used: count it`] : [`Kẹt sau số ${a[p.at(-1)]}`, `Stuck after ${a[p.at(-1)]}`], kind === "ok" ? [`${go[0]}Hàng <b>${val(p)}</b> đạt.`, `${go[1]}The row <b>${val(p)}</b> works.`] : [`${go[0]}Còn ${left.join(", ")} mà <b>không số nào hợp</b> với ${a[p.at(-1)]}.`, `${go[1]}${left.join(", ")} still to place, but <b>nothing fits</b> next to ${a[p.at(-1)]}.`], { p, kind, found, calc, lines: kind === "ok" ? [9, 2] : [7, 8, 10] });
    });
    if (events.length > KEEP) push(2, [`Còn ${events.length - KEEP} nhánh nữa`, `${s(events.length - KEEP, "branch", "branches")} to go`], ["Làm <b>y như vậy</b> cho tới khi thử hết mọi số đứng đầu.", "Carry on <b>the same way</b> until every first number has been tried."], { p: [], found: answer, lines: [3, 9, 10] });
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], answer ? [`Có <b>${answer} cách xếp</b>${answer > good.length ? `. Hình vẽ ${good.length} cách đầu` : ""}.`, `There ${answer === 1 ? "is" : "are"} <b>${s(answer, "valid order", "valid orders")}</b>${answer > good.length ? `. The first ${good.length} are shown` : ""}.`] : ["<b>Không có cách nào</b> đi qua hết mọi số.", "<b>No walk</b> gets through every number."], { all: true, p: [], lines: [2] });
    push(3, ["Chi phí", "Cost"], ["Xấu nhất vẫn là <b>O(n!)</b>, nhưng số chính phương thưa nên hầu hết nhánh bị cắt rất sớm. Bộ nhớ <b>O(n)</b>.", "The worst case is still <b>O(n!)</b>, but squares are sparse, so most branches die early. Memory is <b>O(n)</b>."], { all: true, p: [] });
    push(3, ["Điều nên nhớ", "What to remember"], ["Kiểm tra <b>ngay khi đặt số mới</b> thay vì đợi xếp xong. Với số trùng, chỉ dùng bản sau khi <b>bản trước đã dùng</b>.", "Check <b>as each number is placed</b>, not at the end. With equal copies, use a later one only after <b>the earlier one is used</b>."], { all: true, p: [] });
    return { answer, steps, a, n, edges, good };
  },

  draw(st, g, { a, n, edges, good }) {
    const { W } = g, side = W > 640, rad = 82, cx = W / 2, cy = 104, ang = (i) => -Math.PI / 2 + (i + (n % 2 ? 0 : .5)) * 2 * Math.PI / n, wide = side ? 1.6 : 1.35, X = (i) => cx + Math.cos(ang(i)) * rad * wide, Y = (i) => cy + Math.sin(ang(i)) * rad, z = 40, p = st.p || [];
    g.text("floor", 0, 266, "");
    if (st.all && good.length) {
      const w = Math.min(52, (W - 20) / n), h = Math.min(42, 240 / good.length);
      good.forEach((o, r) => { const y = 24 + r * h + (240 - good.length * h) / 2 * (good.length < 4 ? .6 : 0); o.forEach((i, k) => { const x = W / 2 + (k - (n - 1) / 2) * w; g.box(`g${r}-${k}`, x, y, w - 10, Math.min(34, h - 6), { t: a[i], size: 17, bold: true, c: "g2", fill: "tint" }); if (k) g.line(`gl${r}-${k}`, x - w + (w - 10) / 2, y, x - (w - 10) / 2, y, { c: "g2", w: 2 }); }); });
      return;
    }
    if (!st.bare) edges.forEach(([i, j]) => {
      const k = p.findIndex((v, t) => t && (v === i && p[t - 1] === j || v === j && p[t - 1] === i)), on = k > 0, c = on ? st.kind === "stuck" ? "red" : "g2" : st.hot ? "g0" : "line";
      g.line(`e${i}-${j}`, X(i), Y(i), X(j), Y(j), { c, w: on ? 4 : 2, layer: 0 });
    });
    a.forEach((v, i) => { const k = p.indexOf(i), last = k >= 0 && k === p.length - 1, mark = st.mark?.includes(i); g.box("n" + i, X(i), Y(i), z, z, { t: v, size: 18, bold: true, r: z / 2, c: mark ? "g1" : k < 0 ? "ink" : st.kind === "stuck" && last ? "red" : "g2", fill: k >= 0 || mark ? "tint" : "pane", on: last || mark }); });
    if (st.found !== undefined || p.length) {
      const w = Math.min(52, (W - 20) / n);
      for (let k = 0; k < n; k++) g.box("s" + k, W / 2 + (k - (n - 1) / 2) * w, 222, w - 8, 34, { t: k < p.length ? a[p[k]] : "", size: 17, bold: true, c: k < p.length ? st.kind === "stuck" && k === p.length - 1 ? "red" : "g2" : "line", fill: k < p.length ? "tint" : "pane" });
    }
    if (st.found !== undefined) g.text("tot", W / 2, 256, [`Đã đếm: ${st.found}`, `Counted: ${st.found}`], { size: 17, bold: true, c: "g2" });
  },
};
