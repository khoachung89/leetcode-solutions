const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 599, Minimum Index Sum of Two Lists. The first list becomes a table from name to place, and the second list is checked against it. Viewers play, pause, step or scrub, switch language, change speed and try random lists. It reads like a hash map visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["Phở", "Sushi", "KFC", "Pizza"], ["Pizza", "KFC", "Taco", "Sushi"]] },
    one: { name: ["Chỉ chung một quán", "One in common"], input: [["Phở", "Kebab", "Curry"], ["Ramen", "Curry", "Tapas"]] },
    tie: { name: ["Hòa nhau", "A tie"], input: [["A", "B", "C"], ["B", "A", "C"]] },
  },
  random() {
    const all = ["Phở", "Sushi", "KFC", "Pizza", "Taco", "Curry", "Ramen", "Kebab"], mix = (a) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
    for (;;) { const a = mix(all).slice(0, 2 + Math.floor(Math.random() * 4)), b = mix(all).slice(0, 2 + Math.floor(Math.random() * 4)); if (a.some((v) => b.includes(v))) return [a, b]; }
  },
  code: [
    "place = {name: i for i, name in enumerate(list1)}",
    "best, result = inf, []",
    "for j, name in enumerate(list2):",
    "    if name in place:",
    "        total = place[name] + j",
    "        if total < best: best, result = total, [name]",
    "        elif total == best: result.append(name)",
    "return result",
  ],

  record([one, two]) {
    const steps = [], safe = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;"), names = (a) => a.map(safe).join(", ");
    // Reference answer: compare every pair.
    let low = Infinity;
    const pairs = one.flatMap((a, i) => two.flatMap((b, j) => a === b ? [[a, i + j]] : []));
    pairs.forEach(([, s]) => { low = Math.min(low, s); });
    const plain = pairs.filter(([, s]) => s === low).map(([a]) => a).sort();
    let best = Infinity, result = [], known = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, known, result: [...result], ...extra }), bar = () => [{ c: "g2", t: [`tổng nhỏ nhất <strong>${best === Infinity ? "∞" : best}</strong>`, `smallest sum <strong>${best === Infinity ? "∞" : best}</strong>`] }];

    push(0, ["Quán nào cả hai cùng thích nhất?", "Which place do both like most?"], ["Hai người xếp hạng các quán, hạng nhỏ là thích hơn. Tìm quán <b>có trong cả hai danh sách</b> với <b>tổng hai vị trí nhỏ nhất</b>.", "Two people rank restaurants, smaller is better. Find the ones <b>on both lists</b> with <b>the smallest sum of places</b>."]);
    push(0, [`Ở đây tổng nhỏ nhất là ${low}`, `Here the smallest sum is ${low}`], [`<b>${names(plain)}</b>${plain.length > 1 ? ". Hòa nhau thì lấy hết." : "."}`, `<b>${names(plain)}</b>${plain.length > 1 ? ". Ties are all kept." : "."}`], { result: plain });
    push(1, ["So từng tên với từng tên?", "Compare every name with every name?"], [`${one.length} × ${two.length} = ${one.length * two.length} lần so. Hai danh sách 1.000 tên là <b>1 triệu lần</b>.`, `${one.length} × ${two.length} = ${one.length * two.length} comparisons. Two lists of 1,000 need <b>a million</b>.`], { all: true });
    push(1, ["Tra bảng thay vì đi tìm", "Look it up instead of searching"], ["Ghi danh sách 1 vào <b>bảng tên → vị trí</b>. Mỗi tên của danh sách 2 chỉ cần <b>hỏi bảng một lần</b>.", "Write list 1 into <b>a table from name to place</b>. Each name of list 2 then asks <b>just once</b>."]);

    known = one.length;
    push(2, ["Ghi danh sách 1 vào bảng", "Put list 1 in the table"], ["Vị trí đếm từ 0.", "Places count from 0."], { calc: bar(), lines: [0, 1] });
    two.forEach((name, j) => {
      const i = one.indexOf(name);
      if (i < 0) { push(2, [`${safe(name)}: không có trong bảng`, `${safe(name)}: not in the table`], ["Chỉ một người thích. Bỏ qua.", "Only one of them likes it. Skip."], { j, miss: true, calc: bar(), lines: [2, 3] }); return; }
      const sum = i + j, was = best, better = sum < best, tie = sum === best;
      if (better) { best = sum; result = [name]; } else if (tie) result.push(name);
      push(2, [`${safe(name)}: ${i} + ${j} = ${sum}`, `${safe(name)}: ${i} + ${j} = ${sum}`], better ? [was === Infinity ? "Quán chung đầu tiên. <b>Giữ lại</b>." : `Nhỏ hơn ${was}. <b>Bỏ kết quả cũ</b>, giữ quán này.`, was === Infinity ? "The first in common. <b>Keep it</b>." : `Less than ${was}. <b>Drop the old result</b> and keep this one.`] : tie ? ["Bằng nhau: <b>thêm vào kết quả</b>.", "Equal: <b>add it to the result</b>."] : [`Lớn hơn ${was}. Bỏ qua.`, `More than ${was}. Skip.`], { j, i, good: better || tie, calc: bar(), lines: better ? [2, 3, 4, 5] : [2, 3, 4, 5, 6] });
    });
    if ([...result].sort().join("|") !== plain.join("|")) throw new Error("recorded run differs from comparing every pair");

    push(3, ["Xong", "Done"], [`Trả về <b>${names(result)}</b>.`, `Return <b>${names(result)}</b>.`], { lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi danh sách đi qua một lần: thời gian <b>O(m + n)</b>. Bảng: bộ nhớ <b>O(m)</b>.", "Each list is read once: <b>O(m + n)</b> time. The table: <b>O(m)</b> memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần <b>mọi đáp án hòa nhau</b>: tốt hơn thì <b>thay cả danh sách</b>, bằng thì <b>thêm vào</b>.", "When <b>all ties</b> are wanted: better <b>replaces the list</b>, equal <b>joins it</b>."]);
    return { one, two, answer: result, steps };
  },

  draw(st, g, { one, two }) {
    const { W } = g, tight = W < 500, gap = tight ? 48 : 150, bw = Math.min(220, (W - gap - 60) / 2), rows = Math.max(one.length, two.length), h = Math.min(44, 380 / rows), p = h + 8, top = 54, xa = W / 2 - gap / 2 - bw / 2, xb = W / 2 + gap / 2 + bw / 2, Y = (k) => top + k * p, fit = (t) => Math.min(19, h * .5, (bw - 10) / t.length * 1.7);
    g.text("la", xa, 14, st.known ? ["bảng: tên → vị trí", "table: name → place"] : ["danh sách 1", "list 1"], { size: tight ? 14 : 16, c: "g0" });
    g.text("lb", xb, 14, ["danh sách 2", "list 2"], { size: tight ? 14 : 16, c: "g1" });
    one.forEach((s, i) => { const win = st.j === undefined && st.result.includes(s), now = st.i === i; g.box("a" + i, xa, Y(i), bw, h, { t: s, size: fit(s), c: win || now && st.good ? "g2" : "g0", fill: win || now || st.known ? "tint" : "pane", on: now, dim: st.j !== undefined && !now && .5 }); g.text("ia" + i, xa - bw / 2 - 14, Y(i), String(i), { size: 16, bold: now, c: now ? "ink" : "soft" }); });
    two.forEach((s, j) => { const win = st.j === undefined && st.result.includes(s), now = st.j === j; g.box("b" + j, xb, Y(j), bw, h, { t: s, size: fit(s), c: now && st.miss ? "red" : win || now && st.good ? "g2" : "g1", fill: win || now ? "tint" : "pane", on: now, dim: st.j !== undefined && !now && .5 }); g.text("ib" + j, xb + bw / 2 + 14, Y(j), String(j), { size: 16, bold: now, c: now ? "ink" : "soft" }); });
    const link = (key, i, j, c, w) => g.line(key, xa + bw / 2 + 4, Y(i), xb - bw / 2 - 4, Y(j), { c, w, layer: 0 });
    if (st.all && one.length * two.length <= 40) one.forEach((_, i) => two.forEach((__, j) => link(`x${i}-${j}`, i, j, "line", 1)));
    if (st.i !== undefined) link("go", st.i, st.j, st.good ? "g2" : "g0", 4);
    else if (st.j === undefined) st.result.forEach((s) => link("r" + s, one.indexOf(s), two.indexOf(s), "g2", 4));
    g.text("floor", 0, Y(rows - 1) + h / 2 + 12, "");
  },
};
