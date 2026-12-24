const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 857, Minimum Cost to Hire K Workers. Each hired worker is a column as wide as their quality and as tall as the shared pay rate, so the cost is the area. Workers join in order of wage per quality and the widest column leaves. Viewers play, pause, step or scrub, switch language, change speed and try random workers. It reads like a greedy and heap visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[10, 20, 5, 8, 4], [70, 50, 30, 24, 40], 3] },
    self: { name: ["Người mới bị loại", "The newcomer leaves"], input: [[4, 3, 6, 9], [8, 9, 24, 45], 2] },
    ratio: { name: ["Tỉ lệ lẻ", "Uneven ratios"], input: [[3, 1, 10, 10, 1], [4, 8, 2, 2, 7], 3] },
  },
  random() {
    const pick = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), n = pick(4, 6), q = Array.from({ length: n }, () => pick(3, 12));
    return [q, q.map((x) => Math.random() < .7 ? x * pick(2, 9) : pick(6, 80)), pick(2, Math.min(4, n - 1))];
  },
  // Answers are floats, so both sides are rounded to 5 decimals.
  input: (args) => args,
  expected: (c) => Math.round(c.output * 1e5) / 1e5,
  code: [
    ["# mức trả của nhóm = tỉ lệ lương / chất lượng cao nhất", "# a group's rate = its highest wage / quality"],
    "workers = sorted(zip(quality, wage), key=lambda w: w[1] / w[0])",
    ["heap, total, best = [], 0, inf        # max-heap chất lượng", "heap, total, best = [], 0, inf        # max-heap of qualities"],
    "for q, w in workers:",
    "    heappush(heap, -q); total += q",
    "    if len(heap) > k:",
    ["        total += heappop(heap)        # bỏ người rộng nhất", "        total += heappop(heap)        # drop the widest"],
    "    if len(heap) == k:",
    "        best = min(best, total * w / q)",
    "return best",
  ],

  record([quality, wage, k]) {
    const n = quality.length, steps = [], ratio = quality.map((q, i) => wage[i] / q), name = (i) => String.fromCharCode(65 + i), f = (x) => String(Math.round(x * 100) / 100);
    const ids = quality.map((_, i) => i), sum = (g) => g.reduce((a, i) => a + quality[i], 0), top = (g) => Math.max(...g.map((i) => ratio[i])), cost = (g) => sum(g) * top(g);
    const sorted = [...ids].sort((a, b) => ratio[a] - ratio[b]), wideFirst = (g) => [...g].sort((a, b) => quality[b] - quality[a] || a - b);
    const names = (g, w) => { const s = wideFirst(g).map(name); return s.length > 1 ? s.slice(0, -1).join(", ") + ` ${w} ` + s.at(-1) : s[0]; };
    // The run itself, kept as events for the steps below.
    let group = [], best = Infinity, winner = null;
    const events = sorted.map((i) => {
      group = [...group, i];
      const before = group;
      let out = null;
      if (group.length > k) {
        const widest = Math.max(...group.map((j) => quality[j]));
        out = group.find((j) => quality[j] === widest);
        group = group.filter((j) => j !== out);
      }
      const value = group.length === k ? sum(group) * ratio[i] : null, better = value !== null && value < best - 1e-9;
      if (better) { best = value; winner = group; }
      return { i, before, out, group, value, better, best };
    });
    if (n <= 12) {
      let brute = Infinity;
      for (let m = 1; m < 1 << n; m++) { const g = ids.filter((i) => m >> i & 1); if (g.length === k) brute = Math.min(brute, cost(g)); }
      if (Math.abs(brute - best) > 1e-6 * brute) throw new Error("the run differs from trying every group");
    }
    const people = (x) => `${x} worker${x === 1 ? "" : "s"}`;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, order: ids, group: [], ratios: false, best: null, ...extra });

    push(0, [`Thuê đúng ${k} người, rẻ nhất có thể`, `Hire exactly ${people(k)}, as cheaply as possible`], [`Có ${n} người. Mỗi người có <b>chất lượng</b> và <b>mức lương tối thiểu</b> họ chịu nhận.`, `There ${n === 1 ? "is 1 person" : `are ${n} people`}. Each has a <b>quality</b> and a <b>minimum wage</b> they will accept.`]);
    const a = wideFirst(winner)[0];
    push(0, ["Luật: trả lương theo chất lượng", "The rule: pay by quality"], [`Cả nhóm chung <b>một mức trả</b> cho mỗi đơn vị chất lượng. Ví dụ mức ${f(top(winner))}: ${name(a)} có chất lượng ${quality[a]} nên nhận ${quality[a]} × ${f(top(winner))} = <b>${f(quality[a] * top(winner))}</b>.`, `The whole group shares <b>one rate</b> per unit of quality. At rate ${f(top(winner))}, ${name(a)} has quality ${quality[a]} and gets ${quality[a]} × ${f(top(winner))} = <b>${f(quality[a] * top(winner))}</b>.`], { group: winner, rate: top(winner), focus: a });
    push(0, ["Tiền phải trả là diện tích", "The cost is an area"], [`Mỗi cột rộng bằng chất lượng, cao bằng mức trả. Tổng tiền = <b>diện tích</b> = ${sum(winner)} × ${f(top(winner))} = <b>${f(best)}</b>. Hãy tìm nhóm có diện tích nhỏ nhất.`, `Each column is as wide as the quality and as tall as the rate. Total pay = <b>area</b> = ${sum(winner)} × ${f(top(winner))} = <b>${f(best)}</b>. We want the smallest area.`], { group: winner, rate: top(winner) });

    const cheap = [...ids].sort((x, y) => wage[x] - wage[y] || x - y).slice(0, k), hope = cheap.reduce((s, i) => s + wage[i], 0), real = cost(cheap), boss = cheap.find((i) => ratio[i] === top(cheap));
    push(1, [k > 1 ? `Chọn ${k} người đòi ít nhất?` : "Chọn người đòi ít nhất?", k > 1 ? `Take the ${k} lowest minimums?` : "Take the lowest minimum?"], k === 1 ? [`Thuê một người thì chỉ cần trả đúng mức tối thiểu của họ: ${name(cheap[0])} với <b>${f(hope)}</b>. Khi phải thuê nhiều người thì không đơn giản vậy.`, `With one hire we just pay their minimum: ${name(cheap[0])} for <b>${f(hope)}</b>. With more than one hire it is not that simple.`]
      : real > hope + 1e-9 ? [`${names(cheap, "và")} đòi tổng cộng ${f(hope)}. Nhưng ${name(boss)} kéo mức chung lên ${f(ratio[boss])}, nên phải trả <b>${f(real)}</b>${real > best + 1e-9 ? `, đắt hơn mức tốt nhất là ${f(best)}` : ""}.`, `${names(cheap, "and")} ask for ${f(hope)} in total. But ${name(boss)} pulls the shared rate up to ${f(ratio[boss])}, so we pay <b>${f(real)}</b>${real > best + 1e-9 ? `, more than the best, ${f(best)}` : ""}.`]
      : [`${names(cheap, "và")} đòi tổng cộng ${f(hope)}. Ở đây họ có cùng tỉ lệ nên trả đúng chừng đó. Nếu tỉ lệ khác nhau, người có tỉ lệ cao sẽ kéo cả nhóm lên.`, `${names(cheap, "and")} ask for ${f(hope)} in total. Their ratios are equal here, so that is what we pay. With different ratios, the highest would lift the whole group.`], { group: cheap, rate: top(cheap), ratios: true, extra: true });
    let ways = 1;
    for (let j = 1; j <= k; j++) ways = ways * (n - k + j) / j;
    push(1, ["Thử mọi nhóm?", "Try every group?"], [`Ở đây có <b>${ways}</b> nhóm để thử. Nhưng đề cho tới 10000 người: chỉ riêng nhóm 3 người đã có hơn 166 tỉ. Cần một thứ tự để xét.`, `Here there ${ways === 1 ? "is" : "are"} <b>${ways}</b> group${ways === 1 ? "" : "s"} to try. But there may be 10000 people: groups of 3 alone number over 166 billion. We need an order to work in.`], { ratios: true });

    push(2, ["Ý chính: ai quyết định mức trả?", "Key idea: who sets the rate?"], ["Mức chung phải đủ cho mọi người, nên nó bằng <b>tỉ lệ lương / chất lượng cao nhất</b> trong nhóm. Gọi người đó là <b>đội trưởng</b>.", "The shared rate must satisfy everyone, so it equals the <b>highest wage / quality ratio</b> in the group. Call that person the <b>captain</b>."], { ratios: true, lines: [0] });
    push(2, ["Xếp theo tỉ lệ tăng dần", "Sort by ratio, lowest first"], ["Lần lượt cho từng người làm đội trưởng. Ai đứng <b>bên trái</b> cũng có tỉ lệ không cao hơn, nên đều có thể vào nhóm với mức trả đó.", "Let each person be the captain in turn. Everyone <b>to the left</b> has a ratio that is no higher, so all of them can join at that rate."], { ratios: true, order: sorted, lines: [1, 2] });
    events.forEach((e, t) => {
      const i = e.i, r = ratio[i], out = events.slice(0, t).map((x) => x.out).filter((x) => x !== null), base = { ratios: true, order: sorted, captain: i, seen: t + 1, rate: r };
      const chips = (g, best0) => [{ c: "g2", t: [`tổng rộng <strong>${sum(g)}</strong>`, `total width <strong>${sum(g)}</strong>`] }, { c: "red", t: [`mức trả <strong>${f(r)}</strong>`, `rate <strong>${f(r)}</strong>`] }, { c: "g3", t: [`tốt nhất <strong>${best0 === Infinity ? "?" : f(best0)}</strong>`, `best <strong>${best0 === Infinity ? "?" : f(best0)}</strong>`] }];
      const prev = t ? events[t - 1].best : Infinity;
      if (e.value === null) { push(2, [`Đội trưởng ${name(i)}: chưa đủ người`, `Captain ${name(i)}: not enough people yet`], [`Mức trả là ${f(r)}. Nhóm mới có ${e.group.length} trên ${k} người, nên chưa tính được tiền. Cứ nhận ${name(i)} vào.`, `The rate is ${f(r)}. The group has ${e.group.length} of ${k} people, so there is no cost yet. Just take ${name(i)} in.`], { ...base, group: e.group, out, calc: chips(e.group, prev), lines: [3, 4] }); return; }
      const verdict = e.better ? [prev === Infinity ? "Đây là giá đầu tiên." : `Rẻ hơn ${f(prev)}: <b>ghi lại</b>.`, prev === Infinity ? "This is the first price." : `Cheaper than ${f(prev)}: <b>keep it</b>.`] : [`Không rẻ hơn ${f(prev)}, bỏ qua.`, `Not cheaper than ${f(prev)}, so skip it.`];
      if (e.out !== null) push(2, [`Đội trưởng ${name(i)}: thừa một người`, `Captain ${name(i)}: one too many`], [`${name(i)} vào, mức trả lên ${f(r)}. Có ${k + 1} người mà chỉ cần ${k}. Chiều cao đã cố định, nên bỏ <b>cột rộng nhất</b>: ${name(e.out)}.`, `${name(i)} joins at rate ${f(r)}. That makes ${k + 1} people, but we need ${k}. The height is fixed, so drop the <b>widest column</b>: ${name(e.out)}.`], { ...base, group: e.before, out, drop: e.out, calc: chips(e.before, prev), lines: [3, 4, 5, 6] });
      const area = `${sum(e.group)} × ${f(r)} = <b>${f(e.value)}</b>`;
      push(2, [`Tính tiền: ${f(e.value)}`, `The price: ${f(e.value)}`], e.out === i ? [`Chính ${name(i)} vừa bị loại. Nhóm cũ mà trả mức mới thì ${area}: <b>không bao giờ rẻ hơn</b> trước, nên không cần xử lý riêng.`, `${name(i)} was the one dropped. The old group at the new rate costs ${area}: <b>never cheaper</b> than before, so it needs no special case.`]
        : [`Diện tích là ${area}. ${verdict[0]}`, `The area is ${area}. ${verdict[1]}`], { ...base, group: e.group, out: e.out === null ? out : [...out, e.out], calc: chips(e.group, e.best), good: e.better, lines: [7, 8] });
    });

    const end = { ratios: true, order: sorted, group: winner, rate: top(winner), good: true };
    push(3, [`Đáp án: ${f(best)}`, `Answer: ${f(best)}`], [`Thuê ${names(winner, "và")} với mức ${f(top(winner))}: ${sum(winner)} × ${f(top(winner))} = <b>${f(best)}</b>. Không nhóm nào rẻ hơn.`, `Hire ${names(winner, "and")} at rate ${f(top(winner))}: ${sum(winner)} × ${f(top(winner))} = <b>${f(best)}</b>. No group is cheaper.`], { ...end, lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp tốn <b>O(n log n)</b>. Mỗi người vào heap một lần và ra nhiều nhất một lần, mỗi lần O(log n). Bộ nhớ <b>O(n)</b>.", "Sorting takes <b>O(n log n)</b>. Each person enters the heap once and leaves at most once, at O(log n) each. Memory is <b>O(n)</b>."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi giá là <b>tích của hai thứ</b>, hãy cố định một thứ (mức trả) bằng cách sắp xếp, rồi dùng <b>heap</b> để giữ thứ kia (tổng chất lượng) nhỏ nhất.", "When a price is a <b>product of two things</b>, fix one (the rate) by sorting, then use a <b>heap</b> to keep the other (total quality) as small as possible."], end);
    const widths = [...events.map((e) => sum(e.before)), sum(cheap), sum(winner)], rates = [...ratio];
    return { quality, wage, n, ratio, widest: Math.max(...widths), highest: Math.max(...rates), answer: Math.round(best * 1e5) / 1e5, steps };
  },

  draw(st, g, { quality, wage, n, ratio, widest, highest }) {
    const { W } = g, side = W >= 640, f = (x) => String(Math.round(x * 100) / 100), name = (i) => String.fromCharCode(65 + i);
    const label = side ? 104 : 74, col = Math.min(side ? 58 : 50, ((side ? W * .47 : W) - label) / n), tw = label + col * n, row = side ? 38 : 25;
    const chartW = side ? Math.min(480, W - tw - 70) : W - 56, high = side ? 200 : 132, gap = side ? 56 : 0, x0 = side && st.group.length ? (W - tw - gap - chartW) / 2 : (W - tw) / 2;
    const chartH = high + (side ? 104 : 96), ty = side ? 40 : 4;
    // The table of people, one column each; columns move when they are sorted.
    const rows = [[["chất lượng", "quality"], quality], [["tối thiểu", "min wage"], wage], [["tỉ lệ", "ratio"], ratio]];
    rows.forEach(([words], r) => { if (r < 2 || st.ratios) g.text("rl" + r, x0 + label - 8, ty + row * (r + 1.5), words, { a: "end", size: 14, c: r === 2 ? "g0" : "soft" }); });
    st.order.forEach((i, k) => {
      const x = x0 + label + (k + .5) * col, cap = st.captain === i, inside = st.group.includes(i), gone = st.out?.includes(i) || st.drop === i, idle = st.seen && k >= st.seen;
      g.box("p" + i, x, ty + row * 2 + 2, col - 5, row * 4 + 4, { c: cap ? "red" : inside && !gone ? "g2" : "line", fill: "pane", on: cap || inside && !gone, dash: gone, dim: idle && .6, layer: 0 });
      g.text("pn" + i, x, ty + row * .55, name(i), { size: side ? 18 : 16, bold: true, c: cap ? "red" : inside && !gone ? "g2" : "ink", dim: gone && .5 });
      rows.forEach(([, v], r) => { if (r < 2 || st.ratios) g.text(`pv${r}-${i}`, x, ty + row * (r + 1.5), f(v[i]), { size: side ? 16 : 14, c: r === 2 ? "g0" : "ink", bold: r === 2, dim: gone && .5 }); });
    });
    if (st.captain !== undefined) {
      const k = st.order.indexOf(st.captain), x = x0 + label + (k + .5) * col, y = ty + row * 4 + 18;
      g.text("cap", Math.max(x0 + 34, Math.min(x0 + tw - 34, x)), y, ["đội trưởng", "captain"], { size: 14, c: "red", bold: true });
    }

    // The chart: width = quality, height = rate, area = money.
    const cx = side ? x0 + tw + gap : 44, base = (side ? 26 : ty + row * 4 + 52) + high, ux = (chartW - 14) / widest, uy = high / highest;
    if (st.group.length) g.line("ax", cx, base, cx + chartW, base, { c: "ink" });
    if (st.group.length) g.line("ay", cx, base, cx, base - high - 8, { c: "ink" });
    let x = cx;
    [...st.group].sort((a, b) => quality[b] - quality[a] || a - b).forEach((i) => {
      const w = quality[i] * ux, h = st.rate * uy, own = Math.min(h, ratio[i] * uy), mid = x + w / 2, drop = st.drop === i;
      if (drop) g.box("e" + i, mid, base - h / 2, w - 3, h, { c: "red", fill: "none", on: true, dash: true, r: 2, layer: 2 });
      g.box("u" + i, mid, base - h / 2, w - 3, h, { c: "g1", fill: "tint", r: 2, dim: drop && .5, layer: 0 });
      g.box("o" + i, mid, base - own / 2, w - 3, own, { c: "g0", fill: "tint", r: 2, dim: drop && .5 });
      const pay = f(quality[i] * st.rate);
      if (w > pay.length * 8 + 6 && h > 22) g.text("m" + i, mid, base - (own > h * .55 ? own / 2 : (own + h) / 2), pay, { size: 15, c: "ink", bold: true, dim: drop && .6 });
      g.text("n" + i, mid, base + 12, name(i), { size: 15, bold: true, c: drop || st.captain === i ? "red" : "g2" });
      g.text("q" + i, mid, base + 29, String(quality[i]), { size: 13 });
      x += w;
    });
    if (st.rate !== undefined) {
      const y = base - st.rate * uy;
      g.line("rate", cx - 4, y, cx + chartW, y, { c: "red", w: 2, dash: true, layer: 2 });
      g.text("rt", cx - 7, y, f(st.rate), { a: "end", size: 14, c: "red", bold: true });
    }
    if (st.group.length) {
      const ky = base + 52, half = side ? chartW / 2 : W / 2, kx = side ? cx : 6;
      g.box("k0", kx + 8, ky, 14, 14, { c: "g0", fill: "tint", r: 2 });
      g.text("k0t", kx + 21, ky, ["đủ mức tối thiểu", "covers the minimum"], { a: "start", size: 13 });
      g.box("k1", kx + half + 8, ky, 14, 14, { c: "g1", fill: "tint", r: 2 });
      g.text("k1t", kx + half + 21, ky, ["trả thêm do mức chung", "extra, shared rate"], { a: "start", size: 13 });
    }
    g.text("floor", 0, Math.max(base + 48, side ? ty + row * 4 + 20 : 0), "");
  },
};
