const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4137, Sort Array Using Prefix Reversals II. Every order of the array is a place, every allowed reversal is a road with a price, and Dijkstra walks to the sorted order as cheaply as possible. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a shortest path visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 2, 1, 3], [2, 3, 4], [3, 2, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 2, 0, 1], [2, 3, 4], [2, 3, 7]] },
    stuck: { name: ["Không sắp được", "Cannot be sorted"], input: [[2, 1, 0], [2, 1], [5, 8]] },
  },
  random() {
    const R = (n) => Math.floor(Math.random() * n), n = 3 + R(2), mix = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = R(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const pre = mix(Array.from({ length: n - 1 }, (_, i) => i + 2)).slice(0, 2 + R(n - 2)).sort();
    return [mix(Array.from({ length: n }, (_, i) => i)), pre, pre.map(() => 1 + R(9))];
  },
  code: [
    "dist = {start: 0}",
    "heap = [(0, start)]",
    "while heap:",
    ["    d, state = heappop(heap)          # rẻ nhất trước", "    d, state = heappop(heap)          # cheapest first"],
    "    if state == goal: return d",
    "    if d > dist[state]: continue",
    "    for p, c in zip(pre, cost):",
    ["        nxt = state[:p][::-1] + state[p:]   # đảo p số đầu", "        nxt = state[:p][::-1] + state[p:]   # reverse p"],
    "        if d + c < dist.get(nxt, inf):",
    "            dist[nxt] = d + c",
    "            heappush(heap, (d + c, nxt))",
    "return -1",
  ],

  record([nums, pre, cost]) {
    const n = nums.length, steps = [], start = nums.join(""), goal = [...start].sort().join(""), flip = (s, p) => [...s.slice(0, p)].reverse().join("") + s.slice(p), es = (x) => (x === 1 ? "" : "s"), sp = (s) => [...s].join(" ");
    const dist = { [start]: 0 }, from = {}, heap = [[0, start]], pops = [];
    let answer = -1, seen = 0;
    const put = (d, s) => { let a = 0, b = heap.length; while (a < b) { const m = (a + b) >> 1; if (heap[m][0] <= d) a = m + 1; else b = m; } heap.splice(a, 0, [d, s]); };
    while (heap.length) {
      const [d, state] = heap.shift();
      if (state !== goal && d > dist[state]) continue;
      seen++;
      const pop = { d, state, rows: [] };
      if (state === goal) answer = d;
      else pre.forEach((p, k) => {
        const to = flip(state, p), nd = d + cost[k], old = dist[to];
        const kind = old === undefined ? "new" : nd < old ? "better" : "no";
        if (kind !== "no") { dist[to] = nd; from[to] = [state, k]; put(nd, to); }
        pop.rows.push({ p, c: cost[k], to, nd, old, kind });
      });
      if (pops.length < 60 || state === goal) { pop.queue = heap.filter(([x, s]) => x === dist[s]).slice(0, 40).map((x) => [...x]); pop.left = heap.filter(([x, s]) => x === dist[s]).length; pops.push(pop); }
      if (answer >= 0) break;
    }
    const path = [];
    if (answer >= 0) for (let s = goal; from[s]; s = from[s][0]) path.unshift({ p: pre[from[s][1]], c: cost[from[s][1]], to: s, nd: dist[s], kind: "path" });
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, state: start, ...extra }), opts = pre.map((p, k) => ({ p, c: cost[k], to: flip(start, p), kind: "try" }));

    push(0, ["Chỉ được đảo ngược vài số đầu", "Only reverse a few numbers at the front"], [`Muốn sắp dãy này tăng dần. Mỗi lần được chọn một độ dài cho phép, <b>đảo ngược</b> bấy nhiêu số ở đầu và trả giá của nó.`, `We want this row in rising order. Each move picks an allowed length, <b>reverses</b> that many numbers at the front and pays its price.`], { rows: opts, head: "try" });
    push(0, ["Tìm tổng giá nhỏ nhất", "Find the smallest total price"], answer < 0 ? ["Có khi không cách nào sắp được, lúc đó trả về <b>-1</b>. Ví dụ này rơi đúng vào trường hợp đó.", "Sometimes no moves can sort it, and then the answer is <b>-1</b>. This example is such a case."] : path.length ? [`Cách rẻ nhất ở đây tốn <b>${answer}</b>, gồm ${path.length} lần đảo. Làm sao tìm ra nó?`, `The cheapest way here costs <b>${answer}</b>, with ${path.length} reversal${es(path.length)}. How do we find it?`] : ["Dãy này đã tăng dần sẵn, nên giá là <b>0</b>.", "This row is already in order, so the price is <b>0</b>."], { rows: path, head: "path", goal: !path.length && answer === 0 });

    // The usual pancake sort: bring the largest unsorted number to the front, then to its place.
    let cur = start, paid = 0, blocked = 0;
    const cake = [];
    const go = (p) => { const k = pre.indexOf(p); if (k < 0) { blocked = p; return false; } cur = flip(cur, p); paid += cost[k]; cake.push({ p, c: cost[k], to: cur, nd: paid, kind: "path" }); return true; };
    for (let size = n; size > 1 && !blocked; size--) { const at = cur.indexOf(goal[size - 1]); if (at === size - 1) continue; if (at > 0 && !go(at + 1)) break; if (!go(size)) break; }
    push(1, ["Đưa số lớn nhất về cuối trước?", "Move the largest to the end first?"], blocked ? [`Cách quen thuộc: đảo để số lớn nhất lên đầu, rồi đảo tiếp cho nó về cuối. Nhưng tới đây cần đảo ${blocked} số, mà độ dài đó <b>không được phép</b>.`, `The usual trick: reverse so the largest comes first, then reverse again to send it to the end. But here we need to reverse ${blocked}, and that length is <b>not allowed</b>.`] : cake.length === 0 ? ["Dãy đã đúng thứ tự nên cách này không phải làm gì. Với dãy khác, nó có thể trả giá cao hơn cần thiết.", "The row is in order, so this trick has nothing to do. On other rows it can pay more than needed."] : paid > answer ? [`Cách quen thuộc: đảo để số lớn nhất lên đầu, rồi đảo tiếp cho nó về cuối. Ở đây nó tốn <b>${paid}</b>, đắt hơn ${answer}, vì nó không hề nhìn giá.`, `The usual trick: reverse so the largest comes first, then reverse again to send it to the end. Here it costs <b>${paid}</b>, more than ${answer}, because it never looks at prices.`] : [`Cách quen thuộc: đảo để số lớn nhất lên đầu, rồi đảo tiếp cho nó về cuối. Ở đây nó <b>tình cờ</b> cũng tốn ${paid}, nhưng nó không hề nhìn giá nên không đáng tin.`, `The usual trick: reverse so the largest comes first, then reverse again to send it to the end. Here it <b>happens</b> to cost ${paid} too, but it never looks at prices, so it cannot be trusted.`], { rows: cake, head: "path", bad: blocked || paid > answer });
    const facts = [1, 1, 2, 6, 24, 120, 720, 5040, 40320][n];
    push(2, ["Ý chính: mỗi thứ tự là một điểm", "Key idea: every order is a place"], [`${n} số chỉ có <b>${facts}</b> thứ tự${n < 8 ? ", và dài nhất là 8 số thì cũng chỉ 40.320" : ""}. Coi mỗi thứ tự là một điểm, mỗi lần đảo là một con đường có giá. Vậy ta cần <b>đường đi rẻ nhất</b> tới ${sp(goal)}.`, `${n} number${es(n)} ha${n === 1 ? "s" : "ve"} only <b>${facts}</b> order${es(facts)}${n < 8 ? ", and the longest row, 8 numbers, has just 40,320" : ""}. Treat each order as a place and each reversal as a road with a price. We need the <b>cheapest route</b> to ${sp(goal)}.`], { rows: opts, head: "try", lines: [0, 1] });

    const most = 8, shown = pops.length > most ? [...pops.slice(0, most - 1), pops[pops.length - 1]] : pops;
    shown.forEach((e, k) => {
      const base = { state: e.state, d: e.d, queue: e.queue.slice(0, 12), more: Math.max(0, e.left - 12) };
      if (pops.length > most && k === most - 1) push(2, [`Cứ thế thêm ${seen - most} thứ tự nữa`, `The same for ${seen - most} more order${es(seen - most)}`], ["Mỗi lần vẫn lấy thứ tự <b>rẻ nhất</b> đang chờ, thử mọi phép đảo, rồi ghi lại giá tốt hơn.", "Each time take the <b>cheapest</b> waiting order, try every reversal, and note any better price."], { ...base, lines: [2, 3, 6, 7, 8, 9, 10] });
      if (e.state === goal) return push(2, [`Lấy ra ${sp(goal)}: xong với giá ${e.d}`, `Out comes ${sp(goal)}: done at ${e.d}`], ["Mọi thứ tự còn chờ đều đắt bằng hoặc hơn, mà giá thì luôn dương, nên không đường vòng nào rẻ hơn được. <b>Dừng ngay.</b>", "Everything still waiting costs the same or more, and prices are always positive, so no detour can be cheaper. <b>Stop here.</b>"], { ...base, goal: true, lines: [3, 4] });
      const got = e.rows.filter((r) => r.kind === "new").length, better = e.rows.filter((r) => r.kind === "better");
      push(2, [`Rẻ nhất đang chờ: ${sp(e.state)}, giá ${e.d}`, `Cheapest waiting: ${sp(e.state)}, price ${e.d}`], [
        `Thử ${pre.length} phép đảo từ đây. ${better.length ? `Đường mới tới ${sp(better[0].to)} chỉ tốn <b>${better[0].nd}</b>, rẻ hơn ${better[0].old} trước đó nên ghi lại.` : got ? `Có <b>${got}</b> thứ tự mới, cho vào hàng chờ.` : "Không có gì mới, mọi thứ tự này đều đã có giá tốt bằng hoặc hơn."}`,
        `Try ${pre.length} reversal${es(pre.length)} from here. ${better.length ? `The new route to ${sp(better[0].to)} costs only <b>${better[0].nd}</b>, less than ${better[0].old} before, so note it down.` : got ? `<b>${got}</b> new order${es(got)} join${got === 1 ? "s" : ""} the queue.` : "Nothing new: all of these already have a price as good or better."}`],
      { ...base, rows: e.rows, head: "search", lines: [2, 3, 6, 7, ...(got || better.length ? [8, 9, 10] : [8])] });
    });
    if (answer < 0) push(2, ["Hàng chờ đã trống", "The queue is empty"], [`Đã đi hết ${seen} thứ tự tới được, không có ${sp(goal)}. Trả về <b>-1</b>.`, `All ${seen} reachable order${es(seen)} were visited and ${sp(goal)} was not among them. Return <b>-1</b>.`], { queue: [], more: 0, state: goal, dead: true, lines: [2, 11] });
    push(3, answer < 0 ? ["Kết quả: -1", "Result: -1"] : [`Kết quả: ${answer}`, `Result: ${answer}`], answer < 0 ? ["Các độ dài được phép không bao giờ đưa dãy về đúng thứ tự.", "The allowed lengths can never bring the row into order."] : path.length ? [`Đường rẻ nhất: đảo ${path.map((r) => r.p).join(", rồi ")} số đầu, tổng giá <b>${answer}</b>.`, `The cheapest route: reverse the first ${path.map((r) => r.p).join(", then ")}, for a total of <b>${answer}</b>.`] : ["Không cần đảo lần nào, giá <b>0</b>.", "No reversal is needed, price <b>0</b>."], { rows: path, head: "path", goal: answer === 0, dead: answer < 0, state: start });
    push(3, ["Chi phí", "Cost"], ["Nhiều nhất n! thứ tự, mỗi thứ tự thử m phép đảo: thời gian <b>O(n!·m·(n + log(n!·m)))</b>, bộ nhớ O(n!·n). Với n = 8 chỉ khoảng 320.000 lần đảo.", "At most n! orders, each trying m reversals: <b>O(n!·m·(n + log(n!·m)))</b> time and O(n!·n) memory. For n = 8 that is only about 320,000 reversals."], { rows: path, head: "path", goal: answer === 0, dead: answer < 0 });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi n rất nhỏ và mỗi nước đi biến trạng thái này thành trạng thái khác, hãy vẽ <b>đồ thị các trạng thái</b>. Giá khác nhau thì dùng Dijkstra, giá bằng nhau thì BFS là đủ.", "When n is tiny and each move turns one state into another, draw a <b>graph of states</b>. With different prices use Dijkstra, with equal prices BFS is enough."], { rows: path, head: "path", goal: answer === 0, dead: answer < 0 });
    return { nums, n, goal, answer, steps, tall: Math.max(...steps.map((s) => s.rows?.length || 0)), chips: Math.max(...steps.map((s) => s.queue?.length || 0)) };
  },

  draw(st, g, { n, goal, tall, chips }) {
    const { W } = g, side = W >= 640, c = Math.min(side ? 60 : 50, (W - 10) / n), y0 = 18 + c / 2, x0 = W / 2 - n * c / 2, tone = st.goal ? "g2" : st.dead ? "red" : "g0";
    [...st.state].forEach((v, i) => g.box("n" + v, x0 + (i + .5) * c, y0, c - 6, c - 6, { t: v, size: c * .46, c: tone, fill: "tint", on: st.goal || st.dead, dash: st.dead }));
    g.text("d", W / 2, y0 + c / 2 + 14, st.goal ? ["đúng thứ tự", "in order"] : st.dead ? ["không tới được", "cannot be reached"] : st.d !== undefined ? [`giá tới đây: ${st.d}`, `price so far: ${st.d}`] : ["dãy ban đầu", "the starting row"], { size: 15, bold: st.d !== undefined || st.goal || st.dead, c: st.goal ? "g2" : st.dead ? "red" : "soft" });
    const y1 = y0 + c / 2 + 48, rh = side ? 42 : 38, w = Math.min(side ? 34 : 27, (W - 190) / n), left = W / 2 - n * w / 2 - (side ? 0 : 4);
    (st.rows || []).forEach((r, k) => {
      const y = y1 + k * rh, col = r.kind === "new" || r.kind === "path" ? "g0" : r.kind === "better" ? "g2" : r.kind === "try" ? "g0" : "line", dim = r.kind === "no" && .55;
      g.text("a" + k, left - 12, y, [`đảo ${r.p}: +${r.c}`, `flip ${r.p}: +${r.c}`], { a: "end", size: 15, c: "ink", dim });
      [...r.to].forEach((v, i) => g.box(`r${k}-${v}`, left + (i + .5) * w, y, w - 4, w - 2, { t: v, size: w * .52, c: r.to === goal ? "g2" : col, fill: i < r.p && r.kind !== "no" ? "tint" : "pane", on: r.kind === "better", r: 5, dim, from: [x0 + (st.state.indexOf(v) + .5) * c, y0] }));
      const words = r.kind === "try" ? "" : r.kind === "path" ? [`tổng ${r.nd}`, `total ${r.nd}`] : r.kind === "new" ? [`= ${r.nd}, mới`, `= ${r.nd}, new`] : r.kind === "better" ? [`= ${r.nd} < ${r.old}`, `= ${r.nd} < ${r.old}`] : [`đã có ${r.old}`, `has ${r.old}`];
      if (words) g.text("b" + k, left + n * w + 12, y, words, { a: "start", size: 15, bold: r.kind === "better", c: r.kind === "better" ? "g2" : r.kind === "new" ? "g0" : st.bad && k === st.rows.length - 1 ? "red" : "soft", dim });
    });
    const y2 = y1 + tall * rh + 12, q = side ? 112 : W / 3 - 1, per = Math.min(6, Math.floor(W / q)), rows = Math.ceil(chips / per);
    if (st.queue) {
      g.text("qt", W / 2, y2, st.queue.length ? [`hàng chờ, rẻ nhất trước${st.more ? ` (còn ${st.more} nữa)` : ""}`, `waiting, cheapest first${st.more ? ` (${st.more} more)` : ""}`] : ["hàng chờ trống", "nothing is waiting"], { size: 14 });
      st.queue.forEach(([d, s], k) => {
        const r = Math.floor(k / per), len = Math.min(per, st.queue.length - r * per);
        g.box("q" + s, W / 2 + (k % per - (len - 1) / 2) * q, y2 + 30 + r * 34, q - 6, 28, { t: `${s} : ${d}`, size: 15, c: s === goal ? "g2" : k ? "line" : "g1", fill: k && s !== goal ? "pane" : "tint", on: !k });
      });
    }
    g.text("floor", 0, Math.max(y2 + 30 + (rows - 1) * 34 + 8, y1 + tall * rh), "");
  },
};
